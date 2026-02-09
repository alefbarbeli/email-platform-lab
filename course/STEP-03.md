# STEP-03 – Newsletter layout fundamentals

## Goal
Ship the two-column newsletter template with real responsive + stacking behavior.

## What you will build
- `newsletter.html` template referencing shared partials.
- Preheader handling + Gmail clipping note.
- QA matrix callout + hero art demonstrating image gap fixes.

## Acceptance criteria
- Template stays under 50KB after build.
- Two columns collapse to single column ≤600px.
- Gmail image gaps removed via `display:block`.

## Why this matters in production
Editorial teams care about repeatable modules. Shipping the base newsletter early clarifies how marketing and lifecycle campaigns compose table layouts without a framework.

## War story template
- Issue →
- Client(s) →
- Fix →
- Validation →

## Commands to run
```bash
pnpm --filter email-lab build
open apps/email-lab/dist/newsletter.html
```

## Suggested commit message
`feat(email-lab): add responsive newsletter template`
