# 07 — User Personas

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 07_User_Personas.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 01, 02, 03 |
| Feeds | 08 User Journey, 09 Sitemap, 10 Page Specs, 12 Design System, 13 Content |

> **Purpose:** turn "visitors" into real people with goals and frustrations, so design and content decisions have a clear test: *"Does this help Rina, Sam, Jordan, or Casey?"*

> **Note:** these personas are **assumption-based**, written from the goals in docs 01–03. They are fictional. Validate them with 3–5 real conversations (a recruiter, a developer, a small business owner) and update this document.

---

## 1. Persona Overview

| Persona | Role | Priority | Time on site | Main goal |
|---|---|---|---|---|
| **Rina Patel** | Tech recruiter, Auckland | Primary | 1–2 min | Decide: shortlist or skip |
| **Sam Henare** | Engineering lead at an NZ software company | Primary | 5–10 min | Judge technical depth and quality |
| **Jordan Smith** | Owner of a small business | Secondary | 2–5 min | Find someone reliable to build a site or tool |
| **Casey Lin** | Lecturer / peer / community member | Tertiary | 3–5 min | Learn his story, maybe refer or collaborate |

### Priority map

```mermaid
quadrantChart
    title Persona priority
    x-axis Low influence on goals --> High influence on goals
    y-axis Low visit frequency --> High visit frequency
    quadrant-1 Serve first
    quadrant-2 Serve well
    quadrant-3 Serve lightly
    quadrant-4 Convert carefully
    Rina: [0.85, 0.85]
    Sam: [0.8, 0.5]
    Jordan: [0.55, 0.35]
    Casey: [0.3, 0.3]
```

---

## 2. Primary Persona 1 — Rina Patel, Recruiter

| Field | Detail |
|---|---|
| Age / location | 32, Auckland |
| Role | Technical recruiter at a recruitment agency. Fills graduate and junior developer roles. |
| Tech comfort | Medium. Understands terms, not code. |
| Devices | Laptop at work, phone on commutes. |
| Arrives from | LinkedIn profile, an application email, a CV link, a Google search. |

**Context:** She has 40 candidates for one role and about 90 seconds per candidate. She scans for proof the person is real, relevant, and easy to reach.

**Goals**
- Confirm role fit: location, course, tech skills, availability.
- Find the CV and contact details fast.
- Share a link with a hiring manager.

**Frustrations**
- Slow sites and heavy animations.
- Vague "passionate developer" claims with no evidence.
- Hidden CV, broken links, no clear contact.
- Skill bars with fake percentages.
- Sites that only work if she types commands or hovers.

**Behaviours**
- Reads the hero, then scrolls. Clicks one or two things.
- Looks for names she recognises: university, employers, tools.
- Forwards a link by email or chat.

**Questions she is silently asking**
1. What does this person do?
2. Are they in Auckland, and are they available?
3. Do they have real projects?
4. Can I get a CV right now?
5. Do they communicate clearly?

**What convinces her:** a clear role line, "open to internships and graduate roles", three real projects, a one-click CV, and a tidy, fast site.

**What turns her off:** a gimmick she must decode, walls of text, a missing CV.

**Design implications**
- Hero answers questions 1, 2, and 5 in five seconds.
- CV and Contact visible in the header or hero.
- Normal navigation always visible. The terminal is optional.
- Share-friendly links and a good social preview image.

> *"I don't need to be wowed. I need to be sure, quickly."*

---

## 3. Primary Persona 2 — Sam Henare, Engineering Lead

| Field | Detail |
|---|---|
| Age / location | 38, Auckland (hybrid) |
| Role | Engineering lead at a mid-size NZ software company. Runs graduate and intern hiring for his team. |
| Tech comfort | Very high. |
| Devices | Laptop with large screen, dev tools open. |
| Arrives from | A recruiter's shortlist, a GitHub profile, a referral. |

**Context:** He reviews shortlisted candidates before interviews. He wants evidence of how the person thinks, not just what they list.

**Goals**
- Read a case study and judge reasoning.
- Open the code and check quality.
- See the live demo working.
- Check if the site itself is well built.

**Frustrations**
- Tutorial clones passed off as original work.
- Repos with no README or no explanation.
- Broken demos.
- Inflated skill claims.
- A site that is slow, inaccessible, or breaks on resize.

**Behaviours**
- Views source, runs Lighthouse, resizes the window, tabs through the page.
- Opens GitHub, reads the README and commit history.
- May type in the terminal if he finds it. He will enjoy it if it works well.

**Questions**
1. Can this person design and build something that works?
2. Do they explain decisions and trade-offs?
3. Is the code clean and the site fast and accessible?
4. Are they honest about what they know?
5. Would I enjoy working with them?

**What convinces him:** project pages with problem, decisions, and result. A clear "personal / university / client" label. Honest skill levels. A fast, accessible site with a tidy repo.

**What turns him off:** buzzwords, unclear authorship, copy-paste projects, a 5 MB page.

**Design implications**
- Case study template with a "Key decisions" and "Lessons" section.
- Source and demo links on every project.
- The site must pass its own audits (docs 06 and 19). The site is evidence.
- The terminal widget must be robust, with sensible commands and no bugs.

> *"Show me how you think. The code is the proof."*

---

## 4. Secondary Persona — Jordan Smith, Small Business Owner

| Field | Detail |
|---|---|
| Age / location | 45, West Auckland |
| Role | Runs a café and a small online shop. |
| Tech comfort | Low–medium. |
| Devices | Phone first, laptop for admin. |
| Arrives from | Word of mouth, a Facebook group, a Google search for a local web developer. |

**Context:** He needs a menu or ordering page, or a small tool, and cannot afford an agency. He wants someone dependable who explains things in plain language.

**Goals**
- See examples of real work for real businesses.
- Understand if Fahim can handle a job like his.
- Contact him easily and get a reply.

**Frustrations**
- Jargon.
- No prices or process.
- Freelancers who disappear.
- Sites that look impressive but do not show business results.

**Questions**
1. Has he built something like what I need?
2. Can he explain things simply?
3. Will he reply and deliver?
4. How do I start?

**What convinces him:** a client project with a plain-language story and a screenshot, a friendly tone, and a short "how I work" outline.

**What turns him off:** a terminal he cannot use, technical text, no "hire me" path.

**Design implications**
- Projects labelled "client" show the business problem first, tech second.
- A short "Work with me" block: what I build, how I work, how to start.
- Terminal flair must not block him. Menus and buttons stay obvious.
- Contact form works great on mobile.

> *"Just tell me if you can build my thing, and how I get in touch."*

---

## 5. Tertiary Persona — Casey Lin, Lecturer / Peer

| Field | Detail |
|---|---|
| Age / location | 29, Auckland |
| Role | Tutor, classmate, or community member in the NZ tech scene. |
| Tech comfort | High. |
| Arrives from | Class link, a student community, social posts. |

**Goals:** see progress, borrow ideas, give feedback, maybe recommend Fahim for a role or project.

**Frustrations:** nothing to learn from, no story, no way to follow progress.

**Design implications**
- A readable "journey" in the About section.
- Lessons-learned parts in case studies.
- Links to GitHub and LinkedIn.
- Easter eggs and the terminal give this group delight. They also spread the site by word of mouth.

> *"I like seeing how someone grows."*

---

## 6. Anti-Persona

| Who | Why we do not design for them |
|---|---|
| Spammers and scrapers | Defended by honeypot, rate limits, and email obfuscation. |
| Visitors wanting a blog or tutorials | Out of v1 scope. |
| Job seekers wanting retail or security CVs | The site targets tech roles. Other CVs live outside the site. |

---

## 7. Needs Comparison

| Need | Rina | Sam | Jordan | Casey |
|---|---|---|---|---|
| Fast first impression | ★★★ | ★★ | ★★ | ★ |
| One-click CV | ★★★ | ★★ | ★ | ★ |
| Project depth | ★ | ★★★ | ★★ | ★★ |
| Code and demo links | ★ | ★★★ | ★ | ★★ |
| Plain-language writing | ★★ | ★ | ★★★ | ★★ |
| Easy contact | ★★★ | ★★ | ★★★ | ★ |
| Terminal delight | ★ | ★★ | ★ | ★★★ |
| Accessibility and speed | ★★ | ★★★ | ★★ | ★★ |
| Story and growth | ★ | ★★ | ★ | ★★★ |
| Mobile-first | ★★ | ★ | ★★★ | ★★ |

*(★ = low, ★★★ = high)*

---

## 8. Entry Points and Devices

| Persona | Likely entry | Likely landing page | Device |
|---|---|---|---|
| Rina | LinkedIn, application link, search | Home or Resume | Laptop, phone |
| Sam | Recruiter shortlist, GitHub | Projects or a case study | Laptop |
| Jordan | Search, referral, social | Home, then a client project | Phone |
| Casey | Class or community link | Home or About | Laptop, phone |

**Implication:** every page must work as a landing page. Each needs a clear title, a way home, and a path to Contact.

---

## 9. Design Rules Derived From Personas

| # | Rule | Source |
|---|---|---|
| 1 | Answer "who, what, where, available?" in five seconds. | Rina |
| 2 | CV and Contact are always one click away. | Rina, Jordan |
| 3 | Normal navigation first. Terminal is a bonus. | Rina, Jordan |
| 4 | Every project shows problem, decisions, result, and honest authorship. | Sam |
| 5 | The site passes its own audits. | Sam |
| 6 | Write client projects in plain language. | Jordan |
| 7 | Give a visible "Work with me" path. | Jordan |
| 8 | Include a journey story and lessons. | Casey |
| 9 | Reward curiosity with polished easter eggs. | Casey, Sam |
| 10 | Mobile experience is a first-class experience. | Jordan, Rina |

---

## 10. Validation Plan

| Step | Action |
|---|---|
| 1 | Talk to 1 recruiter, 1 developer, 1 small business owner (15 minutes each). |
| 2 | Ask: *What do you look at first? What makes you skip? What would make you contact?* |
| 3 | Update personas, then revise docs 08 and 10 if needed. |
| 4 | Re-test with the finished site in the pre-launch walkthrough (doc 19). |

---

## 11. Open Items

1. Confirm priority order: recruiters first, engineers second, clients third.
2. Do you want to actively pursue freelance clients at launch? If not, Jordan's "Work with me" block can stay small.
3. Share any real recruiters or developers you can ask for feedback.

---

## 12. Acceptance Criteria (Document Level)

- [ ] Each persona has goals, frustrations, questions, and design implications.
- [ ] Every Must feature in the PRD helps at least one persona.
- [ ] Personas are validated or marked as assumptions.
- [ ] Doc 08 uses these personas for journey mapping.

---

## 13. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
