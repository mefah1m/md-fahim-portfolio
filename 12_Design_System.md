# 12 — Design System

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 12_Design_System.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 01 (Brand direction), 06 NFR (A11Y, PERF, USE), 10 Page specs, 11 Components |
| Feeds | 14 Animation, 15 Responsive, 17 Architecture, 21 Coding Standards, 22 Copilot |

> **Purpose:** the single source of visual decisions. Components use **tokens**, never raw values. Change a token once and the whole site follows (NFR-MAINT-09).
>
> **Contrast numbers** in this document were calculated with the WCAG relative-luminance formula. Re-check them with a contrast tool when you change any colour (NFR-A11Y-02).

---

## 1. Design Philosophy

| Principle | Meaning in practice |
|---|---|
| **Content first** | Terminal flair supports the content. It never hides or replaces it. |
| **Terminal, but premium** | Think a well-made code editor, not a retro arcade. Calm surfaces, one accent, careful spacing. |
| **One accent, used with care** | Green marks what matters: primary action, active state, prompt symbols. If everything glows, nothing does. |
| **Readable by default** | Monospace for UI and headings. A clean sans-serif for long text. |
| **Fast is a feature** | Effects are CSS only and cheap. No canvas, video, or particles (doc 06 budgets). |
| **Accessible by design** | Contrast, focus, targets, and motion are decided here, not patched later. |
| **Consistent** | The same button, card, and spacing everywhere. No one-off styles (DC-01). |

### Design decisions

| Decision | Reason |
|---|---|
| Two font families: a monospace and a sans-serif | Terminal identity plus comfortable reading. Fits the 2-family, 100 KB font budget. |
| Glow limited to borders and small elements | Large glows reduce contrast and cost paint time. |
| Shadows are minimal | On dark backgrounds, borders and surface steps show depth better than shadows. |
| Scanlines and noise are optional and off by default | They tempt heavy effects. They may be added later as a tiny CSS-only layer behind content. |
| Light theme is a "paper terminal" | Same structure, inverted values, a deeper green for contrast. |

---

## 2. Token Architecture

| Layer | Purpose | Example names |
|---|---|---|
| Primitive | Raw values | `green-400`, `gray-900` |
| Semantic | Meaning, per theme | `color-bg`, `color-text`, `color-accent` |
| Component | Rare overrides | `button-primary-bg` |

Rules:
- Components use **semantic** tokens only.
- Primitives are never used in components.
- Theme switching changes semantic token values only.
- All tokens live in one file (doc 18).

---

## 3. Colour Palette

### 3.1 Semantic colours, dark theme (default)

| Token | Value | Use | Contrast check |
|---|---|---|---|
| `color-bg` | `#0A0E0B` | Page background | Base |
| `color-surface` | `#111713` | Cards, windows | — |
| `color-surface-2` | `#18201B` | Raised areas, title bars, code blocks | — |
| `color-border` | `#26332B` | Decorative borders, dividers | Decorative only |
| `color-border-control` | `#5F7A6A` | Input and button borders | 4.14:1 on bg, 3.55:1 on surface-2 (needs ≥ 3:1) ✅ |
| `color-text` | `#E6EDE8` | Body and headings | 16.33:1 on bg ✅ |
| `color-text-muted` | `#9DB0A3` | Secondary text | 8.49:1 on bg, 7.27:1 on surface-2 ✅ |
| `color-accent` | `#3DFF8A` | Links, prompts, active, focus accent | 14.69:1 on bg, 12.58:1 on surface-2 ✅ |
| `color-on-accent` | `#0A0E0B` | Text on accent buttons | 14.69:1 ✅ |
| `color-focus` | `#FFFFFF` | Focus ring (2 px, offset 2 px) | 19.43:1 on bg ✅ |
| `color-error` | `#FF7B7B` | Errors | 7.24:1 on surface ✅ |
| `color-warning` | `#FFC247` | Warnings | 11.30:1 on surface ✅ |
| `color-info` | `#5CD6FF` | Info | 10.83:1 on surface ✅ |

### 3.2 Semantic colours, light theme ("paper terminal")

| Token | Value | Use | Contrast check |
|---|---|---|---|
| `color-bg` | `#F6F8F5` | Page background | Base |
| `color-surface` | `#FFFFFF` | Cards, windows | — |
| `color-surface-2` | `#EAF0EB` | Title bars, code blocks | — |
| `color-border` | `#D3DDD6` | Decorative borders | Decorative only |
| `color-border-control` | `#7B8F82` | Input and button borders | 3.23:1 on bg ✅ |
| `color-text` | `#14211A` | Body and headings | 15.58:1 on bg ✅ |
| `color-text-muted` | `#4A5C51` | Secondary text | 6.69:1 on bg ✅ |
| `color-accent` | `#0A7A3D` | Links, prompts, active | 5.09:1 on bg, 5.43:1 on white ✅ |
| `color-on-accent` | `#FFFFFF` | Text on accent buttons | 5.43:1 ✅ |
| `color-focus` | `#0B3D5C` | Focus ring | Check ≥ 3:1 on bg and surface (verify when finalised) |
| `color-error` | `#B42318` | Errors | 6.57:1 on white ✅ |
| `color-warning` | `#8A5A00` | Warnings | 5.93:1 on white ✅ |
| `color-info` | `#0B6A8A` | Info | 6.10:1 on white ✅ |

> The neon green is only used as **text or border on dark**, and as a **background with dark text**. On the light theme it is replaced by a deeper green. This is the "adjust the shade, not the rule" decision from doc 06.

### 3.3 Accent alternatives

The default is green. To change the accent, replace `color-accent` and `color-on-accent` in both themes and re-run the contrast checks. Candidates (to be checked before use): amber on dark, cyan on dark.

### 3.4 Colour rules

| # | Rule |
|---|---|
| 1 | Colour is never the only signal. Pair it with text, shape, or icon (NFR-A11Y-12). |
| 2 | Muted text is never used for essential information. |
| 3 | Text on the accent background uses `color-on-accent`. |
| 4 | Do not use accent colour for long text. |
| 5 | Max one accent colour per view. Status colours only appear for status. |
| 6 | Syntax highlighting colours pass 4.5:1 on the code background in both themes. |

---

## 4. Typography

### 4.1 Font families

| Role | Family (proposed) | Used for | Notes |
|---|---|---|---|
| Mono | JetBrains Mono (open licence) | Brand, headings, nav, buttons, labels, chips, code, terminal | Variable font, Latin subset |
| Sans | Inter (open licence) | Long text: paragraphs, bios, case study body | Variable font, Latin subset |

| Rule | Detail |
|---|---|
| Hosting | Self-hosted, WOFF2, Latin subset. No third-party font requests. |
| Budget | ≤ 2 families and ≤ 100 KB total (NFR-PERF-12). If over, use the system sans stack for body and keep only the mono family. |
| Loading | `font-display: swap`. Preload only the font used by the `h1` (the mono). |
| Fallbacks | Mono: system monospace stack. Sans: system UI stack. Size-adjusted fallbacks to reduce layout shift. |
| Licences | Recorded in the repo (NFR-PRIV-08). |

### 4.2 Type scale

Base size 16 px (1 rem). Ratio about 1.25. Line heights are unitless.

| Token | Size (mobile → desktop) | Line height | Family | Weight | Use |
|---|---|---|---|---|---|
| `text-display` | 2.25 → 3.5 rem | 1.1 | Mono | 700 | Home `h1` only |
| `text-h1` | 1.875 → 2.5 rem | 1.2 | Mono | 700 | Page `h1` |
| `text-h2` | 1.5 → 1.875 rem | 1.25 | Mono | 600 | Section headings |
| `text-h3` | 1.25 → 1.375 rem | 1.3 | Mono | 600 | Sub-headings, card titles |
| `text-body-lg` | 1.125 rem | 1.6 | Sans | 400 | Intro paragraphs |
| `text-body` | 1 rem | 1.6 | Sans | 400 | Default text (never below 16 px) |
| `text-small` | 0.875 rem | 1.5 | Sans or Mono | 400 | Captions, meta |
| `text-label` | 0.875 rem | 1.4 | Mono | 500 | Chips, badges, buttons |
| `text-code` | 0.9375 rem | 1.6 | Mono | 400 | Code blocks, terminal |

### 4.3 Typography rules

| # | Rule |
|---|---|
| 1 | Long text uses the sans family, 16 px minimum, line height ≥ 1.5 (NFR-USE-03). |
| 2 | Line length 45–80 characters for prose. |
| 3 | Headings use the mono family. Real heading text is always plain and readable. |
| 4 | Prompt symbols (`>`, `$`, `~/`) are decorative, in the accent colour, and `aria-hidden`. |
| 5 | No all-caps for long text. No justified text. |
| 6 | Text must reflow at 320 px and survive 200% zoom (NFR-A11Y-11). |
| 7 | Sizes use `rem` so user font settings are respected. |

---

## 5. Grid and Layout

| Item | Value |
|---|---|
| Container max width | 1120 px (text-centred content may be narrower) |
| Container padding | 16 px mobile, 24 px tablet, 32 px desktop |
| Columns | 4 (mobile), 8 (tablet), 12 (desktop) |
| Gutter | 16 px mobile, 24 px tablet and up |
| Reading column | Max about 70 ch (about 680–720 px) |
| Case study layout | 220 px sticky contents + article column from 1024 px |
| Alignment | Left aligned. Centre only short CTAs and the 404. |

Layout rules:
- Use CSS grid and flexbox. No fixed pixel layouts.
- No horizontal page scroll from 320 px to 2560 px (NFR-COMP-02).
- Hero is not forced to full viewport height, so the next section peeks in.

---

## 6. Spacing System

Base unit 4 px. Use only these steps.

| Token | Value | Typical use |
|---|---|---|
| `space-1` | 4 px | Icon gaps |
| `space-2` | 8 px | Chip padding, tight gaps |
| `space-3` | 12 px | Small gaps |
| `space-4` | 16 px | Default gap, card padding (mobile) |
| `space-5` | 24 px | Card padding, grid gutter |
| `space-6` | 32 px | Between groups |
| `space-7` | 48 px | Between blocks |
| `space-8` | 64 px | Section spacing (mobile) |
| `space-9` | 96 px | Section spacing (desktop) |
| `space-10` | 128 px | Large page breaks (rare) |

Rules: section spacing is `space-8` on mobile and `space-9` on desktop. Inside cards use `space-4` to `space-5`. Never use arbitrary pixel values.

---

## 7. Border Radius

| Token | Value | Use |
|---|---|---|
| `radius-sm` | 4 px | Chips, badges, code |
| `radius-md` | 8 px | Buttons, inputs |
| `radius-lg` | 12 px | Cards, windows |
| `radius-full` | 999 px | Round icon buttons |

Terminal windows use `radius-lg` with a slightly smaller radius on the title bar's inner corners.

---

## 8. Shadows and Depth

| Token | Value idea | Use |
|---|---|---|
| `shadow-none` | none | Default |
| `shadow-sm` | Soft 1–2 px blur, low opacity | Raised cards in light theme |
| `shadow-md` | 8–16 px blur, low opacity | Overlays (terminal widget, mobile menu) |
| `glow-accent` | Thin 1–2 px accent outline plus small blur | Hover on primary cards and buttons, border only |

Rules:
- Dark theme depth comes from surface steps (`bg`, `surface`, `surface-2`) and borders.
- Glow never sits behind text and never lowers contrast (NFR-A11Y-14).
- Shadows and glows are static values. Do not animate blur or spread (performance).

---

## 9. Iconography

| Item | Rule |
|---|---|
| Style | Simple line icons, 1.5–2 px stroke, square-ish and slightly technical. |
| Source | One licensed set (record the licence). Inline SVG, only the icons used. |
| Sizes | 16, 20, 24 px. |
| Colour | `currentColor`. |
| Meaning | Icon plus text. Icon-only buttons need an accessible name. |
| Decorative | `aria-hidden="true"`. |
| Needed icons | Menu, close, terminal `>_`, sun, moon, external link, download, copy, check, alert, info, GitHub, LinkedIn, arrow left, arrow right, chevron. |
| Brand mark | `>fahim_` text logo in the mono font with a decorative cursor. A favicon `F_` or `>_` mark (exact artwork **TBC**). |

---

## 10. Buttons

| Variant | Look | Use |
|---|---|---|
| Primary | Accent background, `color-on-accent` text | One per view area |
| Secondary | Transparent, control border, text colour | Supporting actions |
| Link | Text with underline, accent on hover | Inline and tertiary actions |
| Icon | Square or round, control border | Theme, menu, terminal |
| Danger | Not used in v1.0 | — |

| Property | Value |
|---|---|
| Min size | 44 × 44 px |
| Padding | 12 px × 20 px (md), 16 px × 28 px (lg) |
| Radius | `radius-md` |
| Type | `text-label`, mono, weight 500–600 |
| Focus | 2 px `color-focus` ring, 2 px offset, visible in both themes |
| Hover | Colour shift, border glow. No movement |
| Disabled | Reduced contrast but text still ≥ 3:1. Prefer explaining why instead of disabling |
| Loading | Label swaps to progress text, width fixed |

---

## 11. Cards and Windows

| Item | Value |
|---|---|
| Surface | `color-surface`, border `color-border`, radius `radius-lg` |
| Title bar | `color-surface-2`, height 36–40 px, three decorative dots, title in `text-small` mono |
| Padding | `space-4` mobile, `space-5` desktop |
| Interactive cards | Border changes to accent on hover and focus, tiny lift via `transform` |
| Project card | 16:9 thumbnail, title (`text-h3`), summary, badges, tags |
| Rules | One link per card. No nested interactive elements. Titles wrap, never overflow |

---

## 12. Forms

| Item | Value |
|---|---|
| Label | Above the field, `text-label`, always visible |
| Input | Min height 44 px, 16 px text, `radius-md`, 1 px `color-border-control` |
| Focus | Accent border plus the global focus ring |
| Error | Border `color-error`, icon, text below, linked by `aria-describedby` |
| Hint | `text-small` muted, linked to the field |
| Required | "(required)" in the label text |
| Textarea | Min 6 rows, vertical resize only |
| Checkbox, radio | Not used in v1.0 |
| Spacing | `space-5` between fields |

---

## 13. Badges, Chips, and Tags

| Item | Look | Rule |
|---|---|---|
| TypeBadge | Small bordered label with icon | Text always shown |
| StatusBadge | Small bordered label with icon | Text always shown |
| SkillChip | Pill with name and level text | Level has text plus a distinct icon or shape |
| FilterChip | Toggle pill | `aria-pressed`, selected state uses fill plus check icon |
| TechTag | Plain bordered tag | Not interactive on cards |

---

## 14. Terminal Effects

| Effect | Rule |
|---|---|
| Blinking cursor | Block or underscore, accent colour, `aria-hidden`. Blinks slowly (about 1 s), stops after 6 s. Static block under reduced motion |
| Prompt symbols | `>` `$` `~/`, accent colour, decorative |
| Window dots | Three small circles, muted colours, decorative |
| Scanlines / noise | Optional, off by default. If added: CSS only, opacity under 5%, never over text areas |
| Glow | Border-level only (Section 8) |
| Typing | See doc 14. Content is in the DOM from the start |

---

## 15. Motion Principles (Summary)

Full rules are in **14_Animation_Guidelines.md**.

| Principle | Value |
|---|---|
| Purposeful | Motion guides attention, confirms actions, or adds personality. Never decoration alone |
| Short | Micro: 100–200 ms. Entrances: 300–500 ms. Max 600 ms |
| Properties | `transform` and `opacity` only |
| Easing | Ease-out for entrances, ease-in-out for state changes |
| Reduced motion | Typing, parallax, and movement are removed. Opacity may remain |
| Never blocks | Interaction is possible at all times |

| Token | Value |
|---|---|
| `motion-fast` | 120 ms |
| `motion-base` | 200 ms |
| `motion-slow` | 400 ms |
| `ease-out` | cubic-bezier(0.16, 1, 0.3, 1) |
| `ease-in-out` | cubic-bezier(0.65, 0, 0.35, 1) |

---

## 16. Breakpoints

| Token | Min width | Name | Notes |
|---|---|---|---|
| (base) | 0 | Mobile | Designed first. Works down to 320 px |
| `bp-sm` | 640 px | Tablet | Two project columns |
| `bp-md` | 768 px | Navigation | Header links shown inline (below this, MobileMenu) |
| `bp-lg` | 1024 px | Desktop | Three columns, sidebars |
| `bp-xl` | 1440 px | Wide | Content stays within max width |

Mobile first: styles are written for small screens and enhanced with `min-width` queries. Details in doc 15.

---

## 17. Dark Mode Rules

| # | Rule |
|---|---|
| 1 | Dark is the default (SRS-040). Respect the OS preference on first visit if no choice is stored (FR-THEME-01). |
| 2 | Build depth with surface steps and borders, not shadows. |
| 3 | Pure black and pure white are avoided for large areas (reduces halation). |
| 4 | Accent is used as text, border, or background-with-dark-text only. |
| 5 | Images get a subtle border so they do not float in the dark. Screenshots may need slight brightness normalisation. |
| 6 | Syntax highlighting uses the dark code palette. |
| 7 | No theme flash: an inline script sets the theme before first paint. |

## 18. Light Mode Rules

| # | Rule |
|---|---|
| 1 | Light is an option (Should), switched by toggle or OS preference. |
| 2 | Same structure and spacing. Only token values change. |
| 3 | Accent switches to the deeper green. Check contrast on every surface it sits on. |
| 4 | Borders and light shadows (`shadow-sm`) give cards depth. |
| 5 | The terminal title bar uses `color-surface-2`. |
| 6 | The print stylesheet uses the light palette regardless of theme (doc 10_05). |
| 7 | Code blocks use the light code palette. |

---

## 19. Accessibility Tokens (Quick Reference)

| Requirement | Token or value |
|---|---|
| Text contrast ≥ 4.5:1 | `color-text`, `color-text-muted` on all surfaces |
| UI and focus contrast ≥ 3:1 | `color-border-control`, `color-focus` |
| Target size | 44 × 44 px minimum |
| Focus ring | 2 px, offset 2 px, never removed |
| Body text size | ≥ 16 px |
| Motion | Honour `prefers-reduced-motion` |

---

## 20. Design Token Checklist (Handoff to Code)

- [ ] All colour, spacing, radius, shadow, type, and motion tokens exist in one tokens file.
- [ ] Dark and light semantic values are both defined.
- [ ] Contrast checks pass and are recorded.
- [ ] Fonts are self-hosted, subset, and within budget.
- [ ] Icon set licence is recorded.
- [ ] No component uses a raw colour or pixel value.

---

## 21. Open Items

1. Confirm the accent colour (green default).
2. Confirm the font pair or approve a system-font body to save weight.
3. Finalise the favicon and brand mark.
4. Verify the light-theme focus colour contrast against both surfaces.

## 22. Acceptance Criteria (Document Level)

- [ ] Every colour pair used for text meets 4.5:1 and UI parts 3:1, in both themes.
- [ ] Every component spec in doc 11 can be built from tokens in this document alone.
- [ ] The accent can be changed with one edit per theme.
- [ ] Total font weight stays within the budget.

## 23. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
