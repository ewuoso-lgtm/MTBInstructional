"""Smoke tests for the instructional hub using checked-in sample content."""
import json
from pathlib import Path
import sys
import unittest
from unittest.mock import patch

from streamlit.testing.v1 import AppTest

ROOT = Path(__file__).resolve().parents[1]
COMPANION_CONFIG = ROOT / "data" / "companion_links.json"
READ_TEXT = Path.read_text


def run_home(config):
    def read_text(path, *args, **kwargs):
        if path == COMPANION_CONFIG:
            if config is None:
                raise FileNotFoundError(path)
            return config
        return READ_TEXT(path, *args, **kwargs)

    with patch.object(Path, "read_text", read_text):
        return AppTest.from_file(str(ROOT / "app.py")).run()


class StreamlitSmokeTests(unittest.TestCase):
    def test_home_page_lists_all_destinations_without_a_published_tutor(self):
        with patch.dict(sys.modules, {"core.content_loader": None}):
            app = run_home(None)

        self.assertFalse(app.exception)
        self.assertEqual(app.title[0].value, "Multimodal Tutor Buddy")
        self.assertEqual(
            [link.proto.label for link in app.get("page_link")],
            [
                "Open Learning Pathways",
                "Open Guided Lessons",
                "Open Examples and Models",
                "Open Practice Activities",
                "Open My Progress",
            ],
        )
        self.assertFalse(app.get("link_button"))
        self.assertTrue(any("tutor link isn’t available" in text.value for text in app.markdown))

    def test_home_page_links_to_configured_tutor(self):
        url = "https://tutor.example.org"
        app = run_home(json.dumps({"tutor_url": url}))

        self.assertFalse(app.exception)
        links = app.get("link_button")
        self.assertEqual(len(links), 1)
        self.assertEqual(links[0].proto.url, url)

    def test_all_hub_pages_open_from_the_registered_navigation(self):
        app = AppTest.from_file(str(ROOT / "app.py")).run()
        pages = {
            "pages/2_Learning_Pathways.py": "Learning Pathways",
            "pages/3_Guided_Lessons.py": "Guided Lessons",
            "pages/4_Examples_and_Models.py": "Examples and Models",
            "pages/5_Practice_Activities.py": "Practice Activities",
            "pages/6_My_Progress.py": "My Progress",
        }
        for page, title in pages.items():
            with self.subTest(page=page):
                app.switch_page(page).run()
                self.assertFalse(app.exception)
                self.assertEqual(app.title[0].value, title)

    def test_missing_or_invalid_tutor_url_never_breaks_home(self):
        invalid_config = ["{", "[]"]
        invalid_config.extend(
            json.dumps({"tutor_url": url})
            for url in (None, "http://tutor.example.org", "https://", "https://user@tutor.example.org")
        )
        for config in invalid_config:
            with self.subTest(config=config):
                app = run_home(config)
                self.assertFalse(app.exception)
                self.assertFalse(app.get("link_button"))

    def test_guided_lessons_render_and_advance(self):
        app = AppTest.from_file(str(ROOT / "pages/3_Guided_Lessons.py")).run()

        self.assertFalse(app.exception)
        self.assertEqual(app.title[0].value, "Guided Lessons")
        self.assertTrue(app.selectbox[0].value)
        first_step = app.subheader[0].value

        app.number_input[0].set_value(2).run()

        self.assertFalse(app.exception)
        self.assertNotEqual(app.subheader[0].value, first_step)
