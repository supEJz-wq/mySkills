---
name: seo-metadata
description: Implement and verify semantic page metadata, canonical URLs, social previews, crawlability, sitemaps, robots directives, and appropriate structured data in the existing rendering framework. Use for public website discoverability, sharing, indexing defects, or a requested SEO review; private application access requires server protection.
---

# SEO and Metadata

## Purpose

Make real public content understandable, discoverable, and accurately represented in search and sharing.

## When to activate

Activate for public routes, new pages/site launches, metadata/canonical defects, or an SEO review. A private dashboard does not need public indexing or speculative schema markup.

Use the [SEO checklist](../../references/seo-checklist.md) for route/metadata matrices, static versus rendered HTML, canonical/indexing examples, and release checks. Preserve the website-type skill's content and [anti-AI-slop QA](../anti-ai-slop-qa/SKILL.md)'s truthfulness standards; never invent business details, reviews, or product offers for structured data.

## Scope and boundaries

Own public metadata, canonical/indexing policy, social previews, crawlability, robots/sitemaps and appropriate structured data. Responsive-accessibility owns semantic HTML and media alternatives; website-type skills own visible content/IA; hosting owns actual status/redirect/header delivery.

## Workflow

1. Inspect the actual framework/version, router, static/SSR/client rendering, existing head/metadata mechanism, deployment domains/base path, redirects/statuses, robots files/headers, sitemap generation, and content sources. Establish public/indexable versus private/staging/error routes.
2. Build a concise route-to-purpose map for the changed scope: subject, intended audience, canonical, indexability, title/description, sharing image, and structured-data type only if justified. Do not generate new pages solely to target near-duplicate keywords.
3. Implement semantic visible content and metadata through the existing framework's supported mechanism. Avoid competing head managers or duplicate tags. Resolve URLs from trusted deployment configuration, not untrusted forwarded/host data without validation.
4. Align canonical URLs, links, redirects, sitemap entries, language alternates, and environment directives. Preserve public URLs unless their migration is part of the task. Use correct not-found/unavailable behavior at the available server/hosting layer.
5. Add social metadata/assets and truthful structured data where appropriate. Serialize structured content safely using the stack's supported facilities and keep it aligned with visible content.
6. Inspect generated/served HTML and relevant response headers, then rendered output where applicable. Check affected routes directly and after client navigation. Use available validators and test deployment tools; coordinate actual evidence and unavailable indexing/hosting checks with [frontend validation](../frontend-validation/SKILL.md).

## Implementation rules

- Use semantic landmarks, useful headings, descriptive crawlable `<a href>` links, and meaningful media alternatives. Metadata cannot compensate for missing content or inaccessible navigation.
- Provide unique descriptive titles and useful descriptions for relevant public pages. Existing 50–60/140–160 character guidance is an editorial starting point, not a search-engine limit or ranking guarantee. Do not pad or keyword-stuff text to hit counts.
- Use an appropriate absolute canonical on equivalent public content. Do not canonicalize every route to the home page, strip meaningful pagination indiscriminately, or declare different content equivalent merely because it shares a template.
- Social metadata should have accurate title/description, canonical public URLs where appropriate, and a real fetchable image with suitable dimensions/alternative text. Many sharing crawlers need metadata in initial HTML; client-only tag updates may not suffice.
- Keep sitemap URLs to intended canonical, indexable, successful public routes; use truthful modification dates. Generate from the existing route/content source when practical, not an unrelated hardcoded list that drifts.
- Treat robots crawling directives, indexing directives, and authorization as different controls. A disallowed URL can still appear in search; crawlers must be able to fetch a page to read its `noindex`. Use actual server access control for private/staging data, not robots.txt as security.
- Structured data must match the visible content and appropriate schema/consumer requirements. Eligibility for rich results is not guaranteed by valid JSON. Add no fabricated ratings, prices, addresses, awards, or hidden FAQ content.
- Static/SSR frameworks can emit route-specific initial HTML; use their existing APIs. In a SPA, verify actual crawler needs and available prerender/SSR/hosting options without a framework migration by default. Do not assume every crawler executes JavaScript or that client navigation proves direct URL/metadata delivery.
- Coordinate media/load cost with [frontend performance](../frontend-performance/SKILL.md) and content accessibility with [responsive accessibility](../responsive-accessibility/SKILL.md); avoid turning either into an SEO score shortcut.
- For existing localized public routes, verify visible language, real alternate URLs, canonical/redirect consistency and locale-specific metadata through the supported framework. Do not invent translated pages or language alternates without content. Include production base-path, stale-asset and initial-response checks from [browser delivery](../../references/browser-delivery-playbook.md) when delivery changed; no indexing guarantee follows from locally valid tags.

## Stack-aware example

For a business's real services and contact pages, assign each a descriptive subject-specific title, description, and its own intended canonical. Emit those tags through static HTML templates, Astro frontmatter/layouts, the installed Next.js metadata/head API, or the project's existing equivalent. Test the initial `/services` response and its social image, not only what appears after clicking from `/`.

An unavailable project slug should use the framework/hosting not-found mechanism rather than serving the home page with a misleading canonical. A portfolio gallery with client-side filters may keep a canonical for the underlying page when variants are genuinely equivalent; independently useful paginated content needs a considered crawlable URL strategy instead of blanket canonical removal.

## Frontend and backend boundary

Frontend/templates own semantic content and metadata generation. Hosting/backend controls HTTP status/redirects, headers, origin routing, access restrictions, and sometimes sitemap delivery. Search engines decide indexing, snippets, ranking, and rich-result display. Report unavailable deployment/search-console evidence; do not promise indexing or security from local metadata changes.

## Common failure modes

- Identical titles across routes, duplicate canonicals/head managers, staging-domain URLs in production, and social images requiring login.
- Treating `robots.txt` as privacy, blocking access to a required `noindex`, or leaving staging `noindex` on a public launch.
- Sitemaps containing errors/private/filter URLs, manufactured fresh timestamps, or arbitrary structured data on every page.
- Claiming SEO success from a build, local DOM inspection, a numeric score, or unrun external validation.

## Completion criteria

The changed public pages have accurate metadata, coherent canonical/indexing policy, crawlable navigation, appropriate assets/schema, and environment-aware delivery. Report routes and initial/rendered HTML/headers actually inspected, validators/commands run, fixes, and remaining hosting/indexing gaps. No build, test, audit, crawl, sharing-preview, or browser check may be reported passed without verified execution.
