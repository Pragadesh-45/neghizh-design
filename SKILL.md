---
name: neghizh-design
description: Use this skill to generate well-branded interfaces and assets for Neghizh — a flexibility app for desk workers — either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `README.md` file within this skill, and explore the other available files.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and
create static HTML files for the user to view. If working on production code, you can copy
assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or
design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_
production code, depending on the need.

## What's here
- `README.md` — full context: brand story, content fundamentals, visual foundations, iconography, manifest.
- `styles.css` — **root entry**; link this one file (it `@import`s the fonts + foundations + components).
- `colors_and_type.css` — dual-theme color variables (DARK default + light) + type scale.
- `neghizh.css` — full token + component stylesheet (buttons, cards, inputs, badges, modal, animations).
- `preview/` — token + component specimen cards.
- `ui_kits/web/` — faithful recreation of the live Neghizh **marketing website** (dual-theme), the primary kit and best reference for assembling real screens.
- `ui_kits/app/` — speculative mobile-app kit (no app source exists yet) — exploratory, not canonical.

## Fast start
1. Link **`styles.css`** (it pulls in Google Fonts `Inter Tight` + `Inter` and the foundations).
2. Default to **dark** (the brand identity). Set `data-theme="light"` on the root for the warm-cream alternative.
3. Use the utility classes: `.t-display/.t-h2/.t-body-*` for type, `.btn-primary/.btn-ghost`
   for buttons, `.card/.card-glass`, `.badge-*`, `.eyebrow`; or copy JSX from `ui_kits/web/`.
4. One decisive brick-red on a warm near-black canvas. Sentence case; UPPERCASE only for eyebrow
   labels. Aurora-mesh + calm motion. See README for the full rules.
