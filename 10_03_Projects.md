# 10_03 — Page Specification: Projects

| Field | Value |
|---|---|
| Page ID | P-03 |
| URL | `/projects` |
| Template | Listing |
| Document | 10_Page_Specifications/10_03_Projects.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 03 PRD (F-05), 05 FR (FR-PROJ-01 to 09), 08 Journey (Sam), 09 Sitemap |

> Component names are defined in `11_Component_Specifications/`. Breakpoints are provisional until docs 12 and 15.

---

## 1. Purpose

Show all of Fahim's work in one scannable place, and let visitors narrow it down by type and technology. It is the main proof page: every card must make a visitor want to open the case study.

## 2. Business Goal

| Goal | Measure |
|---|---|
| Prove real ability with real projects | 3+ projects live at launch (target 5) |
| Move visitors into case studies | `project_open` per Projects visit |
| Let engineers find relevant stack fast | Filter use, then `project_open` |
| Keep honest authorship clear | Every card shows personal, university, or client |

## 3. User Goal

| Persona | What they want from Projects |
|---|---|
| Rina | A quick look at what exists, with real names and results. |
| Sam | Filter by tech, open depth, reach code and demos. |
| Jordan | Find a project like his, written in plain language. |
| Casey | See range and progress. |

## 4. Target Audience
Primary: engineering leads and recruiters. Secondary: clients. Tertiary: peers.

---

## 5. Sections (in order)

| # | Section | ID | Purpose | Required |
|---|---|---|---|---|
| 1 | Page header | `header` | Title and one-line intro | ✅ |
| 2 | Filter bar | `filters` | Narrow by type and tech | ✅ |
| 3 | Results summary | `results-summary` | Count, active filters, clear action | ✅ |
| 4 | Project grid | `results` | The project cards | ✅ |
| 5 | Empty state | `empty` | Shown when no match | Conditional |
| 6 | Closing CTA | `cta` | Contact or Resume | ✅ |

---

## 6. Components

| Component | Used in | Notes |
|---|---|---|
| SiteHeader, SiteFooter, SkipLink | Page frame | Shared |
| PageHeader | Header | `h1` with prompt label `~/projects$` |
| FilterBar | Filters | Container for both filter groups |
| FilterGroup | Filters | Labelled group of toggle buttons |
| FilterChip | Filters | Toggle button, `aria-pressed` |
| FilterPanel (mobile) | Filters | Disclosure that holds the groups on small screens |
| ResultsSummary | Results summary | Count text plus live region |
| ClearFiltersButton | Summary, empty state | Resets all filters |
| ProjectGrid | Results | Responsive list |
| ProjectCard | Grid | Same component as on Home |
| TypeBadge | Card | Personal, University, Client |
| StatusBadge | Card | Live, In progress, Completed, Archived |
| TechTagList | Card | Up to 5 tags |
| EmptyState | Empty | Terminal-style message |
| CTABanner, Button | Closing | Shared |
| ScrollReveal | Cards | Motion rules from doc 14 |

---

## 7. Layout

### 7.1 Desktop wireframe (≥ 1024 px)

```
┌──────────────────────────────────────────────────────────────┐
│ SiteHeader                                                    │
├──────────────────────────────────────────────────────────────┤
│ ~/projects$                                                   │
│ Projects                                                      │
│ Real builds, with the thinking behind them.                   │
├──────────────────────────────────────────────────────────────┤
│ Type:  (All) (Personal) (University) (Client)                 │
│ Tech:  (All) (HTML) (JavaScript) (MySQL) (Node) (React) ...   │
├──────────────────────────────────────────────────────────────┤
│ Showing 6 of 6 projects                     [Clear filters]   │
├──────────────────────────────────────────────────────────────┤
│ ┌────────────┐  ┌────────────┐  ┌────────────┐                │
│ │ thumbnail  │  │ thumbnail  │  │ thumbnail  │                │
│ │ Title      │  │ Title      │  │ Title      │                │
│ │ Summary    │  │ Summary    │  │ Summary    │                │
│ │ [Client]   │  │ [Personal] │  │ [University]│               │
│ │ tags...    │  │ tags...    │  │ tags...    │                │
│ │ Read case  │  │ Read case  │  │ Read case  │                │
│ │ study →    │  │ study →    │  │ study →    │                │
│ └────────────┘  └────────────┘  └────────────┘                │
│ (rows repeat)                                                 │
├──────────────────────────────────────────────────────────────┤
│ Got a project in mind?   [ Contact ]   [ Resume ]             │
├──────────────────────────────────────────────────────────────┤
│ SiteFooter                                                    │
└──────────────────────────────────────────────────────────────┘
```

### 7.2 Layout rules

| Rule | Detail |
|---|---|
| Container | Same max width as other pages |
| Grid | 3 columns desktop, 2 tablet, 1 mobile. Equal card heights per row. Gap from the spacing scale. |
| Filter bar | Chips wrap onto multiple lines. No horizontal scroll bar inside the bar. |
| Mobile filters | A **Filters** button (with active count, e.g. "Filters (2)") opens a panel. Panel closes with Escape or a **Done** button. |
| Card | 16:9 thumbnail, title, summary (max 2 lines, then trimmed), badges, up to 5 tags, a visible "Read case study" text link |
| Card hover | Accent border and slight lift. No lift under reduced motion. Focus ring matches hover plus a visible outline. |
| Stable layout | Filtering never shifts the header or filter bar. Cards fade or swap in place. |

---

## 8. Content Structure

### 8.1 Page header
| Element | Content |
|---|---|
| `h1` | `Projects` |
| Prompt label | `~/projects$` (decorative) |
| Intro | `Real builds, with the thinking behind them.` |
| Honesty line | `Each project is labelled: personal, university, or client.` |

### 8.2 Filters

| Group | Options | Behaviour |
|---|---|---|
| Type | All, Personal, University, Client | Single choice. Default: All. |
| Tech | All, then each tag used by at least one project | Single choice. Default: All. Sorted by number of projects, then A to Z. |

**Combination rule:** type AND tech. Both filters apply together.

**Decision:** v1.0 uses single-choice filters. Multi-select tags empty the list too fast with only 3–6 projects. Multi-select is a future improvement.

**Tag overflow:** show the 10 most used tags, then a **More tags** toggle.

### 8.3 Results summary
- Text: `Showing 3 of 6 projects`.
- When filtered: `Showing 2 of 6 projects · Type: University · Tech: MySQL`.
- **Clear filters** button appears only when a filter is active.

### 8.4 Project card (data from the content file)

| Field | Source | Rule |
|---|---|---|
| Thumbnail | `thumbnail` | 16:9, alt text from data (SRS D-02) |
| Title | `title` | One to two lines |
| Summary | `summary` | One sentence, max 140 characters |
| Type badge | `type` | Personal, University, Client |
| Status badge | `status` | Live, In progress, Completed, Archived |
| Tags | `techTags` | Up to 5, then `+N` |
| Link | `slug` | `/projects/[slug]`, text: `Read case study` |
| Order | `featured`, `date` | Featured first, then newest first |

### 8.5 Empty state
- Message: `No projects match. Try clearing a filter.`
- Button: **Clear filters**.
- Terminal flavour line: `grep: no matches found`.

### 8.6 Closing CTA
- Line: `Got a project in mind?`
- Buttons: **Contact** (primary), **See resume** (secondary).

---

## 9. Filter Behaviour and URL

| Rule | Detail |
|---|---|
| Parameters | `?type=university&tag=mysql` |
| Values | Lowercase slugs of types and tags |
| Load | Page reads parameters and applies them before first render of the list |
| Change | Updating a filter updates the URL without a full reload |
| Back button | Returns to the previous filter state |
| Shareable | A filtered URL shows the same result for everyone |
| Invalid values | Ignored. The list falls back to All. No error page. |
| No matches | Empty state, not a 404 |
| Hash | Only plain `#results` allowed. Never used for filter state. |

```mermaid
flowchart TD
    A[Page loads] --> B[Read type and tag from URL]
    B --> C{Valid values?}
    C -- Yes --> D[Apply filters]
    C -- No --> E[Ignore invalid, use All]
    D --> F[Render cards + summary]
    E --> F
    F --> G[Visitor toggles a chip]
    G --> H[Update URL + results]
    H --> I[Announce new count politely]
    I --> F
```

---

## 10. Navigation

| Element | Behaviour |
|---|---|
| Header "Projects" | Active on this page and on every project detail page |
| Cards | One link per card, to `/projects/[slug]` |
| Back from detail | Browser Back returns here with the same filters |
| Terminal | `projects` lists the same data. `open <n or name>` goes to a detail page. |
| Footer | Standard |

---

## 11. Call-to-Actions

| CTA | Type | Target | Event |
|---|---|---|---|
| Read case study (card) | Card link | `/projects/[slug]` | `project_open` |
| Clear filters | Secondary button | Resets state | — |
| Contact | Primary | `/contact` | — |
| See resume | Secondary | `/resume` | — |

---

## 12. Responsive Behaviour

| Breakpoint (provisional) | Behaviour |
|---|---|
| **Mobile** < 640 px | One column. Filters sit in a **Filters** panel with active count. Cards full width. Thumbnail on top. Result summary stays visible under the filter button. |
| **Tablet** 640–1023 px | Two columns. Filters shown inline and wrap. |
| **Desktop** ≥ 1024 px | Three columns. Filters inline. |
| **Wide** ≥ 1440 px | Grid stays within max width. |

Other rules: no horizontal page scroll at 320 px. Touch targets at least 44 × 44 px. Chips wrap and never truncate their text.

---

## 13. Accessibility Requirements

| Area | Requirement |
|---|---|
| Structure | One `h1`. A visually hidden `h2` for Filters and for Results. Card titles use `h3`. |
| Filter groups | Each group has a visible label and is exposed as a group. Chips are real buttons with `aria-pressed`. |
| Live region | Result count is announced politely after each change (FR-PROJ-05). |
| Focus | Focus stays on the chip just used. It never jumps. |
| Mobile panel | Opens with focus on its first control, closes on Escape, returns focus to the Filters button. |
| Cards | One link per card. No nested interactive elements. The link text is descriptive: `Read case study: [title]` (visible or hidden part). |
| Badges | Text labels. Colour is never the only signal. |
| Empty state | Announced politely. Clear button is focusable. |
| Contrast | Chips, badges, and borders meet 3:1. Text meets 4.5:1. |
| Reduced motion | No fades, lifts, or staggered reveals. |
| Keyboard | Tab through chips, then cards in visual order. Space and Enter toggle chips. |

---

## 14. SEO Requirements

| Item | Value |
|---|---|
| Title (≤ 60 chars) | `Projects | Fahim, Full Stack Developer in Training` |
| Meta description (≤ 160 chars) | `Web apps, databases, networks, and tests built by Fahim, an Auckland IT student. Read the case studies and see the code.` |
| Canonical | `/projects` (also for every filtered URL) |
| Indexing | Index, follow. Filtered URLs point their canonical to `/projects`. |
| `h1` | `Projects` |
| Structured data | `CollectionPage` with an `ItemList` of project URLs and names |
| Open Graph | Title, description, default share image |
| Internal links | Every card links to its case study. Body copy links to Contact and Resume. |
| Sitemap | `/projects` only. Filtered URLs are never listed. |

---

## 15. Performance Requirements

| Item | Requirement |
|---|---|
| LCP | ≤ 2.5 s. LCP element is the `h1` text, not an image. |
| Thumbnails | Modern format, responsive sizes, explicit width and height, target ≤ 40 KB at displayed size. Below-the-fold images lazy-load. No image uses high priority. |
| Filtering | Runs on data already on the page. No network request. Updates in under 100 ms for up to 30 projects. |
| JS | Filter logic is small and part of the page bundle. Within the 170 KB budget. |
| CLS | ≤ 0.1. Fixed aspect ratio thumbnails. Result count has reserved space. |
| INP | ≤ 200 ms on chip taps, including low-end phones. |
| Rendering | The full list is in the HTML at build time, so crawlers and no-JS visitors see all projects. |

---

## 16. States and Edge Cases

| Situation | Behaviour |
|---|---|
| JavaScript off | All projects show. Filter controls are hidden. Every card link works. |
| Zero matches | Empty state with **Clear filters**. |
| One project only | Show it. Filters hidden when fewer than 3 projects exist. |
| Zero projects | Build fails. A launch rule (doc 03) requires at least 3. |
| Thumbnail fails | Styled placeholder with the title and the alt text. |
| Very long title | Wraps to 3 lines max, then trims with an ellipsis. Full title is on the detail page. |
| More than 6 tags on a card | Show 5 plus `+N`. |
| Invalid URL parameters | Ignored silently. |
| 30+ projects | Layout holds. Pagination or "Load more" is a future improvement (doc 25). |
| Slow network | Cards render text first, images after, with no layout jump. |
| Storage blocked | No impact. Filter state lives in the URL. |

---

## 17. Acceptance Criteria

| # | Criterion |
|---|---|
| AC-1 | *Given* I open `/projects`, *then* all published projects show, featured first, then newest first. |
| AC-2 | *Given* I choose Type "University" and Tech "MySQL", *then* only matching cards show, the URL becomes `?type=university&tag=mysql`, and the count is announced. |
| AC-3 | *Given* I open `/projects?type=client` directly, *then* the Client chip is pressed and only client projects show. |
| AC-4 | *Given* I open `/projects?type=banana`, *then* the page shows all projects and no error. |
| AC-5 | *Given* no project matches, *then* I see "No projects match. Try clearing a filter." and a working **Clear filters** button. |
| AC-6 | *Given* I press Back after filtering, *then* I return to the previous filter state. |
| AC-7 | *Given* JavaScript is off, *then* all projects and links are available. |
| AC-8 | *Given* I use only a keyboard, *then* I can toggle every chip, reach every card, and open a case study. |
| AC-9 | *Given* a card, *then* it shows thumbnail, title, summary, type badge, status badge, up to 5 tags, and one link. |
| AC-10 | *Given* a phone at 320 px, *then* filters sit in a panel, nothing scrolls sideways, and the panel closes with Escape or **Done**. |
| AC-11 | *Given* I click a card, *then* `/projects/[slug]` opens and `project_open` is recorded. |
| AC-12 | *Given* a screen reader, *then* the group labels, pressed states, and result count are announced. |
| AC-13 | *Given* I run Lighthouse on mobile, *then* Performance ≥ 90, Accessibility = 100, SEO = 100. |
| AC-14 | *Given* a filtered URL, *then* its canonical tag points to `/projects`. |
| AC-15 | *Given* every card, *then* the type label is true: personal, university, or client, with no blurring. |

---

## 18. Future Improvements

| Idea | Version |
|---|---|
| Multi-select tags with AND or OR toggle | v1.2 |
| Text search (and terminal `grep`) | v1.1 |
| Sort control (newest, featured, A to Z) | v1.2 |
| "Load more" or pagination for 30+ projects | Backlog |
| Project year filter | Backlog |
| `ls projects --tag=mysql` style terminal filtering | v1.1 |
| GitHub stars and last-commit badge (fetched at build) | v1.2 |
| Thumbnail video preview on hover | Backlog (performance risk) |

---

## 19. Open Items

1. Confirm the launch project list and which are featured.
2. Confirm single-choice filters for v1.0.
3. Confirm status values: Live, In progress, Completed, Archived.
4. Decide whether to record a `filter_change` analytics event (would add one line to FR-AN-01).
5. Provide thumbnails (16:9) for each project.

---

## 20. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
