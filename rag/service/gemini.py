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
    """Only rate limits (429) and Gemini server errors (5xx) can succeed on a second try."""
    code = error.code if isinstance(error.code, int) else 0
    return code == 429 or 500 <= code < 600


def failure_from(error: errors.APIError) -> GeminiFailure:
    return GeminiFailure(429 if error.code == 429 else 502)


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
        """Turn texts into normalized 768-number vectors, trying up to 3 times."""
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
                # A bad request or a bad API key fails the same way every time: stop at once.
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
            # Vectors shorter than 3072 must be normalized for cosine similarity to be correct.
            vectors.append(Vector([value / norm for value in values]))
        return vectors

    async def stream(self, system_prompt: str, prompt: str) -> AsyncIterator[str]:
        """Yield the answer text piece by piece as Gemini generates it."""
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
