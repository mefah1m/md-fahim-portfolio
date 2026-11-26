# 24 — Backlog

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 24_Backlog.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 03 PRD (features, user stories), 05 FR, 06 NFR, 10 and 11 specs, 17 to 20, 23 Roadmap |
| Feeds | GitHub Issues or Projects, 25 Future Enhancements |

> **Purpose:** a single, prioritised list of everything to be done, small enough to pick up one item at a time. Each item has an ID, a milestone, a priority, a size, its requirement links, and a short "done when" line. This is the starting backlog. Move items into GitHub Issues and keep that as the live copy. Update this document only when the structure changes.

---

## 1. How to Use the Backlog

| Rule | Detail |
|---|---|
| One item, one pull request (where possible) | Small, reviewable changes |
| Pick from the current milestone only | Roadmap order (doc 23) |
| Item is ready when | Spec exists, dependencies are done, content or fixtures exist (doc 23 Section 4) |
| Item is done when | Definition of Done in doc 21 Section 18 |
| New ideas | Add as a new item with `Could` or `Backlog` priority. Do not add to the current milestone unless something else is removed |
| Re-prioritise | At the weekly review (doc 23 Section 9) |

### 1.1 Priority (MoSCoW from doc 03)

| Label | Meaning |
|---|---|
| **M** | Must for v1.0 |
| **S** | Should, aim for v1.0, can be cut (doc 23 Section 7) |
| **C** | Could, v1.1 or later |
| **W** | Won't in v1, parked in doc 25 |

### 1.2 Size (effort, one part-time developer with Copilot)

| Size | Meaning | Typical |
|---|---|---|
| XS | Under 1 hour | Config tweak, copy edit |
| S | One session (2 to 3 hours) | Small component |
| M | Two to three sessions | Component family, page |
| L | Four or more sessions | Feature such as the form or terminal. **Split before starting** |

### 1.3 Item ID format

`<Epic>-<number>`. Epics: **SET** setup, **DES** design system, **LAY** layout, **CON** content model, **PRJ** projects, **PAG** pages, **FRM** contact form, **TRM** terminal, **THM** theme, **MOT** motion, **SEO** SEO, **ANA** analytics, **PRV** privacy and security, **TST** testing, **DEP** deployment, **CNT** content tasks, **DEC** decisions, **AI** assistant, **FUT** future.

### 1.4 Status values

`Todo`, `Ready`, `In progress`, `In review`, `Done`, `Blocked`, `Parked`.

All items start as `Todo` here.

---

## 2. Epics Overview

| Epic | Description | Milestone |
|---|---|---|
| SET | Repository, tooling, CI, hosting | M1 |
| DES | Tokens, fonts, icons, themes | M2 |
| LAY | Shell and layout components | M2 |
| CON | Content collections and build checks | M3 |
| PRJ | Projects listing and case studies | M3 |
| PAG | Home, About, Resume, 404 | M3, M4 |
| FRM | Contact page, form, function | M5 |
| TRM | Terminal widget | M6 |
| THM | Theme behaviour | M2, M6 |
| MOT | Animations | M7 |
| SEO | Metadata, structured data, sitemap | M8 |
| ANA | Analytics events | M8 |
| PRV | Privacy page and security | M5, M8 |
| TST | Tests and manual checks | M1 to M9 |
| DEP | Domain, headers, release | M8, M10 |
| CNT | Content and asset tasks (Fahim) | Parallel |
| DEC | Decisions to make | M0 |
| AI | AI assistant and extras | M11 |
| FUT | Future items | M12+ |

---

## 3. Decisions to Make First (M0)

| ID | Decision | Options and default | Needed by | Where recorded |
|---|---|---|---|---|
| DEC-01 | Approve the stack | Astro, TypeScript, React islands, Tailwind, Cloudflare Pages (doc 17). Default: approve | M1 | `docs/decisions/` |
| DEC-02 | Tailwind or plain CSS with variables | Default: Tailwind with tokens (ADR-003) | M1 | ADR-003 |
| DEC-03 | React or Preact for islands | Default: React. Swap if the budget is tight (ADR-002) | M2 | ADR-002 |
| DEC-04 | Accent colour | Green (default), amber, or cyan. Check contrast (doc 12 Section 3.3) | M2 | Doc 12 |
| DEC-05 | Font pair | JetBrains Mono and Inter (default) or system sans for body | M2 | Doc 12 |
| DEC-06 | Who deploys production | GitHub Actions (recommended) or host Git integration | M1 | Doc 20 Section 3.3 |
| DEC-07 | Email service | Resend (default) or similar. Needs a verified sender domain | M5 | ADR-008 |
| DEC-08 | Analytics tool and consent approach | Umami Cloud, cookieless (default) | M8 | ADR-009 |
| DEC-09 | Domain name | Name-based, preferably. Check availability | M10 (decide by M5) | Doc 20 Section 6 |
| DEC-10 | Terminal before launch or v1.1 | Default: before launch (Should). May be cut (doc 23 Section 7) | M5 | Doc 23 |

---

## 4. Content and Asset Tasks (Fahim, Parallel Track)

These are as important as code. Several block milestones.

| ID | Task | Pri | Size | Needed by | Source | Done when |
|---|---|---|---|---|---|---|
| CNT-01 | Choose 3 to 5 launch projects (doc 13 Section 6) | M | XS | M3 | Docs 02, 13 | Final list agreed, with slugs |
| CNT-02 | Ask Smok'd Grill for **written permission** and decide whether to name the client | M | XS | M3 | Docs 10_04, 13 | Permission recorded, `permissionConfirmed` ready |
| CNT-03 | Check **course rules** for EduTrack, Packet Tracer, and testing work | M | S | M3 | Docs 02, 10_04 | `courseRulesConfirmed` ready or project dropped |
| CNT-04 | Write the first case study (template in doc 13 Section 7) | M | L | M3 | Doc 13 | All required sections plus decisions, result, lessons. Claims verified |
| CNT-05 | Write case studies 2 and 3 | M | L | M10 | Doc 13 | Same quality checklist (doc 13 Section 7.3) |
| CNT-06 | Take or collect project screenshots (16:9, no private data) with alt text | M | M | M3, M10 | Docs 10_04, 13 | Images and alt text ready, sensitive data blurred or fake |
| CNT-07 | Set **honest** skill levels and one-line notes | M | S | M4 | Doc 02 Section 5, doc 13 Section 8 | Every skill has Learning, Comfortable, or Strong that Fahim can discuss for 5 minutes |
| CNT-08 | Create the tech-focused CV (PDF, 1 to 2 pages, clean metadata) | M | M | M4 | Doc 02 Section 12 | `Fahim_CV.pdf` ready, under 500 KB |
| CNT-09 | Professional profile photo, square crop, EXIF stripped, alt text | M | S | M4 | Docs 02, 10_02 | Photo and alt text ready |
| CNT-10 | Confirm relocation date wording and bootcamp name and wording | M | XS | M4 | Docs 02, 10_05 | Final wording agreed |
| CNT-11 | Provide GitHub username, LinkedIn URL, and the public contact email | M | XS | M4 | Doc 02 Section 12 | Values in site config |
| CNT-12 | Rewrite bios, story, and Work with me copy in Fahim's own voice | M | M | M4 | Docs 02, 13 | Copy follows voice rules, no TBC |
| CNT-13 | Confirm the reply-time promise (suggest "within 2 days") and work rights wording if wanted | M | XS | M5 | Docs 05, 10_06 | Text agreed |
| CNT-14 | Talk to 1 recruiter, 1 developer, 1 business owner (15 minutes each) and update personas | S | M | M4 | Doc 07 Section 10 | Notes captured, docs 07 and 08 updated if needed |

Also create the **claim register** (doc 13 Section 9) while writing: **CNT-15 (M, S)**.

---

## 5. Milestone M1 — Foundation, Tooling, CI

| ID | Item | Pri | Size | Req | Done when |
|---|---|---|---|---|---|
| SET-01 | Create repository, folder structure, `.gitignore`, `.editorconfig`, `.nvmrc`, LICENSE | M | S | Doc 18 | Structure matches doc 18 |
| SET-02 | Initialise Astro with TypeScript strict and pnpm lockfile | M | S | ADR-001 | `dev` and `build` run |
| SET-03 | Configure ESLint (TS, Astro, React, jsx-a11y, import rules), Prettier | M | S | NFR-MAINT-02 | `lint` and `format` pass |
| SET-04 | Configure Tailwind to read tokens, with arbitrary values blocked | M | S | ADR-003 | Lint rejects an arbitrary value |
| SET-05 | Set up Vitest, Testing Library, and one sample test | M | S | Doc 19 | `test` passes |
| SET-06 | Set up Playwright, axe, and one sample E2E on a placeholder page | M | M | Doc 19 | `test:e2e` and `test:a11y` pass |
| SET-07 | Add budget script, content check, and image check stubs | M | M | NFR-PERF-26 | Scripts run and can fail |
| SET-08 | Add Lighthouse CI with assertions from NFR | M | S | Doc 19 Section 8 | PR fails on a low score |
| SET-09 | Write GitHub Actions workflows (`ci`, `lighthouse`, `security`, `links`) | M | M | Doc 20 Section 4 | All run on a PR |
| SET-10 | Branch protection, PR template, issue templates, Dependabot | M | S | Doc 20 Section 4.3 | `main` is protected with required checks |
| SET-11 | Connect hosting, preview deploys, placeholder page live | M | S | Doc 20 Section 3 | Preview URL on a PR |
| SET-12 | Add `.github/copilot-instructions.md` from doc 22 Part B, README, `.env.example` | M | S | Docs 22, 20 | A new developer runs the site in under 10 minutes |

---

## 6. Milestone M2 — Design System and Layout Shell

| ID | Item | Pri | Size | Req | Done when |
|---|---|---|---|---|---|
| DES-01 | Create `tokens.css` with all tokens for dark and light | M | M | Doc 12 | Accent change needs one edit per theme |
| DES-02 | Self-host and subset fonts with fallbacks and `swap` | M | S | NFR-PERF-12 | Fonts within 100 KB, 2 families |
| DES-03 | Icon set: inline SVGs for all needed icons, licence recorded | M | S | Doc 12 Section 9 | Icons render with `currentColor` |
| DES-04 | Automated contrast check over token pairs in both themes | M | S | NFR-A11Y-01, 02 | CI fails on a failing pair |
| DES-05 | Brand mark and favicon | S | S | Doc 12 | Favicon and header mark in place |
| DES-06 | Global CSS: base, reset, prose, focus ring, reduced-motion base | M | S | Docs 12, 14 | Focus ring visible in both themes |
| DES-07 | Component showcase page (excluded from production) | S | S | Doc 11 | Every component viewable in both themes |
| LAY-01 | `BaseLayout`, `PageLayout`, `CaseStudyLayout` | M | M | Doc 18 | Pages share one shell and one `h1` rule |
| LAY-02 | SkipLink | M | XS | 11_01 | AC pass |
| LAY-03 | SiteHeader with active link and scroll background | M | M | 11_01, FR-NAV | AC pass |
| LAY-04 | MobileMenu island with focus trap | M | M | 11_01, FR-NAV-05 | AC pass, E2E-09 |
| LAY-05 | SiteFooter | M | S | 11_01 | AC pass |
| LAY-06 | PageHeader, PathLabel, SectionHeading | M | S | 11_01, 11_02 | AC pass |
| LAY-07 | Breadcrumbs | M | S | 11_01 | AC pass |
| LAY-08 | ProseContent | M | XS | 11_01 | Line length rule passes |
| LAY-09 | Button, ExternalLink, Callout, EmptyState, DataTable | M | M | 11_03 | AC pass |
| LAY-10 | TerminalWindow | M | S | 11_02 | AC pass |
| LAY-11 | CopyEmailButton with clipboard fallback | M | S | 11_03, FR-CONT-09 | Announces `Copied!` |
| THM-01 | Pre-paint theme script (external file) | M | S | ADR-010, FR-THEME-02 | No flash on load |
| THM-02 | ThemeToggle with blocked-storage fallback | S | S | 11_01 | E2E-13 pass |

---

## 7. Milestone M3 — Content Model and Projects

| ID | Item | Pri | Size | Req | Done when |
|---|---|---|---|---|---|
| CON-01 | Zod schemas for all collections | M | M | Doc 17 Section 6 | Invalid content fails the build |
| CON-02 | Content files for `site`, `profile`, `skills`, `experience`, `education`, `journey`, `hobbies` using Fahim's real data | M | M | Docs 02, 13 | No placeholder text |
| CON-03 | Build rule: unique slugs | M | XS | D-01 | Duplicate fails |
| CON-04 | Build rule: alt text required | M | XS | D-02 | Missing fails |
| CON-05 | Build rule: permission and course-rules flags | M | XS | Doc 10_04 | Missing fails |
| CON-06 | Build rule: required sections present | M | S | FR-PROJ-12 | Missing fails |
| CON-07 | Private data scan (phone, address, birth date patterns) | M | S | D-04, SRS-017 | Test content with a fake phone fails |
| CON-08 | `cvOnly` removal and a test that CV-only entries are absent from HTML | M | XS | FR-TIME-05 | Test passes |
| CON-09 | Project `_template.md` with guide comments | M | S | Doc 18 Section 7 | New project in under 15 minutes |
| PRJ-01 | `lib/projects.ts` sorting, filtering, pager with unit tests | M | M | FR-PROJ-01 | Coverage at or above 90% |
| PRJ-02 | `lib/filters.ts` URL and state conversion with tests | M | S | FR-PROJ-07 | Invalid values ignored |
| PRJ-03 | ProjectCard, TypeBadge, StatusBadge, TechTagList | M | M | 11_04 | AC pass |
| PRJ-04 | ProjectGrid and Projects page | M | S | 10_03 | All projects visible with JS off |
| PRJ-05 | Filter family island (FilterBar, FilterGroup, FilterChip, FilterPanel, ResultsSummary, ClearFiltersButton) | M | L (split) | 10_03, FR-PROJ-03 to 06 | E2E-02 pass |
| PRJ-06 | Live region for result count | M | XS | FR-PROJ-05 | Announced politely |
| PRJ-07 | ProjectHeader, ProjectMeta, LinkButtonGroup | M | M | 10_04 | No empty buttons |
| PRJ-08 | CaseStudySection, TechStackList, DecisionList, ResultMetrics, LessonList | M | M | 10_04 | AC pass |
| PRJ-09 | ContentsNav (sticky on desktop, disclosure on mobile) | M | M | 10_04 | Focus moves to target heading |
| PRJ-10 | FigureImage and DiagramFigure (build-time SVG) | M | M | 10_04 | Text alternatives present |
| PRJ-11 | CodeBlock with build-time highlighting and copy button | S | M | FR-PROJ-17 | No highlight library in browser |
| PRJ-12 | ProjectPager | M | XS | FR-PROJ-15 | Hidden at ends |
| PRJ-13 | Project detail route `[slug]` and unknown slug 404 | M | S | FR-PROJ-10, 16 | E2E-03 and E2E-12 pass |
| PRJ-14 | First real case study published as content | M | — | CNT-04 | Passes build rules and quality checklist |
| PAG-12 | Custom 404 page and server 404 status in preview | M | S | 10_08, FR-404 | E2E-12 pass |

---

## 8. Milestone M4 — Home, About, Resume

| ID | Item | Pri | Size | Req | Done when |
|---|---|---|---|---|---|
| PAG-01 | Home hero (static text, CTAs, terminal hint area) | M | M | 10_01, FR-HERO | Fits one screen at 320 px |
| PAG-02 | Skills strip with SkillChip | M | S | 10_01 | Levels shown as text |
| PAG-03 | Home featured projects (reuse ProjectCard) | M | S | FR-PROJ-09 | Up to 3, correct order |
| PAG-04 | About teaser, Work with me block, closing CTA | M | M | 10_01, 11_03 | WorkWithMeBlock shared with Contact |
| PAG-05 | About page: intro, ProfilePhoto with fallback, story | M | M | 10_02 | AC pass |
| PAG-06 | JourneyTimeline (compact) | M | S | 10_02 | Semantic ordered list |
| PAG-07 | SkillGroupCard, SkillLegend, notes by click and focus | M | M | FR-SKILL | Notes keyboard accessible |
| PAG-08 | How I work, HobbyList, LanguageList | M | S | 10_02 | AC pass |
| PAG-09 | Resume page structure, summary, languages | M | S | 10_05 | AC pass |
| PAG-10 | CVDownloadButton with file size and date, event hook | M | S | FR-CV | AC-1 to AC-3 pass |
| PAG-11 | Timeline, TimelineItem, TimelineFilter | M | M | FR-TIME | Filter announces count |
| PAG-13 | Print stylesheet for Resume | S | S | NFR-COMP-06, 10_05 Section 12 | Print checklist passes |
| PAG-14 | Redirects: `/cv`, `/home`, `/index`, trailing slash | M | XS | Doc 09 Section 12 | E2E-16 pass |

---

## 9. Milestone M5 — Contact Form, Function, Email

| ID | Item | Pri | Size | Req | Done when |
|---|---|---|---|---|---|
| FRM-01 | Shared validation schema in `lib/validation.ts` with tests | M | S | SRS-021 | Coverage at or above 90% |
| FRM-02 | FormField, CharacterCounter | M | M | 11_05 | Labels, errors, counter announce correctly |
| FRM-03 | HoneypotField | M | XS | SRS-022 | Not focusable, not announced |
| FRM-04 | SubmitButton and FormStatusPanel | M | S | 11_05 | Roles and focus rules pass |
| FRM-05 | ContactForm island state machine | M | L (split) | FR-CONT, doc 04 Section 4.4.1 | Text kept on failure, double-submit blocked |
| FRM-06 | Contact page layout, direct options, PrivacyNote | M | M | 10_06 | AC pass |
| FRM-07 | `functions/api/contact` with validation, honeypot, fill-time, rate limit, method and origin checks | M | L (split) | ADR-008 | Abuse tests pass |
| FRM-08 | Email API integration with environment variables | M | M | NFR-SEC-04 | Preview email delivered to the test inbox |
| FRM-09 | Failure logging without message text and owner alert | M | S | NFR-OBS-04 | Simulated failure notifies owner |
| FRM-10 | No-JS fallback with standalone result page (`noindex`) | S | M | ADR-008 | Works with JS disabled |
| FRM-11 | Email domain verification (SPF, DKIM, DMARC) | M | S | Doc 20 Section 6 | Test mail not in spam |
| FRM-12 | E2E-04 to E2E-07 with mocked endpoint | M | M | Doc 19 | All pass |
| PRV-01 | Draft Privacy page (doc 10_07) | M | S | NFR-PRIV-03 | Linked in footer and form |

---

## 10. Milestone M6 — Terminal and Theme

| ID | Item | Pri | Size | Req | Done when |
|---|---|---|---|---|---|
| TRM-01 | Parser in `lib/terminal/parser.ts` with tests | S | M | FR-TERM-08, 09 | Coverage at or above 90% |
| TRM-02 | Command registry and handlers in `lib/terminal/commands.ts` with tests | S | M | 11_02 Section 5.1 | Every command tested |
| TRM-03 | Typed output lines and safe rendering (`output.ts`) | S | S | NFR-SEC-05 | E2E-11 pass |
| TRM-04 | `build-terminal-index` script from collections | S | S | SRS-033 | Index matches content, no duplicate source |
| TRM-05 | TerminalOpenButton (icon and text variants, backtick shortcut) | S | S | 11_02 | Backtick ignored while typing in fields |
| TRM-06 | TerminalWidget island: overlay, history, tab completion, focus management | S | L (split) | FR-TERM | AC pass |
| TRM-07 | Live region `role="log"` and output cap | S | S | FR-TERM-07 | Announced politely |
| TRM-08 | Lazy loading of widget and index | S | S | NFR-PERF-22 | Not in initial JS |
| TRM-09 | Home terminal hint and 404 terminal link | S | XS | 10_01, 10_08 | Hidden on touch devices where specified |
| TRM-10 | E2E-10 and E2E-11 | S | M | Doc 19 | Pass |
| THM-03 | OS colour-scheme preference on first visit | S | XS | FR-THEME-01 | Light OS shows light, no flash |
| THM-04 | Light theme review of every component | S | M | Doc 12 Section 18 | axe passes in both themes |

---

## 11. Milestone M7 — Motion and Polish

| ID | Item | Pri | Size | Req | Done when |
|---|---|---|---|---|---|
| MOT-01 | Motion tokens and shared animation classes | S | S | Doc 14 Section 3 | No inline timings |
| MOT-02 | TypedText hero typing with skip (A-01, A-02) | S | M | FR-HERO-02 to 05 | Under 4 seconds, any key skips |
| MOT-03 | Cursor blink with 6 s stop (A-03) | S | XS | FR-MOT-04 | Static block under reduced motion |
| MOT-04 | ScrollReveal script and wrapper (A-04) | S | S | 11_01 | JS off shows all content |
| MOT-05 | Card and button hover (A-05, A-06) | S | S | Doc 14 | Border change only under reduced motion |
| MOT-06 | Header background, menu, terminal transitions (A-07 to A-09) | S | S | Doc 14 | Transform and opacity only |
| MOT-07 | Filter and form status fades, copy confirmation (A-11 to A-13) | S | S | Doc 14 | Instant under reduced motion |
| MOT-08 | Reduced-motion audit and E2E-14 | M | S | FR-MOT-02 | Pass |
| MOT-09 | Visual polish pass (spacing, type, alignment) at all widths | S | M | Doc 15 | Width sweep screenshots reviewed |

---

## 12. Milestone M8 — SEO, Analytics, Privacy, Headers

| ID | Item | Pri | Size | Req | Done when |
|---|---|---|---|---|---|
| SEO-01 | `lib/seo.ts` for titles, descriptions, canonicals with length tests | M | S | FR-SEO | Unique and within limits |
| SEO-02 | Open Graph and Twitter card tags, `lang="en-NZ"` | M | S | Doc 16 Section 6 | Previews render |
| SEO-03 | JSON-LD builders per page type | M | M | Doc 16 Section 5 | Validator passes |
| SEO-04 | `sitemap.xml`, `robots.txt`, `security.txt` | M | S | SEO-T-03, 04, 15 | Lists only indexable pages |
| SEO-05 | `noindex` rules (404, filtered Projects, previews) | M | S | SEO-T-13, 16 | Tests pass |
| SEO-06 | Social image template and per-page images | S | M | Doc 16 Section 6 | 1200 × 630 images under 300 KB |
| SEO-07 | Write remaining About and Projects meta descriptions | M | XS | Doc 16 Section 3 | No TBC |
| SEO-08 | Verify search console and submit sitemap | M | XS | Doc 16 Section 9 | Verified |
| ANA-01 | `lib/analytics.ts` `track()` helper with tests | M | S | FR-AN-02 | Rejects personal fields |
| ANA-02 | Analytics script integration, async, production only | M | S | ADR-009 | Site works when blocked |
| ANA-03 | Wire all events from FR-AN-01 | M | S | FR-AN-01 | Events visible in the tool |
| ANA-04 | Confirm what the tool collects and update Privacy page | M | XS | NFR-PRIV-02 | Page matches network tab |
| PRV-02 | Final Privacy page with all TBC resolved | M | S | 10_07 | AC-1 to AC-8 pass |
| PRV-03 | Headers file: CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors | M | M | NFR-SEC-01 to 03 | Header test passes, islands still work |
| PRV-04 | Cache headers and compression | M | S | NFR-PERF-24, 25 | Fingerprinted assets immutable |
| PRV-05 | Secret scan and dependency audit in CI | M | S | NFR-SEC-07 | Blocks on critical |
| PRV-06 | EXIF and PDF metadata checks | M | S | NFR-PRIV-04, 05 | Script fails on location data |

---

## 13. Milestone M9 — Hardening and Testing

| ID | Item | Pri | Size | Req | Done when |
|---|---|---|---|---|---|
| TST-01 | Complete E2E-01 to E2E-18 | M | L (split) | Doc 19 Section 6 | All pass on desktop and mobile profiles |
| TST-02 | Browser matrix (Chromium, Firefox, WebKit) | M | S | NFR-COMP-01 | Passing |
| TST-03 | Width sweep and no-horizontal-scroll checks | M | S | Doc 15 Section 9 | Passing at all listed widths |
| TST-04 | Automated touch-target size check with allowlist | M | S | NFR-A11Y-05 | Passing |
| TST-05 | Manual keyboard walkthrough | M | S | NFR-A11Y-03 | Checklist complete |
| TST-06 | Screen reader pass (desktop and mobile) | S | M | NFR-A11Y-16 | Doc 19 Section 7 checklist complete |
| TST-07 | Zoom 200%, forced colours smoke test | M | S | NFR-A11Y-10, 11 | No overlap or loss |
| TST-08 | Low-end Android throttled test | S | S | NFR-COMP-08 | Targets met |
| TST-09 | Usability test with 5 people and fix list | S | M | NFR-USE-07 | Fixes triaged and applied |
| TST-10 | Verify the claim register and run the content review checklist | M | S | Doc 13 | Fully verified |
| TST-11 | Test coverage report: logic at or above 80% | M | XS | NFR-MAINT-05 | Report in CI |
| TST-12 | Lighthouse on every page, tune to targets | M | M | NFR-PERF-05 | All targets met |

---

## 14. Milestone M10 — Launch

| ID | Item | Pri | Size | Req | Done when |
|---|---|---|---|---|---|
| DEP-01 | Register the domain with 2FA and auto-renew | M | XS | Doc 20 Section 6 | Domain owned |
| DEP-02 | DNS, HTTPS, canonical host, HSTS | M | S | Doc 20 Section 6 | Padlock and redirects verified |
| DEP-03 | Production environment variables and separate preview recipient | M | XS | Doc 20 Section 5 | Preview and production differ |
| DEP-04 | Production deploy job from `main` with post-deploy smoke test | M | M | Doc 20 Section 4 | Failed smoke test triggers rollback |
| DEP-05 | Rollback drill and written steps | M | S | NFR-REL-04 | Rollback under 5 minutes |
| DEP-06 | Uptime monitor and failure alert | S | XS | NFR-REL-05 | Test alert received |
| DEP-07 | Post-deploy checklist run on production | M | S | Doc 20 Section 11.3 | All boxes ticked |
| DEP-08 | Add site to LinkedIn, GitHub, READMEs, CV; launch post | M | S | Doc 16 Section 8 | Links live |
| DEP-09 | Changelog, `v1.0.0` tag, maintenance calendar | M | XS | Doc 20 Section 11, 15 | Tag and calendar set |

---

## 15. Milestone M11 — AI Assistant and Extras (v1.1)

| ID | Item | Pri | Size | Req | Done when |
|---|---|---|---|---|---|
| AI-01 | AI safety and cost review (design note) | S | S | Doc 03 gate, NFR-SEC-12 | Written and approved |
| AI-02 | `functions/api/ask` proxy with server-side key, timeout, size cap | S | L (split) | SRS-060, 062 | Key not in any bundle |
| AI-03 | Approved-content context builder from collections | S | M | SRS-061 | Answers only from approved content |
| AI-04 | Refusal and "I don't know" behaviour, no system text leak | S | M | SRS-061 | Hostile prompt suite passes |
| AI-05 | Rate limit and daily and monthly spend caps | S | M | NFR-COST-03 | Cap simulation stops requests |
| AI-06 | UI: `ask` terminal command and Contact entry, "AI-generated" label, fallback | S | M | SRS-063 | Works when assistant is down |
| AI-07 | Privacy page update before launch of the feature | S | XS | Doc 10_07 | Explains what is sent and kept |
| AI-08 | Easter eggs (`sudo hire fahim`, Konami code, `sudo fix` on 404), skippable, reduced-motion safe | C | M | F-20, doc 14 A-15 | Short, safe, tested |

---

## 16. Bugs and Technical Debt

Empty at the start. Use the severity scale from doc 19 Section 15.

| ID format | Example |
|---|---|
| `BUG-<n>` | `BUG-1: Focus lost after closing mobile menu on Safari` |
| `DEBT-<n>` | `DEBT-1: Replace temporary fixtures in tests` |

Every bug fix adds a test (doc 21).

---

## 17. Open Items Collected From Docs 01 to 23

Move each into a decision or content item above when resolved.

| Source | Open item | Mapped to |
|---|---|---|
| 01 | Brand name, inspiration sites, accent colour, domain, stack preference | DEC-04, DEC-09, DEC-01 |
| 02 | Work rights wording, public email, GitHub and LinkedIn URLs, honest skill levels, role line, excluded jobs, relocation date, bootcamp wording | CNT-07, 10, 11, 12 |
| 03 | Project list, accent, AI to v1.1, missing features | CNT-01, DEC-04 |
| 04 | Form delivery approach, analytics tool, light theme in v1.0 | DEC-07, DEC-08, THM-02 |
| 06 | Analytics approach, 170 KB JavaScript budget, Privacy wording | DEC-08, SET-07, PRV-02 |
| 07 | Persona priority, freelance focus at launch, real feedback contacts | CNT-14 |
| 08 | Work with me in v1.0, client project labels, terminal hint | PAG-04, CNT-02 |
| 09 | No separate Skills page, filtered URLs noindex, project slugs | SEO-05, CNT-01 |
| 10_xx | Photo and alt text, reply-time promise, filter choices, status values, `filter_change` event, permissions, joke wording | CNT-09, 13, PRJ-05 |
| 12 | Accent, fonts, favicon, light focus contrast | DEC-04, DEC-05, DES-05, DES-04 |
| 13 | Proofreader, bootcamp wording, public experience entries | CNT-10, 12 |
| 14 | 4-second hero limit, theme transition, page transitions | MOT-02, THM-04 |
| 15 | `bp-md` at 768 px, max width, real test devices | TST-03, TST-08 |
| 16 | Domain, About and Projects descriptions, "Md Fahim" in titles, `sameAs` URLs | DEC-09, SEO-07 |
| 17 | Stack approval, email, analytics, no-JS fallback, domain | DEC-01 to 09, FRM-10 |
| 18 | Camel case in `lib`, path aliases | SET-01 |
| 19 | Tool approvals, visual regression, screen readers and devices | TST-02, 06, 08 |
| 20 | Who deploys, vendors, uptime monitor | DEC-06, DEP-06 |
| 21 | Tailwind or plain CSS, React or Preact, pre-commit hooks | DEC-02, 03, SET-03 |
| 22 | Copilot instruction file names, path-specific files | SET-12 |

---

## 18. Release Map (From Doc 03)

| Release | Contents | Backlog items |
|---|---|---|
| **v1.0** | F-01 to F-19 | SET, DES, LAY, CON, PRJ, PAG, FRM, TRM, THM, MOT, SEO, ANA, PRV, TST, DEP, CNT |
| **v1.1** | F-20 easter eggs, F-21 AI assistant | AI-01 to AI-08 |
| **v1.2** | F-22 testimonials, new projects, extras | FUT items (doc 25) |
| **Future** | F-23 blog, F-24 multi-language | Doc 25 |

---

## 19. Acceptance Criteria (Document Level)

- [ ] Every Must feature in doc 03 maps to at least one backlog item.
- [ ] Every milestone in doc 23 has its items listed here.
- [ ] Every item has a priority, size, requirement link, and a "done when" line.
- [ ] No item of size L is started without being split.
- [ ] Every open item from the earlier documents appears in Section 17.
- [ ] Content tasks and decisions are as visible as code tasks.

## 20. Open Items

1. Choose the tool for tracking (GitHub Projects recommended) and create the issues from this list.
2. Confirm the item sizes after Milestone 1 using real pace.
3. Add any feature from doc 03 that you feel is missing.

## 21. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
