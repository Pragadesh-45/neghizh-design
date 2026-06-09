# Neghizh — Design System

**Neghizh** (Tamil **நெகிழ்** — *to soften, to loosen, to become flexible*) is a flexibility
product built for **desk workers** — developers, designers, and remote workers whose bodies have
quietly stiffened after years at a screen. Hips locked from sitting, neck forward, shoulders
rounded in. The product maps **37 muscle groups** (front and back), prescribes desk-specific
stretches, and builds a **5-minute daily habit**.

What ships today is the **marketing / waitlist website** (`negizh-web`): a single-page site with
a hero, an interactive body-map explorer, a three-phase roadmap, and a "get involved"
(waitlist / book-a-call / message) section. The mobile app is in development — the site itself
calls it "Phase 1: The Desk Body."

The brand voice is clinical-but-warm — it names the anatomy and the consequences, then gets you
moving. The signature look is a **dark, near-black warm canvas** with one decisive brick-red,
editorial Inter Tight headlines, and calm aurora-mesh motion. A **light (warm cream) theme** is
available via a toggle, but **dark is the default and the identity**.

---

## Sources

| Source | What it gave us |
|---|---|
| **`Pragadesh-45/negizh-web`** (GitHub, private) — `neghizh-web/` | The real product. Authoritative source for tokens, components, copy, and theme behaviour. |
| `src/theme/tokens.ts` + `src/index.css` | Exact dual-theme token values (dark default + light). |
| `src/theme/ThemeProvider.tsx` | The `[data-theme]` toggle mechanism (mirrored in the web kit). |
| `src/components/*` (Nav, Hero, Phases, WaitlistSection, Footer) | The screens the web UI kit recreates. |
| `src/stories/design-system/*` | The Storybook color / type / surface specimens. |
| `public/favicon.svg`, `og.svg`, `icons.svg` | Brand assets — copied into `assets/`. |

> **Note:** an earlier draft of this system was built from a standalone token-reference page that
> only captured the **light** theme and mis-framed the product as a mobile app. After importing
> the real `negizh-web` source, the foundations were corrected to the **dark-default dual-theme**
> system documented here. The original mobile-app reconstruction is kept in `ui_kits/app/` as a
> *speculative* companion (clearly labelled), since no app source exists yet.

Fonts (**Inter Tight**, **Inter**) are standard Google Fonts, loaded from the CDN — no
substitution needed.

---

## Content fundamentals

**Address.** Second person, direct, diagnostic. The product talks *to you about your body*:
"Your body remembers how to move." · "A flexibility app built for people whose bodies have
quietly stiffened up." The builder also speaks in first person in the waitlist section
("I read everything", "Talk to the builder") — it's a personal, founder-built product.

**Tone.** Clinical precision in plain language. It names real muscles (*iliopsoas*, *SCM*,
*trapezius*) and real consequences ("Hips locked from sitting, neck forward from screens"), then
makes them actionable. Calm and confident, never hype, never alarmist.

**Casing.** Sentence case for headlines and body. UPPERCASE is reserved for **eyebrow labels**
(`FOR DESK WORKERS`, `THE PLAN`, `PHASE 01`) at `+0.10em` tracking. Buttons are sentence case
with a trailing arrow ("Explore your body →", "Join waitlist", "Pick a time →").

**Sentence shape.** Short, declarative, often fragments stacked for rhythm: "37 muscle groups.
Exact stretches. 5 minutes a day." · "Three bodies. One app." · "The damage is slow and silent."

**Numbers as evidence.** Concrete figures carry credibility — *37* muscle groups, *120+* routines,
*5 min* daily, *3* phases. Don't invent stats.

**Gradient emphasis.** A single phrase per headline gets the red→orange clipped gradient
("how to move.", "waiting to move.") — never whole paragraphs.

**Emoji.** Essentially none on the website — confirmation states use a simple "✓" ("You're on
the list ✓", "Message sent — thank you ✓"). (The speculative app kit uses 🔥/🧘/⚠️ as semantic
icons; that is app-only, not the website voice.)

**Bilingual signature.** The Tamil நெகிழ் sits beside the wordmark in the nav as a quiet brand
mark. Footer reads "Made in Bengaluru · Built by @Pragadesh-45" — personal and place-rooted.

---

## Visual foundations

**Theme model.** Two themes, toggled via `[data-theme]` on the root. **Dark is default and the
brand identity:**

| Role | Dark (default) | Light |
|---|---|---|
| `--bg` | `#0A0707` near-black warm | `#FAF6F4` warm cream |
| `--surface` | `#120D0D` | `#F2EAE8` |
| `--card` | `#1A1111` | `#FFFFFF` |
| `--card-2` | `#201515` | `#FDF0EE` |
| `--red` | `#C23B3B` | `#B83232` |
| `--text` | `#F0E8E8` | `#1A0E0E` |
| `--text-2` | `#9A8585` | `#6B4B4B` |
| `--text-3` | `#5A4A4A` | `#A88585` |
| `--border` | `rgba(255,255,255,.06)` | `rgba(0,0,0,.07)` |

Both themes share the warm-red identity; only the canvas inverts. Everything carries warmth —
text is never pure white or pure black, borders are alpha-white (dark) / alpha-black (light).

**Secondary accents.** A warm **orange `#E06040`** (gradient highlight, "medium severity") and a
**steel blue `#2D618F` / `#4A90C4`** (body-map muscles, "low severity", "in development" badge).
Severity dots: red = high, orange = medium, blue = low.

**Type.** **Inter Tight** for all headings, labels, buttons, numerals — tight tracking
(`-0.02em` to `-0.04em`), weights 700–800, set large. **Inter** for body, often **weight 300** at
larger sizes for an airy editorial feel. Scale: display `clamp(44–76px)`, h2 `clamp(28–46px)`,
h1 `clamp(22–32px)`, h3 20, h4 16, body 13–18, eyebrow 10–12 uppercase.

**Gradients.** Three: text `linear-gradient(135deg,#C23B3B,#E06040,#D04830,#C23B3B)` (animated
`gradient-shift` 6s), button `linear-gradient(135deg,#C23B3B,#A02828)`, and the mark
`#C23B3B→#E06040`. No blue/purple ambient gradients.

**Backgrounds & texture.** Flat warm canvas, no photos. Two signature devices: (1) **irregular
aurora-mesh blobs** — large radial red/orange/blue gradients with organic `border-radius`,
heavy `blur(45–55px)`, drifting via `aurora-drift` (9–17s, varied delays) — concentrated behind
the hero; (2) a barely-there **fractal `noise` overlay at 0.025** on cards. Footer carries a thin
multi-color "horizon" gradient hairline.

**Glass & blur.** The nav and hero "what we map" card are translucent with
`backdrop-filter: blur(16–24px) saturate(160–180%)`. Glass cards use `rgba(255,255,255,0.04)`
(dark) / `rgba(255,255,255,0.7)` (light) with an inset top highlight. Blur = "floating above."

**Cards.** Radius 14 (standard) / 20 (glass). Active/featured cards get a red-dim border, an
inset red top-highlight, a faint red outer glow, and a 2px gradient top border. Inactive cards
sit at `opacity .65` on `--surface` and brighten on hover. Always a hairline border + soft warm
shadow; never hard black shadows.

**Motion.** Calm, physiological. `aurora-drift` (mesh blobs), `gradient-shift` (text), `pulse-dot`
(live/severity indicators, 2.5–3s), `fadeUp` (section entrance). Theme switch cross-fades over
`.3s`. Plain `ease`; nothing springy.

**Hover / press.** Primary button lifts `translateY(-1px)` + intensifies its red glow + slight
opacity drop. Secondary/ghost: background and border step up one level toward `--text`. Inputs:
border → `--red-dim` + a 3px `--red-light` focus ring; invalid → red border + a 4px shake.

**Layout.** Sticky translucent nav (56px, z-100). Centered content, max-width 1200 (hero/phases)
or 900 (waitlist). Hero is a `1fr 420px` two-column grid (stacks on mobile). Generous 64–96px
section padding.

**Body-map illustration.** The interactive explorer (a large standalone canvas in the real app)
renders muscles in steel blue over a dark navy body, with the active/target muscle in brand red.
This is the one place cool tones dominate, by design.

---

## Iconography

- **Inline SVG, Lucide-style** is the icon language: 1.5–2px strokes, round caps. The site uses a
  **sun/moon** pair for the theme toggle, **checkmarks** in phase checklists and confirmations,
  and a **GitHub mark** in the footer. These are recreated verbatim in
  `ui_kits/web/components/WebIcons.jsx`.
- **`assets/social-icons.svg`** (`public/icons.svg` from the repo) is an SVG symbol sprite of
  social glyphs (Bluesky, etc.) — note its source uses a purple template stroke that is *not*
  on-brand; prefer the inline brand-colored icons.
- **Unicode glyphs** as affordances: arrows `→`, the bullet `·`, severity/live **dots** (colored
  circles, often pulsing).
- **Brand mark / favicon** (`assets/favicon.svg`): a red (`#C23B3B`) rounded square with a serif
  "N". The nav wordmark is `Neghizh` (Inter Tight 700) + the Tamil `நெகிழ்` in the red→orange
  gradient.
- **`assets/og.svg`** is the social share card.
- **No bundled icon font.** Emoji are **not** part of the website vocabulary (app kit only).

---

## Index — what's in this folder

| File / folder | What it is |
|---|---|
| `README.md` | This document. |
| `styles.css` | **Root entry** — `@import`s the fonts + `colors_and_type.css` + `neghizh.css`. Link this one file. |
| `colors_and_type.css` | Dual-theme color variables (dark default + light) + type scale. |
| `neghizh.css` | Tokens (radius, spacing, shadows, transitions), type utilities, components, animations. |
| `SKILL.md` | Agent-Skill manifest (works as a downloadable Claude skill / Claude Code skill). |
| `preview/` | Specimen cards for the Design System tab (colors, type, spacing, components, motion, brand). |
| `ui_kits/web/` | **Neghizh website** UI kit — faithful dual-theme recreation of the live marketing site (Nav + theme toggle, Hero, Phases, Waitlist, Footer), from reusable JSX. The primary kit. |
| `ui_kits/app/` | **Speculative mobile-app** kit (onboarding → session → progress → muscle explorer). Built before the app exists, from tokens — treat as exploratory, not canonical. |
| `assets/` | `favicon.svg`, `og.svg`, `social-icons.svg` from the repo. |

**Quick start:** link `styles.css`, then use the `.t-*`, `.btn-*`, `.card-*`, `.badge-*` classes,
or copy the JSX components from `ui_kits/web/`. Default to **dark**; set `data-theme="light"` on
the root for the light alternative. See `ui_kits/web/index.html` for a full worked example.
