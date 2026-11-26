# 11_01 — Layout and Shell Components

| Field | Value |
|---|---|
| Document | 11_Component_Specifications/11_01_Layout_Components.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Template | See 11_00, Section 2 |

Components: SkipLink · SiteHeader · MobileMenu · ThemeToggle · SiteFooter · Breadcrumbs · PageHeader · SectionHeading · ScrollReveal · ProseContent

---

## 1. SkipLink

| Field | Specification |
|---|---|
| Purpose | Let keyboard users jump past navigation to the main content. |
| Description | A link, visually hidden until focused. Appears at top left as a button-style link: `Skip to content`. |
| Location | First focusable element on every page, before SiteHeader. |
| Inputs | `targetId` (default `main`), `label` (default "Skip to content"). |
| Outputs | Moves focus to the `main` landmark. |
| States | Hidden, focused (visible), activated. |
| Hover behaviour | Same style as focus. |
| Loading state | N/A, static HTML. |
| Error state | If the target is missing, the build fails a lint check. |
| Validation | `targetId` must exist on the page. |
| Animations | None. Appears instantly. |
| Accessibility | Real `a` with `href="#main"`. `main` has `tabindex="-1"` so focus lands there. Contrast ≥ 4.5:1. Focus ring ≥ 3:1. |
| Responsive behaviour | Same at all sizes. |
| Dependencies | Layout shell. |
| Reusability | One per page. Not variant-able. |
| Acceptance criteria | *Given* I press Tab once, *then* the link appears and Enter moves focus to `main`. *Given* a mouse user, *then* the link is never visible. |

---

## 2. SiteHeader

| Field | Specification |
|---|---|
| Purpose | Provide brand, primary navigation, and global controls on every page. |
| Description | Fixed bar. Left: brand `>fahim_` with decorative cursor. Centre or right: Home, About, Projects, Resume, Contact (button style). Right: TerminalOpenButton and ThemeToggle. Gains a subtle background after 8 px scroll (FR-NAV-03). |
| Location | Top of every page. |
| Inputs | `currentPath` (from the route), nav item list (from site config), `showTerminalButton` (default true). |
| Outputs | Navigation. `terminal_open` and `theme_change` events (through child components). |
| States | At top (transparent), scrolled (solid), menu open (mobile). Link: default, hover, focus, active (`aria-current="page"`). |
| Hover behaviour | Link colour or underline change. Contact button: background shift. |
| Loading state | N/A. Renders at build time. Reserved height prevents layout shift. |
| Error state | If storage is blocked, theme control still works for the session. |
| Validation | Nav items must have unique labels and valid routes (build check). |
| Animations | Background fade on scroll (opacity only). Cursor blink on brand, stops after 6 seconds and is static under reduced motion. |
| Accessibility | `header` landmark with `nav aria-label="Primary"`. Active link has `aria-current="page"`. Brand link has accessible name "Fahim, home". Cursor is `aria-hidden`. Controls have text names. Contrast and focus per doc 12. |
| Responsive behaviour | Below 768 px: links collapse into MobileMenu with a menu button. Terminal and theme controls stay in the header on tablet, move into the menu on mobile (doc 09, Section 5). |
| Dependencies | MobileMenu, ThemeToggle, TerminalOpenButton, Button, tokens. |
| Reusability | One instance. Nav items come from config so adding a page needs no component edit. |
| Acceptance criteria | *Given* I am on `/projects`, *then* "Projects" is active with `aria-current`. *Given* I scroll 10 px, *then* the header gains a background with no layout shift. *Given* reduced motion, *then* the brand cursor does not blink. *Given* a project detail page, *then* "Projects" stays active. |

---

## 3. MobileMenu

| Field | Specification |
|---|---|
| Purpose | Offer full navigation on small screens. |
| Description | A menu button in the header opens a full-screen panel with the nav links, a visible Contact button, then terminal and theme controls at the bottom. **Island.** |
| Location | Inside SiteHeader below 768 px. |
| Inputs | Nav items, `open` state (internal). |
| Outputs | Open and close events. Route change on link click. |
| States | Closed, open, link focused. |
| Hover behaviour | Touch devices: pressed state. Pointer: same as header links. |
| Loading state | N/A. |
| Error state | If JavaScript fails, a plain list of links is shown inline in the header area so navigation still works (FR-G-07). |
| Validation | N/A. |
| Animations | Fade and slight slide, under 200 ms, `opacity` and `transform`. None under reduced motion. |
| Accessibility | Button has `aria-expanded` and `aria-controls`. Panel traps focus while open, closes on Escape, link click, or close button, and returns focus to the menu button (FR-NAV-05). Page behind is inert and does not scroll. Close button visible and ≥ 44 px. |
| Responsive behaviour | Exists only below 768 px. |
| Dependencies | SiteHeader, Button, TerminalOpenButton, ThemeToggle. |
| Reusability | Used only by SiteHeader. Focus-trap helper is a shared utility. |
| Acceptance criteria | *Given* the menu is open, *when* I press Escape, *then* it closes and focus returns to the menu button. *Given* the menu is open, *when* I press Tab repeatedly, *then* focus stays inside. *Given* JavaScript is off, *then* links are still reachable. |

---

## 4. ThemeToggle

| Field | Specification |
|---|---|
| Purpose | Switch between dark and light themes (F-17). |
| Description | Icon button showing the current theme. Writes the theme attribute on the root element and remembers it. **Island.** |
| Location | SiteHeader, MobileMenu. Terminal command `theme dark|light` uses the same function. |
| Inputs | Current theme (from root attribute). |
| Outputs | Theme change. `theme_change` event with `theme=dark|light`. |
| States | Dark, light. Default, hover, focus, pressed. |
| Hover behaviour | Background tint. Tooltip text optional, never the only label. |
| Loading state | N/A. |
| Error state | If storage is blocked, theme works for the session only (FR-THEME-03). |
| Validation | Only `dark` or `light` accepted. |
| Animations | Colour transition under 200 ms. None under reduced motion. No flash on page load: a tiny inline script sets the theme before first paint. |
| Accessibility | Button with name "Switch to light theme" or "Switch to dark theme" (changes with state). Uses `aria-pressed` or a changing label, not both. Icon plus text label in the menu. |
| Responsive behaviour | Icon only in header. Icon plus text in the mobile menu. |
| Dependencies | Theme script, tokens, analytics helper. |
| Reusability | Same component, two placements. |
| Acceptance criteria | *Given* I click the toggle, *then* the theme changes with no reload and the choice persists on refresh. *Given* storage is blocked, *then* the toggle still works until I leave. *Given* first visit with OS set to light, *then* the light theme shows with no flash (FR-THEME-01). |

---

## 5. SiteFooter

| Field | Specification |
|---|---|
| Purpose | Repeat key links, social links, legal, and a direct email option. |
| Description | Four columns on desktop: Explore, Connect, Legal, Small print (doc 09, Section 5). Email appears as a CopyEmailButton. |
| Location | Bottom of every page. |
| Inputs | Nav items, social links, copyright year (build time), email (from config, never printed in plain HTML). |
| Outputs | Navigation, `external_link_click` for GitHub and LinkedIn. |
| States | Link default, hover, focus, visited (subtle). |
| Hover behaviour | Underline or colour shift. |
| Loading state | N/A. |
| Error state | If a social URL is missing, that link is omitted. |
| Validation | URLs valid and https. |
| Animations | None. |
| Accessibility | `footer` landmark. Link groups use headings or `aria-label`. External links say "opens in new tab". Contrast per doc 12. |
| Responsive behaviour | Desktop: 4 columns. Tablet: 2. Mobile: 1, with links wrapping and touch targets ≥ 44 px. |
| Dependencies | CopyEmailButton, ExternalLink, site config. |
| Reusability | One per page. |
| Acceptance criteria | *Given* any page, *then* the footer shows Explore, Connect, Legal, and the year. *Given* page source, *then* no plain email address exists. *Given* 320 px width, *then* nothing overflows. |

---

## 6. Breadcrumbs

| Field | Specification |
|---|---|
| Purpose | Show location on project detail pages and support structured data. |
| Description | `Home › Projects › [Title]`. Last item is plain text. |
| Location | Project detail only. |
| Inputs | Ordered list of `{label, href}`. |
| Outputs | Links. Also outputs `BreadcrumbList` structured data (doc 16). |
| States | Link default, hover, focus. Current item. |
| Hover behaviour | Underline. |
| Loading state | N/A. |
| Error state | N/A. |
| Validation | Last item has no link. At least two items. |
| Animations | None. |
| Accessibility | `nav aria-label="Breadcrumb"` with an ordered list. Current item has `aria-current="page"`. Separators are CSS, not read aloud. |
| Responsive behaviour | Long titles wrap or truncate with a full title available. Never overflow. |
| Dependencies | Page data. |
| Reusability | Works for any future nested page (blog). |
| Acceptance criteria | *Given* a project page, *then* the trail shows three items. *Given* a screen reader, *then* "Breadcrumb" navigation is announced and separators are not read. |

---

## 7. PageHeader

| Field | Specification |
|---|---|
| Purpose | Give each inner page its `h1` with a prompt-style label. |
| Description | Decorative path label (`~/projects$`) above or beside the `h1`, plus an optional one-line intro. |
| Location | About, Projects, Resume, Contact, Privacy, Project detail, 404. |
| Inputs | `title` (required), `intro` (optional), `pathLabel` (optional). |
| Outputs | The page `h1`. |
| States | Static. |
| Hover behaviour | N/A. |
| Loading state | N/A. |
| Error state | Build fails if `title` is missing. |
| Validation | One `h1` per page. |
| Animations | Optional fade-in using ScrollReveal rules. No typing here. |
| Accessibility | `h1` is real text. Path label is `aria-hidden`. Focus moves to the `h1` after client-side navigation (FR-G-04). |
| Responsive behaviour | Type scale steps down on mobile (doc 12). Title wraps cleanly. |
| Dependencies | PathLabel, tokens. |
| Reusability | All inner pages. |
| Acceptance criteria | *Given* any inner page, *then* exactly one `h1` exists. *Given* a very long title, *then* it wraps without overflow. |

---

## 8. SectionHeading

| Field | Specification |
|---|---|
| Purpose | Consistent section titles with a terminal prompt feel. |
| Description | Prompt text (`$ ls featured-projects`) as a decorative prefix, then the plain readable heading text. |
| Location | Every section on every page. |
| Inputs | `text` (required), `level` (`h2` default, or `h3`), `prompt` (optional decorative string), `id` (for anchors). |
| Outputs | A heading with an anchor. |
| States | Static. Focus is not applied unless an anchor link targets it. |
| Hover behaviour | Optional anchor link icon appears. |
| Loading state | N/A. |
| Error state | N/A. |
| Validation | Heading levels do not skip. Lint rule checks. |
| Animations | Via ScrollReveal only. |
| Accessibility | Prompt is `aria-hidden`. The real heading text is always readable plain text. |
| Responsive behaviour | Wraps. Font scales per doc 12. |
| Dependencies | Tokens. |
| Reusability | Used everywhere. |
| Acceptance criteria | *Given* a screen reader, *then* only the plain heading text is read. *Given* the page outline, *then* no heading levels are skipped. |

---

## 9. ScrollReveal

| Field | Specification |
|---|---|
| Purpose | Reveal sections as they enter the viewport. |
| Description | A wrapper that adds a one-time fade and small upward move. Uses one shared observer script. |
| Location | Section wrappers on most pages. |
| Inputs | `delay` (optional, small steps), `as` (element name). |
| Outputs | Adds a class once the element enters view. |
| States | Hidden-initial, revealed. |
| Hover behaviour | N/A. |
| Loading state | Content is visible in HTML without JavaScript. The hidden state is applied only when the script is running. |
| Error state | If the observer is unsupported, everything shows immediately. |
| Validation | Duration under 600 ms (FR-MOT-01). |
| Animations | `opacity` and `transform` only. Runs once. Disabled under reduced motion. |
| Accessibility | Never hides content from assistive tech. Never applied to the hero (LCP) or content needed above the fold. |
| Responsive behaviour | Smaller distance on mobile. |
| Dependencies | Doc 14, tiny shared script (under 1 KB). |
| Reusability | Any section. Not for form fields or error messages. |
| Acceptance criteria | *Given* JavaScript is off, *then* all content is visible. *Given* reduced motion, *then* no movement occurs. *Given* Lighthouse, *then* no CLS from reveals. |

---

## 10. ProseContent

| Field | Specification |
|---|---|
| Purpose | Style long text (Privacy, About story, case study body) for readability. |
| Description | Wrapper that applies the body font, line height, line length, and spacing to headings, paragraphs, lists, links, and quotes. |
| Location | Privacy, About, case study sections. |
| Inputs | Child content. Optional `size`. |
| Outputs | Styled prose. |
| States | Link default, hover, focus, visited. |
| Hover behaviour | Link underline thickens. |
| Loading state | N/A. |
| Error state | N/A. |
| Validation | Max line length 45–80 characters. |
| Animations | None. |
| Accessibility | Body ≥ 16 px, line height ≥ 1.5. Links distinguishable without colour alone. Lists are real lists. |
| Responsive behaviour | Width caps at the readable measure. Images may exceed text width but not the column. |
| Dependencies | Tokens, doc 12 typography. |
| Reusability | Anywhere with long text. |
| Acceptance criteria | *Given* a paragraph at 1280 px, *then* lines are 45–80 characters. *Given* a link in prose, *then* it is underlined or otherwise non-colour distinct. |
