# 19 — Testing Strategy

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 19_Testing_Strategy.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 05 FR, 06 NFR (Section 13), 10 Page specs (acceptance criteria), 11 Components, 17 Architecture |
| Feeds | 20 Deployment, 21 Standards, 22 Copilot, 23 Roadmap |

> **Purpose:** prove the site meets its requirements, and let Fahim change things safely. This site is also a portfolio piece. Sam will check it. The test setup itself is part of the evidence of quality, so test automation and its results should be visible in the repository.

---

## 1. Testing Goals

| Goal | Measure |
|---|---|
| Every Must requirement has a test or a manual check | Traceability table (Section 12) |
| Bugs are caught before deploy | CI gates block merges |
| Speed, accessibility, and budgets never regress | Automated checks on every push (NFR-MAINT-07) |
| Critical flows are tested end to end | Contact, CV, filter, navigation (NFR-MAINT-06) |
| Content mistakes are caught | Build-time content checks |

---

## 2. Test Pyramid

```mermaid
flowchart TB
    M[Manual and exploratory<br/>screen reader, real devices, usability] --> E
    E[End-to-end flows<br/>Playwright: contact, CV, filter, nav, terminal] --> C
    C[Component and island tests<br/>Testing Library] --> U
    U[Unit tests<br/>pure logic: filters, validation, parser, dates]
```

| Level | Share of tests | Speed | Runs |
|---|---|---|---|
| Unit | Most | Milliseconds | Every save and every push |
| Component | Many | Seconds | Every push |
| End-to-end | Few, high value | Tens of seconds | Every pull request |
| Manual | Targeted | Minutes | Before release |

---

## 3. Tooling

| Purpose | Tool (recommended) | Notes |
|---|---|---|
| Unit and component tests | Vitest plus Testing Library | Fast, TypeScript-friendly |
| End-to-end | Playwright | Chrome, Firefox, WebKit, mobile emulation |
| Accessibility (automated) | axe-core through Playwright | Zero critical violations |
| Performance and SEO | Lighthouse CI | Budgets as assertions |
| Bundle budgets | Custom script reading build output | Fails on exceeded budgets (NFR-PERF-26) |
| Link checking | A link checker in CI, scheduled weekly | NFR-REL-06 |
| Security | Dependency audit, secret scan, header check | NFR-SEC-07 |
| Linting | ESLint with a11y rules | Static a11y checks |
| Types | TypeScript strict | NFR-MAINT-03 |
| Visual regression | Playwright screenshots at key widths | Optional, small set |
| Structured data | Validator run on built pages | SRS-053 |

Exact tool versions are chosen at setup and pinned.

---

## 4. Unit Tests (Pure Logic)

| Area | What to test | Target |
|---|---|---|
| Project filtering and sorting | Type, tag, combined, none, featured-first, newest-first | ≥ 90% lines |
| URL ↔ filter state | Valid, invalid, unknown values removed | ≥ 90% |
| Contact validation | Each field's min, max, trimming, whitespace, email format, honeypot | ≥ 90% |
| Terminal parser | Trim, case, extra spaces, unknown, args, length limit, HTML input as text | ≥ 90% |
| Terminal commands | Each command returns the expected lines and links | ≥ 80% |
| Date formatting | NZ format, "Present" | ≥ 90% |
| SEO helpers | Titles, descriptions length rules, JSON-LD shapes, canonical | ≥ 80% |
| Analytics helper | Never accepts personal fields, no-ops on failure | ≥ 90% |
| Overall logic coverage | — | **≥ 80%** (NFR-MAINT-05) |

---

## 5. Component and Island Tests

| Component | Key tests |
|---|---|
| FilterBar and grid | Toggle chips, `aria-pressed`, count announcement, empty state, URL update, Back behaviour |
| ContactForm | Validate on blur and submit, focus first error, character counter, loading, success, error with text kept, rate-limited, double-submit prevention, honeypot hidden |
| TerminalWidget | Opens, focuses input, history, tab completion, Escape closes, focus returns, output escaped, unknown command |
| MobileMenu | Opens, traps focus, Escape and link close, focus returns |
| ThemeToggle | Toggles, persists, works with blocked storage |
| CopyEmailButton | Copies, announces, fallback when clipboard blocked |
| CodeBlock copy | Copies and announces |
| TypedText | Skips on key press, instant under reduced motion |
| TimelineFilter | Filters list and announces count |

---

## 6. End-to-End Flows (Playwright)

Each flow runs on desktop and a mobile profile. Flows map to journeys (doc 08) and page acceptance criteria (doc 10).

| ID | Flow | Steps | Checks |
|---|---|---|---|
| E2E-01 | Recruiter fast path | Open Home, read hero, click Download CV | Download starts with name `Fahim_CV.pdf`. `cv_download` recorded |
| E2E-02 | Projects filter | Open Projects, pick University and MySQL | Only matches show. URL updates. Count text. Reload keeps state. Back restores |
| E2E-03 | Case study | Open a project, check sections, links | Required sections present. No empty buttons. Pager works |
| E2E-04 | Contact success | Fill valid form, submit (mock endpoint) | Loading, success panel focused, form cleared |
| E2E-05 | Contact validation | Submit short message | No request. Focus on message field. Error text |
| E2E-06 | Contact failure | Mock server error | Error panel, text kept, copy email visible |
| E2E-07 | Honeypot | Fill hidden field | No delivery, UI looks successful |
| E2E-08 | Navigation | Visit each main page via header and footer | `aria-current` correct. Footer links work |
| E2E-09 | Mobile menu | Narrow viewport, open menu, tab, Escape | Focus trap and return |
| E2E-10 | Terminal | Open with button and with backtick, run `help`, `projects`, `open 1`, `cv`, `theme light`, `exit` | Outputs, navigation, theme, focus return |
| E2E-11 | Terminal safety | Enter script text | Printed as text only |
| E2E-12 | 404 | Visit unknown URL and unknown project slug | Status 404, terminal text, links work |
| E2E-13 | Theme | Toggle, reload, blocked storage | Persists. No flash. Works for session if blocked |
| E2E-14 | Reduced motion | Emulate reduced motion on Home | No typing, no blink, all text visible |
| E2E-15 | No JavaScript | Disable JS, open each page | Content readable. CV link works. Projects visible |
| E2E-16 | Redirects | Request `/cv`, `/home`, trailing slash, http, www | Correct permanent redirects |
| E2E-17 | Resume print | Print emulation | Navigation hidden, light theme |
| E2E-18 | Skip link | Press Tab once on every page | Skip link appears and moves focus to main |

---

## 7. Accessibility Testing

| Layer | Method | When |
|---|---|---|
| Static | ESLint a11y rules | Every push |
| Automated | axe-core on every page in both themes and at mobile and desktop widths. Zero critical or serious violations | Every push (NFR-A11Y-15) |
| Keyboard | Scripted tab-order checks on key pages, plus manual walkthrough | Every release |
| Screen reader | One desktop and one mobile screen reader on Home, Projects, a case study, Contact | Before release (NFR-A11Y-16) |
| Contrast | Automated token contrast check for all text and UI pairs, both themes | Every push |
| Zoom and reflow | 200% zoom and 320 px width checks | Before release |
| Motion | Reduced motion emulation | Every push (E2E-14) |
| Target size | Automated check of interactive elements (≥ 44 px, with an allowlist) | Every push |
| Live regions | Tests assert announcements exist (filter count, form status, terminal output, copy) | Every push |

### Manual screen reader checklist
- Landmarks and heading outline make sense.
- Decorative terminal symbols are not read.
- Hero text is read once, not typed letter by letter.
- Filter count and form status are announced.
- Terminal output is announced politely.
- Skill levels are read as text.
- Error messages are linked to fields.

---

## 8. Performance Testing

| Check | Tool | Gate |
|---|---|---|
| Lighthouse mobile: Performance ≥ 90, Accessibility = 100, Best Practices ≥ 95, SEO = 100 | Lighthouse CI on built preview | Fails the pull request |
| LCP ≤ 2.5 s, CLS ≤ 0.1, INP ≤ 200 ms (lab proxies: TBT) | Lighthouse CI, plus field data later | Fails the pull request (lab thresholds), monitored in field |
| JS ≤ 170 KB, CSS ≤ 50 KB, fonts ≤ 100 KB and ≤ 2 families, hero images ≤ 150 KB, total ≤ 1 MB | Budget script | Fails the build |
| Third-party scripts ≤ 1 (≤ 5 KB) | Budget script | Fails the build |
| No long task over 200 ms during load | Lighthouse and trace review | Review before release |
| Throttled low-end Android profile | Manual or device lab | Before release (NFR-COMP-08) |
| Slow 4G throttling | Lighthouse mobile default | Every push |

Test each page, not only Home.

---

## 9. Security Testing

| Check | Method | When |
|---|---|---|
| HTTP headers present (CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, frame-ancestors) | Automated header test on preview and production | Every deploy |
| CSP blocks inline script injection | Manual test plus automated assertion | Release |
| XSS in terminal and form | E2E-11 and unit tests | Every push |
| Contact endpoint abuse | Rate limit test, oversized payload, wrong content type, cross-origin request | Release |
| Honeypot and fill-time checks | E2E-07 and function unit tests | Every push |
| Secrets in repo | Secret scan | Every push |
| Dependencies | Audit. Critical findings block release (NFR-SEC-07) | Every push, weekly |
| External links | Lint rule for safe attributes | Every push |
| Private data | Content scan for phone, address, date of birth patterns. PDF and image metadata check | Every push |
| (v1.1) Prompt injection and cost abuse | Test suite of hostile prompts, refusal checks, spend cap simulation | Before AI launch |

---

## 10. Content and Data Tests

| Check | Detail |
|---|---|
| Schema validation | Every content file matches its schema. Build fails otherwise (D-03) |
| Required sections | Overview, Problem, Stack, Links exist in each published project |
| Alt text | Every image has alt text (D-02) |
| Unique slugs | D-01 |
| Permission flags | Client and university rules (doc 10_04) |
| Links | Demo and source URLs respond (scheduled and in CI) |
| CV file | Exists, is a PDF, under 500 KB, metadata contains no private data |
| Skill levels | Only the three allowed values |
| Dates | Valid and consistent NZ display |
| Voice | Manual review with the doc 13 checklist (no automated test) |
| `cvOnly` items | Not present in built HTML |

---

## 11. Compatibility Testing

| Item | Target |
|---|---|
| Desktop browsers | Latest 2 versions of Chrome, Edge, Firefox, Safari |
| Mobile browsers | Chrome on Android, Safari on iOS (latest 2 versions) |
| Engines in CI | Chromium, Firefox, WebKit through Playwright |
| Widths | 320, 360, 390, 414, 600, 768, 820, 1024, 1280, 1440, 1920, 2560 |
| Orientation | Portrait and landscape on phone |
| Input | Mouse, touch, keyboard |
| Preferences | Dark and light, reduced motion, forced colours (high contrast) smoke test, 200% zoom |
| Network | Slow 4G, offline behaviour (browser default) |
| Real devices | One iPhone, one mid-range Android, one tablet if available |

---

## 12. Traceability

| Requirement area | Tests |
|---|---|
| FR-NAV | E2E-08, E2E-09, E2E-18, component tests |
| FR-HERO, FR-MOT | E2E-01, E2E-14, TypedText tests |
| FR-SKILL, FR-TIME | Component tests, E2E-15, content tests |
| FR-PROJ | Unit (filters), E2E-02, E2E-03, E2E-12 |
| FR-CV | E2E-01, content tests |
| FR-CONT | E2E-04 to E2E-07, ContactForm tests, function tests |
| FR-TERM | E2E-10, E2E-11, unit tests (parser, commands) |
| FR-THEME | E2E-13, ThemeToggle tests |
| FR-404 | E2E-12 |
| FR-SEO, FR-AN | Lighthouse, structured data validator, analytics unit tests |
| NFR-PERF | Lighthouse CI, budget script |
| NFR-A11Y | axe, keyboard, screen reader manual |
| NFR-SEC | Header tests, abuse tests, scans |
| NFR-PRIV | Content scan, metadata checks, manual review of Privacy page vs network tab |
| NFR-COMP | Playwright matrix, manual device tests |
| NFR-REL | Form failure tests, link checks, deploy rollback drill |

Rule: each page spec acceptance criterion (AC-n) maps to an automated test or a manual checklist item. The mapping is kept in the test files' names or a short table in `tests/README`.

---

## 13. Usability Testing (NFR-USE-07)

| Item | Plan |
|---|---|
| Participants | 5 people, including 1 non-technical and, if possible, 1 recruiter or hiring engineer |
| Tasks | "Who is Fahim?", "Find his CV", "Find a project and see the code", "Send him a message", "Switch to light theme" |
| Measures | Time to CV and Contact (target ≤ 10 s), first-impression comprehension (≤ 5 s), points of confusion |
| Observation | Do they notice the terminal? Does the terminal confuse anyone? |
| Output | A short list of fixes, prioritised |
| Timing | Before launch, then after launch with real feedback |

---

## 14. CI Pipeline and Quality Gates

```mermaid
flowchart LR
    A[Push or PR] --> B[Install with lockfile]
    B --> C[Lint + typecheck]
    C --> D[Content checks]
    D --> E[Unit + component tests]
    E --> F[Build]
    F --> G[Budget check]
    G --> H[E2E + a11y on preview build]
    H --> I[Lighthouse CI]
    I --> J[Security: audit, secrets, headers]
    J --> K{All pass?}
    K -- Yes --> L[Allow merge and deploy]
    K -- No --> M[Block]
```

| Gate | Blocks merge |
|---|---|
| Lint, types | Yes |
| Content checks | Yes |
| Unit and component tests | Yes |
| Budgets | Yes |
| E2E and axe (critical and serious) | Yes |
| Lighthouse thresholds | Yes |
| Critical security finding | Yes |
| Link check (scheduled) | Opens an issue, does not block |

Branch protection requires these checks on `main`.

---

## 15. Defect Management

| Severity | Definition | Response |
|---|---|---|
| Blocker | Site down, contact broken, CV missing, private data exposed | Fix before any deploy. Roll back if live |
| High | Accessibility failure, major layout break, budget exceeded, wrong content | Fix before release |
| Medium | Minor visual bug, edge case | Schedule in backlog (doc 24) |
| Low | Polish | Backlog |

Every bug fix adds or updates a test that would have caught it.

---

## 16. Test Data and Environments

| Item | Rule |
|---|---|
| Contact endpoint in tests | Mocked in unit and E2E. A real preview test with a test recipient before release |
| Content fixtures | Small fixed sample set in `tests/fixtures`, not real private content |
| Analytics | Disabled or mocked in tests |
| Time and dates | Fixed clock in tests |
| Randomness | Seeded or removed |

---

## 17. Pre-Release Checklist

- [ ] All CI gates green on the release commit.
- [ ] Manual keyboard and screen reader pass complete.
- [ ] Real device check done.
- [ ] Contact form tested end to end on production, email received.
- [ ] CV downloads and is the tech-focused version.
- [ ] Social previews tested (four platforms).
- [ ] Redirects and 404 tested on production.
- [ ] Headers checked on production.
- [ ] Privacy page matches the network tab.
- [ ] Usability test fixes applied.
- [ ] Rollback tested once.

---

## 18. Acceptance Criteria (Document Level)

- [ ] Every Must NFR is covered by an automated or scheduled manual check.
- [ ] Every page acceptance criterion maps to a test or checklist item.
- [ ] Budgets and accessibility checks run on every push and block merges.
- [ ] Logic coverage is at least 80%.
- [ ] Tests do not depend on live third-party services.

## 19. Open Items

1. Approve tool choices (Vitest, Playwright, Lighthouse CI).
2. Decide whether to include visual regression screenshots.
3. Choose the screen readers and devices available for manual testing.

## 20. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
