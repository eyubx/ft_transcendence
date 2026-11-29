import hashlib
from typing import Literal

import asyncpg
from pgvector import Vector

from service.gemini import Gemini

SourceType = Literal["dataset", "menu"]


async def reconcile(
    pool: asyncpg.Pool, gemini: Gemini, source_type: SourceType, chunks: dict[str, str]
) -> tuple[int, int]:
    model = gemini.settings.embedding_model
    existing = await pool.fetch(
        "SELECT source_key, content_hash, embedding_model FROM chunks WHERE source_type = $1",
        source_type,
    )
    old = {row["source_key"]: (row["content_hash"], row["embedding_model"]) for row in existing}
    changed = []
    for key, content in chunks.items():
        digest = hashlib.sha256(content.encode("utf-8")).hexdigest()
        if old.get(key) != (digest, model):
            changed.append((key, content, digest))

    rows = []
    for offset in range(0, len(changed), 32):
        batch = changed[offset:offset + 32]
        vectors = await gemini.embed_documents([content for _, content, _ in batch])
        rows.extend(
            (source_type, key, content, digest, model, vector)
            for (key, content, digest), vector in zip(batch, vectors, strict=True)
        )

    removed = list(old.keys() - chunks.keys())
    async with pool.acquire(timeout=5) as connection, connection.transaction():
        if rows:
            await connection.executemany("""
                INSERT INTO chunks (source_type, source_key, content, content_hash, embedding_model, embedding)
                VALUES ($1, $2, $3, $4, $5, $6)
                ON CONFLICT (source_type, source_key) DO UPDATE SET
                    content = excluded.content, content_hash = excluded.content_hash,
                    embedding_model = excluded.embedding_model, embedding = excluded.embedding
                """, rows)
        if removed:
            await connection.execute(
                "DELETE FROM chunks WHERE source_type = $1 AND source_key = ANY($2::text[])",
                source_type, removed,
            )
    return len(rows), len(removed)


async def search(
    pool: asyncpg.Pool, vector: Vector, model: str, threshold: float, available_ids: list[int]
) -> tuple[list[str], list[str]]:
    dataset = await pool.fetch("""
        SELECT content FROM chunks
        WHERE source_type = 'dataset' AND embedding_model = $2 AND 1 - (embedding <=> $1) >= $3
        ORDER BY embedding <=> $1, id
        LIMIT 6
        """, vector, model, threshold)

    menu = await pool.fetch("""
        SELECT content FROM chunks
        WHERE source_type = 'menu' AND embedding_model = $2 AND 1 - (embedding <=> $1) >= $3
          AND source_key = ANY($4::text[])
        ORDER BY embedding <=> $1, id
        LIMIT 3
        """, vector, model, threshold, [str(product_id) for product_id in available_ids])
    return [row["content"] for row in dataset], [row["content"] for row in menu]
