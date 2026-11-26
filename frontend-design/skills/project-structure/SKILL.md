---
name: project-structure
description: Organize the folders and files of the website repository being built or maintained. Use for initial scaffolding, choosing locations for routes and features, or refactoring a confusing frontend structure while preserving imports and behavior. Does not organize the skill package itself.
---

# Project Structure

## Purpose

Make the actual website easy to navigate, change, and verify. Select a structure from the project's stack, routing model, content, state, and demonstrated reuse. An existing coherent structure is usually the right starting point.

Read the [project structure guide](../../references/project-structure-guide.md) for architecture choices, naming and placement rules, four example website trees, and migration checks. Paths in those examples are relative to the website repository; links in this skill are relative to this package.

## When to activate

Use for initial scaffolding, a placement decision across routes/features, or a justified file reorganization. A copy/style edit does not require changing the tree.

## Scope and boundaries

Own directory/file organization, naming, dependency direction, import integrity and safe file moves in the website repository. Component architecture owns component APIs/state; design systems owns token content; frontend-validation owns the consolidated check/retest evidence.

## Workflow

### Inspect before choosing

1. Locate the website's actual repository or application root. In a monorepo, identify the target app and shared packages before editing. Read applicable repository instructions and inspect local changes so unrelated work is preserved.
2. Inventory the relevant source tree, entry points, routes/layouts, package manifest and scripts, framework/build configuration, aliases, CSS strategy, asset handling, test discovery, and deployment/base-path settings. Use available file search tools; exclude dependencies and generated output. A plain HTML website may have no manifest or build step.
3. Trace representative imports and a real page from route to section to component to styles/assets. Identify framework-reserved filenames, client/server boundaries, shared exports, generated files, and configuration that depends on paths.
4. Establish what currently works using existing checks proportional to the task. Record pre-existing failures separately. Do not install a framework or test runner merely to assess file placement.
5. State the structural problem and the smallest useful change. For new work, state the chosen architecture and naming convention briefly. For refactors, identify the affected files and their consumers before moving anything. If the current layout already fits, extend it without rearranging it.

## Implementation rules

### Match architecture to complexity

| Project | Starting point | Add structure when |
| --- | --- | --- |
| Simple landing page | One HTML entry, one stylesheet, optional script, real assets | A section has enough independent behavior or reuse to benefit from extraction in the existing stack |
| Business website | Existing framework routes or static pages, shared layout/navigation, page-owned content | Multiple pages share real UI or the CMS/content model needs its own location |
| Portfolio | Existing routes, project content/data, work assets, shared project presentation | Case studies need distinct layouts, structured content, or reusable media handling |
| Larger React application | Route/app composition, cohesive feature folders, shared UI and infrastructure | Distinct workflows have their own state, data access, tests, and ownership |

These are starting points, not templates to stamp onto every repository. Follow framework routing requirements. Do not convert HTML to React, migrate routers, add a monorepo, or introduce a `src/` layer just for symmetry. Use feature boundaries for real product capabilities, not every marketing section. Keep a small React landing page small even though it uses React.

### Establish ownership and naming

- Preserve consistent existing names, extensions, casing, and export style. For new conventions, use descriptive names: `ContactPage.tsx`, `PricingSection.tsx`, `useProjectFilter.ts`, `formatCurrency.ts`, `Button.module.css`, `Button.test.tsx`, and `studio-interior.webp`. Framework-reserved names take precedence.
- Put route entry files in the router's expected location. Pages compose layouts and sections; sections express page content; reusable components implement shared UI. Keep a one-off section inline when extraction adds no clarity.
- Colocate components, hooks, helpers, types, styles, assets, and tests with their narrowest useful owner. Create a shared directory only for actual cross-page or cross-feature reuse. Keep shared modules independent of page- and feature-private internals.
- Give shared visual primitives and canonical tokens a clear home using the design-systems skill. Keep global resets, fonts, tokens, and base styles distinct from local component styles without requiring a separate file for each category on a tiny site.
- Distinguish imported assets processed by the build from files served unchanged at public URLs. Follow the stack's conventions; never change asset URLs just to make filenames match a new tree.
- Keep test locations compatible with the current runner. Keep tool configuration where the tool expects it, generated output out of source, and private configuration out of client code. Do not create empty `hooks/`, `utils/`, `tests/`, or `config/` directories for imagined future needs.
- When present, preserve locale/content loaders, browser/server entry points, service-worker registration/scope and versioned public assets during moves. These are runtime contracts, not spare configuration files; test affected direct-entry and failure paths with [browser delivery](../../references/browser-delivery-playbook.md). Do not introduce any of those systems merely to complete a folder tree.

The guide gives the full placement matrix. Document only the conventions a maintainer needs, preferably in the website's existing contributor documentation rather than in a new architecture document by default.

### Refactor without regressions

1. Choose one coherent, justified move or small batch. Search consumers first: imports/re-exports, dynamic import strings and globs, route discovery, asset/CSS/font URLs, aliases, test setup, content loaders, and build/deploy scripts. Do not replace path text blindly across the repository.
2. Move the implementation rather than copying it and leaving two sources of truth. Update internal references in the same batch. Preserve public module entry points and externally used URLs; if consumers cannot migrate together, keep a narrow re-export at the old entry point when compatible with the stack. Do not leave a duplicate implementation as a compatibility layer.
3. Preserve export signatures, route semantics, style import order, module side effects, and client/server restrictions. Do not mix visual redesigns, dependency upgrades, or behavior changes into an organizational refactor. Check case-only renames on case-insensitive filesystems and exact import casing for case-sensitive deployment.
4. Run applicable existing format/lint, type, build, and test checks. Confirm moved tests still run, rather than accepting a successful run that discovered no relevant tests. Preview affected routes, direct URL loads, navigation, and interactions; inspect missing assets and console errors. For a plain static page, use a local preview and check its actual links, styles, assets, and interactions.
5. Review the changed files for lost content, unrelated edits, duplicate implementations, stale references, cycles, and unnecessary layers. If a batch fails, fix it or undo only that batch without disturbing user work. Do not describe an unverified move as behavior-preserving.

## Related skills and references

[Component architecture](../component-architecture/SKILL.md) owns boundaries/APIs/state; [design systems](../design-systems/SKILL.md) owns token definitions. [Frontend engineering](../frontend-engineering/SKILL.md) owns general implementation; [frontend-validation](../frontend-validation/SKILL.md) owns automated coverage and consolidates appropriate import/route/asset/test-discovery and runtime evidence after moves. Read the [structure guide](../../references/project-structure-guide.md) for placement examples, not required scaffolding.

## Common failure modes

- Moving files to match an example rather than solving a stated problem.
- Blind path replacement, case-only import mistakes, changed CSS order or lost lazy-route/test discovery.
- Shared folders importing private feature code, copied token files or compatibility layers duplicating implementation.

## Completion criteria

Report the architecture choice and the problem it solves, show a concise tree of the actual website files changed, and summarize created, moved, renamed, or consolidated files. List the checks run and their results, plus anything unverified. Do not present hypothetical example directories as files you created.

Before finishing, confirm:

- Every new folder has a real owner or responsibility; nesting helps navigation rather than hiding a single file behind several layers.
- Components, sections, hooks, helpers, styles, assets, tests, and configuration are discoverable under the project's conventions, with no category required when unused.
- Shared code and tokens have one implementation; local code stays local until actual reuse justifies promotion.
- Imports, route/public URL contracts, style order, asset resolution, and test discovery remain intact for the changed scope.
- No unrelated files were moved, no framework was added for organization alone, and no checks were claimed without evidence.
