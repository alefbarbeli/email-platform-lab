# Interview Pack

Use these quick prompts when someone asks “Tell me about a gnarly email bug.” Each story includes handy links back into the repo.

## 1. Outlook spacing clinic
- Issue: Word-based Outlook added 14px gaps between stacked paragraphs.
- Client(s): B2B finance users on Outlook 2019 desktop.
- Fix: Inserted MSO-only shim tables + sanitizer that collapses duplicate `<br>` tags (`course/STEP-05.md`, `apps/email-lab/templates/corner-outlook-spacing.html`).
- Validation: Compared screenshots from Outlook desktop + Apple Mail; size stayed <50KB, so Gmail didn’t clip.

## 2. Bulletproof CTA buttons
- Issue: Legacy CTA images failed color contrast + tracking in Outlook.
- Client(s): Consumer growth campaigns hitting older corporate laptops.
- Fix: Created a reusable VML-powered button partial that accepts tokens (`course/STEP-04.md`, `apps/email-lab/partials/button.html`).
- Validation: Confirmed VML render via Word preview + regular browsers using the email preview grid.

## 3. Dark mode resilience
- Issue: Apple Mail + Gmail inverted backgrounds differently, nuking brand colors.
- Client(s): Exec newsletter readers on iOS/macOS.
- Fix: Built `darkmode-strategies.html` with duplicated `bgcolor`, paired logos, and safe contrast values (`course/STEP-06.md`).
- Validation: Manual QA via macOS Mail dark mode + Gmail web + Outlook.com (data-ogsc hints kept logos stable).

## 4. Approval guardrails in internal tools
- Issue: Teams were promoting Draft campaigns straight to send without QA or comments.
- Client(s): Internal growth managers using the mock Growth Admin Portal.
- Fix: Role-based workflow with Zustand + shadcn dialogs; QA checklist references actual email templates (`course/STEP-11.md`, `apps/admin-portal/src`).
- Validation: Vitest specs for permissions + UI walkthrough filmed with the local dev servers.
