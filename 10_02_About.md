# 10_02 — Page Specification: About

| Field | Value |
|---|---|
| Page ID | P-02 |
| URL | `/about` |
| Template | Content |
| Document | 10_Page_Specifications/10_02_About.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 02 Profile, 05 FR (ABOUT, SKILL), 08 Journey, 09 Sitemap, 10_01 Home |

> Component names are defined in `11_Component_Specifications/`. Breakpoints are provisional until docs 12 and 15.

---

## 1. Purpose

Turn a candidate into a person. Show the story, the honest skill picture, and the character behind the work, so a visitor trusts Fahim enough to read a case study or send a message.

## 2. Business Goal

| Goal | Measure |
|---|---|
| Build trust and likeability | Visitors continue to Projects or Contact after About |
| Show stack fit fast with honest skill levels | Recruiters reach Resume or CV from About |
| Support the "full stack + AI" positioning | Role line and goals consistent with Home |
| Explain non-tech experience as a strength | No confusion about career direction |

## 3. User Goal

| Persona | What they want from About |
|---|---|
| Rina | Confirm education, location, languages, and skill match. |
| Sam | See honest skill levels and how Fahim learns. |
| Jordan | Feel he is approachable and can explain things simply. |
| Casey | Read the journey and enjoy the personality. |

## 4. Target Audience
Primary: recruiters and engineers who want context. Secondary: clients checking trust. Tertiary: peers and lecturers.

---

## 5. Sections (in order)

| # | Section | ID | Purpose | Required |
|---|---|---|---|---|
| 1 | Intro with photo | `intro` | Who he is in one screen | ✅ |
| 2 | Story | `story` | Why IT, why Auckland, where he is heading | ✅ |
| 3 | Journey summary | `journey` | Short path: DIU → AIS → now | ✅ |
| 4 | Skills by group | `skills` | Honest, full skill picture | ✅ |
| 5 | How I work | `how-i-work` | Working style, customer-facing strength | ✅ |
| 6 | Hobbies | `hobbies` | Personality, `cat hobbies.txt` | ✅ |
| 7 | Languages | `languages` | English, Bengali, Hindi, Urdu | ✅ |
| 8 | Closing CTA | `cta` | Projects, Resume, Contact | ✅ |

---

## 6. Components

| Component | Used in | Notes |
|---|---|---|
| SiteHeader, SiteFooter, SkipLink | Page frame | Shared |
| PageHeader | Intro | Page title with prompt-style label |
| ProfilePhoto | Intro | Fixed aspect ratio, fallback, alt text |
| TerminalWindow | Intro text, Hobbies, How I work | Window card with title bar |
| SectionHeading | Each section | Prompt-style heading, plain text underneath |
| JourneyTimeline (compact) | Journey | 3–4 steps, not the full timeline |
| SkillGroupCard | Skills | One card per group |
| SkillChip | Skills | Name plus level text |
| SkillLegend | Skills | Explains Learning, Comfortable, Strong |
| HobbyList | Hobbies | Terminal-style list |
| LanguageList | Languages | Simple list |
| CTABanner | Closing | Shared with Home |
| Button | CTAs | Shared |
| ScrollReveal | Sections 2–8 | Motion rules from doc 14 |

---

## 7. Layout

### 7.1 Desktop wireframe (≥ 1024 px)

```
┌──────────────────────────────────────────────────────────────┐
│ SiteHeader                                                    │
├──────────────────────────────────────────────────────────────┤
│ ~/about$                                                      │
│ ┌─ about.txt ────────────────────────┐    ┌──────────┐        │
│ │ Hi, I'm Fahim.                      │    │  Photo   │        │  Intro
│ │ IT student in Auckland...           │    │          │        │
│ └─────────────────────────────────────┘    └──────────┘        │
├──────────────────────────────────────────────────────────────┤
│ $ cat story.txt     (readable text column, max ~70 chars)     │  Story
├──────────────────────────────────────────────────────────────┤
│ $ journey   ●──────●──────●──────●                            │  Journey
│           DIU     Move    AIS    Now / 2028                   │
├──────────────────────────────────────────────────────────────┤
│ $ skills   [legend: Learning · Comfortable · Strong]          │
│ ┌─Frontend─┐ ┌─Backend──┐ ┌─Databases┐                        │  Skills
│ ┌─AI/Auto──┐ ┌─Network──┐ ┌─Testing──┐ ┌─Tools────┐           │
├──────────────────────────────────────────────────────────────┤
│ $ how-i-work   3 short points                                 │  How I work
├──────────────────────────────────────────────────────────────┤
│ $ cat hobbies.txt           $ languages                       │  Hobbies + Languages
├──────────────────────────────────────────────────────────────┤
│ Want to see the work?  [ Projects ] [ Resume ] [ Contact ]    │  CTA
├──────────────────────────────────────────────────────────────┤
│ SiteFooter                                                    │
└──────────────────────────────────────────────────────────────┘
```

### 7.2 Layout rules

| Rule | Detail |
|---|---|
| Container | Same max width as Home |
| Intro | Two columns on desktop (text left, photo right). Photo first on mobile only if it fits within one screen with the name. Otherwise text first. |
| Story text | Single column, 45–80 characters per line, line height ≥ 1.5, readable body font (not pure monospace) |
| Skills grid | 3 columns on desktop, 2 on tablet, 1 on mobile |
| Hobbies and Languages | Side by side on desktop, stacked on mobile |
| Photo | Square or 4:5 crop, subtle terminal-window frame or accent border. No heavy filters. |

---

## 8. Content Structure

> Draft copy. Fahim confirms. Follow doc 02, Section 9: simple, human, first person, honest.

### 8.1 Intro
| Element | Content |
|---|---|
| `h1` | `About me` |
| Path label | `~/about$` (decorative) |
| Lead | `Hi, I'm Fahim. I'm an IT student in Auckland who builds web apps and is learning to add AI to them.` |
| Short bio | Short bio from doc 02, Section 10 |
| Photo alt text | Plain description, e.g. `Fahim smiling, wearing ...` (**TBC** after photo) |
| Links | GitHub, LinkedIn (icon buttons with names) |

### 8.2 Story (about 150–200 words)
Structure:
1. **Where it started:** Computer Science and Engineering at DIU, Dhaka.
2. **The move:** relocating to New Zealand (**TBC** wording and date) and restarting in a new system.
3. **Now:** Bachelor of Information Technology at AIS, expected 2028. Databases, networking, testing, requirements, and self-study in full stack web development.
4. **Where next:** full stack and AI engineer. Interest in training own AI models.
5. **Close:** one honest line on what he wants: *an internship or graduate role where I can learn fast and build real things.*

### 8.3 Journey summary
| Step | Label | Detail |
|---|---|---|
| 1 | DIU, Dhaka | Started Computer Science and Engineering |
| 2 | Move to Auckland | New country, new start (**TBC** date) |
| 3 | AIS | Bachelor of IT, full-time |
| 4 | Full stack path | Completed a full-stack web bootcamp, building projects |
| 5 | Next | Graduate in 2028, aiming for a developer role |

Link: **See full timeline →** `/resume`.

### 8.4 Skills by group
- Groups: Frontend, Backend, Databases, AI and Automation, Networking, Testing, Tools.
- Each skill: name plus level word. Optional one-line note (for example, where it was used).
- Legend: `Learning` = actively studying. `Comfortable` = used in projects. `Strong` = used often and can teach it.
- Levels are honest. Overclaiming is blocked at review (doc 02 Section 5).
- Heading anchor: `#skills` (target of the Home link).

### 8.5 How I work
Three short points (draft):

| Point | Copy |
|---|---|
| Plan first | I write requirements and tests before I code. It saves time. |
| Explain simply | Years in customer-facing roles taught me to explain things in plain language. |
| Keep learning | I follow a daily study plan and build small projects to prove each skill. |

Optional line: *Tech skills were built in class and at the keyboard. People skills were built on shop floors and event sites.* (doc 02, Section 6)

### 8.6 Hobbies (`cat hobbies.txt`)
Terminal-style list: PC gaming (FIFA, PUBG, Mobile Legends, Clash of Clans), building and assembling PCs. One light line of humour allowed.

### 8.7 Languages
English, Bengali, Hindi, Urdu. Optional proficiency notes (**TBC**).

### 8.8 Closing CTA
- Line: `Want to see the work?`
- Buttons: **View projects** (primary), **See resume** (secondary), **Contact** (link).

### 8.9 Never include
Home address, phone, birth date, physical stats, student ID or student email in text (doc 02, "Never publish"). Do not list non-tech jobs here beyond the one-line statement. Details live on Resume.

---

## 9. Navigation

| Element | Behaviour |
|---|---|
| Header "About" | Active, `aria-current="page"` |
| In-page anchors | `#story`, `#journey`, `#skills`, `#hobbies` (plain hash only) |
| Arrival from Home | `/about#skills` scrolls to Skills and moves focus to that heading |
| Outbound | GitHub and LinkedIn open in a new tab with a screen reader note |
| Footer | Standard |
| Terminal | `about` prints bio. `skills` prints groups and links here. |

---

## 10. Call-to-Actions

| CTA | Type | Target | Event |
|---|---|---|---|
| View projects | Primary | `/projects` | — |
| See resume | Secondary | `/resume` | — |
| Contact | Link | `/contact` | — |
| See full timeline | Link | `/resume` | — |
| GitHub / LinkedIn | Icon links | External | `external_link_click` |

---

## 11. Responsive Behaviour

| Breakpoint (provisional) | Behaviour |
|---|---|
| **Mobile** < 640 px | One column. Photo scaled to about 60% width, centered above or below the lead. Journey becomes a vertical list. Skills cards stack. Legend wraps. Hobbies then Languages stacked. |
| **Tablet** 640–1023 px | Intro in two columns if width allows. Skills in 2 columns. Journey horizontal if it fits, otherwise vertical. |
| **Desktop** ≥ 1024 px | Two-column intro. Skills in 3 columns. Hobbies and Languages side by side. |
| **Wide** ≥ 1440 px | Content stays within the max width. |

Other rules: no horizontal scroll at 320 px. Body text at least 16 px. Touch targets at least 44 × 44 px. Long words and URLs wrap.

---

## 12. Accessibility Requirements

| Area | Requirement |
|---|---|
| Structure | One `h1`. Sections use `h2`. Skill group titles use `h3`. |
| Photo | Meaningful alt text. Fallback shows initials block with alt text if the image fails. |
| Skill levels | Text label plus a distinct style. Colour is never the only signal. |
| Skill notes | Notes open on focus and click as well as hover. Never hover-only. Content stays reachable by keyboard and screen readers. |
| Legend | Real text, linked to the groups via a nearby description. |
| Journey | Semantic ordered list. Connectors are decorative. |
| Reading comfort | Line length 45–80 characters, line height ≥ 1.5, strong contrast. |
| Decoration | Prompt symbols, window dots, and cursor are `aria-hidden`. |
| Motion | Scroll reveals respect reduced motion. No content hidden until it animates. |
| Links | Descriptive text. External links announced as opening in a new tab. |
| Focus | Visible ring. Anchor jumps move focus to the target heading. |

---

## 13. SEO Requirements

| Item | Value |
|---|---|
| Title (≤ 60 chars) | `About Fahim | IT Student and Web Developer, Auckland` |
| Meta description (≤ 160 chars) | `Learn about Fahim: an Auckland IT student building full stack web apps with AI. Story, skills, and how he works.` |
| Canonical | `/about` |
| `h1` | `About me` |
| Structured data | `Person` (name, job title, location, education, `sameAs` links to GitHub and LinkedIn) and `ProfilePage` |
| Open Graph | Title, description, shared preview image (photo or terminal card) |
| Indexing | Index, follow |
| Content | Natural keywords: IT student, Auckland, full stack, AI integration, Bachelor of Information Technology |
| Internal links | Projects, Resume, Contact in body text |

---

## 14. Performance Requirements

| Item | Requirement |
|---|---|
| LCP | ≤ 2.5 s. LCP element is the `h1` or the lead text, not the photo. |
| Photo | Modern format, responsive sizes, explicit width and height, EXIF location and device data stripped. Eager only if it is above the fold on desktop, otherwise lazy. |
| JS | Within budget. Skill notes and scroll reveals use light code. |
| CLS | ≤ 0.1. Reserve space for the photo and skill cards. |
| Fonts | Same two families as Home. No extra font files. |
| Effects | CSS only. No video or canvas. |

---

## 15. States and Edge Cases

| Situation | Behaviour |
|---|---|
| Photo missing or fails | Initials block with alt text. Layout does not shift. |
| Skill group empty | Hidden. |
| JavaScript off | Full text, skills, and links work. Notes show as plain text under each skill. |
| Reduced motion | No reveals, no typing, static cursor. |
| Very long skill note | Wraps. No overflow. |
| Arrival via `#skills` | Scrolls to the section and focuses the heading. |
| Storage blocked | Theme works for the session only. |

---

## 16. Acceptance Criteria

| # | Criterion |
|---|---|
| AC-1 | *Given* I open `/about`, *then* I see one `h1`, the lead sentence, and the photo (or fallback) without layout shift. |
| AC-2 | *Given* I view Skills, *then* every skill shows a text level and the legend explains the three levels. |
| AC-3 | *Given* I use only a keyboard, *then* I can open every skill note and close it again. |
| AC-4 | *Given* I follow `/about#skills` from Home, *then* the page scrolls to Skills and focus lands on its heading. |
| AC-5 | *Given* I inspect text and source, *then* no phone, address, birth date, or physical stats appear. |
| AC-6 | *Given* the photo file is deleted, *then* the fallback shows and no console error breaks the page. |
| AC-7 | *Given* a screen reader reads the page, *then* decorative prompt symbols are skipped and headings read in order. |
| AC-8 | *Given* a 320 px wide phone, *then* nothing scrolls sideways and all text is at least 16 px. |
| AC-9 | *Given* I run Lighthouse on mobile, *then* Performance ≥ 90, Accessibility = 100, SEO = 100. |
| AC-10 | *Given* I click GitHub or LinkedIn, *then* it opens in a new tab and `external_link_click` is recorded. |
| AC-11 | *Given* every skill level, *then* each was set by Fahim and matches doc 02, Section 5 (no placeholders). |
| AC-12 | *Given* the story text, *then* no unverifiable claim appears. |

---

## 17. Future Improvements

| Idea | Version |
|---|---|
| "Now" mini-section (what I'm learning this month) | v1.2 |
| Short intro video or audio (optional) | Backlog |
| Testimonials from lecturers or clients | v1.2 |
| "Ask Fahim" AI answers on this page | v1.1 |
| Interactive skills terminal (`skills --level strong`) | v1.1 |
| Certificates strip (verified links only) | v1.2 |

---

## 18. Open Items

1. Provide the profile photo and its alt text.
2. Confirm relocation wording and date for the story and journey.
3. Set honest skill levels (doc 02, Section 5).
4. Confirm the "people skills" line is okay to publish.
5. Confirm hobbies stay public.

---

## 19. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
