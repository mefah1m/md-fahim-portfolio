# 10_08 — Page Specification: Not Found (404)

| Field | Value |
|---|---|
| Page ID | P-08 |
| URL | Any unknown URL (including unknown `/projects/[slug]`) |
| Template | Error |
| Document | 10_Page_Specifications/10_08_Not_Found.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 03 PRD (F-15), 04 SRS (SRS-005), 05 FR (FR-404), 08 Journey (Section 10), 09 Sitemap |

---

## 1. Purpose

Turn a dead end into a recovery path, in the site's voice. A visitor who mistypes a URL or follows an old link should reach Home, Projects, or the terminal in one click.

## 2. Business Goal

| Goal | Measure |
|---|---|
| Keep lost visitors on the site | Share of 404 views followed by another page view |
| Show polish and personality | Reaction from Casey and Sam personas |
| Protect SEO | Real 404 status, excluded from sitemap |

## 3. User Goal

| Persona | What they want |
|---|---|
| Any visitor | Understand what happened and get back on track fast. |
| Sam | Checks that the 404 returns a real 404 status and is not a soft 404. |
| Casey | Enjoys the terminal joke. |

## 4. Target Audience
Anyone arriving at a broken, old, or mistyped link.

---

## 5. Sections (in order)

| # | Section | ID | Required |
|---|---|---|---|
| 1 | Terminal error window | `error` | ✅ |
| 2 | Recovery actions | `actions` | ✅ |
| 3 | Helpful links | `links` | ✅ |

The page keeps the normal header and footer so navigation is always available.

---

## 6. Components

| Component | Used in | Notes |
|---|---|---|
| SiteHeader, SiteFooter, SkipLink | Page frame | Shared |
| TerminalWindow | Error | Window card with title bar `bash` |
| TypedText (optional, instant if reduced motion) | Error | Short, skippable. Text is in the DOM from the start |
| Button | Actions | **Go home** (primary), **View projects** (secondary) |
| TerminalOpenButton | Actions | Text button that opens the terminal widget |
| SiteLinkList | Links | Resume, Contact, About |

---

## 7. Layout

```
┌──────────────────────────────────────────────┐
│ SiteHeader                                    │
├──────────────────────────────────────────────┤
│ ┌─ bash ─────────────────────────────────┐   │
│ │ $ cd /projects/old-thing                │   │
│ │ bash: /projects/old-thing:              │   │
│ │ No such file or directory               │   │
│ │ Error 404                               │   │
│ └─────────────────────────────────────────┘   │
│ This page does not exist or has moved.        │
│ [ Go home ] [ View projects ]  Open terminal  │
│ Or try: About · Resume · Contact              │
├──────────────────────────────────────────────┤
│ SiteFooter                                    │
└──────────────────────────────────────────────┘
```

| Rule | Detail |
|---|---|
| Alignment | Terminal window left aligned on desktop, full width on mobile. |
| Height | Content height, not forced full screen. |
| Path shown | The requested path is shown as **text**, escaped, and truncated to 80 characters. Never inserted as HTML. |

---

## 8. Content Structure

| Element | Content |
|---|---|
| `h1` | `404: Page not found` (visually part of the terminal window) |
| Terminal lines | `$ cd <path>` then `bash: <path>: No such file or directory` (FR-404-01) |
| Plain message | `This page does not exist or has moved. Here is how to get back.` |
| Buttons | **Go home**, **View projects** |
| Link | **Open the terminal** (`>_`). Hint: `type help` |
| Extra links | About, Resume, Contact |

For an unknown project slug, the plain message adds: `That project does not exist. See all projects.`

---

## 9. Navigation

| Element | Behaviour |
|---|---|
| Header | Normal navigation. No item is marked active. |
| Path label | `~/404$` (decorative) |
| Terminal | Button opens the widget. Command `home` navigates to `/`. |
| Redirect map | Known old paths handled in redirects (doc 09 Section 12) never reach this page. |

## 10. Call-to-Actions

| CTA | Type | Target | Event |
|---|---|---|---|
| Go home | Primary | `/` | — |
| View projects | Secondary | `/projects` | — |
| Open the terminal | Text button | Widget | `terminal_open` |
| About, Resume, Contact | Links | Pages | — |

## 11. Responsive Behaviour

| Viewport | Behaviour |
|---|---|
| Mobile < 640 px | Single column. Buttons stack, full width. Long paths wrap and never overflow. |
| Tablet and up | Buttons sit side by side. Window max width about 720 px. |

## 12. Accessibility Requirements

| Area | Requirement |
|---|---|
| Heading | One `h1` that states the problem. Focus moves to it on load (FR-G-04). |
| Terminal text | Real text, not an image. Prompt symbols are `aria-hidden`. |
| Motion | No typing when reduced motion is on. |
| Document title | `Page not found | Fahim` so screen readers announce the problem. |
| Links | Descriptive text. |
| Contrast | Same rules as all pages. |

## 13. SEO Requirements

| Item | Value |
|---|---|
| HTTP status | **404** (real status, FR-404-03). Never 200. |
| Robots | `noindex`. Excluded from `sitemap.xml`. |
| Canonical | None |
| Internal links | Links to key pages help crawlers recover. |

## 14. Performance Requirements

| Item | Requirement |
|---|---|
| Weight | Static HTML and shared CSS. No images. |
| JavaScript | Shared shell only. Terminal loads on demand. |
| LCP | The `h1` text. |

## 15. States and Edge Cases

| Situation | Behaviour |
|---|---|
| Path contains script text or odd characters | Escaped and shown as text. |
| Very long path | Truncated with an ellipsis. |
| JavaScript off | Message and links work. Terminal button hidden. |
| Static host serves 404 | The host must be configured to return this page with a 404 status (doc 20). |
| Trailing-slash or case mismatch | Redirect rules fix common cases before 404. |

## 16. Acceptance Criteria

| # | Criterion |
|---|---|
| AC-1 | *Given* I open `/does-not-exist`, *then* the page shows `bash: /does-not-exist: No such file or directory` and the HTTP status is 404. |
| AC-2 | *Given* I open `/projects/unknown-slug`, *then* the same page shows with the project-specific line. |
| AC-3 | *Given* I click **Go home**, *then* I land on `/`. |
| AC-4 | *Given* the path contains `<script>`, *then* it is shown as text and nothing executes. |
| AC-5 | *Given* I inspect the page source, *then* it contains `noindex` and the URL is absent from `sitemap.xml`. |
| AC-6 | *Given* reduced motion is on, *then* nothing types or blinks. |
| AC-7 | *Given* a screen reader, *then* the page title and `h1` announce that the page was not found. |
| AC-8 | *Given* a 320 px phone, *then* nothing scrolls sideways. |

## 17. Future Improvements

| Idea | Version |
|---|---|
| "Did you mean…?" suggestion using closest project slug | v1.1 |
| Easter egg: `sudo fix` on this page | v1.1 |
| Log 404 paths (no personal data) to catch broken inbound links | v1.2 |

## 18. Open Items

1. Confirm the exact joke wording.
2. Confirm the host can return a custom 404 with the correct status (doc 17, 20).

## 19. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
