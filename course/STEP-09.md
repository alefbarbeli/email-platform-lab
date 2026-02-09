# STEP-09 – Accessibility & localization stress tests

## Goal
Combine long multilingual strings, RTL text, semantic hints, and personalization tokens into a single template.

## What you will build
- `accessibility-localization.html` template with `<abbr>`, `<figure>`, `lang` + `dir` attributes.
- Guidance reminding teams to leave CRM tokens such as `{{FIRST_NAME}}` untouched.
- Preview callouts showing how to capture alt-text friendly screenshots.

## Acceptance criteria
- Screen readers can parse headings via semantic tags.
- RTL text renders right-aligned but doesn’t break table layout.
- Tokens remain intact through the build step (no accidental replacements).

## Why this matters in production
Localization tickets pile up fast. Showing resilience to overflow strings and bidi text proves this “course” reflects the real world.

## War story template
- Issue →
- Client(s) →
- Fix →
- Validation →

## Commands to run
```bash
pnpm --filter email-lab build
open apps/email-lab/dist/accessibility-localization.html
```

## Suggested commit message
`feat(email-lab): add accessibility + localization reference`
