import asyncio
import re

import asyncpg

from repository.chunks import reconcile
from service.gemini import Gemini

SEPARATOR = re.compile(r"^---[ \t]*$", re.MULTILINE)
PRODUCT_ID = re.compile(r"^Id in our application:[ \t]*(\d+)[ \t]*$", re.MULTILINE)


def parse_catalog(text: str) -> dict[str, str]:
    """Split the backend's text into {product_id: block}; blocks are embedded exactly as sent."""
    documents: dict[str, str] = {}
    for block in SEPARATOR.split(text.replace("\r\n", "\n")):
        block = block.strip()
        if not block:
            continue
        ids = PRODUCT_ID.findall(block)
        # The key must equal str(product_id) so the availability filter in chunks.search matches it.
        key = str(int(ids[0])) if len(ids) == 1 else None
        if key is None or key == "0" or key in documents:
            raise ValueError("Each product needs one unique 'Id in our application' line")
        documents[key] = block
    return documents


class CatalogService:
    def __init__(self, pool: asyncpg.Pool, gemini: Gemini):
        self.pool = pool
        self.gemini = gemini
        self.lock = asyncio.Lock()

    async def replace(self, documents: dict[str, str]) -> tuple[int, int]:
        async with self.lock:
            return await reconcile(self.pool, self.gemini, "menu", documents)
