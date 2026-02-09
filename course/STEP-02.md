# STEP-02 – Email preview shell

## Goal
Create the standalone Email Lab package with a builder + preview server stub.

## What you will build
- `apps/email-lab/package.json` with `build`, `preview`, `lint` scripts.
- `scripts/build.js` that loads partials, hydrates templates, and writes `dist/`.
- `scripts/preview.js` that rebuilds on change and serves `dist/index.html`.
- Initial partials (`head`, `header`, `footer`) plus placeholder template entry.

## Acceptance criteria
- `pnpm --filter email-lab build` produces `dist/index.html` and a manifest.
- Preview server runs on `http://localhost:4178` and rebuilds when files change.
- Templates can reference partials using `{{> partialName}}` tokens.

## Why this matters in production
Having a deterministic local preview means you can debug Outlook quirks without buying Litmus seats. CI systems can later reuse the same builder for visual diffs.

## War story template
- Issue →
- Client(s) →
- Fix →
- Validation →

## Commands to run
```bash
pnpm --filter email-lab build
pnpm --filter email-lab preview
```

## Suggested commit message
`feat(email-lab): add local builder and preview shell`
