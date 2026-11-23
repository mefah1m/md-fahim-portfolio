# 09 — Sitemap

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 09_Sitemap.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 03 PRD, 05 FR, 07 Personas, 08 Journey |
| Feeds | 10 Page Specs, 16 SEO, 17 Architecture, 18 Structure |

> **Purpose:** define every page and route, how they connect, and where each piece of content lives. This is the map that doc 10 expands page by page.

---

## 1. Design Decisions

| Decision | Why |
|---|---|
| **Small site: 6 page types, not 15.** | A tight site is faster to build, easier to keep fresh, and easier for a recruiter to scan. |
| **Skills live on About (full) and Home (short strip).** No separate Skills page. | Skills alone mean little. They matter next to the story and projects. |
| **Timeline lives on Resume (full). About shows a short journey summary.** | Recruiters looking for history go to Resume. |
| **"Work with me" is a block on Home and Contact, not its own page.** | Keeps the freelance path visible without adding navigation weight. |
| **Project pages are generated from content data.** | Adding a project needs no new code (NFR-MAINT-01). |
| **Terminal commands map to real pages.** | The terminal is a shortcut layer, never a separate content source. |
| **Privacy is a real page, linked in the footer.** | Required by the privacy approach in doc 06. |

---

## 2. Site Hierarchy

```mermaid
flowchart TD
    ROOT[fahim-site /]
    ROOT --> HOME[Home /]
    ROOT --> ABOUT[About /about]
    ROOT --> PROJ[Projects /projects]
    PROJ --> PD[Project detail /projects/slug]
    ROOT --> RES[Resume /resume]
    ROOT --> CONT[Contact /contact]
    ROOT --> PRIV[Privacy /privacy]
    ROOT --> NF[404 Not found]
    RES -.-> PDF[(CV PDF)]
    HOME -.-> PD
```

---

## 3. Page Inventory

| ID | Page | URL | Template | In main nav | In footer | Indexed | In sitemap.xml | Release |
|---|---|---|---|---|---|---|---|---|
| P-01 | Home | `/` | Landing | ✅ | ✅ | ✅ | ✅ | v1.0 |
| P-02 | About | `/about` | Content | ✅ | ✅ | ✅ | ✅ | v1.0 |
| P-03 | Projects | `/projects` | Listing | ✅ | ✅ | ✅ | ✅ | v1.0 |
| P-04 | Project detail | `/projects/[slug]` | Case study | ❌ | ❌ | ✅ | ✅ | v1.0 |
| P-05 | Resume | `/resume` | Content + download | ✅ | ✅ | ✅ | ✅ | v1.0 |
| P-06 | Contact | `/contact` | Form | ✅ | ✅ | ✅ | ✅ | v1.0 |
| P-07 | Privacy | `/privacy` | Legal text | ❌ | ✅ | ✅ (low priority) | ✅ | v1.0 |
| P-08 | Not found | any unknown URL | Error | ❌ | ❌ | ❌ | ❌ | v1.0 |

### Non-page routes and files

| Route | Purpose |
|---|---|
| `/Fahim_CV.pdf` | CV download (fixed file name, FR-CV-03) |
| `/sitemap.xml` | Search engine sitemap |
| `/robots.txt` | Crawler rules |
| `/og/default.png` and per-page images | Social preview images (1200×630) |
| `/favicon.*`, `/manifest.webmanifest` | Icons and app metadata |
| `/.well-known/security.txt` | Optional security contact (nice touch for Sam) |

---

## 4. URL Rules

| Rule | Example |
|---|---|
| Lowercase, words joined by hyphens | `/projects/edutrack-database` |
| No file extensions on pages | `/about`, not `/about.html` |
| No trailing slash (pick one, redirect the other) | `/projects` |
| Slugs are short, stable, human readable | `smokd-grill-menus` |
| Slugs never change after launch. If they must, add a permanent redirect. | — |
| Filters use query parameters on the Projects page only | `/projects?type=university&tag=mysql` |
| Only a plain `#section` hash is used for in-page jumps | `/#featured` |
| No private data or IDs in URLs | — |

### Filtered URLs and SEO
`/projects?type=…` pages are **not indexed**. The canonical URL points to `/projects` (see doc 16).

---

## 5. Primary Navigation

### Header

| Order | Label | Target | Notes |
|---|---|---|---|
| 1 | `>fahim_` brand | `/` | Blinking cursor, decorative |
| 2 | Home | `/` | |
| 3 | About | `/about` | |
| 4 | Projects | `/projects` | Active on project detail pages too |
| 5 | Resume | `/resume` | |
| 6 | Contact | `/contact` | Styled as a button |
| 7 | Terminal button | opens widget | Shows `>_` icon, label "Open terminal" |
| 8 | Theme toggle | toggles theme | |

### Footer

| Column | Links |
|---|---|
| Explore | Home, About, Projects, Resume, Contact |
| Connect | GitHub, LinkedIn, Email (copy button) |
| Legal | Privacy |
| Small print | © year Fahim · "Built with care in Auckland" |

### Mobile navigation
Same links in a full-screen menu. Contact stays visible as a button inside the menu. Terminal and theme controls sit at the bottom of the menu.

---

## 6. Content Placement Map

| Content | Home | About | Projects | Detail | Resume | Contact |
|---|---|---|---|---|---|---|
| Hero (name, role, status) | ✅ Full | | | | | |
| Short bio | ✅ Teaser | ✅ Full | | | | |
| Photo | | ✅ | | | | |
| Top skills strip | ✅ | | | | | |
| Full skills by group | | ✅ | | | ✅ (compact list) | |
| Featured projects (3) | ✅ | | | | | |
| All projects with filters | | | ✅ | | | |
| Case study | | | | ✅ | | |
| Journey summary | | ✅ | | | | |
| Full timeline | | | | | ✅ | |
| Hobbies (`cat hobbies.txt`) | | ✅ | | | | |
| CV download | ✅ Button | | | | ✅ Primary | |
| Work with me block | ✅ | | | | | ✅ |
| Contact form | | | | | | ✅ |
| Email copy button | ✅ Footer | | | | | ✅ |
| Social links | ✅ Footer | ✅ | | ✅ (GitHub) | ✅ | ✅ |

---

## 7. Page Section Order (Summary)

Full detail comes in doc 10.

| Page | Sections in order |
|---|---|
| **Home** | Hero → Top skills strip → Featured projects → Short about teaser → Work with me → Closing CTA |
| **About** | Intro + photo → Story → Journey summary → Skills by group → Hobbies → Languages → CTA |
| **Projects** | Page title → Filters → Results count → Project grid → CTA |
| **Project detail** | Header (title, type, status, links) → Overview → Problem → My role → Stack → Approach → Key decisions → Result → Lessons → Links → Prev/Next → CTA |
| **Resume** | Summary → Download CV → Education → Experience → Skills (compact) → Languages |
| **Contact** | Intro → Form → Direct options (email copy, LinkedIn, GitHub) → Work with me → Privacy note |
| **Privacy** | Short plain-language policy |
| **404** | Terminal error message → Buttons |

### Home anchors (in-page jumps)

| Anchor | Section |
|---|---|
| `#featured` | Featured projects |
| `#skills` | Top skills strip |
| `#work-with-me` | Work with me block |

---

## 8. Click Depth and Critical Paths

| Goal | Clicks from Home | Target |
|---|---|---|
| Download CV | 1 (hero button) | ≤ 2 ✅ |
| Contact | 1 (header button) | ≤ 2 ✅ |
| Open a featured project | 1 | ≤ 2 ✅ |
| Open any project | 2 (Projects → project) | ≤ 3 ✅ |
| View source code | 3 (Projects → project → Source) | ≤ 3 ✅ |
| Read full timeline | 1 (Resume) | ≤ 2 ✅ |
| Open terminal | 1 | ≤ 1 ✅ |

```mermaid
flowchart LR
    H[Home] -->|1 click| CV[(CV)]
    H -->|1 click| C[Contact]
    H -->|1 click| P1[Featured project]
    H -->|1 click| PL[Projects] -->|2 clicks| PD[Any project] -->|3 clicks| GH[GitHub]
```

---

## 9. Terminal Command to Route Map

| Command | Result |
|---|---|
| `about` | Prints bio. Links to `/about`. |
| `skills` | Prints groups. Links to `/about#skills`. |
| `projects` | Prints list. Links to `/projects`. |
| `open <n or name>` | Navigates to `/projects/[slug]`. |
| `contact` | Links to `/contact`. Offers email copy. |
| `cv` | Starts CV download. |
| `resume` | Navigates to `/resume`. |
| `home` | Navigates to `/`. |
| `theme dark|light` | Switches theme. |

All content comes from the same data as the pages (SRS-033).

---

## 10. Internal Linking Rules

| Rule | Detail |
|---|---|
| Every page links to Contact | Via header and a closing CTA. |
| Every project links back to Projects and to the next project | Keeps people exploring. |
| Home links to featured projects and Resume | Shortest proof path. |
| About links to Projects and Resume | Story leads to proof. |
| Resume links to Contact and CV | Dead-end avoidance. |
| 404 links to Home, Projects, and terminal | Recovery. |
| Link text is descriptive | "View the EduTrack case study", never "click here". |

---

## 11. Breadcrumbs

| Page | Breadcrumb |
|---|---|
| Project detail | Home › Projects › [Project title] |
| Other pages | None |

Breadcrumbs use a semantic list, `aria-label="Breadcrumb"`, and structured data (see doc 16). The terminal path label (`~/projects/edutrack$`) is decorative and does not replace them.

---

## 12. Redirects and Edge Cases

| Case | Behaviour |
|---|---|
| `/index`, `/home` | Permanent redirect to `/` |
| Trailing slash version | Permanent redirect to the version without it |
| `/projects/[unknown]` | 404 page, real 404 status |
| Renamed slug | Permanent redirect from old to new |
| `/cv` | Redirect to `/resume` |
| `www` vs non-`www` | One canonical host, other redirects |
| HTTP | Redirect to HTTPS |

---

## 13. Future Pages (Not in v1.0)

| Page | Trigger | Doc |
|---|---|---|
| `/blog`, `/blog/[slug]` | Regular writing starts | 25 |
| `/uses` | "Tools and setup" page, popular with developers | 25 |
| `/ask` (AI assistant full page) | v1.1 AI feature | 25 |
| `/testimonials` or section | First recommendations arrive | 25 |
| `/now` | Short "what I'm doing now" page | 25 |

The URL scheme and layout leave room for these without a rewrite (NFR-SCALE-03).

---

## 14. Initial Project Slug Candidates

| Slug | Project | Type | Status |
|---|---|---|---|
| `portfolio-site` | This portfolio | Personal | After launch |
| `smokd-grill-menus` | Restaurant TV menu boards | Client | **TBC** (permission) |
| `edutrack-database` | MySQL database design | University | **TBC** (course rules) |
| `network-design-packet-tracer` | Network build and report | University | **TBC** |
| `expense-tracker-app` | Android expense tracker | Personal | Needs working build |
| `testing-suite` | Software test cases and report | University | **TBC** |

Final list is confirmed in doc 03 and doc 13.

---

## 15. Open Items

1. Confirm no separate Skills page (skills on About and Home).
2. Confirm "Work with me" stays a block, not a page.
3. Confirm that filtered Projects URLs stay out of search results.
4. Confirm the launch project list and slugs.

---

## 16. Acceptance Criteria (Document Level)

- [ ] Every PRD Must feature has a home page in this sitemap.
- [ ] Every critical path in doc 08 is reachable within the click targets in Section 8.
- [ ] Every URL follows the rules in Section 4.
- [ ] Every page has a defined template, nav presence, and indexing rule.
- [ ] Every terminal command maps to a real route or action.
- [ ] No page exists without an owner in doc 10.

---

## 17. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
