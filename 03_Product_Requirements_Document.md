# 03 — Product Requirements Document (PRD)

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 03_Product_Requirements_Document.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 01_Project_Overview.md, 02_Personal_Profile.md |
| Feeds | 04 SRS, 05 Functional Req, 06 Non-Functional Req, 07 – 11 |

> **Purpose:** define *what* the product must do and *why*, with priorities. Technical *how* lives in docs 04 and 17.

---

## 1. Product Summary

| Item | Detail |
|---|---|
| Product | Single-owner personal portfolio site |
| Theme | Command Prompt (terminal) |
| Owner | Fahim |
| Primary users | Recruiters, hiring engineers, freelance clients |
| Core promise | In under 2 minutes, a visitor knows who Fahim is, sees real proof, and can contact him or get his CV. |
| Type | Static-first, content-driven web app with light interactivity |

---

## 2. Problem and Opportunity

| Problem | Opportunity |
|---|---|
| Student CVs blend together. | A memorable terminal-style site makes Fahim stick in memory. |
| Recruiters spend seconds per candidate. | Clear structure and fast load put proof up front. |
| Projects are scattered across repos. | One curated hub with case studies. |
| Non-tech job history hides tech ability. | Controlled storytelling (see doc 02). |

---

## 3. Goals and Non-Goals

### Goals
| ID | Goal | Metric |
|---|---|---|
| G1 | Convert visitors into contacts or CV downloads | 5%+ of visits click CV or contact |
| G2 | Prove technical ability | 3+ real project case studies live |
| G3 | Feel memorable and premium | Positive feedback from 5+ reviewers |
| G4 | Perform and be accessible | Lighthouse targets in doc 01 |
| G5 | Be easy to update | New project added in under 15 minutes |

### Non-goals (v1.0)
- Blog or CMS
- User login or dashboards
- Payments
- Multi-language
- Custom server backend (serverless only if needed)

---

## 4. Users (Summary)

Full detail in **07_User_Personas.md**.

| Persona | Need | Time budget |
|---|---|---|
| Rina, recruiter | Fit check, CV, contact | 60–120 s |
| Sam, engineering lead | Code quality, depth, decisions | 5–10 min |
| Jordan, freelance client | Past work, trust, quick contact | 2–5 min |
| Casey, peer or lecturer | Story and learning | 3–5 min |

---

## 5. Scope and Prioritisation (MoSCoW)

| ID | Feature | Priority | Release |
|---|---|---|---|
| F-01 | Terminal-themed hero with typing intro | Must | v1.0 |
| F-02 | Sticky navigation (menu + terminal path style) | Must | v1.0 |
| F-03 | About section / page | Must | v1.0 |
| F-04 | Skills showcase | Must | v1.0 |
| F-05 | Projects grid with filters | Must | v1.0 |
| F-06 | Project case study pages | Must | v1.0 |
| F-07 | Experience and education timeline | Must | v1.0 |
| F-08 | Contact form with validation and spam protection | Must | v1.0 |
| F-09 | CV download (PDF) | Must | v1.0 |
| F-10 | Dark theme (default terminal look) | Must | v1.0 |
| F-11 | Responsive layout, mobile first | Must | v1.0 |
| F-12 | SEO, meta tags, sitemap, social cards | Must | v1.0 |
| F-13 | Accessibility baseline (WCAG 2.2 AA) | Must | v1.0 |
| F-14 | Analytics (privacy-friendly) | Must | v1.0 |
| F-15 | Custom 404 page (terminal "command not found") | Must | v1.0 |
| F-16 | Interactive terminal widget (`help`, `projects`, `contact`) | Should | v1.0 |
| F-17 | Light theme toggle | Should | v1.0 |
| F-18 | Scroll and page animations | Should | v1.0 |
| F-19 | Reduced-motion and skip-intro support | Must | v1.0 |
| F-20 | Easter eggs (`sudo hire fahim`, Konami code) | Could | v1.1 |
| F-21 | "Ask Fahim" AI assistant | Should | v1.1 |
| F-22 | Testimonials / recommendations | Could | v1.2 |
| F-23 | Blog | Won't (v1) | Future |
| F-24 | Multi-language | Won't (v1) | Future |

### Key product decisions

| Decision | Why |
|---|---|
| **Terminal widget is Should, not Must.** | Not every visitor wants to type commands. The site must work with normal clicks alone. |
| **AI assistant moves to v1.1.** | It needs a secure API proxy, rate limits, cost control, and safety rules. Ship a solid v1 first. |
| **Dark theme is default, light is optional.** | Terminals are dark. A light "paper terminal" variant is a bonus. |
| **No heavy backend.** | Less to host, less to break, cheaper. A form service or serverless function covers contact. |
| **Content-first rule.** | Terminal flair never hides information. Every fact is reachable via normal menu and plain text. |

---

## 6. User Stories

| ID | As a… | I want to… | So that… | Priority |
|---|---|---|---|---|
| US-01 | Recruiter | see name, role, and location instantly | I know if this is relevant | Must |
| US-02 | Recruiter | download a CV in one click | I can share it with my team | Must |
| US-03 | Recruiter | skim skills grouped by area | I can match them to the role | Must |
| US-04 | Engineer | open a project and read problem, approach, stack, result | I can judge thinking quality | Must |
| US-05 | Engineer | jump to GitHub and the live demo | I can inspect the code | Must |
| US-06 | Client | see past work and how it solved a problem | I can trust Fahim with mine | Must |
| US-07 | Any visitor | send a message without leaving the site | contacting is easy | Must |
| US-08 | Any visitor | use the site on my phone | I can check it anywhere | Must |
| US-09 | Keyboard user | navigate everything without a mouse | the site is usable for me | Must |
| US-10 | Screen reader user | hear meaningful structure and labels | I get the same content | Must |
| US-11 | Motion-sensitive user | turn off animations | I stay comfortable | Must |
| US-12 | Curious visitor | type commands in a terminal | the site feels fun and unique | Should |
| US-13 | Visitor | switch between dark and light | I read comfortably | Should |
| US-14 | Visitor | filter projects by tech or type | I find relevant work fast | Must |
| US-15 | Owner | add a project by editing one data file | updates are quick | Must |
| US-16 | Visitor | ask an AI about Fahim's background | I get fast answers | Should (v1.1) |

---

## 7. Feature Requirements (Detail)

### F-01 Hero
| Aspect | Requirement |
|---|---|
| Content | Name, role line, location, status ("open to internships and graduate roles"), two CTAs. |
| Terminal effect | Short typed sequence (`whoami`, `location`, `status`). Under 4 seconds. Skippable. |
| CTAs | Primary: *View projects*. Secondary: *Download CV*. Tertiary link: *Contact*. |
| Fallback | If JavaScript or animation is off, full text shows instantly. |

### F-02 Navigation
- Links: Home, About, Projects, Resume, Contact.
- Shows current section.
- Mobile: full-screen menu, trap focus, close on Escape.
- Optional path label that looks like `~/projects$` and updates per page.

### F-04 Skills
- Grouped cards: Frontend, Backend, Databases, AI, Networking, Testing, Tools.
- Levels use three labels only: Learning, Comfortable, Strong.
- No percentage bars.

### F-05 / F-06 Projects
- Card: title, one-line summary, tech tags, project type (personal / university / client), status, thumbnail.
- Filters: by tech tag and project type. Instant, no reload.
- Case study page template: Overview → Problem → Role → Stack → Approach → Key decisions → Result → Lessons → Links.

### F-07 Timeline
- Vertical timeline for education and selected experience (see doc 02 for what to include).
- Each entry: role, place, dates, 1–2 outcome lines.

### F-08 Contact
| Aspect | Requirement |
|---|---|
| Fields | Name, email, subject (optional), message. |
| Validation | Required fields, valid email, message length 20–2000 chars. Inline errors. |
| Spam | Honeypot field plus rate limit. CAPTCHA only if spam appears. |
| Feedback | Loading, success, and error states. Clear retry. |
| Delivery | Reaches Fahim's inbox. Delivery failure is logged. |
| Privacy | Short notice on how data is used. No data stored longer than needed. |

### F-09 CV
- One-click PDF download, tracked as an analytics event.
- File name: `Fahim_CV.pdf`.
- Must be the tech-focused CV (see doc 02).

### F-16 Terminal Widget
| Command | Result |
|---|---|
| `help` | Lists commands |
| `about` | Short bio |
| `projects` | Lists projects with links |
| `skills` | Lists skill groups |
| `contact` | Shows contact options |
| `cv` | Starts CV download |
| `theme dark|light` | Switches theme |
| `clear` | Clears output |
| Unknown | `command not found: x. Type help.` |

Rules: opens from a button or the `` ` `` key, never traps focus permanently, fully keyboard operable, announces output to screen readers, works as an *extra* not the only path.

---

## 8. Content Requirements

Detailed in **13_Content_Strategy.md**. Summary:

| Content | Minimum for launch |
|---|---|
| Hero and bio | Final text from doc 02 |
| Projects | 3 case studies (target 5) |
| Skills | All groups with honest levels |
| Timeline | Education + 3–5 key entries |
| CV | Tech-focused PDF |
| Photo | 1 professional photo |
| Contact | Working form + email |

**Launch rule:** do not launch with placeholder or lorem ipsum text.

---

## 9. Experience Requirements

| Area | Requirement |
|---|---|
| Look | Command Prompt theme: monospace UI, dark base, one glowing accent (default green), window-style cards, prompt symbols. |
| Readability | Long text uses a readable font, not pure monospace. |
| Motion | Purposeful, short, skippable. Respects `prefers-reduced-motion`. |
| Tone | Simple, human, first person. See doc 02, Section 9. |
| Consistency | One design system (doc 12). No one-off styles. |

---

## 10. Success Metrics

| Metric | Target | Tool |
|---|---|---|
| Lighthouse Performance / A11y / SEO | 90+ / 100 / 100 | Lighthouse CI |
| LCP / CLS / INP | < 2.5 s / < 0.1 / < 200 ms | Lighthouse, field data |
| CV downloads | Tracked per month | Analytics event |
| Contact form submissions | Tracked per month | Analytics event |
| Click-through from Home to a project | 30%+ | Analytics |
| Bounce on mobile | Under 55% | Analytics |
| Broken links | 0 | Link checker |

---

## 11. Release Plan

```mermaid
flowchart LR
    A[v1.0 Launch<br/>Must + core Should] --> B[v1.1<br/>AI assistant, easter eggs]
    B --> C[v1.2<br/>Testimonials, more projects]
    C --> D[Future<br/>Blog, i18n]
```

| Release | Contents | Gate |
|---|---|---|
| v1.0 | F-01 – F-19 | Definition of done in doc 01 |
| v1.1 | F-20, F-21 | AI safety and cost review |
| v1.2 | F-22 and new projects | New content ready |

---

## 12. Dependencies

| Dependency | Needed for | Owner |
|---|---|---|
| Final project list and write-ups | F-05, F-06 | Fahim |
| Tech CV (PDF) | F-09 | Fahim |
| Photo | F-03 | Fahim |
| Email delivery service | F-08 | Doc 17 decision |
| Domain name | Launch | Fahim |
| Analytics tool | F-14 | Doc 17 decision |
| AI model API and proxy | F-21 | Doc 17 decision |

---

## 13. Assumptions

- Fahim provides all content on time.
- Stack choice favours simple, popular, Copilot-friendly tools.
- Free-tier hosting is enough.
- Accent colour defaults to green unless Fahim picks another.

## 14. Risks

| Risk | Mitigation |
|---|---|
| Terminal theme hurts readability | Readable body font, strong contrast rules in doc 12. |
| Animations slow low-end phones | Performance budget, lazy loading, reduced-motion support. |
| Thin project content | Write case studies early. Ship fewer, better ones. |
| Contact spam | Honeypot, rate limit, optional CAPTCHA. |
| AI feature abuse or cost spike (v1.1) | Rate limit, token cap, no secrets in browser. |
| Scope creep | Strict MoSCoW. New ideas go to the backlog (doc 24). |

---

## 15. Out of Scope Reminders

No code, no hosting choices, and no component detail here. Those belong to docs 11, 17, and 20.

---

## 16. Open Questions

1. Confirm the project list for launch (3–5).
2. Confirm accent colour (green default).
3. Confirm AI assistant moves to v1.1.
4. Any must-have feature missing from Section 5?

---

## 17. Acceptance Criteria (Document Level)

- [ ] Every Must feature has user stories and acceptance criteria in doc 05.
- [ ] Every feature maps to a page or component in docs 10 and 11.
- [ ] Priorities are agreed by Fahim.
- [ ] No feature contradicts the non-goals.

---

## 18. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
