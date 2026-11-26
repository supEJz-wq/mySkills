# Frontend Security Checklist

Reference for [Frontend Security](../skills/frontend-security/SKILL.md). Use the relevant trust boundaries; this is not a claim of a complete security audit or a mandate to install new tools.

## Trace the boundary

For a changed path, note the input source, trust level, rendering/storage/request destination, identity/tenant context, and the server control needed. Inspect only the permitted application/test environment. Use harmless fixtures and avoid placing secrets or real personal records in test output.

| Source | Risk to inspect | Appropriate boundary |
| --- | --- | --- |
| API/CMS/user text | Unsafe HTML or script-context insertion | Escaped text, intentional rich-text sanitization, correct serialization |
| URL/return destination | Unsafe schemes or open redirect | Destination policy and trusted-origin validation |
| Browser storage | Untrusted cached data; readable credentials | Treat reads as untrusted, limit retention and credential exposure |
| Auth/session state | UI claims outliving service authorization | Provider/session flow and server permission checks |
| Shared cache/hydration | Private data crossing users/tenants or entering public payloads | Identity/request-scoped ownership and explicit public serialization |
| Third-party script/dependency | Same-page data access and supply-chain exposure | Necessity, provenance/advisories, limited exposure, compatible updates |

## Rendering and data serialization

- Prefer ordinary framework text interpolation or DOM `textContent`. Trace raw-HTML sinks, markdown rendering, URL attributes, SVG, embedded JSON, and script construction separately.
- Do not treat an HTML sanitizer as a universal URL/script sanitizer. Use a maintained existing policy for intentional rich content and validate permitted URL protocols for their purpose.
- Avoid dynamic evaluation of data and string-built event handlers. Safe text rendering does not make a user-provided `href` or redirect safe.
- Serialize server data and JSON-LD through supported framework utilities. Raw JSON concatenated into a script tag can create an HTML/script boundary problem; do not assume JSON syntax validity is sufficient.
- Test literal harmless markup as text when rich content is not supported. For intentional rich content, check the policy's allowed formatting and rejected unsafe constructs in isolation. One fixture is not proof that all XSS paths are safe.

The distinction between safe text sinks and dangerous HTML/code contexts is covered in [OWASP's DOM XSS guidance](https://cheatsheetseries.owasp.org/cheatsheets/DOM_based_XSS_Prevention_Cheat_Sheet.html).

For [cross-window messages](https://developer.mozilla.org/en-US/docs/Web/API/Window/postMessage), validate the sender origin/source and message schema; send with a specific intended target origin where possible. Treat uploaded metadata/previews as untrusted and keep authoritative file/permission checks server-side. These checks apply when the changed feature uses those boundaries.

## Session and token-storage tradeoffs

| Approach | Benefit | Constraints and remaining risks |
| --- | --- | --- |
| Server session with HttpOnly cookie | Script cannot directly read the cookie | Requires server issuance/lifecycle, Secure/SameSite choices and CSRF defenses; XSS can still act in the page |
| Browser memory | Avoids persistent browser storage | Lost on reload; refresh flow needed; hostile script can still act/read accessible values |
| sessionStorage | Tab-scoped lifetime | Script-readable and vulnerable to same-origin XSS; tab scoping is not a security boundary |
| localStorage | Persistence | Script-readable and long-lived; do not store session identifiers here by default or call it secure storage |

Preserve the existing supported authentication architecture while reviewing actual risks. Do not migrate storage in isolation from refresh, expiration, logout, cross-origin requests, and server requirements. See [OWASP's browser storage guidance](https://cheatsheetseries.owasp.org/cheatsheets/HTML5_Security_Cheat_Sheet.html) for why script-readable stores are unsuitable as a trusted security boundary.

- Use the identity provider's maintained SDK and supported flow. For OAuth/OIDC public browser clients, follow authorization-code/PKCE and the provider's state/nonce/redirect protections as applicable; no confidential-client secret belongs in browser code. See [OWASP OAuth2 guidance](https://cheatsheetseries.owasp.org/cheatsheets/OAuth2_Cheat_Sheet.html).
- Handle denied login, expired sessions, failed refresh, logout, and account/tenant changes without loops, stale protected content, or sensitive cache retention.
- Restrict post-login return destinations according to the actual policy. Do not redirect directly to an arbitrary query-string URL.
- Decoding token claims is not verifying token authenticity, and a client cannot authorize its own API operations. The service must verify identity and enforce permissions per resource/action.

## Secrets, requests, and hosting controls

- Inspect client-delivered modules, build-time public environment variables, static/hydration payloads, source maps, logs, and URLs for private credentials without echoing their values.
- Distinguish public project IDs/publishable identifiers from privileged secrets. A secret file name, ignored `.env`, or minified bundle does not protect a value embedded at build time.
- Avoid putting credentials/personal data in URLs or telemetry. Redact sensitive values from errors and test reports.
- Treat cookie/CSRF configuration, TLS, CORS, CSP, framing policy, and relevant security headers as deployment/server responsibilities with frontend integration implications. Do not claim them enabled from a local source file alone.
- Do not weaken origin, CSRF, or content policies to make a request/widget load. Record the required compatible server/provider change.
- Do not cache private user data as public/immutable, serialize secrets into SSR output, or share identity-bound server caches globally.

## Dependencies and third-party code

- Identify changed runtime/build dependencies and third-party scripts. Ask whether they are necessary and what data/permissions they receive.
- Use the project's actual lockfile, package-manager conventions, and existing advisory checks. Record tool coverage and whether the affected code is present/reachable; a scanner finding is not automatically a demonstrated exploit.
- Prefer a targeted maintained compatible update or removing an unnecessary dependency. Do not run forced bulk fixes, replace the lockfile, or add a second security scanner by default.
- Recheck relevant build/runtime behavior after a change. A clean advisory scan does not establish absence of vulnerabilities.

## Verification and report

For actual history/offline/third-party features, use [browser delivery](browser-delivery-playbook.md) to separate query/HTTP/bfcache/service-worker state and test account switching, late responses and restored protected UI. Review sensitive drafts and telemetry/artifact retention. Record actual third-party initialization and data recipients against approved privacy requirements; a visible consent control is not proof that scripts waited for consent.

Use [frontend validation](../skills/frontend-validation/SKILL.md) for durable regression cases, severity, status and evidence. Record what was inspected, the actual source/sink or session path, expected versus observed behavior, any fix, and its recheck. Separate suspected issues, reproduced findings, tooling blockers, and backend controls not tested. No private key values, invented scan output, unexecuted exploit claims, or blanket "secure" conclusion belongs in the report.
