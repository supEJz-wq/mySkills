---
name: frontend-security
description: Implement or review frontend trust boundaries, safe rendering, credential exposure, authentication/session integration, and dependency risks. Use when handling untrusted content, protected workflows, tokens, third-party code, or a requested security review; client checks never replace backend enforcement.
---

# Frontend Security

## Purpose

Reduce concrete frontend risks while respecting the actual application architecture and authorized scope.

## When to activate

Activate for untrusted content, authentication/session flows, sensitive data handling, new third-party code, or a security review. Ordinary static styling does not require a penetration test or a new security dependency.

Use the [frontend security checklist](../../references/frontend-security-checklist.md) for threat-boundary examples, token-storage tradeoffs, dependency review, and evidence. It links to primary security guidance; consult the installed framework and identity provider's documentation for version-specific implementation details.

## Scope and boundaries

Own frontend trust-boundary review, rendering and serialization risks, exposed credentials, session integration and dependency risk. API integration owns request orchestration; backend/hosting enforces authorization, session lifecycle and delivered controls. Scope a review to the changed risk rather than expanding it to a full adversarial audit.

## Workflow

1. Inspect framework/rendering boundaries, authentication provider/SDK, request client, deployment headers, data sources, rendering sinks, dependency/lockfile state, and existing security checks. Do not print credential values while inspecting configuration.
2. Identify the actual boundary: who controls the input, where it is rendered/sent/stored, which code can read it, and which service authorizes the action. Prioritize likely high-impact paths over a generic checklist dump.
3. Preserve framework escaping and supported provider flows. Remove unsafe sinks or apply an established sanitization policy only where intentional rich content requires it. Keep privileged work and private keys in the server/service layer.
4. Review session/token storage, logout/expiry, redirects, cache isolation, and permission feedback against the existing threat model. Explain tradeoffs instead of prescribing one storage approach for every architecture.
5. Review changed dependencies and browser-delivered third-party code using existing advisories/tools where available. Prefer a targeted compatible correction over new libraries or forced broad upgrades.
6. Validate relevant behavior in an isolated authorized test environment with harmless fixtures and actual available checks. Coordinate request behavior with [API integration](../api-data-integration/SKILL.md), and regression coverage and findings with [frontend validation](../frontend-validation/SKILL.md).

## Implementation rules

- Treat input, API/CMS content, URL parameters, storage, and messages as untrusted. Prefer escaped text rendering or `textContent`; inspect raw HTML APIs such as `innerHTML`, `dangerouslySetInnerHTML`, and framework equivalents. Sanitization is context-specific; do not write a regular-expression HTML sanitizer.
- Validate URL destinations/protocols for their intended use, including redirect parameters. Do not confuse HTML escaping with URL safety, CSS safety, or script-context serialization. Use the framework's supported serializers for embedded data.
- Public browser configuration is visible to users. Keep private keys, client secrets, privileged service credentials, and server-only dependencies out of client bundles, source maps, static payloads, logs, and URLs. Distinguish intentionally public identifiers from secrets; minification is not secrecy.
- Use the existing supported identity SDK/session design. For OAuth/OIDC, follow the provider's supported authorization-code/PKCE and redirect/state protections; do not hand-roll token parsing as verification or embed a confidential-client secret in a public client.
- JavaScript-readable storage is exposed to same-origin script execution. In-memory storage reduces persistence but does not make XSS harmless. Server-set HttpOnly cookies restrict script reads but require appropriate Secure/SameSite, CSRF protection, and server lifecycle handling. Do not migrate storage without understanding refresh, logout, cross-origin, and server implications.
- Route guards and hidden controls guide UX; every protected API/action must authorize the caller and resource on the server. Decoded token claims and client role flags are not authoritative permission checks. Preserve useful sign-in/expired-session/denied feedback without exposing protected data.
- CORS is not authorization. Do not bypass it using insecure proxies, disable CSRF protections, or weaken TLS/CSP to make a feature work. Security headers and cookies require actual hosting/server configuration; inspect delivered responses before claiming them configured.
- Review dependency necessity, maintenance, licensing as applicable to the task, advisories, and browser permissions/data access. Use the existing lockfile/package manager. Do not auto-run force-fix or bulk upgrade commands as an audit step; assess compatibility and reachable impact.
- Review private UI after history restoration, account/tenant switch, delayed responses and any existing service-worker/offline cache. Treat these mechanisms separately; an old protected screen must not silently become a fresh authorization decision. Keep actual server enforcement and sensitive draft/storage lifecycle explicit.
- Inventory actual third-party recipients and data collected through widgets, analytics, URLs, logs and test traces. Follow the project's approved privacy/consent requirements; do not invent legal rules or claim a consent banner blocks collection without checking actual initialization/network/storage behavior. [Browser delivery](../../references/browser-delivery-playbook.md) supplies safe failure/lifecycle cases.

## Stack-aware example

A support-ticket title returned by an API should render as text: `<strong>demo</strong>` remains literal text when rich content is not part of the contract. In plain DOM code use `textContent`; in React/Vue/Svelte keep ordinary escaped interpolation. If the product intentionally supports rich text, use the project's maintained sanitizer and allowlist policy at the correct boundary, then test supported formatting and unsafe content handling.

A server-rendered app can keep credentialed service requests on the server, but must not serialize secrets into hydration data. A browser-only app uses a public-client auth design and authorized APIs; adding a hidden `.env` value does not turn it into a secret backend.

## Frontend and backend boundary

Frontend owns safe rendering, careful credential handling, dependency use, and honest UI states. Backend/hosting owns validation and access enforcement, session issuance/revocation, rate limits, private key use, durable data integrity, and relevant headers. A local source check cannot verify those controls. Record missing server work explicitly without expanding scope into an unrequested authentication service or adversarial test.

## Common failure modes

- Calling a site secure after a dependency scan, hiding a button, decoding a JWT, or trying one harmless injection fixture.
- Saving tokens to local storage by default; claiming HttpOnly cookies eliminate XSS or CSRF; storing private data in a shared cache.
- Printing discovered secrets in reports, copying production data into fixtures, or testing real destructive operations to prove permissions.
- Adding a sanitizer, crypto wrapper, or CSP exception without understanding the sink and policy; silently disabling protections to pass a check.

## Completion criteria

Report the concrete source/sink or session boundary reviewed, changes made, evidence obtained, and backend/hosting controls still unverified. Use functional severity according to demonstrated impact; distinguish a suspected weakness from a reproduced issue. Rerun relevant checks after a fix. Never claim a security audit, dependency check, build, test, or browser check passed unless it ran and its result was inspected; no frontend review guarantees overall security.

High-risk work requires both manual inspection of actual implementation/adjacent trust paths and applicable automated security/regression verification, with actual runtime evidence for runtime claims. Use the [software-quality handoff](../../../software-quality/SKILL.md) for shared findings, cross-layer evidence and release assessment. Missing tools/runtime or the required separate verifier for a high-risk security fix cannot become a passed or not-applicable control. Confirmed unresolved Critical/High findings block an unqualified pass; only an actual authorized documented exception can yield conditional acceptance.
