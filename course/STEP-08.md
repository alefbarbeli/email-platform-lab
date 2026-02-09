# STEP-08 – Deliverability & clipping guardrails

## Goal
Document the practical limits (Gmail 102KB, image host choices) and wire them into the preview manifest.

## What you will build
- Manifest entries recording template file sizes.
- Preview grid surfacing KB counts + Gmail clipping reminder.
- `docs/testing.md` describing QA matrix + “safe to send” checklist.

## Acceptance criteria
- Preview cards show KB numbers sourced from the manifest.
- Docs call out which screenshots to capture before executive reviews.
- Size logging proves Gmail won’t clip sample templates.

## Why this matters in production
Deliverability audits often start with “Show me your QA process.” Having a built-in matrix shows you’ve done this dance before.

## War story template
- Issue →
- Client(s) →
- Fix →
- Validation →

## Commands to run
```bash
pnpm --filter email-lab build
open apps/email-lab/docs/testing.md
```

## Suggested commit message
`docs(email-lab): add deliverability heuristics and manifest sizes`
