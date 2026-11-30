from pathlib import Path

import pytest

from service.dataset import read_dataset, sections

DATASET = Path(__file__).resolve().parents[1] / "dataset"


def test_sections_parse_generated_format(tmp_path):
    path = tmp_path / "faq.md"
    path.write_text(
        "# Restaurant FAQ\n\n"
        "## Opening hours\nWe are open every day from 9:00 to 23:00.\n\n"
        "## Payment methods\nWe accept cash and cards.\n",
        encoding="utf-8",
    )
    result = sections(path)
    assert list(result) == ["opening-hours", "payment-methods"]
    assert result["opening-hours"].startswith("Opening hours\n\nWe are open every day")


def test_duplicate_heading_in_one_file_is_rejected(tmp_path):
    path = tmp_path / "dup.md"
    path.write_text("## Same\nA\n\n## Same\nB\n", encoding="utf-8")
    with pytest.raises(ValueError):
        sections(path)


def test_shipped_dataset_loads():
    documents = read_dataset(DATASET)
    assert any(key.startswith("FAQ.md#") for key in documents)
    # Sections stay small enough to embed without truncation.
    assert max(len(text) for text in documents.values()) < 2000
