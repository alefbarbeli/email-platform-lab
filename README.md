# email-platform-lab

A self-contained “school” for production-grade HTML email engineering plus an internal Growth Admin Portal mock. The repo is structured as a sequence of course steps under `./course`, each mapping to a feature-ready commit.

## Apps at a glance

| App | Path | Stack | Purpose |
| --- | --- | --- | --- |
| Email Lab | `apps/email-lab` | Node 18 scripts + hand-coded HTML | Author, build, and preview realistic templates (newsletter, transactional, promo, and corner-case clinics). |
| Growth Admin Portal | `apps/admin-portal` | React + TypeScript + Vite + Tailwind + shadcn/ui | Demonstrate a Campaign Approval Flow that references the email QA world (roles, dialogs, audit log, preview checklist). |
| Email Builder | `apps/email-builder` | Next 16 + React 19 + Tailwind CSS v4 + dnd-kit | Drag-and-drop visual builder for marketing + lifecycle blocks with JSON import/export to pair with the lab templates. |

## Quick start

```bash
git submodule update --init --recursive
pnpm install
pnpm dev           # runs email preview server, admin portal, and builder together
pnpm dev:email     # only rebuild + serve email templates on :4178
pnpm dev:portal    # only run Vite dev server on :4173
pnpm dev:builder   # only run the Next.js builder on :3000
pnpm build         # runs workspace builds (emails + portal)
```

- Email previews live at `http://localhost:4178`. `dist/index.html` lists every template and shows the current payload size in KB to guard against Gmail clipping.
- The admin portal boots at `http://localhost:4173` and pulls mock campaign data that links back to the email previews.
- The drag-and-drop builder runs at `http://localhost:3000`, letting you compose new layouts visually before back-porting the HTML into the email lab.
- If you cloned this repo fresh, re-run `git submodule update --init --recursive` whenever the email builder submodule moves forward so you get the newest blocks.

## Email Lab highlights
- Component-like partials (`partials/*.html`) keep headers, buttons, and footers consistent. Tokens such as `{{CTA_URL}}` are hydrated per template.
- `scripts/build.js` trims duplicate `<br>` tags, writes manifest metadata, and builds a static preview grid.
- `scripts/sanitize.js` documents exactly how Outlook junk gets scrubbed. Run it alone to see before/after output.
- `apps/email-lab/docs/testing.md` captures the pragmatic QA matrix (Apple Mail, Gmail, Outlook, Yahoo) plus a “safe to send” checklist and screenshot heuristics.
- Corner-case templates live alongside the “real” ones (`darkmode-strategies.html`, `corner-outlook-spacing.html`, `accessibility-localization.html`) so you can demo fixes in interviews.

## Growth Admin Portal highlights
- Uses shadcn/ui-style primitives (buttons, cards, tables, dialogs, tabs, toasts) so teams can extend the UI with familiar patterns.
- Zustand store enforces Draft → In Review → Approved/Rejected with validation rules (QA must pass before review; no approval without a subject line).
- Preview Quality checklist references the email templates directly, reinforcing how internal tools integrate with the sending pipeline.
- Audit log and role switcher show how internal tools prioritize clarity + guardrails over public-facing polish. Documentation inside the portal spells out these trade-offs for interviewers.
- Vitest specs (`src/store.test.ts`) cover permissions + transitions so you can talk about safety nets.

## Email Builder highlights
- Vercel v0-powered Next.js app with Tailwind v4 + `dnd-kit` for block-level drag/drop and keyboard-friendly reordering.
- Palette items cover headers, hero blocks, text, images, and footers—each serialised to JSON so you can export/import templates alongside the static email lab files.
- Inspector panel exposes props (copy, colors, spacing) with live preview + dark mode toggle so you can test inversion behavior quickly.
- Local file import/export plus per-block delete/duplicate affordances make it a realistic pre-flight prototyper before handing HTML to ESP tooling.

## Interview pack
The `INTERVIEW_PACK.md` file distills 4 ready-to-tell war stories (Outlook spacing, bulletproof CTAs, dark mode resilience, approval guardrails) with links back to the exact templates/steps.

## Client matrix + QA heuristics
Use the matrix inside `apps/email-lab/docs/testing.md` as your local “litmus replacement”. It explains which clients to check, what “safe to send” means, and which screenshots to capture before exec reviews.

## Course structure
`/course/INDEX.md` lists the 13 steps. Each `STEP-XX.md` includes:
- Goal + What you’ll build
- Acceptance criteria + why it matters in production
- War story template scaffold
- Commands and a suggested commit message

Work through the steps sequentially to build intuition the same way you’d review a real PR series.
