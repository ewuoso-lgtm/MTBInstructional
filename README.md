# Multimodal Tutor Buddy — Instructional

An instructional resource hub for teaching with the Multimodal Tutor Buddy. The app separates Streamlit pages, reusable UI components, application logic, sample data, assets, and documentation.

## Run locally

1. Use Python 3.10 or newer and create a virtual environment.
2. Install dependencies: `pip install -r requirements.txt`.
3. Copy `.streamlit/secrets.toml.example` to `.streamlit/secrets.toml` only if optional integrations are needed. Never commit real credentials or private learner data.
4. Run `streamlit run app.py`.

The starter app works without secrets.

## Structure

- `app.py`: page configuration and navigation.
- `pages/`: one module per screen.
- `components/`: reusable presentation components.
- `core/`: logic independent of Streamlit UI.
- `data/`: sample and placeholder content.
- `assets/`: images, CSS, and icons.
- `docs/`: architecture, interface layout, prompt log, and pedagogy.
- `tests/`: reserved for future tests.

Choose and add an appropriate license before inviting reuse; `LICENSE` is intentionally marked as undecided.
