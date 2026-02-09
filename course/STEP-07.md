# STEP-07 – Sanitization middleware

## Goal
Provide a tiny script that normalizes Outlook/Word junk before send-off.

## What you will build
- `scripts/sanitize.js` exporting `sanitizeHtml`.
- Demo CLI path showing before/after strings.
- Docs describing which patterns are stripped (duplicate `<br>`, unsafe styles, empty `<p>` tags).

## Acceptance criteria
- `node apps/email-lab/scripts/sanitize.js` logs both “Before” and “After”.
- Build pipeline runs sanitizer before writing each template.
- Commentary explains why each rule exists (security vs rendering).

## Why this matters in production
When designers paste in content from Google Docs, inline styles mutate. Sanitization is cheaper than telling 20 PMs to stop using rich text editors.

## War story template
- Issue →
- Client(s) →
- Fix →
- Validation →

## Commands to run
```bash
node apps/email-lab/scripts/sanitize.js
pnpm --filter email-lab build
```

## Suggested commit message
`feat(email-lab): add Outlook-focused sanitizer`
