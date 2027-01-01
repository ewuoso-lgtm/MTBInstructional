"""Load instructional content from the repository's data directory."""
import json
from pathlib import Path
from urllib.parse import urlsplit

DATA_DIR = Path(__file__).resolve().parents[1] / "data"


def _load_json(filename, default):
    path = DATA_DIR / filename
    if not path.is_file():
        return default
    with path.open(encoding="utf-8") as source:
        return json.load(source)


def load_genres():
    return _load_json("genres.json", [])


def load_glossary():
    return _load_json("glossary.json", [])


def load_exemplars():
    return _load_json("exemplars.json", [])


def load_tutor_url():
    """Return the optional public HTTPS tutor link configured by maintainers."""
    settings = _load_json("companion_links.json", {})
    url = settings.get("tutor_url") if isinstance(settings, dict) else None
    if not isinstance(url, str) or any(char.isspace() for char in url):
        return None
    try:
        parsed = urlsplit(url)
        if parsed.scheme == "https" and parsed.hostname and not (parsed.username or parsed.password):
            return url
    except ValueError:
        pass
    return None


def load_lessons():
    lesson_dir = DATA_DIR / "lessons"
    if not lesson_dir.is_dir():
        return []
    lessons = []
    for path in sorted(lesson_dir.glob("*.json")):
        with path.open(encoding="utf-8") as source:
            lessons.append(json.load(source))
    return lessons
