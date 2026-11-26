# 15 — Responsive Design

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 15_Responsive_Design.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 06 NFR (COMP, A11Y, USE), 08 Journey (Section 11), 10 Page specs, 11 Components, 12 Design System |
| Feeds | 17 Architecture, 19 Testing, 21 Coding Standards, 22 Copilot |

> **Purpose:** one rulebook for how every page and component adapts from a 320 px phone to a 2560 px monitor. This finalises the breakpoints that docs 10 and 12 marked as provisional.

---

## 1. Approach

| Principle | Meaning |
|---|---|
| **Mobile first** | Base styles are for small screens. Larger screens add layout through `min-width` queries. Jordan and Rina often use phones. |
| **Content-driven breakpoints** | Add a breakpoint where the layout breaks, not for specific devices. The set below is the minimum. |
| **Fluid first** | Use flexible units, `clamp`, grid, and flexbox before using a breakpoint. |
| **One codebase, no separate mobile site** | Same HTML, adapted CSS. |
| **Touch, mouse, and keyboard** | Every layout works with all three (NFR-COMP-04). |
| **No horizontal scroll** | From 320 px to 2560 px, except inside code, diagram, and table containers. |

---

## 2. Breakpoints (Final)

| Token | Min width | Name | Typical devices | What changes |
|---|---|---|---|---|
| base | 0 (design target 320–639 px) | Mobile | Phones | Single column. MobileMenu. Large touch targets. |
| `bp-sm` | 640 px | Tablet (small) | Large phones landscape, small tablets | Two project columns. Filters inline. Resume timeline filter appears. |
| `bp-md` | 768 px | Navigation | Tablets | Header shows inline links. MobileMenu is no longer used. Terminal and theme controls stay in header. |
| `bp-lg` | 1024 px | Desktop | Laptops, desktops | Three project columns. Two-column pages (Contact, Resume). Case study sticky contents. |
| `bp-xl` | 1440 px | Wide | Large monitors | Content stays within max width. Extra space is background only. |

Notes:
- `bp-md` exists only for navigation, because five links plus controls need about 768 px. This resolves FR-NAV-04 ("below the tablet breakpoint").
- Maximum content width 1120 px (doc 12).
- Test widths: 320, 360, 390, 414, 600, 768, 820, 1024, 1280, 1440, 1920, 2560.
- Landscape phones (about 640–900 px wide, 360 px high) must keep the header usable, so the header is never taller than 25% of viewport height in landscape.

---

## 3. Global Responsive Rules

| # | Rule |
|---|---|
| 1 | Body text 16 px minimum at every size. |
| 2 | Touch targets at least 44 × 44 px. Spacing between targets at least 8 px. |
| 3 | Line length 45–80 characters. |
| 4 | Images use responsive sources with explicit `width` and `height`, and `sizes` that match the layout (NFR-PERF-20). |
| 5 | Containers padding: 16 px, 24 px, 32 px by breakpoint. |
| 6 | Text must not be truncated to hide meaning. Wrap instead. |
| 7 | Long words and URLs wrap (`overflow-wrap`). |
| 8 | Fixed-position elements (header) reserve space so content is never hidden. Anchor jumps account for the header height. |
| 9 | Use safe area insets for notched phones in the header and footer. |
| 10 | Layout works at 200% zoom and with enlarged system text without overlap (NFR-A11Y-10, 11). |
| 11 | Orientation changes never lose state (open menu, form text, filters). |
| 12 | Hover-only information has a tap and focus equivalent. |
| 13 | Use `100dvh`-style dynamic units carefully. Never force full-height hero. |
| 14 | Print styles exist for Resume and Privacy (doc 10_05 Section 12). |

---

## 4. Page-by-Page Behaviour

| Page | Mobile (< 640) | Tablet (640–1023) | Desktop (≥ 1024) |
|---|---|---|---|
| Home | Hero fits one screen at 320 px with both CTAs. Skills strip wraps or scrolls with hint. Cards 1 column. Work with me stacks. | Cards 2 columns. Hero window centred. | Cards 3 columns. Work with me 3 columns. Hero left aligned with decorative space on the right. |
| About | Photo above text. Skill cards stacked. Journey vertical. | Photo and text side by side if room. Skill cards 2 columns. | Photo beside text. Skill cards in a grid (3 columns). |
| Projects | Filters in FilterPanel. Cards 1 column. | Filters inline. Cards 2 columns. | Filters inline. Cards 3 columns. |
| Project detail | Contents is a disclosure at the top. Single column. Images full width. | Single column, wider text. | Sticky contents (220 px) plus article column. |
| Resume | Single column. Download button full width. Timeline filter hidden. | Single column. Skills 2 columns. | Timeline and skills in two columns. |
| Contact | Single column, form first. Large inputs. | Single column, centred max about 560 px. | Two columns: form and direct options. |
| Privacy | Single column. Table scrolls or stacks. | Reading column centred. | Reading column centred. |
| 404 | Buttons stack. | Buttons side by side. | Same, window max 720 px. |

---

## 5. Component Behaviour Summary

| Component | Mobile | Tablet | Desktop |
|---|---|---|---|
| SiteHeader | Brand + menu button | Inline links, terminal and theme icons | Same as tablet with more spacing |
| MobileMenu | Full screen panel | Not used (≥ 768 px) | Not used |
| TerminalWidget | Full width, bottom sheet style, large input, close button | Centred panel about 560 px | Panel about 640 px |
| ProjectGrid | 1 column | 2 columns | 3 columns |
| FilterBar | FilterPanel with count | Inline, wrapping | Inline |
| SkillChip | Wraps. Large touch target if interactive | Wraps | Wraps |
| Timeline | Single column, no filter | Single column plus filter | Beside skills |
| ContentsNav | Disclosure | Disclosure | Sticky sidebar |
| CodeBlock | Scrolls inside itself | Same | Same |
| DiagramFigure | Scrolls inside its container | Same | Fits or scrolls |
| ContactForm | One column, full-width button | One column, centred | Left column |
| Footer | 1 column | 2 columns | 4 columns |

---

## 6. Typography and Spacing Scaling

| Item | Rule |
|---|---|
| Headings | Fluid size between the mobile and desktop values in doc 12 using `clamp`. |
| Section spacing | `space-8` (64 px) on mobile, `space-9` (96 px) from `bp-lg`. |
| Card padding | `space-4` mobile, `space-5` from `bp-sm`. |
| Hero typing text | Wraps inside the window. Font steps down below 400 px. No overflow. |
| Terminal text | 14–15 px minimum for output, 16 px for the input (prevents iOS zoom). |

---

## 7. Images and Media

| Item | Rule |
|---|---|
| Formats | AVIF or WebP with a fallback. |
| Widths | Provide about 320, 640, 960, 1280 px variants. |
| Aspect ratios | Thumbnails 16:9. Profile photo 1:1 or 4:5. |
| Loading | Lazy below the fold. Above the fold: none (hero has no image). |
| Art direction | Not used in v1.0. |
| High-DPI | Responsive sets cover 2× screens without extra requests. |
| Max sizes | Above-the-fold images ≤ 150 KB total (NFR-PERF-13). |

---

## 8. Input and Interaction

| Area | Rule |
|---|---|
| Touch | No hover-only functions. Tap on a skill chip reveals its note. |
| Keyboard on mobile | Email field opens the email keyboard (`inputmode`, `type`). Fields never hidden by the keyboard. |
| Gestures | No custom swipe gestures required. |
| Pointer | Hover effects are enhancements only. |
| Viewport meta | Standard responsive viewport. No `user-scalable=no`. Zoom is always allowed. |
| Orientation | Portrait and landscape both supported. |
| Share | Use the system share sheet where available (Journey note). |

---

## 9. Test Plan

| Test | How | When |
|---|---|---|
| Width sweep | Automated screenshots at the test widths in Section 2 | Every push |
| No horizontal scroll | End-to-end check at 320, 390, 768, 1280 | Every push |
| Touch target size | Automated check for ≥ 44 px (with allowed exceptions listed) | Every push |
| Zoom 200% | Manual on key pages | Before release |
| Real devices | One iPhone, one mid-range Android, one tablet, if available | Before release |
| Low-end Android profile | Throttled CPU and network | Before release (NFR-COMP-08) |
| Landscape | Manual on phone | Before release |
| Print | Print preview for Resume and Privacy | Before release |

---

## 10. Common Pitfalls to Avoid

| Pitfall | Prevention |
|---|---|
| Terminal window text overflows on narrow screens | Allow wrapping, reduce font, never fixed widths. |
| Sticky header covers anchor targets | `scroll-margin` equal to header height. |
| Cards with long titles break the grid | Titles wrap, grid items use `min-width: 0`. |
| Chips truncated | Chips wrap. |
| Mobile menu not closing on route change | Close on link click and on navigation. |
| iOS input zoom | 16 px minimum for inputs. |
| Terminal input hidden by keyboard | Use viewport-aware layout and scroll into view. |
| Hero typing overflows | Window width is 100% with wrapping text. |

---

## 11. Acceptance Criteria

| # | Criterion |
|---|---|
| AC-1 | *Given* any page at 320 px, *then* there is no horizontal scroll. |
| AC-2 | *Given* Home at 320 px, *then* name, role, location, status, and both CTAs are visible without scrolling. |
| AC-3 | *Given* viewport 768 px, *then* header links show inline. *Given* 767 px, *then* the menu button shows. |
| AC-4 | *Given* Projects at 640, 1024, and 1440 px, *then* it shows 2, 3, and 3 columns respectively inside the max width. |
| AC-5 | *Given* any interactive element on touch, *then* the target is at least 44 × 44 px. |
| AC-6 | *Given* 200% zoom on Home, Projects, and Contact, *then* nothing overlaps or is cut off. |
| AC-7 | *Given* rotation on a phone while the menu or form is in use, *then* state is preserved. |
| AC-8 | *Given* the width sweep, *then* no layout bug is found at any listed width. |

## 12. Open Items

1. Confirm `bp-md` (768 px) as the navigation breakpoint.
2. Confirm the max content width (1120 px).
3. Pick the real devices for testing.

## 13. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
