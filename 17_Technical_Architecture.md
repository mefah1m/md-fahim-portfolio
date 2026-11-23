# 17 — Technical Architecture

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 17_Technical_Architecture.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 03 PRD, 04 SRS, 05 FR, 06 NFR, 09 Sitemap, 10 Page specs, 11 Components, 12 to 16 |
| Feeds | 18 Structure, 19 Testing, 20 Deployment, 21 Standards, 22 Copilot |

> **Purpose:** choose the technology and explain why, in a way that satisfies the requirements and the constraints (solo developer, free tier, tiny JavaScript budget, Copilot-friendly). No code here. Code comes after these documents are approved.
>
> **Verify at setup:** versions, free-tier limits, and pricing of hosting, email, and analytics services change often. Each choice below lists what to re-check. Treat the choices as recommendations for Fahim to approve.

---

## 1. Architecture Drivers

| Driver | Requirement | Source |
|---|---|---|
| Speed | LCP ≤ 2.5 s on slow 4G. JavaScript ≤ 170 KB compressed per page. | NFR-PERF |
| Pre-rendered HTML | Crawlers and no-JS users get full content. | NFR-SEO-02, NFR-COMP-05 |
| No custom always-on server | Static delivery plus small serverless functions. | C-03 |
| Content in version control | New project by editing one file, no code change. | C-05, NFR-MAINT-01 |
| Build-time validation | Missing required content fails the build. | D-03 |
| Accessibility and security | Strict headers, safe output, WCAG 2.2 AA. | NFR-A11Y, NFR-SEC |
| Free or near-free | Hosting and tools stay on free tiers. | C-02, NFR-COST-01 |
| Copilot-friendly | Popular, well-documented tools. | Doc 01 goal |
| Room to grow | Blog, i18n, AI assistant without a rewrite. | NFR-SCALE-03 |

---

## 2. Recommended Stack (Summary)

| Layer | Choice | Why in one line |
|---|---|---|
| Framework | **Astro** (static output) | Ships zero JavaScript by default, pre-renders pages, supports islands, and has typed content collections. |
| Language | **TypeScript** (strict) | Catches errors early (NFR-MAINT-03). Copilot works well with it. |
| Interactive islands | **React** (only where state is needed) | Familiar, matches Fahim's skill list, easy for Copilot. Used for filters, contact form, and terminal. |
| Simple behaviour | Small vanilla TypeScript scripts | Menu, theme toggle, reveal, copy button. No framework cost. |
| Styling | **Tailwind CSS** mapped to design tokens | Fast, tree-shaken, small output, strong Copilot support. Arbitrary values are blocked by lint. |
| Content | Astro **Content Collections** (Markdown plus YAML or JSON) with **Zod** schemas | Typed data with build-time validation. |
| Images | Astro image pipeline (AVIF, WebP, responsive sets) | Meets NFR-PERF-20 at build time. |
| Fonts | Self-hosted via Fontsource | No third-party requests. Subset to Latin. |
| Code highlighting | Shiki at build time | No client JavaScript. |
| Diagrams | Pre-rendered SVG | No client library. |
| Hosting | **Cloudflare Pages** | Free, global CDN, preview deploys, headers and redirects files, Functions for the form. |
| Serverless | Cloudflare Pages Functions | One contact endpoint (and later one AI endpoint). |
| Email delivery | **Resend** (or similar) called from the function | Reliable delivery, simple API. |
| Analytics | **Umami Cloud** (cookieless, custom events) | Privacy-friendly, small script. |
| Package manager | pnpm with lockfile | Fast, strict, reproducible. |
| CI/CD | GitHub Actions | Free for public repos. Runs tests, budgets, and deploys. |
| Testing | Vitest, Testing Library, Playwright, axe-core, Lighthouse CI | Covers unit, component, end-to-end, accessibility, performance. |
| Quality tools | ESLint (with a11y plugins), Prettier, TypeScript | NFR-MAINT-02. |

---

## 3. Decision Records (Short)

Each decision is also kept as a short note in `docs/decisions/` (NFR-MAINT-10).

### ADR-001 Framework: Astro

| Item | Detail |
|---|---|
| Options | Astro, Next.js, plain HTML/CSS/JS, SvelteKit |
| Chosen | **Astro** |
| Why | Content site with light interactivity. Static HTML first. Islands hydrate only what needs it, which protects the 170 KB budget. Content Collections give typed, validated content. |
| Trade-offs | Less common than Next.js in job ads, so fewer people know it. Mitigation: React islands still show React skills, and the README explains the choice. |
| Reconsider if | The site needs user accounts or heavy server logic. |
| Alternative | Next.js static export. Works, but ships more JavaScript by default. |

### ADR-002 Interactive UI: React islands plus vanilla scripts

| Item | Detail |
|---|---|
| Rule | Use an Astro component for anything static. Use a small vanilla script for simple toggles. Use a React island only for stateful UI: project filters, contact form, terminal widget. |
| Why | Keeps JavaScript small. Shows React where it matters. |
| Budget note | React plus DOM adds roughly 45–60 KB compressed. If the budget is tight, swap to Preact with the compat layer (same code). Measure first. |
| Hydration | Filters: `client:load` on the Projects page. Contact form: `client:visible` or `client:idle`. Terminal: loaded on demand (see ADR-007). |

### ADR-003 Styling: Tailwind with tokens

| Item | Detail |
|---|---|
| Options | Tailwind, plain CSS with custom properties, CSS Modules |
| Chosen | **Tailwind**, with theme values defined from the design tokens in doc 12 |
| Why | Fast to write, tiny output after tree-shaking, Copilot generates it well. |
| Guardrails | No arbitrary values (`[13px]`, `[#abc]`). Theme colours are semantic CSS variables so dark and light switch by changing variables. Long repeated class sets become components, not copied strings. |
| Trade-offs | Verbose markup. Mitigated by components. |
| Alternative | Plain CSS with custom properties is equally valid if Fahim prefers it. Decide before starting. |

### ADR-004 Content: Markdown and typed data files

| Item | Detail |
|---|---|
| Chosen | Content Collections: `projects` (Markdown with structured front matter), `skills`, `experience`, `education`, `profile`, `site` (YAML or JSON). |
| Why | Version-controlled, reviewable, typed, validated at build (D-03), no database (C-04). |
| Validation | Zod schemas reject missing fields, bad enums (skill level, project type), missing alt text, `published` rules, missing permission flags (doc 10_04). |
| Case study body | Markdown with fixed H2 headings. A build check ensures required sections exist (Overview, Problem, Stack, Links) and optional ones are hidden if absent. |
| CMS | None in v1.0 (out of scope). The collections can later feed a headless CMS or blog. |

### ADR-005 Rendering: static site generation, multi-page

| Item | Detail |
|---|---|
| Chosen | Pre-rendered pages. Normal page loads between pages (no client router) in v1.0. |
| Why | Best speed, SEO, and reliability. Simple. Meets FR-G-04 "where the architecture allows": each page loads fresh at top with a skip link and one `h1`. |
| Later | View Transitions can be added in v1.2 if wanted (doc 14). |

### ADR-006 Hosting: Cloudflare Pages

| Item | Detail |
|---|---|
| Options | Cloudflare Pages, Netlify, Vercel, GitHub Pages |
| Chosen | **Cloudflare Pages** with Pages Functions |
| Why | Free CDN, generous limits, preview deploys per pull request, custom headers and redirects, easy custom domain and HTTPS, serverless functions on the same platform. |
| Watch | Vercel's free plan restricts commercial use, which could conflict with freelance leads. GitHub Pages has no server-side form route and limited header control. |
| Verify | Current free-tier limits, function limits, and how Pages relates to Workers static assets, at setup time. |
| Exit plan | The output is plain static files, so moving to another host is a config change. |

### ADR-007 Terminal widget: lazy-loaded island

| Item | Detail |
|---|---|
| Chosen | Terminal code and its content index load only on first open (NFR-PERF-22). |
| Content source | A JSON index generated at build from the same collections as the pages. The terminal never has its own copy of content (SRS-033). |
| Why | Keeps the initial JavaScript tiny. |
| Safety | Output is built from typed line objects (text, link). No HTML strings. Commands are a registry (doc 11_02). |

### ADR-008 Contact: serverless function and email service

| Item | Detail |
|---|---|
| Options | Hosted form service, own function plus email API, mailto |
| Chosen | A Pages Function at `/api/contact` that validates, checks spam signals, and sends via an email API. |
| Why | Full control of validation, rate limiting, and error states. Message is forwarded, not stored (NFR-PRIV-01). |
| Spam controls | Honeypot, minimum fill-time check, rate limit per IP (platform rate limiting or a small key-value counter), optional Turnstile-style challenge if spam appears. |
| Secrets | API key and recipient address only in host environment variables (NFR-SEC-04). |
| Failure | Function returns a clear status. Client shows the error state and email fallback (NFR-REL-02). Failures notify the owner (NFR-OBS-04). |
| No-JavaScript | The endpoint also accepts a normal form post and returns a small standalone success or error page (noindex). |
| Alternative | A hosted form service (for example Formspree-style or Web3Forms-style) is simpler but offers less control. Keep as a fallback option. |
| Verify | Email API free quota, domain verification steps, and sender address rules. |

### ADR-009 Analytics: cookieless events

| Item | Detail |
|---|---|
| Chosen | Umami Cloud (or self-hosted later). One async script, around 2 KB. |
| Why | No cookies, anonymous, supports custom events (needed for FR-AN-01). Meets NFR-PERF-15 and NFR-PRIV-02. |
| Alternatives | Plausible (paid), Cloudflare Web Analytics (free, but no custom events). |
| Rules | No personal data in events. Script loads async and failure never breaks the page. |
| Verify | Free event limits, data region, retention, and exact data collected. Update the Privacy page. |

### ADR-010 State management

| Item | Detail |
|---|---|
| Rule | There is almost no global state. Prefer: URL (filters), local component state (forms, menu, terminal), browser storage (theme only). |
| Not used | No global store library in v1.0. |
| Theme | `data-theme` attribute on the root element, set by a tiny blocking script before first paint (no flash). |
| Filters | URL query parameters are the source of truth. Use history push so Back returns to the earlier filter state. |

### ADR-011 Security headers and CSP

| Item | Detail |
|---|---|
| Chosen | Headers defined in the host's headers file (doc 20). A strict Content Security Policy: scripts from the site itself and the analytics host only. |
| Known issue | Island hydration may add small inline scripts. Prefer CSP hashes or Astro's CSP support if available. Avoid blanket "unsafe-inline" for scripts. Verify at setup and record the outcome. |
| Theme script | Delivered as a tiny external file in the head, not inline, so CSP stays strict. |
| JSON-LD | Data blocks are not executed, so they do not need script permission. |

---

## 4. System Architecture

```mermaid
flowchart LR
    V[Visitor browser] -->|HTTPS| CDN[Cloudflare CDN<br/>static HTML, CSS, JS, images]
    CDN --> V
    V -->|POST /api/contact| FN[Pages Function<br/>validate, spam checks, rate limit]
    FN -->|API call| EM[Email service]
    EM --> INBOX[Owner inbox]
    V -->|async events| AN[Analytics service]
    V -.->|v1.1 POST /api/ask| AI[Pages Function<br/>AI proxy]
    AI -.-> LLM[Model API]
    DEV[Fahim + Copilot] -->|git push| GH[GitHub repo]
    GH -->|Actions: test, budget, build| CI[CI pipeline]
    CI -->|deploy| CDN
```

### Build pipeline

```mermaid
flowchart TD
    A[Content files + code] --> B[Schema validation<br/>Zod, required sections, alt text, flags]
    B --> C[Astro build<br/>static HTML, islands, images, fonts]
    C --> D[Generate: sitemap, robots, JSON-LD, social data, terminal index JSON]
    D --> E[Budget check<br/>JS, CSS, fonts, images]
    E --> F[Tests: unit, component, e2e, a11y]
    F --> G[Lighthouse CI + link check]
    G --> H{All pass?}
    H -- Yes --> I[Deploy]
    H -- No --> J[Fail build. Live site unchanged]
```

---

## 5. Contact Flow

```mermaid
sequenceDiagram
    participant U as Visitor
    participant F as ContactForm (island)
    participant API as /api/contact
    participant E as Email service
    participant O as Owner inbox
    U->>F: Fill and submit
    F->>F: Validate (shared schema)
    alt invalid
        F-->>U: Field errors, focus first invalid
    else valid
        F->>API: POST name, email, subject, message, website
        API->>API: Validate again, honeypot, fill time, rate limit
        alt honeypot filled or too fast
            API-->>F: 200 (silent drop)
        else rate limited
            API-->>F: 429
            F-->>U: Rate-limit message, text kept
        else ok
            API->>E: Send message
            alt delivered
                E->>O: Email
                API-->>F: 200
                F-->>U: Success panel
            else failure
                API->>API: Log failure (no message text)
                API-->>F: 5xx
                F-->>U: Error panel + copy email, text kept
            end
        end
    end
```

---

## 6. Data Model (Updated from SRS Section 5)

```mermaid
erDiagram
    SITE ||--|| PROFILE : describes
    SITE ||--o{ SOCIAL_LINK : has
    PROFILE ||--o{ SKILL_GROUP : lists
    SKILL_GROUP ||--o{ SKILL : contains
    PROFILE ||--o{ EXPERIENCE : lists
    PROFILE ||--o{ EDUCATION : lists
    PROFILE ||--o{ PROJECT : showcases
    PROJECT }o--o{ TECH_TAG : uses
    PROJECT ||--o{ PROJECT_LINK : has
    PROJECT ||--o{ DECISION : records
    PROJECT ||--o{ IMAGE : includes
    PROJECT ||--o{ SNIPPET : includes
```

| Entity | Key fields (all validated at build) |
|---|---|
| Site | siteName, tagline, baseUrl, defaultTheme, accentToken, replyTimeText, workWithMe (3 columns), socialLinks, emailParts (obfuscated), cvFile (path, updated date) |
| Profile | displayName, roleLine, location, statusText, shortBio, mediumBio, photo (src, alt), languages |
| Skill | name, group, level (`learning` \| `comfortable` \| `strong`), note (optional) |
| Experience | role, organisation, start, end, highlights, `cvOnly` |
| Education | institution, programme, start, end, notes |
| Project | slug (unique), title, summary (≤ 120), type (`personal` \| `university` \| `client`), status (`live` \| `in-progress` \| `completed` \| `archived`), featured, **published**, date, **duration**, **team**, **role**, thumbnail (src, alt), techTags, links (demo, source), decisions, results, lessons, images (src, alt, caption), snippets (≤ 3, ≤ 30 lines), **permissionConfirmed** (client), **courseRulesConfirmed** (university) |
| TechTag | name, category |

Bold fields are additions requested by doc 10_03 and 10_04 and are now included in the SRS data model.

### Build-time rules

| Rule | Behaviour |
|---|---|
| Unique slugs | Duplicate slug fails the build (D-01). |
| Alt text | Missing alt fails the build (D-02). |
| Client project | Needs `permissionConfirmed: true`. |
| University project | Needs `courseRulesConfirmed: true`. |
| Required sections | Overview, Problem, Stack, Links must exist (FR-PROJ-12). |
| Links | URLs must be https. Empty links are omitted from the UI. |
| `cvOnly` items | Removed from the site build entirely (FR-TIME-05). |
| Private data | A scan blocks phone-like strings, address patterns, and flagged words in content files (D-04). |
| Image metadata | EXIF and location data stripped at build or checked by a script (NFR-PRIV-05). |

---

## 7. Module Boundaries

| Module | Responsibility | May depend on |
|---|---|---|
| `content` | Schemas and collections | Nothing app-specific |
| `lib` (pure logic) | Filtering, sorting, validation, terminal parser, date formatting, URL helpers | `content` types |
| `components` | Presentational Astro components and islands | `lib`, tokens |
| `layouts` | Page shell, head, SEO meta | `components` |
| `pages` | Routes. Read content, pass props | `layouts`, `components`, `content` |
| `functions` | Serverless endpoints | `lib` (shared validation) only |
| `scripts` | Small client scripts (menu, theme, reveal, copy) | None or `lib` |
| `styles` | Tokens and global CSS | None |

Rules:
- Pure logic lives in `lib` so it can be unit tested without a browser (NFR-MAINT-05).
- Components never fetch data. Pages pass it in.
- The same validation schema is used by the form and the function.
- Functions never import UI code.

---

## 8. Frontend Architecture Details

| Topic | Decision |
|---|---|
| Rendering of lists | Projects page renders all projects as HTML. The filter island hides or shows items and updates the URL. With JavaScript off, all projects remain visible. |
| Terminal data | Built JSON index: profile, skills, projects (slug, title, summary, type), routes, CV path. |
| Routing for terminal | `open <name>` navigates by setting `location` to the project URL. |
| Theme | Blocking tiny script sets `data-theme`. CSS variables handle the rest. |
| Reveal animations | One tiny script and CSS classes (doc 14). |
| Events | One `track(eventName, props)` helper. It never accepts personal fields. It no-ops if analytics fail or are blocked. |
| Accessibility helpers | Shared focus-trap, live-region announcer, and focus-return utilities. |
| Icons | Inline SVG, only icons used. |
| Error boundaries | Islands catch their own errors and show a small fallback, never breaking the page. |

---

## 9. Error Handling and Observability

| Area | Approach |
|---|---|
| Client errors | Catch at island boundaries. Show friendly message. Report anonymous error type to analytics or a lightweight error logger (NFR-OBS-02). No personal data. |
| Function errors | Return structured status codes. Log delivery failures (no message text). Notify owner by email or platform alert (NFR-OBS-04). |
| Third-party failure | Analytics, fonts, and form failures never block rendering (NFR-REL-03). |
| Uptime | A free uptime monitor pings the home page and alerts on failure (NFR-REL-05). |
| Web Vitals | Real-user Core Web Vitals via the analytics tool or the host (NFR-OBS-03). |
| Broken links | Link check in CI and weekly scheduled run (NFR-REL-06). |

---

## 10. Security Architecture

| Control | Implementation |
|---|---|
| HTTPS and HSTS | Host setting plus header. |
| CSP and headers | Headers file. Tested in CI with a header check. |
| Input handling | Shared schema validation. Output as text only. No `innerHTML` with user data. |
| Secrets | Host environment variables. Secret scan in CI. |
| Dependencies | Lockfile, pinned versions, automated update PRs, vulnerability audit in CI. Critical findings block release (NFR-SEC-07, 08). |
| Abuse | Honeypot, fill-time check, rate limit, request size limit. |
| Links | Safe external link attributes (NFR-SEC-09). |
| Repo | Branch protection, required checks, 2FA on GitHub and host (NFR-SEC-11). |
| Privacy | No storage of messages. Analytics anonymous. Private data scan. |
| Contact security | Recipient address and API key never in client code. CORS locked to the site origin. |

---

## 11. Performance Architecture

| Technique | Purpose |
|---|---|
| Zero-JS pages by default | Privacy, 404, most of About and Resume ship no framework. |
| Islands only where needed | Filters, form, terminal. |
| Lazy terminal | Not in initial JavaScript. |
| Build-time everything | Images, highlighting, diagrams, JSON-LD. |
| Font strategy | Two families max, subset, `swap`, preload the `h1` font only. |
| Long-term caching | Fingerprinted assets. HTML revalidates (NFR-PERF-24). |
| Compression | Brotli or gzip from the CDN. |
| Budget gate | Build fails when a budget is exceeded (NFR-PERF-26). |

---

## 12. Environments

| Environment | Purpose | URL | Notes |
|---|---|---|---|
| Local | Development | localhost | `.env.local` for secrets (never committed) |
| Preview | Every pull request | Auto-generated host URL | Same functions with test email recipient |
| Production | Live site | Custom domain | Protected `main` branch |

Environment variables (names only, values never in the repo):

| Variable | Purpose | Where |
|---|---|---|
| `EMAIL_API_KEY` | Email service key | Host secrets |
| `CONTACT_TO` | Recipient address | Host secrets |
| `CONTACT_FROM` | Verified sender | Host secrets |
| `ANALYTICS_SITE_ID` | Analytics site identifier (public) | Build variable |
| `PUBLIC_SITE_URL` | Canonical base URL | Build variable |
| `AI_API_KEY`, `AI_DAILY_CAP` (v1.1) | AI proxy | Host secrets |

---

## 13. Requirements Traceability

| Requirement | Architecture response |
|---|---|
| NFR-PERF-10 to 16 | Astro islands, lazy terminal, budget gate, one analytics script |
| NFR-SEO-02 | Static HTML for all pages |
| NFR-SEC-01 to 12 | Host HTTPS, headers file, secrets in host, shared validation, scans |
| NFR-PRIV-01 to 06 | No message storage, cookieless analytics, private data scan, EXIF check |
| NFR-REL-01 to 06 | Static CDN, form fallback, independent third parties, rollback via host, uptime and link checks |
| NFR-MAINT-01 to 10 | Content collections, lint, strict types, tokens in one file, decision notes |
| SRS-033 | Terminal index built from the same collections |
| SRS-060 to 063 (v1.1) | AI proxy design in Section 14 and doc 25 |
| FR-CONT-01 to 12 | Shared schema, function, status states |
| FR-PROJ-07 | URL query as filter state |

---

## 14. v1.1 Preview: AI Assistant ("Ask Fahim")

| Topic | Design |
|---|---|
| Endpoint | A second Pages Function (`/api/ask`). The browser never sees the model key (SRS-060). |
| Knowledge | The corpus is small, so the approved content (profile, projects, skills) is placed directly in the system context. No vector database is needed. A vector database can be added later if content grows. |
| Guardrails | Answer only from approved content. Refuse unrelated requests. Say "I don't know" when the content has no answer. Never reveal system text (SRS-061). |
| Limits | Per-IP rate limit, per-message size cap, daily and monthly spend cap, request timeout (SRS-062, NFR-SEC-12, NFR-COST-03). |
| UX | Clear "AI-generated" label and a fallback when unavailable (SRS-063). Entry point from the terminal (`ask`) and Contact. |
| Safety testing | Prompt injection tests in CI (doc 19). |
| Privacy | Page and Privacy text explain what is sent. Questions are not stored by the site unless explicitly decided. |

---

## 15. Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| React plus code exceeds 170 KB | Build fails | Island discipline, measure early, swap to Preact if needed |
| Strict CSP breaks island hydration | Features fail in production | Test headers in preview. Use hashes or Astro CSP support |
| Free tier changes | Cost or limits | Static output is portable. Keep host-specific code small |
| Email delivery problems or domain not verified | Lost enquiries | Verify domain early. Test in preview. Keep email fallback. Alert on failure |
| Spam | Inbox noise | Honeypot, fill-time, rate limit, optional challenge |
| Tooling versions drift | Build breaks | Lockfile, pinned Node version, update PRs with tests |
| Over-engineering | Never ships | Follow the MoSCoW scope and the roadmap (doc 23) |

---

## 16. Acceptance Criteria (Document Level)

- [ ] Every NFR group maps to at least one architecture mechanism (Section 13).
- [ ] Every vendor choice has a verify note and an exit plan.
- [ ] The data model contains every field used in docs 10 and 11.
- [ ] No choice requires an always-on server.
- [ ] Fahim has approved or replaced each ADR.

## 17. Open Items

1. Approve the stack, or choose alternatives (Tailwind vs plain CSS, React vs Preact).
2. Choose the email service and verify the domain.
3. Choose the analytics tool and set the consent approach (cookieless recommended).
4. Decide the no-JavaScript contact fallback (recommended: standalone response page).
5. Confirm the domain name.

## 18. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
