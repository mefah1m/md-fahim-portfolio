# 16 — SEO Strategy

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 16_SEO_Strategy.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 01 (BG-3), 04 SRS (SRS-050 to 053), 05 FR (FR-SEO), 06 NFR (SEO), 09 Sitemap, 10 Page specs, 13 Content |
| Feeds | 17 Architecture, 19 Testing, 20 Deployment |

> **Purpose:** make the site easy to find for the right searches (Fahim's name plus developer terms), easy to share, and correct for crawlers. For a personal portfolio, **name search and shared links matter most**, not competitive keywords.

---

## 1. SEO Goals

| Goal | Target | Source |
|---|---|---|
| Rank for the owner's name | Clean title and description within a few weeks of launch | NFR-SEO-05 |
| Rank for name plus role terms | "Fahim full stack developer Auckland" and similar | BG-3 |
| Lighthouse SEO | 100 | NFR-SEO-01 |
| Great share previews | LinkedIn, X, WhatsApp, Slack render correctly | NFR-SEO-06 |
| Full HTML for crawlers | Pre-rendered pages | NFR-SEO-02 |

### Realistic expectations
A new portfolio will not outrank big sites for generic terms like "web developer Auckland". The aim is: when a recruiter searches the name, they find the site first. Linking from LinkedIn, GitHub, and the CV helps more than keyword tweaks.

---

## 2. Keyword Strategy

| Tier | Phrases | Use |
|---|---|---|
| Brand | Fahim, Md Fahim, Fahim portfolio | Titles, `h1`, About, Person data |
| Role | full stack developer, web developer, IT student, graduate developer | Home, About, Resume |
| Location | Auckland, New Zealand | Home, About, Contact, structured data |
| Skills | React, Node.js, MySQL, PostgreSQL, software testing | Project pages, Skills |
| Projects | Names of projects and key tech | Case study titles and descriptions |
| Long tail | "Auckland IT student portfolio", "AI web apps student" | Natural text, not stuffed |

Rules: write for people first. Use phrases naturally in headings and first paragraphs. Never hide keywords or repeat them unnaturally.

---

## 3. Page-Level Metadata Plan

Limits: title ≤ 60 characters, description ≤ 160 (FR-SEO-01). Every title and description is unique.

| Page | Title | Description | Index | Priority |
|---|---|---|---|---|
| Home | `Fahim | Full Stack Developer in Training, Auckland` | `Fahim is an Auckland IT student building full stack web apps with AI. See projects, skills, and download his CV.` | Yes | 1.0 |
| About | `About | Fahim, IT Student and Web Developer` | **TBC** (one sentence about the story, include Auckland and IT) | Yes | 0.8 |
| Projects | `Projects | Fahim, Full Stack Developer` | **TBC** (what kinds of projects, with real examples) | Yes | 0.9 |
| Project detail | `[Project] | Case Study by Fahim` (within 60 chars) | One sentence of summary plus type, for example `A MySQL database design for a fictional education platform, built as coursework by Fahim.` | Yes | 0.8 |
| Resume | `Resume | Fahim, Full Stack Developer in Training` | `Education, experience, and skills of Fahim, an Auckland IT student. Download his CV as a PDF.` | Yes | 0.8 |
| Contact | `Contact | Fahim, Full Stack Developer in Training` | `Contact Fahim, an Auckland IT student. Send a message about a role, internship, or web project.` | Yes | 0.7 |
| Privacy | `Privacy | Fahim` | `How this site handles your data: no tracking cookies, messages go to Fahim's inbox only.` | Yes (low) | 0.2 |
| 404 | `Page not found | Fahim` | None | **noindex** | — |
| Filtered Projects (`?type=…`) | Same as Projects | Same as Projects | **noindex**, canonical to `/projects` | — |

---

## 4. Technical SEO Requirements

| ID | Requirement | Priority |
|---|---|---|
| SEO-T-01 | Every page is pre-rendered HTML. Crawlers see full content without running JavaScript (NFR-SEO-02). | Must |
| SEO-T-02 | One canonical URL per page, self-referencing. Absolute URLs on the production host. | Must |
| SEO-T-03 | `sitemap.xml` lists all indexable pages with accurate `lastmod`. Excludes 404 and filtered URLs (FR-404-03). | Must |
| SEO-T-04 | `robots.txt` allows crawling, points to the sitemap, and blocks nothing needed. | Must |
| SEO-T-05 | URL rules from doc 09 Section 4: lowercase, hyphens, no extensions, no trailing slash. | Must |
| SEO-T-06 | Redirects from doc 09 Section 12 are permanent (301 or 308). One canonical host. HTTP redirects to HTTPS. | Must |
| SEO-T-07 | Real 404 status for unknown URLs. Never soft 404s. | Must |
| SEO-T-08 | `lang="en-NZ"` on the `html` element. | Must |
| SEO-T-09 | One `h1` per page. Logical heading order. | Must |
| SEO-T-10 | Internal links use descriptive text. Every page links to Contact. | Must |
| SEO-T-11 | Images have alt text, explicit dimensions, and modern formats. | Must |
| SEO-T-12 | Core Web Vitals meet targets (they influence ranking and experience). | Must |
| SEO-T-13 | Filtered Projects URLs are `noindex` with canonical `/projects`. | Must |
| SEO-T-14 | The CV PDF is linked, with clean metadata (no private data). It is not the main landing target. | Must |
| SEO-T-15 | `/.well-known/security.txt` present (trust signal for engineers). | Should |
| SEO-T-16 | Meta robots default `index, follow`. 404 `noindex`. | Must |
| SEO-T-17 | Use the host's compression and caching. | Must |

---

## 5. Structured Data

Use JSON-LD, generated at build time from content data, and validated in CI (SRS-053).

| Page | Types | Key properties |
|---|---|---|
| All pages | `WebSite` (on Home) and `Person` reference | name, url, inLanguage |
| Home | `Person`, `WebSite` | name, jobTitle, address (city and country only), url, sameAs (GitHub, LinkedIn), knowsAbout, alumniOf |
| About | `AboutPage` with `Person` | description, knowsLanguage |
| Resume | `ProfilePage` with `Person` | alumniOf, worksFor only if appropriate and public |
| Project detail | `CreativeWork` (or `SoftwareSourceCode` if source is public) plus `BreadcrumbList` | name, description, author (`Person`), dateCreated, keywords from tags, url, image |
| Projects | `CollectionPage` with `ItemList` | list of project URLs |
| Contact | `ContactPage` | No phone or address |

Rules:
- No private data (doc 02). City-level location only.
- Structured data must match visible content.
- Validate with a structured data validator before release.

---

## 6. Social Sharing

| Item | Rule |
|---|---|
| Open Graph | `og:title`, `og:description`, `og:type`, `og:url`, `og:image`, `og:site_name`, `og:locale` (`en_NZ`) |
| Twitter or X card | `summary_large_image` with the same title, description, and image |
| Image size | 1200 × 630, under 300 KB, PNG or JPEG |
| Image style | Terminal window with name and role line, high contrast, readable at small size |
| Default | `/og/default.png` fallback (doc 09) |
| Per-page images | Project pages use their own image or a template with the project title |
| Alt text | `og:image:alt` set |
| Testing | Check previews on LinkedIn, X, WhatsApp, and Slack before launch (NFR-SEO-06) |
| Cache | After changes, clear platform preview caches |

---

## 7. Content and On-Page SEO

| Rule | Detail |
|---|---|
| First 100 words | State who, what, where on Home and About. |
| Headings | Descriptive, include role or project names where natural. |
| Case studies | Title includes project name and tech or outcome. Summary is clear in the first paragraph. |
| Alt text | Helpful descriptions, not keyword lists. |
| Freshness | Update the status line and projects. Show `lastmod` honestly. |
| Duplicate content | University or client write-ups are original text. Never copy assignment text. |
| Thin pages | Avoid publishing a project page with little content. |

---

## 8. Off-Page and Identity Signals

| Action | Why |
|---|---|
| Link the site from GitHub profile and repository READMEs | Strong, relevant links |
| Link from LinkedIn (website field and featured section) | Recruiters click through |
| Add the site to the CV header | Direct traffic |
| Use the same name, photo, and role line everywhere | Helps search engines connect the profiles (`sameAs`) |
| Share case studies when published | Initial visibility and links |
| Register the site with search console tools | Monitor indexing and errors |
| Custom domain | A name-based domain helps branded search (BG-3) |

---

## 9. Analytics and Monitoring

| Item | Detail |
|---|---|
| Search console | Verify the domain. Submit the sitemap. Watch coverage, performance, and Core Web Vitals reports. |
| Metrics | Impressions and clicks for the name query. Index coverage. Top landing pages. |
| Frequency | Weekly for the first month, then monthly. |
| Link check | Automated broken-link check (NFR-REL-06). |
| Event tracking | Defined in FR-AN-01. Privacy rules in doc 06. |

---

## 10. SEO Launch Checklist

- [ ] Titles and descriptions unique and within limits on all pages.
- [ ] Canonicals correct on the production host.
- [ ] `sitemap.xml` and `robots.txt` live and valid.
- [ ] 404 returns status 404 with `noindex`.
- [ ] Filtered Projects URLs are `noindex` with canonical `/projects`.
- [ ] Structured data validates.
- [ ] Open Graph images load and previews tested on four platforms.
- [ ] Lighthouse SEO = 100 on every page.
- [ ] Redirects tested (`/cv`, `/home`, trailing slash, www, HTTP).
- [ ] Search console verified and sitemap submitted.
- [ ] LinkedIn and GitHub link to the site.
- [ ] No private data in metadata, structured data, images, or the PDF.

---

## 11. Risks

| Risk | Mitigation |
|---|---|
| New domain ranks slowly | Link from LinkedIn and GitHub. Share case studies. Be patient. |
| Name collisions ("Fahim" is common) | Use full name where appropriate ("Md Fahim"), plus location and role terms. |
| Terminal theme hides text from crawlers | Content is real HTML text, not images or canvas. |
| Duplicate URLs from filters | `noindex` plus canonical. |
| Stale content | Maintenance calendar (doc 13). |

## 12. Acceptance Criteria

| # | Criterion |
|---|---|
| AC-1 | *Given* any indexable page, *then* it has a unique title (≤ 60) and description (≤ 160). |
| AC-2 | *Given* page source with JavaScript disabled, *then* the full page content is present. |
| AC-3 | *Given* `/sitemap.xml`, *then* it lists exactly the indexable pages and no 404 or filtered URLs. |
| AC-4 | *Given* an unknown URL, *then* the server returns 404 and the page has `noindex`. |
| AC-5 | *Given* a project page, *then* `CreativeWork` and `BreadcrumbList` JSON-LD validate and match visible text. |
| AC-6 | *Given* a shared link on LinkedIn, X, WhatsApp, and Slack, *then* title, description, and image render correctly. |
| AC-7 | *Given* Lighthouse mobile, *then* SEO = 100 on every page. |
| AC-8 | *Given* the structured data and metadata, *then* no private data appears. |

## 13. Open Items

1. Confirm the final domain (name-based preferred).
2. Write the About and Projects descriptions.
3. Decide whether to use "Md Fahim" or "Fahim" in the title tags.
4. Confirm `sameAs` profile URLs.

## 14. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
