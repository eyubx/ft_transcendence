import asyncio
import logging
import math
import random
from contextlib import aclosing
from email.utils import parsedate_to_datetime
from time import time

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


async def retry(operation, deadline: float):
    loop = asyncio.get_running_loop()
    for attempt in range(3):
        try:
            async with asyncio.timeout_at(deadline):
                return await operation()
        except errors.APIError as error:
            code = error.code
            response = getattr(error, "response", None)
            header = response.headers.get("Retry-After") if isinstance(response, httpx.Response) else None
            wait = retry_after_seconds(header)
            failure = GeminiFailure(429 if code == 429 else 502, wait)
            if code != 429 and not (isinstance(code, int) and 500 <= code < 600):
                raise failure from None
        except httpx.TransportError:
            failure = GeminiFailure()

        delay = max(failure.retry_after or 0, 0.5 * 2**attempt + random.uniform(0, 0.25))
        if attempt == 2 or loop.time() + delay >= deadline:
            raise failure from None
        logger.info("gemini_retry", extra={"fields": {"attempt": attempt + 1, "status": failure.status}})
        await asyncio.sleep(delay)


def retry_after_seconds(header: str | None) -> float | None:
    if header is None:
        return None
    try:
        if header.isdigit():
            return float(header)
        return max(0, parsedate_to_datetime(header).timestamp() - time())
    except (TypeError, ValueError, OverflowError):
        return None


class Gemini:
    def __init__(self, settings: Settings):
        self.settings = settings
        self.client = genai.Client(
            api_key=settings.gemini_key,
            http_options=types.HttpOptions(api_version="v1beta", retry_options=types.HttpRetryOptions(attempts=1)),
        ).aio

    async def close(self) -> None:
        await self.client.aclose()

    async def embed_query(self, query: str, deadline: float) -> Vector:
        return (await self._embed([query], "RETRIEVAL_QUERY", deadline))[0]

    async def embed_documents(self, documents: list[str]) -> list[Vector]:
        deadline = asyncio.get_running_loop().time() + 25
        return await self._embed(documents, "RETRIEVAL_DOCUMENT", deadline)

    async def _embed(self, texts: list[str], task_type: str, deadline: float) -> list[Vector]:
        async def request():
            return await self.client.models.embed_content(
                model=self.settings.embedding_model,
                contents=texts,
                config=types.EmbedContentConfig(
                    task_type=task_type, output_dimensionality=self.settings.embedding_dimension
                ),
            )

        response = await retry(request, deadline)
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

    async def first_text(self, system_prompt: str, prompt: str, deadline: float):
        async def request():
            stream = self._text(system_prompt, prompt)
            try:
                return stream, await anext(stream)
            except StopAsyncIteration:
                await stream.aclose()
                raise GeminiFailure() from None
            except BaseException:
                await stream.aclose()
                raise

        return await retry(request, deadline)

    async def _text(self, system_prompt: str, prompt: str):
        chunks = await self.client.models.generate_content_stream(
            model=self.settings.generation_model,
            contents=prompt,
            config=types.GenerateContentConfig(
                system_instruction=system_prompt,
                temperature=self.settings.temperature,
                max_output_tokens=512,
                thinking_config=types.ThinkingConfig(thinking_level="MINIMAL"),
            ),
        )
        finish_reason = None
        async with aclosing(chunks):
            async for chunk in chunks:
                if chunk.candidates and chunk.candidates[0].finish_reason:
                    finish_reason = chunk.candidates[0].finish_reason
                if chunk.text:
                    yield chunk.text
        if finish_reason != types.FinishReason.STOP:
            raise GeminiFailure()
