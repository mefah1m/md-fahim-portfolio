# 21 — Coding Standards

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 21_Coding_Standards.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 06 NFR (MAINT, SEC, A11Y, PERF), 11 Components, 12 Design System, 14 Animation, 15 Responsive, 17 Architecture, 18 Structure, 19 Testing, 20 Deployment |
| Feeds | 22 GitHub Copilot Instructions, 23 Roadmap |

> **Purpose:** one set of rules for how code is written, named, styled, tested, reviewed, and committed. The rules are specific enough to be checked by tools (linter, formatter, type checker, CI), and short enough to be remembered. Doc 22 turns these rules into instructions for GitHub Copilot.
>
> **Principle:** a rule that a tool cannot enforce will be broken. Every rule below names its enforcer where possible. Examples are small illustrations only. No feature code is included.

---

## 1. Principles

| # | Principle | Meaning |
|---|---|---|
| 1 | **Clear over clever** | Code is read far more than written. Prefer the obvious version. |
| 2 | **Small pieces** | Small files, small functions, one job each (doc 18 limits). |
| 3 | **HTML first** | Meaningful, semantic HTML before CSS and JavaScript. Interactivity enhances. |
| 4 | **Tokens, not values** | No raw colours, pixels, or timings in components (doc 12, NFR-MAINT-09). |
| 5 | **Types are documentation** | Strict TypeScript. No `any`. |
| 6 | **Accessible by default** | Accessibility is part of "done", not a later pass. |
| 7 | **Budgets are requirements** | JavaScript, CSS, font, and image budgets block the build (NFR-PERF-26). |
| 8 | **Safe by default** | Input is data, never markup. Secrets never leave the host. |
| 9 | **Tested where it matters** | Logic gets unit tests. Flows get E2E tests (doc 19). |
| 10 | **Boring technology** | New dependencies need a written reason (SRS DC-04). |

---

## 2. Tooling That Enforces the Standards

| Tool | Enforces | Runs |
|---|---|---|
| TypeScript (strict) | Types, null safety | Editor, `typecheck`, CI |
| ESLint (with TypeScript, Astro, React, import, and jsx-a11y rules) | Code rules, accessibility lint, import direction, no circular imports | Editor, `lint`, CI |
| Prettier | Formatting. No style debates | Save, `format`, CI |
| `.editorconfig` | Indentation, line endings, final newline | Editor |
| Tailwind lint rule | No arbitrary values, class order | `lint` |
| Stylelint (optional) | CSS in `tokens.css` and `global.css` | `lint` |
| Husky or lint-staged (optional) | Format and lint staged files before commit | Pre-commit |
| Commitlint (optional) | Conventional Commit messages | Commit message hook |
| Vitest, Testing Library, Playwright, axe-core | Behaviour and accessibility | Doc 19 |
| Budget, content, and image scripts | Budgets, schema, private data, alt text, EXIF | `check:*` scripts, CI |
| Dependabot | Dependency update pull requests | Weekly |

Rule: CI runs the same commands as the local `ci` script. If it passes locally, it passes in CI.

---

## 3. Language and Compiler Rules (TypeScript)

| # | Rule | Enforced by |
|---|---|---|
| 1 | `strict` mode on. Also `noUncheckedIndexedAccess`, `noImplicitOverride`, `exactOptionalPropertyTypes` where practical | `tsconfig` |
| 2 | **No `any`.** Use `unknown` and narrow it. If truly unavoidable, add a comment with the reason and a ticket | ESLint |
| 3 | No non-null assertions (`!`) except in tests. Handle `null` and `undefined` explicitly | ESLint |
| 4 | No `@ts-ignore`. `@ts-expect-error` only with a comment explaining why | ESLint |
| 5 | Prefer `type` for unions and props, `interface` for object shapes that may be extended. Pick one per file and stay consistent | Review |
| 6 | Use type-only imports for types | ESLint |
| 7 | Derive types from Zod schemas so the schema and the type never drift | Review |
| 8 | Use string-literal unions or enums-as-const for fixed sets (skill level, project type, status) | Review |
| 9 | Exported functions have explicit return types. Local helpers may infer | ESLint |
| 10 | Use `readonly` and `as const` for data that must not change | Review |
| 11 | No default exports in `lib/`. Components and pages follow the framework's convention | ESLint |
| 12 | Avoid enums with side effects. Avoid classes unless a framework requires them. Prefer plain functions | Review |

---

## 4. Naming Conventions

(Repeats and extends doc 18 Section 3. If the two differ, doc 18 wins for file placement and this document wins for code style.)

| Item | Convention | Example |
|---|---|---|
| Component files and names | PascalCase | `ProjectCard.astro`, `ContactForm.tsx` |
| Props type | `<ComponentName>Props` | `ProjectCardProps` |
| Functions | camelCase, verb first | `filterProjects`, `parseCommand` |
| Boolean variables | Start with `is`, `has`, `can`, `should` | `isOpen`, `hasError` |
| Constants | `UPPER_SNAKE_CASE` for true constants | `MAX_MESSAGE_LENGTH` |
| Hooks | `use` prefix | `useTerminal` |
| Event handler props | `on` prefix | `onSubmit`, `onClose` |
| Event handler functions | `handle` prefix | `handleSubmit` |
| Types and interfaces | PascalCase, no `I` prefix | `Project`, not `IProject` |
| Zod schemas | camelCase plus `Schema` | `contactSchema` |
| Files in `lib/` | camelCase | `filters.ts` |
| Content files | kebab-case slug | `edutrack-database.md` |
| CSS custom properties | kebab-case with prefix | `--color-accent`, `--space-4` |
| Data attributes | kebab-case | `data-theme`, `data-motion` |
| Analytics events | snake_case from doc 05 FR-AN-01 | `cv_download` |
| Test files | `<name>.test.ts(x)` beside the code, or in `tests/` per doc 18 | `filters.test.ts` |
| Branches | `type/short-description` | `feat/project-filters` |

Naming rules:
- Names describe **what**, not **how**: `visibleProjects`, not `filteredArrayResult`.
- No abbreviations except common ones (`id`, `url`, `src`, `alt`, `ui`).
- No single-letter names except loop indexes and short callbacks.
- Spelling: NZ English in user-visible text. Code identifiers use plain English words with the common spelling (`color` in CSS and tokens, as the platform uses it).

---

## 5. File and Code Organisation

| Rule | Detail |
|---|---|
| One component per file | Tiny private helpers may share the file |
| Size limits | Component about 150 lines, function about 40 lines, page about 100 lines (doc 18 Section 5) |
| Import direction | `pages` → `layouts` → `components` → `lib`. Never reverse. Enforced by lint |
| No circular imports | Lint rule |
| Path aliases | `@/components`, `@/lib`, `@/content`, `@/styles`, `@/assets` |
| No deep imports across features | Import from the folder's `index` |
| Import order | 1) built-ins, 2) external packages, 3) aliased internal, 4) relative, 5) styles. Blank line between groups. Sorted by the linter |
| Pure logic in `lib/` | No DOM, no framework imports, easy to unit test |
| Components never fetch data | Pages pass data in as props (doc 11_00 rule 7) |
| Functions import only `lib/validation` | No UI imports in `functions/` |
| Dead code | Delete it. Git remembers |
| Commented-out code | Not allowed in commits |

### Order inside a file

1. Imports
2. Types and constants
3. Main export (component or function)
4. Small helpers below the main export
5. No side effects at module top level, except registering tiny scripts that are documented

---

## 6. Astro, React, and Vanilla Scripts

### 6.1 Which tool for which job (ADR-002)

| Need | Use |
|---|---|
| Static markup, layout, content display | **Astro component**. Ships zero JavaScript |
| Simple toggles (menu, theme, reveal, copy) | **Small vanilla TypeScript script** in `src/scripts/` |
| Stateful UI (filters, contact form, terminal) | **React island** |
| Server logic | **Function** in `functions/` |

If a new feature could be an Astro component or a script, it **must not** be a React island.

### 6.2 Astro components

| Rule | Detail |
|---|---|
| Props | Typed with a `Props` interface at the top. Provide defaults in words in the spec (doc 11) and in code |
| Slots | Use named slots for composition. Do not pass large HTML strings as props |
| Hydration | Set the directive where the component is **used**, not inside it. Prefer `client:visible` or `client:idle`. Use `client:load` only where doc 17 says so (Projects filters). Never `client:only` unless justified |
| Data | Read content in pages. Pass plain objects to components |
| Scoped styles | Prefer Tailwind classes with tokens. Component `<style>` blocks only for things utilities cannot express, and they must use tokens |
| Head content | Only in layouts through the SEO helper |

### 6.3 React islands

| Rule | Detail |
|---|---|
| Function components and hooks only | No class components |
| Keep islands small | Under the sizes in doc 18 Section 5. Measure with the budget script |
| State | Local state first. URL for filters. Browser storage only for theme. No global store (ADR-010) |
| Effects | `useEffect` only for syncing with the outside world (URL, listeners, focus). Clean up listeners and timers |
| Derived data | Compute during render. Do not copy props into state |
| Memoisation | Only after measuring. No premature `useMemo` or `useCallback` |
| Keys | Stable IDs, never array index for reorderable lists |
| Error handling | Each island catches its own errors with a fallback so the page never breaks (doc 17 Section 8) |
| Forms | Controlled inputs. Use a real `<form>` element so the form also works as a normal POST with JavaScript off (ADR-008) |
| Libraries | No UI kit or animation library in v1.0. React and the framework only |

### 6.4 Vanilla scripts

| Rule | Detail |
|---|---|
| Size | Each script under about 1 KB to 3 KB compressed. Budget enforced |
| Structure | Export an `init()` function. Do nothing if the needed element is missing |
| Selectors | Use `data-*` hooks (for example `data-menu-button`), never styling classes |
| Events | Add listeners once. Remove them if the element can be removed |
| No globals | Do not attach to `window` except where a documented contract requires it |
| Theme script | Delivered as a tiny external file in the head (ADR-011) |

---

## 6A. State Management Rules

| State | Where it lives |
|---|---|
| Project filters | **URL query parameters** are the source of truth. Use history push so Back works. Invalid values are ignored (doc 10_03) |
| Theme | `data-theme` on the root element, remembered in browser storage. Works when storage is blocked |
| Menu open, terminal open | Local component state |
| Form values and status | Local state in `ContactForm`, using the shared schema |
| Terminal history | In memory only. Never stored or sent |
| Content | Build-time collections. No runtime fetching of content |
| Cross-island communication | Use DOM events or the URL. Do not build a global store |

Rule: if you are about to add a state library, stop and write a decision note instead.

---

## 7. Styling Conventions

| # | Rule | Enforced by |
|---|---|---|
| 1 | Colours, spacing, radius, shadows, type sizes, and motion come from **design tokens** only (doc 12) | Tailwind config and lint |
| 2 | **No arbitrary values** such as `w-[13px]` or `text-[#3dff8a]` | Lint |
| 3 | Use **semantic** colour tokens (`color-text`, `color-accent`). Never primitives like `green-400` in components | Review and lint |
| 4 | Mobile first. Base styles for small screens, then `sm`, `md`, `lg`, `xl` for larger (doc 15) | Review |
| 5 | Use logical, fluid layout: grid, flexbox, `clamp`, `rem`. No fixed pixel widths for layout | Review |
| 6 | Font sizes in `rem`. Body never below 16 px | Review and tests |
| 7 | One theme mechanism: CSS variables switched by `data-theme`. No duplicate dark and light class sets in components | Review |
| 8 | No `!important` except in documented reduced-motion or print overrides | Lint |
| 9 | No inline styles, except dynamic values that cannot be expressed otherwise (set through a CSS variable) | Lint |
| 10 | Repeated class combinations become **components**, not copy-pasted strings | Review |
| 11 | Focus styles are never removed. `outline: none` is forbidden unless replaced by a visible equivalent | Lint and axe |
| 12 | Hover effects are enhancements. Provide a focus equivalent | Review |
| 13 | Print styles live in `print.css`. Print is light and ink-friendly | Doc 10_05 |
| 14 | Order Tailwind classes with the official plugin | Prettier |
| 15 | Z-index values come from a small scale in the tokens file | Review |

---

## 8. Accessibility Rules for Code

| # | Rule | Check |
|---|---|---|
| 1 | Use the **right element**: `button` for actions, `a` for navigation, `ul`/`ol` for lists, `table` for data | ESLint jsx-a11y, axe |
| 2 | One `h1` per page. Heading levels never skip | axe |
| 3 | Every interactive element is keyboard operable with a visible focus ring | E2E, axe |
| 4 | Target size at least 44 × 44 px (never below 24 × 24 px) | Automated check |
| 5 | Every image has `alt` (meaningful) or `alt=""` (decorative) | Content check, lint |
| 6 | Decorative terminal symbols (`>`, `$`, cursor, window dots) are `aria-hidden="true"` | Review, tests |
| 7 | Form fields have a visible `label`, hints and errors linked with `aria-describedby`, and `aria-invalid` on error | Component tests |
| 8 | Dynamic updates use live regions: polite for counts and terminal output, `role="alert"` for errors, `role="status"` for success | Component tests |
| 9 | Colour is never the only signal | Review |
| 10 | Skip link is the first focusable element | E2E-18 |
| 11 | Dialogs (mobile menu, terminal) manage focus: move in, trap while open, return on close, Escape closes | Component and E2E tests |
| 12 | External links have safe attributes and an "opens in new tab" hint for screen readers | Lint |
| 13 | Respect `prefers-reduced-motion` and `prefers-color-scheme` | E2E-14 |
| 14 | Do not use `tabindex` greater than 0. Use `tabindex="-1"` only to receive programmatic focus | Lint |
| 15 | Do not rely on hover or placeholder text for essential information | Review |
| 16 | Text must reflow at 320 px and survive 200% zoom | Manual and E2E |

---

## 9. Performance Rules for Code

| # | Rule | Source |
|---|---|---|
| 1 | JavaScript ≤ 170 KB, CSS ≤ 50 KB, fonts ≤ 100 KB and ≤ 2 families, above-the-fold images ≤ 150 KB, total transfer ≤ 1 MB per page | NFR-PERF-10 to 14 |
| 2 | The LCP element is the `h1` or hero text. No hero image. Nothing else uses high fetch priority | NFR-PERF-21 |
| 3 | The terminal widget and its index are **lazy**. Never in initial JavaScript | NFR-PERF-22 |
| 4 | Animate only `transform` and `opacity`. Use motion tokens | NFR-PERF-23, doc 14 |
| 5 | Images go through the Astro image pipeline with explicit width and height, modern formats, lazy loading below the fold | NFR-PERF-20 |
| 6 | Fonts are self-hosted, subset, `font-display: swap`, size-adjusted fallbacks. Preload only the `h1` font | NFR-PERF-12 |
| 7 | No third-party script without a reason, size check, and privacy check. Maximum one (analytics) | NFR-PERF-15 |
| 8 | No long task over 200 ms during load. Split heavy work | NFR-PERF-16 |
| 9 | Do the work at **build time** when possible: code highlighting, diagrams, JSON-LD, image processing | Doc 17 |
| 10 | Avoid layout shift: reserve space for images, windows, chips, and counters | NFR-PERF-03 |
| 11 | Prefer CSS to JavaScript for visuals | Doc 14 |
| 12 | Import only what you use (named imports). Check bundle impact before adding a dependency | Review, budget script |

---

## 10. Security Rules for Code

| # | Rule |
|---|---|
| 1 | **Never insert user input or terminal input as HTML.** No `innerHTML`, no `dangerouslySetInnerHTML`, no `set:html` with user-controlled data (NFR-SEC-05) |
| 2 | Terminal output is built from **typed line objects** (text, link), never HTML strings |
| 3 | Validate on the client **and** the server with the **same shared schema** (SRS-021) |
| 4 | Secrets are read only inside `functions/` from environment variables. No secrets in client code, the repo, logs, or error messages (NFR-SEC-04) |
| 5 | Only variables with the public prefix may reach the browser |
| 6 | External links use `rel="noopener noreferrer"` (or the framework equivalent) and open in a new tab only where specified |
| 7 | Do not add inline scripts. Keep the CSP strict (ADR-011) |
| 8 | Do not log message text or full email addresses |
| 9 | Treat all content files as untrusted input until validated by the schema |
| 10 | Do not commit private data from doc 02 "Never publish". The content scan blocks it |
| 11 | Dependencies: pinned via lockfile, audited in CI, minimal. Critical vulnerabilities block release |
| 12 | Function endpoints check method, origin, content type, and payload size |

---

## 11. Error Handling

| Layer | Rule |
|---|---|
| Build time | Fail loudly and early with a clear message (missing field, duplicate slug, missing alt text, missing permission flag). A broken build never deploys |
| Pure logic (`lib/`) | Return typed results (`{ ok: true, value }` or `{ ok: false, error }`) for expected failures. Throw only for programmer errors |
| Islands | Wrap in an error boundary. Show a small friendly fallback. The page keeps working |
| Forms | Show field-level and form-level messages from doc 05. **Never lose the visitor's text** (NFR-REL-02) |
| Functions | Return a structured response with a status code. Log failures without personal data. Notify the owner of delivery failures |
| Third-party failures | Analytics, fonts, and email failures never block rendering (NFR-REL-03) |
| Terminal | Handler errors print `something went wrong running that command.` Nothing is thrown to the page |
| Messages to users | Say what went wrong and what to do next. No stack traces, no jargon (NFR-USE-06) |
| Messages to developers | Include context (what, where, why) in logs and build errors |
| Empty catch blocks | Not allowed. Handle or rethrow |
| Async code | Always handle rejected promises. Use `try/catch` around `await` at boundaries |

---

## 12. Comments and Documentation

| Rule | Detail |
|---|---|
| Write comments for **why**, not **what** | The code shows what. Comments explain intent, trade-offs, and non-obvious constraints |
| Good comment examples | A link to the requirement ID (`// FR-TERM-09: input capped at 100 characters`), a browser quirk, a reason a rule is broken |
| No noise | Do not restate the code. Do not leave commented-out code |
| TODOs | Format `TODO(F-nn or issue number): short description`. A TODO without a reference fails review |
| Public functions in `lib/` | Short JSDoc: purpose, parameters if not obvious, return value, and thrown errors |
| Components | A short header comment: purpose and the spec reference (`See 11_03 Button`) |
| Requirement traceability | Test names or comments reference the requirement or acceptance criterion they cover |
| Decisions | Anything with trade-offs becomes a short note in `docs/decisions/NNN-title.md` (context, options, decision, consequences) |
| README | Kept accurate. A new developer runs the site in under 10 minutes (NFR-MAINT-08) |
| Language | Comments in plain English, short sentences, no jokes that obscure meaning |

---

## 13. Testing Standards

(Details in doc 19. These are the coding-time rules.)

| # | Rule |
|---|---|
| 1 | New logic in `lib/` ships with unit tests in the same pull request. Overall logic coverage stays at or above 80% (NFR-MAINT-05) |
| 2 | New or changed islands ship with component tests for states, keyboard, and announcements |
| 3 | Each user-visible flow in doc 19 Section 6 has an E2E test. Changing a flow means changing its test |
| 4 | Every bug fix adds a test that would have caught it |
| 5 | Tests are deterministic: fixed clock, seeded randomness, mocked network |
| 6 | Tests use accessible queries (role, label, text) before test IDs |
| 7 | Tests describe behaviour: `it("keeps the typed text when sending fails")` |
| 8 | No tests that depend on live third-party services |
| 9 | Test names reference requirement IDs where useful (`FR-CONT-06`) |

---

## 14. Git, Commits, and Pull Requests

### 14.1 Branches

| Rule | Detail |
|---|---|
| `main` | Always deployable. Protected (doc 20 Section 4.3) |
| Feature branches | `feat/`, `fix/`, `docs/`, `chore/`, `refactor/`, `test/` plus short kebab-case description |
| Lifetime | Short. Merge small changes often |
| Merge method | Squash merge with a clean Conventional Commit title |

### 14.2 Commit messages (Conventional Commits)

Format: `type(scope): short imperative summary`

| Type | Use |
|---|---|
| `feat` | New user-visible capability |
| `fix` | Bug fix |
| `docs` | Documentation only |
| `style` | Formatting only |
| `refactor` | Code change that is not a fix or feature |
| `perf` | Performance improvement |
| `test` | Tests only |
| `build` | Build system or dependencies |
| `ci` | CI configuration |
| `chore` | Maintenance |

Examples (illustrative): `feat(projects): add tag filter`, `fix(contact): keep text after failed send`, `docs(copilot): add naming rules`.

Rules: summary under about 72 characters, imperative mood, one logical change per commit.

### 14.3 Pull request checklist

Part of `PULL_REQUEST_TEMPLATE.md`.

- [ ] Linked to a backlog item or requirement ID.
- [ ] Description explains **what** and **why**, with screenshots for UI changes (both themes, mobile and desktop).
- [ ] All CI gates are green.
- [ ] Tests added or updated.
- [ ] Accessibility checked (keyboard, focus, reduced motion).
- [ ] No budget exceeded. No new dependency without a note.
- [ ] No private data, secrets, or placeholder text.
- [ ] Docs updated if behaviour, structure, or decisions changed (specs, sitemap, structure, changelog).

---

## 15. Code Review Checklist

| Area | Questions |
|---|---|
| Correctness | Does it meet the acceptance criteria? Are edge cases handled (empty, long, error, no JavaScript)? |
| Spec fit | Does it match the component and page specs? Any new behaviour that needs a spec update? |
| Structure | Right folder? Import direction respected? File and function sizes within limits? |
| Types | Strict, no `any`, schema-derived? |
| Tokens | Any raw colour, pixel, or timing? |
| Accessibility | Semantic HTML, focus, names, announcements, contrast, reduced motion? |
| Performance | Island justified? Budget impact? Images and fonts correct? |
| Security | Any HTML injection path? Secrets safe? Inputs validated both sides? |
| Tests | Unit, component, or E2E added? Bug fix has a test? |
| Readability | Names clear? Comments explain why? No dead code? |
| Content | Honest claims, NZ English, voice rules (doc 13)? |

Self-review rule: review your own pull request on GitHub before merging, line by line, as if someone else wrote it.

---

## 16. Dependencies

| Rule | Detail |
|---|---|
| Add rarely | Ask: can the platform or a few lines do this? |
| Evaluate | Maintenance status, size, licence, security record, TypeScript support |
| Record | Why it was added, size impact, and alternatives considered (decision note) |
| Pin | Lockfile committed. Use exact or tightly ranged versions |
| Update | Automated PRs weekly. Merge only with green checks. Read release notes for majors |
| Remove | Unused packages are deleted |
| Licences | Compatible with the repository. Listed in the repo (NFR-PRIV-08) |
| No duplicates | One library per job |

---

## 17. Content and Data Code Rules

| Rule | Detail |
|---|---|
| Schemas | Every collection has a Zod schema in `src/content/config.ts`. Required fields are required |
| Enums | Skill level, project type, and status are fixed unions |
| Build-time checks | Unique slugs, alt text, permission flags, required sections, `https` URLs, private data scan, image metadata (doc 17 Section 6) |
| Dates | Stored in one ISO format. Displayed in NZ format through `lib/dates.ts` only |
| Copy | Visible text lives in content data, not hard-coded in components, except tiny UI labels defined in the component spec |
| Terminal | Reads the generated index from the same collections (SRS-033). No copy of content |
| Images | Stored in `src/assets/images/` with alt text in the content entry |

---

## 18. Definition of Done (Per Change)

A change is done only when:

- [ ] It meets the acceptance criteria of its spec.
- [ ] Types, lint, format, and tests pass locally and in CI.
- [ ] Accessibility is verified for the change (keyboard, focus, screen reader names, reduced motion).
- [ ] Performance budgets pass. No layout shift added.
- [ ] Both themes and mobile and desktop widths look right.
- [ ] Error, empty, loading, and no-JavaScript states are handled.
- [ ] Docs, changelog, and decision notes are updated where needed.
- [ ] A pull request was opened, self-reviewed, and merged through the protected branch.

---

## 19. Quick "Do / Don't" Table

| Do | Don't |
|---|---|
| Use semantic tokens (`color-accent`) | Use raw hex values or primitive tokens in components |
| Use an Astro component for static UI | Make a React island for static content |
| Keep URL as filter state | Add a global store |
| Build typed output lines for the terminal | Build HTML strings |
| Use `button` for actions, `a` for navigation | Put `onClick` on a `div` |
| Reserve space for images and chips | Let content jump |
| Validate with the shared schema on both sides | Duplicate validation rules |
| Explain *why* in comments | Restate the code or leave dead code |
| Add a test with every fix | Fix without proof |
| Write a decision note for trade-offs | Add a dependency silently |

---

## 20. Acceptance Criteria (Document Level)

- [ ] Every rule names how it is enforced (tool, test, or review).
- [ ] No rule contradicts docs 06, 12, 14, 15, 17, 18, or 19.
- [ ] A new contributor can write a compliant component using only docs 11, 12, 18, and this document.
- [ ] Doc 22 contains every rule Copilot needs from this document.

## 21. Open Items

1. Confirm Tailwind vs plain CSS (ADR-003). If plain CSS is chosen, Section 7 changes.
2. Confirm React vs Preact (ADR-002), if the 170 KB budget is tight.
3. Decide whether to use pre-commit hooks (recommended: yes).
4. Confirm camelCase for files in `lib/` (doc 18 open item).

## 22. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
