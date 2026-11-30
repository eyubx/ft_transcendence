"""Convert the USDA FoodData Central "SR Legacy" CSV export into Markdown for the RAG service.

Usage:
    python -I scripts/build_usda_dataset.py <csv_dir> <output_dir>

<csv_dir> is the extracted FoodData_Central_sr_legacy_food_csv_*.zip folder.
<output_dir> (e.g. rag/dataset/usda) is emptied of *.md files and rewritten:
one Markdown file per food category, one "## <food> (FDC <id>)" section per food.
"""

import csv
import re
import sys
from collections import defaultdict
from pathlib import Path

SOURCE = "Source: USDA FoodData Central, SR Legacy (public domain)."

# nutrient_id -> (label, unit). Order here is the order in the sentence.
NUTRIENTS = {
    1008: ("energy", "kcal"),
    1003: ("protein", "g"),
    1004: ("total fat", "g"),
    1258: ("saturated fat", "g"),
    1005: ("carbohydrate", "g"),
    1079: ("fiber", "g"),
    2000: ("sugars", "g"),
    1253: ("cholesterol", "mg"),
    1087: ("calcium", "mg"),
    1089: ("iron", "mg"),
    1092: ("potassium", "mg"),
    1093: ("sodium", "mg"),
    1162: ("vitamin C", "mg"),
    1057: ("caffeine", "mg"),
    1018: ("alcohol", "g"),
}
# Only mentioned when present, so most foods don't say "0 mg caffeine".
ONLY_IF_POSITIVE = {1057, 1018}


def read_csv(path: Path) -> list[dict[str, str]]:
    with path.open(newline="", encoding="utf-8") as handle:
        return list(csv.DictReader(handle))


def format_amount(value: float, unit: str) -> str:
    if unit == "kcal" or value >= 100:
        text = f"{value:.0f}"
    elif value >= 10:
        text = f"{value:.1f}"
    else:
        text = f"{value:.2f}"
    text = text.rstrip("0").rstrip(".") if "." in text else text
    return f"{text} {unit}"


def slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


def clean_title(text: str) -> str:
    # Keep headings on one line and avoid characters the Markdown parser treats specially.
    return re.sub(r"\s+", " ", text).strip().strip("#").strip()


def build(csv_dir: Path) -> dict[str, list[str]]:
    """Return {category_name: [section, ...]} sorted by food name."""
    categories = {row["id"]: row["description"].strip() for row in read_csv(csv_dir / "food_category.csv")}

    amounts: dict[str, dict[int, float]] = defaultdict(dict)
    for row in read_csv(csv_dir / "food_nutrient.csv"):
        nutrient_id = int(row["nutrient_id"])
        if nutrient_id in NUTRIENTS and row["amount"]:
            amounts[row["fdc_id"]][nutrient_id] = float(row["amount"])

    result: dict[str, list[tuple[str, str]]] = defaultdict(list)
    for food in read_csv(csv_dir / "food.csv"):
        title = clean_title(food["description"])
        if not title:
            continue
        category = categories.get(food["food_category_id"], "Other")
        values = amounts.get(food["fdc_id"], {})
        parts = [
            f"{format_amount(values[nutrient_id], unit)} {label}"
            for nutrient_id, (label, unit) in NUTRIENTS.items()
            if nutrient_id in values and (nutrient_id not in ONLY_IF_POSITIVE or values[nutrient_id] > 0)
        ]
        lines = [f"## {title} (FDC {food['fdc_id']})", f"Food: {title}.", f"Category: {category}."]
        if parts:
            lines.append("Nutrition per 100 g: " + ", ".join(parts) + ".")
        else:
            lines.append("No nutrition values are recorded for this food.")
        lines.append(SOURCE)
        result[category].append((title.casefold(), "\n".join(lines)))

    return {category: [text for _, text in sorted(items)] for category, items in result.items()}


def write(sections_by_category: dict[str, list[str]], output_dir: Path) -> int:
    output_dir.mkdir(parents=True, exist_ok=True)
    for old in output_dir.glob("*.md"):
        old.unlink()
    total = 0
    for category, sections in sorted(sections_by_category.items()):
        header = f"# USDA nutrition facts: {category}\n\n"
        (output_dir / f"{slugify(category)}.md").write_text(
            header + "\n\n".join(sections) + "\n", encoding="utf-8"
        )
        total += len(sections)
    return total


def main(argv: list[str]) -> int:
    if len(argv) != 3:
        print(__doc__.strip(), file=sys.stderr)
        return 2
    csv_dir, output_dir = Path(argv[1]), Path(argv[2])
    sections = build(csv_dir)
    total = write(sections, output_dir)
    print(f"wrote {total} foods in {len(sections)} files to {output_dir}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
