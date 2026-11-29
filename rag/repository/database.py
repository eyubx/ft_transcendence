import asyncpg
from pgvector.asyncpg import register_vector

from config import Settings

SCHEMA = """
CREATE EXTENSION IF NOT EXISTS vector;

CREATE TABLE IF NOT EXISTS chunks (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    source_type text NOT NULL CHECK (source_type IN ('dataset', 'menu')),
    source_key text NOT NULL,
    content text NOT NULL,
    content_hash text NOT NULL,
    embedding_model text NOT NULL,
    embedding vector(768) NOT NULL,
    UNIQUE (source_type, source_key)
);

CREATE TABLE IF NOT EXISTS chat_messages (
    id bigint GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    session_id bigint NOT NULL,
    user_id bigint NOT NULL,
    role text NOT NULL CHECK (role IN ('user', 'assistant')),
    content text NOT NULL,
    created_at timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS chat_messages_conversation_idx
    ON chat_messages (session_id, user_id, id DESC);
"""


async def open_pool(settings: Settings) -> asyncpg.Pool:
    connection = await asyncpg.connect(**settings.db, timeout=5, command_timeout=5)
    try:
        await connection.execute(SCHEMA)
    finally:
        await connection.close()

    return await asyncpg.create_pool(
        **settings.db, min_size=1, max_size=8, timeout=5, command_timeout=5,
        init=register_vector,
    )
