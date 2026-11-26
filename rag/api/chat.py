import asyncio
import hmac
import logging
import re
from typing import Annotated
from uuid import uuid4

import asyncpg
from anyio import CancelScope
from fastapi import APIRouter, Depends, Header, HTTPException, Query, Request
from fastapi.responses import JSONResponse, StreamingResponse

from repository import chat
from schema.chat import ChatRequest, History, Message

logger = logging.getLogger(__name__)
router = APIRouter()
Id = Annotated[int, Query(gt=0, le=2**63 - 1)]


def require_secret(request: Request, x_rag_secret: Annotated[str | None, Header()] = None) -> None:
    expected = request.app.state.settings.shared_secret
    if not x_rag_secret or not hmac.compare_digest(x_rag_secret.encode(), expected.encode()):
        raise HTTPException(status_code=401, detail="UNAUTHORIZED")


def request_id(value: str | None) -> str:
    return value if value and re.fullmatch(r"[A-Za-z0-9_-]{1,64}", value) else uuid4().hex


class ChatStream(StreamingResponse):
    def __init__(self, stream, upstream):
        super().__init__(stream, media_type="text/plain")
        self.upstream = upstream

    async def __call__(self, scope, receive, send):
        try:
            await super().__call__(scope, receive, send)
        finally:
            # The generator may be paused at a yield when the socket closes.
            with CancelScope(shield=True):
                await self.body_iterator.aclose()
                if self.upstream is not None:
                    await self.upstream.aclose()


@router.post("/query", dependencies=[Depends(require_secret)])
async def query(
    body: ChatRequest, request: Request, x_request_id: Annotated[str | None, Header()] = None
):
    correlation_id = request_id(x_request_id)
    request.state.request_id = correlation_id
    try:
        stream, upstream = await request.app.state.chat.prepare(body, request, correlation_id)
    except asyncio.CancelledError:
        logger.info("chat_disconnected", extra={"fields": {"request_id": correlation_id}})
        raise
    return ChatStream(stream, upstream)


@router.get("/history", dependencies=[Depends(require_secret)])
async def history(
    user_id: Id, session_id: Id, request: Request, x_request_id: Annotated[str | None, Header()] = None
) -> History:
    request.state.request_id = request_id(x_request_id)
    rows = await chat.history(request.app.state.pool, session_id, user_id)
    return History(messages=[Message(**dict(row)) for row in rows])


@router.get("/health")
async def health(request: Request):
    try:
        async with asyncio.timeout(2):
            await request.app.state.pool.fetchval("SELECT 1")
    except (asyncpg.PostgresError, asyncpg.InterfaceError, OSError, TimeoutError):
        return JSONResponse({"status": "unavailable"}, status_code=503)
    return {"status": "ok"}
