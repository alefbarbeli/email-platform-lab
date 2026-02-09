# STEP-10 – Admin portal scaffold

## Goal
Spin up the Vite + React + Tailwind app with shadcn-style primitives to host the approval UI.

## What you will build
- `apps/admin-portal` Vite project (TypeScript, Tailwind, shadcn/ui components).
- Shared UI primitives (button, card, table, tabs, dialog, toasts).
- Basic layout shell referencing “Growth Admin Portal (Mock)”.

## Acceptance criteria
- `pnpm --filter admin-portal dev` boots Vite on port 4173.
- Shadcn components compile without runtime warnings.
- Layout renders placeholder copy verifying fonts/colors load.

## Why this matters in production
Internal tooling rarely matches marketing stack, but we still need modern DX to iterate quickly when approvals change daily.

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
`feat(admin-portal): scaffold Vite + shadcn UI shell`
