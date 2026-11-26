# 11_04 — Project and Case Study Components

| Field | Value |
|---|---|
| Document | 11_Component_Specifications/11_04_Project_Components.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Template | See 11_00, Section 2 |

Components: ProjectCard · ProjectGrid · Filter family · TypeBadge and StatusBadge · TechTagList · ProjectHeader (ProjectMeta, LinkButtonGroup) · ContentsNav · CaseStudySection · TechStackList · FigureImage · DiagramFigure · DecisionList · ResultMetrics · LessonList · CodeBlock · ProjectPager

---

## 1. ProjectCard

| Field | Specification |
|---|---|
| Purpose | Summarise one project and lead to its case study. |
| Description | Window-style card: thumbnail (16:9), title, one-line summary, TypeBadge, StatusBadge, up to 5 tags (3 on Home). The whole card is clickable through one main link on the title (stretched link). |
| Location | Home (featured, up to 3), Projects grid. |
| Inputs | `project` (slug, title, summary, type, status, thumbnail with alt, techTags), `maxTags`, `headingLevel`. |
| Outputs | Navigation to `/projects/[slug]`. `project_open` with `slug`. |
| States | Default, hover, focus-visible, active, image failed. |
| Hover behaviour | Border accent and tiny lift (`transform`). Thumbnail slight zoom within its frame. Touch: pressed state. |
| Loading state | Reserved 16:9 box with neutral background. Image lazy-loads below the fold. |
| Error state | Styled placeholder showing the title text. |
| Validation | Title required. Summary under 120 characters. Thumbnail has alt text (D-02). At most 5 tags rendered. |
| Animations | ScrollReveal once per card. Hover under 200 ms. None under reduced motion. |
| Accessibility | One link per card with a descriptive name (title). No nested interactive elements (FR-PROJ-08). Badges use text. Focus ring wraps the card. |
| Responsive behaviour | 3 columns desktop, 2 tablet, 1 mobile (inside ProjectGrid). Long titles wrap. |
| Dependencies | TypeBadge, StatusBadge, TechTagList, FigureImage logic, tokens. |
| Reusability | Same card on Home and Projects. Compact variant optional for the pager. |
| Acceptance criteria | *Given* a card, *then* it has exactly one link. *Given* a very long title, *then* it wraps without overflow. *Given* the image fails, *then* a placeholder with the title shows at the same size. |

---

## 2. ProjectGrid

| Field | Specification |
|---|---|
| Purpose | Lay out cards responsively. |
| Description | A list of ProjectCards in a responsive grid. Order: featured first, then newest (FR-PROJ-01). |
| Location | Projects, Home. |
| Inputs | `projects` (already filtered and sorted), `columns` override (optional). |
| Outputs | A list. |
| States | Populated, empty (renders EmptyState). |
| Hover behaviour | N/A. |
| Loading state | If filtering is client side there is no load. Initial HTML contains all projects. |
| Error state | N/A. |
| Validation | Hidden projects (`published: false`) never enter the list. |
| Animations | Stagger limited to the first 6 cards, under 600 ms total. None under reduced motion. |
| Accessibility | `ul` of `li`. Filter changes do not move focus. |
| Responsive behaviour | 1 / 2 / 3 columns at the breakpoints in doc 15. |
| Dependencies | ProjectCard, EmptyState. |
| Reusability | Used on Home with a max of 3. |
| Acceptance criteria | *Given* 30 projects, *then* the grid stays usable and fast. *Given* a project with `published: false`, *then* it is absent from the HTML. |

---

## 3. Filter family

> Parts ship together. **Island.** Keep this island under about 8 KB compressed.

### 3.1 Parts

| Part | Role |
|---|---|
| FilterBar | Container for the filter groups, the results summary, and the clear button. |
| FilterGroup | A labelled set of toggle buttons (Type, Technology). |
| FilterChip | One toggle button. `aria-pressed`. |
| FilterPanel | On mobile, a disclosure that holds the groups. Button shows the active count (for example "Filters (2)"). |
| ResultsSummary | Text such as `Showing 3 of 6` inside a polite live region. |
| ClearFiltersButton | Resets all filters. Hidden when none are active (also shown in EmptyState). |

### 3.2 Specification

| Field | Specification |
|---|---|
| Purpose | Let visitors find relevant work fast by type and technology (F-05, US-14). |
| Description | Chips filter the grid instantly with no reload. The active state is written to the URL query (`?type=university&tag=mysql`) and read from it on load (FR-PROJ-07). |
| Location | Projects page. |
| Inputs | Project data (types, tags with counts), initial filters from the URL. |
| Outputs | Filtered list, updated URL (using history replace or push per rule below), result count. |
| States | Chip: default, hover, focus, pressed, disabled (tag with zero results in the current type). Panel: closed, open. |
| Hover behaviour | Chip background and border tint. |
| Loading state | None. Filtering is synchronous. |
| Error state | Unknown values in the URL are ignored and removed. If the script fails, all projects stay visible and filters are hidden. |
| Validation | `type` must be one of All, Personal, University, Client. `tag` must exist in data. Multiple tags use AND within tags and one type at a time. |
| Animations | Cards fade between states, under 200 ms. None under reduced motion. No layout animation. |
| Accessibility | Groups have visible labels. Chips are buttons with `aria-pressed`. The result count is announced politely (FR-PROJ-05). Focus stays where it was (FR-PROJ-04). Panel closes with Escape or **Done**. Active filters are shown as text, not colour only. |
| Responsive behaviour | Desktop and tablet: inline groups that wrap. Mobile: FilterPanel with active count, summary stays visible below the button. Chips never truncate text. |
| Dependencies | ProjectGrid, EmptyState, URL helper, content data. |
| Reusability | Designed for a future blog tag filter by swapping data. |
| Acceptance criteria | *Given* I pick type "University" and tag "MySQL", *then* only matching projects show, the URL updates, and the count is announced. *Given* I reload, *then* the same filter state returns. *Given* I press Back, *then* I return to the previous filter state. *Given* no matches, *then* the empty state and **Clear filters** show. |

---

## 4. TypeBadge and StatusBadge

| Field | Specification |
|---|---|
| Purpose | State honestly who the project was for and how finished it is. |
| Description | Two small labels. Type: Personal, University, Client. Status: Live, In progress, Completed, Archived. Each uses text plus a distinct icon or shape. |
| Location | ProjectCard, ProjectHeader. |
| Inputs | `type` or `status` (enum). |
| Outputs | A label. |
| States | Static. |
| Hover behaviour | None. |
| Loading state | N/A. |
| Error state | Build fails on an unknown value. |
| Validation | Enum only. |
| Animations | None. |
| Accessibility | Text label always visible. Colour is never the only signal (NFR-A11Y-12). Contrast ≥ 4.5:1. |
| Responsive behaviour | Wraps beside each other. |
| Dependencies | Tokens, icons. |
| Reusability | Cards, header, terminal output. |
| Acceptance criteria | *Given* any project, *then* both badges show. *Given* greyscale rendering, *then* labels are still distinguishable. |

---

## 5. TechTagList

| Field | Specification |
|---|---|
| Purpose | Show the technologies used. |
| Description | A list of small tags. Shows the first N and "+X more" when over the limit. |
| Location | ProjectCard. |
| Inputs | `tags`, `max` (5, or 3 on Home). |
| Outputs | A list. Not interactive on cards. |
| States | Static. |
| Hover behaviour | None. |
| Loading state | N/A. |
| Error state | N/A. |
| Validation | Tag names come from the tag list in content data. |
| Animations | None. |
| Accessibility | `ul`. "+X more" has an accessible full list (visually hidden text). |
| Responsive behaviour | Wraps. |
| Dependencies | Tokens. |
| Reusability | Same tag source as the filter. |
| Acceptance criteria | *Given* 8 tags and `max=5`, *then* 5 show and "+3 more" appears with the rest available to assistive tech. |

---

## 6. ProjectHeader (with ProjectMeta and LinkButtonGroup)

| Field | Specification |
|---|---|
| Purpose | Open each case study with identity, honesty, and action links. |
| Description | PathLabel, `h1`, one-line summary, badges, ProjectMeta (date, duration, team size, role), LinkButtonGroup (**Live demo**, **Source code**), and a Callout for coursework or client work. |
| Location | Project detail. |
| Inputs | Project fields, `links` (demo, source), `permissionConfirmed` and `courseRulesConfirmed` flags. |
| Outputs | Links. `external_link_click` with `target=demo|source` and `slug`. |
| States | Link buttons: default, hover, focus. |
| Hover behaviour | Per Button. |
| Loading state | N/A. |
| Error state | A missing URL means that button does not render. If neither exists, a text note explains why (for example "Source is private"). |
| Validation | Client project requires `permissionConfirmed: true`. University project requires `courseRulesConfirmed: true`. Build fails otherwise. |
| Animations | None on header (protect LCP). |
| Accessibility | One `h1`. Buttons describe destination ("Open live demo of EduTrack"). Callout is a `note`. |
| Responsive behaviour | Buttons stack on mobile. Meta wraps. |
| Dependencies | TypeBadge, StatusBadge, Callout, Button, ExternalLink, PathLabel. |
| Reusability | One per project page. The same link data feeds the Links section so URLs never drift. |
| Acceptance criteria | *Given* no demo URL, *then* no **Live demo** button renders and **Source code** takes the primary style. *Given* a client project without permission flag, *then* the build fails. |

---

## 7. ContentsNav ("On this page")

| Field | Specification |
|---|---|
| Purpose | Help long case studies be scanned and navigated. |
| Description | List of section anchors. Sticky sidebar on desktop. Collapsible disclosure on mobile. Highlights the section in view. Hidden when fewer than 4 sections exist. |
| Location | Project detail. |
| Inputs | Sections that exist (id, label). |
| Outputs | In-page anchor navigation. |
| States | Link default, hover, focus, current. |
| Hover behaviour | Underline or tint. |
| Loading state | N/A. |
| Error state | If the observer fails, the list still works as plain anchors. |
| Validation | Anchors map to real section ids. |
| Animations | Smooth scroll only when reduced motion is off. |
| Accessibility | `nav aria-label="On this page"`. Current item has `aria-current="true"`. Disclosure button has `aria-expanded`. Anchor targets receive focus management. |
| Responsive behaviour | Sticky column at 1024 px and up. Disclosure below. |
| Dependencies | CaseStudySection ids. |
| Reusability | Future blog posts. |
| Acceptance criteria | *Given* a project with 3 sections, *then* the nav is hidden. *Given* 6 sections, *then* it shows and highlights the section in view. |

---

## 8. CaseStudySection

| Field | Specification |
|---|---|
| Purpose | Consistent wrapper for each case study section. |
| Description | `section` with a prompt-style heading (`$ cat problem.txt`) and a ProseContent body. |
| Location | Project detail (Overview to Links). |
| Inputs | `id`, `title`, `required`, children. |
| Outputs | A section with an anchor. |
| States | Static. |
| Hover behaviour | Anchor icon on heading hover. |
| Loading state | N/A. |
| Error state | Required section with no content fails the build. Optional empty sections are not rendered (FR-PROJ-12). |
| Validation | Required: Overview, Problem, Stack, Links. |
| Animations | ScrollReveal. |
| Accessibility | Heading level `h2`. `aria-labelledby` links the section to its heading. |
| Responsive behaviour | Text column up to the readable width. |
| Dependencies | SectionHeading, ProseContent. |
| Reusability | Also for future long-form pages. |
| Acceptance criteria | *Given* an optional section with no data, *then* no heading or empty box renders. |

---

## 9. TechStackList

| Field | Specification |
|---|---|
| Purpose | Show the stack grouped by category. |
| Description | Groups (Frontend, Backend, Database, Tools, Other) each with a short list. Optional one-line reason per item. |
| Location | Project detail, Stack section. |
| Inputs | `groups` (name, items with optional reason). |
| Outputs | A list. |
| States | Static. |
| Hover behaviour | None. |
| Loading state | N/A. |
| Error state | Hidden group if empty. |
| Validation | Items from the shared tag list. |
| Animations | None. |
| Accessibility | Nested lists with group headings. |
| Responsive behaviour | Two columns from tablet. |
| Dependencies | Content data. |
| Reusability | Same tag data as filters. |
| Acceptance criteria | *Given* a project, *then* each tag in the Stack section also exists in the filter list. |

---

## 10. FigureImage

| Field | Specification |
|---|---|
| Purpose | Display screenshots with proper sizing and captions. |
| Description | Responsive image in a `figure` with an optional `figcaption`. |
| Location | Case study sections, About photo (via ProfilePhoto). |
| Inputs | `src` set, `alt`, `width`, `height`, `caption`, `priority` (false). |
| Outputs | An image. |
| States | Loading, loaded, failed. |
| Hover behaviour | Optional click-to-enlarge (v1.1). None in v1.0. |
| Loading state | Reserved aspect box. Lazy loading. |
| Error state | Placeholder with caption text. |
| Validation | Alt text required. Max 6 images per project. Width and height set. No client-private data visible in screenshots (blur or fake it). |
| Animations | Fade-in. None under reduced motion. |
| Accessibility | Informative alt describing what the image shows. Decorative images use empty alt. |
| Responsive behaviour | `sizes` set per layout. AVIF or WebP. Never wider than the column. |
| Dependencies | Image pipeline. |
| Reusability | All images in content. |
| Acceptance criteria | *Given* an image without alt, *then* the build fails. *Given* slow network, *then* no layout shift occurs. |

---

## 11. DiagramFigure

| Field | Specification |
|---|---|
| Purpose | Show architecture or flow diagrams with a text alternative. |
| Description | A pre-rendered SVG (built from Mermaid or drawn) in a figure, with a visible or expandable text description. |
| Location | Approach section. |
| Inputs | `svg` source or file, `title`, `description` (text alternative), `caption`. |
| Outputs | A diagram. |
| States | Static. |
| Hover behaviour | None. |
| Loading state | Inline or lazy SVG with reserved size. |
| Error state | Show the text description alone. |
| Validation | Description required. Colours come from tokens so both themes work. |
| Animations | None. |
| Accessibility | `role="img"` with `aria-labelledby` and a longer description via text on the page. Contrast of lines and labels meets 3:1. |
| Responsive behaviour | Scrolls horizontally inside its own container if wider than the screen, with a keyboard-focusable wrapper. |
| Dependencies | Build step for diagram rendering (doc 17). |
| Reusability | Any diagram. |
| Acceptance criteria | *Given* a diagram, *then* a text description is available. *Given* dark and light themes, *then* it stays readable in both. |

---

## 12. DecisionList

| Field | Specification |
|---|---|
| Purpose | Show engineering judgement: decision, options considered, reason. Sam's key section. |
| Description | List of small cards or a two-column table: **Decision** and **Why**, with optional "Options considered". |
| Location | Key decisions section. |
| Inputs | `decisions` (title, options, reason). |
| Outputs | A list. |
| States | Static. |
| Hover behaviour | None. |
| Loading state | N/A. |
| Error state | Section hidden if empty. |
| Validation | Each decision has a reason. Max 6. |
| Animations | ScrollReveal. |
| Accessibility | Definition list or ordered list. If a table is used, it has headers. |
| Responsive behaviour | Cards stack on mobile. |
| Dependencies | ProseContent. |
| Reusability | Future blog posts. |
| Acceptance criteria | *Given* a decision with no reason, *then* the build fails. |

---

## 13. ResultMetrics

| Field | Specification |
|---|---|
| Purpose | Present true outcomes and numbers. |
| Description | A short list of result lines, optionally with a number and unit. Only facts that can be verified. |
| Location | Result section. |
| Inputs | `results` (label, value optional, note). |
| Outputs | A list. |
| States | Static. |
| Hover behaviour | None. |
| Loading state | N/A. |
| Error state | Hidden if empty. |
| Validation | No invented numbers. Each number has a source in the case study text (review rule). |
| Animations | No counting animations. |
| Accessibility | List semantics. Units spelled out where unclear. |
| Responsive behaviour | Grid on desktop, stack on mobile. |
| Dependencies | Tokens. |
| Reusability | Any outcomes block. |
| Acceptance criteria | *Given* a metric, *then* it has a label and is present in text, not only in an image. |

---

## 14. LessonList

| Field | Specification |
|---|---|
| Purpose | Show reflection and honest growth (Casey, Sam). |
| Description | Short list of lessons, each one or two sentences. |
| Location | Lessons section. |
| Inputs | `lessons` (strings). |
| Outputs | A list. |
| States | Static. |
| Hover behaviour | None. |
| Loading state | N/A. |
| Error state | Hidden if empty. |
| Validation | 2–5 items recommended. |
| Animations | ScrollReveal. |
| Accessibility | `ul`. |
| Responsive behaviour | Single column. |
| Dependencies | ProseContent. |
| Reusability | Future blog posts. |
| Acceptance criteria | *Given* lessons exist, *then* they render as a list under the Lessons heading. |

---

## 15. CodeBlock

| Field | Specification |
|---|---|
| Purpose | Show short code samples readably. |
| Description | Pre-highlighted block (build time) with a language label and a **Copy** button. Max 3 per project, 30 lines each. **Tiny island** for copy only. |
| Location | Approach and Decisions sections. |
| Inputs | `code`, `language`, `filename` (optional), `caption`. |
| Outputs | Rendered block. Copy action with `Copied!` announcement. |
| States | Default, copied, copy failed. |
| Hover behaviour | Copy button appears or becomes prominent on hover and always on focus. |
| Loading state | N/A. Highlighting is done at build time, no highlighter in the browser. |
| Error state | Copy failure shows `Copy failed. Select the text.` |
| Validation | Line and block limits enforced at build. No secrets or credentials (secret scan). |
| Animations | Label swap only. |
| Accessibility | Scrollable region is focusable with a label. Contrast passes in both themes (FR-PROJ-17). Copy button has a name. Result announced. |
| Responsive behaviour | Scrolls inside itself. Never forces page scroll. |
| Dependencies | Build-time highlighter, live region helper. |
| Reusability | Any code in content. |
| Acceptance criteria | *Given* a 40-line snippet, *then* the build fails the limit. *Given* a narrow screen, *then* only the block scrolls. |

---

## 16. ProjectPager

| Field | Specification |
|---|---|
| Purpose | Keep visitors exploring (FR-PROJ-15). |
| Description | **← Previous project** and **Next project →** links with titles, in the same order as the Projects list. |
| Location | Project detail bottom. |
| Inputs | `previous`, `next` (slug, title). |
| Outputs | Navigation. `project_open`. |
| States | Link default, hover, focus. |
| Hover behaviour | Arrow shift (transform) and underline. |
| Loading state | N/A. |
| Error state | Hidden at list ends. |
| Validation | Targets exist. |
| Animations | None. |
| Accessibility | `nav aria-label="More projects"`. Link text includes the project title. |
| Responsive behaviour | Stacks on mobile. |
| Dependencies | Sorted project list. |
| Reusability | Future blog posts. |
| Acceptance criteria | *Given* the first project, *then* only **Next** shows. *Given* the last, *then* only **Previous** shows. |
