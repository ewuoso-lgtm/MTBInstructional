# Multimodal Tutor Buddy — Instructional

This repository contains two companion apps for teaching and practicing multimodal composing. They can be run and deployed independently.

| App | Use it for | Where to start |
| --- | --- | --- |
| **Instructional hub** (Streamlit) | Exploring learning pathways, guided lessons, examples, and practice activities | [`app.py`](app.py) · [Run locally](#run-the-instructional-hub) |
| **Interactive tutor** (Figma Make, Next.js, and Payload) | Working through interactive lessons and quizzes, tracking progress with an account, and accessing instructor resources | [`apps/mtb-make/`](apps/mtb-make/) · [Setup and deployment](apps/mtb-make/README.md) |

The hub reads its own sample content from [`data/`](data/) and tracks progress for the current Streamlit session. The tutor uses its own Figma-managed Payload backend for accounts and saved lesson progress. The apps do not share accounts, progress, or a content store.

## Run the instructional hub

1. Use Python 3.10 or newer and create a virtual environment.
2. Install dependencies: `pip install -r requirements.txt`.
3. Copy `.streamlit/secrets.toml.example` to `.streamlit/secrets.toml` only if optional integrations are needed. Never commit real credentials or private learner data.
4. Run `streamlit run app.py`.

The starter app works without secrets.

To host the hub, use `app.py` as the Streamlit entry point and install the root `requirements.txt`. The tutor does not need to be deployed for the hub to work.

The hub home page links to all five instructional tools and shows the tutor alongside them. Once you have verified the tutor’s stable public HTTPS URL, set `tutor_url` in [`data/companion_links.json`](data/companion_links.json) and redeploy the hub. Leave it `null` if the tutor is not yet published. Do not use a temporary Make preview URL or a link containing credentials.

## Repository layout

- `app.py`, `pages/`, `components/`, and `core/`: Streamlit navigation, screens, and application logic.
- `data/` and `assets/`: Streamlit sample content, images, CSS, and icons.
- `apps/mtb-make/`: tutor source, assets, and Node dependencies.
- `.figma/make/`: repository-level scripts that point Figma Make to the tutor.
- `docs/`: [architecture](docs/architecture.md), interface layout, lesson authoring, and pedagogy.
- `tests/`: Streamlit smoke tests.

## Checks

The [GitHub Actions workflow](.github/workflows/app-checks.yml) runs separate jobs for the two apps on pushes and pull requests. To reproduce the checks:

- **Streamlit:** install `requirements.txt`, then run `python -m unittest discover -s tests -v` from the repository root.
- **Tutor:** follow the [tutor verification steps](apps/mtb-make/README.md#verify-changes). GitHub Actions does not exercise the live Payload backend; use the Make preview for sign-in and saved progress checks.

Choose and add an appropriate license before inviting reuse; `LICENSE` is intentionally marked as undecided.
