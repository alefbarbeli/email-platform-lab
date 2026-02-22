# STEP-13 – Visual email builder playground

## Goal
Add a drag-and-drop builder so designers can prototype layouts before back-porting the HTML into the email lab.

## What you will build
- `apps/email-builder`: Next.js 16 + React 19 app using Tailwind v4 and `dnd-kit` for block reordering.
- Block palette (header, hero, text, image, footer) and sortable canvas with inspector controls.
- JSON import/export actions so teams can iterate offline and share templates.
- Dark-mode toggle + preview switch that mirrors the real email client heuristics.

## Acceptance criteria
- `pnpm --filter email-builder dev` boots on `http://localhost:3000` with palette, canvas, and inspector panels.
- Dragging new blocks from the palette or reordering existing blocks updates the canvas instantly.
- Export writes a JSON file and re-importing it rehydrates the same layout without console errors.
- Dark mode + preview toggles visually flip the canvas without affecting editing affordances.

## Why this matters in production
Having a visual sandbox lets PMs and designers align on structure before anyone dives into Word/Outlook hacks. It shortens the feedback loop and makes live debugging sessions during interviews more compelling.

## War story template
- Issue →
- Client(s) →
- Fix →
- Validation →

## Commands to run
```bash
git submodule update --init --recursive
pnpm dev:builder
pnpm --filter email-builder lint
```

## Suggested commit message
`feat(email-builder): add drag-and-drop visual playground`
