# 10_04 — Page Specification: Project Detail (Case Study)

| Field | Value |
|---|---|
| Page ID | P-04 |
| URL | `/projects/[slug]` |
| Template | Case study (one page generated per project) |
| Document | 10_Page_Specifications/10_04_Project_Detail.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 03 PRD (F-06), 04 SRS (SRS-014, 015, D-01 to D-04), 05 FR (FR-PROJ-10 to 17), 08 Journey (Sam, Jordan), 09 Sitemap, 10_03 Projects |

> Component names are defined in `11_Component_Specifications/`. Breakpoints are provisional until docs 12 and 15.

---

## 1. Purpose

Prove how Fahim thinks. A good case study shows the problem, his role, the decisions he made and why, the result, and what he learned. It is the page that turns "student with a list of skills" into "someone I'd interview".

## 2. Business Goal

| Goal | Measure |
|---|---|
| Earn trust through depth | Time on page, then `external_link_click` or Contact |
| Move engineers to code and demos | `external_link_click` (`demo`, `source`) |
| Convert clients | Contact started from a client project |
| Show honest authorship | Type label and note on every page |

## 3. User Goal

| Persona | What they want |
|---|---|
| Sam | Problem, decisions, trade-offs, working demo, readable code. |
| Rina | A clear summary, the stack, and a result in under a minute. |
| Jordan | A plain-language story: problem, what was built, what changed for the business. |
| Casey | Lessons learned, how it was built. |

## 4. Target Audience
Primary: engineering leads. Secondary: recruiters and clients. Tertiary: peers.

---

## 5. Sections (in order)

| # | Section | ID | Required | Hidden if empty |
|---|---|---|---|---|
| 1 | Project header | `header` | ✅ | — |
| 2 | On this page (contents) | `contents` | — | If fewer than 4 sections |
| 3 | Overview | `overview` | ✅ | No |
| 4 | Problem | `problem` | ✅ | No |
| 5 | My role | `role` | — | ✅ |
| 6 | Stack | `stack` | ✅ | No |
| 7 | Approach | `approach` | — | ✅ |
| 8 | Key decisions | `decisions` | — | ✅ |
| 9 | Result | `result` | — | ✅ |
| 10 | Lessons | `lessons` | — | ✅ |
| 11 | Links | `links` | ✅ | No (must have at least source, demo, or note) |
| 12 | Previous / Next | `more` | — | Hidden at list ends |
| 13 | Closing CTA | `cta` | ✅ | — |

> **Rule (FR-PROJ-12):** Overview, Problem, Stack, and Links are required. The build fails if one is missing. Sam values *Key decisions* and *Lessons* most, so launch projects should have them.

---

## 6. Components

| Component | Used in | Notes |
|---|---|---|
| SiteHeader, SiteFooter, SkipLink | Page frame | Shared |
| Breadcrumbs | Top | Home › Projects › Title |
| ProjectHeader | Header | Title, summary, badges, meta, link buttons |
| TypeBadge, StatusBadge | Header | Shared with ProjectCard |
| ProjectMeta | Header | Date, duration, team size, role |
| LinkButtonGroup | Header, Links | **Live demo** and **Source code** |
| ContentsNav (On this page) | Sidebar / top | Sticky on desktop, disclosure on mobile |
| CaseStudySection | Sections 3–11 | Heading, anchor, body |
| TechStackList | Stack | Grouped by category |
| FigureImage | Any section | Responsive image, caption, alt |
| DiagramFigure | Approach | Pre-rendered SVG with a text alternative |
| DecisionList | Key decisions | Decision, options considered, reason |
| ResultMetrics | Result | Facts and numbers, only if true |
| LessonList | Lessons | Short list |
| CodeBlock | Approach, Decisions | Highlighted, copy button, scrolls inside itself |
| Callout | Header, any | "Built as part of coursework" or "Built for a real client" |
| ProjectPager | Previous / Next | Same order as the Projects list |
| CTABanner, Button | Closing | Shared |
| ScrollReveal | Sections | Doc 14 rules |

---

## 7. Layout

### 7.1 Desktop wireframe (≥ 1024 px)

```
┌──────────────────────────────────────────────────────────────┐
│ SiteHeader                                                    │
├──────────────────────────────────────────────────────────────┤
│ Home › Projects › EduTrack Database                           │
│ ~/projects/edutrack-database$                                 │
│ EduTrack Database                          (h1)               │
│ One-line summary.                                             │
│ [University] [Completed]  2026 · 3 weeks · Solo               │
│ [ Live demo ] [ Source code ]                                 │
│ ┌ Callout: Built as part of coursework. ┐                     │
├────────────────┬─────────────────────────────────────────────┤
│ On this page   │ Overview                                     │
│  Overview      │ Problem                                      │
│  Problem       │ My role                                      │
│  Role          │ Stack  [chips grouped]                       │
│  Stack         │ Approach  (text, diagram, code)              │
│  Approach      │ Key decisions  (decision / why)              │
│  Decisions     │ Result                                       │
│  Result        │ Lessons                                      │
│  Lessons       │ Links                                        │
│  Links         │                                              │
│ (sticky)       │                                              │
├────────────────┴─────────────────────────────────────────────┤
│ ← Previous project                        Next project →      │
├──────────────────────────────────────────────────────────────┤
│ Like this work?   [ Contact ]   [ Resume ]                    │
├──────────────────────────────────────────────────────────────┤
│ SiteFooter                                                    │
└──────────────────────────────────────────────────────────────┘
```

### 7.2 Layout rules

| Rule | Detail |
|---|---|
| Container | Same max width as other pages |
| Desktop | Two columns: sticky contents (about 220 px) and article column |
| Article column | Text width 45–80 characters per line. Images and diagrams may be wider than the text but never overflow the column. |
| Header image | None required. The header is text-first, so LCP is the `h1`. A hero screenshot sits in the Overview, below the fold. |
| Section rhythm | Consistent spacing from doc 12. Each section has a prompt-style heading (`$ cat problem.txt`) with plain text beneath. |
| Decisions | Presented as a list of small cards or a two-column table: *Decision* and *Why*. |
| Code | Maximum 3 snippets per project, up to 30 lines each |
| Images | Maximum 6 per project. Fixed aspect ratios. |

---

## 8. Content Structure

### 8.1 Header

| Element | Content |
|---|---|
| Breadcrumbs | `Home › Projects › [Title]` |
| Prompt label | `~/projects/[slug]$` (decorative) |
| `h1` | Project title (aim for 35 characters or fewer) |
| Summary | One sentence, max 140 characters, same as the card |
| Badges | Type (Personal, University, Client), Status (Live, In progress, Completed, Archived) |
| Meta | Year or date range, duration, team (Solo, or number), Fahim's role |
| Buttons | **Live demo** and **Source code** (only if the URLs exist) |
| Callout (by type) | University: `Built as part of coursework.` Client: `Built for a real client.` Personal: none |

### 8.2 Section guidance (what to write)

| Section | What it covers | Length |
|---|---|---|
| **Overview** | What it is, who it is for, what it does. One screenshot or diagram. | 40–70 words |
| **Problem** | The need or pain. Why it mattered. Constraints (time, budget, tools). | 80–130 words |
| **My role** | What Fahim did and did not do. Honest about team work. | 40–80 words |
| **Stack** | Tools grouped by category, with a one-line reason for each key choice. | Chips plus 1–3 lines |
| **Approach** | How it was built, in steps. Architecture or flow diagram. 0–3 short code snippets. | 120–250 words |
| **Key decisions** | 2–4 real trade-offs: options considered, choice, reason. Sam's favourite section. | 3 lines each |
| **Result** | What worked. Real numbers only: load time, test count, users, time saved. No invented stats. | 40–100 words |
| **Lessons** | 2–4 honest takeaways: what went wrong, what he would do next. | Short list |
| **Links** | Source code, live demo, report (if allowed), related posts. | Buttons |

**Total target:** 600–1,200 words per case study.

### 8.3 Writing rules

| Rule | Detail |
|---|---|
| Voice | Simple, human, first person (doc 02, Section 9) |
| Client projects | Problem first, tech second. Plain language. Business result before tech detail. |
| University projects | Frame as a learning project. Show thinking. Never paste assignment questions or solutions where the course forbids it. |
| Personal projects | Honest about scope and status. |
| Honesty | No inflated claims. No stats that cannot be verified. |
| Tutorial work | If a project followed a course or tutorial, say so and show what Fahim added. |
| Confidentiality | No client private data, credentials, or internal numbers. Blur or fake sensitive data in screenshots. |

### 8.4 Author template (for the content file)

```
Title:
Slug:
Type: personal | university | client
Status: live | in-progress | completed | archived
Date / duration / team / role:
One-line summary (max 140 chars):
Tech tags:
Links: demo, source
Permission confirmed (client or university): yes / no

Overview:
Problem:
My role:
Stack (grouped, with reasons):
Approach:
Key decisions (2–4): decision / options / why
Result:
Lessons (2–4):
Images (max 6): file, alt text, caption
Code snippets (max 3): language, caption
```

### 8.5 Data fields used (links to SRS Section 5)

| Field | Source |
|---|---|
| slug, title, summary, type, status, featured, date, thumbnail, techTags, links | SRS 5.1 |
| role, duration, team | New fields. Add to the Project entity in doc 04 and doc 17. |
| sections (overview to lessons), images, snippets | New fields. Case study body. |
| permissionConfirmed | New required flag for client and university projects. The build fails if missing. |
| published | Draft projects are not built in production. |

---

## 9. Navigation

| Element | Behaviour |
|---|---|
| Header "Projects" | Stays active on this page |
| Breadcrumbs | Semantic list with `aria-label="Breadcrumb"`, current page marked |
| Contents | Anchor links to sections. Current section is marked while scrolling (`aria-current="true"`). Plain hash only. |
| Previous / Next | Same order as the Projects list. No wrap. Hidden at the ends. |
| Back | Browser Back returns to Projects with the same filters |
| Terminal | `open <n or name>` lands here |
| Footer | Standard |
| Unknown slug | 404 page with a real 404 status (FR-PROJ-16) |

---

## 10. Call-to-Actions

| CTA | Type | Target | Event |
|---|---|---|---|
| Live demo | Primary (header and Links) | External | `external_link_click` with `link_type: demo` |
| Source code | Secondary | External | `external_link_click` with `link_type: source` |
| Previous / Next project | Link | `/projects/[slug]` | — |
| Contact | Primary (closing) | `/contact` | — |
| See resume | Secondary | `/resume` | — |
| Copy code | Icon button | Clipboard | — |

**Rules:** the header and the Links section use the same data, so URLs never drift apart. The Live demo button is the primary style only when a demo exists. Otherwise Source code takes the primary style. No empty buttons ever render.

---

## 11. Responsive Behaviour

| Breakpoint (provisional) | Behaviour |
|---|---|
| **Mobile** < 640 px | Single column. Contents become a collapsed **On this page** disclosure at the top. Buttons stack full width. Decisions stack as cards. Images full width. Code scrolls inside its own box. Previous / Next stack. |
| **Tablet** 640–1023 px | Single column with wider text. Contents disclosure remains. Buttons sit side by side. |
| **Desktop** ≥ 1024 px | Two columns with a sticky contents list. |
| **Wide** ≥ 1440 px | Content stays within the max width. |

Other rules: no horizontal page scroll at 320 px. Body text at least 16 px. Touch targets at least 44 × 44 px. Long words, file paths, and URLs wrap or scroll inside their own box.

---

## 12. Accessibility Requirements

| Area | Requirement |
|---|---|
| Structure | One `h1`. Sections use `h2`. Sub-points use `h3`. No skipped levels. |
| Breadcrumbs | Semantic ordered list, current page marked |
| Contents | Real links. Jumping moves focus to the target heading. Sticky behaviour never covers focused content (leave room for the sticky header). |
| Images | Meaningful alt text per image. Captions linked to figures. Decorative images have empty alt. |
| Diagrams | A text alternative that explains the flow in words (not just "diagram of architecture") |
| Code blocks | Keyboard scrollable (focusable), with a label such as `JavaScript example`. Copy button announces `Copied`. Syntax colours meet contrast. |
| Badges and callouts | Text, not colour only |
| Link buttons | Names say where they go: `Live demo (opens in new tab)`, `Source code on GitHub (opens in new tab)` |
| Tables or decision lists | Real table headers if a table is used |
| Motion | No reveals under reduced motion. Scroll spy never moves focus. |
| Reading | Line length 45–80 characters, line height at least 1.5 |

---

## 13. SEO Requirements

| Item | Value |
|---|---|
| Title (≤ 60 chars) | `[Project title] | Case Study | Fahim` |
| Meta description (≤ 160 chars) | One sentence of the summary plus type. Example: `A MySQL database design for a fictional education platform, built as coursework by Fahim.` |
| Canonical | `/projects/[slug]` |
| `h1` | Project title |
| Structured data | `CreativeWork` (name, description, author as `Person`, dateCreated, keywords from tags, url) and `BreadcrumbList` |
| Open Graph | Title, description, and a per-project 1200×630 image (screenshot on a terminal-themed card) |
| Indexing | Index, follow. Draft or hidden projects: not built, not in the sitemap. |
| Slugs | Stable, human readable. A rename needs a permanent redirect (doc 09). |
| Internal links | Previous / Next, Projects, and Contact in the body |
| Sitemap | Every published project listed |

---

## 14. Performance Requirements

| Item | Requirement |
|---|---|
| LCP | ≤ 2.5 s. LCP element is the `h1` or summary text. No hero image. |
| Rendering | Generated at build time. Full HTML for crawlers and no-JS visitors. |
| Images | Modern format, responsive sizes, explicit width and height, lazy-loaded, EXIF stripped, target ≤ 120 KB each |
| Diagrams | Pre-rendered at build time as inline SVG. No runtime diagram library. |
| Code highlighting | Done at build time. No highlighting library shipped to the browser. |
| JS | Contents scroll marker, copy button, and scroll reveals only. Within the 170 KB page budget. |
| CLS | ≤ 0.1. Fixed aspect ratios. Reserve space for code blocks and images. |
| Third-party embeds | No iframes or videos in v1.0. Use a link or a poster image. |
| Demo links | External. Never embedded. |

---

## 15. States and Edge Cases

| Situation | Behaviour |
|---|---|
| Unknown slug | 404 page |
| No live demo | No **Live demo** button. Source code becomes primary. |
| No source (client or private) | Show a note: `Source is private.` No empty button. |
| Neither link | Links section shows a short note and the Contact link |
| Optional section empty | Hidden. The contents list drops it too. |
| Image fails to load | Placeholder with caption and alt text |
| Very long title | Wraps up to 3 lines |
| JavaScript off | Full content readable. Copy buttons hidden. Contents anchors still work. |
| Reduced motion | No reveals or scroll animation |
| First or last project | Previous or Next hidden |
| Broken external link | Link check in CI flags it before release (doc 19). No runtime check. |
| Client project without permission flag | Build fails |
| University project without course-rules flag | Build fails |

---

## 16. Acceptance Criteria

| # | Criterion |
|---|---|
| AC-1 | *Given* a valid slug, *then* the page shows header, required sections, and all non-empty optional sections in the specified order. |
| AC-2 | *Given* an unknown slug, *then* the 404 page shows with a real 404 status. |
| AC-3 | *Given* a project without a demo URL, *then* no **Live demo** button renders anywhere on the page. |
| AC-4 | *Given* a university project, *then* the header shows the "Built as part of coursework" callout and its data has the course-rules flag. |
| AC-5 | *Given* a client project, *then* the "Built for a real client" callout shows, and its data has the permission flag. |
| AC-6 | *Given* I use only a keyboard, *then* I can use the contents links, buttons, copy buttons, code scrolling, and Previous / Next. |
| AC-7 | *Given* a code block wider than the screen, *then* it scrolls inside its own box and the page does not scroll sideways. |
| AC-8 | *Given* I click **Source code** or **Live demo**, *then* it opens in a new tab and `external_link_click` records `demo` or `source`. |
| AC-9 | *Given* I view an image, *then* it has alt text and a caption (if provided) and reserves its space before loading. |
| AC-10 | *Given* I run Lighthouse on mobile, *then* Performance ≥ 90, Accessibility = 100, SEO = 100. |
| AC-11 | *Given* the page source, *then* it contains `CreativeWork` and `BreadcrumbList` data and a self-referencing canonical URL. |
| AC-12 | *Given* the project is first or last in order, *then* only the valid pager link shows. |
| AC-13 | *Given* a required section is missing, *then* the build fails with a clear message. |
| AC-14 | *Given* reduced motion is on, *then* nothing animates on scroll. |
| AC-15 | *Given* any project, *then* no private data (doc 02), client secrets, or credentials appear in text, images, or source. |
| AC-16 | *Given* the Result section, *then* every number can be verified by Fahim. |

---

## 17. Future Improvements

| Idea | Version |
|---|---|
| Image lightbox with full accessibility support | v1.2 |
| Embedded short demo video with a poster image | v1.2 |
| Reading time estimate | v1.2 |
| GitHub stats and last-commit date (fetched at build) | v1.2 |
| Testimonial from a client or lecturer | v1.2 |
| "Ask about this project" AI assistant | v1.1 |
| Related projects block by shared tags | v1.2 |
| Case study print or PDF view | Backlog |
| Terminal view of the repo tree (`tree`) | v1.1 |

---

## 18. Open Items

1. Choose the launch projects and write the first two case studies early (the template is in Section 8.4).
2. Confirm permission to show the Smok'd Grill project as a client project.
3. Check course rules before publishing any university work (EduTrack, Packet Tracer, testing suite).
4. Confirm the new fields (`role`, `duration`, `team`, `permissionConfirmed`, `published`) are added to doc 04 and doc 17.
5. Decide whether to name the client or keep it generic ("a local restaurant").

---

## 19. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
