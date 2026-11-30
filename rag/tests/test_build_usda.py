import importlib.util
from pathlib import Path

SCRIPT = Path(__file__).resolve().parents[2] / "scripts" / "build_usda_dataset.py"
spec = importlib.util.spec_from_file_location("build_usda_dataset", SCRIPT)
build_usda = importlib.util.module_from_spec(spec)
spec.loader.exec_module(build_usda)


def write_csv(path: Path, header: str, *rows: str) -> None:
    path.write_text("\n".join([header, *rows]) + "\n", encoding="utf-8")


def test_converter_writes_one_file_per_category(tmp_path):
    raw = tmp_path / "raw"
    raw.mkdir()
    write_csv(raw / "food_category.csv", '"id","code","description"',
              '"12","1200","Nut and Seed Products"', '"14","1400","Beverages"')
    write_csv(raw / "food.csv", '"fdc_id","data_type","description","food_category_id","publication_date"',
              '"170567","sr_legacy_food","Nuts, almonds","12","2019-04-01"',
              '"171890","sr_legacy_food","Beverages, coffee, brewed","14","2019-04-01"')
    write_csv(raw / "food_nutrient.csv", '"id","fdc_id","nutrient_id","amount"',
              '"1","170567","1008","579"', '"2","170567","1003","21.15"',
              '"3","170567","1057","0"', '"4","171890","1057","40"',
              '"5","171890","9999","123"')
    out = tmp_path / "out"
    (out).mkdir()
    (out / "stale.md").write_text("old", encoding="utf-8")

    assert build_usda.main(["build", str(raw), str(out)]) == 0

    assert sorted(path.name for path in out.glob("*.md")) == ["beverages.md", "nut-and-seed-products.md"]
    nuts = (out / "nut-and-seed-products.md").read_text(encoding="utf-8")
    assert "## Nuts, almonds (FDC 170567)" in nuts
    assert "Nutrition per 100 g: 579 kcal energy, 21.1 g protein." in nuts
    assert "caffeine" not in nuts  # zero caffeine is left out
    coffee = (out / "beverages.md").read_text(encoding="utf-8")
    assert "40 mg caffeine" in coffee
    assert "123" not in coffee  # nutrients outside the whitelist are ignored


def test_format_amount():
    assert build_usda.format_amount(579.4, "kcal") == "579 kcal"
    assert build_usda.format_amount(21.15, "g") == "21.1 g"
    assert build_usda.format_amount(4.35, "g") == "4.35 g"
    assert build_usda.format_amount(0.0, "mg") == "0 mg"
