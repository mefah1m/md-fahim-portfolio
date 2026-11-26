# 10_07 — Page Specification: Privacy

| Field | Value |
|---|---|
| Page ID | P-07 |
| URL | `/privacy` |
| Template | Legal text |
| Document | 10_Page_Specifications/10_07_Privacy.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 06 NFR (NFR-PRIV-01 to 08), 04 SRS (SRS-028, 055, Section 5.3), 09 Sitemap |

> **Important:** this page describes what the site actually does. The wording below is a **draft in plain language, not legal advice**. Fahim must confirm it against the official NZ Privacy Act 2020 guidance (privacy.org.nz) and update it whenever the form service, analytics tool, or hosting changes.

---

## 1. Purpose

Tell visitors, in plain words, what data the site collects, why, who handles it, and how to ask for access, correction, or removal. Build trust with recruiters and clients.

## 2. Business Goal

| Goal | Measure |
|---|---|
| Meet privacy expectations (NFR-PRIV-03, 06) | Page exists, linked in footer and form |
| Show professionalism to engineers and clients | Page is short, accurate, and readable |
| Avoid needing a cookie banner | Analytics stay cookieless and anonymous (NFR-PRIV-02) |

## 3. User Goal

| Persona | What they want |
|---|---|
| Rina | Quick reassurance that sending a message is safe. |
| Sam | Checks that claims match the network tab. |
| Jordan | Plain answer: what happens to my email address? |

## 4. Target Audience
All visitors, reached mainly from the footer and the contact form note.

---

## 5. Sections (in order)

| # | Section | ID | Required |
|---|---|---|---|
| 1 | Page header and last-updated date | `header` | ✅ |
| 2 | The short version | `summary` | ✅ |
| 3 | What I collect | `collect` | ✅ |
| 4 | Why and how I use it | `use` | ✅ |
| 5 | Who else handles it | `third-parties` | ✅ |
| 6 | How long I keep it | `retention` | ✅ |
| 7 | Your choices and rights | `rights` | ✅ |
| 8 | Contact for privacy questions | `contact` | ✅ |
| 9 | Changes to this page | `changes` | ✅ |

---

## 6. Components

| Component | Used in | Notes |
|---|---|---|
| SiteHeader, SiteFooter, SkipLink | Page frame | Shared |
| PageHeader | Header | `h1` "Privacy" with prompt label `~/privacy$` |
| ProseContent | Sections 2–9 | Long-text wrapper with readable font and line length |
| DataTable (simple) | Section 3 | Accessible table: what, why, where |
| CopyEmailButton | Section 8 | Shared |
| Button | CTA | Link to Contact |

---

## 7. Layout

| Rule | Detail |
|---|---|
| Container | Narrow reading column, 45–80 characters per line. |
| Template | One column at all sizes. No sidebar. |
| Headings | `h2` per section. Plain text, no prompt symbols needed. |
| Table | Scrolls inside its own container on small screens. |

```
┌──────────────────────────────────────────────┐
│ SiteHeader                                    │
├──────────────────────────────────────────────┤
│ ~/privacy$   Privacy        Updated: [date]   │
│ The short version (3 bullets)                 │
│ What I collect  [table]                       │
│ Why and how I use it                          │
│ Who else handles it                           │
│ How long I keep it                            │
│ Your choices and rights                       │
│ Questions?  [ Copy email ] [ Contact ]        │
├──────────────────────────────────────────────┤
│ SiteFooter                                    │
└──────────────────────────────────────────────┘
```

---

## 8. Content Structure (Draft Copy)

> Written in first person, simple words. **TBC** items depend on tools chosen in doc 17.

### 8.1 The short version
- I do not use cookies to track you.
- If you send a message, it goes to my email. This site does not keep a copy.
- I count visits and clicks in a way that cannot identify you.

### 8.2 What I collect

| What | When | Why | Where it goes |
|---|---|---|---|
| Name, email, subject, message | Only if you send the contact form | To reply to you | My email inbox, via the form service |
| Anonymous usage events (page views, CV downloads, theme change, clicks to project links) | When you browse | To learn what works on the site | Analytics service (**TBC** name) |
| Technical data (IP address, browser type) | Every request | To deliver the site and stop abuse | Host and form service logs, short term |
| Theme choice | If you switch theme | To remember your choice | Your own browser storage only |

I do not collect: names, emails, or message text in analytics, or any data about your device beyond basic browser and country level information from the analytics tool (**TBC**, confirm what the chosen tool collects).

### 8.3 Why and how I use it
To reply to messages, to improve the site, and to keep it secure. I do not sell your data. I do not use it for advertising.

### 8.4 Who else handles it

| Service | Role | Notes |
|---|---|---|
| Hosting provider (**TBC**) | Serves the site | Logs requests for security and reliability |
| Form delivery service (**TBC**) | Sends your message to my email | Processes your name, email, and message to deliver it |
| Analytics provider (**TBC**) | Anonymous usage counts | No cookies, no personal data |
| Email provider (**TBC**) | Holds the message after delivery | Governed by my own account |

Some of these services may process data outside New Zealand. (**TBC**, confirm regions.)

### 8.5 How long I keep it
Contact messages stay in my inbox until I delete them. I aim to delete enquiries that did not lead anywhere after 12 months (**TBC**). Analytics data is kept for the shortest period the tool allows (**TBC**). Host and form logs are kept short term.

### 8.6 Your choices and rights
You can ask me to show you, correct, or delete the information you sent me. Email me or use the contact form and say what you need. I will reply within 20 working days (**TBC**, confirm against Privacy Act 2020 guidance). If you are unhappy, you can contact the Office of the Privacy Commissioner in New Zealand.

### 8.7 Contact for privacy questions
Copy email button plus a link to `/contact`.

### 8.8 Changes
This page shows the date it was last changed. Material changes are noted at the top for 30 days.

---

## 9. Navigation

| Element | Behaviour |
|---|---|
| Footer "Privacy" | Only entry in nav (not in header) |
| Form link | Contact form privacy note links here |
| Path label | `~/privacy$` (decorative) |
| In-page links | Section anchors via plain `#hash` |
| Keyboard | Skip link, header, headings in order |

## 10. Call-to-Actions

| CTA | Type | Target | Event |
|---|---|---|---|
| Copy email | Secondary | Clipboard | — |
| Contact | Link | `/contact` | — |

Only one low-key CTA. This is a trust page, not a conversion page.

---

## 11. Responsive Behaviour

| Viewport | Behaviour |
|---|---|
| Mobile < 640 px | Single column. Table becomes stacked rows with visible labels, or scrolls inside its container. |
| Tablet and desktop | Reading column centred, up to about 720 px. |

No horizontal page scroll at 320 px.

## 12. Accessibility Requirements

| Area | Requirement |
|---|---|
| Structure | One `h1`, `h2` per section, lists for bullets. |
| Table | Real `table` with `caption`, `th` scope. Not a div grid. |
| Reading | Body ≥ 16 px, line height ≥ 1.5, line length 45–80 characters. |
| Language | Plain language. Short sentences. No legalese. |
| Links | Descriptive link text. |
| Focus and contrast | Standard rules from doc 12. |

## 13. SEO Requirements

| Item | Value |
|---|---|
| Title | `Privacy | Fahim` |
| Meta description | `How this site handles your data: no tracking cookies, messages go to Fahim's inbox only.` |
| Canonical | `/privacy` |
| Indexing | Index, low priority in sitemap (0.2) |
| Structured data | `WebPage` only |

## 14. Performance Requirements

Static HTML only. Zero JavaScript beyond the shared shell. Text-only page, so LCP is the `h1`.

## 15. States and Edge Cases

| Situation | Behaviour |
|---|---|
| Tool changes (new analytics or form service) | Page must be updated **before** the change ships. Added to the release checklist (doc 20). |
| Page out of date | A yearly review reminder is part of the maintenance checklist. |
| Print | Clean, light, no navigation. |

## 16. Acceptance Criteria

| # | Criterion |
|---|---|
| AC-1 | *Given* I open `/privacy`, *then* I see the short version first and the full sections below, in plain language. |
| AC-2 | *Given* I read the "What I collect" table, *then* every data item matches what the site actually sends (verified by a network inspection before launch). |
| AC-3 | *Given* the contact form, *then* its privacy note links to this page. |
| AC-4 | *Given* the footer on every page, *then* a Privacy link is present. |
| AC-5 | *Given* any **TBC** marker remains, *then* the build or release checklist blocks launch. |
| AC-6 | *Given* a screen reader, *then* the table is read with headers and caption. |
| AC-7 | *Given* Lighthouse on mobile, *then* Performance ≥ 90, Accessibility = 100, SEO = 100. |
| AC-8 | *Given* the page, *then* a last-updated date is visible and matches the content file. |

## 17. Future Improvements

| Idea | Version |
|---|---|
| AI assistant section (what is sent to the model, retention) | v1.1 (required before launch of F-21) |
| Consent banner, only if a non-cookieless tool is added | If needed |
| Terms of use for the site | Backlog |

## 18. Open Items

1. Choose the form, analytics, and hosting providers (doc 17), then fill every **TBC**.
2. Confirm retention periods.
3. Review the final text against Office of the Privacy Commissioner guidance.

## 19. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
