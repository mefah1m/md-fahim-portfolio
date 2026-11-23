# 11_02 — Terminal Components

| Field | Value |
|---|---|
| Document | 11_Component_Specifications/11_02_Terminal_Components.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Template | See 11_00, Section 2 |

Components: TerminalWindow · TypedText · PathLabel · TerminalOpenButton · TerminalWidget

> The terminal theme supports content. It never replaces it (PRD content-first rule, SRS-034).

---

## 1. TerminalWindow

| Field | Specification |
|---|---|
| Purpose | The signature card style: a window with a title bar that frames content. |
| Description | Rounded card with a title bar (three small decorative dots, then a title such as `fahim@portfolio: ~`) and a body slot. Body can hold text, lists, chips, or a form block. |
| Location | Home hero and skills strip, About intro, hobbies, Resume summary, Contact options, 404. |
| Inputs | `title` (string), `variant` (`default`, `accent`, `plain`), children, `as` heading level if the title is a heading. |
| Outputs | A styled container. |
| States | Default. Optional `focus-within` ring when it contains interactive items. |
| Hover behaviour | Optional subtle border glow for cards that are links. Static windows do not react. |
| Loading state | Skeleton lines with reserved height. |
| Error state | N/A. |
| Validation | Title is plain text, max 40 characters. |
| Animations | Entrance via ScrollReveal. No looping glow. |
| Accessibility | Title bar dots are `aria-hidden`. If the title carries meaning, it is a real heading or labels a `section`. Body text meets contrast rules in both themes. |
| Responsive behaviour | Full width on mobile. Max width per page spec. Padding steps down. Text wraps, never overflows. |
| Dependencies | Tokens (surface, border, radius, shadow). |
| Reusability | Used on almost every page. Variants are tokens only, no per-page styles. |
| Acceptance criteria | *Given* any TerminalWindow, *then* decorative dots are hidden from assistive tech. *Given* 320 px, *then* no horizontal scroll. *Given* both themes, *then* title and body pass contrast. |

---

## 2. TypedText

| Field | Specification |
|---|---|
| Purpose | The hero typing effect, built so content is never delayed or hidden. |
| Description | Renders the full final text in the DOM. A visual-only layer reveals lines one by one over under 4 seconds. A **Skip intro** button and any key press or click finish it at once. **Island (tiny).** |
| Location | Home hero. 404 error window (short version). |
| Inputs | `lines` (array of `{prompt, text}`), `speed` (characters per second, bounded), `skippable` (default true). |
| Outputs | `complete` event. No analytics event. |
| States | Idle, typing, complete, skipped. |
| Hover behaviour | Skip button: standard button hover. |
| Loading state | Full text visible from the first paint. The animation starts after first paint and never delays LCP. |
| Error state | If the script fails, text stays fully visible. |
| Validation | Total duration capped at 4 seconds regardless of text length. |
| Animations | Reveal using clip or opacity per character group, not per-frame DOM rewrites. Cursor blink is replaced by a static block under reduced motion. Never flashes more than 3 times per second. |
| Accessibility | The real text is available to assistive tech once. The animated copy is `aria-hidden`. Skip button is focusable and keyboard operable. Key press skips without moving focus. Reduced motion or JavaScript off: all text shows immediately (FR-HERO-04). |
| Responsive behaviour | Text wraps within the window. Font steps down on narrow screens. No overflow. |
| Dependencies | TerminalWindow, motion rules (doc 14). |
| Reusability | Any short terminal sequence. Not for long text. |
| Acceptance criteria | *Given* reduced motion, *then* all text shows with no animation. *Given* typing, *when* I press any key, *then* all lines show at once and focus stays put. *Given* Lighthouse, *then* LCP is not delayed by this component. |

---

## 3. PathLabel

| Field | Specification |
|---|---|
| Purpose | Show a decorative terminal path such as `~/projects$` that reflects the current page (FR-NAV-09). |
| Description | Small monospace text near the page heading. |
| Location | PageHeader on all inner pages and project detail (`~/projects/edutrack-database$`). |
| Inputs | `path` string derived from the route. |
| Outputs | Decorative text. |
| States | Static. |
| Hover behaviour | N/A. |
| Loading state | N/A. |
| Error state | N/A. |
| Validation | Max 60 characters, truncated with ellipsis if longer. Slug characters escaped. |
| Animations | None. |
| Accessibility | `aria-hidden="true"`. It never replaces Breadcrumbs. |
| Responsive behaviour | May be hidden below 360 px if it crowds the heading. |
| Dependencies | Router path. |
| Reusability | Any page. |
| Acceptance criteria | *Given* a screen reader, *then* the label is not read. *Given* a very long slug, *then* it truncates without overflow. |

---

## 4. TerminalOpenButton

| Field | Specification |
|---|---|
| Purpose | Let people open the TerminalWidget without knowing the keyboard shortcut. |
| Description | Icon button `>_` with an accessible label "Open terminal". Also listens for the `` ` `` key when no input is focused. **Island (tiny).** On first activation it loads the TerminalWidget code. |
| Location | SiteHeader, MobileMenu, 404 page (text variant), Home hero hint (desktop only). |
| Inputs | `variant` (`icon`, `text`). |
| Outputs | Opens the widget. `terminal_open` event. |
| States | Default, hover, focus, pressed (`aria-expanded` true while the widget is open), loading (while the code loads). |
| Hover behaviour | Background tint. Tooltip "Open terminal" optional. |
| Loading state | Small spinner replaces the icon for up to 1 second. If it takes longer, a message appears in the widget panel. |
| Error state | If the widget code fails to load, a short message appears: `Terminal could not load. The normal menu still works.` |
| Validation | Shortcut ignored while typing in inputs, textareas, or editable elements. |
| Animations | None on the button. |
| Accessibility | Name "Open terminal". `aria-expanded` and `aria-controls`. Shortcut documented in a visible hint on desktop. Never the only way to reach any content. |
| Responsive behaviour | Icon only on mobile. Hint text hidden on touch devices. Target ≥ 44 px. |
| Dependencies | TerminalWidget (lazy). |
| Reusability | Header, menu, 404. |
| Acceptance criteria | *Given* no input is focused, *when* I press `` ` ``, *then* the terminal opens. *Given* I am typing in the contact form, *when* I press `` ` ``, *then* the backtick types normally. *Given* the widget code has not loaded, *then* no widget code is in the first page load. |

---

## 5. TerminalWidget

| Field | Specification |
|---|---|
| Purpose | An optional, interactive command line that shortcuts to real pages and content (F-16). |
| Description | Overlay panel styled as a terminal window. Welcome line, scrolling output log, input line with prompt. Commands are parsed from a registry and read from the same content data as the pages (SRS-033). **Lazy island.** |
| Location | Opens over any page. |
| Inputs | Content data (profile, projects, skills, links), command registry, current theme, router. |
| Outputs | Output lines, navigation, CV download, theme changes. Events: `terminal_open`. Optional `terminal_command` with the command **name only**, never arguments, in v1.1. |
| States | Closed, open (idle), running a command, output overflow, error. |
| Hover behaviour | Links in output show underline. Close button hover tint. |
| Loading state | The panel opens with a one-line `loading…` while the code loads. |
| Error state | Unknown command prints `command not found: <text>. Type help.` Handler errors print `something went wrong running that command.` Nothing is thrown to the page. |
| Validation | Input trimmed, lowercased for matching, collapsed spaces, max 100 characters (FR-TERM-09). Arguments are matched against a known list (slug, number). |
| Animations | Panel fades and slides under 200 ms. Output appears instantly (no per-character typing here). None under reduced motion. |
| Accessibility | Dialog panel with an accessible name "Terminal". Focus moves to the input on open. Escape closes. Close button visible. Focus returns to the opener. Does not trap focus permanently: Tab cycles inside while open, and closing is always possible. Output log is `aria-live="polite"` and `role="log"`. Output is plain text and links. Colour is never the only meaning. Page behind remains intact and is not scrolled by the log. |
| Responsive behaviour | Desktop: bottom-right panel or centred modal, about 640 px wide. Mobile: full width, large input, visible close button, input stays above the on-screen keyboard. |
| Dependencies | Command registry, content data, router, theme function, CV URL, TerminalOpenButton, doc 14. |
| Reusability | One instance per page. The command registry is data-driven so v1.1 commands (easter eggs, `ask`) are added without changing the shell. |
| Acceptance criteria | *Given* the terminal is open, *when* I type `projects`, *then* a numbered list with links appears. *Given* I type `<script>alert(1)</script>`, *then* it prints as text and nothing executes. *Given* I press Escape, *then* it closes and focus returns to the opener. *Given* I press Up, *then* the last command returns. *Given* the first page load, *then* no terminal code is loaded. |

### 5.1 Command registry (v1.0)

| Command | Arguments | Output or action | Source |
|---|---|---|---|
| `help` | none | Lists commands with one-line descriptions | Registry |
| `about` | none | Short bio and link to `/about` | Profile data |
| `skills` | none | Groups, skills, levels. Link to `/about#skills` | Skills data |
| `projects` | none | Numbered project list with links | Projects data |
| `open` | number or slug | Navigates to `/projects/[slug]`. Unknown value prints a hint | Projects data |
| `resume` | none | Navigates to `/resume` | Routes |
| `contact` | none | Contact link and email copy action | Config |
| `cv` | none | Starts download of the CV | Config |
| `home` | none | Navigates to `/` | Routes |
| `theme` | `dark` or `light` | Switches theme | Theme function |
| `clear` | none | Clears the log | Local |
| `exit` | none | Closes the terminal | Local |
| (unknown) | any | `command not found: <text>. Type help.` | Local |

Rules: matching is case-insensitive. Output text is escaped. Arguments never reach any network call. Long output is capped (for example 50 lines) with a hint to use the page.

### 5.2 Parser flow

```mermaid
flowchart TD
    A[Enter pressed] --> B[Trim, collapse spaces, limit 100 chars]
    B --> C{Empty?}
    C -- Yes --> Z[Print new prompt only]
    C -- No --> D[Split into command + args]
    D --> E{Command in registry?}
    E -- No --> F[Print command not found]
    E -- Yes --> G{Args valid?}
    G -- No --> H[Print usage hint]
    G -- Yes --> I[Run handler with shared content data]
    I --> J[Append safe output lines]
    F --> K[Add to history, scroll log]
    H --> K
    J --> K
```

### 5.3 Security and safety notes
- Output is built from typed line objects (text, link), never from HTML strings.
- Links in output come only from content data and known routes.
- Command history lives in memory only. It is not stored or sent anywhere.
- v1.1 `ask` or AI commands follow SRS-060 to 063 and doc 25.
