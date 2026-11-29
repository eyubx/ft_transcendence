import asyncpg


async def add_message(
    pool: asyncpg.Pool, session_id: int, user_id: int, role: str, content: str
) -> int:
    return await pool.fetchval("""
        INSERT INTO chat_messages (session_id, user_id, role, content)
        VALUES ($1, $2, $3, $4)
        RETURNING id
        """, session_id, user_id, role, content)


async def prior_turns(pool: asyncpg.Pool, session_id: int, user_id: int, before: int):
    return await pool.fetch("""
        WITH recent_turns AS (
            SELECT id FROM chat_messages
            WHERE session_id = $1 AND user_id = $2 AND id < $3 AND role = 'user'
            ORDER BY id DESC LIMIT 6
        )
        SELECT role, content FROM chat_messages
        WHERE session_id = $1 AND user_id = $2 AND id < $3
          AND id >= (SELECT min(id) FROM recent_turns)
        ORDER BY id
        """, session_id, user_id, before)


async def history(pool: asyncpg.Pool, session_id: int, user_id: int):
    return await pool.fetch("""
        SELECT id, role, content, created_at
        FROM (
            SELECT id, role, content, created_at FROM chat_messages
            WHERE session_id = $1 AND user_id = $2
            ORDER BY id DESC LIMIT 100
        ) AS recent
        ORDER BY id
        """, session_id, user_id)
