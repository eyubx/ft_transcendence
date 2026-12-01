import asyncio
import logging
import math
from collections.abc import AsyncIterator

import httpx
from google import genai
from google.genai import errors, types
from pgvector import Vector

from config import Settings

logger = logging.getLogger(__name__)

class GeminiFailure(Exception):
    def __init__(self, status: int = 502, retry_after: float | None = None):
        self.status = status
        self.retry_after = retry_after
        super().__init__(f"Gemini request failed ({status})")

def is_retryable(error: errors.APIError) -> bool:
    code = error.code if isinstance(error.code, int) else 0
    return code == 429 or 500 <= code < 600

def retry_delay(error: errors.APIError) -> float | None:
    body = error.details if isinstance(error.details, dict) else {}
    for item in (body.get("error") or {}).get("details") or []:
        if isinstance(item, dict) and str(item.get("@type", "")).endswith("RetryInfo"):
            try:
                return float(str(item.get("retryDelay", "")).rstrip("s"))
            except ValueError:
                return None
    return None

def failure_from(error: errors.APIError) -> GeminiFailure:
    if error.code == 429:
        return GeminiFailure(429, retry_delay(error))
    return GeminiFailure(502)

class Gemini:
    def __init__(self, settings: Settings):
        self.settings = settings
        self.client = genai.Client(
            api_key=settings.gemini_key,
            http_options=types.HttpOptions(api_version="v1beta", retry_options=types.HttpRetryOptions(attempts=1)),
        ).aio

    async def close(self) -> None:
        await self.client.aclose()

    async def embed_query(self, query: str) -> Vector:
        return (await self._embed([query], "RETRIEVAL_QUERY"))[0]

    async def embed_documents(self, documents: list[str]) -> list[Vector]:
        return await self._embed(documents, "RETRIEVAL_DOCUMENT")

    async def _embed(self, texts: list[str], task_type: str) -> list[Vector]:
        for attempt in range(3):
            try:
                response = await self.client.models.embed_content(
                    model=self.settings.embedding_model,
                    contents=texts,
                    config=types.EmbedContentConfig(
                        task_type=task_type, output_dimensionality=self.settings.embedding_dimension
                    ),
                )
                break
            except errors.APIError as error:

                if not is_retryable(error) or attempt == 2:
                    raise failure_from(error) from None
            except httpx.TransportError:
                if attempt == 2:
                    raise GeminiFailure() from None
            logger.info("gemini_retry", extra={"fields": {"attempt": attempt + 1}})
            await asyncio.sleep(attempt + 1)

        if len(response.embeddings or []) != len(texts):
            raise GeminiFailure()
        vectors = []
        for embedding in response.embeddings:
            values = embedding.values or []
            norm = math.hypot(*values)
            if not math.isfinite(norm) or norm == 0 or len(values) != self.settings.embedding_dimension:
                raise GeminiFailure()

            vectors.append(Vector([value / norm for value in values]))
        return vectors

    async def stream(self, system_prompt: str, prompt: str) -> AsyncIterator[str]:
        try:
            response = await self.client.models.generate_content_stream(
                model=self.settings.generation_model,
                contents=prompt,
                config=types.GenerateContentConfig(
                    system_instruction=system_prompt,
                    temperature=self.settings.temperature,
                    max_output_tokens=512,
                    thinking_config=types.ThinkingConfig(thinking_level="MINIMAL"),
                ),
            )
            async for chunk in response:
                if chunk.text:
                    yield chunk.text
        except errors.APIError as error:
            raise failure_from(error) from None
        except httpx.TransportError:
            raise GeminiFailure() from None
