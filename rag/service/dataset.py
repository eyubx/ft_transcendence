import re
import unicodedata
from pathlib import Path

HEADING = re.compile(r"^ {0,3}##[ \t]+(.+?)\s*#*\s*$")
FENCE = re.compile(r"^ {0,3}(`{3,}|~{3,})(.*)$")


def sections(path: Path) -> dict[str, str]:
    result: dict[str, str] = {}
    title = None
    body: list[str] = []
    fence = None

    def finish_section() -> None:
        if title is None:
            return
        slug = re.sub(r"[^\w]+", "-", unicodedata.normalize("NFKC", title).casefold()).strip("-")
        answer = "\n".join(body).strip()
        if not slug or slug in result or not answer:
            raise ValueError(f"Invalid or duplicate FAQ section in {path.name}: {title}")
        result[slug] = f"{title}\n\n{answer}"

    for line in path.read_text(encoding="utf-8").splitlines():
        marker = FENCE.match(line)
        if marker and fence is None:
            fence = marker[1]
        elif marker and fence and marker[1].startswith(fence) and not marker[2].strip():
            fence = None
        heading = HEADING.match(line) if fence is None else None
        if heading:
            finish_section()
            title = heading[1].strip()
            body = []
        else:
            body.append(line)
    finish_section()
    if not result:
        raise ValueError(f"No FAQ sections in {path.name}")
    return result


def read_dataset(directory: Path) -> dict[str, str]:
    if not directory.is_dir():
        raise FileNotFoundError(f"Dataset directory not found: {directory}")
    return {
        f"{path.relative_to(directory).as_posix()}#{slug}": text
        for path in sorted(directory.rglob("*.md"))
        if path.is_file()
        for slug, text in sections(path).items()
    }
