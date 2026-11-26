# 22 — GitHub Copilot Instructions

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 22_GitHub_Copilot_Instructions.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 11 Components, 12 Design System, 14 Animation, 15 Responsive, 17 Architecture, 18 Structure, 19 Testing, 21 Coding Standards |
| Feeds | `.github/copilot-instructions.md` (active copy), 23 Roadmap |

> **Purpose:** tell GitHub Copilot how to write code for this repository so every suggestion is consistent, accessible, fast, and safe.
>
> **How to use this document:**
> 1. Part A (Sections 1 to 3) is for **Fahim**: how to set Copilot up and how to work with it.
> 2. Part B (Section 4) is the **instruction text** to copy into `.github/copilot-instructions.md`. It is written to Copilot, in short imperative rules. Keep that file under about two pages. Long instruction files are followed less reliably.
> 3. Part C (Sections 5 to 9) holds prompt patterns, per-area instruction files, and checklists.
>
> **Verify at setup:** Copilot's instruction-file names and supported locations change over time (repository-wide file, path-specific instruction files, prompt files, and agent mode). Check GitHub's current Copilot documentation and use the supported file names. If the repository-wide file is not supported by your editor version, paste Part B at the start of each chat session.

---

# PART A — For Fahim

## 1. How Copilot Fits This Project

| Fact | Consequence |
|---|---|
| Copilot predicts code from the open files, the instructions, and your prompt | Open the spec and a similar existing file before asking |
| Copilot does not remember earlier sessions | Instructions and docs in the repo are its memory |
| Copilot can be confidently wrong | Every suggestion is reviewed, tested, and checked against the spec |
| Copilot follows short, specific rules better than long, vague ones | Part B is short and concrete |
| Copilot cannot see your design | Point it to tokens, components, and doc numbers |

**Working loop (one small task at a time):**

```mermaid
flowchart LR
    A[Pick one backlog item] --> B[Open its spec + a similar file]
    B --> C[Prompt Copilot with the pattern in Section 5]
    C --> D[Review diff against spec and checklist]
    D --> E[Run lint, types, tests, budgets]
    E --> F{Pass?}
    F -- No --> C
    F -- Yes --> G[Commit with Conventional Commit, open PR]
```

## 2. Setup Checklist

- [ ] Repository created with the structure from doc 18.
- [ ] Doc package copied into `docs/`. Page and component specs in their folders.
- [ ] Part B pasted into `.github/copilot-instructions.md`.
- [ ] Optional path-specific instruction files added (Section 6).
- [ ] Prompt files added if your Copilot version supports them (Section 7).
- [ ] Editor settings: format on save, ESLint and Prettier enabled, TypeScript strict.
- [ ] `docs/` files open or attached as context when working (specs, design tokens, structure).
- [ ] 2-factor authentication on GitHub (NFR-SEC-11).

## 3. Rules for Working With Copilot

| # | Rule |
|---|---|
| 1 | **Spec first.** Never ask Copilot to "build the website". Ask for one component or one function, naming its spec. |
| 2 | **Give context.** Reference the doc, the requirement IDs, and an existing component to imitate. |
| 3 | **Small diffs.** One component or one function per prompt. Review each before moving on. |
| 4 | **Review like a stranger wrote it.** Read every line. Check against the review checklist in doc 21 Section 15. |
| 5 | **Run the checks.** Lint, types, tests, budget script. Copilot's code is not trusted until CI is green. |
| 6 | **Tests with the code.** Ask for tests in the same prompt or the next one. |
| 7 | **Never paste secrets** into any chat. Never paste private data (doc 02 "Never publish"). |
| 8 | **Do not accept** new dependencies, inline styles, raw colours, `any`, or `innerHTML` suggestions. Reject and reprompt. |
| 9 | **Understand before you commit.** If you cannot explain a line in an interview, rewrite it. Sam may ask. |
| 10 | **Content is yours.** Copilot may draft copy, but Fahim writes or rewrites the final text in his own honest voice (doc 13). Do not let it invent claims, numbers, or skill levels. |
| 11 | **Update the docs.** If a suggestion shows a spec gap, fix the spec first, then regenerate the code. |
| 12 | **Say so when AI helped.** Be honest about AI assistance if asked. The documentation-first process is itself a strength to explain. |

---

# PART B — Instruction Text for `.github/copilot-instructions.md`

> Copy everything between the markers into the file. It is written directly to Copilot.

<!-- COPY START -->

```markdown
# Copilot instructions: Fahim's portfolio website

You are helping build a personal portfolio website with a "Command Prompt" (terminal) look.
Planning documents are in `docs/` (01 to 25). Page specs: `docs/10_Page_Specifications/`.
Component specs: `docs/11_Component_Specifications/`. Read the relevant spec before writing code.
If a request conflicts with a spec, say so and ask. Do not silently change behaviour.

## Stack
- Astro (static output) + TypeScript (strict) + React islands + Tailwind CSS on design tokens.
- Content: Astro Content Collections with Zod schemas (`src/content/`). No database.
- Hosting: Cloudflare Pages + Pages Functions (`functions/api/`). Email via an API from the function.
- Tests: Vitest + Testing Library (unit/component), Playwright (E2E), axe-core (a11y), Lighthouse CI.
- Package manager: pnpm. Use only the commands in package.json scripts.

## Golden rules
1. Content first. Terminal styling decorates; it never hides or replaces content.
2. HTML first. Use semantic HTML; JavaScript only enhances. Core content works with JS off.
3. Use Astro components for static UI, small vanilla scripts in `src/scripts/` for simple toggles,
   and React islands ONLY for stateful UI: project filters, contact form, terminal widget.
4. Use design tokens only. Never write raw colours, pixel values, or timings in components.
5. No new dependencies without being asked. Prefer platform features and small helpers.
6. Accessibility, performance budgets, and security are requirements, not extras.
7. Keep changes small: one component or function per task, with its tests.

## Folder map (see docs/18)
- `src/components/<area>/` presentational components (layout, ui, terminal, home, about, skills, resume, projects, case-study, contact)
- `src/content/` content files and `config.ts` schemas
- `src/layouts/` page shells
- `src/lib/` pure logic with no DOM (projects, filters, validation, terminal/, seo, dates, analytics, a11y)
- `src/pages/` routes only; read content and pass props. Keep pages under ~100 lines
- `src/scripts/` tiny client scripts (menu, theme, reveal, copy, typed)
- `src/styles/tokens.css` is the single source of all design tokens
- `functions/api/` serverless endpoints; may import only `src/lib/validation`
- `tests/` unit, component, e2e, a11y, fixtures
- Import direction: pages -> layouts -> components -> lib. Never reverse. No circular imports.
- Use path aliases: `@/components`, `@/lib`, `@/content`, `@/styles`, `@/assets`.

## Naming
- Components/files: PascalCase (`ProjectCard.astro`, `ContactForm.tsx`). Props type: `<Name>Props`.
- Functions: camelCase verb-first (`filterProjects`). Booleans: `is/has/can/should`. Hooks: `useX`.
- Constants: UPPER_SNAKE_CASE. Types: PascalCase, no `I` prefix. Zod schemas: `fooSchema`.
- Files in `src/lib/`: camelCase. Content files and slugs: kebab-case. CSS variables: `--color-accent`, `--space-4`.
- Analytics events are snake_case from docs/05 FR-AN-01 only: cv_download, contact_success,
  contact_error, project_open, external_link_click, theme_change, terminal_open.

## TypeScript
- Strict mode. No `any` (use `unknown` and narrow). No `!` non-null assertions outside tests.
- No `@ts-ignore`. Explicit return types on exported functions. Type-only imports for types.
- Derive types from Zod schemas. Use string-literal unions for fixed sets
  (skill level: learning | comfortable | strong; project type: personal | university | client;
  status: live | in-progress | completed | archived).
- Pure logic returns typed results for expected failures; throw only for programmer errors.

## Components
- One component per file, about 150 lines max; functions about 40 lines max. Split if larger.
- Props are typed and documented. Components never fetch data; pages pass props in.
- Set hydration (`client:visible`, `client:idle`) where the component is used, not inside it.
  Use `client:load` only for the Projects filter island. Never use `client:only` without a reason.
- Reuse existing components (Button, TerminalWindow, SectionHeading, etc.) before creating new ones.
- Each component follows its 16-field spec in docs/11. Handle default, hover, focus, loading,
  error, empty, reduced-motion, and no-JS states where the spec says so.

## State management
- Almost no global state. Filters: URL query params are the source of truth (push history).
- Theme: `data-theme` on the root element; remember in browser storage; must work if storage is blocked.
- Menu, terminal, and form state are local to their component. Terminal history lives in memory only.
- Do not add a state library.

## Styling (Tailwind + tokens)
- Mobile first: base styles for small screens, then `sm` (640), `md` (768), `lg` (1024), `xl` (1440).
- Use semantic tokens (`color-text`, `color-accent`, `color-surface`), never primitives or hex values.
- No arbitrary Tailwind values (`w-[13px]`). No inline styles. No `!important` (except documented
  reduced-motion/print overrides). Spacing only from the scale (space-1 to space-10).
- Body text 16px minimum, line length 45 to 80 characters, line height 1.5 or more.
- Never remove focus outlines. Focus ring: 2px, offset 2px, `color-focus`.
- Repeated class combinations become components. Do not copy and paste class strings.
- Fonts: mono for UI/headings/code, sans for long text. Do not add other fonts.

## Accessibility (WCAG 2.2 AA)
- Right element for the job: `button` for actions, `a` for navigation, lists for lists, `table` for data.
- One `h1` per page; heading levels never skip. Landmarks: header, nav, main, footer.
- Every interactive element is keyboard operable, with a visible focus state and a target of at least 44x44px.
- Decorative terminal symbols (`>`, `$`, cursor, window dots) are `aria-hidden="true"`.
- Form fields: visible label, hint and error linked with `aria-describedby`, `aria-invalid` on error.
  First invalid field gets focus on submit. Never lose the user's typed text.
- Live regions: `aria-live="polite"` for counts and terminal output; `role="alert"` for errors;
  `role="status"` for success. Do not announce every keystroke.
- Dialogs (mobile menu, terminal): focus moves in, stays inside while open, Escape closes, focus returns to the opener.
- Colour is never the only signal. Every image has `alt` (or `alt=""` if decorative).
- External links: `rel="noopener noreferrer"` and a screen-reader hint "opens in new tab".
- Respect `prefers-reduced-motion` and `prefers-color-scheme`.

## Performance
- Budgets per page: JS <= 170 KB, CSS <= 50 KB, fonts <= 100 KB (<= 2 families), above-the-fold images <= 150 KB.
- Hero text/`h1` is the LCP element. No hero image. Never delay it with animation.
- Terminal widget and its JSON index are lazy loaded on first open. Never in initial JS.
- Animate only `transform` and `opacity`, using motion tokens and the inventory in docs/14.
  No animation library, canvas, video, or particles.
- Images: use the Astro image pipeline, explicit width and height, modern formats, lazy below the fold.
- Do heavy work at build time (code highlighting, diagrams as SVG, JSON-LD, image processing).
- Reserve space for images, windows, chips, and counters to avoid layout shift.

## Security and privacy
- Never insert user or terminal input as HTML (`innerHTML`, `dangerouslySetInnerHTML`, `set:html`).
  Terminal output is built from typed line objects (text, link).
- Validate on client AND server with the same shared schema in `src/lib/validation.ts`.
- Secrets only in `functions/` via environment variables. Never in client code, logs, or the repo.
  Never print message text or full email addresses in logs.
- No inline scripts (strict CSP). No new third-party scripts. Only one analytics script is allowed.
- Never add private data (home address, phone, date of birth, student ID or student email) to any file.
- Contact form: honeypot field named `website`, fill-time check, rate limiting, and a no-JS fallback.

## Error handling
- Build-time failures are loud and clear (missing field, duplicate slug, missing alt, missing permission flag).
- Islands catch their own errors and show a small fallback; the page keeps working.
- Third-party failures (analytics, fonts, email) never break rendering.
- User-facing errors say what went wrong and what to do next, using the copy in docs/05 and docs/13.
- No empty `catch` blocks. Always handle rejected promises.

## Comments
- Comment WHY, not WHAT. Reference requirement IDs (`// FR-TERM-09: input capped at 100 characters`).
- No commented-out code. TODOs need a reference: `TODO(F-21): ...`.
- Public functions in `src/lib/` get short JSDoc. Components get a one-line header with the spec reference.

## Testing
- New logic in `src/lib/` gets Vitest unit tests in the same change. Keep logic coverage >= 80%.
- Islands get component tests (states, keyboard, announcements). User flows have Playwright tests (docs/19).
- Every bug fix adds a test. Tests are deterministic (fixed clock, mocked network). Prefer role/label queries.

## Content and copy
- Visible text comes from content data, not hard-coded in components (except small UI labels in the spec).
- Voice: simple words, short sentences, first person, honest. NZ English. No buzzwords ("passionate", "synergy").
- Never invent facts, numbers, skills, projects, or testimonials. Use clearly marked TBC placeholders in
  drafts only; the build must fail on TBC text in production content.
- Skill levels are only: Learning, Comfortable, Strong. No percentages.
- Every project shows type: personal, university, or client. Client projects need `permissionConfirmed`;
  university projects need `courseRulesConfirmed`.

## Git
- Conventional Commits: `feat(scope): summary`, `fix(scope): ...`, `docs`, `refactor`, `test`, `chore`, `ci`, `perf`.
- Branches: `type/short-description`. Small pull requests linked to a requirement or backlog ID.

## When unsure
- Prefer the simplest solution that meets the spec. Ask a clarifying question instead of guessing.
- List which spec sections and requirement IDs you used. Point out any spec gap you found.
- Do not generate more than the requested component or function.
```

<!-- COPY END -->

---

# PART C — Supporting Material

## 4. Why Part B Is Written This Way

| Choice | Reason |
|---|---|
| Short, imperative rules | Copilot follows concrete rules more reliably than prose |
| Folder map and naming in the file | Prevents files in the wrong place and inconsistent names |
| Explicit "never" list (HTML injection, raw values, new dependencies, private data) | These are the mistakes that matter most here |
| Reference to docs and requirement IDs | Lets Copilot (and you) trace code to specs |
| "When unsure, ask" | Reduces confident guessing |
| Budgets and accessibility stated as requirements | Stops "nice but heavy" suggestions |

Keep Part B in sync with docs 11, 12, 17, 18, 19, and 21. When one of those documents changes, update the instruction file in the same pull request.

---

## 5. Prompt Patterns

Use these shapes. Replace the bracketed parts. Always open the spec and one similar file first.

### 5.1 New static component

```text
Create [ComponentName] as an Astro component in src/components/[area]/.
Follow docs/11_Component_Specifications/[file] section [n] exactly (all 16 fields).
Use only semantic design tokens from src/styles/tokens.css. Mobile first.
It must work with JavaScript off. Add the typed Props. Do not add dependencies.
Also add a component test if it has behaviour, and list which requirement IDs you used.
```

### 5.2 New React island

```text
Create [ComponentName] as a React island in src/components/[area]/.
Spec: docs/11_Component_Specifications/[file] section [n]. Requirements: [FR IDs].
Local state only. Typed props. Handle states: [list from spec]. Keyboard and screen reader behaviour per the spec.
Keep it small (budget: [KB]). Then write Testing Library tests for each state and the keyboard flow.
```

### 5.3 Pure logic with tests

```text
In src/lib/[file].ts write [function] with explicit types. Behaviour: [rules from spec].
Return a typed result for expected failures. No DOM, no framework imports.
Then write Vitest tests covering normal, edge, and invalid cases from docs/19 Section 4.
```

### 5.4 Page

```text
Create src/pages/[page].astro using PageLayout. Follow docs/10_Page_Specifications/[file].
Read content from the collections and pass props to components. Sections in the specified order.
Set title, description, canonical, and JSON-LD through the SEO helper. Keep the file under 100 lines.
```

### 5.5 Content schema and checks

```text
Add the Zod schema for [collection] in src/content/config.ts using the fields in docs/17 Section 6.
Add build-time rules: [list]. Add a sample fixture in tests/fixtures. Do not add real private data.
```

### 5.6 Function endpoint

```text
Create functions/api/contact per docs/17 ADR-008 and docs/20 Section 8.
Use the shared schema from src/lib/validation.ts. Check method, origin, content type, size, honeypot,
fill time, and rate limit. Return distinct statuses. Never log message text. Secrets from environment variables only.
Write unit tests with a mocked email API.
```

### 5.7 Review and fix

```text
Review this file against docs/21 Section 15 and docs/22 Part B. List violations (tokens, a11y, types,
security, performance, spec mismatches). Do not rewrite everything: propose minimal changes.
```

### 5.8 Accessibility pass

```text
Check [component] against NFR-A11Y-01 to 16 and its spec's Accessibility row.
List missing roles, names, focus handling, live regions, and contrast problems. Suggest minimal fixes and tests.
```

### 5.9 Test generation

```text
Write Playwright test [E2E-nn] from docs/19 Section 6. Use role and label queries. Mock the contact endpoint.
Run on desktop and a mobile profile. Assert the acceptance criteria from the page spec.
```

### 5.10 Bad prompts to avoid

| Bad | Better |
|---|---|
| "Build my portfolio site" | One component or function at a time, with a spec reference |
| "Make it look cool" | "Apply the card style from docs/12 Section 11" |
| "Add animations" | "Implement A-04 scroll reveal exactly as in docs/14 Section 6" |
| "Fix the bug" | Paste the failing test or steps, expected vs actual, and the file |
| "Write the bio" | Fahim writes the bio. Copilot may suggest edits only |

---

## 6. Optional Path-Specific Instruction Files

If your Copilot version supports path-specific instructions, keep these short files and point each at its folder. If not, add the relevant lines to your prompt. (Check GitHub's current documentation for file names and the way a path pattern is declared.)

| Target | Key rules to include |
|---|---|
| `src/components/**` | Semantic HTML, tokens only, props typed, one component per file, a11y rules, no data fetching, spec reference in header comment |
| `src/components/terminal/**` | Typed output lines (no HTML strings), command registry data-driven, 100-char input cap, Escape closes, focus return, lazy loading, live region `role="log"` |
| `src/components/contact/**` | Shared validation schema, error messages from docs/05, keep text on failure, honeypot `website`, double-submit prevention, status roles |
| `src/lib/**` | Pure functions, no DOM, explicit types, typed results, unit test per function, no default exports |
| `src/content/**` | Schema-first, no private data, alt text required, NZ English, claims verifiable, `published` flag |
| `functions/**` | Import only `lib/validation`, secrets from environment, never log message text, validate method/origin/size, distinct statuses |
| `tests/**` | Deterministic, accessible queries, requirement IDs in names, no live third-party calls |
| `src/styles/**` | Tokens only in `tokens.css`, both themes defined, contrast values recorded, no component styles in global files |
| `docs/**` | Keep IDs and cross-references consistent, update status and open items, no code |

---

## 7. Optional Reusable Prompt Files

If your Copilot version supports reusable prompt files, create small ones for tasks you repeat. Suggested set (names are illustrations):

| Prompt file | Task |
|---|---|
| new-component | Section 5.1 or 5.2 with placeholders |
| new-project-case-study | Fill `_template.md` structure from facts Fahim provides. **Fahim verifies every claim** |
| add-terminal-command | Adds a command to the registry, its test, and the help text |
| a11y-review | Section 5.8 |
| doc-sync | Checks whether code changes require updates in docs 05, 09, 10, 11, 18 |

---

## 8. Known Copilot Pitfalls and Counter-Measures

| Pitfall | What it looks like | Counter-measure |
|---|---|---|
| Invents dependencies | Imports an animation or UI library | Rule 5 in Part B. Reject. Check `package.json` diff in every PR |
| Reaches for `div` and `onClick` | Clickable `div` | A11y rules. ESLint jsx-a11y. Review |
| Raw values | `#3DFF8A`, `13px`, `300ms` | Token rule. Tailwind and lint rules |
| Over-uses React | Everything is an island | Rule 3. Budget check |
| HTML strings in terminal | Builds output with template strings | Security rule. Unit test for escaped output (E2E-11) |
| Forgets the no-JS state | Content only appears after hydration | E2E-15 |
| Forgets reduced motion | Animations always run | E2E-14. Motion tokens only |
| Silent `catch` | Errors swallowed | Error rule. Lint |
| Copies old style | Reproduces a bad pattern from an open file | Keep open files clean. Refactor first |
| Hallucinated facts in copy | Fake metrics, fake clients | Content rule. Claim register (doc 13 Section 9) |
| Large unrequested rewrites | Changes files you did not mention | "Do not generate more than requested". Review the diff |
| Out-of-date API usage | Old framework syntax | Read the current official docs. Pin versions. Prefer examples from the docs |
| Overly clever code | Dense one-liners | Clear over clever (doc 21 principle 1) |
| Weak tests | Tests that only mirror the code | Test behaviour and acceptance criteria. Review test names |

---

## 9. Sync and Maintenance

| Trigger | Action |
|---|---|
| A doc in the dependency list changes | Update Part B and the active file in the same pull request |
| Copilot repeats a mistake twice | Add one short rule to Part B (keep the file short) |
| A rule is never relevant | Remove it |
| Tool versions change (Astro, Tailwind, React) | Re-check Part B stack lines and any syntax-sensitive rule |
| Before each milestone (doc 23) | Re-read Part B and trim it |

Version the instruction file in Git like code. Review changes to it in pull requests.

---

## 10. Acceptance Criteria (Document Level)

- [ ] Part B contains every rule category requested: coding standards, naming, folder structure, component architecture, state management, styling, accessibility, performance, commenting, error handling, file organisation, and best practices.
- [ ] Part B fits in about two pages when pasted into `.github/copilot-instructions.md`.
- [ ] Every rule in Part B traces to docs 06, 12, 14, 15, 17, 18, 19, or 21.
- [ ] A sample component generated with these instructions passes lint, types, and axe on the first review.
- [ ] No instruction asks Copilot to handle secrets, private data, or invented claims.
- [ ] The active `.github/copilot-instructions.md` matches Part B.

## 11. Open Items

1. Confirm the current supported Copilot instruction file names in your editor and GitHub plan.
2. Decide whether to use path-specific and reusable prompt files now or after Milestone 1.
3. Confirm the stack choices that Part B assumes (Tailwind, React islands, Cloudflare).

## 12. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
