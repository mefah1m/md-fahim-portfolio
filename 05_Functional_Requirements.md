# 05 — Functional Requirements

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 05_Functional_Requirements.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 03 PRD, 04 SRS |
| Feeds | 10 Page Specs, 11 Component Specs, 19 Testing |

> **Purpose:** describe exactly how each feature behaves, including edge cases, copy, and acceptance criteria. Written so each criterion can become a test.

**Format:** each requirement is `FR-<feature>-<n>`. Acceptance criteria use **Given / When / Then**.

---

## 1. Global Behaviours (Apply Everywhere)

| ID | Behaviour |
|---|---|
| FR-G-01 | Every page loads with the dark terminal theme unless the visitor chose otherwise. |
| FR-G-02 | Every page has one `h1`, a header with navigation, a main area, and a footer. |
| FR-G-03 | Every interactive element has a visible focus state and works with keyboard. |
| FR-G-04 | Internal links navigate without full reload where the architecture allows. Scroll resets to top on page change, and focus moves to the page heading. |
| FR-G-05 | External links open in a new tab with safe link attributes and are labelled for screen readers ("opens in new tab"). |
| FR-G-06 | Images lazy-load below the fold and always reserve their space to prevent layout shift. |
| FR-G-07 | If JavaScript fails, all text content is still readable and the contact email and CV link still work. |
| FR-G-08 | Dates display in NZ format (e.g. 24 Nov 2026). |
| FR-G-09 | No page ever shows lorem ipsum or empty sections. A section without data is hidden. |

---

## 2. Navigation (F-02)

| ID | Requirement |
|---|---|
| FR-NAV-01 | Header shows brand mark (`>fahim_` with blinking cursor) and links: Home, About, Projects, Resume, Contact. |
| FR-NAV-02 | The current page link has an active style and `aria-current="page"`. |
| FR-NAV-03 | Header stays fixed on scroll. It gains a subtle background after 8 px of scroll. |
| FR-NAV-04 | Below the tablet breakpoint, links collapse into a menu button. |
| FR-NAV-05 | Mobile menu: opens full screen, traps focus inside, closes on Escape, link click, or close button, and returns focus to the menu button. |
| FR-NAV-06 | Header includes a theme toggle and a terminal button (if F-16 is enabled). |
| FR-NAV-07 | Footer repeats main links, social links, and copyright. |
| FR-NAV-08 | A skip-to-content link is the first focusable element and becomes visible on focus. |
| FR-NAV-09 | A path label (e.g. `~/projects$`) shows the current page. It is decorative and hidden from screen readers. |

**Acceptance criteria**
- *Given* I am on `/projects`, *when* the page loads, *then* "Projects" is marked active and `aria-current` is set.
- *Given* I am on a phone, *when* I open the menu and press Escape, *then* the menu closes and focus returns to the menu button.
- *Given* I press Tab once on any page, *then* "Skip to content" appears and Enter moves focus to main content.

---

## 3. Hero (F-01)

| ID | Requirement |
|---|---|
| FR-HERO-01 | Shows name, role line, location, and status line inside a terminal window card. |
| FR-HERO-02 | Lines appear with a typing effect: `whoami`, `location`, `status`. Total duration under 4 seconds. |
| FR-HERO-03 | A "Skip" control and any key press or click completes the animation instantly. |
| FR-HERO-04 | With reduced motion on, or JavaScript off, all text shows immediately. |
| FR-HERO-05 | The full text exists in the page content from the start so search engines and screen readers read it without waiting. |
| FR-HERO-06 | CTAs: **View projects** (primary), **Download CV** (secondary), **Contact** (text link). |
| FR-HERO-07 | The status line text comes from content data, so it can change without code edits. |

**Acceptance criteria**
- *Given* reduced motion is on, *when* Home loads, *then* all hero text is visible with no typing animation.
- *Given* the typing is mid-way, *when* I press any key, *then* all lines show at once.
- *Given* I click **Download CV**, *then* the PDF downloads and an analytics event is recorded.

---

## 4. About (F-03)

| ID | Requirement |
|---|---|
| FR-ABOUT-01 | Shows photo, short bio, medium bio, languages, and a "journey" timeline summary. |
| FR-ABOUT-02 | Includes a "hobbies" block in terminal style (e.g. `cat hobbies.txt`) with gaming and PC building. |
| FR-ABOUT-03 | Photo has descriptive alt text, a fixed aspect ratio, and a fallback if it fails to load. |
| FR-ABOUT-04 | Shows a one-line statement on transferable skills from customer-facing work (see doc 02, Section 6). |
| FR-ABOUT-05 | Never shows data from the "Never publish" list in doc 02. |

**Acceptance:** *Given* the About page loads, *then* it shows no phone, address, or birth date anywhere in the visible text or page source.

---

## 5. Skills (F-04)

| ID | Requirement |
|---|---|
| FR-SKILL-01 | Skills appear in groups: Frontend, Backend, Databases, AI and Automation, Networking, Testing, Tools. |
| FR-SKILL-02 | Each skill shows a name and one of three levels: Learning, Comfortable, Strong. |
| FR-SKILL-03 | Levels use text plus a distinct style. Colour is never the only signal. |
| FR-SKILL-04 | Groups appear as terminal windows. On desktop they sit in a grid. On mobile they stack. |
| FR-SKILL-05 | Hovering or focusing a skill may show a one-line note (e.g. where it was used). The note is also available to keyboard and screen reader users. |
| FR-SKILL-06 | A legend explains the three levels. |

**Acceptance:** *Given* a skill is "Learning", *then* the word "Learning" is visible as text, not only shown by colour.

---

## 6. Projects (F-05, F-06)

### 6.1 Project list

| ID | Requirement |
|---|---|
| FR-PROJ-01 | The Projects page lists all non-hidden projects, featured first, then newest first. |
| FR-PROJ-02 | Each card shows thumbnail, title, one-line summary, type label, status, and up to 5 tech tags. |
| FR-PROJ-03 | Filters: by type (All, Personal, University, Client) and by tech tag. |
| FR-PROJ-04 | Filtering updates results instantly, shows a count ("Showing 3 of 6"), and keeps focus where it was. |
| FR-PROJ-05 | The result count is announced to screen readers via a polite live region. |
| FR-PROJ-06 | If no project matches, show: `No projects match. Try clearing a filter.` with a **Clear filters** button. |
| FR-PROJ-07 | The active filter state is reflected in the URL so a filtered view can be shared and survives a refresh. |
| FR-PROJ-08 | The entire card is clickable, but the card has one main link for assistants and keyboard users. |
| FR-PROJ-09 | Home page shows up to 3 featured projects with a **View all projects** link. |

```mermaid
flowchart TD
    A[Load Projects page] --> B[Read filters from URL]
    B --> C[Filter project data]
    C --> D{Any matches?}
    D -- Yes --> E[Render cards + count]
    D -- No --> F[Show empty message + Clear filters]
    E --> G[Visitor changes filter]
    F --> G
    G --> H[Update URL] --> C
```

### 6.2 Project detail

| ID | Requirement |
|---|---|
| FR-PROJ-10 | Each project has its own page at a stable, readable URL based on its slug. |
| FR-PROJ-11 | Sections in order: Overview, Problem, My role, Stack, Approach, Key decisions, Result, Lessons, Links. |
| FR-PROJ-12 | Sections without data are hidden. Overview, Problem, Stack, and Links are required. |
| FR-PROJ-13 | Links show **Live demo** and **Source code** buttons only if the URLs exist. |
| FR-PROJ-14 | University projects show a note: "Built as part of coursework." Client projects show "Built for a real client." |
| FR-PROJ-15 | Previous and next project links appear at the bottom. |
| FR-PROJ-16 | An unknown slug shows the 404 page. |
| FR-PROJ-17 | Code snippets (if any) use readable syntax highlighting with sufficient contrast and a copy button. |

**Acceptance criteria**
- *Given* I choose type "University" and tag "MySQL", *then* only matching projects show, the URL updates, and the count is announced.
- *Given* a project has no live demo URL, *then* no **Live demo** button appears.
- *Given* I open `/projects/does-not-exist`, *then* the 404 page shows.

---

## 7. Timeline (F-07)

| ID | Requirement |
|---|---|
| FR-TIME-01 | Shows education and selected experience in one vertical timeline, newest first. |
| FR-TIME-02 | Each item shows title, organisation, date range, and 1–2 highlight lines. |
| FR-TIME-03 | Items may be filtered by All / Education / Experience. |
| FR-TIME-04 | Current items show "Present" as end date. |
| FR-TIME-05 | Items marked as CV-only in content data never render on the site. |
| FR-TIME-06 | The timeline is a semantic ordered list. Visual connectors are decorative. |

---

## 8. Resume Page (F-09)

| ID | Requirement |
|---|---|
| FR-CV-01 | Page shows a web summary of education, skills, and experience, plus a **Download CV (PDF)** button. |
| FR-CV-02 | Button shows file size and date updated (e.g. `PDF · 120 KB · Updated Nov 2026`). |
| FR-CV-03 | Download uses a fixed file name `Fahim_CV.pdf`. |
| FR-CV-04 | If the file is missing, show an error message and the email fallback. The build should fail before this reaches production. |
| FR-CV-05 | Records an analytics event on click. |

---

## 9. Contact Form (F-08)

### 9.1 Fields and validation

| Field | Rule | Error message |
|---|---|---|
| Name | Required, 2–80 characters | `Please enter your name.` |
| Email | Required, valid format | `Please enter a valid email address.` |
| Subject | Optional, up to 120 characters | `Subject is too long.` |
| Message | Required, 20–2000 characters | `Please write at least 20 characters.` / `Message is too long.` |
| Honeypot | Hidden, must be empty | (no message; silently treated as spam) |

### 9.2 Behaviour

| ID | Requirement |
|---|---|
| FR-CONT-01 | Validation runs on blur for each field and again on submit. |
| FR-CONT-02 | Errors appear next to the field, are linked with `aria-describedby`, and the first invalid field gets focus on submit. |
| FR-CONT-03 | A live character counter shows for the message field. |
| FR-CONT-04 | On submit, the button shows a loading state and is disabled to prevent double sends. |
| FR-CONT-05 | **Success:** form clears, a success panel shows `Message sent. I usually reply within 2 days.` (**TBC** reply time by Fahim), and focus moves to that panel. |
| FR-CONT-06 | **Failure:** an error panel shows `Something went wrong. Your message is still here. Try again or email me directly.` with the email copy button. Typed text is kept. |
| FR-CONT-07 | **Rate limited:** show `Too many messages. Please try again in a few minutes.` |
| FR-CONT-08 | The form shows a privacy note: how data is used and that it is not stored on the site. |
| FR-CONT-09 | The copy-email button copies the address and confirms with `Copied!` (announced to screen readers). |
| FR-CONT-10 | If the form cannot load, the page still shows the email copy button and LinkedIn link. |
| FR-CONT-11 | Pasted text is trimmed. Messages containing only whitespace are invalid. |
| FR-CONT-12 | Records success and failure analytics events with no personal data. |

**Acceptance criteria**
- *Given* the message has 10 characters, *when* I submit, *then* the message error shows, no request is sent, and focus moves to the message field.
- *Given* the service is down, *when* I submit a valid form, *then* the error panel shows and my text remains.
- *Given* a bot fills the honeypot, *then* no email is delivered and the UI still looks successful.

---

## 10. Terminal Widget (F-16)

### 10.1 Behaviour

| ID | Requirement |
|---|---|
| FR-TERM-01 | Opens from the header button or the `` ` `` key (when no input is focused). Closes with Escape or the close button. |
| FR-TERM-02 | Opens as an overlay panel styled as a terminal window. Focus moves to its input. |
| FR-TERM-03 | On close, focus returns to the element that opened it. |
| FR-TERM-04 | Shows a welcome line: `Welcome. Type help to see commands.` |
| FR-TERM-05 | Supports command history with Up and Down arrow keys. |
| FR-TERM-06 | Supports tab completion for command names. |
| FR-TERM-07 | Output is in an `aria-live="polite"` region. |
| FR-TERM-08 | Commands are case-insensitive. Extra spaces are ignored. |
| FR-TERM-09 | Input length is capped at 100 characters. |
| FR-TERM-10 | All output is plain text and links. User input is never rendered as HTML. |

### 10.2 Commands

| Command | Output / action |
|---|---|
| `help` | Lists all commands with one-line descriptions |
| `about` | Short bio, link to About page |
| `skills` | Skill groups and levels |
| `projects` | Numbered list of projects with links |
| `open <name or number>` | Navigates to that project |
| `contact` | Email copy option and link to Contact page |
| `cv` | Starts the CV download |
| `theme dark` / `theme light` | Switches theme |
| `clear` | Clears output |
| `exit` | Closes the terminal |
| Unknown | `command not found: <text>. Type help.` |

```mermaid
flowchart TD
    A[Visitor types command] --> B[Trim + lowercase]
    B --> C{Known command?}
    C -- Yes --> D[Run handler using shared content data]
    C -- No --> E[Print 'command not found']
    D --> F[Print output to log]
    E --> F
    F --> G[Add to history, scroll to latest]
```

**Acceptance criteria**
- *Given* the terminal is open, *when* I type `projects` and press Enter, *then* a list of projects with links appears.
- *Given* I type `<script>alert(1)</script>`, *then* it prints as plain text, not executed.
- *Given* I press Escape, *then* the terminal closes and focus returns to the opener.

---

## 11. Theme (F-10, F-17)

| ID | Requirement |
|---|---|
| FR-THEME-01 | First visit: use the OS colour-scheme preference, otherwise dark. |
| FR-THEME-02 | Toggle switches dark ↔ light immediately with no page reload and no flash of the wrong theme on next load. |
| FR-THEME-03 | The choice is remembered in the browser. If storage is blocked, the site still works for the session. |
| FR-THEME-04 | Both themes meet contrast requirements (see doc 12). |
| FR-THEME-05 | The toggle has an accessible name and announces the current state. |

---

## 12. Motion and Animation (F-18, F-19)

| ID | Requirement |
|---|---|
| FR-MOT-01 | Scroll-reveal animations run once, last under 600 ms, and never hide content from users who cannot see them animate. |
| FR-MOT-02 | `prefers-reduced-motion` turns off typing, parallax, and large movements. Opacity changes may stay. |
| FR-MOT-03 | No animation flashes more than 3 times per second. |
| FR-MOT-04 | Blinking cursor stops after a short time or is replaced by a static block when reduced motion is on. |
| FR-MOT-05 | Animations never block interaction. |

---

## 13. 404 Page (F-15)

| ID | Requirement |
|---|---|
| FR-404-01 | Shows terminal-style message: `bash: <path>: No such file or directory`. |
| FR-404-02 | Offers buttons: **Go home**, **View projects**, and a link to open the terminal. |
| FR-404-03 | Returns a real 404 status and is excluded from the sitemap. |

---

## 14. SEO and Analytics Behaviours

| ID | Requirement |
|---|---|
| FR-SEO-01 | Every page sets a unique title (under 60 characters) and description (under 160). |
| FR-SEO-02 | Every page sets a canonical URL. |
| FR-SEO-03 | Social preview images are provided per page, with a default fallback. |
| FR-AN-01 | Events recorded: `cv_download`, `contact_success`, `contact_error`, `project_open`, `external_link_click`, `theme_change`, `terminal_open`. |
| FR-AN-02 | No event payload contains names, emails, or message text. |

---

## 15. Error and Edge Case Summary

| Situation | Expected behaviour |
|---|---|
| Image fails to load | Show a styled placeholder with alt text. |
| Storage blocked | Theme works for the session only. |
| JavaScript disabled | Content readable. Email and CV link work. Interactive features hidden. |
| Slow network | Skeleton or reserved space. No layout jump. |
| Very long project title | Wraps cleanly, no overflow. |
| Offline | Browser default. Optional friendly offline page is a future idea. |
| Back button after filtering | Returns to the previous filter state. |

---

## 16. Traceability

| Feature | FR group | SRS |
|---|---|---|
| F-01 | FR-HERO | SRS-001, 044 |
| F-02 | FR-NAV | SRS-002 – 006 |
| F-03 | FR-ABOUT | SRS-010, 017 |
| F-04 | FR-SKILL | SRS-011 |
| F-05 / F-06 | FR-PROJ | SRS-012 – 015 |
| F-07 | FR-TIME | SRS-016 |
| F-08 | FR-CONT | SRS-020 – 028 |
| F-09 | FR-CV | SRS-026 |
| F-10 / F-17 | FR-THEME | SRS-040 – 042 |
| F-14 | FR-AN | SRS-054, 055 |
| F-15 | FR-404 | SRS-005 |
| F-16 | FR-TERM | SRS-030 – 034 |
| F-18 / F-19 | FR-MOT | SRS-043, 044 |

---

## 17. Open Items

1. Reply-time promise for the contact success message (suggest "within 2 days").
2. Confirm project filter by tech tag stays in v1.0 (recommended yes).
3. Confirm terminal command list is final for v1.0.

---

## 18. Acceptance Criteria (Document Level)

- [ ] Every Must feature in the PRD has numbered functional requirements.
- [ ] Every requirement can be turned into a test.
- [ ] All error and empty states have defined messages.
- [ ] No requirement contradicts the SRS.

---

## 19. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
