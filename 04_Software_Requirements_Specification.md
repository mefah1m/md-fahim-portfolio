# 04 — Software Requirements Specification (SRS)

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 04_Software_Requirements_Specification.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 01, 02, 03 |
| Feeds | 05 Functional Req, 06 Non-Functional Req, 17 Architecture |
| Standard | Loosely based on IEEE 830 / ISO 29148 |

> **Purpose:** the technical contract. It says what the system must do and which rules it must obey, in testable language. It does **not** pick frameworks (that is doc 17).

---

## 1. Introduction

### 1.1 Purpose
Define the software requirements for the Fahim Portfolio Website (v1.0), so a developer can build and test it without asking questions.

### 1.2 Scope
A public, content-driven website with a Command Prompt theme. It shows profile, skills, projects, experience, and offers contact and CV download. Optional terminal widget. AI assistant is planned for v1.1.

### 1.3 Definitions

| Term | Meaning |
|---|---|
| Visitor | Anyone browsing the site. |
| Owner | Fahim, the only content editor. |
| Content entry | One item of data (project, skill, etc.). |
| Terminal widget | Interactive command-line overlay (F-16). |
| Requirement keywords | **MUST** = mandatory, **SHOULD** = strongly recommended, **MAY** = optional. |

### 1.4 References
Docs 01 – 03 in this package. WCAG 2.2, Core Web Vitals, HTML Living Standard.

---

## 2. Overall Description

### 2.1 Product Perspective

```mermaid
flowchart LR
    V[Visitor<br/>browser] --> W[Portfolio Website]
    O[Owner] -->|edits content files, deploys| W
    W --> F[Form delivery service]
    F --> M[Owner email]
    W --> A[Analytics service]
    W -.v1.1.-> AI[AI model API via proxy]
    W --> G[GitHub links / live demos]
```

### 2.2 Product Functions (Summary)
1. Present profile and positioning.
2. List and detail projects with filtering.
3. Show skills and timeline.
4. Accept contact messages.
5. Offer CV download.
6. Offer a terminal-style interaction layer.
7. Support dark and light themes.
8. Track key interactions anonymously.

### 2.3 User Classes

| Class | Technical level | Notes |
|---|---|---|
| Recruiter | Low–medium | Needs speed and clarity. |
| Engineer | High | Inspects depth and quality. |
| Client | Low | Needs trust and easy contact. |
| Owner | High | Updates content, no admin UI in v1. |

### 2.4 Operating Environment

| Item | Requirement |
|---|---|
| Browsers | Latest 2 versions of Chrome, Edge, Firefox, Safari (desktop and mobile). |
| Devices | Phones (320 px wide and up), tablets, laptops, large desktops. |
| Network | Must work acceptably on slow 4G. |
| JavaScript | Core content MUST be readable without JavaScript. Interactive features need it. |
| Hosting | Static or edge hosting with HTTPS (decided in doc 17 and 20). |

### 2.5 Constraints

| ID | Constraint |
|---|---|
| C-01 | Single developer plus GitHub Copilot. |
| C-02 | Free or near-free hosting and tooling. |
| C-03 | No custom always-on server in v1. |
| C-04 | No user accounts. |
| C-05 | All content in version control. |
| C-06 | English only. |

### 2.6 Assumptions and Dependencies
See doc 03, Sections 12 and 13. The site depends on a form delivery service and an analytics service chosen in doc 17.

---

## 3. System Features and Requirements

> Each requirement has a unique ID, a priority, and a source feature from the PRD. Detailed behaviour and acceptance criteria are in doc 05.

### 3.1 Presentation and Navigation

| ID | Requirement | Priority | PRD |
|---|---|---|---|
| SRS-001 | The system MUST render a landing page with name, role line, location, status, and CTAs. | Must | F-01 |
| SRS-002 | The system MUST provide persistent primary navigation on all pages. | Must | F-02 |
| SRS-003 | The system MUST indicate the current page or section in navigation. | Must | F-02 |
| SRS-004 | The system MUST provide a skip-to-content link. | Must | F-13 |
| SRS-005 | The system MUST provide a custom 404 page with a path back home. | Must | F-15 |
| SRS-006 | The system SHOULD show a terminal-style path label per page. | Should | F-02 |

### 3.2 Content Display

| ID | Requirement | Priority | PRD |
|---|---|---|---|
| SRS-010 | The system MUST present an About section with bio and photo. | Must | F-03 |
| SRS-011 | The system MUST present skills grouped by category with levels Learning, Comfortable, Strong. | Must | F-04 |
| SRS-012 | The system MUST present a projects grid built from content data. | Must | F-05 |
| SRS-013 | The system MUST filter projects by tech tag and project type without a full page reload. | Must | F-05 |
| SRS-014 | The system MUST generate one detail page per project from content data. | Must | F-06 |
| SRS-015 | The system MUST display each project's type label (personal, university, client). | Must | F-06 |
| SRS-016 | The system MUST present education and selected experience as a timeline. | Must | F-07 |
| SRS-017 | The system MUST NOT display data classed as private in doc 02 (address, phone, birth date, physical stats). | Must | F-03 |

### 3.3 Contact and Conversion

| ID | Requirement | Priority | PRD |
|---|---|---|---|
| SRS-020 | The system MUST provide a contact form with name, email, optional subject, message. | Must | F-08 |
| SRS-021 | The system MUST validate input on the client and again on the delivery side. | Must | F-08 |
| SRS-022 | The system MUST block bot submissions using a honeypot field and rate limiting. | Must | F-08 |
| SRS-023 | The system MUST show loading, success, and error states for the form. | Must | F-08 |
| SRS-024 | The system MUST deliver valid messages to the owner's inbox. | Must | F-08 |
| SRS-025 | The system MUST keep the user's typed text on failure so they can retry. | Must | F-08 |
| SRS-026 | The system MUST provide a one-click CV PDF download. | Must | F-09 |
| SRS-027 | The system SHOULD expose the owner's email as a copy-to-clipboard control rather than a plain scrapeable address. | Should | F-08 |
| SRS-028 | The system MUST display a short privacy notice near the form. | Must | F-08 |

### 3.4 Interaction Layer

| ID | Requirement | Priority | PRD |
|---|---|---|---|
| SRS-030 | The system SHOULD provide a terminal widget supporting `help`, `about`, `projects`, `skills`, `contact`, `cv`, `theme`, `clear`. | Should | F-16 |
| SRS-031 | The terminal widget MUST be fully keyboard operable and MUST NOT trap focus permanently. | Must | F-16 |
| SRS-032 | The terminal widget MUST respond to unknown commands with a helpful message. | Must | F-16 |
| SRS-033 | The terminal widget MUST read from the same content data as the main pages (no duplicate content). | Must | F-16 |
| SRS-034 | The system MUST NOT make any essential content or action available *only* through the terminal widget. | Must | F-16 |

### 3.5 Theming and Motion

| ID | Requirement | Priority | PRD |
|---|---|---|---|
| SRS-040 | The system MUST default to the dark terminal theme. | Must | F-10 |
| SRS-041 | The system SHOULD provide a light theme toggle and remember the choice. | Should | F-17 |
| SRS-042 | The system MUST respect the visitor's OS colour-scheme preference on first visit unless overridden. | Should | F-17 |
| SRS-043 | The system MUST disable or minimise motion when `prefers-reduced-motion` is set. | Must | F-19 |
| SRS-044 | The system MUST allow the hero typing sequence to be skipped. | Must | F-19 |

### 3.6 SEO, Analytics, and Metadata

| ID | Requirement | Priority | PRD |
|---|---|---|---|
| SRS-050 | The system MUST provide unique title and meta description per page. | Must | F-12 |
| SRS-051 | The system MUST provide Open Graph and social preview metadata. | Must | F-12 |
| SRS-052 | The system MUST publish a sitemap and robots file. | Must | F-12 |
| SRS-053 | The system MUST include structured data (Person, and CreativeWork for projects). | Should | F-12 |
| SRS-054 | The system MUST record these events: CV download, contact submit (success/fail), project open, outbound GitHub/demo click, theme change. | Must | F-14 |
| SRS-055 | The analytics tool MUST be privacy-friendly and MUST NOT collect personal data without consent. | Must | F-14 |

### 3.7 Planned Feature (v1.1)

| ID | Requirement | Priority | PRD |
|---|---|---|---|
| SRS-060 | The AI assistant MUST call the model only through a server-side proxy. API keys MUST NEVER ship to the browser. | Must (v1.1) | F-21 |
| SRS-061 | The AI assistant MUST answer only from approved profile and project content, and MUST refuse unrelated requests. | Must (v1.1) | F-21 |
| SRS-062 | The AI assistant MUST enforce rate limits and a per-message size cap. | Must (v1.1) | F-21 |
| SRS-063 | The AI assistant MUST show a clear "AI-generated" label and a fallback when unavailable. | Must (v1.1) | F-21 |

---

## 4. External Interface Requirements

### 4.1 User Interface
Governed by docs 10, 11, 12. Principles: content first, terminal flair second, consistent components, visible focus states.

### 4.2 Hardware Interface
None. Standard input: mouse, touch, keyboard.

### 4.3 Software Interfaces

| Interface | Direction | Purpose | Data |
|---|---|---|---|
| Form delivery service | Outbound | Deliver contact messages | Name, email, subject, message |
| Analytics service | Outbound | Anonymous usage events | Event name, page, non-personal metadata |
| Hosting / CDN | Inbound | Serve static assets | Files |
| Font provider or self-hosted fonts | Inbound | Typography | Font files |
| AI proxy (v1.1) | Outbound | Assistant replies | Question text, approved context |

### 4.4 Contact Form Message Contract (logical)

| Field | Type | Rules |
|---|---|---|
| name | text | Required, 2–80 chars |
| email | text | Required, valid email format |
| subject | text | Optional, up to 120 chars |
| message | text | Required, 20–2000 chars |
| website (honeypot) | text | Must be empty. If filled, silently drop. |

Responses: **success**, **validation error** (field-level messages), **rate limited**, **server error**. Each maps to a distinct UI state.

### 4.4.1 Contact Form States

```mermaid
stateDiagram-v2
    [*] --> Idle
    Idle --> Validating: submit
    Validating --> Idle: invalid (show field errors)
    Validating --> Sending: valid
    Sending --> Success: delivered
    Sending --> Error: failed / rate limited
    Error --> Idle: retry (data kept)
    Success --> Idle: send another
```

---

## 5. Data Requirements

All content is stored as structured files in the repository (no database in v1).

```mermaid
erDiagram
    SITE_CONFIG ||--o{ SOCIAL_LINK : has
    PROFILE ||--o{ SKILL_GROUP : lists
    SKILL_GROUP ||--o{ SKILL : contains
    PROFILE ||--o{ EXPERIENCE : lists
    PROFILE ||--o{ EDUCATION : lists
    PROFILE ||--o{ PROJECT : showcases
    PROJECT ||--o{ TECH_TAG : uses
    PROJECT ||--o{ PROJECT_LINK : has
```

### 5.1 Entities

| Entity | Key fields |
|---|---|
| SiteConfig | site name, tagline, default theme, accent colour token, base URL |
| Profile | display name, role line, location, status text, bio (short/medium), photo, languages |
| SocialLink | label, URL, icon |
| SkillGroup / Skill | group name, skill name, level (Learning, Comfortable, Strong) |
| Experience | role, organisation, start, end, highlights |
| Education | institution, programme, start, end, notes |
| Project | slug, title, summary, type (personal/university/client), status, featured flag, date, thumbnail, tech tags, links (repo, demo), case study sections |
| TechTag | name, category |

### 5.2 Data Rules

| ID | Rule |
|---|---|
| D-01 | Every project MUST have a unique slug. |
| D-02 | Every image MUST have alt text in its data entry. |
| D-03 | Content data MUST be validated at build time. A build fails on missing required fields. |
| D-04 | Private data (doc 02) MUST NOT exist in the repository's public content files. |
| D-05 | Dates use one consistent format and display locale (NZ English). |

### 5.3 Data Retention
- Contact messages live only in the owner's inbox. The site stores none.
- Analytics data follows the tool's retention settings, set to the shortest sensible period.

---

## 6. Quality Attributes (Summary)

Full measurable targets in **06_Non_Functional_Requirements.md**.

| Attribute | Headline requirement |
|---|---|
| Performance | LCP under 2.5 s, CLS under 0.1, INP under 200 ms |
| Accessibility | WCAG 2.2 AA, keyboard and screen reader complete |
| Security | HTTPS only, security headers, no secrets in the client |
| Privacy | No personal data collected without consent |
| SEO | Lighthouse SEO 100 |
| Maintainability | New project added by editing one content file |
| Compatibility | Latest 2 versions of major browsers |
| Reliability | Static delivery, target 99.9% availability from host |

---

## 7. Design and Implementation Constraints

| ID | Constraint |
|---|---|
| DC-01 | Follow the design system (doc 12). No ad hoc styles. |
| DC-02 | Follow coding standards (doc 21) and Copilot rules (doc 22). |
| DC-03 | Components are reusable and documented (doc 11). |
| DC-04 | No third-party script is added without a stated purpose, size check, and privacy check. |
| DC-05 | Total JavaScript per page stays inside the budget in doc 06. |

---

## 8. Traceability Matrix (Starter)

| PRD feature | SRS IDs | Later docs |
|---|---|---|
| F-01 Hero | SRS-001, 044 | 10, 11, 14 |
| F-02 Navigation | SRS-002, 003, 004, 006 | 10, 11 |
| F-03 About | SRS-010, 017 | 10 |
| F-04 Skills | SRS-011 | 10, 11 |
| F-05 / F-06 Projects | SRS-012 – 015 | 10, 11 |
| F-07 Timeline | SRS-016 | 10, 11 |
| F-08 Contact | SRS-020 – 025, 027, 028 | 05, 10, 11 |
| F-09 CV | SRS-026 | 10 |
| F-10 / F-17 Themes | SRS-040 – 042 | 12 |
| F-12 SEO | SRS-050 – 053 | 16 |
| F-14 Analytics | SRS-054, 055 | 17 |
| F-15 404 | SRS-005 | 10 |
| F-16 Terminal | SRS-030 – 034 | 11 |
| F-19 Motion safety | SRS-043, 044 | 14 |
| F-21 AI assistant | SRS-060 – 063 | 17, 25 |

---

## 9. Open Items

1. Confirm the form delivery approach once the stack is chosen (doc 17).
2. Confirm the analytics tool and its consent approach.
3. Confirm whether light theme ships in v1.0 (currently Should).

---

## 10. Acceptance Criteria (Document Level)

- [ ] Every PRD Must feature maps to at least one SRS requirement.
- [ ] Every requirement is testable.
- [ ] No requirement names a specific framework or vendor.
- [ ] Private data rules are explicit and enforced (SRS-017, D-04).

---

## 11. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
