# STEP-11 – Campaign approval flow

## Goal
Build the end-to-end workflow: campaign list → detail → dialog-driven status changes with comments.

## What you will build
- Mock campaign data referencing email preview URLs.
- Zustand store that enforces Draft → In Review → Approved/Rejected.
- Role switcher tabs + dialogs for approve/reject with audit log entries.
- Preview Quality checklist component connected to QA pass toggle.

## Acceptance criteria
- Editors can only move Draft → In Review once QA checklist is marked complete.
- Approvers can only act on “In Review” items and must provide a comment.
- Audit log records every transition with timestamp + actor role.

## Why this matters in production
Interviewers want proof you can connect UI state to workflow guardrails. This mirrors how many B2B teams police risky sends without hooking into real auth.

## War story template
- Issue →
- Client(s) →
- Fix →
- Validation →

## Commands to run
```bash
pnpm --filter admin-portal dev
```

## Suggested commit message
`feat(admin-portal): wire campaign approval workflow`
