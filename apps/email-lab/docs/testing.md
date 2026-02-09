# Email Lab Testing Guide

## Client matrix (local-first)
| Client | Device | Why it matters |
| --- | --- | --- |
| Apple Mail 16 | macOS / iOS | Accurate WebKit rendering + dark mode preview |
| Gmail Web + Android | Webmail + mobile variations | Largest share, aggressive clipping rules |
| Outlook 2019 (Win) | Word engine | Worst-case spacing + VML fallback |
| Outlook.com | Edge/Web | Unique dark mode inversion + data-ogsc hints |
| Yahoo Mail | Web | Older CSS parser, catches reset issues |

## Safe-to-send checklist
1. Run `pnpm --filter email-lab build` and open `dist/index.html`.
2. Inspect each template body size (`Manifest` logs size) and keep under 90KB.
3. Validate links using keyboard-only navigation.
4. Toggle dark mode at the OS level; confirm `logo-dark` swaps appear.
5. Use browser devtools to emulate 320px width and ensure columns stack cleanly.
6. Paste HTML into Outlook (Word) while offline to eyeball spacing before handoff.

## Screenshot heuristics
- Capture hero sections + CTA states for at least Gmail + Outlook to discuss in interviews.
- Snapshot the `Outlook Spacing Clinic` example after messing with `<p>` tags to show debugging expertise.
- Save sanitized before/after output (see `scripts/sanitize.js`) to explain maintenance tooling.
