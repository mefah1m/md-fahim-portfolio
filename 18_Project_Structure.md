# 18 — Project Structure

| Field | Value |
|---|---|
| Project | Personal Portfolio Website |
| Document | 18_Project_Structure.md |
| Version | 1.0 |
| Status | Draft — awaiting approval |
| Depends on | 11 Components, 17 Architecture |
| Feeds | 19 Testing, 20 Deployment, 21 Standards, 22 Copilot |

> **Purpose:** the exact folder layout and file naming rules, so Copilot and Fahim always know where a file belongs. If a file does not fit this structure, update this document first.
>
> Names assume the stack in doc 17 (Astro, TypeScript, React islands, Tailwind). If a choice changes, update the paths here and in doc 22.

---

## 1. Repository Layout

```
fahim-portfolio/
├── .github/
│   ├── copilot-instructions.md        # Copilot rules (from doc 22)
│   ├── workflows/
│   │   ├── ci.yml                     # lint, type check, test, build, budgets
│   │   ├── lighthouse.yml             # Lighthouse CI on previews
│   │   ├── links.yml                  # scheduled link check
│   │   └── security.yml               # dependency audit, secret scan
│   ├── ISSUE_TEMPLATE/
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── dependabot.yml                 # update PRs
├── docs/                              # this documentation package (01 to 25)
│   └── decisions/                     # short decision notes (ADRs)
├── functions/                         # serverless endpoints
│   └── api/
│       ├── contact.ts
│       └── ask.ts                     # v1.1
├── public/                            # files served as-is
│   ├── Fahim_CV.pdf
│   ├── favicon.svg
│   ├── favicon.ico
│   ├── apple-touch-icon.png
│   ├── manifest.webmanifest
│   ├── theme-init.js                  # tiny pre-paint theme script
│   ├── _headers                       # security and cache headers
│   ├── _redirects                     # redirects (doc 09 Section 12)
│   ├── robots.txt
│   ├── .well-known/security.txt
│   └── og/default.png
├── scripts/                           # build-time tools (Node)
│   ├── check-budgets.ts
│   ├── check-content.ts               # private-data scan, section checks
│   ├── check-images.ts                # alt text, EXIF
│   └── build-terminal-index.ts
├── src/
│   ├── assets/
│   │   ├── images/                    # source images by area
│   │   ├── fonts/                     # self-hosted font files
│   │   └── icons/                     # SVG icons used inline
│   ├── components/
│   │   ├── layout/                    # SiteHeader, SiteFooter, SkipLink, MobileMenu, Breadcrumbs, PageHeader, SectionHeading
│   │   ├── ui/                        # Button, Callout, EmptyState, DataTable, ExternalLink, CopyEmailButton, ThemeToggle
│   │   ├── terminal/                  # TerminalWindow, TypedText, PathLabel, TerminalOpenButton, TerminalWidget/
│   │   ├── home/                      # WorkWithMeBlock, CTABanner, HeroTerminal
│   │   ├── about/                     # ProfilePhoto, HobbyList, LanguageList, JourneyTimeline
│   │   ├── skills/                    # SkillChip, SkillGroupCard, SkillLegend
│   │   ├── resume/                    # Timeline, TimelineItem, TimelineFilter, CVDownloadButton
│   │   ├── projects/                  # ProjectCard, ProjectGrid, filters/, badges
│   │   ├── case-study/                # ProjectHeader, ContentsNav, CaseStudySection, TechStackList, FigureImage, DiagramFigure, DecisionList, ResultMetrics, LessonList, CodeBlock, ProjectPager
│   │   └── contact/                   # ContactForm/, FormField, HoneypotField, CharacterCounter, SubmitButton, FormStatusPanel, PrivacyNote
│   ├── content/
│   │   ├── config.ts                  # collection schemas
│   │   ├── site/site.yml
│   │   ├── profile/profile.yml
│   │   ├── skills/skills.yml
│   │   ├── experience/*.yml
│   │   ├── education/*.yml
│   │   ├── journey/journey.yml
│   │   ├── hobbies/hobbies.yml
│   │   ├── privacy/privacy.md
│   │   └── projects/
│   │       ├── _template.md           # copy to add a project
│   │       ├── smokd-grill-menus.md
│   │       ├── edutrack-database.md
│   │       └── portfolio-site.md
│   ├── layouts/
│   │   ├── BaseLayout.astro           # html shell, head, skip link, header, footer
│   │   ├── PageLayout.astro           # inner page wrapper
│   │   └── CaseStudyLayout.astro
│   ├── lib/                           # pure, testable logic
│   │   ├── projects.ts                # sorting, filtering, pager
│   │   ├── filters.ts                 # URL <-> filter state
│   │   ├── validation.ts              # shared contact schema
│   │   ├── terminal/                  # parser.ts, commands.ts, output.ts
│   │   ├── seo.ts                     # meta, JSON-LD builders
│   │   ├── dates.ts                   # NZ date formatting
│   │   ├── analytics.ts               # track() helper
│   │   └── a11y.ts                    # focus trap, announcer
│   ├── pages/
│   │   ├── index.astro
│   │   ├── about.astro
│   │   ├── projects/
│   │   │   ├── index.astro
│   │   │   └── [slug].astro
│   │   ├── resume.astro
│   │   ├── contact.astro
│   │   ├── privacy.astro
│   │   ├── 404.astro
│   │   ├── sitemap.xml.ts
│   │   └── terminal-index.json.ts
│   ├── scripts/                       # tiny client scripts
│   │   ├── menu.ts
│   │   ├── theme.ts
│   │   ├── reveal.ts
│   │   ├── copy.ts
│   │   └── typed.ts
│   ├── styles/
│   │   ├── tokens.css                 # ALL design tokens (single source)
│   │   ├── global.css                 # base, reset, prose
│   │   └── print.css
│   └── types/                         # shared TypeScript types
├── tests/
│   ├── unit/                          # mirrors src/lib
│   ├── component/                     # island tests
│   ├── e2e/                           # Playwright flows
│   ├── a11y/                          # axe scans
│   └── fixtures/
├── .editorconfig
├── .env.example                       # variable names only
├── .gitignore
├── .nvmrc                             # pinned Node version
├── .prettierrc
├── astro.config.mjs
├── eslint.config.js
├── lighthouserc.json                  # budgets and assertions
├── package.json
├── pnpm-lock.yaml
├── tailwind config (as the version requires)
├── tsconfig.json
├── vitest.config.ts
├── playwright.config.ts
├── LICENSE
└── README.md
```

> Some config file names depend on tool versions (for example Tailwind setup). Create them as the tool's documentation requires and keep them at the repository root.

---

## 2. Folder Responsibilities

| Folder | Holds | Never holds |
|---|---|---|
| `docs/` | Planning documents and decision notes | Source code |
| `functions/` | Serverless handlers | UI components, secrets |
| `public/` | Static files served unchanged, headers, redirects | Images that need processing, secrets |
| `scripts/` | Build-time and CI helper tools | Runtime site code |
| `src/assets/` | Images, fonts, icons that go through the build | Final CV or files that must keep a fixed URL |
| `src/components/` | Reusable UI | Page-specific data, fetching |
| `src/content/` | All site content and schemas | Code logic |
| `src/layouts/` | Page shells | Section content |
| `src/lib/` | Pure logic, no DOM | Components |
| `src/pages/` | Routes only | Heavy logic (move to `lib`) |
| `src/scripts/` | Tiny client scripts | Frameworks, large libraries |
| `src/styles/` | Tokens, global CSS | Component-specific styles that belong with the component |
| `tests/` | All tests | Production code |

---

## 3. Naming Conventions

| Item | Convention | Example |
|---|---|---|
| Components (Astro and React) | PascalCase file and name | `ProjectCard.astro`, `ContactForm.tsx` |
| Component folder (when it has parts) | PascalCase | `TerminalWidget/` with `index.tsx`, `useTerminal.ts` |
| Hooks | `use` prefix, camelCase | `useTerminal.ts` |
| Pure modules in `lib` | camelCase or kebab-case, one style across repo (choose camelCase) | `filters.ts`, `validation.ts` |
| Types and interfaces | PascalCase, props as `<Name>Props` | `ProjectCardProps` |
| Constants | `UPPER_SNAKE_CASE` for true constants | `MAX_MESSAGE_LENGTH` |
| Content files | kebab-case slug | `edutrack-database.md` |
| Images | kebab-case with purpose and size hint | `edutrack-erd-1280.avif` |
| CSS tokens | kebab-case with prefix | `--color-accent`, `--space-4` |
| Tests | Same name plus `.test.ts(x)` | `filters.test.ts` |
| E2E specs | Flow name | `contact-form.spec.ts` |
| Branches | `type/short-description` | `feat/project-filters` |
| Commits | Conventional Commits | `feat(projects): add tag filter` |
| Event names | snake_case, from FR-AN-01 | `cv_download` |
| Routes and slugs | lowercase, hyphens | `/projects/smokd-grill-menus` |

---

## 4. Where Does This Go? (Quick Guide)

| Task | Location |
|---|---|
| Add a project | `src/content/projects/<slug>.md` (copy `_template.md`), images in `src/assets/images/projects/<slug>/` |
| Add a skill | `src/content/skills/skills.yml` |
| Change the status line | `src/content/profile/profile.yml` |
| Change an accent colour | `src/styles/tokens.css` (both themes) |
| New button style | Change `components/ui/Button` only |
| New page | `src/pages/<name>.astro`, update sitemap doc 09 and page spec doc 10 |
| New terminal command | `src/lib/terminal/commands.ts` and its test |
| New validation rule | `src/lib/validation.ts` (shared by form and function) |
| New analytics event | Add to doc 05 FR-AN-01, then `lib/analytics.ts` types |
| New redirect | `public/_redirects` and doc 09 |
| New header | `public/_headers` and doc 20 |
| New decision with trade-offs | `docs/decisions/NNN-title.md` |
| Update CV | Replace `public/Fahim_CV.pdf`, update the date in `site.yml` |

---

## 5. File Size and Complexity Limits

| Item | Limit |
|---|---|
| Component file | About 150 lines. Split if larger |
| Function or method | About 40 lines |
| Page file | Compose components. No more than about 100 lines |
| Content file (case study) | 900 words recommended |
| One component per file | Yes, except tiny private helper components |
| Island JavaScript | Filters under about 8 KB, form under about 15 KB, terminal chunk under about 25 KB (all compressed, excluding shared React runtime) |

---

## 6. Import Rules

| Rule | Detail |
|---|---|
| Path aliases | `@/components`, `@/lib`, `@/content`, `@/styles`, `@/assets` instead of long relative paths |
| Direction | `pages` → `layouts` → `components` → `lib`. Never the reverse |
| No circular imports | Lint rule enabled |
| No deep imports across features | Import from a component's index, not its internals |
| Functions | May import `lib/validation` only. No UI imports |
| Types | Import types with type-only imports |

---

## 7. Content Template (Project)

Describe the template file in plain terms. `_template.md` contains:

| Part | Content |
|---|---|
| Front matter | slug, title, summary, type, status, featured, published, date, duration, team, role, thumbnail (src, alt), techTags, links (demo, source), permission flags, decisions, results, lessons, images, snippets |
| Body | H2 headings in this order: Overview, Problem, My role, Stack, Approach, Key decisions, Result, Lessons, Links |
| Comments | Short instructions under each heading (word count, guide question) |
| Rule | A project with `published: false` is excluded from the build output |

---

## 8. Documentation Placement

| Document | Location |
|---|---|
| Planning docs 01 to 25 | `docs/` |
| Page specs | `docs/10_Page_Specifications/` |
| Component specs | `docs/11_Component_Specifications/` |
| Decision notes | `docs/decisions/` |
| Copilot rules | `docs/22_GitHub_Copilot_Instructions.md` and the active copy at `.github/copilot-instructions.md` |
| README | Root. Run locally in under 10 minutes (NFR-MAINT-08) |

The README includes: what the project is, stack, prerequisites, setup steps, scripts list, how to add a project, how to run tests, how to deploy, and links to the docs.

---

## 9. Scripts (Names Only)

| Script | Purpose |
|---|---|
| `dev` | Start local server |
| `build` | Validate content, build, generate indexes |
| `preview` | Serve the built site locally |
| `lint` | ESLint and a11y rules |
| `format` | Prettier |
| `typecheck` | TypeScript strict check |
| `test` | Unit and component tests |
| `test:e2e` | Playwright |
| `test:a11y` | axe scans |
| `check:budgets` | JS, CSS, fonts, images budgets |
| `check:content` | Schema, private data, alt text, images |
| `check:links` | Link check |
| `lighthouse` | Lighthouse CI |
| `ci` | Runs all required checks in order |

---

## 10. Acceptance Criteria

- [ ] Every component in doc 11 has a defined folder.
- [ ] A new developer can find where any file belongs using Section 4.
- [ ] No path in this document conflicts with doc 17.
- [ ] The README can get a new developer running in under 10 minutes.
- [ ] Import direction rules are enforced by lint.

## 11. Open Items

1. Confirm the stack so paths are final (doc 17).
2. Confirm path aliases.
3. Choose camelCase or kebab-case for `lib` files (recommended: camelCase).

## 12. Approval

| Reviewer | Status | Date |
|---|---|---|
| Fahim | ⬜ Pending | — |
