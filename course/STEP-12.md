# STEP-12 – Tests + interview pack

## Goal
Lock the workflow down with unit tests and stitch together the storytelling docs.

## What you will build
- Vitest specs covering role permissions + transition validation.
- `INTERVIEW_PACK.md` summarizing war stories + deep links.
- README + course index updates with commands and expectations.

## Acceptance criteria
- `pnpm --filter admin-portal test` passes on CI.
- Interview pack references at least 3 scenarios (Outlook spacing, dark mode, approvals).
- README explains how to run each app plus “Interview Pack” callout.

## Why this matters in production
Anybody can hack together a demo. Showing automated checks + curated notes demonstrates you can onboard new engineers quickly.

## War story template
- Issue →
- Client(s) →
- Fix →
- Validation →

## Commands to run
```bash
pnpm --filter admin-portal test
pnpm test
```

## Suggested commit message
`test: cover approval rules + add interview materials`
