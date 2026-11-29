import asyncio
import logging

from fastapi import APIRouter, Depends, HTTPException, Request, Response

from api.chat import require_secret
from service.catalog import parse_catalog

logger = logging.getLogger(__name__)
router = APIRouter()


@router.put(
    "/catalog/products", dependencies=[Depends(require_secret)], status_code=204,
    openapi_extra={"requestBody": {"required": True, "content": {"text/plain": {"schema": {
        "type": "string",
        "example": "Title: Spicy Wrap\nId in our application: 42\nCategory: Lunch\n"
                   "Description: Grilled chicken with chili\nSupplements: Harissa\n"
                   "Ingredients: Chicken, Chili\n---\nTitle: ...",
    }}}}},
)
async def sync_catalog(request: Request) -> Response:
    """Body: text/plain product blocks, already formatted by the backend, separated by '---' lines."""
    if request.headers.get("content-type", "").split(";")[0].strip() != "text/plain":
        raise HTTPException(status_code=415, detail="TEXT_PLAIN_REQUIRED")
    try:
        documents = parse_catalog((await request.body()).decode("utf-8"))
    except (UnicodeDecodeError, ValueError):
        raise HTTPException(status_code=422, detail="INVALID_CATALOG") from None

    async with asyncio.timeout(85):
        changed, removed = await request.app.state.catalog.replace(documents)
    logger.info("catalog_synced", extra={"fields": {
        "products": len(documents), "changed": changed, "removed": removed,
    }})
    return Response(status_code=204)
