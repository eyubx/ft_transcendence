import sys
from pathlib import Path

# Run with `python -m pytest` from rag/: make the service packages importable.
sys.path.insert(0, str(Path(__file__).resolve().parents[1]))
