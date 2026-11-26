# SEO and Metadata Checklist

Reference for [SEO and Metadata](../skills/seo-metadata/SKILL.md). Apply to the website's intended public content; private routes need real access control, not discoverability work.

## Route inventory

For the changed scope, record public/private intent, route, visible subject, title, description, canonical, indexability, sharing image, and appropriate schema type. Derive this from real routes and content rather than inventing a second source of truth.

| Route class | Metadata/indexing intent | Delivery check |
| --- | --- | --- |
| Public service or case study | Accurate unique subject, relevant canonical/sharing data | Direct initial HTML and rendered route, successful response |
| Equivalent tracking variant | Coherent preferred canonical when content is equivalent | Canonical/redirect/internal-link consistency |
| Distinct paginated content | Explicit strategy preserving useful discovery | Real links/URLs and intended per-page metadata |
| Unknown or removed resource | Honest not-found/removal/redirect behavior | Actual status and page, not just a client-side message |
| Private app or staging | Intentional access and indexing policy | Actual server protection/directives; no sensitive sitemap entry |

## Content and metadata

- Semantic landmarks, a useful heading hierarchy, descriptive page subject, and real crawlable links exist in the visible content.
- Titles/descriptions accurately distinguish pages. Character-count targets are editorial guidance, not strict search limits; prioritize meaning over padding or stuffing.
- One effective metadata mechanism owns each page's tags. Inspect duplicate title/canonical/robots tags across nested layouts and client route transitions.
- Canonical URLs are absolute and use the intended public host/base path. Canonicalize equivalent content, not unrelated pages; preserve useful pagination/language distinctions.
- Keep canonical tags, redirects, internal links, sitemap entries, and any language alternates coherent. Search engines treat canonical declarations as signals rather than a guarantee; see [Google's canonical guidance](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls).

Illustrative initial HTML for a real public case study; all content and URLs must come from the actual site before use:

```html
<title>Field Notes editorial platform — Studio portfolio</title>
<meta name="description" content="A case study of the editorial platform's navigation and publishing workflow, with design decisions and the author's contribution.">
<link rel="canonical" href="https://example.com/work/field-notes">
<meta property="og:type" content="article">
<meta property="og:title" content="Field Notes editorial platform">
<meta property="og:description" content="Design decisions and the author's contribution to the editorial platform.">
<meta property="og:url" content="https://example.com/work/field-notes">
<meta property="og:image" content="https://example.com/images/field-notes-share.jpg">
<meta property="og:image:alt" content="The Field Notes article index and reading view">
<meta name="twitter:card" content="summary_large_image">
```

This illustrates fields, not verified project content, assets, a metadata plugin, or a requirement for that exact title/card type. Real sharing assets must be fetchable without authentication and match the intended platform's specifications. Confirm what initial HTML contains before relying on client-side tag mutation for sharing.

## Rendering considerations

| Stack/rendering model | Use existing facilities | Verify |
| --- | --- | --- |
| Plain HTML/templates | Route-specific head and semantic content | Served files and actual hosting routing |
| Static-generation frameworks | Existing layout/content metadata and route generation | Generated output, canonical domain, missing slugs |
| Server-rendered frameworks | Installed server metadata/head APIs | Initial response and correct status/headers, public-data boundaries |
| Client-rendered SPA | Existing route-aware head plus appropriate hosting/prerender strategy when justified | Direct URLs, crawler needs, actual initial versus rendered content |

Not every crawler runs JavaScript. Public content and sharing metadata may benefit from initial HTML rendering without requiring an unrelated framework migration. Google's own pipeline distinguishes crawling, rendering, and indexing; inspect the relevant stages instead of treating a working client route as proof of discovery. See [Google's JavaScript SEO guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).

## Robots and sitemaps

- Check production versus staging policy and the actual effective response headers/meta/robots file. A development config file does not prove the deployed policy.
- `robots.txt` governs cooperative crawling; disallowing a URL does not ensure it disappears from search. A blocked crawler cannot read a page's `noindex`. Neither mechanism secures private content. See [Google's robots guidance](https://developers.google.com/search/docs/crawling-indexing/robots/intro).
- Avoid launching a public site with staging `noindex`, wrong-host canonicals, or blanket disallow left unintentionally.
- Sitemaps contain successful intended canonical public URLs, not private routes, error pages, or every arbitrary filter combination. Last-modified values should reflect meaningful content changes rather than every build's timestamp.
- Use the current route/content source for generation when appropriate. Check XML syntax, URLs, redirects/statuses, and environment domain; generation does not prove search engines fetched the file.

## Structured data and social assets

- Choose schema only for actual visible content and current consumer eligibility. A business may justify a specific business type; a case study does not automatically justify Product/Review markup.
- Match names, addresses, hours, prices, dates, reviews, and offers to approved visible facts. Omit unavailable properties instead of inventing them. Any sample business details are illustrative, not permission to publish fictional name/address/phone data.
- Use the framework's safe structured-data serialization. JSON validity alone does not protect an embedded script context; coordinate untrusted content handling with [Frontend Security](../skills/frontend-security/SKILL.md).
- Run available schema/HTML/sharing validators when useful and record their actual output. A valid document does not guarantee rich results, indexing, ranking, or a refreshed third-party cache.
- Check icons and sharing images load, correct paths/MIME/dimensions, useful descriptions, and appropriate crops. Add a web manifest only when the product/platform needs it; it is not a universal SEO requirement.

## Release evidence

Inspect representative initial HTML, rendered head after route navigation, actual status/redirect/header behavior where available, and served sitemap/robots/social assets. Use [Frontend Validation](../skills/frontend-validation/SKILL.md) to report exact routes, commands/tools, results, and remaining gaps. External indexing/search-console checks, deployed host policy, and sharing previews must remain untested/blocked if they were not exercised; a local build or tag review cannot establish them.
