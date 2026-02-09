# STEP-05 – Outlook spacing clinic

## Goal
Capture the `<p>`/`<br>` spacing bug and show how to remediate with conditional comments.

## What you will build
- `corner-outlook-spacing.html` template with intentionally stacked paragraphs.
- Conditional shim table only MSO reads.
- Notes on collapsing `<br>` tags via the sanitization helper.

## Acceptance criteria
- Outlook desktop no longer inserts phantom 14px gaps between stacked paragraphs.
- Sanitizer removes duplicate `<br>` nodes.
- Preview page highlights the clinic entry in the manifest.

## Why this matters in production
Interview loops often ask “How do you debug Outlook 2019?” Having a reproducible artifact sells the story instantly.

## War story template
- Issue →
- Client(s) →
- Fix →
- Validation →

## Commands to run
```bash
pnpm --filter email-lab build
open apps/email-lab/dist/corner-outlook-spacing.html
```

## Suggested commit message
`feat(email-lab): document Outlook spacing remediation`
