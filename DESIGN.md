---
version: "1.0"
name: "ardhyanovri-editorial-design-system"
site: "https://ardhyanovri.my.id"
description: "White editorial engineering portfolio design system built on Apple HIG light surfaces, crisp monochrome ink hierarchy, restrained #0071E3 interactive accents, and technical datasheet typography for static HTML and hand-written CSS."
source_tokens:
  - "public/css/tokens.css"
  - "public/css/base.css"
  - "public/css/white.css"
  - "public/css/home.css"
  - "public/css/labs.css"
  - "public/css/audit.css"

colors:
  canvas: "#ffffff"
  surface: "#ffffff"
  surface-2: "#f5f5f7"
  surface-3: "#ececef"
  surface-telemetry: "#fbfbfd"
  ink: "#1d1d1f"
  ink-secondary: "#6e6e73"
  ink-tertiary: "#86868b"
  ink-high-contrast-2: "#38383b"
  ink-high-contrast-3: "#525258"
  rule: "#e5e5ea"
  rule-strong: "#d2d2d7"
  rule-hairline: "rgba(0, 0, 0, 0.08)"
  accent: "#0071e3"
  accent-hover: "#0077ed"
  accent-ink: "#ffffff"
  accent-soft: "rgba(0, 113, 227, 0.08)"
  btn-primary-bg: "#1d1d1f"
  btn-primary-hover: "#0077ed"
  btn-secondary-border: "#dedee2"
  btn-secondary-hover-bg: "#f5f5f7"
  btn-secondary-hover-border: "#d2d2d7"
  provenance-ink: "#047857"
  provenance-bg: "rgba(16, 185, 129, 0.10)"
  provenance-border: "rgba(16, 185, 129, 0.45)"
  glass-header: "rgba(255, 255, 255, 0.78)"
  glass-toolbar: "rgba(255, 255, 255, 0.74)"
  glass-badge: "rgba(255, 255, 255, 0.86)"
---

# DESIGN.md — `ardhyanovri.my.id`

Canonical visual specification for AI coding agents editing this repository. Read this file before modifying any HTML or CSS in `public/`.

## 1. Visual Theme & Aesthetic Direction

- **Core identity:** Light editorial engineering portfolio inspired by Apple Human Interface Guidelines (HIG) paired with technical datasheet clarity.
- **Audience:** Hiring managers, systems engineers, and technical reviewers skimming from LinkedIn or GitHub. They verify whether projects, measurements, and claims are real within seconds.
- **Tone:** Quiet authority, high signal-to-noise ratio, generous whitespace, and evidence-first layouts. Never use generic SaaS gradients, neon glows, decorative dark-mode hero cards, or marketing hype.
- **Stack invariant:** Static HTML + hand-written CSS + vanilla JavaScript with zero runtime npm dependencies.
- **Active stylesheet cascade:**
  1. `public/css/tokens.css` (custom properties, fonts, dynamic type scale, easing)
  2. `public/css/base.css` (resets, core grids, semantic layout primitives)
  3. `public/css/white.css` (light editorial surface overrides, header, buttons, cards, high-contrast rules)
  4. `public/css/audit.css` (loads after `white.css` on every editorial page, so its values win: container, header, buttons, focus ring, gallery grid, evidence layouts)
  5. Page-specific sheets where needed: `public/css/home.css` (home profile/contact), `public/css/labs.css` (Systems Lab bento & telemetry strip).
- **Deprecated styles:** Do not revive or reference removed legacy stylesheets (`portfolio.css`, `apple.css`) or dark navy instrument themes on editorial pages.

## 2. Color System & Semantic Roles

`color-scheme: light` is locked across all editorial pages.

| Role | Token / Value | Usage |
| --- | --- | --- |
| Primary canvas | `--bg: #ffffff` | Page background, primary reading surfaces, cards |
| Secondary surface | `--surface-2: #f5f5f7` | Alternating work/footer bands, soft inputs, neutral pills |
| Tertiary surface | `--surface-3: #ececef` | Subtle inset containers, code chips (`#f2f2f5` in Labs) |
| Telemetry strip | `#fbfbfd` | `.silicon-bar` metric summary strip on Labs pages |
| Primary ink | `--ink: #1d1d1f` | Headings, body copy, primary CTA fill |
| Secondary ink | `--ink-2: #6e6e73` | Supporting copy, metadata, `.label`, muted nav links (`#68686d`) |
| Tertiary ink | `--ink-3: #86868b` | Captions, mono field keys (`#77777c` in telemetry) |
| Hairline borders | `--rule: #e5e5ea`, `--rule-strong: #d2d2d7`, `--rule-hairline: rgba(0,0,0,.08)` | 1px card frames, dividers, section separators (`--rule-hairline` below the header) |
| Interactive accent | `--accent: #0071e3`, `--accent-hover: #0077ed`, `--accent-soft: rgba(0,113,227,.08)` | Inline action links (`.link-arrow`, `.text-button`), `.eyebrow` labels, primary button hover, `:focus-visible` rings, active mobile nav item |
| Primary button | `#1d1d1f` bg / `#ffffff` text (`#0077ed` hover) | Primary CTA (`.btn.primary`) — ink-black at rest, blue on hover only |
| Verified provenance | `#047857` text, `rgba(16,185,129,.1)` bg, `rgba(16,185,129,.45)` border | `.provenance-summary` and `.silicon-val[data-ok="true"]` only |

**Color discipline:**
- Reserve `#0071e3` strictly for interactive affordances, arrows, text buttons, eyebrows, and focus outlines. Do not flood backgrounds or card headers with blue.
- Reserve emerald `#047857` exclusively for verified live status/provenance readouts paired with explicit text labels.
- Under `@media (prefers-contrast: more)`, step secondary and tertiary inks up to `--ink-2: #38383b` and `--ink-3: #525258`.

## 3. Typography & Optical Hierarchy

### Font Families (self-hosted in `public/fonts/`)
- **Display (`--f-display`) & Body (`--f-body`):** `-apple-system, BlinkMacSystemFont, "SF Pro Display" / "SF Pro Text", "Inter", "Segoe UI", system-ui, sans-serif` (`public/fonts/inter-latin.woff2`, weights `100 900`, `font-display: swap`).
- **Monospace (`--f-mono`):** `"SF Mono", "JetBrains Mono", ui-monospace, "Cascadia Mono", monospace` (`public/fonts/jetbrains-mono-latin.woff2`, weights `100 800`, `font-display: swap`).

### Dynamic Type Scale (`public/css/tokens.css`, 16px root)
| Level | Size Token | Tracking | Leading |
| --- | --- | --- | --- |
| Display | `--t-display: clamp(2.375rem, 1.65rem + 3.1vw, 3.5rem)` | `-0.028em` | `1.07` |
| Title 1 | `--t-title1: clamp(1.75rem, 1.35rem + 1.5vw, 2.5rem)` | `-0.022em` | `1.12` |
| Title 2 | `--t-title2: clamp(1.25rem, 1.1rem + 0.55vw, 1.5rem)` | `-0.018em` | `1.2` |
| Title 3 | `--t-title3: 1.25rem` | `-0.014em` | `1.2` |
| Headline / Body | `--t-body: 1.0625rem` (`17px`) | `-0.022em` | `1.47` (`1.59` prose, `1.68` for `p.prose`) |
| Callout / Subhead | `--t-callout: 1rem` / `--t-subhead: 0.9375rem` | `-0.02em` / `-0.016em` | `1.47` |
| Footnote | `--t-footnote: 0.8125rem` | `-0.006em` | `1.38` |
| Caption 1 / 2 | `--t-caption1: 0.75rem` / `--t-caption2: 0.6875rem` | `0em` / `0.006em` | `1.33` |

### Typographic Rules
- Headings use `font-weight: 600` and `text-wrap: balance`; paragraphs use `text-wrap: pretty`.
- Numeric readouts, benchmark values, and telemetry cells use `font-family: var(--f-mono)` and `font-variant-numeric: tabular-nums`.
- Section labels stay sentence-case in the body font at `0.75rem`: `.label` has weight `500` and `--ink-2`, `.eyebrow` has weight `600` and `--accent`.
- `<dt>` terms (`.facts dt`, `.spec-row dt`) use the same sentence-case body font at `0.75rem`, not monospace.
- **Intentional datasheet exception (keep as designed):** uppercase monospace telemetry keys on the Labs page (`.silicon-label`, `.console-kicker`).

## 4. Layout, Spacing, Radii & Elevation

- **Max width container:** `.container` = `width: min(100% - 2.5rem, 1120px)`.
- **Sticky header:** `.site-header`, height `76px` (`64px` at `<= 767px`), translucent frosted glass `background: rgba(255,255,255,.78)`, `backdrop-filter: saturate(180%) blur(20px)`, bottom border `1px solid rgba(0,0,0,.08)`.
- **Hero grid:** Two-column asymmetric split (`minmax(0, 1.2fr) minmax(0, .8fr)`, gap `2.5rem`, vertical padding `36px 0 40px`), collapsing to single column below `767px`.
- **Card & credential grids:** `.project-grid` has 4 columns (3 at `<= 999px`, 2 at `<= 767px`, 1 at `<= 539px`), `.cert-grid` has 3 and `.suite-grid` has 2; Labs uses a 12-column bento grid (`.labs-bento`) and 5-cell telemetry strip (`.silicon-bar`).
- **Border radii:** `--r-xs: 6px`, `--r-sm: 10px`, `--r-md: 14px`, `--r-lg: 20px`, `--r-xl: 28px`, `--r-pill: 980px`. Buttons and filters use `--r-pill`; `.brand-mark` uses `9px` (`32x32px`, `/favicon.svg` as its image).
- **Elevation:** Flat by default with `1px` hairline borders. Use `--shadow-sm` (`0 1px 2px rgba(0,0,0,.04)`), `--shadow` (`0 2px 8px rgba(0,0,0,.04), 0 12px 28px -8px rgba(0,0,0,.08)`), and `--shadow-lift` only on featured media or gentle hover states. Buttons never carry drop shadows.
- **Responsive breakpoints:** `<= 1100px` (header links collapse into the menu, detail pages get one column), `<= 1024px` (base layout tightens), `<= 767px` (single-column stack & mobile sheet nav), `<= 560px` / `<= 420px` (compact lab control grids).

## 5. Component & Interaction Patterns

- **Buttons (`.btn`):** Height `44px` (`38px` for `.sm`), radius `--r-pill`, `font-weight: 500`, `box-shadow: none`. Secondary buttons use `#ffffff` fill + `#dedee2` border (`#f5f5f7` fill + `#d2d2d7` border on hover). Active press uses `transform: scale(.97)` over `90ms` with no jarring lift.
- **Navigation:** Inline horizontal `.nav-links` (`0.8125rem`, `#68686d`, active `aria-current="page"` in `#1d1d1f` on `#f4f4f5`). Mobile drawer (`.sheet`) slides down `5px` over `220ms` using `inert` when closed.
- **Glass materials:** Apply `--glass*` and `--backdrop-material` (`saturate(180%) blur(20px)`) **only** behind floating/sticky bars (`.site-header`, `.toolbar`), never on body content cards.
- **Status indicators:** Runtime dots (`.webgl-dot`, `.status-dot`) must always pair color with an explicit text readout beside them.
- **Motion curves:** `--ease-out: cubic-bezier(.22, 1, .36, 1)`, `--ease-in-out: cubic-bezier(.65, 0, .35, 1)`, `--ease-spring: cubic-bezier(.16, 1, .3, 1)`. Restrained transitions only; respect `@media (prefers-reduced-motion: reduce)` unconditionally.

## 6. Accessibility, Guardrails & Off-Limits

- **Focus & navigation:** Global `:focus-visible { outline: 2px solid var(--accent); outline-offset: 2px }`, keyboard `.skip` link, `scroll-padding-top: 6rem`, and minimum `40x40px` icon button targets (`44px` button height).
- **System media queries:** Preserve `@media (prefers-reduced-motion: reduce)`, `@media (prefers-contrast: more)`, `@media (prefers-reduced-transparency: reduce)`, `@media (forced-colors: active)`, and `@media print`. The first three also have a block at the end of `audit.css`. Keep that block last: `tools/verify.py` checks the order.
- **Anti-slop & evidence boundaries:**
  - Never invent metrics, testimonials, ratings, or percentages. Every number must trace to `public/project-evidence.json`, repository tests, or a verified benchmark artifact.
  - Never add private PII (phone numbers, English test scores, private client BoQs/shop drawings) to public HTML, CSS, JS, or PDF assets.
  - Never add external CDN scripts or fonts; keep assets self-hosted under `public/` to preserve strict CSP (`script-src 'self'`) and COOP/COEP/CORP headers.
- **Off-limits paths (do not overwrite blindly):**
  - `public/labs/volt-kernel/**` (live WASM Lab #7 workspace)
  - `public/labs/*/assets/index-*` (generated Vite build outputs)
  - `dist-hardened/` (generated release mirror)
- **Verification before handoff:**
  1. `python tools/verify.py` (internal links, HTML integrity, 20 gallery cards, source records)
  2. `node --test tools/test-topology.mjs` (VoltKernel topology & escaping tests)
