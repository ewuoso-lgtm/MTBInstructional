# Architecture

## Streamlit instructional hub

The root `app.py` configures Streamlit and selects a screen. Screens live in `pages/`. Reusable display elements live in `components/`. Functions in `core/` contain application logic and should not import Streamlit or render UI. Public placeholder content belongs in `data/`; private credentials belong in Streamlit secrets or environment variables.

Keep provider-specific calls behind small functions in `core/` so instructional workflows can be developed and reviewed independently.

## Figma Make tutor

[`apps/mtb-make/`](../apps/mtb-make/) is a separate Next.js app. Its UI and Payload collections live under that directory; the repository-level `.figma/make/` scripts target it for preview and publish. Payload is managed by Figma and is not required to run the Streamlit hub.

The apps share a teaching purpose, not a runtime or data store. Streamlit progress is session-scoped; tutor accounts and saved progress belong to Payload. A future link from the hub to the published tutor should be navigation only: it should not pass learner identity or progress in the URL.
