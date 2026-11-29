import asyncio
import hmac
import re
from typing import Annotated
from uuid import uuid4

import asyncpg
from fastapi import APIRouter, Depends, Header, HTTPException, Query, Request
from fastapi.responses import JSONResponse, StreamingResponse

from repository import chat
from schema.chat import ChatRequest, History, Message

router = APIRouter()
Id = Annotated[int, Query(gt=0, le=2**63 - 1)]


def require_secret(request: Request, x_rag_secret: Annotated[str | None, Header()] = None) -> None:
    expected = request.app.state.settings.shared_secret
    if not x_rag_secret or not hmac.compare_digest(x_rag_secret.encode(), expected.encode()):
        raise HTTPException(status_code=401, detail="UNAUTHORIZED")


def request_id(value: str | None) -> str:
    return value if value and re.fullmatch(r"[A-Za-z0-9_-]{1,64}", value) else uuid4().hex


@router.post("/query", dependencies=[Depends(require_secret)])
async def query(
    body: ChatRequest, request: Request, x_request_id: Annotated[str | None, Header()] = None
):
    request.state.request_id = request_id(x_request_id)
    answer = await request.app.state.chat.prepare(body, request.state.request_id)
    return StreamingResponse(answer, media_type="text/plain")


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
