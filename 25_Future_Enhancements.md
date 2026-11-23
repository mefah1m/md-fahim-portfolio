# 25 — Future Enhancements

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 25_Future_Enhancements.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 01 Overview (out of scope), 03 PRD (F-20 to F-24, release plan), 09 Sitemap (future pages), 10 and 11 specs (Future Improvements sections), 14 Animation (Section 12), 17 Architecture (Section 14), 23 Roadmap, 24 Backlog |
| Feeds | 24 Backlog (when an idea is promoted) |

> **Purpose:** collect every idea that is **not in v1.0**, explain why each is parked, describe how it would work, what it needs, and what must be true before it is built. This keeps v1.0 small and finished (doc 01 decision) while making sure good ideas are not lost.
>
> **Rule:** nothing here is built until it is **promoted**: it gets an ID in the backlog (doc 24), a spec update, and a place in a milestone (doc 23). Do not build from this document directly.

---

## 1. How Ideas Are Evaluated

### 1.1 Scoring

Each idea gets a rough score. Higher means build sooner.

| Factor | Question | Scale |
|---|---|---|
| **Value** | Does it help the goals: interviews, freelance work, trust, findability (doc 01)? | 1 to 5 |
| **Effort** | How many sessions (doc 24 sizes)? | S, M, L |
| **Risk** | Could it hurt speed, accessibility, security, privacy, or cost? | Low, Medium, High |
| **Dependencies** | What must exist first? | List |

### 1.2 Promotion gate

An idea moves into the backlog only if **all** are true:

- [ ] v1.0 is live and stable (no Blocker or High defects).
- [ ] It helps at least one persona in doc 07 in a way real feedback or analytics support.
- [ ] It fits the performance budgets, or the budget change is agreed in a decision note.
- [ ] Its accessibility and privacy impact are understood and written down.
- [ ] It has a spec (a page, component, or functional requirement update) and acceptance criteria.
- [ ] Fahim can maintain it alongside study.

### 1.3 Guardrails that never change

These apply to every future idea. An idea that breaks one is rejected or redesigned.

| Guardrail | Source |
|---|---|
| Content-first. Terminal flair never hides content | Doc 03 |
| Accessible: WCAG 2.2 AA, reduced motion, keyboard | Doc 06 |
| Fast: budgets and Core Web Vitals | Doc 06 |
| Private data never published | Doc 02 |
| No secrets in the browser | NFR-SEC-04 |
| No third-party script without reason, size, and privacy check | SRS DC-04 |
| Honest claims only | Doc 13 |
| Free or near-free hosting, with spend caps on anything metered | NFR-COST-01 |

---

## 2. Idea Overview

```mermaid
flowchart LR
    V10[v1.0 Launch] --> V11[v1.1<br/>AI assistant, easter eggs, terminal extras]
    V11 --> V12[v1.2<br/>Trust and content growth]
    V12 --> V2[v2 and beyond<br/>Blog, i18n, CMS, advanced]
```

| ID | Idea | Target | Value | Effort | Risk | Source |
|---|---|---|---|---|---|---|
| FUT-01 | "Ask Fahim" AI assistant | v1.1 | High | L | High | F-21, SRS-060 to 063 |
| FUT-02 | Easter eggs (`sudo hire fahim`, Konami, `sudo fix`) | v1.1 | Medium | S–M | Low | F-20 |
| FUT-03 | Terminal extras: `grep`, `ls --tag`, `tree`, `ask` | v1.1 | Medium | M | Low | 10_03, 10_04 |
| FUT-04 | "Did you mean…?" on 404 | v1.1 | Low–Medium | S | Low | 10_08 |
| FUT-05 | Testimonials and recommendations | v1.2 | High | S–M | Low | F-22 |
| FUT-06 | Portfolio-site case study and new project content | v1.2 | High | M | Low | Doc 13 |
| FUT-07 | Role-specific CV variants | v1.2 | Medium | S | Low | 10_05 |
| FUT-08 | Projects: multi-select tags, sort, text search | v1.2 | Medium | M | Low | 10_03 |
| FUT-09 | GitHub stats and last-commit (build time) | v1.2 | Medium | M | Low | 10_03, 10_04 |
| FUT-10 | Related projects block | v1.2 | Low–Medium | S | Low | 10_04 |
| FUT-11 | Image lightbox (accessible) | v1.2 | Low–Medium | M | Medium | 10_04 |
| FUT-12 | Short demo videos with poster images | v1.2 | Medium | M | Medium (performance) | 10_04 |
| FUT-13 | View transitions between pages | v1.2 | Low–Medium | S–M | Low | Docs 14, 17 |
| FUT-14 | Certificates strip (verified links) | v1.2 | Medium | S | Low | 10_02 |
| FUT-15 | "Now" page and mini-section | v1.2 | Low–Medium | S | Low | Doc 09 |
| FUT-16 | `/uses` page | v1.2 | Low–Medium | S | Low | Doc 09 |
| FUT-17 | Blog | Future | Medium–High | L | Medium | F-23 |
| FUT-18 | Multi-language support | Future | Low–Medium | L | Medium | F-24 |
| FUT-19 | Headless CMS or edit UI | Future | Low | L | Medium | Doc 01 |
| FUT-20 | Offline support and installable app | Future | Low | M | Medium | 06, manifest |
| FUT-21 | Optional scanline layer and theme options | Future | Low | S | Low | Docs 12, 14 |
| FUT-22 | Accent colour picker for visitors | Future | Low | S | Low | Doc 12 |
| FUT-23 | Booking link for calls | Future | Medium | S | Low | Doc 07 |
| FUT-24 | Newsletter or RSS | Future | Low | S | Low (privacy) | New idea |
| FUT-25 | Privacy-friendly "404 and broken link" logging | v1.2 | Low–Medium | S | Low | 10_08 |
| FUT-26 | Case study print or PDF view | Future | Low | S | Low | 10_04 |
| FUT-27 | JSON Resume download | Future | Low | S | Low | 10_05 |
| FUT-28 | Own small AI project showcased as a live demo | v1.1+ | High | L | Medium | Doc 02, 13 |

---

## 3. v1.1 Ideas

### FUT-01 — "Ask Fahim" AI Assistant

| Item | Detail |
|---|---|
| **Idea** | Visitors ask questions about Fahim's background, skills, and projects and get quick answers from approved content. |
| **Why parked** | Needs a secure proxy, rate limits, cost control, safety rules, and privacy updates. A solid v1.0 comes first (doc 03 key decision). |
| **Personas helped** | Rina (fast answers), Sam (tests how Fahim builds AI features), Casey (delight). Supports goal BG-4 (full stack and AI integration). |
| **How it works** | A second Pages Function (`/api/ask`) holds the model key. The system context contains the approved profile, skills, project summaries, and rules. The browser sends only the question text. Entry points: terminal command `ask` and a prompt on Contact. A clear "AI-generated" label and a fallback when unavailable. |
| **Requirements** | SRS-060 to SRS-063, NFR-SEC-12, NFR-COST-03, doc 17 Section 14. |
| **Needs first** | v1.0 stable. Safety and cost review. Model provider chosen. Spend cap set. Privacy page update. Prompt-injection test suite. |
| **Content approach** | The corpus is small, so place approved content directly in context. A vector database is **not** needed now. Add retrieval later only if content grows much larger. |
| **Guardrails** | Answers only from approved content. Says "I don't know" when unsure. Refuses unrelated requests. Never reveals system text. Never invents facts, dates, or availability. Per-IP rate limit, message size cap, request timeout, daily and monthly spend cap. No questions stored unless explicitly decided and disclosed. |
| **Risks** | Prompt injection, abuse, cost spikes, wrong answers that harm trust. |
| **Mitigations** | Hostile-prompt tests in CI. Hard spend cap. Short, factual answers with links to the real pages. A visible note that answers can be wrong. |
| **Success measures** | Answer accuracy on a fixed question set (target: no invented facts). Usage per month. Spend within cap. Visitors who then contact or download the CV. |
| **Acceptance criteria** | See doc 23 M11. Key: no key in any bundle, tests pass, site fully works if the assistant is down. |

### FUT-02 — Easter Eggs

| Item | Detail |
|---|---|
| **Idea** | Playful hidden commands and codes: `sudo hire fahim`, Konami code, `sudo fix` on the 404 page, `matrix`, `coffee`, rotating role line on Home. |
| **Why parked** | "Could" priority (F-20). Not needed to prove skill. |
| **Personas helped** | Casey and Sam. Word-of-mouth. |
| **How it works** | Extra entries in the terminal command registry (data-driven, no shell changes). Effects are short, skippable, and follow doc 14 (A-15). |
| **Rules** | No flashing over 3 per second. Reduced motion shows text only. No content only in easter eggs. Never block the page. |
| **Needs first** | Terminal live (M6). |
| **Acceptance criteria** | Each egg listed in doc 14 inventory, has a test, and is disabled by reduced motion. |

### FUT-03 — Terminal Extras

| Item | Detail |
|---|---|
| **Idea** | `grep <word>` to search content, `ls --tag=mysql` to filter projects, `tree` to show a repo-style project tree, `whoami`, `history`, `ask`. |
| **Why parked** | v1.0 commands cover the essentials (doc 11_02 Section 5.1). |
| **How it works** | New registry entries reading the built index. Arguments validated against known lists. No network calls. |
| **Needs first** | Terminal stable. Index extended to include search text (watch its size). |
| **Risks** | Index size and the terminal chunk budget (about 25 KB). Mitigate with a compact index. |

### FUT-04 — "Did You Mean…?" on 404

| Item | Detail |
|---|---|
| **Idea** | On an unknown project URL, suggest the closest project slug. |
| **How it works** | Build-time list of slugs, small similarity function in `lib/`, rendered as plain links. |
| **Rules** | Works with JavaScript off if done at build or edge. Real 404 status stays. Path text escaped. |

### FUT-28 — Own AI Project as a Live Demo

| Item | Detail |
|---|---|
| **Idea** | Build a small LLM app (doc 02 pipeline) and feature it as a case study with a live demo. |
| **Why it matters** | It is the strongest proof for the "full stack with AI" positioning, and it is separate from the site itself. |
| **Needs first** | Project built, honest write-up, permission and cost limits, demo hosted outside the site (demos are links, never embedded: doc 10_04). |

---

## 4. v1.2 Ideas: Trust and Content Growth

### FUT-05 — Testimonials and Recommendations

| Item | Detail |
|---|---|
| **Idea** | Short quotes from lecturers, team leads, or clients. |
| **Where** | A strip under Featured projects on Home and a section on case studies. Possibly a `/testimonials` section later (doc 09). |
| **Rules** | Written permission for each quote and each name. Real people only. No invented or edited meaning. Show role and relationship. Never from anonymous sources. |
| **Data** | New collection: quote, name, role, relationship, project (optional), permission confirmed, date. Same build-time checks (permission flag). |
| **A11y and SEO** | Semantic `blockquote` with attribution. Review structured data (do not add fake review markup). |
| **Needs first** | At least two real recommendations. |

### FUT-06 — New Case Studies

| Item | Detail |
|---|---|
| **Idea** | Add the portfolio-site case study (written after launch), the AI project, network design, testing suite, and expense tracker once finished and permitted. |
| **Rules** | Same template, same quality checklist (doc 13 Section 7.3), same permission flags. Quality over quantity. |
| **Effect** | Strengthens G2 (3+ case studies, target 5). May require pagination or load-more after about 30 projects (doc 10_03 Section 16). |

### FUT-07 — Role-Specific CV Variants

| Item | Detail |
|---|---|
| **Idea** | Separate PDFs for internships, graduate roles, and freelance work. |
| **How** | Multiple CV entries in site config. Resume page offers a small selector or separate buttons. Fixed names (`Fahim_CV.pdf` stays the main one). |
| **Rules** | All variants match site facts (claim register). Clean metadata. Analytics `cv_download` includes a variant name, never personal data. |

### FUT-08 — Projects Page Upgrades

| Item | Detail |
|---|---|
| **Idea** | Multi-select tags with AND or OR toggle, a sort control (newest, featured, A to Z), and text search. |
| **Why parked** | With 3 to 6 projects, extra filters empty the list too fast (doc 10_03 decision). Revisit at about 10 or more projects. |
| **Rules** | URL stays the source of truth. Live region announces counts. Works with JavaScript off (all projects visible). Terminal `grep` shares the search logic. |
| **Analytics** | Possible `filter_change` event (doc 10_03 open item). No personal data. |

### FUT-09 — GitHub Stats and Last Commit

| Item | Detail |
|---|---|
| **Idea** | Show stars, last commit date, and primary language for projects with public source. |
| **How** | Fetched **at build time** (never in the browser). If the fetch fails, omit the data and keep building. |
| **Rules** | No tokens in client code. Data shown only when it helps trust. Do not show weak numbers (for example 0 stars). |

### FUT-10 — Related Projects

| Item | Detail |
|---|---|
| **Idea** | A "More like this" block on case studies, chosen by shared tags. |
| **Rules** | Build-time logic in `lib/projects.ts`. Hidden if fewer than 2 matches. |

### FUT-11 — Accessible Image Lightbox

| Item | Detail |
|---|---|
| **Idea** | Click a screenshot to enlarge it. |
| **Why parked** | Needs careful focus trapping, Escape handling, captions, and touch support. Risks a11y and JavaScript budget. |
| **Rules** | Native dialog or a small accessible pattern. Keyboard and screen reader tested. Images remain viewable without it. |

### FUT-12 — Demo Videos With Poster Images

| Item | Detail |
|---|---|
| **Idea** | A short screen recording per project. |
| **Risks** | Weight, autoplay, captions, motion sensitivity. |
| **Rules** | No autoplay. Poster image first. Captions or a transcript. Hosted efficiently (not blocking LCP). Load video only on user action. Budget check. Prefer a link to a hosted video if heavy. |

### FUT-13 — View Transitions

| Item | Detail |
|---|---|
| **Idea** | Smooth cross-page transitions. |
| **Rules** | Under 200 ms. Disabled under reduced motion. Focus and skip-link behaviour unchanged (FR-G-04). Progressive enhancement only. Measure INP and CLS. |

### FUT-14 — Certificates Strip

| Item | Detail |
|---|---|
| **Idea** | Verified badges and certificates (bootcamp, courses). |
| **Rules** | Only certificates with a verifiable link. Text alternative for every badge. Not decorative clutter. |

### FUT-15 and FUT-16 — "Now" Page and `/uses` Page

| Item | Detail |
|---|---|
| **Now** | A short, dated "what I'm learning and building this month". Updated monthly with the maintenance calendar. |
| **Uses** | Tools, editor setup, hardware (Fahim builds PCs). Developer-friendly and personal. Must avoid private details such as serial numbers or home setup photos with identifiable information. |
| **Rules** | Add to the sitemap and footer. Keep each page short. |

### FUT-25 — Privacy-Friendly Broken-Link Logging

| Item | Detail |
|---|---|
| **Idea** | Log 404 paths without personal data to find broken inbound links (doc 10_08). |
| **Rules** | Path only. No IP, no query strings containing personal data. Disclose on Privacy page. |

---

## 5. Future Ideas (Beyond v1.2)

### FUT-17 — Blog

| Item | Detail |
|---|---|
| **Idea** | Writing about projects, learning, and lessons. Helps search visibility and shows communication skill. |
| **Why parked** | Out of scope for v1 (doc 01). A blog needs a steady writing habit. A stale blog hurts more than no blog. |
| **Readiness** | Architecture already allows it (NFR-SCALE-03): new content collection, `/blog` and `/blog/[slug]` routes (doc 09 Section 13), RSS feed. |
| **Needs** | At least 3 drafted posts before building. A writing schedule Fahim can keep. |
| **Spec impact** | New page specs (list and post), reading time, tags, `BlogPosting` structured data, sitemap, navigation change (header may need a link), Privacy check. |
| **Risks** | Maintenance burden, thin posts. Mitigation: publish fewer, better posts. |

### FUT-18 — Multi-Language Support

| Item | Detail |
|---|---|
| **Idea** | Bengali (and possibly others) alongside English. |
| **Why parked** | Doubles content work. Target employers are NZ-based (English). |
| **Readiness** | Keep copy in content data (not hard-coded), keep dates and strings in helpers, and use `lang` correctly, so a locale layer can be added later. |
| **Needs** | Proven audience need. Translation quality review. URL scheme (for example `/bn/...`) with `hreflang` tags. Font support for Bengali script (budget impact). |

### FUT-19 — Headless CMS or Edit UI

| Item | Detail |
|---|---|
| **Idea** | A friendly editor for adding projects without touching files. |
| **Why parked** | Content in Git is simple, versioned, validated, and free (ADR-004). Fahim is the only editor. |
| **Readiness** | Collections can map to a Git-based CMS later without changing page code. |
| **Needs** | A reason, such as non-technical collaborators. |

### FUT-20 — Offline Support and Installable App

| Item | Detail |
|---|---|
| **Idea** | A service worker for offline reading and an install prompt. |
| **Risks** | Cache bugs, stale content, extra complexity. Low value for a portfolio. |
| **Rules if built** | Cache only static assets. Never cache the contact endpoint. Version carefully. Friendly offline page (doc 05 edge cases). |

### FUT-21 and FUT-22 — Visual Options

| Item | Detail |
|---|---|
| **Scanlines** | Optional CSS-only layer, off by default, opacity under 5%, never over text (doc 12 Section 14). Hidden from assistive tech. |
| **Accent picker** | Visitor chooses green, amber, or cyan. Only accents that pass contrast in both themes. Stored like the theme. A fun, low-risk extra. |
| **Rules** | No contrast loss. No extra heavy assets. |

### FUT-23 — Booking Link

| Item | Detail |
|---|---|
| **Idea** | A link to book a short call. |
| **Why** | Helps Jordan and recruiters. |
| **Rules** | A link out, not an embed (no third-party scripts). Add to Contact and Work with me. Mention in Privacy. |

### FUT-24 — Newsletter or RSS

| Item | Detail |
|---|---|
| **Idea** | Let visitors follow new projects or posts. |
| **Rules** | RSS first (no personal data). A newsletter needs consent, a provider, unsubscribe, and a Privacy update. Do this only with a blog. |

### FUT-26 and FUT-27 — Print Case Study and JSON Resume

| Item | Detail |
|---|---|
| **Print case study** | Print stylesheet like Resume: light, no navigation, links shown. |
| **JSON Resume** | A downloadable JSON version of the resume for developers. Generated at build time from the same data. Excludes `cvOnly` items. |

---

## 6. Technical and Platform Improvements

| ID | Improvement | Why | Notes |
|---|---|---|---|
| TECH-01 | Real-user monitoring dashboard for Core Web Vitals | See field data, not only lab tests (NFR-OBS-03) | Use the analytics tool or host report |
| TECH-02 | Visual regression tests at key widths | Catch layout drift | Optional in doc 19 |
| TECH-03 | Automated link-check issue creation and weekly report | Reduce manual checking | Doc 20 maintenance |
| TECH-04 | Preact swap if budget gets tight | Smaller runtime | ADR-002. Measure first |
| TECH-05 | Astro and tool major upgrades | Stay supported and secure | Use update PRs, read release notes, run all gates |
| TECH-06 | Edge-level rate limiting upgrade or challenge (Turnstile-style) | If spam appears | Doc 05 and ADR-008 |
| TECH-07 | Self-hosted analytics | More control over data | Only if needed. Adds maintenance |
| TECH-08 | Security headers preload and stricter CSP (hashes) | Hardening | Verify with tests |
| TECH-09 | Content schema versioning | Easier future changes | When the schema changes often |
| TECH-10 | Automated Copilot-instruction drift check | Keep doc 22 aligned with docs | Optional script that compares key rules |

---

## 7. Ideas Considered and Rejected (for Now)

| Idea | Reason rejected | Revisit if |
|---|---|---|
| Heavy hero effects (3D scenes, particles, canvas, video backgrounds) | Breaks budgets, hurts accessibility and battery, hides content (docs 06, 14) | Never for the main site. A separate experiment site is fine |
| Skill percentage bars | Look fake and invite doubt (doc 02) | Never |
| Visitor accounts, comments, or a guestbook | Out of scope, moderation and privacy burden | A clear need appears |
| Live chat widget | Third-party script, privacy, response expectations | Freelance volume justifies it |
| Cookie banner with advertising analytics | Not needed with cookieless analytics (NFR-PRIV-02) | A non-cookieless tool is chosen |
| Auto-playing music or sound | Accessibility and professionalism | Never |
| Photo carousel on Home | Poor engagement, a11y and performance cost | Never |
| Publishing every old job on the site | Off-message for tech roles (doc 02 excluded list) | Fahim overrules deliberately |
| Embedding live demos in iframes | Security, performance, maintenance (doc 10_04) | A safe sandbox pattern is proven |
| Copying tutorial projects as portfolio items | Credibility risk (Sam persona) | Only if clearly labelled and extended with original work |

---

## 8. Dependencies Between Future Ideas

```mermaid
flowchart TD
    V10[v1.0 live and stable] --> AI[FUT-01 AI assistant]
    V10 --> EGG[FUT-02 Easter eggs]
    V10 --> TX[FUT-03 Terminal extras]
    AI --> AIP[FUT-28 Own AI project demo]
    V10 --> TEST[FUT-05 Testimonials]
    V10 --> CS[FUT-06 New case studies]
    CS --> FIL[FUT-08 Projects upgrades]
    CS --> REL[FUT-10 Related projects]
    CS --> GH[FUT-09 GitHub stats]
    CS --> LB[FUT-11 Lightbox]
    CS --> VID[FUT-12 Demo videos]
    V10 --> BLOG[FUT-17 Blog]
    BLOG --> RSS[FUT-24 RSS or newsletter]
    BLOG --> I18N[FUT-18 Multi-language]
    BLOG --> CMS[FUT-19 CMS]
```

---

## 9. Review Cadence

| When | Action |
|---|---|
| After launch (M10) | Review analytics and any feedback. Pick one idea for v1.1 |
| After each release | Re-score ideas. Remove stale ones. Add new ones |
| Every 6 months | Read this list. Ask: did anything change in goals, skills, or job search that makes an idea more valuable? |
| When an idea is promoted | Add to doc 24 with an ID, update the affected specs, and add a milestone to doc 23 |
| When an idea is rejected | Move it to Section 7 with the reason |

---

## 10. Acceptance Criteria (Document Level)

- [ ] Every "Future Improvements" item in docs 10_01 to 10_08 and doc 14 Section 12 appears here or in the backlog.
- [ ] Every v1.1 and v1.2 feature in doc 03 appears here.
- [ ] Each idea has a reason for being parked, rules, and what it needs first.
- [ ] No idea breaks the guardrails in Section 1.3.
- [ ] The promotion gate in Section 1.2 is followed before any idea is built.

## 11. Open Items

1. Choose the first v1.1 idea after launch (recommended: AI assistant, preceded by the safety and cost review).
2. Decide whether the portfolio-site case study is the first v1.2 content item.
3. Confirm whether a blog fits Fahim's study schedule before putting it on any milestone.

## 12. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
