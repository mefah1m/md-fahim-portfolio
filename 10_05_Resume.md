# 10_05 — Page Specification: Resume

| Field | Value |
|---|---|
| Page ID | P-05 |
| URL | `/resume` (`/cv` redirects here) |
| Template | Content + download |
| Document | 10_Page_Specifications/10_05_Resume.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 02 Profile (Sections 4–6), 03 PRD (F-07, F-09), 05 FR (FR-TIME, FR-CV), 08 Journey (Rina), 09 Sitemap |

> Component names are defined in `11_Component_Specifications/`. Breakpoints follow doc 15.

---

## 1. Purpose

Give recruiters the fastest route to the CV and a scannable, web version of the same facts. This is the page Rina forwards to a hiring manager. It must also print cleanly.

## 2. Business Goal

| Goal | Measure |
|---|---|
| Convert recruiters | `cv_download` per month |
| Reduce friction for shortlisting | Time from landing to CV click ≤ 10 s |
| Keep CV and site facts identical | One source of truth (content data), checked in review |
| Support offline sharing | Print view passes the print checklist (Section 12) |

## 3. User Goal

| Persona | What they want |
|---|---|
| Rina | Download the CV, check education and availability, share the link. |
| Sam | Confirm dates and skills match what the projects claim. |
| Jordan | Rarely visits. Wants proof Fahim is reliable. Reads Experience. |
| Casey | Reads the education path. |

## 4. Target Audience
Primary: recruiters and hiring managers. Secondary: engineering leads. Tertiary: clients and peers.

---

## 5. Sections (in order)

| # | Section | ID | Purpose | Required |
|---|---|---|---|---|
| 1 | Page header | `header` | `h1`, prompt label, last-updated date | ✅ |
| 2 | Summary + download | `summary` | One-paragraph pitch, **Download CV** button | ✅ |
| 3 | Education | `education` | Degrees, newest first | ✅ |
| 4 | Experience | `experience` | Selected, site-safe roles only | ✅ |
| 5 | Skills (compact) | `skills` | Grouped list with level text | ✅ |
| 6 | Languages | `languages` | English, Bengali, Hindi, Urdu | ✅ |
| 7 | Closing CTA | `cta` | Contact and email copy | ✅ |

The timeline filter (All / Education / Experience, FR-TIME-03) sits above Sections 3–4 on desktop, and is hidden if the viewport is under 640 px to keep the page short.

---

## 6. Components

| Component | Used in | Notes |
|---|---|---|
| SiteHeader, SiteFooter, SkipLink | Page frame | Shared |
| PageHeader | Header | `h1` "Resume" with prompt label `~/resume$` |
| CVDownloadButton | Summary, CTA | Shows file size and updated date (FR-CV-02) |
| TerminalWindow | Summary | Window card around the summary |
| Timeline, TimelineItem | Education, Experience | Semantic ordered list (FR-TIME-06) |
| TimelineFilter | Above timeline | Toggle buttons, `aria-pressed` |
| SkillGroupCard (compact variant), SkillChip | Skills | Text-only compact list |
| LanguageList | Languages | Shared with About |
| CopyEmailButton | CTA, error fallback | Shared |
| CTABanner, Button | Closing | Shared |
| ScrollReveal | Sections 3–6 | Doc 14 rules |

---

## 7. Layout

### 7.1 Desktop wireframe (≥ 1024 px)

```
┌──────────────────────────────────────────────────────────────┐
│ SiteHeader                                                    │
├──────────────────────────────────────────────────────────────┤
│ ~/resume$                                                     │
│ Resume                                    (h1)                │
│ ┌─ summary.txt ─────────────────────────────────────┐         │
│ │ Short paragraph.                                   │         │
│ │ [ Download CV (PDF) ]  PDF · 120 KB · Updated Nov 2026 │     │
│ └────────────────────────────────────────────────────┘         │
├───────────────────────────────┬──────────────────────────────┤
│ Education & Experience        │ Skills (compact)              │
│ [All][Education][Experience]  │ Frontend: ...                 │
│ ● 2026 — Present  BIT, AIS    │ Backend: ...                  │
│ ● 2026  Bootcamp              │ ...                           │
│ ● 2026 — Present  Costco      │ Languages                     │
│ ...                           │ English · Bengali · ...       │
├───────────────────────────────┴──────────────────────────────┤
│ Questions? [ Contact ]  [ Copy email ]                        │
│ SiteFooter                                                    │
└──────────────────────────────────────────────────────────────┘
```

### 7.2 Layout rules

| Rule | Detail |
|---|---|
| Columns | Desktop: timeline (about 60%) and sidebar (about 40%). Tablet and mobile: single column in the order of Section 5. |
| Download button | Appears twice: in the summary and in the closing CTA. Same component, same event. |
| Timeline | Vertical rule on the left. Dots are decorative. Newest first. |
| Line length | 45–80 characters for highlight text. |

---

## 8. Content Structure

> Draft copy. Fahim confirms. Follow voice rules in doc 02, Section 9.

### 8.1 Header and summary

| Element | Content |
|---|---|
| `h1` | `Resume` |
| Summary (about 50 words) | *Bachelor of IT student in Auckland, expected 2028. I build full stack web apps and I am learning to add AI to them. I have customer-facing work experience and a systems view from databases, networking, and testing.* |
| Updated line | `Updated Nov 2026` (from the CV file's date in content data) |

### 8.2 Education (from doc 02, Section 4)

| Title | Place | Dates | Highlights |
|---|---|---|---|
| Bachelor of Information Technology | Auckland Institute of Studies (AIS) | 2026 – Present (exp. 2028) | Databases, networking, software testing, requirements modelling. |
| Computer Science and Engineering | Daffodil International University, Dhaka | Earlier study | 78 credit hours completed. About 75 credits cross-credited to AIS. |
| Full-stack web bootcamp | **TBC** (name and provider) | 2026 | **TBC** wording (doc 02, Section 11). |

### 8.3 Experience (site-safe list from doc 02, Section 6)

| Role | Organisation | Dates | Highlight lines |
|---|---|---|---|
| Sales Advisor / Product Demonstrator (casual) | Costco Wholesale, Westgate | 2026 – Present | Presents products to customers daily. Explains features in plain language. |
| Retail and catering | Eden Park, Auckland | 2026 | Worked large events under time pressure. Team coordination. |
| Event support | Boisakhi Mela Auckland | May 2026 | Helped run a community event. |
| Retail sales | Daffodil International University Shop, Dhaka | 2024 – 2025 | Sales, stock handling, customer service. |
| Volunteer fundraiser | 2024 Bangladesh flood relief | 2024 | Raised funds for relief. |

CV-only items (security, labour, kitchen) have `cvOnly: true` in data and never render here (FR-TIME-05). Fahim may overrule this.

### 8.4 Skills and languages
Compact grouped list. Each skill shows name plus level text. Legend: Learning, Comfortable, Strong. Languages: English, Bengali, Hindi, Urdu.

### 8.5 Closing CTA
`Want to talk?` Buttons: **Contact** (primary), **Copy email** (secondary).

---

## 9. Navigation

| Element | Behaviour |
|---|---|
| Header "Resume" | Active, `aria-current="page"` |
| Path label | `~/resume$` (decorative, hidden from assistive tech) |
| Redirect | `/cv` permanently redirects to `/resume` |
| Direct file | `/Fahim_CV.pdf` stays a fixed URL |
| Keyboard | Skip link, header, download button, filter, timeline, skills, CTA |

---

## 10. Call-to-Actions

| CTA | Type | Target | Event |
|---|---|---|---|
| Download CV (summary) | Primary | `/Fahim_CV.pdf` | `cv_download` |
| Contact (closing) | Primary | `/contact` | — |
| Download CV (closing) | Secondary | `/Fahim_CV.pdf` | `cv_download` |
| Copy email | Secondary | Clipboard | — |
| Timeline filter | Toggle | In page | — |

Rule: one primary button per viewport area. In the closing block, **Contact** is primary and the CV is secondary.

---

## 11. Responsive Behaviour

| Viewport | Behaviour |
|---|---|
| Mobile < 640 px | Single column. Download button is full width and visible without scrolling at 320 px. Timeline filter hidden. Skills stack as groups. |
| Tablet 640–1023 px | Single column with wider text. Skills in two columns. |
| Desktop ≥ 1024 px | Two columns as in the wireframe. |
| Wide ≥ 1440 px | Content stays within the max width. |

No horizontal scroll at 320 px. Touch targets at least 44 × 44 px.

---

## 12. Print Behaviour (NFR-COMP-06)

| Rule | Detail |
|---|---|
| Theme | Print uses a light, ink-friendly look regardless of the chosen theme. |
| Hidden when printing | Header navigation, terminal button, theme toggle, filters, CTAs, decorative effects. |
| Shown when printing | `h1`, summary, education, experience, skills, languages, site URL in the footer. |
| Page breaks | No timeline item is split across pages. |
| Links | Show the destination in brackets for external links. |
| Length | Fits on two A4 pages at most. |

---

## 13. Accessibility Requirements

| Area | Requirement |
|---|---|
| Structure | One `h1`. Sections are `h2`. Timeline is an ordered list. |
| Download button | Link with `download` semantics. Name includes file type and size: "Download CV, PDF, 120 KB". |
| Filter | Toggle buttons with `aria-pressed`. Count change announced via a polite live region. |
| Dates | Machine-readable date elements with visible NZ-format text. |
| Level labels | Text, not colour only (NFR-A11Y-12). |
| Decorative | Timeline dots and connectors are `aria-hidden`. |
| Focus | Visible ring on all controls (3:1 minimum). |
| Contrast | Meets doc 12 rules in both themes. |

---

## 14. SEO Requirements

| Item | Value |
|---|---|
| Title | `Resume | Fahim, Full Stack Developer in Training` |
| Meta description | `Education, experience, and skills of Fahim, an Auckland IT student. Download his CV as a PDF.` |
| Canonical | `/resume` |
| Structured data | `ProfilePage` with `Person` (education via `alumniOf`, languages via `knowsLanguage`). No private data. |
| Indexing | Index, follow |
| PDF | Not indexed as a landing page. Metadata stripped of personal data (NFR-PRIV-04). |

---

## 15. Performance Requirements

| Item | Requirement |
|---|---|
| LCP element | The `h1` or summary text. No images on this page. |
| JavaScript | Only the timeline filter (small island). Everything else renders as static HTML. |
| Layout | Reserve space for the download button text so file size loading never shifts layout. File size and date are build-time values. |
| Budgets | Doc 06 budgets. |

---

## 16. States and Edge Cases

| Situation | Behaviour |
|---|---|
| CV file missing | Build fails (doc 19). At runtime: error message with email copy button (FR-CV-04). |
| JavaScript off | Full timeline visible, filter hidden, download works. |
| Filter returns nothing | Not possible with real data. If it happens, show the empty state from doc 11. |
| Current role | End date shows "Present" (FR-TIME-04). |
| Very long titles | Wrap cleanly. |
| Reduced motion | No reveal animation. |

---

## 17. Acceptance Criteria

| # | Criterion |
|---|---|
| AC-1 | *Given* I open `/resume`, *then* the Download CV button is visible without scrolling at 320 px and 1280 px. |
| AC-2 | *Given* I click Download CV, *then* `Fahim_CV.pdf` downloads and `cv_download` is recorded with `source=resume`. |
| AC-3 | *Given* the button label, *then* it shows file size and updated month from build-time data. |
| AC-4 | *Given* I open `/cv`, *then* I land on `/resume` with a permanent redirect. |
| AC-5 | *Given* an item is marked CV-only, *then* it does not appear in the page or the page source. |
| AC-6 | *Given* I choose "Education" in the filter, *then* only education items show and the count is announced. |
| AC-7 | *Given* I print the page, *then* the print checklist in Section 12 passes. |
| AC-8 | *Given* JavaScript is off, *then* all content and the download link work. |
| AC-9 | *Given* I run Lighthouse on mobile, *then* Performance ≥ 90, Accessibility = 100, SEO = 100. |
| AC-10 | *Given* I scan the page and the PDF metadata, *then* no private data from doc 02 appears. |

---

## 18. Future Improvements

| Idea | Version |
|---|---|
| Role-specific CV variants (internship, freelance) | v1.2 |
| "Download as JSON Resume" for developers | Backlog |
| LinkedIn import check | Backlog |

---

## 19. Open Items

1. Confirm bootcamp name and wording.
2. Confirm which experience entries are public.
3. Provide the tech-focused CV PDF.

---

## 20. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
