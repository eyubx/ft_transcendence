import logging
import asyncio
from contextlib import asynccontextmanager, suppress

import asyncpg
from fastapi import FastAPI, HTTPException, Request
from fastapi.exceptions import RequestValidationError
from fastapi.responses import JSONResponse

from api import catalog, chat
from config import Settings, configure_logging
from repository.chunks import reconcile
from repository.database import open_pool
from service.catalog import CatalogService
from service.chat import ChatService
from service.dataset import read_dataset
from service.gemini import Gemini, GeminiFailure

logger = logging.getLogger(__name__)

@asynccontextmanager
async def lifespan(app: FastAPI):
    configure_logging()
    settings = Settings.from_env()
    documents = read_dataset(settings.dataset)
    pool = await open_pool(settings)
    try:
        gemini = Gemini(settings)
        try:
            app.state.settings = settings
            app.state.pool = pool
            app.state.chat = ChatService(pool, gemini)
            app.state.catalog = CatalogService(pool, gemini)
            ingest = asyncio.create_task(ingest_dataset(pool, gemini, documents))
            try:
                yield
            finally:
                ingest.cancel()
                with suppress(asyncio.CancelledError):
                    await ingest
        finally:
            await gemini.close()
    finally:
        await pool.close()

async def ingest_dataset(pool, gemini: Gemini, documents: dict[str, str]) -> None:
    delay = 5.0
    while True:
        try:
            changed, removed = await reconcile(pool, gemini, "dataset", documents)
            logger.info("dataset_ingested", extra={"fields": {"changed": changed, "removed": removed}})
            return
        except GeminiFailure as failure:
            wait = failure.retry_after or delay
            logger.warning("dataset_ingest_retry", extra={"fields": {"status": failure.status, "wait": wait}})
            await asyncio.sleep(wait)
            delay = min(delay * 2, 300)

app = FastAPI(lifespan=lifespan, title="Ordex RAG service", redoc_url=None)
app.include_router(chat.router)
app.include_router(catalog.router)

def error_response(request: Request, status: int, code: str, headers=None) -> JSONResponse:
    logger.info("request_failed", extra={"fields": {
        "request_id": getattr(request.state, "request_id", None),
        "status": status, "code": code,
    }})
    return JSONResponse({"error": code}, status_code=status, headers=headers)

@app.exception_handler(HTTPException)
async def http_error(request: Request, exc: HTTPException):
    return error_response(request, exc.status_code, exc.detail, exc.headers)

@app.exception_handler(RequestValidationError)
async def validation_error(request: Request, exc: RequestValidationError):
    return error_response(request, 422, "INVALID_REQUEST")

@app.exception_handler(GeminiFailure)
async def provider_error(request: Request, exc: GeminiFailure):
    if exc.status == 429:
        headers = {"Retry-After": str(round(exc.retry_after))} if exc.retry_after is not None else None
        return error_response(request, 429, "GEMINI_RATE_LIMITED", headers)
    return error_response(request, 502, "GEMINI_UNAVAILABLE")

@app.exception_handler(TimeoutError)
async def timed_out(request: Request, exc: TimeoutError):
    return error_response(request, 504, "DEADLINE_EXCEEDED")

@app.exception_handler(asyncpg.PostgresError)
@app.exception_handler(asyncpg.InterfaceError)
@app.exception_handler(OSError)
async def database_error(request: Request, exc: Exception):
    return error_response(request, 503, "DATABASE_UNAVAILABLE")
