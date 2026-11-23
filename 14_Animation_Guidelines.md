# 14 — Animation Guidelines

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 14_Animation_Guidelines.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 05 FR (FR-HERO, FR-MOT), 06 NFR (PERF-23, A11Y-10, A11Y-13, A11Y-14), 11 Components, 12 Design System (Section 15) |
| Feeds | 17 Architecture, 19 Testing, 21 Coding Standards, 22 Copilot |

> **Purpose:** make motion feel premium and intentional without costing speed or accessibility. Terminal sites tempt heavy effects. These rules keep them light.

---

## 1. Motion Philosophy

| Principle | Meaning |
|---|---|
| **Purposeful** | Every animation has a job: guide attention, confirm an action, show state change, or add small personality. |
| **Subtle** | Visitors should feel polish, not notice effects. |
| **Fast** | Short durations. Nothing makes a visitor wait. |
| **Skippable** | Anything longer than a moment can be skipped. |
| **Optional** | The site is complete with all motion off. |
| **Cheap** | `transform` and `opacity` only, CSS first, tiny JavaScript. |

---

## 2. Hard Rules

| # | Rule | Source |
|---|---|---|
| 1 | Animate only `transform` and `opacity`. Never width, height, top, left, margin, or box-shadow blur. | NFR-PERF-23 |
| 2 | No animation lasts over 600 ms, except the hero typing sequence (max 4 s total, skippable). | FR-MOT-01, FR-HERO-02 |
| 3 | Nothing flashes more than 3 times per second. | NFR-A11Y-13, FR-MOT-03 |
| 4 | `prefers-reduced-motion: reduce` removes typing, parallax, movement, and looping effects. Short opacity fades may remain. | FR-MOT-02 |
| 5 | Content exists in the DOM and is visible without JavaScript. Animation only enhances. | FR-G-07 |
| 6 | Animations never block clicks, typing, scrolling, or focus. | FR-MOT-05 |
| 7 | Animation never delays the LCP element. The hero `h1` paints immediately. | NFR-PERF-21 |
| 8 | Decorative effects are `aria-hidden` and never reduce legibility. | NFR-A11Y-14 |
| 9 | No auto-playing video, canvas, or particle systems. | Doc 06 budgets |
| 10 | Looping animation (cursor blink) stops after 6 seconds. | FR-MOT-04 |

---

## 3. Motion Tokens

| Token | Value | Use |
|---|---|---|
| `motion-fast` | 120 ms | Hover, press, toggle |
| `motion-base` | 200 ms | Menu, panel, filter fade |
| `motion-slow` | 400 ms | Section reveal |
| `motion-max` | 600 ms | Hard upper limit |
| `ease-out` | cubic-bezier(0.16, 1, 0.3, 1) | Entrances |
| `ease-in-out` | cubic-bezier(0.65, 0, 0.35, 1) | State changes |
| `distance-reveal` | 12 px mobile, 16 px desktop | Reveal translate |
| `stagger-step` | 60 ms, max 6 items | Card stagger |

---

## 4. Animation Inventory

| ID | Name | Where | Trigger | Effect | Duration | Reduced motion | Priority |
|---|---|---|---|---|---|---|---|
| A-01 | Hero typing | Home hero | Page load after first paint | Lines revealed in sequence (`whoami`, `location`, `status`) | ≤ 4 s total | All text shown instantly | Must |
| A-02 | Skip intro | Home hero | Key press, click, or Skip button | Completes typing at once | Instant | N/A | Must |
| A-03 | Cursor blink | Brand, hero | Load | Slow blink, stops after 6 s | 1 s cycle | Static block | Should |
| A-04 | Scroll reveal | Sections, cards | Enters viewport (once) | Fade plus small upward move | 400 ms | No movement, instant or short fade | Should |
| A-05 | Card hover | ProjectCard | Hover, focus | Border accent, tiny lift (≤ 4 px), thumbnail zoom ≤ 1.04 | 200 ms | Border change only | Should |
| A-06 | Button hover | Buttons | Hover, focus | Colour and border change | 120 ms | Same (colour only) | Must |
| A-07 | Header background | SiteHeader | Scroll past 8 px | Background fades in | 200 ms | Instant change | Should |
| A-08 | Mobile menu | MobileMenu | Open, close | Fade and slight slide | 200 ms | Instant | Must |
| A-09 | Terminal open | TerminalWidget | Open, close | Fade and slight slide | 200 ms | Instant | Should |
| A-10 | Theme change | Whole page | Toggle | Colour transition on key surfaces | 200 ms | Instant | Could |
| A-11 | Filter update | ProjectGrid | Chip toggle | Cards fade between states | 200 ms | Instant | Should |
| A-12 | Form status | FormStatusPanel | Submit result | Fade-in | 200 ms | Instant | Should |
| A-13 | Copy confirmation | CopyEmailButton, CodeBlock | Click | Label swap with fade | 120 ms | Instant | Should |
| A-14 | Page transition | Between pages | Navigation | Short fade (only if client navigation exists) | ≤ 200 ms | None | Could |
| A-15 | Easter egg effects | Terminal (v1.1) | Special command | Short, playful, skippable | ≤ 2 s | Text only | Could (v1.1) |

Anything not in this table needs a new row and review before it is built.

---

## 5. Hero Typing Specification (A-01, A-02)

```mermaid
flowchart TD
    A[HTML loads with full hero text visible] --> B{Reduced motion or JS off?}
    B -- Yes --> Z[Keep all text visible. Done]
    B -- No --> C[After first paint, hide animated copy]
    C --> D[Reveal line 1: whoami]
    D --> E[Reveal line 2: location]
    E --> F[Reveal line 3: status]
    F --> G[Show final cursor]
    C --> H{Key press, click, or Skip?}
    D --> H
    E --> H
    H -- Yes --> I[Show everything now]
    I --> G
```

| Rule | Detail |
|---|---|
| Total time | Under 4 seconds regardless of text length. Speed is derived from the total, not fixed per character. |
| Layout | The window reserves its final size from the start, so there is no layout shift. |
| LCP | The `h1` is not part of the typing. It is visible at first paint. |
| Screen readers | Real text is read once. The animated layer is `aria-hidden`. |
| Skip | **Skip intro** button is focusable. Any key or click also skips. Focus stays where it was. |
| Replay | Typing runs once per session. Revisits show the final text. |
| Failure | If the script fails, the text stays visible. |

---

## 6. Scroll Reveal Specification (A-04)

| Rule | Detail |
|---|---|
| Mechanism | One shared IntersectionObserver script (under 1 KB). CSS does the animation. |
| Trigger point | When about 15% of the element is in view. |
| Once only | Each element reveals once. No hide-on-exit. |
| Initial state | Applied by script only after it runs, so no-JS users see everything. |
| Above the fold | Elements visible on load are not animated. |
| Stagger | Cards: up to 6 items, 60 ms steps. Others do not stagger. |
| Never reveal | Hero, error messages, form fields, focus targets, or anything needed instantly. |
| CLS | Reveal uses `transform`, so layout is unaffected. |

---

## 7. Interaction Feedback

| Interaction | Feedback |
|---|---|
| Hover on link or button | Colour or border change within 120 ms |
| Focus | Immediate focus ring (no delay, no animation required) |
| Press | Slight darker background. No movement on buttons |
| Copy | `Copied!` label for about 2 s with live-region announcement |
| Form submit | Loading label, then status panel |
| Filter change | Count updates, cards fade, focus stays |
| Terminal command | Output appears instantly. No per-character typing in the widget |

---

## 8. Reduced Motion Behaviour

| Feature | When `prefers-reduced-motion: reduce` |
|---|---|
| Hero typing | Off. All text visible at once |
| Cursor blink | Static block |
| Scroll reveal | Off or opacity-only under 200 ms |
| Hover lift and zoom | Off. Colour and border changes stay |
| Menu and terminal transitions | Instant |
| Smooth scrolling | Off |
| Page transitions | Off |

Testing: toggle the OS or browser setting and confirm each row. Automated tests emulate the media feature (doc 19).

---

## 9. Performance Rules for Motion

| Rule | Detail |
|---|---|
| CSS first | Use CSS transitions and keyframes. JavaScript only starts or stops them. |
| No layout reads in loops | Avoid measuring layout during animation. |
| `will-change` | Used sparingly, only on elements about to animate, and removed afterwards. |
| Main thread | No animation task over 50 ms. No long tasks over 200 ms during load (NFR-PERF-16). |
| Libraries | No animation library in v1.0. If one is proposed, it needs a stated reason, size check, and review (DC-04). |
| Mobile | Test on a low-end Android profile (NFR-COMP-08). Remove an effect if it drops frames. |
| Budget | Motion code counts toward the 170 KB JavaScript budget. |

---

## 10. Accessibility Rules for Motion

| Rule | Detail |
|---|---|
| Vestibular safety | No parallax, large zooms, or spinning in v1.0. |
| Seizure safety | No flashing. Max 3 flashes per second. |
| Pausing | Looping motion stops by itself within 6 s. No auto-playing carousels. |
| Announcements | Animated text changes are not announced character by character. |
| Focus | Animations never move or steal focus. |
| Contrast | Mid-animation states keep readable contrast. |

---

## 11. Implementation Notes (No Code)

| Topic | Guidance |
|---|---|
| Where to define | Motion tokens in the tokens file. Reusable animation classes in one shared stylesheet. |
| Component hooks | Components expose a data attribute or class for reveal. They never contain their own timing values. |
| Testing hooks | A `data-motion` attribute lets tests disable motion for stable snapshots. |
| Copilot rule | Never write inline animation timings. Always use tokens (doc 22). |

---

## 12. Future Motion (Not v1.0)

| Idea | Version |
|---|---|
| Subtle scanline layer, CSS only, optional | v1.1 |
| Easter egg effects (`sudo hire fahim`, Konami) | v1.1 |
| View transitions between pages | v1.2 |
| Click-to-enlarge image transitions | v1.2 |

---

## 13. Acceptance Criteria

| # | Criterion |
|---|---|
| AC-1 | *Given* reduced motion is on, *then* no typing, movement, or blinking occurs anywhere. |
| AC-2 | *Given* JavaScript is off, *then* all content is visible. |
| AC-3 | *Given* any animation, *then* it uses only `transform` and `opacity`. |
| AC-4 | *Given* the hero, *then* typing completes in under 4 seconds and can be skipped by any key. |
| AC-5 | *Given* Lighthouse mobile, *then* animations cause no CLS and do not delay LCP. |
| AC-6 | *Given* a frame recording at 3 fps sample, *then* nothing flashes more than 3 times per second. |
| AC-7 | *Given* the animation inventory, *then* every shipped animation appears in it. |

## 14. Open Items

1. Confirm the 4-second hero limit is acceptable.
2. Decide whether to ship A-10 (theme transition) or leave it instant.
3. Decide on page transitions after the architecture is chosen (doc 17).

## 15. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
