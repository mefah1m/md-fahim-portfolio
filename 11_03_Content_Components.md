# 11_03 — Content, Skills, and Timeline Components

| Field | Value |
|---|---|
| Document | 11_Component_Specifications/11_03_Content_Components.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Template | See 11_00, Section 2 |

Components: Button · CTABanner · WorkWithMeBlock · CopyEmailButton · ExternalLink · ProfilePhoto · HobbyList · LanguageList · Callout · EmptyState · DataTable · SkillChip · SkillGroupCard · SkillLegend · JourneyTimeline · Timeline (TimelineItem, TimelineFilter) · CVDownloadButton

---

## 1. Button

| Field | Specification |
|---|---|
| Purpose | The one button and button-link style for all actions. |
| Description | Renders a `button` or an `a` styled as a button. Variants: `primary`, `secondary`, `link`. Sizes: `md` (default), `lg`. Optional leading or trailing icon. |
| Location | Everywhere. |
| Inputs | `variant`, `size`, `href` (renders a link), `type`, `disabled`, `loading`, `external` (adds safe attributes and "opens in new tab"), `label`. |
| Outputs | Click or link navigation. Optional analytics event name passed by the parent. |
| States | Default, hover, focus-visible, active, disabled, loading. |
| Hover behaviour | Primary: background shift and subtle accent glow limited to the border. Secondary: border and text accent. Link: underline. Touch: pressed state. |
| Loading state | Spinner or `…` text, width kept constant, `aria-busy="true"`, clicks ignored. |
| Error state | N/A. Errors are shown by the parent. |
| Validation | A link with `external` must have an `https` URL. Icon-only buttons require `label`. |
| Animations | Colour and border transitions under 150 ms. No movement. |
| Accessibility | Use `button` for actions, `a` for navigation. Visible focus ring ≥ 3:1. Minimum 44 × 44 px. Disabled uses `aria-disabled` when the button must stay focusable. Text contrast ≥ 4.5:1 (doc 12 tokens). |
| Responsive behaviour | Full width on mobile when `block` is set. Text wraps rather than truncates. |
| Dependencies | Tokens, icon set. |
| Reusability | Single source of button style. No per-page button CSS. |
| Acceptance criteria | *Given* a link with `external`, *then* it opens in a new tab with safe attributes and an accessible hint. *Given* `loading`, *then* clicks do nothing and width does not change. *Given* keyboard focus, *then* a visible ring shows in both themes. |

---

## 2. CTABanner

| Field | Specification |
|---|---|
| Purpose | A reusable closing block that pushes to Contact or CV. |
| Description | A TerminalWindow-styled band with a line of text and up to two buttons. |
| Location | Home, About, Projects, Project detail, Resume. |
| Inputs | `headline`, `primary` (label, href), `secondary` (label, href, event), `note` (optional). |
| Outputs | Navigation. `cv_download` when the secondary is the CV. |
| States | Static. |
| Hover behaviour | Button hover only. |
| Loading state | N/A. |
| Error state | N/A. |
| Validation | One primary button only. Headline under 60 characters. |
| Animations | ScrollReveal. |
| Accessibility | `section` with an accessible name from the headline. Buttons per Button spec. |
| Responsive behaviour | Buttons stack on mobile, side by side from tablet. |
| Dependencies | Button, TerminalWindow. |
| Reusability | Copy comes from page content, not the component. |
| Acceptance criteria | *Given* a CTABanner, *then* exactly one primary button exists in it. *Given* 320 px, *then* both buttons are fully visible and tappable. |

---

## 3. WorkWithMeBlock

| Field | Specification |
|---|---|
| Purpose | Make the freelance and hiring path obvious in plain language (Jordan's journey). |
| Description | Three short columns: What I build, How I work, How to start, then a **Start a conversation** button. |
| Location | Home (Section 5), Contact (Section 4). |
| Inputs | Content from `siteConfig.workWithMe` (three columns, CTA label and link). |
| Outputs | Navigation to `/contact` (hidden on Contact itself, replaced with a link to the form). |
| States | Static. |
| Hover behaviour | Button hover only. |
| Loading state | N/A. |
| Error state | N/A. |
| Validation | Each column has a title and 1–2 short sentences. No jargon. |
| Animations | ScrollReveal. |
| Accessibility | Section with `h2`. Columns are a list or grouped headings, not a table. |
| Responsive behaviour | Three columns on desktop, stacked below 1024 px. |
| Dependencies | Button, SectionHeading, content data. |
| Reusability | Same data on both pages, so copy never drifts. |
| Acceptance criteria | *Given* Home or Contact, *then* the same three columns appear from one data source. *Given* the Contact page, *then* the button scrolls or links to the form, not to itself. |

---

## 4. CopyEmailButton

| Field | Specification |
|---|---|
| Purpose | Share the email without exposing it to scrapers (SRS-027). |
| Description | Button labelled "Copy email". On click it assembles the address in the browser, copies it, and shows `Copied!` for about 2 seconds. **Island (tiny).** |
| Location | Footer, Contact, Resume closing, Privacy, error fallbacks. |
| Inputs | Encoded address parts from config, `label`, `variant`. |
| Outputs | Clipboard write. Announces `Copied!`. No analytics payload with the address. |
| States | Default, copying, copied, failed. |
| Hover behaviour | Standard secondary button hover. |
| Loading state | None (instant). |
| Error state | If the clipboard is blocked, show the address as selectable text in a read-only field with the message `Copy failed. Select the address below.` |
| Validation | Address is assembled only on click or on fallback display. |
| Animations | Label swap with fade, none under reduced motion. |
| Accessibility | Result announced via a polite live region. Button has a clear name. Fallback field is labelled. |
| Responsive behaviour | Full width on mobile in error panels. |
| Dependencies | Button, config, live region helper. |
| Reusability | Used wherever email is needed. Never replace with a plain `mailto:` link in HTML. |
| Acceptance criteria | *Given* I click it, *then* the address is on my clipboard and `Copied!` is announced. *Given* clipboard permission is denied, *then* the fallback field shows. *Given* page source, *then* no full email string exists. |

---

## 5. ExternalLink

| Field | Specification |
|---|---|
| Purpose | Safe, labelled links to other sites (GitHub, LinkedIn, live demos). |
| Description | Link with an external icon and hidden "(opens in new tab)" text. |
| Location | Footer, Contact, About, project links, Resume. |
| Inputs | `href`, `label`, `eventName` (optional), `eventTarget`. |
| Outputs | `external_link_click` with `target` (`github`, `linkedin`, `demo`, `source`). |
| States | Default, hover, focus, visited. |
| Hover behaviour | Underline and icon nudge colour. |
| Loading state | N/A. |
| Error state | If `href` is empty, nothing renders (no empty buttons). |
| Validation | `https` only. Safe link attributes added (NFR-SEC-09). |
| Animations | None. |
| Accessibility | Link text is descriptive. Icon is `aria-hidden`. "Opens in new tab" is available to assistive tech (FR-G-05). |
| Responsive behaviour | Wraps normally. Touch target ≥ 44 px when used alone. |
| Dependencies | Icon set, analytics helper. |
| Reusability | Everywhere external. |
| Acceptance criteria | *Given* any external link, *then* it has safe attributes and an accessible new-tab hint. *Given* a missing URL, *then* no link renders. |

---

## 6. ProfilePhoto

| Field | Specification |
|---|---|
| Purpose | Put a face to the name on About (and optionally Home). |
| Description | Square or portrait photo inside a terminal-style frame, with a fallback. |
| Location | About intro. Optional on Home teaser. |
| Inputs | `src` (responsive set), `alt`, `width`, `height`, `priority` (false by default). |
| Outputs | Image. |
| States | Loaded, loading (reserved space), failed (placeholder with initials or `F_`). |
| Hover behaviour | None. |
| Loading state | Fixed aspect ratio box with a neutral background. |
| Error state | Placeholder keeps the same size. Alt text stays available. |
| Validation | Alt text required (D-02). Location and device metadata stripped from the file (NFR-PRIV-05). |
| Animations | Fade-in only. None under reduced motion. |
| Accessibility | Meaningful alt such as "Fahim smiling in front of a plain wall". Not conveyed by colour. |
| Responsive behaviour | Smaller on mobile, beside text on desktop. AVIF or WebP with sizes. |
| Dependencies | Image pipeline (doc 17). |
| Reusability | One photo per site. |
| Acceptance criteria | *Given* the image fails, *then* a same-size placeholder shows and no layout shifts. *Given* the file, *then* it has no EXIF location. |

---

## 7. HobbyList

| Field | Specification |
|---|---|
| Purpose | Show personality in terminal style (`cat hobbies.txt`). |
| Description | A TerminalWindow with a short list of interests: PC gaming and PC building, plus one line of detail each. |
| Location | About. |
| Inputs | `items` (name, optional note). |
| Outputs | A list. |
| States | Static. |
| Hover behaviour | None. |
| Loading state | N/A. |
| Error state | Hidden if empty (FR-G-09). |
| Validation | Max 6 items. |
| Animations | ScrollReveal only. |
| Accessibility | Real `ul`. Prompt line is decorative. |
| Responsive behaviour | One column, wraps. |
| Dependencies | TerminalWindow. |
| Reusability | Any short list in terminal style. |
| Acceptance criteria | *Given* the list is empty, *then* the section is hidden. *Given* a screen reader, *then* items are read as a list. |

---

## 8. LanguageList

| Field | Specification |
|---|---|
| Purpose | Show spoken languages. |
| Description | Simple list: English, Bengali, Hindi, Urdu. Optional level words kept honest (for example "Fluent"). |
| Location | About, Resume. |
| Inputs | `items` (name, optional level). |
| Outputs | A list. |
| States | Static. |
| Hover behaviour | None. |
| Loading state | N/A. |
| Error state | Hidden if empty. |
| Validation | Names are plain text. |
| Animations | None. |
| Accessibility | `ul`. Level is text. |
| Responsive behaviour | Wraps inline. |
| Dependencies | Content data. |
| Reusability | Two pages, one data source. |
| Acceptance criteria | *Given* About and Resume, *then* both list the same languages from one data source. |

---

## 9. Callout

| Field | Specification |
|---|---|
| Purpose | Highlight honest-authorship notes ("Built as part of coursework", "Built for a real client"). |
| Description | A bordered note with an icon and a short line. Variants: `info`, `client`, `coursework`, `note`. |
| Location | Project header and sections. |
| Inputs | `variant`, `text`, optional link. |
| Outputs | A `note` region. |
| States | Static. |
| Hover behaviour | None. |
| Loading state | N/A. |
| Error state | N/A. |
| Validation | Text under 160 characters. Variant must be one of the listed values. |
| Animations | None. |
| Accessibility | `role="note"`. Icon plus text, never colour alone. Contrast passes in both themes. |
| Responsive behaviour | Full width, wraps. |
| Dependencies | Tokens, icons. |
| Reusability | Any short note. |
| Acceptance criteria | *Given* a university project, *then* the coursework callout shows with text and icon. *Given* greyscale view, *then* meaning is still clear. |

---

## 10. EmptyState

| Field | Specification |
|---|---|
| Purpose | Handle "no results" clearly and kindly. |
| Description | Terminal-style message with an optional action. Example: `No projects match. Try clearing a filter.` |
| Location | Projects (no filter results), Timeline filter. |
| Inputs | `message`, `actionLabel`, `onAction`. |
| Outputs | Action click. |
| States | Static. |
| Hover behaviour | Button hover only. |
| Loading state | N/A. |
| Error state | N/A. |
| Validation | Message under 100 characters. |
| Animations | Fade only. |
| Accessibility | Inside a polite live region so the change is announced. Action is a button. |
| Responsive behaviour | Centred, wraps. |
| Dependencies | Button, TerminalWindow. |
| Reusability | Any empty list. |
| Acceptance criteria | *Given* a filter with no match, *then* the message and **Clear filters** button show and the count reads "Showing 0 of N". |

---

## 11. DataTable

| Field | Specification |
|---|---|
| Purpose | Present small, simple tables (Privacy data list). |
| Description | Semantic table with caption. |
| Location | Privacy. |
| Inputs | `caption`, `columns`, `rows`. |
| Outputs | A table. |
| States | Static. |
| Hover behaviour | Row tint optional. |
| Loading state | N/A. |
| Error state | N/A. |
| Validation | Each column has a header. |
| Animations | None. |
| Accessibility | Real `table`, `caption`, `th scope`. Scrolls inside its own container on small screens with a visible focus-capable wrapper (`tabindex="0"`, labelled). |
| Responsive behaviour | Scroll container or stacked rows below 640 px. |
| Dependencies | Tokens. |
| Reusability | Any simple table. |
| Acceptance criteria | *Given* a screen reader, *then* headers are announced per cell. *Given* 320 px, *then* the page does not scroll sideways. |

---

## 12. SkillChip

| Field | Specification |
|---|---|
| Purpose | Show one skill with its honest level. |
| Description | A small pill: skill name plus level text (Learning, Comfortable, Strong), with a distinct shape or icon per level. |
| Location | Home strip, About groups, Resume. |
| Inputs | `name`, `level` (one of three), `note` (optional one-line). |
| Outputs | A chip. If `note` exists, a tooltip-like description. |
| States | Default, hover, focus (when a note exists). |
| Hover behaviour | Shows the note. Same on keyboard focus and tap. |
| Loading state | N/A. |
| Error state | Build fails if `level` is not one of the three values. |
| Validation | Exactly three allowed levels. No percentages. |
| Animations | None. |
| Accessibility | Level is text. Note is reachable by keyboard and screen readers (FR-SKILL-05), implemented as a disclosure or description, not a hover-only tooltip. Colour is not the only signal (FR-SKILL-03). |
| Responsive behaviour | Chips wrap. On Home they scroll horizontally with an overflow hint, or wrap. Target ≥ 44 px when interactive. |
| Dependencies | Tokens, content data. |
| Reusability | One chip style everywhere. |
| Acceptance criteria | *Given* a "Learning" skill, *then* the word is visible as text. *Given* keyboard focus on a chip with a note, *then* the note appears. |

---

## 13. SkillGroupCard

| Field | Specification |
|---|---|
| Purpose | Group skills by area (Frontend, Backend, Databases, AI and Automation, Networking, Testing, Tools). |
| Description | TerminalWindow with the group name as the title and SkillChips inside. Compact variant for Resume. |
| Location | About, Resume. |
| Inputs | `group` (name, skills), `variant` (`default`, `compact`). |
| Outputs | A group. |
| States | Static. |
| Hover behaviour | None on the card. |
| Loading state | N/A. |
| Error state | A group with no skills is hidden. |
| Validation | Group names come from a fixed list in content schema. |
| Animations | ScrollReveal. |
| Accessibility | Group name is a heading. Skills are a list. |
| Responsive behaviour | Grid of cards on desktop, stacked on mobile (FR-SKILL-04). |
| Dependencies | TerminalWindow, SkillChip. |
| Reusability | Compact variant is text only. |
| Acceptance criteria | *Given* the About page, *then* every non-empty group renders as a card. *Given* the Resume page, *then* the compact variant shows names and levels only. |

---

## 14. SkillLegend

| Field | Specification |
|---|---|
| Purpose | Explain the three levels once. |
| Description | A short list: Learning (new, building skills), Comfortable (use independently), Strong (have used often, confident). Wording agreed with Fahim (doc 02). |
| Location | About, Resume. |
| Inputs | Level definitions from content data. |
| Outputs | A legend. |
| States | Static. |
| Hover behaviour | None. |
| Loading state | N/A. |
| Error state | N/A. |
| Validation | Exactly three entries. |
| Animations | None. |
| Accessibility | Definition list or list. Same shapes or icons as chips. |
| Responsive behaviour | Wraps. |
| Dependencies | SkillChip styles. |
| Reusability | Anywhere chips appear in bulk. |
| Acceptance criteria | *Given* a skills section, *then* the legend appears once, before the groups. |

---

## 15. JourneyTimeline (compact)

| Field | Specification |
|---|---|
| Purpose | Tell the story in 3–4 steps on About without the full timeline. |
| Description | Short horizontal or vertical step list (Dhaka study, move to NZ, AIS start, bootcamp and projects). |
| Location | About. |
| Inputs | `steps` (label, year, one line). |
| Outputs | An ordered list. |
| States | Static. |
| Hover behaviour | None. |
| Loading state | N/A. |
| Error state | Hidden if empty. |
| Validation | 3–4 steps. Dates TBC items are flagged in review, never published as guesses. |
| Animations | Optional step reveal via ScrollReveal. |
| Accessibility | `ol`. Connectors are decorative. |
| Responsive behaviour | Vertical on mobile. |
| Dependencies | Content data. |
| Reusability | Same data source as the full Timeline. |
| Acceptance criteria | *Given* About, *then* it shows 3–4 steps in order and links to Resume for the full timeline. |

---

## 16. Timeline (TimelineItem, TimelineFilter)

| Field | Specification |
|---|---|
| Purpose | Show education and selected experience newest first (F-07). |
| Description | Vertical ordered list. Each item: title, organisation, date range, 1–2 highlights. TimelineFilter toggles All / Education / Experience. Filter is an **island**. The list is static HTML. |
| Location | Resume. |
| Inputs | `items` (type, title, organisation, start, end or "Present", highlights, `cvOnly`), `filter` default `all`. |
| Outputs | Filtered view. Count announcement. |
| States | Item default. Filter: all, education, experience. |
| Hover behaviour | Item tint optional. |
| Loading state | N/A. |
| Error state | If the filter script fails, all items show. |
| Validation | `cvOnly` items are removed at build time and never shipped. Dates valid. |
| Animations | ScrollReveal per item (once). None under reduced motion. |
| Accessibility | `ol`. Dates in machine-readable form with NZ-format text. Filter buttons use `aria-pressed`. Count announced politely. Connector dots `aria-hidden`. |
| Responsive behaviour | Filter hidden below 640 px. Single column. |
| Dependencies | EmptyState, content data. |
| Reusability | Resume only in v1.0. |
| Acceptance criteria | *Given* an item marked `cvOnly`, *then* it does not exist in the page source. *Given* "Education" filter, *then* only education shows and the new count is announced. *Given* a current role, *then* the end date reads "Present". |

---

## 17. CVDownloadButton

| Field | Specification |
|---|---|
| Purpose | One-click CV download with trust details (FR-CV). |
| Description | A primary or secondary Button linking to `/Fahim_CV.pdf` with the `download` attribute. Beneath or beside it: `PDF · 120 KB · Updated Nov 2026`. File size and date are build-time values. **Island (tiny)** for the analytics event only. |
| Location | Home hero and closing CTA, Resume. |
| Inputs | `variant`, `source` (`home_hero`, `home_cta`, `resume`, `terminal`). |
| Outputs | File download. `cv_download` with `source`. |
| States | Default, hover, focus, active. Optional "downloading" is not shown (browser handles it). |
| Hover behaviour | Per Button. |
| Loading state | None. |
| Error state | If the file is missing at build time the build fails. At runtime, an error message with the CopyEmailButton fallback appears if the request fails. |
| Validation | File exists, is a PDF, size under 500 KB, metadata contains no private data (NFR-PRIV-04). |
| Animations | None. |
| Accessibility | Name includes type and size: "Download CV, PDF, 120 KB". |
| Responsive behaviour | Full width on mobile in the hero. |
| Dependencies | Button, analytics helper, build-time file info. |
| Reusability | Same component in all CV placements. |
| Acceptance criteria | *Given* I click it, *then* `Fahim_CV.pdf` downloads and `cv_download` is recorded with `source`. *Given* the CV file is removed, *then* the build fails. |
