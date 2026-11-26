# 11_00 — Component Specifications: Index and Template

| Field | Value |
|---|---|
| Document | 11_Component_Specifications/11_00_Component_Index.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 05 FR, 06 NFR, 10 Page Specifications (all) |
| Feeds | 12 Design System, 14 Animation, 18 Structure, 19 Testing, 22 Copilot |

> **Purpose:** one place that lists every component, who uses it, and the template every component spec follows. Tokens (colours, spacing, type) come from doc 12. Motion comes from doc 14. Breakpoints come from doc 15. Specs here never hard-code visual values.

---

## 1. Spec Files

| File | Contents |
|---|---|
| 11_01_Layout_Components.md | SkipLink, SiteHeader, MobileMenu, ThemeToggle, SiteFooter, Breadcrumbs, PageHeader, SectionHeading, ScrollReveal, ProseContent |
| 11_02_Terminal_Components.md | TerminalWindow, TypedText, PathLabel, TerminalWidget (with command parser), TerminalOpenButton |
| 11_03_Content_Components.md | Button, CTABanner, WorkWithMeBlock, CopyEmailButton, ExternalLink, ProfilePhoto, HobbyList, LanguageList, Callout, EmptyState, DataTable, SkillChip, SkillGroupCard, SkillLegend, JourneyTimeline, Timeline, CVDownloadButton |
| 11_04_Project_Components.md | ProjectCard, ProjectGrid, Filter family, TypeBadge, StatusBadge, TechTagList, and all case study components |
| 11_05_Form_Components.md | ContactForm, FormField, HoneypotField, SubmitButton, FormStatusPanel, CharacterCounter, PrivacyNote |

Where several small parts always ship together (for example the Filter family), one spec covers the family and a **Parts** table lists each part.

---

## 2. Component Spec Template

Every component spec contains these 16 fields, in this order. If a field does not apply, write `N/A` and one reason. Never delete a row.

| # | Field | What to write |
|---|---|---|
| 1 | Purpose | The job it does, in one sentence. |
| 2 | Description | What it looks like and how it behaves. |
| 3 | Location | Pages and components that use it. |
| 4 | Inputs | Props or data fields, with types and defaults in words. |
| 5 | Outputs | Events, callbacks, analytics events, rendered result. |
| 6 | States | Default, focus, active, disabled, selected, and so on. |
| 7 | Hover behaviour | What changes on pointer hover. Touch and keyboard equivalents. |
| 8 | Loading state | What shows while data or action is pending. |
| 9 | Error state | What shows when something fails. |
| 10 | Validation | Input rules. |
| 11 | Animations | Motion rules (see doc 14). Reduced-motion behaviour. |
| 12 | Accessibility | Roles, names, keyboard, announcements, contrast. |
| 13 | Responsive behaviour | Changes by breakpoint. |
| 14 | Dependencies | Other components, data, tokens, libraries. |
| 15 | Reusability | Variants, where else it may be used, what must not change. |
| 16 | Acceptance criteria | Testable Given / When / Then lines. |

---

## 3. Global Component Rules

| # | Rule |
|---|---|
| 1 | Components render meaningful HTML first. Interactivity is added on top (progressive enhancement, NFR-COMP-07). |
| 2 | Static components ship no JavaScript. Only components marked **Island** hydrate. |
| 3 | Components read colours, spacing, radius, and motion from design tokens only (NFR-MAINT-09). |
| 4 | User input is always rendered as text, never as HTML (NFR-SEC-05). |
| 5 | Decorative terminal elements (`>`, `$`, cursor, glow) are `aria-hidden` and carry no information (NFR-A11Y-14). |
| 6 | Every interactive component has a visible focus ring and a target of at least 44 × 44 px (NFR-A11Y-04, 05). |
| 7 | Components never fetch their own content. Pages pass content in as props. |
| 8 | One component, one responsibility. If a component needs more than about 150 lines, split it. |
| 9 | Each component has a unit or component test and an accessibility check (doc 19). |
| 10 | Animations use `transform` and `opacity` only (NFR-PERF-23). |

---

## 4. Component Inventory

Legend: **S** = static (no JS). **I** = island (hydrates). **L** = lazy (loads on first use).

| Component | Type | Used on | Spec file |
|---|---|---|---|
| SkipLink | S | All | 11_01 |
| SiteHeader | S + I (menu) | All | 11_01 |
| MobileMenu | I | All | 11_01 |
| ThemeToggle | I | All | 11_01 |
| SiteFooter | S | All | 11_01 |
| Breadcrumbs | S | Project detail | 11_01 |
| PageHeader | S | All inner pages | 11_01 |
| SectionHeading | S | All | 11_01 |
| ScrollReveal | S + tiny script | Home, About, Projects, Detail, Resume, Contact | 11_01 |
| ProseContent | S | Privacy, About, case studies | 11_01 |
| TerminalWindow | S | Home, About, Resume, Contact, 404 | 11_02 |
| TypedText | I (tiny) | Home hero, 404 | 11_02 |
| PathLabel | S | All pages | 11_02 |
| TerminalWidget | L | All | 11_02 |
| TerminalOpenButton | I | Header, 404, Home hint | 11_02 |
| Button | S | All | 11_03 |
| CTABanner | S | Home, About, Projects, Detail, Resume | 11_03 |
| WorkWithMeBlock | S | Home, Contact | 11_03 |
| CopyEmailButton | I | Footer, Contact, Resume, Privacy, errors | 11_03 |
| ExternalLink | S | Many | 11_03 |
| ProfilePhoto | S | About, Home (optional) | 11_03 |
| HobbyList | S | About | 11_03 |
| LanguageList | S | About, Resume | 11_03 |
| Callout | S | Project detail | 11_03 |
| EmptyState | S | Projects, Timeline | 11_03 |
| DataTable | S | Privacy | 11_03 |
| SkillChip | S | Home, About, Resume | 11_03 |
| SkillGroupCard | S | About, Resume | 11_03 |
| SkillLegend | S | About, Resume | 11_03 |
| JourneyTimeline | S | About | 11_03 |
| Timeline (+ TimelineItem, TimelineFilter) | S + I (filter) | Resume | 11_03 |
| CVDownloadButton | I (tiny) | Home, Resume | 11_03 |
| ProjectCard | S | Home, Projects | 11_04 |
| ProjectGrid | S | Projects, Home | 11_04 |
| Filter family (FilterBar, FilterGroup, FilterChip, FilterPanel, ResultsSummary, ClearFiltersButton) | I | Projects | 11_04 |
| TypeBadge, StatusBadge | S | Cards, Detail | 11_04 |
| TechTagList | S | Cards | 11_04 |
| ProjectHeader, ProjectMeta, LinkButtonGroup | S | Detail | 11_04 |
| ContentsNav | S + I (mobile) | Detail | 11_04 |
| CaseStudySection | S | Detail | 11_04 |
| TechStackList | S | Detail | 11_04 |
| FigureImage, DiagramFigure | S | Detail | 11_04 |
| DecisionList, ResultMetrics, LessonList | S | Detail | 11_04 |
| CodeBlock | S + I (copy) | Detail | 11_04 |
| ProjectPager | S | Detail | 11_04 |
| ContactForm (+ parts) | I | Contact | 11_05 |
| PrivacyNote | S | Contact | 11_05 |

---

## 5. Component Dependency Map

```mermaid
flowchart TD
    subgraph Shell
      SkipLink --> Page
      SiteHeader --> MobileMenu
      SiteHeader --> ThemeToggle
      SiteHeader --> TerminalOpenButton
      SiteFooter --> CopyEmailButton
      Page --> PageHeader --> PathLabel
    end
    subgraph Terminal
      TerminalOpenButton -.lazy.-> TerminalWidget
      TerminalWidget --> CommandParser[Command parser]
      CommandParser --> ContentData[(Content data)]
      TerminalWindow --> TypedText
    end
    subgraph Projects
      ProjectGrid --> ProjectCard --> TypeBadge
      ProjectCard --> StatusBadge
      ProjectCard --> TechTagList
      FilterBar --> ProjectGrid
      ProjectHeader --> LinkButtonGroup --> Button
      CaseStudySection --> DecisionList
      CaseStudySection --> CodeBlock
      CaseStudySection --> FigureImage
    end
    subgraph Contact
      ContactForm --> FormField
      ContactForm --> HoneypotField
      ContactForm --> SubmitButton
      ContactForm --> FormStatusPanel
      FormField --> CharacterCounter
    end
    ContentData --> ProjectGrid
    ContentData --> SkillGroupCard
    ContentData --> Timeline
```

---

## 6. Naming Rules (Summary)

| Item | Rule |
|---|---|
| Component name | PascalCase, a noun: `ProjectCard`. |
| Component file | Same as the name: `ProjectCard.astro` or `ProjectCard.tsx` (doc 17, 18). |
| Props type | `<Name>Props`. |
| CSS hooks | Class names follow doc 21. Tokens only. |
| Test file | `<Name>.test.ts(x)` next to the component. |
| Island suffix | None. Hydration is declared where the component is used, not in its name. |

---

## 7. Acceptance Criteria (Document Level)

- [ ] Every component in Section 4 has a spec with all 16 fields.
- [ ] Every component named in a page spec (doc 10) appears in Section 4.
- [ ] Every Island or Lazy component states its JavaScript cost target.
- [ ] No spec contains hard-coded colours, sizes, or timings.
- [ ] Every spec has at least two testable acceptance criteria.

---

## 8. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
