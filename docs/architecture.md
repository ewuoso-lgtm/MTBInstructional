# Architecture

The entry point configures Streamlit and selects a screen. Screens live in `pages/`. Reusable display elements live in `components/`. Functions in `core/` contain application logic and should not import Streamlit or render UI. Public placeholder content belongs in `data/`; private credentials belong in Streamlit secrets or environment variables.

Keep provider-specific calls behind small functions in `core/` so instructional workflows can be developed and reviewed independently.
