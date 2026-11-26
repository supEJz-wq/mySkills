# Website Project Structure Guide

Supporting reference for [Project Structure](../skills/project-structure/SKILL.md), with integration points for [frontend engineering](../skills/frontend-engineering/SKILL.md), [design systems](../skills/design-systems/SKILL.md), and [frontend-validation](../skills/frontend-validation/SKILL.md).

This guide concerns the website's source repository. None of the example trees describes the skill package. Use the relevant example and rules; do not create every directory shown.

## Contents

- Architecture selection and repository inspection
- Ownership, naming, and dependency direction
- Example structures: landing page, business website, portfolio, larger React application
- Refactoring and verification

## Architecture selection and repository inspection

Start with evidence: existing entry files, route and layout conventions, rendering model, source imports, stylesheet entry order, build/public assets, tests, and path-sensitive configuration. In a monorepo, preserve app/package boundaries and existing public package exports. Skip dependencies, caches, generated route files, compiled output, and vendored code during structural edits.

Evaluate complexity by independent workflows, routing, data/state ownership, content volume, and demonstrated reuse. Page count alone is not a reason for a feature architecture. A long marketing page may still need only a few files; a small authenticated application may need clear workflow boundaries.

Choose among these approaches:

| Approach | Appropriate evidence | Avoid |
| --- | --- | --- |
| Flat static files | One or a few mostly static pages, little shared behavior | Adding a compiler or component framework just to split HTML |
| Pages/routes plus shared components | Several pages share navigation, layout, forms, or presentation | A global `components/` folder containing every page-private section |
| Content-oriented | Articles or case studies have repeated metadata and a real content pipeline | Building a content loader for three inline paragraphs |
| Feature-oriented | Product workflows have cohesive UI, state, API access, and tests | A feature folder for each button or decorative section |

Respect the installed stack. Next.js App Router, Pages Router, Astro, and other file-based routers have different reserved files and route semantics. Inspect what the project actually uses before deciding where pages, layouts, endpoints, or private modules belong. In a React SPA, keep route registration and providers together under the existing app composition location. Maintain server-only code boundaries and avoid broad re-exports that pull private code into a client bundle.

Do not introduce a global architecture convention to solve one awkward import. A relative import is usually sufficient for nearby files; use existing aliases for established cross-cutting boundaries. New aliases must have a concrete benefit and resolve consistently in the compiler, bundler, test runner, and other affected tools.

## Ownership, naming, and dependency direction

Prefer the repository's established scheme over these defaults. Choose a consistent rule for new files; do not rename unrelated files to enforce it retroactively.

| Kind | Default for a new project | Placement and boundary |
| --- | --- | --- |
| Route/page | `ContactPage.tsx`, or framework-reserved `page.tsx` / `contact.astro` | Router location; compose page content here, preserve route segments and URLs |
| Layout | `SiteLayout.astro`, `SiteLayout.tsx`, or reserved `layout.tsx` | Shared shell only when genuinely reused; page content stays with its page |
| Page section | `ServicesSection.tsx` | Page-local file or `sections/` when several substantial sections benefit; keep small markup inline |
| Reusable UI | `Button.tsx`, `ProjectCard.astro` | Existing shared UI/components directory; domain-specific UI stays in its feature |
| Hook | `useProjectFilter.ts` | Beside the feature/component that owns it; shared `hooks/` only for real reuse |
| Pure utility | `formatCurrency.ts` or `format-currency.ts` | Choose the repo's convention; descriptive modules near consumers, not a growing `helpers.ts` catch-all |
| Types/data access | `project.types.ts`, `projects.api.ts` | Colocate with the owning domain; centralize only shared contracts or infrastructure |
| Styles/tokens | `Button.module.css`, `global.css`, `tokens.css` | Local styles beside UI, global styles at an explicit entry point, canonical tokens in one place |
| Content/data | `projects.ts`, `projects/field-notes.md` | Data module for small lists; content collections only when the site already uses or needs them |
| Imported assets | `studio-interior.webp` | Near their feature or in source assets when the bundler processes them |
| Public assets | `favicon.svg`, `fonts/display.woff2` | Stack's public/static directory, or actual static site root; served paths are contracts |
| Unit/component tests | `Button.test.tsx`, `formatCurrency.test.ts` | Colocate or use the existing test tree; retain runner naming and discovery rules |
| Journey tests | `contact.spec.ts` | Existing end-to-end test directory; create only for useful journey coverage |
| Configuration | Existing tool names and extensions | Keep at the location required by each tool; application settings belong near their consumers |

Use descriptive kebab-case for ordinary route segments and asset filenames when no convention exists. Use the language/framework's expected extensions, including `.tsx` for TypeScript JSX. Avoid names differing only by case, numeric folder prefixes, vague buckets such as `misc/` or `common2/`, and chains such as `components/common/shared/base/`.

Prefer a single file for a small component. Introduce a component folder only when its styles, tests, or supporting files benefit from grouping. A folder per trivial component and an `index.ts` in every folder make navigation harder. Add a barrel export only for a real public boundary; check for cycles, side effects, and server/client leakage.

Dependency direction should be understandable:

```text
route/page -> feature or page sections -> shared UI
feature -> its own hooks/data/helpers -> shared infrastructure
shared UI -> tokens and shared utilities
```

Shared UI must not import page-private or feature-private implementations. Features should not reach into another feature's internal directories. When reuse actually emerges, either expose a small supported feature entry point or extract a truly shared primitive. Do not abstract two pieces of code merely because they look similar; share behavior and contracts when their reasons for changing align.

Keep tokens canonical and preserve stylesheet order. A move that changes cascade order or duplicates a reset can change every page without producing a build error. Do not copy a global token file into each feature. Design-systems owns token content, component-architecture owns component APIs/state, and this guide illustrates file placement. See [component-architecture](../skills/component-architecture/SKILL.md) when those boundaries change.

## Example: simple landing page

For one static page with a navigation toggle, a small layout is enough:

```text
website/
|-- index.html
|-- styles.css
|-- main.js
`-- assets/
    |-- product-detail.webp
    `-- wordmark.svg
```

Keep page sections in semantic HTML. Keep `main.js` only if behavior needs JavaScript. One stylesheet can hold ordered token, base, layout, and component rules. Add asset subfolders when the real inventory becomes hard to scan, not in anticipation of it. No `pages/`, `hooks/`, `utils/`, or test framework is necessary for this example.

If the existing landing page uses React/Vite, retain that stack: `src/App.tsx`, `src/main.tsx`, and its existing stylesheet may be sufficient. Add `src/sections/PricingSection.tsx` only if that section's complexity makes extraction useful. Do not add feature modules, a router, or a store for a single page.

## Example: business website

An illustrative Astro site with home, services, and contact pages:

```text
website/
|-- package.json
|-- astro.config.mjs
|-- public/
|   `-- favicon.svg
`-- src/
    |-- pages/
    |   |-- index.astro
    |   |-- services.astro
    |   `-- contact.astro
    |-- layouts/
    |   `-- SiteLayout.astro
    |-- components/
    |   |-- SiteHeader.astro
    |   |-- SiteFooter.astro
    |   `-- ContactForm.astro
    |-- styles/
    |   |-- tokens.css
    |   `-- global.css
    `-- assets/
        `-- studio-interior.webp
```

The layout owns the common shell and global style entry; each page owns its unique content. `ContactForm` deserves extraction if its validation or submission behavior is substantial, even if it appears on one page; that does not automatically make it a shared design-system primitive. Keep its implementation local to the contact route when the framework's route rules allow it, or use the established page-owned component location. A single global stylesheet may replace the two style files on a smaller site.

Use existing content/CMS conventions if service descriptions are managed content. Do not introduce a CMS folder or client API layer unless the project actually needs one. For plain HTML, keep the existing pages and asset paths without adding Astro solely to share the header.

## Example: portfolio

A React/Vite portfolio that already has a router and structured project data:

```text
website/
|-- index.html
|-- package.json
|-- vite.config.ts
|-- public/
|   `-- favicon.svg
`-- src/
    |-- main.tsx
    |-- App.tsx
    |-- pages/
    |   |-- HomePage.tsx
    |   `-- ProjectPage.tsx
    |-- components/
    |   |-- SiteHeader.tsx
    |   `-- ProjectCard.tsx
    |-- content/
    |   `-- projects.ts
    |-- assets/
    |   `-- projects/
    |       `-- field-notes-cover.webp
    `-- styles/
        |-- tokens.css
        `-- global.css
```

`App.tsx` composes the existing router; project data maps slugs to real content and imported media. Reuse `ProjectCard` where work summaries repeat; do not flatten distinct case studies into one enormous configurable component. With only one presentation of a project, keep its markup local. Use Markdown/MDX only if the existing tooling supports it or the authoring requirement justifies it. A static portfolio can instead follow the landing-page structure; it does not need React or routing because this example has them.

## Example: larger React application

For an existing React/Vite application with independent project and billing workflows:

```text
website/
|-- index.html
|-- package.json
|-- tsconfig.json
|-- vite.config.ts
|-- public/
|   `-- favicon.svg
|-- e2e/
|   `-- project-creation.spec.ts
`-- src/
    |-- main.tsx
    |-- app/
    |   |-- App.tsx
    |   |-- router.tsx
    |   `-- providers.tsx
    |-- pages/
    |   |-- ProjectsPage.tsx
    |   `-- BillingPage.tsx
    |-- features/
    |   |-- projects/
    |   |   |-- ProjectList.tsx
    |   |   |-- ProjectList.test.tsx
    |   |   |-- ProjectList.module.css
    |   |   |-- useProjects.ts
    |   |   |-- projects.api.ts
    |   |   `-- project.types.ts
    |   `-- billing/
    |       |-- InvoiceList.tsx
    |       `-- invoices.api.ts
    |-- components/
    |   `-- ui/
    |       |-- Button.tsx
    |       |-- Button.module.css
    |       `-- Button.test.tsx
    |-- lib/
    |   `-- httpClient.ts
    |-- utils/
    |   |-- formatCurrency.ts
    |   `-- formatCurrency.test.ts
    |-- styles/
    |   |-- tokens.css
    |   `-- global.css
    `-- test/
        `-- setup.ts
```

Routes compose workflows; feature files own domain behavior; `components/ui/` holds actual shared primitives. Here `formatCurrency` serves both project budgets and invoices, which justifies shared placement. `src/test/setup.ts` is shared runner setup, not a second home for colocated tests. Add feature subfolders only when their contents become hard to scan. No top-level `hooks/`, generic repository/service layers, or global store is required just because the application is larger.

The example omits unchanged support files such as the lockfile and lint configuration for readability. Keep them in a real project. For Next.js, keep its existing `app/` or `pages/` router rather than copying this SPA tree; reserve server modules for the server and preserve route file conventions. In a monorepo, use shared workspace packages only for code actually consumed across applications.

## Refactoring and verification

For every move, identify the source, destination, reason, consumers, and verification scope. For a small move, a short note is enough; do not build a migration framework. Search exact paths, exported symbols, route loaders, glob patterns, and relative resource references before changing them. Use the repository's existing tools and scripts.

| Area | Preserve or update | Useful evidence |
| --- | --- | --- |
| Imports/exports | Static/dynamic imports, re-exports, public entry points, exact casing | Existing type check/build and targeted consumer search |
| Routes | File-based discovery, layout nesting, slugs, redirects, direct URL loading | Affected route preview and existing route/journey tests |
| Assets/content | HTML `src`/`href`, CSS `url()`, fonts, `srcset`, public paths, content globs | Preview/network checks and production output where relevant |
| Styling | Global import order, module paths, token source, resets | Before/after comparison at affected mobile and desktop views |
| Boundaries | Server-only imports, client directives, cycles, supported feature exports | Existing lint/build rules and inspection of changed imports |
| Tooling | Aliases, test discovery, setup/fixtures, CSS scanning paths, build/deploy entry paths | Relevant existing checks; confirm moved tests are included |
| Behavior | Navigation, keyboard interactions, form states, filters, content | Targeted existing tests and manual preview for affected flows |

A successful development server start is not enough to prove that lazy routes and production asset paths work. Run the existing production build when available and relevant. Do not invent package scripts or claim a check passed if the environment could not run it. Distinguish pre-existing failures from regressions and report the precise remaining uncertainty.

For compatibility, prefer updating all known internal consumers together. When an import path is a public contract, keep a minimal re-export at the old entry point if needed and supported, without duplicating logic or weakening server/client boundaries. Public asset and route URLs may have outside consumers; preserve them unless changing those contracts is part of the task.

Review the final tree for empty scaffolding, excessive nesting, unexplained `shared/common/lib/utils` overlap, duplicate implementations, and old paths still referenced. Remove only files made redundant by this task after checking their callers; never sweep unrelated untracked work or generated assets into cleanup. Use frontend-validation for affected behavior and safe-move evidence; add visual QA only when presentation/content changed or regressed. Report the actual changed tree rather than presenting these examples as an implemented scaffold.
