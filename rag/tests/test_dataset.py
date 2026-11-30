from pathlib import Path

import pytest

from service.dataset import read_dataset, sections

DATASET = Path(__file__).resolve().parents[1] / "dataset"


def test_sections_parse_generated_format(tmp_path):
    path = tmp_path / "beverages.md"
    path.write_text(
        "# USDA nutrition facts: Beverages\n\n"
        "## Coffee, brewed (FDC 1)\nFood: Coffee, brewed.\nNutrition per 100 g: 1 kcal energy.\n\n"
        "## Tea, brewed (FDC 2)\nFood: Tea, brewed.\nNutrition per 100 g: 1 kcal energy.\n",
        encoding="utf-8",
    )
    result = sections(path)
    assert list(result) == ["coffee-brewed-fdc-1", "tea-brewed-fdc-2"]
    assert result["coffee-brewed-fdc-1"].startswith("Coffee, brewed (FDC 1)\n\nFood: Coffee, brewed.")


def test_duplicate_heading_in_one_file_is_rejected(tmp_path):
    path = tmp_path / "dup.md"
    path.write_text("## Same\nA\n\n## Same\nB\n", encoding="utf-8")
    with pytest.raises(ValueError):
        sections(path)


def test_shipped_dataset_is_large_and_loads():
    documents = read_dataset(DATASET)
    usda = [key for key in documents if key.startswith("usda/")]
    assert len(usda) > 7000
    assert any(key.startswith("FAQ.md#") for key in documents)
    # Sections stay small enough to embed without truncation.
    assert max(len(text) for text in documents.values()) < 2000
