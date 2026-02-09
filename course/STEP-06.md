# STEP-06 – Dark mode strategies

## Goal
Deliver a reference template that shows safe color pairs, logo swaps, and why Outlook behaves differently.

## What you will build
- `darkmode-strategies.html` template with `prefers-color-scheme` styles.
- Light + dark logo swap markup.
- Notes about `data-ogsc` and duplication of `bgcolor` attributes.

## Acceptance criteria
- Apple Mail + Gmail respect the custom dark palette.
- Outlook desktop ignores the media query yet still looks acceptable.
- Preview instructions tell reviewers what to toggle.

## Why this matters in production
Executives screenshot dark mode more than light. Showing resilience upfront prevents “it inverted weirdly” escalations before GDPR emails ship.

## War story template
- Issue →
- Client(s) →
- Fix →
- Validation →

## Commands to run
```bash
pnpm --filter email-lab build
open apps/email-lab/dist/darkmode-strategies.html
```

## Suggested commit message
`feat(email-lab): add dark mode resilience reference`
