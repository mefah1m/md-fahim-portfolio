# 20 — Deployment Guide

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 20_Deployment_Guide.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 06 NFR (SEC, REL, PRIV, COST), 09 Sitemap (redirects), 16 SEO, 17 Architecture (ADR-006, 008, 009, 011), 18 Structure, 19 Testing |
| Feeds | 21 Standards, 22 Copilot, 23 Roadmap |

> **Purpose:** explain exactly how the site gets from a pull request to a live, secure, monitored production site, and how to roll it back. It is a runbook: a person who has never deployed the site should be able to follow it.
>
> **Verify at setup:** host dashboards, free-tier limits, menu names, and email-service domain steps change often. Steps below describe *what* to configure and *why*. Re-check exact button names in each vendor's current documentation. No code is included here (code comes after approval).

---

## 1. Deployment Goals

| Goal | Measure | Source |
|---|---|---|
| Every merge to `main` goes live automatically if all gates pass | Zero manual deploy steps | NFR-REL-04 |
| A failed build never replaces the live site | Previous version keeps serving | NFR-REL-04 |
| Rollback is fast | Under 5 minutes | NFR-REL-04 |
| Every pull request has a preview | Preview URL on each PR | Doc 17 |
| Secrets never appear in the repo or client code | Secret scan passes | NFR-SEC-04 |
| Cost stays in free tiers | Domain is the only expected cost | NFR-COST-01 |
| Site is portable | Output is plain static files plus one function folder | ADR-006 exit plan |

---

## 2. Environments

| Environment | Purpose | URL | Branch | Contact email recipient |
|---|---|---|---|---|
| Local | Development | `localhost` (port from the dev script) | Any | Test inbox or mocked |
| Preview | One per pull request | Auto-generated host URL | PR branch | **Test recipient only** |
| Production | Live site | Custom domain (**TBC**) | `main` | Fahim's public contact inbox |

Rules:
- Preview deployments are `noindex` (header or robots rule) so they never appear in search.
- Preview and production use **different** secret values for the email recipient.
- Production is only changed by merging to `main`. No one edits production by hand.

```mermaid
flowchart LR
    L[Local dev] -->|push branch| PR[Pull request]
    PR --> PV[Preview deploy<br/>test recipient, noindex]
    PR -->|checks pass + review| M[Merge to main]
    M --> PD[Production deploy]
    PD --> V[Post-deploy checks]
    V -->|problem| RB[Rollback to previous deployment]
```

---

## 3. Hosting Setup (Cloudflare Pages)

> Chosen in ADR-006. Re-verify free limits, function limits, and the relationship between Pages and Workers static assets when you set up.

### 3.1 One-time setup checklist

| # | Step | Notes |
|---|---|---|
| 1 | Create a Cloudflare account with 2-factor authentication | NFR-SEC-11 |
| 2 | Create a Pages project connected to the GitHub repository | Grant access to this repository only |
| 3 | Set production branch to `main` | Other branches create previews |
| 4 | Set build command and output folder to match the `build` script and Astro output folder | Read from the Astro and Cloudflare docs at setup |
| 5 | Set the Node version to match `.nvmrc` | Pinned version avoids drift |
| 6 | Add environment variables (Section 5) for Preview and Production separately | Secrets as encrypted values |
| 7 | Confirm the `functions/` folder is detected | Contact endpoint appears in the dashboard |
| 8 | Add the custom domain and confirm HTTPS | Section 6 |
| 9 | Turn on preview deployments for pull requests | Default |
| 10 | Set preview access protection if desired | Optional, hides work-in-progress |

### 3.2 Build settings (names only)

| Setting | Value |
|---|---|
| Package manager | pnpm (lockfile committed) |
| Install | Uses the lockfile, no version drift |
| Build | The project `build` script (validates content, builds, generates indexes) |
| Output directory | Astro's static output folder |
| Root directory | Repository root |

### 3.3 Who deploys: the host or GitHub Actions?

| Option | Pros | Cons |
|---|---|---|
| Host builds on push (Git integration) | Simplest setup | Host build may start before CI finishes unless gated |
| GitHub Actions builds, then uploads output to the host | CI gates decide deployment. One pipeline. | Needs an API token stored as a GitHub secret |

**Recommendation:** use **GitHub Actions to build and deploy production**, so deployment only happens after every gate in doc 19 passes. Keep the host's Git integration for **preview deployments** only, or also let Actions deploy previews. Record the final choice as a decision note in `docs/decisions/`.

---

## 4. CI/CD Pipeline

### 4.1 Workflows (from doc 18)

| Workflow file | Trigger | Jobs |
|---|---|---|
| `ci.yml` | Pull request, push to `main` | Install, lint, typecheck, content checks, unit and component tests, build, budget check, E2E and axe |
| `lighthouse.yml` | Pull request (on the preview or built output) | Lighthouse CI against budgets |
| `security.yml` | Pull request, push, weekly schedule | Dependency audit, secret scan, header check |
| `links.yml` | Weekly schedule, manual | Link check. Opens an issue on failure |
| (deploy job) | Push to `main` after all gates | Build artefact, upload to host, post-deploy smoke test |

### 4.2 Pipeline flow

```mermaid
flowchart TD
    A[Pull request opened] --> B[Install with lockfile]
    B --> C[Lint + typecheck]
    C --> D[Content checks<br/>schema, private data, alt text, EXIF]
    D --> E[Unit + component tests]
    E --> F[Build]
    F --> G[Budget check]
    G --> H[E2E + axe on built output]
    H --> I[Lighthouse CI]
    I --> J[Security: audit, secrets, headers]
    J --> K{All green?}
    K -- No --> X[Block merge]
    K -- Yes --> L[Review and merge to main]
    L --> M[Production build and deploy]
    M --> N[Post-deploy smoke test]
    N --> O{Smoke test passes?}
    O -- Yes --> P[Done: notify]
    O -- No --> Q[Rollback + open incident issue]
```

### 4.3 Branch protection (on `main`)

| Rule | Setting |
|---|---|
| Require pull request before merging | On |
| Require status checks | All gates in doc 19 Section 14 |
| Require branch to be up to date | On |
| Require conversation resolution | On |
| Block force pushes and deletion | On |
| Require signed commits | Optional |
| 2-factor authentication on GitHub | On |

Solo-developer note: even when working alone, merge through pull requests. It keeps the checks and the history clean, and it is visible proof of process to Sam.

### 4.4 Caching and speed

| Item | Rule |
|---|---|
| Dependency cache | Cache the package store keyed by the lockfile |
| Browser binaries for Playwright | Cache between runs |
| Concurrency | Cancel older runs of the same branch |
| Target total CI time | Under about 10 minutes |

---

## 5. Environment Variables and Secrets

### 5.1 Variable list (names only, values never in the repo)

| Variable | Purpose | Visibility | Preview value | Production value |
|---|---|---|---|---|
| `EMAIL_API_KEY` | Email service key | Secret (host) | Test key or sandbox | Real key |
| `CONTACT_TO` | Recipient address | Secret (host) | Test inbox | Fahim's public contact inbox |
| `CONTACT_FROM` | Verified sender address | Secret (host) | Same verified sender | Same verified sender |
| `ANALYTICS_SITE_ID` | Analytics site identifier | Build variable (public) | Empty (analytics off) | Real ID |
| `PUBLIC_SITE_URL` | Canonical base URL | Build variable (public) | Preview URL | Production URL |
| `AI_API_KEY`, `AI_DAILY_CAP` | AI proxy (v1.1) | Secret (host) | Test key with low cap | Real key with hard cap |
| `DEPLOY_API_TOKEN` | Used by GitHub Actions to upload | Secret (GitHub) | — | Scoped token |

### 5.2 Rules

| # | Rule |
|---|---|
| 1 | `.env.example` lists variable **names only** with empty values. `.env.local` is git-ignored. |
| 2 | Only variables with the public prefix may be read by browser code. Secrets are read only inside `functions/`. |
| 3 | Deploy tokens are scoped to the one project with the least permission needed. |
| 4 | Rotate secrets if they are ever pasted into chat, logs, or a commit. A leaked key is treated as compromised. |
| 5 | Analytics is **off** in preview and local so test traffic never pollutes real data. |
| 6 | Secret scanning runs on every push. A hit blocks the merge. |
| 7 | Logs never print secret values or message text. |

---

## 6. Domain, DNS, and HTTPS

| Step | Detail |
|---|---|
| 1. Choose the domain | Name-based preferred for branded search (doc 16). Check the name is available and not confusable. |
| 2. Register | Use a reputable registrar with 2-factor authentication and auto-renew. Record the renewal date in the maintenance calendar. |
| 3. Point DNS to the host | Follow the host's instructions for the apex domain and `www`. |
| 4. Choose one canonical host | Apex or `www`, never both. The other **redirects permanently** (doc 09 Section 12). |
| 5. HTTPS | Automatic certificate from the host. Confirm the padlock and redirect from HTTP. |
| 6. HSTS | Enable after confirming HTTPS works on every page. Start with a short max-age, then raise it. Consider preload only when sure. |
| 7. Email sender domain | Verify the domain with the email service (SPF, DKIM, and DMARC records) so contact messages are not marked as spam. |
| 8. Search console | Verify ownership and submit `sitemap.xml` (doc 16). |
| 9. Update references | Put the domain into `PUBLIC_SITE_URL`, canonical tags, sitemap, Open Graph, structured data, LinkedIn, GitHub profile, and the CV. |

---

## 7. Headers, Redirects, and Custom 404

Files live in `public/` (doc 18): `_headers`, `_redirects`.

### 7.1 Security headers (requirements, not code)

| Header | Requirement |
|---|---|
| `Strict-Transport-Security` | Enabled (Section 6) |
| `Content-Security-Policy` | Scripts from the site itself and the analytics host only. No blanket `unsafe-inline` for scripts. Allow images from the site and `data:` where needed. Block framing with `frame-ancestors`. Block object embeds. Connect only to the site and the analytics host. Verify in preview that island hydration still works and record how it was solved (hashes or Astro's CSP support). |
| `X-Content-Type-Options` | `nosniff` |
| `Referrer-Policy` | A strict-but-useful value (for example, origin only for cross-origin) |
| `Permissions-Policy` | Disable features the site never uses (camera, microphone, geolocation, and so on) |
| `Cross-Origin-Opener-Policy` | Same-origin (check compatibility first) |
| `X-Frame-Options` | Optional legacy twin of `frame-ancestors` |

### 7.2 Cache headers

| Asset | Rule |
|---|---|
| Fingerprinted CSS, JS, fonts, images in the build output | Long-lived, immutable (NFR-PERF-24) |
| HTML pages | Revalidate on each visit |
| `Fahim_CV.pdf` | Short cache or revalidate, so a new CV shows quickly. Fixed URL. |
| `sitemap.xml`, `robots.txt` | Short cache |
| `/api/*` | No cache |

### 7.3 Compression
Brotli or gzip from the CDN for all text assets (NFR-PERF-25).

### 7.4 Redirects (from doc 09 Section 12)

| From | To | Type |
|---|---|---|
| `/index`, `/home` | `/` | Permanent |
| `/cv` | `/resume` | Permanent |
| Trailing-slash variants | Without slash | Permanent |
| Non-canonical host (`www` or apex) | Canonical host | Permanent |
| HTTP | HTTPS | Permanent |
| Renamed project slugs | New slug | Permanent |

### 7.5 Custom 404 (doc 10_08)
The host **must** serve the 404 page with a real **404 status**, never 200 (FR-404-03). Test in preview with an unknown path and an unknown project slug. The 404 page is `noindex`.

### 7.6 Preview protection
Preview deployments send `noindex` and are not listed in the sitemap.

---

## 8. Serverless Function: Contact Endpoint

| Topic | Setup |
|---|---|
| Location | `functions/api/contact` (doc 18) |
| Method | POST only. Other methods return 405 |
| Origin | Accept requests only from the site's origin (production and preview patterns) |
| Body limits | Reject oversized payloads and wrong content types |
| Validation | Same shared schema as the form (SRS-021) |
| Spam | Honeypot, minimum fill-time check, per-IP rate limit (ADR-008). Optional challenge later |
| Email | Send through the email API using the secrets above |
| Responses | Distinct statuses for success, validation error, rate limited (429), server error, matching the form states (doc 04 Section 4.4) |
| Logging | Log delivery failures **without** message text or full email address |
| Alerting | Failure notifies the owner (NFR-OBS-04): email or platform alert |
| No-JS fallback | Accepts a normal form post and returns a small `noindex` result page |
| Preview | Sends to the test recipient only |

### 8.1 Verify before launch

- [ ] Sender domain verified with the email service.
- [ ] Test message from preview arrives in the test inbox and is **not** in spam.
- [ ] Test message from production arrives in the real inbox.
- [ ] Rate limit triggers after repeated submissions.
- [ ] Honeypot-filled request shows success in the UI but sends nothing.
- [ ] Function failure shows the error panel with the email fallback.

---

## 9. Analytics Setup (ADR-009)

| Step | Detail |
|---|---|
| 1 | Create the analytics site and copy the public site ID into `ANALYTICS_SITE_ID` for production only. |
| 2 | Confirm the script is async, one script only, within the 5 KB third-party budget. |
| 3 | Confirm events from FR-AN-01 appear: `cv_download`, `contact_success`, `contact_error`, `project_open`, `external_link_click`, `theme_change`, `terminal_open`. |
| 4 | Confirm no event contains names, emails, or message text (FR-AN-02). |
| 5 | Confirm what the tool collects (region, browser, retention) and update the **Privacy page** *before* launch. |
| 6 | Confirm the site works with the analytics host blocked (NFR-REL-03). |

---

## 10. Monitoring and Alerts

| Need | Mechanism | Requirement |
|---|---|---|
| Uptime | Free uptime monitor pings the Home page every few minutes and alerts by email | NFR-REL-05 |
| Contact failures | Function failure alert | NFR-OBS-04 |
| Core Web Vitals (real users) | Analytics tool or host report | NFR-OBS-03 |
| Front-end errors | Lightweight error logger with no personal data | NFR-OBS-02 |
| Broken links | Weekly scheduled link check opens an issue | NFR-REL-06 |
| Dependency vulnerabilities | Weekly audit and automated update PRs | NFR-SEC-07 |
| Domain and certificate expiry | Calendar reminders. Host handles certificate renewal. | — |
| Search health | Search console coverage and Core Web Vitals reports | Doc 16 |

Alert recipient: Fahim's permanent email (not the student email, which may expire).

---

## 11. Release Process

### 11.1 Versioning and changelog

| Item | Rule |
|---|---|
| Version scheme | Simple semantic versions: `1.0.0` launch, `1.1.0` AI assistant and easter eggs, `1.2.0` testimonials and more projects |
| Changelog | `CHANGELOG.md` updated with each release, in plain language |
| Tags | Each release is a Git tag on `main` |
| Commits | Conventional Commits (doc 21) |
| Content-only changes | Normal pull request, patch version optional |

### 11.2 Standard release steps

1. All work is merged through pull requests with green checks.
2. Pull the release commit and run the **pre-release checklist** in doc 19 Section 17.
3. Update `CHANGELOG.md` and the version number.
4. Merge to `main`. The pipeline deploys production.
5. Run the **post-deploy checklist** (Section 11.3).
6. Tag the release. Note the result in the changelog.
7. Update the claim register and maintenance dates (doc 13).

### 11.3 Post-deploy checklist (production)

- [ ] Home loads over HTTPS with correct title and canonical.
- [ ] Every main page loads (Home, About, Projects, one project, Resume, Contact, Privacy).
- [ ] Unknown URL returns **404** status with the terminal page.
- [ ] Redirects work: `/cv`, `/home`, trailing slash, `www` or apex, HTTP.
- [ ] CV downloads as `Fahim_CV.pdf` and is the tech-focused version.
- [ ] Contact form sends and the email arrives in the real inbox.
- [ ] Security headers present (header test passes).
- [ ] Analytics event appears for a test CV click.
- [ ] Social previews render on LinkedIn, X, WhatsApp, Slack (clear caches if needed).
- [ ] `sitemap.xml` and `robots.txt` load and are correct.
- [ ] Lighthouse on production meets the targets.
- [ ] Privacy page matches the network tab.

### 11.4 Launch day extras (v1.0 only)

| Step | Detail |
|---|---|
| Soft launch | Share with the 5 usability testers first (doc 19 Section 13) and fix issues |
| Profiles | Add the site to LinkedIn, GitHub profile, repository READMEs, and the CV |
| Search | Submit the sitemap. Request indexing for Home |
| Announcement | Short LinkedIn post linking a case study (not only the home page) |
| Watch | Check uptime, form delivery, and search console daily for the first week |

---

## 12. Rollback and Incident Response

### 12.1 Rollback

| Method | When | Time |
|---|---|---|
| **Host rollback**: promote the previous successful deployment in the hosting dashboard | Fastest. First choice for any broken release | Minutes |
| **Git revert**: revert the merge commit on `main` and let the pipeline redeploy | When you want history to show the fix | About one pipeline run |
| **Content-only fix**: correct the content file and merge | For wrong text, not broken behaviour | One pipeline run |

Practice: **do one rollback drill before launch** (doc 19 Section 17). Write down the exact clicks the first time.

### 12.2 Incident severity (links to doc 19 Section 15)

| Severity | Example | Action |
|---|---|---|
| Blocker | Site down, contact form broken, CV missing, private data exposed | Roll back immediately. Fix. Add a test. |
| High | Accessibility regression, budget breach on production, wrong content | Fix in the next deploy, same day if possible |
| Medium / Low | Minor visual bug | Backlog (doc 24) |

### 12.3 Incident steps

1. **Detect** (alert, user report, or check).
2. **Contain**: roll back. If private data is exposed, remove it at once, rotate any exposed secrets, and request cache purge.
3. **Diagnose** with logs, the failed deployment, and recent merges.
4. **Fix** in a branch with a test that would have caught it.
5. **Review**: write three lines in `docs/decisions/` or the changelog: what happened, why, what changed.

### 12.4 Private data exposure (special case)

| Step | Action |
|---|---|
| 1 | Remove the data from the repo and from the deployed output. |
| 2 | Purge the CDN cache. |
| 3 | Remember Git history keeps old commits. If a secret or private file was committed, rotate the secret and, if needed, rewrite history or recreate the repository. |
| 4 | Check search engine caches and request removal if indexed. |
| 5 | Add a content-scan rule so it cannot happen again. |

---

## 13. Backups and Disaster Recovery

| Asset | Where it lives | Backup |
|---|---|---|
| Code and content | GitHub | The repo is the source of truth. Keep a periodic local clone or mirror. |
| CV PDF | Repo (`public/Fahim_CV.pdf`) | Master copy in a personal cloud folder |
| Original photos and screenshots | Personal storage | Repo holds optimised versions only |
| Domain | Registrar | Auto-renew, 2FA, recovery email, renewal date in calendar |
| Secrets | Host and GitHub secret stores | Keep a record of **which** secrets exist (names and where), never the values in the repo. Store values in a password manager. |
| Analytics data | Analytics provider | Optional periodic export |
| Email | Email provider | Fahim's own account policy |

**Recovery plan if the host disappears:** the output is static files plus one function. Create a project on another host (Netlify, Vercel, or similar), connect the repository, re-add the environment variables, adapt the headers and redirects files and the function adapter, point DNS, and verify with the post-deploy checklist. Estimated effort: a few hours. (Check the new host's free-tier terms; see the Vercel note in ADR-006.)

---

## 14. Cost and Limits

| Item | Expected cost | Watch |
|---|---|---|
| Hosting and functions | Free tier | Request and build-minute limits (check current numbers) |
| Domain | Small yearly fee | Renewal date |
| Email service | Free tier | Monthly send limit and sender verification |
| Analytics | Free tier or small fee | Event limits |
| GitHub Actions | Free for public repositories | Minutes if the repository becomes private |
| AI (v1.1) | **Hard monthly spend cap** | NFR-COST-03 |

Rule: set billing alerts on any service that could charge. Never put a card on a service without a spend cap.

---

## 15. Maintenance Schedule

| Frequency | Task |
|---|---|
| Weekly | Review the automated dependency update PRs. Check the link-check result. Glance at uptime and form delivery |
| Monthly | Run the production checklist (Section 11.3). Refresh the status line and CV date. Review analytics for CV downloads and contact submissions |
| Each semester | Review skill levels, add new projects, update the timeline |
| Yearly | Renew the domain. Review the Privacy page and bios. Rotate secrets. Review free-tier terms of every service |
| After any tool change (form, analytics, hosting) | Update the Privacy page **before** shipping (doc 10_07) |

---

## 16. Go-Live Readiness Gate

All must be true before the first production launch.

- [ ] Documents 01 to 25 approved. All **TBC** items resolved (doc 02, 13).
- [ ] 3+ case studies, tech CV, photo, and real copy in place. No placeholders (PRD launch rule).
- [ ] All CI gates green on the release commit.
- [ ] Production variables set. Preview and production recipients differ.
- [ ] Domain, HTTPS, redirects, 404 status, and headers verified.
- [ ] Contact form tested end to end on production.
- [ ] Analytics events verified. Privacy page matches reality.
- [ ] Rollback drill completed once.
- [ ] Uptime monitor and failure alerts active.
- [ ] Usability test fixes applied (doc 19 Section 13).
- [ ] Search console verified and sitemap submitted.

---

## 17. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Strict CSP breaks islands in production | Filters, form, or terminal fail | Test headers in preview. Header test in CI. Record the solution |
| Email domain not verified, messages go to spam | Lost enquiries | Verify SPF, DKIM, and DMARC early. Test inbox placement. Keep the email fallback |
| Host policy or pricing changes | Surprise cost or limits | Portable output, exit plan (Section 13), yearly review |
| Secret leaked in commit or chat | Abuse or cost | Secret scan, rotate immediately, scoped tokens |
| Deploy token over-privileged | Wider blast radius | Least-privilege token, stored only as a GitHub secret |
| Preview URLs indexed | Duplicate content | `noindex` on previews |
| Forgetting domain renewal | Site disappears | Auto-renew and calendar reminder |
| Contact failures go unnoticed | Missed opportunities | Failure alerts and monthly test |

---

## 18. Acceptance Criteria (Document Level)

- [ ] A new person can deploy the site by following Sections 3 to 9.
- [ ] Every environment variable has a purpose, an owner, and separate preview and production values.
- [ ] Every deployment is gated by the checks in doc 19.
- [ ] Rollback is documented and has been practised once.
- [ ] Every redirect from doc 09 and every header from doc 06 has an owner here.
- [ ] No secret value appears in any document or file in the repo.

## 19. Open Items

1. Confirm who deploys production: GitHub Actions (recommended) or the host's Git integration.
2. Choose the email service and verify the sender domain.
3. Choose the analytics tool and confirm what it collects.
4. Choose and buy the domain name.
5. Choose the uptime monitor.

## 20. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
