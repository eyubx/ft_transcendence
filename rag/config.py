import json
import logging
import os
from dataclasses import dataclass
from pathlib import Path


class JsonFormatter(logging.Formatter):
    def format(self, record: logging.LogRecord) -> str:
        return json.dumps({
            "level": record.levelname,
            "event": record.getMessage(),
            **getattr(record, "fields", {}),
        })


def configure_logging() -> None:
    handler = logging.StreamHandler()
    handler.setFormatter(JsonFormatter())
    logging.basicConfig(level=logging.INFO, handlers=[handler], force=True)
    logging.getLogger("httpx").setLevel(logging.WARNING)
    logging.getLogger("google_genai").setLevel(logging.WARNING)


@dataclass(frozen=True)
class Settings:
    db: dict
    shared_secret: str
    gemini_key: str
    embedding_model: str
    embedding_dimension: int
    generation_model: str
    temperature: float
    similarity_threshold: float
    dataset: Path

    @classmethod
    def from_env(cls) -> "Settings":
        settings = cls(
            db={
                "host": os.getenv("RAG_DB_HOST", "rag_db"),
                "port": int(os.getenv("RAG_DB_PORT", "5432")),
                "database": os.getenv("RAG_DB_NAME", "rag_db"),
                "user": os.environ["RAG_DB_USER"],
                "password": os.environ["RAG_DB_PASSWORD"],
            },
            shared_secret=os.environ["RAG_SHARED_SECRET"].strip(),
            gemini_key=os.environ["GEMINI_API_KEY"].strip(),
            embedding_model=os.getenv("GEMINI_EMBEDDING_MODEL", "gemini-embedding-001"),
            embedding_dimension=int(os.getenv("EMBEDDING_DIMENSION", "768")),
            generation_model=os.getenv("GEMINI_GENERATION_MODEL", "gemini-3.1-flash-lite"),
            temperature=float(os.getenv("GEMINI_TEMPERATURE", "0.2")),
            similarity_threshold=float(os.getenv("RAG_SIMILARITY_THRESHOLD", "0.60")),
            dataset=Path(os.getenv("RAG_DATASET_DIR", str(Path(__file__).parent / "dataset"))),
        )
        if not settings.shared_secret or not settings.gemini_key:
            raise ValueError("RAG_SHARED_SECRET and GEMINI_API_KEY are required")
        if settings.embedding_dimension != 768:
            raise ValueError("EMBEDDING_DIMENSION must match the vector(768) schema")
        if not 0 <= settings.temperature <= 0.3:
            raise ValueError("GEMINI_TEMPERATURE must be between 0 and 0.3")
        if not 0 <= settings.similarity_threshold <= 1:
            raise ValueError("RAG_SIMILARITY_THRESHOLD must be between 0 and 1")
        return settings
