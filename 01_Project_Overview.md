# 01 — Project Overview

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Owner | Fahim |
| Document | 01_Project_Overview.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Phase | Planning (no code yet) |

---

## 1. Summary

A personal portfolio website that shows who Fahim is, what he can build, and how to hire him.

It is a **product**, not a brochure. It must prove skill by being fast, polished, accessible, and well engineered. The site itself is the strongest project in the portfolio.

---

## 2. Problem Statement

| Problem | Impact |
|---|---|
| Student CVs look the same. | Recruiters skim and forget. |
| GitHub repos alone are hard to scan. | Good work goes unseen. |
| Generic template portfolios feel lazy. | They signal low effort. |
| No single place links skills, projects, and contact. | Opportunities are missed. |

**The site solves this** by giving employers and clients one memorable place to judge skill, taste, and character in under two minutes.

---

## 3. Vision

> A fast, elegant, interactive portfolio that makes a recruiter think: *"I want to interview this person."*

### Mission

Turn a 60-second visit into a conversation: an interview, an internship offer, or a freelance enquiry.

---

## 4. Goals

### Business goals

| ID | Goal | Measure |
|---|---|---|
| BG-1 | Land internships and graduate software roles | Interview invites received |
| BG-2 | Attract freelance clients | Contact form enquiries |
| BG-3 | Build a professional online identity | Site ranks for "Fahim" + developer terms |
| BG-4 | Show full stack and AI integration skills | Projects with live demos and clear write-ups |

### User goals

| Visitor | Wants to… |
|---|---|
| Recruiter | Judge fit in under 2 minutes and get a CV fast. |
| Hiring engineer | Inspect real code, architecture, and decisions. |
| Freelance client | See past work and contact quickly. |
| Peer or lecturer | Learn about projects and journey. |

### Product goals

- Be **memorable**: a distinct visual identity, not a template.
- Be **fast**: loads quickly on average mobile networks.
- Be **accessible**: usable by everyone.
- Be **maintainable**: easy to update with new projects.
- Be **Copilot-buildable**: every spec is clear enough to generate code from.

---

## 5. Target Audience

| Priority | Audience | Notes |
|---|---|---|
| Primary | Recruiters and hiring managers (Auckland / NZ tech) | Skim fast, want proof and a CV. |
| Primary | Engineering leads | Want depth: code, stack, decisions. |
| Secondary | Freelance clients and small businesses | Want results, process, easy contact. |
| Tertiary | Lecturers, peers, community | Want story and learning journey. |

Full detail comes in **07_User_Personas.md**.

---

## 6. Scope

### In scope (v1.0)

- Home page with hero, intro, featured work
- About page (story, skills, education)
- Projects listing and individual project case studies
- Skills / tech stack showcase
- Experience and education timeline
- Contact page with working form
- CV download
- Dark and light mode
- Interactive animations and micro-interactions
- SEO, analytics, performance, and accessibility foundations
- Responsive design from small phones to large desktops
- Deployment with CI/CD

### Out of scope (v1.0)

| Item | Reason |
|---|---|
| Blog / CMS | Moves to future enhancements. Keeps v1 focused. |
| User accounts / login | Not needed for a portfolio. |
| E-commerce or payments | Not relevant. |
| Multi-language support | English only for v1. |
| Custom backend server | Use a lightweight form service or serverless function. |

> **Decision:** keep v1 small and polished. A finished focused site beats a half-built big one.

---

## 7. Key Features

| # | Feature | Why it matters |
|---|---|---|
| 1 | Interactive hero with strong first impression | Recruiters decide in seconds. |
| 2 | Project case studies (problem → solution → result) | Shows thinking, not just screenshots. |
| 3 | Live demo and GitHub links per project | Proof of real work. |
| 4 | Skills showcase grouped by area | Quick scan of stack fit. |
| 5 | Timeline of education and experience | Tells the story clearly. |
| 6 | One-click CV download | Removes friction for recruiters. |
| 7 | Contact form with validation | Turns visits into conversations. |
| 8 | Dark / light theme | Modern expectation, shows polish. |
| 9 | Smooth page and scroll animations | Premium feel. |
| 10 | AI-flavoured touch (e.g. assistant or smart project search) | Backs the full stack + AI integration goal. Exact scope decided in the PRD. |

---

## 8. Brand and Experience Direction

**Chosen theme: Command Prompt (terminal).** The whole site looks and feels like a developer's terminal.

- **Personality:** confident, curious, hacker-clean, a little playful.
- **Feel:** premium and modern, not a cheap retro gimmick. Never cluttered.
- **Voice:** simple, human, direct. First person.
- **Visual hint:** monospace type, dark background, one glowing accent colour, prompt symbols (`>`, `$`), blinking cursor, window-style cards with title bars.
- **Interaction hint:** typing effects, command-style navigation (e.g. `cd projects`, `help`), optional interactive terminal widget. Motion guides attention and never blocks it.

| Risk of this theme | Mitigation |
|---|---|
| Hard to read in long monospace text | Use monospace for UI and headings; a clean readable font for long body text. |
| Gimmick overload hides content | Content first. Terminal flair supports it, never replaces it. |
| Non-technical visitors get lost | Normal menu and buttons always available. Terminal commands are a bonus. |
| Typing animations slow the page | Short, skippable, respects reduced-motion settings. |

Detailed rules live in **12_Design_System.md**, **13_Content_Strategy.md**, and **14_Animation_Guidelines.md**.

---

## 9. Success Metrics

| Metric | Target |
|---|---|
| Lighthouse Performance (mobile) | 90+ |
| Lighthouse Accessibility | 100 |
| Lighthouse Best Practices | 95+ |
| Lighthouse SEO | 100 |
| Largest Contentful Paint | under 2.5 s |
| Cumulative Layout Shift | under 0.1 |
| Interaction to Next Paint | under 200 ms |
| Time for recruiter to find CV and contact | under 10 s |
| Contact form success rate | 95%+ |
| Browser support | Latest 2 versions of Chrome, Edge, Firefox, Safari |

---

## 10. Stakeholders

| Role | Who | Responsibility |
|---|---|---|
| Product owner | Fahim | Vision, content, final approval |
| Designer | Fahim (guided by docs) | Visual decisions |
| Developer | Fahim + GitHub Copilot | Implementation |
| QA | Fahim | Testing and acceptance |

---

## 11. Assumptions

- Content (bio, projects, CV, photos) will be supplied by Fahim.
- The site is built as a single-developer project with Copilot assistance.
- Hosting uses a free or low-cost platform.
- A custom domain will be bought later.
- Stack choices stay open until **17_Technical_Architecture.md**.

## 12. Constraints

| Type | Constraint |
|---|---|
| Time | Part-time, alongside full-time study. |
| Budget | Free or near-free tooling and hosting. |
| Skills | Solo developer, so keep the architecture simple. |
| Content | Few finished projects now, so the site must grow easily. |

## 13. Risks and Mitigations

| Risk | Likelihood | Impact | Mitigation |
|---|---|---|---|
| Over-designing, never shipping | High | High | Milestones with strict v1 scope. |
| Heavy animations slow the site | Medium | High | Performance budget and motion rules. |
| Thin content looks weak | Medium | High | Content strategy and case study template. |
| Inconsistent Copilot output | Medium | Medium | Strong 21 and 22 documents. |
| Accessibility gaps from fancy UI | Medium | High | Accessibility acceptance criteria on every spec. |
| Stale content after launch | Medium | Medium | Easy content structure; update checklist. |

---

## 14. Documentation Map

```mermaid
flowchart TD
    A[01 Project Overview] --> B[02 Personal Profile]
    A --> C[03 PRD]
    C --> D[04 SRS]
    D --> E[05 Functional Req]
    D --> F[06 Non-Functional Req]
    C --> G[07 Personas]
    G --> H[08 User Journey]
    H --> I[09 Sitemap]
    I --> J[10 Page Specs]
    J --> K[11 Component Specs]
    K --> L[12 Design System]
    L --> M[13 Content Strategy]
    M --> N[14 Animation]
    N --> O[15 Responsive]
    O --> P[16 SEO]
    P --> Q[17 Architecture]
    Q --> R[18 Structure]
    R --> S[19 Testing]
    S --> T[20 Deployment]
    T --> U[21 Coding Standards]
    U --> V[22 Copilot Instructions]
    V --> W[23 Roadmap]
    W --> X[24 Backlog]
    X --> Y[25 Future Enhancements]
```

| Group | Documents |
|---|---|
| Foundation | 01, 02 |
| Requirements | 03 – 06 |
| Users | 07 – 09 |
| Specifications | 10, 11 |
| Design and content | 12 – 16 |
| Engineering | 17 – 22 |
| Delivery | 23 – 25 |

---

## 15. High-Level Delivery Phases

```mermaid
flowchart LR
    P0[Phase 0<br/>Documentation] --> P1[Phase 1<br/>Foundation and Design System]
    P1 --> P2[Phase 2<br/>Core Pages]
    P2 --> P3[Phase 3<br/>Interactivity and Polish]
    P3 --> P4[Phase 4<br/>SEO, Testing, Launch]
    P4 --> P5[Phase 5<br/>Iterate and Grow]
```

Detailed milestones, difficulty, and dependencies come in **23_Development_Roadmap.md**.

---

## 16. Definition of Done (Project Level)

The project is done for v1.0 when:

- [ ] All in-scope pages and features work on every supported browser.
- [ ] All page and component acceptance criteria pass.
- [ ] Lighthouse targets in Section 9 are met.
- [ ] Accessibility checks pass (keyboard, screen reader, contrast).
- [ ] Content is real, proofread, and complete.
- [ ] Contact form delivers messages reliably.
- [ ] Site is live on a production URL with HTTPS.
- [ ] Analytics and basic monitoring are active.
- [ ] README and docs are up to date.

---

## 17. Glossary

| Term | Meaning |
|---|---|
| Case study | A project write-up covering problem, approach, result, and lessons. |
| LCP / CLS / INP | Core Web Vitals measuring speed, stability, and responsiveness. |
| Micro-interaction | A small animated response to a user action. |
| PRD | Product Requirements Document. |
| SRS | Software Requirements Specification. |

---

## 18. Open Questions

These will be settled in the next documents. Answer now if you already know.

1. What name or brand should the site use (e.g. "Fahim", a logo mark)?
2. Which 3–5 projects will be featured at launch?
3. Any sites you love the look of for inspiration?
4. Preferred accent colour for the terminal look (e.g. green, amber, cyan)?
5. Do you already own a domain?
6. Which frontend stack do you prefer, or should the architecture document decide?

---

## 19. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
