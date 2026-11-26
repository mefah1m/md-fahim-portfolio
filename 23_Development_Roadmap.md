# 23 — Development Roadmap

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 23_Development_Roadmap.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 01 Overview (delivery phases), 03 PRD (MoSCoW, release plan), 06 NFR, 17 Architecture, 19 Testing, 20 Deployment, 21 Standards, 22 Copilot |
| Feeds | 24 Backlog, 25 Future Enhancements |

> **Purpose:** break the build into milestones that each end with something working and testable. Each milestone lists its goal, features, difficulty, priority, dependencies, and acceptance criteria.
>
> **Effort estimates** are rough ranges for one part-time developer working with Copilot. They are planning guesses, not promises. Re-estimate after Milestone 1 using the real pace. Time is shown in *focused work sessions* (about 2 to 3 hours each), not calendar dates, because study load changes week to week.

---

## 1. Planning Principles

| # | Principle | Why |
|---|---|---|
| 1 | **Ship a small, finished v1.0.** | A finished focused site beats a half-built big one (doc 01). |
| 2 | **Vertical slices.** Each milestone leaves the site working end to end. | Always deployable. Motivation stays high. |
| 3 | **Quality gates first.** CI, budgets, and accessibility checks are set up in Milestone 1, not at the end. | Cheaper to keep quality than to recover it (doc 19). |
| 4 | **Content in parallel.** Writing case studies and the CV runs alongside code. | Thin content is the biggest risk after over-design (doc 01 Section 13). |
| 5 | **Must before Should before Could.** | MoSCoW from doc 03. |
| 6 | **Specs before code.** Open the spec before every task. | Docs 10 and 11 are the contract. |
| 7 | **Strict scope.** New ideas go to the backlog (doc 24), not into the current milestone. | Prevents scope creep. |
| 8 | **Measure early.** Run Lighthouse and the budget script on the first page. | Budgets are hard to recover late. |

---

## 2. Phase and Milestone Overview

Phases follow doc 01 Section 15.

```mermaid
flowchart LR
    P0[Phase 0<br/>Documentation] --> P1[Phase 1<br/>Foundation]
    P1 --> P2[Phase 2<br/>Core pages]
    P2 --> P3[Phase 3<br/>Interactivity and polish]
    P3 --> P4[Phase 4<br/>SEO, testing, launch]
    P4 --> P5[Phase 5<br/>Iterate and grow]
```

| Milestone | Name | Phase | Release | Difficulty | Priority | Effort (sessions) |
|---|---|---|---|---|---|---|
| M0 | Documentation and decisions | 0 | — | Low | Must | Done or nearly done |
| M1 | Foundation, tooling, and CI | 1 | v1.0 | Medium | Must | 4–6 |
| M2 | Design system and layout shell | 1 | v1.0 | Medium | Must | 5–8 |
| M3 | Content model and project pages | 2 | v1.0 | Medium–High | Must | 6–9 |
| M4 | Home, About, and Resume | 2 | v1.0 | Medium | Must | 6–9 |
| M5 | Contact form, function, and email | 2 | v1.0 | High | Must | 5–8 |
| M6 | Terminal widget and theme | 3 | v1.0 | High | Should | 6–9 |
| M7 | Motion and polish | 3 | v1.0 | Medium | Should | 3–5 |
| M8 | SEO, analytics, and privacy | 4 | v1.0 | Medium | Must | 3–5 |
| M9 | Hardening and testing | 4 | v1.0 | Medium | Must | 5–8 |
| M10 | Launch | 4 | **v1.0** | Medium | Must | 2–4 |
| M11 | AI assistant and easter eggs | 5 | v1.1 | High | Should | 6–10 |
| M12 | Growth: testimonials and more projects | 5 | v1.2 | Low–Medium | Could | Ongoing |

Rough total for v1.0 (M1 to M10): **about 45 to 70 sessions**. At 3 to 4 sessions per week this is roughly **3 to 5 months**. Content writing (Track C below) adds time that runs in parallel.

---

## 3. Parallel Tracks

| Track | Owner | Work | Timing |
|---|---|---|---|
| **A: Engineering** | Fahim + Copilot | Milestones M1 to M10 | Main path |
| **B: Design assets** | Fahim | Brand mark, favicon, social image template, photo | Needed by M2 (mark), M4 (photo), M8 (social image) |
| **C: Content** | Fahim | Bios, 3 case studies, skill levels, CV, claim register (doc 13) | Start now. Needed by M3, M4, M10 |
| **D: Permissions and rules** | Fahim | Client permission (Smok'd Grill), course-rules checks for university work | Start now. Needed by M3 |
| **E: Accounts and vendors** | Fahim | Domain, hosting, email service, analytics, GitHub settings | Needed by M1 (GitHub, host), M5 (email), M8 (analytics), M10 (domain) |
| **F: Validation** | Fahim | Talk to a recruiter, a developer, a business owner (doc 07 Section 10); usability test (doc 19 Section 13) | Early talks before M4. Usability test in M9 |

```mermaid
gantt
    title Relative order of work (sessions, illustrative)
    dateFormat  X
    axisFormat  %s
    section Engineering
    M1 Foundation           :a1, 0, 5
    M2 Design system        :a2, after a1, 6
    M3 Content and projects :a3, after a2, 7
    M4 Home About Resume    :a4, after a3, 7
    M5 Contact              :a5, after a4, 6
    M6 Terminal and theme   :a6, after a5, 7
    M7 Motion and polish    :a7, after a6, 4
    M8 SEO and analytics    :a8, after a7, 4
    M9 Hardening            :a9, after a8, 6
    M10 Launch              :a10, after a9, 3
    section Content
    C1 Bios and skills      :c1, 0, 8
    C2 Three case studies   :c2, 3, 20
    C3 Tech CV and photo    :c3, 10, 10
    section Permissions
    D1 Client permission and course rules :d1, 0, 6
```

---

## 4. Definition of Ready and Done

### Definition of Ready (start a task when)

- [ ] It has a backlog item with a requirement ID (doc 24).
- [ ] The page or component spec exists and its open items are settled.
- [ ] Needed content or assets exist (or a clearly marked fixture is used).
- [ ] Dependencies are finished.

### Definition of Done (finish a task when)

Use doc 21 Section 18. In short: spec acceptance criteria met, types, lint, tests, and budgets pass, accessibility checked, both themes and widths checked, states handled, docs updated, merged through a pull request.

---

## 5. Milestones in Detail

### M0 — Documentation and Decisions

| Item | Detail |
|---|---|
| **Goal** | A complete, approved documentation package and settled key decisions. |
| **Features** | Docs 01 to 25. Decision notes for the open items (stack, accent colour, domain approach). |
| **Difficulty** | Low |
| **Priority** | Must |
| **Dependencies** | None |
| **Acceptance criteria** | - [ ] Docs 01 to 25 reviewed and approved by Fahim. - [ ] All stack ADRs (doc 17) approved or replaced. - [ ] Accent colour chosen and contrast-checked (doc 12). - [ ] Launch project list chosen (3 to 5) and permissions requested. - [ ] Open items across docs collected into the backlog (doc 24). |

---

### M1 — Foundation, Tooling, and CI

| Item | Detail |
|---|---|
| **Goal** | An empty but deployable site with every quality gate running from day one. |
| **Features** | Repository and folder structure (doc 18). Astro + TypeScript strict. Tailwind configured to read tokens. ESLint (a11y rules), Prettier, `.editorconfig`. Vitest, Playwright, axe, Lighthouse CI set up with one trivial test each. Budget, content, and image check scripts (stubs that run). `README`, `.env.example`, PR template, Dependabot. GitHub Actions workflows (`ci.yml`, `lighthouse.yml`, `security.yml`, `links.yml`). Branch protection. Hosting project connected. First preview deploy of a placeholder page. `.github/copilot-instructions.md` (doc 22 Part B). |
| **Difficulty** | Medium (many tools, little code) |
| **Priority** | Must |
| **Dependencies** | M0. GitHub and host accounts with 2FA. |
| **Acceptance criteria** | - [ ] `pnpm install`, `dev`, `build`, `lint`, `typecheck`, `test`, `ci` all run. - [ ] A pull request triggers every gate and shows a preview URL. - [ ] A deliberate budget breach fails the build (then removed). - [ ] Branch protection requires the checks on `main`. - [ ] README lets a new developer run the site in under 10 minutes. - [ ] Placeholder page returns Lighthouse 100 in all categories. - [ ] Rollback drill attempted once on the placeholder deployment. |
| **Risks** | Tool-setup rabbit holes. Mitigation: use the tools' standard Astro integrations and stop at "runs and fails correctly". |

---

### M2 — Design System and Layout Shell

| Item | Detail |
|---|---|
| **Goal** | The look and feel exist as tokens and shell components, in both themes, before any page content. |
| **Features** | `tokens.css` with all colour, spacing, radius, shadow, type, and motion tokens for dark and light (doc 12). Self-hosted fonts within budget. Theme pre-paint script. `BaseLayout`, `PageLayout`. SkipLink, SiteHeader, MobileMenu, ThemeToggle, SiteFooter, PageHeader, SectionHeading, PathLabel, Breadcrumbs, ProseContent, Button, ExternalLink, CopyEmailButton, Callout, EmptyState, TerminalWindow. A hidden `/design-check` style page (excluded from the build output or sitemap) that shows every component in both themes for review. Contrast checks automated over tokens. |
| **Difficulty** | Medium |
| **Priority** | Must |
| **Dependencies** | M1. Brand mark (Track B). Accent colour decision. |
| **Acceptance criteria** | - [ ] Changing the accent colour needs one edit per theme (NFR-MAINT-09). - [ ] All text and UI colour pairs pass contrast in both themes (automated). - [ ] Header, menu, and footer match doc 11_01 acceptance criteria. - [ ] Keyboard: skip link, menu trap, Escape, focus return all pass component tests. - [ ] No horizontal scroll from 320 px to 2560 px. - [ ] Fonts within 100 KB and 2 families. - [ ] axe: zero critical or serious violations on the component showcase in both themes. |
| **Risks** | Over-polishing. Mitigation: timebox. Visual refinement continues in M7. |

---

### M3 — Content Model and Project Pages

| Item | Detail |
|---|---|
| **Goal** | Content lives in typed, validated files, and the full projects experience works. This is the proof of work, so it comes before the Home page. |
| **Features** | Content collections and Zod schemas for all entities (doc 17 Section 6). Build-time rules: unique slugs, alt text, permission flags, required sections, `https` links, `cvOnly`, private data scan, image metadata check. Project template `_template.md`. Projects listing page (`/projects`) with ProjectCard, ProjectGrid, badges, tag list, the filter family, URL-driven filtering, empty state. Project detail pages (`/projects/[slug]`) with all case study components, pager, breadcrumbs, structured data hooks. First **real** case study (at least one) and two fixtures. Custom 404 page (doc 10_08) with a real 404 status in preview. Filtering unit tests. |
| **Difficulty** | Medium–High |
| **Priority** | Must |
| **Dependencies** | M2. Track C (at least one finished case study). Track D (permissions for the first projects). |
| **Acceptance criteria** | - [ ] Doc 10_03 AC-1 to AC-15 pass. - [ ] Doc 10_04 AC-1 to AC-16 pass. - [ ] Adding a project needs one content file plus images and no code change (NFR-MAINT-01), timed under 15 minutes. - [ ] The build fails for each invalid case listed in doc 17 Section 6. - [ ] Projects page works with JavaScript off (all projects visible). - [ ] E2E-02, E2E-03, E2E-12 pass. - [ ] Logic coverage for filters and projects at or above 90%. |
| **Risks** | Case study content not ready. Mitigation: start Track C now. Use fixtures for layout, but never ship fixtures. |

---

### M4 — Home, About, and Resume

| Item | Detail |
|---|---|
| **Goal** | The pages recruiters see first, with real, honest content. |
| **Features** | **Home** (doc 10_01): hero (text only, no image), skills strip, featured projects, about teaser, Work with me, closing CTA. **About** (doc 10_02): intro with photo, story, journey summary, skills by group with legend and notes, how I work, hobbies, languages. **Resume** (doc 10_05): summary, CV download button with size and date, timeline with filter, compact skills, languages, print stylesheet. **CV file** in `public/`. Components: ProfilePhoto, HobbyList, LanguageList, JourneyTimeline, SkillChip, SkillGroupCard, SkillLegend, Timeline family, CVDownloadButton, WorkWithMeBlock, CTABanner. Redirects `/cv`, `/home`, `/index`. Static hero first (TypedText comes in M7). |
| **Difficulty** | Medium |
| **Priority** | Must |
| **Dependencies** | M3. Track B (photo). Track C (bios, honest skill levels, tech CV). |
| **Acceptance criteria** | - [ ] Doc 10_01, 10_02, 10_05 acceptance criteria pass (except typing and terminal parts, which move to M6 and M7). - [ ] Home at 320 px shows name, role, location, status, and both CTAs without scrolling. - [ ] `Fahim_CV.pdf` downloads and is the tech-focused CV with clean metadata. - [ ] `cvOnly` entries never appear in the HTML. - [ ] Skill levels are set by Fahim, with no placeholder text anywhere. - [ ] No private data from doc 02 appears in the page or the source. - [ ] E2E-01, E2E-08, E2E-15, E2E-17 pass. |
| **Risks** | Overclaiming skills. Mitigation: claim register (doc 13 Section 9). |

---

### M5 — Contact Form, Function, and Email

| Item | Detail |
|---|---|
| **Goal** | Visitors can message Fahim reliably, and failures never lose text or go unnoticed. |
| **Features** | Contact page (doc 10_06). ContactForm island with FormField, HoneypotField, CharacterCounter, SubmitButton, FormStatusPanel, PrivacyNote. Shared validation schema. `functions/api/contact` with validation, honeypot, fill-time check, rate limit, email API call, structured responses, failure logging and owner alert. No-JavaScript fallback with a standalone result page. Email domain verification (SPF, DKIM, DMARC). Preview sends to a test recipient. Privacy page (doc 10_07) with **draft** text. Direct options (email copy button, LinkedIn, GitHub). |
| **Difficulty** | High (state, accessibility, serverless, email delivery) |
| **Priority** | Must |
| **Dependencies** | M2, M4 (Work with me block). Email service account and verified sender. Public email decision. |
| **Acceptance criteria** | - [ ] Doc 10_06 acceptance criteria and doc 11_05 criteria pass. - [ ] E2E-04, 05, 06, 07 pass with a mocked endpoint. - [ ] A real preview message arrives in the test inbox, not in spam. - [ ] Rate limit and oversized payload tests pass (doc 19 Section 9). - [ ] Failed send keeps the typed text and shows the email fallback. - [ ] Plain email address never appears in the HTML source (SRS-027). - [ ] No message text or full email in logs. - [ ] Form works with JavaScript off. |
| **Risks** | Email deliverability and CSP issues. Mitigation: verify the domain early, test in preview, record the CSP solution. |

---

### M6 — Terminal Widget and Theme

| Item | Detail |
|---|---|
| **Goal** | The signature interaction, built safely and lazily, plus a complete light and dark theme experience. |
| **Features** | Command registry and parser in `lib/terminal/` with unit tests. `build-terminal-index` script producing JSON from the same collections. TerminalOpenButton (icon and text variants), TerminalWidget (lazy island, history, tab completion, focus management, `role="log"`). Commands: `help`, `about`, `skills`, `projects`, `open`, `resume`, `contact`, `cv`, `home`, `theme`, `clear`, `exit`. Theme toggle wired to terminal `theme`. OS preference on first visit. Light theme review pass for every component. Terminal hint on Home (desktop). 404 terminal link. |
| **Difficulty** | High |
| **Priority** | Should (doc 03 F-16 and F-17) |
| **Dependencies** | M3 (projects data), M4, M2 (theme). |
| **Acceptance criteria** | - [ ] Doc 11_02 acceptance criteria pass. - [ ] E2E-10, E2E-11, E2E-13 pass. - [ ] Terminal code is **not** in the first page load (budget script confirms). - [ ] Terminal chunk under about 25 KB compressed. - [ ] Pressing the backtick key inside the contact form types normally. - [ ] Escape closes the terminal and focus returns to the opener. - [ ] Parser unit coverage at or above 90%. - [ ] Every page passes axe in **both** themes. - [ ] Nothing essential is reachable only through the terminal (SRS-034). |
| **Risks** | Scope creep into easter eggs. Mitigation: those are v1.1. |

---

### M7 — Motion and Polish

| Item | Detail |
|---|---|
| **Goal** | The site feels premium without costing speed or accessibility. |
| **Features** | Animation inventory A-01 to A-13 (doc 14): hero typing with skip (TypedText), cursor behaviour, scroll reveal, card and button hover, header background fade, menu and terminal transitions, filter and form status fades, copy confirmation. Reduced-motion handling for every animation. Visual refinement pass (spacing, type, alignment). Social image template. Favicon and manifest. Optional: A-10 theme transition and A-14 page transition decisions. |
| **Difficulty** | Medium |
| **Priority** | Should (F-18) and Must (F-19 reduced motion) |
| **Dependencies** | M4, M6. Brand mark and favicon art (Track B). |
| **Acceptance criteria** | - [ ] Doc 14 acceptance criteria AC-1 to AC-7 pass. - [ ] E2E-14 passes: reduced motion shows no typing, blinking, or movement. - [ ] Hero typing finishes in under 4 seconds, is skippable by any key, and never delays LCP. - [ ] Lighthouse shows no CLS from animations. - [ ] Every shipped animation appears in the inventory. - [ ] JavaScript budget still met. |
| **Risks** | Effects that hurt performance. Mitigation: motion tokens, `transform` and `opacity` only, test on a throttled profile. |

---

### M8 — SEO, Analytics, and Privacy

| Item | Detail |
|---|---|
| **Goal** | The site is findable, shareable, measurable, and honest about data. |
| **Features** | SEO helper: titles, descriptions, canonicals, Open Graph and Twitter cards, `lang="en-NZ"`. JSON-LD builders (Person, WebSite, AboutPage, ProfilePage, CollectionPage, CreativeWork, BreadcrumbList, ContactPage) validated in CI. `sitemap.xml`, `robots.txt`, `security.txt`. Social images per page with default fallback. Analytics integration (one async script), `track()` helper, all FR-AN-01 events, none with personal data. **Final Privacy page** matching the network tab. Headers file (CSP, HSTS and others) and redirects file. `noindex` on 404, filtered Projects, and previews. |
| **Difficulty** | Medium |
| **Priority** | Must |
| **Dependencies** | M3 to M5. Domain decision. Analytics tool chosen. |
| **Acceptance criteria** | - [ ] Doc 16 acceptance criteria AC-1 to AC-8 pass. - [ ] Lighthouse SEO is 100 on every page. - [ ] Structured data validates and matches visible text. - [ ] Social previews render on LinkedIn, X, WhatsApp, and Slack (tested after deploy). - [ ] All events fire with no personal data. Site works with analytics blocked. - [ ] Privacy page has no remaining **TBC** (doc 10_07 AC-5). - [ ] Header test passes. CSP does not break any island. |
| **Risks** | CSP versus hydration. Mitigation: test in preview early (also started in M5). |

---

### M9 — Hardening and Testing

| Item | Detail |
|---|---|
| **Goal** | Prove the site meets every Must requirement, across browsers, devices, and assistive technology. |
| **Features** | Complete E2E-01 to E2E-18. Coverage gaps closed (logic at or above 80%). Browser matrix (Chromium, Firefox, WebKit). Width sweep and touch-target checks. Manual keyboard and screen reader pass (one desktop, one mobile). Zoom 200% and forced-colours smoke tests. Throttled low-end Android test. Security tests (headers, abuse, XSS). Lighthouse on every page. Content review with doc 13 checklist. Usability test with 5 people. Fix list triaged by severity (doc 19 Section 15). Claim register verified. |
| **Difficulty** | Medium |
| **Priority** | Must |
| **Dependencies** | M1 to M8 feature complete. |
| **Acceptance criteria** | - [ ] Every Must NFR is covered by an automated or scheduled manual check (doc 19 Section 18). - [ ] Every page-spec acceptance criterion maps to a test or checklist item. - [ ] No open Blocker or High defects. - [ ] Lighthouse: Performance 90+, Accessibility 100, Best Practices 95+, SEO 100, on mobile, for every page. - [ ] Usability test: time to CV and Contact is 10 seconds or less for most participants, and fixes are applied. - [ ] Claim register fully verified. No private data anywhere. |
| **Risks** | Late discovery of big issues. Mitigation: gates have run since M1. |

---

### M10 — Launch (v1.0)

| Item | Detail |
|---|---|
| **Goal** | The site is live on the production domain, monitored, and shared. |
| **Features** | Domain and DNS, HTTPS, HSTS, canonical host. Production variables set. Production deploy via the pipeline. Post-deploy checklist (doc 20 Section 11.3). Uptime monitor and failure alerts. Search console verified and sitemap submitted. Links added to LinkedIn, GitHub profile, repository READMEs, and the CV. Launch announcement. `CHANGELOG.md` and a `v1.0.0` tag. Maintenance calendar set (doc 20 Section 15). |
| **Difficulty** | Medium |
| **Priority** | Must |
| **Dependencies** | M9. Go-live readiness gate (doc 20 Section 16). |
| **Acceptance criteria** | - [ ] Doc 01 Section 16 Definition of Done is fully checked. - [ ] Production contact form delivers to the real inbox. - [ ] Rollback drill done and documented. - [ ] All doc 01 success metrics are met on production (Lighthouse, Web Vitals targets). - [ ] First week monitoring shows no Blocker issues. |

---

### M11 — AI Assistant and Easter Eggs (v1.1)

| Item | Detail |
|---|---|
| **Goal** | Add the "Ask Fahim" assistant safely, plus playful extras for the curious. |
| **Features** | `functions/api/ask` proxy with server-side key, context built from approved content only, refusal of unrelated requests, per-IP rate limit, input size cap, daily and monthly spend caps, timeout, "AI-generated" label, fallback when unavailable (SRS-060 to 063). Entry from terminal (`ask`) and Contact. Prompt-injection and cost-abuse test suite. Privacy page update **before** launch of the feature. Easter eggs (`sudo hire fahim`, Konami code, `sudo fix` on 404, rotating role line) within the motion rules. "Did you mean…?" on 404. Optional text search (`grep`). |
| **Difficulty** | High |
| **Priority** | Should (F-21), Could (F-20) |
| **Dependencies** | M10 live and stable. AI safety and cost review (doc 03 release gate). |
| **Acceptance criteria** | - [ ] SRS-060 to 063 and NFR-SEC-12 and NFR-COST-03 verified. - [ ] No API key in any client bundle (scan). - [ ] Hostile prompt tests pass: refusals, no system text leak, no invented facts. - [ ] Spend cap simulation stops requests. - [ ] Site works fully if the assistant is down. - [ ] Privacy page explains what is sent and retention. - [ ] Budgets still pass. |

---

### M12 — Growth: Testimonials and More Projects (v1.2)

| Item | Detail |
|---|---|
| **Goal** | Keep the site fresh and stronger over time. |
| **Features** | New case studies as projects finish (portfolio-site case study first). Testimonials from lecturers or clients with permission. Role-specific CV variants. Multi-select filters, sort control, GitHub activity at build time. View transitions. Certificates (verified links only). Items from doc 25 as chosen. |
| **Difficulty** | Low–Medium |
| **Priority** | Could |
| **Dependencies** | M10. New content. |
| **Acceptance criteria** | - [ ] Each addition follows its spec and the same gates. - [ ] Content calendar (doc 13 Section 14) is followed. - [ ] No regression in budgets or accessibility. |

---

## 6. Dependency Map

```mermaid
flowchart TD
    M0[M0 Docs and decisions] --> M1[M1 Foundation and CI]
    M1 --> M2[M2 Design system and shell]
    M2 --> M3[M3 Content model and projects]
    M3 --> M4[M4 Home, About, Resume]
    M2 --> M5[M5 Contact]
    M4 --> M5
    M3 --> M6[M6 Terminal and theme]
    M4 --> M6
    M4 --> M7[M7 Motion and polish]
    M6 --> M7
    M3 --> M8[M8 SEO, analytics, privacy]
    M5 --> M8
    M7 --> M8
    M8 --> M9[M9 Hardening and testing]
    M9 --> M10[M10 Launch v1.0]
    M10 --> M11[M11 AI assistant v1.1]
    M10 --> M12[M12 Growth v1.2]
    TC[Track C: content] -.-> M3
    TC -.-> M4
    TD[Track D: permissions] -.-> M3
    TE[Track E: vendor accounts] -.-> M1
    TE -.-> M5
    TE -.-> M10
```

**Critical path:** M0 → M1 → M2 → M3 → M4 → M5 → M8 → M9 → M10. M6 and M7 can overlap with M5 and M8 if time allows, but a launch without M6 or M7 is acceptable (they are Should). Content readiness (Track C) is the most likely cause of delay.

---

## 7. Scope Control: What Can Be Cut

If time runs short, cut in this order. The first items are the first to go.

| Order | Cut | Effect | Allowed because |
|---|---|---|---|
| 1 | Hero typing animation (A-01) | Hero shows text instantly | Text-first design. Content already visible |
| 2 | Scroll reveals, card lifts, page transitions | Less polish | Motion is optional (doc 14) |
| 3 | Theme transition animation (A-10), light theme polish | Dark only | Light is Should (F-17) |
| 4 | Terminal widget (M6, except theme toggle) | No terminal | Should, not Must. 404 and hints adapt |
| 5 | Timeline filter | Plain timeline | Hidden on mobile already |
| 6 | Fewer case studies (minimum 3) | Do not go below 3 | PRD launch rule |
| 7 | Social images per page (use default) | Single share image | Default fallback exists |

**Never cut:** accessibility, performance budgets, the CV download, the contact form with fallback, the Privacy page, real content, private data protection, or the CI gates.

---

## 8. Risk Register for the Plan

| Risk | Likelihood | Impact | Mitigation | Early warning |
|---|---|---|---|---|
| Over-designing, never shipping | High | High | Strict v1.0 scope, cut list, timeboxes | Two sessions on one component with no PR |
| Case studies not written | Medium | High | Track C from now. Write one before M3 ends | No finished case study at the start of M3 |
| Permissions delayed (client or course rules) | Medium | Medium | Ask now. Have a fallback project (personal) | No reply after 2 weeks |
| Study load (exams, assignments) pauses work | High | Medium | Sessions-based plan, small milestones, no calendar dates | Fewer than 2 sessions per week |
| Tool setup eats time (M1) | Medium | Medium | Standard integrations, stop at "runs and fails correctly" | M1 over 8 sessions |
| JavaScript budget exceeded | Medium | High | Measure from M1. Island discipline. Preact swap option | Budget script near 70% on Projects page |
| CSP breaks islands | Medium | Medium | Test headers in preview from M5 | Features work locally but not in preview |
| Email deliverability problems | Medium | High | Verify domain early, test inbox placement, email fallback | Test mail in spam |
| Inconsistent Copilot output | Medium | Medium | Docs 21 and 22, small prompts, review checklist | Repeated review comments |
| Burnout | Medium | High | Ship a vertical slice at every milestone, celebrate each deploy | Skipping sessions for two weeks |

---

## 9. Progress Tracking

| Item | Method |
|---|---|
| Backlog | GitHub Projects or Issues with the items from doc 24 |
| Milestones | One GitHub milestone per M1 to M12 |
| Labels | `must`, `should`, `could`, `bug`, `docs`, `a11y`, `perf`, `content`, `blocked` |
| Weekly review (15 minutes) | What shipped, what blocked, adjust the next three tasks, update estimates |
| Velocity | Count sessions per milestone and compare to the estimates after M1 and M3 |
| Visible progress | Keep the `main` branch deployed. Short changelog entries per milestone |
| Retrospective | After M5, M9, and M10: three lines each on what worked, what did not, and what to change |

---

## 10. Milestone Summary Table (for the Backlog)

| ID | Goal in one line | Gate to leave the milestone |
|---|---|---|
| M1 | Deployable empty site with all quality gates | CI green, preview deploy, rollback tried |
| M2 | Tokens and shell components in both themes | Contrast and a11y pass on showcase |
| M3 | Typed content and complete projects experience | Docs 10_03 and 10_04 criteria pass |
| M4 | Home, About, Resume with real content | Docs 10_01, 10_02, 10_05 criteria pass |
| M5 | Reliable contact with fallback | Real preview email delivered, abuse tests pass |
| M6 | Lazy, safe terminal and complete themes | Terminal not in initial JS, both themes pass axe |
| M7 | Motion and polish within rules | Reduced-motion test passes, no CLS |
| M8 | SEO, analytics, privacy complete | SEO 100, previews tested, Privacy final |
| M9 | All Must requirements verified | No Blocker or High defects, usability fixes applied |
| M10 | Live on the production domain | Go-live gate complete |
| M11 | Safe AI assistant and easter eggs | AI safety and cost review passes |
| M12 | Ongoing growth | Gates stay green |

---

## 11. Acceptance Criteria (Document Level)

- [ ] Every milestone has a goal, features, difficulty, priority, dependencies, and acceptance criteria.
- [ ] Every Must feature in doc 03 appears in a milestone.
- [ ] Every Should and Could feature is placed or explicitly deferred.
- [ ] The critical path and the cut list are explicit.
- [ ] Parallel content and permission tracks have owners and needed-by milestones.
- [ ] No milestone depends on a later milestone.

## 12. Open Items

1. Confirm the realistic number of sessions per week to refine the timeline.
2. Confirm whether the terminal (M6) is expected before launch or can move to v1.1.
3. Choose the three to five launch projects and start Tracks C and D now.
4. Decide a target launch window once M1 pace is known.

## 13. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
