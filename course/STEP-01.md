# STEP-01 – Monorepo bootstrap

## Goal
Stand up the pnpm-based workspace so both the email lab and admin portal can live in one repo.

## What you will build
- Root `package.json` with shared dev scripts (`dev`, `dev:email`, `dev:portal`, `build`, `test`).
- `pnpm-workspace.yaml` targeting `apps/*`.
- `tsconfig.base.json` for shared TypeScript preferences.
- Empty app directories for `email-lab` and `admin-portal`.

## Acceptance criteria
- `pnpm install` succeeds without warnings on macOS/Linux/Windows.
- `pnpm dev:email` and `pnpm dev:portal` both fail gracefully (apps empty) instead of crashing pnpm.
- Repository name is `email-platform-lab` and marked private.

## Why this matters in production
A single workspace removes version drift between tooling for HTML emails and the internal QA portal. Keeping scripts consistent is critical when infra teams audit how growth engineers ship email.

## War story template
- Issue →
- Client(s) →
- Fix →
- Validation →

## Commands to run
```bash
pnpm install
pnpm dev
```

## Suggested commit message
`chore: bootstrap pnpm workspace`
