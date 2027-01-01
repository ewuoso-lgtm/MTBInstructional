# Multimodal Tutor Buddy — Figma Make app

This Next.js/Payload app runs alongside the original Streamlit app. Streamlit's launch and setup instructions are unchanged in the repository root README.

Figma Make's lifecycle scripts live at the repository root under `.figma/make/`. They install and start this app for the Make preview. The app uses the Figma-managed Payload backend at runtime; the source tree does not include CMS records or credentials.

From the repository root, run `./.figma/make/install` to sync Make settings and install dependencies and `pnpm --dir apps/mtb-make exec tsc --noEmit` to check TypeScript. Use the Make preview for authentication and other backend-dependent flows.
