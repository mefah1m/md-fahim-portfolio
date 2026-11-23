# 08 — User Journey

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 08_User_Journey.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 03 PRD, 05 FR, 07 Personas |
| Feeds | 09 Sitemap, 10 Page Specs, 11 Component Specs |

> **Purpose:** map how each persona moves through the site, step by step, so every page and component has a clear job in a real journey.

**How to read the diagrams:** scores run 1 (frustrated) to 5 (delighted). A dip shows a risk. A peak shows a moment to protect.

---

## 1. Journey Principles

| # | Principle |
|---|---|
| 1 | Every page can be a landing page. |
| 2 | The shortest path to a goal (CV, contact, project) is never more than 2 clicks. |
| 3 | The terminal rewards curiosity but never gates content. |
| 4 | Each journey ends with a clear next step: contact, CV, or GitHub. |
| 5 | Errors are recoverable without losing the visitor's work. |

---

## 2. Master Journey (All Personas)

```mermaid
flowchart LR
    A[Awareness<br/>link, search, referral] --> B[First impression<br/>Home hero]
    B --> C[Exploration<br/>About, Projects, Skills]
    C --> D[Evaluation<br/>case study, code, demo]
    D --> E[Decision<br/>is this person a fit?]
    E --> F[Action<br/>CV, contact, GitHub, share]
    F --> G[Follow-up<br/>reply, interview, project]
```

| Stage | Visitor question | Site must provide |
|---|---|---|
| Awareness | "Who is this?" | Good link preview, clear title and description |
| First impression | "Is this relevant to me?" | Hero with role, location, status, CTAs |
| Exploration | "What has he done?" | Skills, featured projects, timeline |
| Evaluation | "Is it real and good?" | Case studies, honest labels, code and demo |
| Decision | "Do I want to talk to him?" | Trust signals, clear communication |
| Action | "How do I proceed?" | Visible CV and Contact |
| Follow-up | "Did it work?" | Confirmation message, fast reply |

---

## 3. Journey 1 — Rina, Recruiter (90 seconds)

**Scenario:** Rina opens a link from Fahim's application email. She must decide: shortlist or skip.

```mermaid
journey
    title Rina — Recruiter screening
    section Arrive
      Click link from email: 4: Rina
      Page loads fast: 5: Rina
    section First impression
      Read hero (role, Auckland, open to roles): 5: Rina
      Notice terminal style, finds it distinctive: 4: Rina
    section Check fit
      Scroll to featured projects: 4: Rina
      Glance at skills and timeline: 4: Rina
    section Act
      Click Download CV: 5: Rina
      Forward link to hiring manager: 4: Rina
```

| Stage | Action | Thought | Emotion | Touchpoint | Risk | Opportunity |
|---|---|---|---|---|---|---|
| Arrive | Opens link | "Hope it loads fast." | Neutral | Home | Slow load, typing animation blocking | Instant text, skippable intro |
| First impression | Reads hero | "Auckland, IT student, open to roles. Good." | Positive | Hero | Role unclear | One-line role, status line |
| Check fit | Scrolls | "Any real projects?" | Curious | Featured projects, Skills | Fake-looking skill bars | Honest levels, type labels |
| Act | Clicks CV | "Got it." | Satisfied | CV button | Wrong or missing CV | Tech CV, file size and date shown |
| Share | Copies URL | "Send to hiring manager." | Positive | Any page | Poor preview card | Strong Open Graph image |

**Critical path (target ≤ 4 clicks, ≤ 90 s):** Home → read hero → Download CV (or Projects → one case study) → Contact.

**Moment of truth:** the first five seconds. If the hero is clear and the page is fast, she stays.

**Failure path:** if the CV button fails, show the error message and the email copy button (FR-CV-04).

---

## 4. Journey 2 — Sam, Engineering Lead (deep dive)

**Scenario:** Sam reviews a shortlist before interviews. He wants evidence of how Fahim thinks.

```mermaid
journey
    title Sam — Technical evaluation
    section Arrive
      Opens Projects page from shortlist: 4: Sam
    section Dive in
      Filters by tech tag: 4: Sam
      Opens a case study: 5: Sam
      Reads decisions and lessons: 5: Sam
    section Verify
      Clicks Live demo: 4: Sam
      Opens GitHub repo and README: 4: Sam
      Runs Lighthouse, tabs through site: 5: Sam
    section Explore
      Opens terminal, types projects: 5: Sam
    section Act
      Sends contact message or tells recruiter: 4: Sam
```

| Stage | Action | Thought | Emotion | Touchpoint | Risk | Opportunity |
|---|---|---|---|---|---|---|
| Dive in | Filters, opens project | "Show me decisions, not just screenshots." | Interested | Projects, case study | Thin project text | Strong case study template |
| Verify | Opens demo and repo | "Is this really his work?" | Sceptical | Links, GitHub | Broken demo, empty README | Check links in CI, honest labels |
| Audit | Tabs, resizes, Lighthouse | "Does he practise what he preaches?" | Testing | Whole site | Keyboard trap, layout bugs, slow | Site passes docs 06 and 19 |
| Explore | Opens terminal | "Let's see if this is just a gimmick." | Curious | Terminal widget | Bugs, XSS, focus trap | Robust parser, safe output |
| Decide | Back to Contact | "Worth an interview." | Positive | Contact page | Hidden contact route | Persistent Contact link |

**Moment of truth:** the first case study. Depth earns trust, thin content ends the session.

**Critical path:** Projects → case study → Source code → Contact.

---

## 5. Journey 3 — Jordan, Small Business Owner (mobile)

**Scenario:** Jordan finds Fahim through a recommendation and checks the site on his phone.

```mermaid
journey
    title Jordan — Client enquiry on mobile
    section Arrive
      Opens link on phone: 4: Jordan
    section Understand
      Reads hero and Work with me block: 4: Jordan
      Opens a client project, reads plain story: 5: Jordan
    section Trust
      Sees screenshots and business result: 5: Jordan
    section Act
      Taps Contact, fills short form: 4: Jordan
      Sees confirmation and reply time: 5: Jordan
```

| Stage | Action | Thought | Emotion | Touchpoint | Risk | Opportunity |
|---|---|---|---|---|---|---|
| Arrive | Taps link | "Is this a developer for me?" | Cautious | Home on phone | Terminal looks like "not for me" | Friendly hero line, normal buttons |
| Understand | Reads Work with me | "Can he build a menu site?" | Hopeful | Work with me block | Jargon | Plain language |
| Trust | Opens client project | "He built one for a real restaurant." | Reassured | Case study | Technical overload | Problem first, tech second |
| Act | Fills form | "Easy enough." | Positive | Contact form | Tiny fields, keyboard covers form | Large inputs, mobile-friendly layout |
| Wait | Gets confirmation | "He will reply." | Relieved | Success panel | No reply promise | Clear reply-time promise, fast follow-up |

**Moment of truth:** the first client project. A plain, visual story makes him contact Fahim.

**Critical path:** Home → Work with me → client project → Contact.

---

## 6. Journey 4 — Casey, Peer / Lecturer

```mermaid
journey
    title Casey — Curious peer
    section Arrive
      Opens link from class chat: 4: Casey
    section Explore
      Reads About and journey timeline: 4: Casey
      Opens the terminal and tries commands: 5: Casey
      Finds an easter egg: 5: Casey
    section Engage
      Checks lessons learned in a project: 4: Casey
      Shares the link or follows on GitHub: 5: Casey
```

**Moment of truth:** the first easter egg or "lessons learned" section. It turns a visit into a recommendation.

---

## 7. Cross-Journey Flows

### 7.1 Primary conversion paths

```mermaid
flowchart TD
    H[Home] -->|View projects| P[Projects]
    H -->|Download CV| CV[(CV PDF)]
    H -->|Contact| C[Contact]
    P --> D[Project detail]
    D -->|Source / Live demo| X[GitHub or demo]
    D -->|Contact| C
    A[About] --> C
    R[Resume] --> CV
    R --> C
    T[Terminal] -->|cv| CV
    T -->|contact| C
    T -->|open n| D
    C --> S{Form result}
    S -->|Success| OK[Confirmation]
    S -->|Error| E[Retry or email fallback]
```

### 7.2 First visit decision flow

```mermaid
flowchart TD
    A[Land on page] --> B{Reads hero?}
    B -- Yes --> C{Relevant?}
    B -- No / slow --> Z[Leaves]
    C -- Yes --> D{Wants proof?}
    C -- No --> Z
    D -- Yes --> E[Projects / case study]
    D -- No, wants contact --> F[CV or Contact]
    E --> G{Convinced?}
    G -- Yes --> F
    G -- No --> Z
    F --> H[Conversion]
```

### 7.3 Terminal discovery flow

```mermaid
flowchart LR
    A[Notices terminal button or hint] --> B[Opens widget]
    B --> C[Types help]
    C --> D{Finds value?}
    D -- Yes --> E[Tries projects, cv, contact]
    D -- No --> F[Presses Escape, returns to normal UI]
    E --> G[Discovers easter egg in v1.1]
    F --> H[Continues with normal navigation]
```

**Rule:** the way out is always obvious. Escape works, the close button is visible, and the page behind stays intact.

---

## 8. Emotional Curve (Target)

```mermaid
xychart-beta
    title "Target emotional curve — Rina (1 low, 5 high)"
    x-axis ["Arrive", "Hero", "Skim", "Projects", "CV", "Share"]
    y-axis "Emotion" 1 --> 5
    line [3, 5, 4, 4, 5, 4]
```

The aim: no dips below 3 in the first minute.

---

## 9. Pain Points and Design Responses

| Pain point | Persona | Design response | Doc |
|---|---|---|---|
| Slow load | All | Performance budget | 06 |
| Typing intro delays reading | Rina | Instant text, skip control | 05 |
| Unclear role | Rina | Role line in hero and title | 10, 13 |
| Fake skill bars | Rina, Sam | Three-level labels | 05 |
| Thin case studies | Sam | Case study template, 3 strong projects at launch | 10, 13 |
| Broken demo or repo link | Sam | Link checker in CI | 19 |
| Terminal bugs or traps | Sam | Escape to close, safe parser, tests | 11, 19 |
| Jargon | Jordan | Plain-language client project template | 13 |
| Terminal intimidates non-tech users | Jordan | Normal menu always present | 10 |
| Form hard on mobile | Jordan | Large fields, clear states | 11 |
| No reply expectation | Jordan | Reply-time promise in confirmation | 05 |
| Bad share preview | Rina | Social images | 16 |

---

## 10. Error and Recovery Journeys

| Situation | What the visitor sees | Recovery |
|---|---|---|
| Form fails | Error panel, text kept | Retry, or copy email |
| CV missing | Error message with email | Contact route |
| Broken link on a project | Link hidden if empty, build blocked if invalid | Fix before release |
| Unknown URL | Terminal-style 404 | Home, Projects, terminal |
| JavaScript off | Readable content, email, CV link | Basic path still works |
| Storage blocked | Theme works for session | None needed |
| Slow phone | Reserved space, no layout jumps | Lightweight pages |

---

## 11. Mobile Journey Notes

- The hero fits one screen at 320 px width with both CTAs visible.
- The menu opens full screen and closes with a thumb-friendly control.
- Filter controls scroll horizontally or collapse into a panel, never overflow the page.
- The form uses the correct keyboard type for email and avoids hidden fields behind the keyboard.
- The terminal widget opens full width on mobile with a large input and visible close button.
- Share and copy actions use the system share sheet where available.

---

## 12. Journey Metrics

| Journey | Success event | Target |
|---|---|---|
| Rina | `cv_download` or `contact_success` in first session | 5%+ of sessions |
| Sam | `project_open` then `external_link_click` | 25%+ of project viewers |
| Jordan | `contact_success` from a client project | Tracked monthly |
| Casey | `terminal_open`, shares | Tracked, no target |
| All | Time to reach CV or Contact | ≤ 10 s |

---

## 13. Open Items

1. Confirm the "Work with me" block ships in v1.0.
2. Confirm which projects will be labelled "client" (Smok'd Grill menus is a candidate).
3. Confirm Home should show terminal discovery as a small hint button, not a pop-up.

---

## 14. Acceptance Criteria (Document Level)

- [ ] Every persona has a mapped journey, critical path, and moment of truth.
- [ ] Every pain point has a design response and an owner document.
- [ ] Every journey ends with a defined action.
- [ ] Error and recovery paths cover all key failure modes.
- [ ] Doc 09 sitemap supports all critical paths in two clicks or fewer.

---

## 15. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
