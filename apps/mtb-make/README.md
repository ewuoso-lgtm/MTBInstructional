# Multimodal Tutor Buddy — Figma Make app

This Next.js/Payload tutor is the interactive companion to the [Streamlit instructional hub](../../README.md). It provides interactive lessons and quizzes, account-backed lesson progress, and instructor resources. It does not read Streamlit's sample data or share its session progress.

## Run in Figma Make

Open the connected Make project and use its preview. The [repository-level lifecycle scripts](../../.figma/make/) install dependencies and start the tutor from this directory. Figma supplies the managed Payload backend at runtime; the repository contains neither CMS records nor credentials.

## Verify changes

Use the Node and pnpm versions in the root [`.mise.toml`](../../.mise.toml). Run from the repository root:

```sh
./.figma/make/install
pnpm --dir apps/mtb-make exec tsc --noEmit
NODE_ENV=production pnpm --dir apps/mtb-make run build
```

The install script syncs Make site settings and installs from the tutor lockfile. Type checking and the production build don't verify the live backend. In the Make preview, check sign-in, lesson progress after reload, and instructor access when changes affect those flows.

## Publish

Publish the tutor from the connected Figma Make project so it uses the managed Payload runtime. After publishing, smoke-test the published URL separately from the Streamlit hub. Add a link from the hub only once the tutor has a stable published URL.
