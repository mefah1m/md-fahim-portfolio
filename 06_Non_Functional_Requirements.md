# 06 — Non-Functional Requirements (NFR)

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 06_Non_Functional_Requirements.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 03 PRD, 04 SRS, 05 FR |
| Feeds | 12 Design System, 15, 16, 17, 19, 20 |

> **Purpose:** define *how well* the site must work. Every requirement has a number you can measure. If it cannot be measured, it is rewritten until it can.

**IDs:** `NFR-<area>-<n>`. Priority: **M** = must, **S** = should.

---

## 1. Performance

### 1.1 Core Web Vitals (mobile, 75th percentile, slow 4G)

| ID | Metric | Target | Priority |
|---|---|---|---|
| NFR-PERF-01 | Largest Contentful Paint (LCP) | ≤ 2.5 s | M |
| NFR-PERF-02 | Interaction to Next Paint (INP) | ≤ 200 ms | M |
| NFR-PERF-03 | Cumulative Layout Shift (CLS) | ≤ 0.1 | M |
| NFR-PERF-04 | Time to First Byte | ≤ 600 ms | S |
| NFR-PERF-05 | Lighthouse Performance (mobile) | ≥ 90 | M |

### 1.2 Performance Budget (per page, first load)

| ID | Asset | Budget |
|---|---|---|
| NFR-PERF-10 | JavaScript (compressed) | ≤ 170 KB |
| NFR-PERF-11 | CSS (compressed) | ≤ 50 KB |
| NFR-PERF-12 | Fonts | ≤ 2 families, ≤ 100 KB total, `swap` loading |
| NFR-PERF-13 | Images above the fold | ≤ 150 KB total |
| NFR-PERF-14 | Total transfer before interaction | ≤ 1 MB |
| NFR-PERF-15 | Third-party scripts | ≤ 1 (analytics), loaded async, ≤ 5 KB |
| NFR-PERF-16 | Main-thread long tasks | None over 200 ms during load |

### 1.3 Rules

| ID | Rule |
|---|---|
| NFR-PERF-20 | Images use modern formats (AVIF/WebP) with responsive sizes and explicit width and height. |
| NFR-PERF-21 | Only the hero image or heading is treated as the LCP element. Nothing else loads with high priority. |
| NFR-PERF-22 | Terminal widget code loads only when first opened (lazy). |
| NFR-PERF-23 | Animations use only `transform` and `opacity`. No layout-triggering animation. |
| NFR-PERF-24 | Static assets are cached with long-lived, fingerprinted URLs. HTML revalidates. |
| NFR-PERF-25 | Text is compressed (Brotli or gzip). |
| NFR-PERF-26 | The build fails if a budget in 1.2 is exceeded. |

> **Why budgets:** terminal themes tempt heavy effects (glow, CRT scanlines, particles). Budgets keep the "premium" feel from becoming slow.

---

## 2. Accessibility

**Standard:** WCAG 2.2 Level AA.

| ID | Requirement | Priority |
|---|---|---|
| NFR-A11Y-01 | Text contrast ≥ 4.5:1 (large text ≥ 3:1). UI components and focus indicators ≥ 3:1. | M |
| NFR-A11Y-02 | The accent colour (e.g. neon green) MUST pass contrast on its background **before** it is approved in doc 12. | M |
| NFR-A11Y-03 | Everything works by keyboard. Logical tab order. No keyboard traps (the terminal widget exits with Escape). | M |
| NFR-A11Y-04 | Visible focus ring on every interactive element, not removed by styling. | M |
| NFR-A11Y-05 | Touch and click targets ≥ 44 × 44 px (never below 24 × 24 px). | M |
| NFR-A11Y-06 | Semantic HTML: landmarks, heading order, lists, buttons vs links used correctly. | M |
| NFR-A11Y-07 | Every image has meaningful alt text, or empty alt if decorative. | M |
| NFR-A11Y-08 | Form fields have visible labels, linked errors, and clear instructions. | M |
| NFR-A11Y-09 | Dynamic updates (filter count, form status, terminal output) use live regions. | M |
| NFR-A11Y-10 | Respect `prefers-reduced-motion`, `prefers-color-scheme`, and zoom up to 200% without loss. | M |
| NFR-A11Y-11 | Text can be resized to 200% and reflow at 320 px width without horizontal scroll. | M |
| NFR-A11Y-12 | Colour is never the only way to show meaning (skill levels, errors, active links). | M |
| NFR-A11Y-13 | No content flashes more than 3 times per second. | M |
| NFR-A11Y-14 | Decorative terminal effects (scanlines, glow, cursor) are hidden from assistive tech and never reduce legibility. | M |
| NFR-A11Y-15 | Lighthouse Accessibility = 100 and zero critical axe-core violations. | M |
| NFR-A11Y-16 | Manual test passes with one screen reader on desktop and one on mobile. | S |

---

## 3. Security

| ID | Requirement | Priority |
|---|---|---|
| NFR-SEC-01 | HTTPS only, with HTTP redirected. HSTS enabled. | M |
| NFR-SEC-02 | Content Security Policy that blocks inline scripts where possible and allows only listed hosts. | M |
| NFR-SEC-03 | Security headers: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, and clickjacking protection (frame-ancestors). | M |
| NFR-SEC-04 | No secrets (API keys, tokens) in client code or the repo. Secrets live in host environment settings only. | M |
| NFR-SEC-05 | All user input (form, terminal) is validated and treated as text. Never inserted as raw HTML. | M |
| NFR-SEC-06 | Contact endpoint has rate limiting and honeypot protection. | M |
| NFR-SEC-07 | Dependencies are scanned automatically. Critical vulnerabilities block release. | M |
| NFR-SEC-08 | Dependency updates use pinned versions and a lockfile. | M |
| NFR-SEC-09 | External links use safe link attributes. | M |
| NFR-SEC-10 | Third-party scripts need a written reason, size check, and privacy check (SRS DC-04). | M |
| NFR-SEC-11 | Repository uses branch protection and 2-factor authentication on GitHub and the host. | S |
| NFR-SEC-12 | (v1.1) The AI proxy has per-IP limits, a daily spend cap, input length cap, and prompt-injection defences. | M (v1.1) |

---

## 4. Privacy and Legal

| ID | Requirement | Priority |
|---|---|---|
| NFR-PRIV-01 | Collect the minimum data. Contact messages are forwarded, not stored on the site. | M |
| NFR-PRIV-02 | Analytics are cookieless and anonymous, or consent is requested first. | M |
| NFR-PRIV-03 | A short Privacy page explains what is collected, why, and how to ask for removal. | M |
| NFR-PRIV-04 | Private data listed in doc 02 never appears in the site, repo, metadata, images (including EXIF), or the CV PDF metadata. | M |
| NFR-PRIV-05 | Strip location and device data from all uploaded photos. | M |
| NFR-PRIV-06 | Design follows the NZ Privacy Act 2020 principles (collect lawfully, limit use, allow access and correction). Fahim should confirm requirements against the official guidance before launch. | M |
| NFR-PRIV-07 | Project content respects university rules and client confidentiality. No client data, credentials, or assignment answers where not allowed. | M |
| NFR-PRIV-08 | Fonts, icons, and images are properly licensed. Licences are listed in the repo. | M |

---

## 5. SEO and Discoverability

| ID | Requirement | Priority |
|---|---|---|
| NFR-SEO-01 | Lighthouse SEO = 100. | M |
| NFR-SEO-02 | Pages are server-rendered or pre-rendered so crawlers get full HTML. | M |
| NFR-SEO-03 | Clean, readable URLs. No query strings needed for indexable pages. | M |
| NFR-SEO-04 | Sitemap, robots file, canonical tags, and structured data present. | M |
| NFR-SEO-05 | Search result for the owner's name shows a clean title and description within a few weeks of launch. | S |
| NFR-SEO-06 | Social share previews render correctly on LinkedIn, X, WhatsApp, and Slack. | M |

---

## 6. Compatibility and Responsiveness

| ID | Requirement | Priority |
|---|---|---|
| NFR-COMP-01 | Works on the latest 2 versions of Chrome, Edge, Firefox, Safari (desktop), and Chrome and Safari on mobile. | M |
| NFR-COMP-02 | Layout works from 320 px to 2560 px wide with no horizontal scroll. | M |
| NFR-COMP-03 | Works in portrait and landscape. | M |
| NFR-COMP-04 | Works with touch, mouse, and keyboard input. | M |
| NFR-COMP-05 | Core content works without JavaScript. | M |
| NFR-COMP-06 | Print view of the Resume page is clean and readable. | S |
| NFR-COMP-07 | Visual effects use progressive enhancement. Unsupported features degrade to a plain, readable look. | M |
| NFR-COMP-08 | Tested on at least one low-end Android phone profile. | S |

---

## 7. Reliability and Availability

| ID | Requirement | Priority |
|---|---|---|
| NFR-REL-01 | Static delivery from a CDN, targeting 99.9% availability (host's SLA). | M |
| NFR-REL-02 | Contact form failure never loses the visitor's text and always offers an email fallback. | M |
| NFR-REL-03 | A failing third-party service (analytics, fonts, form) never breaks page rendering. | M |
| NFR-REL-04 | Failed deploys do not replace the live site. Rollback takes under 5 minutes. | M |
| NFR-REL-05 | Uptime check alerts the owner of outages. | S |
| NFR-REL-06 | Weekly or on-push automated link check finds broken links. | S |

---

## 8. Maintainability and Quality

| ID | Requirement | Priority |
|---|---|---|
| NFR-MAINT-01 | Adding a project requires editing one content file and adding images. No code change. | M |
| NFR-MAINT-02 | Code follows doc 21 and is checked by a linter and formatter in CI. | M |
| NFR-MAINT-03 | Strict type checking is enabled and passes with no errors. | M |
| NFR-MAINT-04 | Components are small, reusable, and documented (doc 11). | M |
| NFR-MAINT-05 | Unit test coverage ≥ 80% on logic (filtering, validation, terminal parser). | S |
| NFR-MAINT-06 | Critical user flows have end-to-end tests (contact, CV, project filter, navigation). | M |
| NFR-MAINT-07 | Automated accessibility and Lighthouse checks run in CI. | M |
| NFR-MAINT-08 | The README lets a new developer run the site in under 10 minutes. | M |
| NFR-MAINT-09 | Design tokens (colour, spacing, type) live in one place. Changing the accent colour needs one edit. | M |
| NFR-MAINT-10 | Every decision with trade-offs is recorded in short decision notes (see doc 17). | S |

---

## 9. Usability

| ID | Requirement | Priority |
|---|---|---|
| NFR-USE-01 | A new visitor finds the CV and contact within 10 seconds. | M |
| NFR-USE-02 | A visitor understands who Fahim is and what he does within 5 seconds of landing. | M |
| NFR-USE-03 | Reading text is comfortable: line length 45–80 characters, line height ≥ 1.5, body font ≥ 16 px. | M |
| NFR-USE-04 | Terminal styling never reduces clarity. A non-technical user can complete every task without typing commands. | M |
| NFR-USE-05 | Consistent patterns: same button style, same spacing, same wording across pages. | M |
| NFR-USE-06 | Every error says what went wrong and what to do next. | M |
| NFR-USE-07 | Informal usability test with 5 people (including 1 non-technical) before launch. | S |

---

## 10. Observability

| ID | Requirement | Priority |
|---|---|---|
| NFR-OBS-01 | Track the events defined in FR-AN-01. | M |
| NFR-OBS-02 | Capture front-end errors with no personal data. | S |
| NFR-OBS-03 | Record real-user Core Web Vitals. | S |
| NFR-OBS-04 | Form delivery failures notify the owner. | M |

---

## 11. Scalability and Content Growth

| ID | Requirement | Priority |
|---|---|---|
| NFR-SCALE-01 | Site handles a traffic spike (e.g. shared on LinkedIn) with no change, thanks to static delivery. | M |
| NFR-SCALE-02 | Layout and filters stay usable with 30+ projects. | S |
| NFR-SCALE-03 | Architecture allows a future blog or multi-language without a rewrite. | S |

---

## 12. Sustainability and Cost

| ID | Requirement | Priority |
|---|---|---|
| NFR-COST-01 | Hosting and tooling cost stays within a free tier. Domain is the only expected cost. | M |
| NFR-COST-02 | Pages stay light to reduce data use for visitors. | S |
| NFR-COST-03 | (v1.1) AI feature has a hard monthly spend cap. | M (v1.1) |

---

## 13. Measurement Plan

| Area | Tool type | When |
|---|---|---|
| Performance | Lighthouse CI + real-user monitoring | Every push + weekly |
| Accessibility | Automated scanner + manual keyboard + screen reader pass | Every push + before release |
| Security | Header scanner, dependency scan | Every push + before release |
| SEO | Lighthouse, structured data validator, social preview tools | Before release |
| Compatibility | Browser matrix test | Before release |
| Usability | 5-person walkthrough | Before release |

Tool names are chosen in doc 17 and doc 19.

---

## 14. Trade-offs and Decisions

| Tension | Decision | Reason |
|---|---|---|
| Rich terminal effects vs speed | Speed wins. Effects are lightweight and optional. | Recruiters leave slow sites. |
| Neon accent vs contrast | Accent must pass contrast tests. Adjust shade, not the rule. | Accessibility is non-negotiable. |
| Cool typing animation vs content access | Content is always in the page. Animation is skippable. | SEO, screen readers, impatience. |
| Analytics detail vs privacy | Cookieless, anonymous, event-based. | Trust and law. |
| Many features vs shipping | Budgets and MoSCoW protect v1.0. | Finished beats perfect. |

---

## 15. Open Items

1. Confirm analytics approach (cookieless vs consent banner), decided in doc 17.
2. Confirm the 170 KB JavaScript budget is acceptable. It is tight on purpose.
3. Confirm Privacy page wording once the form and analytics tools are chosen.

---

## 16. Acceptance Criteria (Document Level)

- [ ] Every NFR has a number or a clear pass/fail test.
- [ ] Every Must NFR is covered by the testing strategy (doc 19).
- [ ] Budgets are enforced automatically in CI (doc 19, 20).
- [ ] The accent colour is contrast-checked before doc 12 is approved.

---

## 17. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
