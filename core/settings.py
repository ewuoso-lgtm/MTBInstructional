"""Configuration helpers without UI dependencies."""
import os


def optional_secret(name: str) -> str | None:
    value = os.environ.get(name, "").strip()
    return value or None
