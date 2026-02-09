# STEP-04 – Bulletproof CTA component

## Goal
Abstract the CTA into a reusable VML + HTML hybrid the marketing team can drop anywhere.

## What you will build
- `partials/button.html` with Outlook VML + non-MSO fallback.
- Tokens for `CTA_URL` + `CTA_LABEL` per template.
- Documentation snippet explaining why VML is still necessary.

## Acceptance criteria
- CTA renders with rounded corners on Outlook 2016/2019 Windows.
- CTA color + label configurable via `data/templates.json`.
- Templates fall back gracefully when MSO conditionals strip CSS.

## Why this matters in production
Most production outages come from CTA regressions (tracking parameters, shading) so locking the component down prevents runaway QA cycles.

## War story template
- Issue →
- Client(s) →
- Fix →
- Validation →

## Commands to run
```bash
pnpm --filter email-lab build
open apps/email-lab/dist/promo-cards.html
```

## Suggested commit message
`feat(email-lab): add bulletproof CTA partial and wiring`
