# 13 — Content Strategy

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 13_Content_Strategy.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 02 Profile, 03 PRD (Section 8), 07 Personas, 08 Journey, 10 Page specs |
| Feeds | 16 SEO, 17 Architecture (content schema), 19 Testing, 23 Roadmap |

> **Purpose:** decide what the site says, how it says it, who writes it, and how it stays true and fresh. The best design fails if the content is thin or inflated. Launch rule: **no placeholder or lorem ipsum text** (PRD Section 8).

---

## 1. Content Goals

| Goal | Measure |
|---|---|
| A visitor knows who Fahim is in 5 seconds | Hero test with 5 people (NFR-USE-02) |
| Every claim can be verified | Claim register is complete (Section 9) |
| Projects show thinking, not only screenshots | Each launch project has Problem, Key decisions, Result, Lessons |
| Content grows without code changes | New project in under 15 minutes (G5) |
| Content stays honest | Type labels, permission flags, no overclaiming |

---

## 2. Messaging Hierarchy

| Level | Message | Where |
|---|---|---|
| 1. Who | Fahim, full stack developer in training, Auckland | Hero, title tags, social cards |
| 2. What | I build web apps and I am learning to add AI | Hero, About, meta descriptions |
| 3. Proof | Real projects with decisions and results | Featured projects, case studies |
| 4. How I work | Plan first, build in small steps, communicate clearly | About, Work with me |
| 5. Next step | Download the CV or send a message | Every page footer CTA |

**Positioning line (doc 02):** Auckland-based IT student building full stack web apps with AI baked in.

---

## 3. Voice and Tone

From doc 02, Section 9. Applied rules:

| Rule | Do | Do not |
|---|---|---|
| Simple words | "I build web apps" | "I architect digital solutions" |
| Short sentences | Max about 20 words | Long chains with commas |
| First person | "I built…" | "Fahim built…" |
| Honest about level | "Still learning" is fine | "Expert in everything" |
| A little playful | One terminal joke per page at most | Jokes in error messages that block help |
| No buzzwords | Specific nouns and verbs | "Passionate", "synergy", "rockstar", "ninja" |

### Tone by audience

| Persona | Tone adjustment |
|---|---|
| Rina | Clear and quick. Facts first. |
| Sam | Precise, with trade-offs and reasons. |
| Jordan | Plain language, no jargon, results before tech. |
| Casey | Warmer, story-focused. |

### Terminal humour guidelines
- Use commands as light framing (`$ cat about.txt`), not as the message.
- Never make the visitor decode a joke to find information.
- Errors and forms use clear, kind language first.

---

## 4. Page Content Responsibilities

| Page | Content owner file | Key content | Length guide |
|---|---|---|---|
| Home | `site` and `profile` data | Hero lines, 8–10 skill chips, 3 featured projects, 60-word teaser, Work with me, closing line | Short |
| About | `profile`, `skills`, `journey`, `hobbies` | Story (about 200–300 words), journey (3–4 steps), skills, hobbies, languages | Medium |
| Projects | `projects` | One-line summaries (under 120 characters) | Short per card |
| Project detail | `projects/[slug]` | Case study sections | 400–900 words each |
| Resume | `experience`, `education`, `skills` | Summary, timeline, compact skills | Short |
| Contact | `site` | Intro, reply promise, form copy | Very short |
| Privacy | `privacy` | Plain-language policy | About 400 words |
| 404 | `site` | Terminal error, friendly line | Very short |

---

## 5. Core Copy Bank (Draft)

> Fahim reviews and rewrites in his own voice. Keep claims true.

| Item | Draft |
|---|---|
| Tagline | I build web apps. Now teaching them to think. |
| Role line | Full Stack Developer in training |
| Status line | Open to internships and graduate roles |
| Short bio (about 40 words) | See doc 02, Section 10 |
| Medium bio (about 100 words) | See doc 02, Section 10 |
| Transferable skills line | Tech skills are built in class and at the keyboard. People skills were built on shop floors and event sites. |
| Work with me: What I build | Websites, menu and ordering pages, small tools, and web apps. |
| Work with me: How I work | Plain language, clear steps, regular updates. |
| Work with me: How to start | Send a short message. I reply within 2 days. (**TBC**) |
| Closing CTA | Let's build something. |
| 404 | `bash: <path>: No such file or directory` |
| Empty filter | No projects match. Try clearing a filter. |
| Form success | Message sent. I usually reply within 2 days. |
| Form failure | Something went wrong. Your message is still here. Try again or email me directly. |

---

## 6. Project Selection

### 6.1 Launch rule
Launch with **3 strong case studies** (target 5). Fewer, better beats many, thin (PRD G2).

### 6.2 Candidate evaluation (from doc 02 and doc 09)

| Candidate | Type | Strength | Blockers | Suggested launch? |
|---|---|---|---|---|
| Restaurant TV menu boards (Smok'd Grill) | Client | Real client, real use. Jordan's proof | Written permission, screenshots with no private data | **Yes** if permission is given |
| EduTrack NZ database | University | Strong data-design story | Course rules allow publishing, no copied assignment answers | **Yes** after rules check |
| Portfolio site (this site) | Personal | Proof of craft and process | Write the case study after launch | Yes, post-launch |
| Network design (Packet Tracer) | University | Systems range | Diagrams, sanitised report | Maybe |
| Testing suite | University | Rare skill for juniors | Test cases and results summary, rules check | Maybe |
| Expense tracker (Android) | Personal | Real product idea | Working build | Only if working |
| Small LLM app | Personal | Matches AI goal | Needs to be built | Build soon (v1.1 candidate) |

### 6.3 Selection rules

| # | Rule |
|---|---|
| 1 | Each project shows a type label: personal, university, or client. Never blur (doc 02 honesty rule). |
| 2 | Client work needs written permission and no private data. |
| 3 | University work needs course rules checked. Never publish assignment solutions where not allowed. |
| 4 | A project with no working demo and no explanation is not published. |
| 5 | At least one project shows frontend, one shows data design, one shows testing or systems thinking. |

---

## 7. Case Study Template

Every case study follows the same order (FR-PROJ-11). Required: Overview, Problem, Stack, Links.

| Section | What to write | Length | Guide question |
|---|---|---|---|
| Overview | What it is and what it does | 2–3 sentences | "If a recruiter reads only this, what do they learn?" |
| Problem | Who needed what, and why | 60–120 words | "What was broken or missing?" |
| My role | What I did, solo or team, what I led | 30–60 words | "Which parts were mine?" |
| Stack | Technologies with one-line reasons | List | "Why this tool and not another?" |
| Approach | Steps from idea to build. A diagram if it helps | 100–200 words | "How did I get from problem to solution?" |
| Key decisions | 2–5 decisions: choice, options, reason | Short cards | "What trade-offs did I make?" |
| Result | Outcomes that are true and checkable | 40–100 words | "What changed?" |
| Lessons | 2–4 honest lessons | List | "What would I do differently?" |
| Links | Live demo, source code, notes | Buttons | "Where can they verify it?" |

### 7.1 Client project variant (Jordan)
- Lead with the **business problem**, then the solution, then the tech.
- Use plain language. No acronyms without a short explanation.
- Include one clear before-and-after sentence (for example "Staff no longer update menus by hand").
- Blur or fake any private data in screenshots.

### 7.2 University project variant
- State the course context in one line.
- Explain the thinking, not the assignment answers.
- Add the callout "Built as part of coursework."

### 7.3 Quality checklist per case study

- [ ] Problem is stated in one clear paragraph.
- [ ] My role is honest.
- [ ] At least two real decisions with reasons.
- [ ] Result is true and checkable. No invented numbers.
- [ ] At least one lesson.
- [ ] Live demo and source links work (checked in CI).
- [ ] Screenshots have alt text and no private data.
- [ ] Reviewed against doc 02 "Never publish".

---

## 8. Skills Content

| Rule | Detail |
|---|---|
| Levels | Learning, Comfortable, Strong. No percentages (doc 02) |
| Honesty | Fahim sets levels himself. Interview-proof: only claim what he can discuss for 5 minutes |
| Notes | Optional one-line note per skill about where it was used (FR-SKILL-05) |
| Grouping | Frontend, Backend, Databases, AI and Automation, Networking, Testing, Tools |
| Home strip | The 8–10 most job-relevant skills |
| Evidence link | Each Strong or Comfortable skill should appear in at least one project |

---

## 9. Claim Register (Truth Control)

Keep a simple internal list (not on the site) of every factual claim and its evidence.

| Claim | Where used | Evidence | Verified |
|---|---|---|---|
| Bachelor of IT at AIS, expected 2028 | Hero, About, Resume | Enrolment record | ⬜ |
| Cross-credited about 75 credits | Resume | Transcript | ⬜ |
| Leader of a group of 4 | About | Course record | ⬜ |
| Web bootcamp completed | Resume, About | Certificate | ⬜ |
| Each project's role, result | Case studies | Repo, client, course | ⬜ |
| Each skill level | Skills | Projects, honest self-review | ⬜ |

Rule: no claim ships without an evidence note.

---

## 10. Microcopy Standards

| Area | Standard |
|---|---|
| Buttons | Start with a verb: View projects, Download CV, Send message |
| Links | Descriptive: "View the EduTrack case study", never "click here" |
| Errors | Say what went wrong and what to do next (NFR-USE-06) |
| Empty states | Friendly, with an action |
| Dates | NZ format (24 Nov 2026), "Present" for current |
| Numbers | Only true numbers with units |
| Capitalisation | Sentence case for headings and buttons |
| Language | NZ English (organisation, colour) |
| Inclusive language | Plain, respectful, no idioms that confuse non-native readers |

---

## 11. Images and Media

| Asset | Rules |
|---|---|
| Profile photo | Clear, friendly, plain background, square crop, alt text, EXIF removed |
| Project thumbnails | 16:9, consistent crop, no private data, AVIF or WebP |
| Screenshots | Real, current, with fake or blurred sensitive data |
| Diagrams | SVG with text alternative, theme-aware colours |
| Social image | 1200 × 630 with name and role in the terminal style |
| Video | None in v1.0 |
| Stock images | None. Authentic or none |

---

## 12. Content Data Fields (for Doc 17)

| Entity | Added or confirmed fields |
|---|---|
| Project | slug, title, summary, type, status, featured, published, date, duration, team, role, thumbnail (src, alt), techTags, links (demo, source), sections, images, snippets, `permissionConfirmed` (client), `courseRulesConfirmed` (university) |
| Skill | name, group, level, note (optional) |
| Experience | role, organisation, start, end, highlights, `cvOnly` |
| Education | institution, programme, start, end, notes |
| Profile | displayName, roleLine, location, statusText, shortBio, mediumBio, photo (src, alt), languages |
| SiteConfig | siteName, tagline, theme default, accent token, base URL, reply-time text, workWithMe (3 columns), social links, obfuscated email parts |

Validation happens at build time. Missing required fields fail the build (D-03).

---

## 13. Content Workflow

```mermaid
flowchart LR
    A[Draft in content file] --> B[Self-review with checklist]
    B --> C[Verify claims and permissions]
    C --> D[Open pull request]
    D --> E[CI: schema, links, a11y, budgets]
    E --> F{Pass?}
    F -- No --> A
    F -- Yes --> G[Merge and deploy]
    G --> H[Update claim register and changelog]
```

### Add a project in under 15 minutes (G5)
1. Copy the project template file.
2. Fill the required fields and sections.
3. Add images with alt text.
4. Run the content check locally.
5. Open a pull request and merge when CI passes.

---

## 14. Maintenance Calendar

| Frequency | Task |
|---|---|
| After each new project or course | Add case study, update skills and timeline |
| Monthly | Check links, update status line, refresh CV date |
| Each semester | Review skill levels honestly |
| Yearly | Review Privacy page, bios, photo, and positioning |
| Before job applications | Check CV matches site facts |

---

## 15. SEO Content Notes (Link to Doc 16)

| Item | Guide |
|---|---|
| Primary phrases | full stack developer, Auckland, IT student, web developer, portfolio |
| Natural use | In headings and first paragraphs, never stuffed |
| Titles and descriptions | Unique per page, within length limits (FR-SEO-01) |
| Case study titles | Include the project name and the key tech or outcome |
| Alt text | Describes the image for people first |

---

## 16. Pre-Launch Content Checklist

- [ ] All **TBC** items in doc 02 resolved.
- [ ] 3+ case studies complete.
- [ ] Tech-focused CV uploaded and matches the site.
- [ ] Photo ready and metadata stripped.
- [ ] All copy proofread by Fahim and one other person.
- [ ] Claim register verified.
- [ ] No private data anywhere (doc 02 "Never publish").
- [ ] Client permission and course rules confirmed in writing.
- [ ] No lorem ipsum or empty sections.
- [ ] Reply-time promise is realistic.

---

## 17. Open Items

1. Confirm final launch projects.
2. Confirm which experience entries are public.
3. Confirm bootcamp wording and relocation date.
4. Decide who proofreads (friend, lecturer, mentor).

## 18. Acceptance Criteria (Document Level)

- [ ] Every page in doc 10 has its content source and length guide.
- [ ] Every launch project follows the case study template.
- [ ] Every claim has an evidence note.
- [ ] Voice rules from doc 02 are applied in all copy.

## 19. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
