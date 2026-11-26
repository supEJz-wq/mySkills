---
name: api-data-integration
description: Integrate frontend requests, response contracts, caching, pagination, and mutations with real services in the existing architecture. Use for remote data, race conditions, request states, or replacing demos with service integration; backend authorization and persistence remain service responsibilities.
---

# API and Data Integration

## Purpose

Make remote data and mutations predictable, recoverable, and honest.

## When to activate

Activate when connecting a service, replacing a mock, handling pagination/caching, or fixing request/state races. A static content page does not need a client API layer.

## Scope and boundaries

Own transport, runtime response contracts, request cancellation/races, remote state/cache, pagination and mutation reconciliation. Interaction-ux owns feedback and user recovery, component architecture owns component/local-state boundaries, security owns credential/trust choices. Server enforcement remains a service responsibility.

## Workflow

1. Inspect the app's actual framework/rendering model, existing request client/loaders/cache, service contract/schema, authentication mechanism, environment configuration, test fixtures, and package scripts. Trace the relevant read and any mutation present in the changed flow; preserve the established architecture before proposing a new library.
2. Define the contract: endpoint/method, parameters, credentials, response/error shape, nullable/optional fields, pagination, mutation result, and permission/idempotency expectations. Clarify consequential unknown business rules rather than inventing them.
3. Choose the right execution layer. Use server loaders/components or static generation where the installed framework and content model support them; keep private credentials out of client bundles. Use browser requests for actual client needs without creating duplicate server/client fetch waterfalls.
4. Implement request and response boundaries with cancellation, status handling, runtime validation appropriate to risk, and useful errors. Map domain data to UI in one place when a transformation is genuinely shared.
5. Connect loading/success/empty/error/recovery states with [interaction UX](../interaction-ux/SKILL.md). Decide cache identity, freshness, invalidation, and pagination reset rules. Add optimistic behavior only when its failure/concurrency contract is manageable.
6. Verify success, failure, malformed/empty data, cancellation, stale responses, pagination, and mutation recovery. Use [frontend validation](../frontend-validation/SKILL.md) for deterministic automated fixtures, evidence and unresolved integration gaps.

## Implementation rules

- Reuse the established request client and error model. For Fetch, distinguish transport failure from HTTP failure; a resolved promise does not imply a successful HTTP status. Respect no-content and non-JSON responses where the endpoint allows them. See the [MDN Fetch guidance](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API/Using_Fetch) for platform behavior.
- Treat external JSON as untrusted at runtime. TypeScript types or assertions do not validate responses. Use existing generated contracts/schema tools where present; a small explicit shape check can be enough for a narrow endpoint. Do not introduce a large validation library solely for one string field.
- Abort superseded/unmounted reads when supported and guard stale completions so an old query does not overwrite a new one. Distinguish intentional cancellation from user-facing failures. Cancellation of a request does not prove a server mutation was undone.
- Use a single owner for remote state. Cache keys include relevant query/filter/sort/page and user/tenant context. Avoid sharing private data across sessions or server requests; clear/invalidate identity-dependent cache on sign-out/account change as appropriate.
- Follow actual cursor/offset semantics and server ordering. Reset page/cursor when its query changes, preserve stable IDs, and do not claim global filtering/sorting if only one page is loaded. Avoid unbounded prefetching.
- For mutations, guard duplicate submission, preserve useful input on failure, map field errors accessibly, and reconcile with authoritative results. Retry reads selectively with bounded backoff where useful; do not blindly retry non-idempotent mutations.
- An optimistic update needs a valid temporary identity/version strategy, rollback or reconciliation, and handling for overlapping updates. Prefer confirmed updates for consequential, slow-to-reverse, or complex conflict-prone operations. Revalidate affected queries rather than scattering stale copies through local state.
- Keep demo fixtures isolated from production data paths. A missing endpoint/configuration must not silently fall back to hardcoded success. Label a deliberately requested demo and explain what remains unintegrated.
- Bind completions to the initiating identity as well as query; late data/errors from a signed-out or previous tenant session must not update the new session. Define freshness after history restoration/reconnect and use existing request/cache lifecycle facilities; clearing one cache is not proof that every private copy disappeared.
- Preserve exact money/identifier/date semantics across the contract and display. Locale formatting is presentation, not currency conversion or authoritative validation; do not silently coerce an absent timezone or unsafe numeric precision. Handle version/conflict responses according to the actual API, preserving drafts and reconciliation rather than overwriting newer data. See [browser delivery](../../references/browser-delivery-playbook.md).

## Practical request example

This browser-side read expects an illustrative endpoint returning `{ items: [{ id, title }] }`. Adapt the route and contract to the real service; it is not a universal request wrapper. The caller owns the controller and suppresses stale/aborted completion in the UI.

```js
async function loadProjects({ query, signal }) {
  const params = new URLSearchParams({ q: query });
  const response = await fetch(`/api/projects?${params}`, { signal });
  if (!response.ok) throw new Error(`Request failed (${response.status})`);
  const body = await response.json();
  if (!body || !Array.isArray(body.items) || body.items.some(item =>
    !item || typeof item.id !== 'string' || typeof item.title !== 'string'
  )) {
    throw new Error('Unexpected project response');
  }
  return body.items;
}
```

An empty array is an empty result, not a parsing error. A malformed body is a controlled failure, not an excuse to display fake projects. Do not display raw server bodies or sensitive internal errors to visitors. In React use the existing router/query abstraction if available; Vue/Svelte and server-rendered frameworks should use their established loaders/reactivity and request-scoped caches. A static site may consume the same contract at build time instead of on every browser visit.

## Frontend and backend boundary

Frontend owns request orchestration, display, input assistance, cache behavior, and recovery. Backend owns authoritative validation, authentication/authorization, tenant isolation, rate limits, transaction integrity, idempotency, filtering/pagination contracts, and durable persistence. [Frontend security](../frontend-security/SKILL.md) covers credential and trust-boundary choices. Do not bypass CORS or service authorization to make a request appear successful; report the required server configuration or unavailable integration.

## Common failure modes

- Treating a type cast, HTTP 200, optimistic toast, or mock response as proof of valid data or saved records.
- Reimplementing a cache beside an existing one, omitting identity from keys, or allowing older responses to replace current results.
- Parsing every body as JSON, retrying mutations indiscriminately, swallowing errors into `[]`, or leaving a spinner forever.
- Hardcoding service credentials/data in client source; migrating request libraries without a demonstrated benefit.

## Completion criteria

Requests follow the actual contract and rendering boundaries; relevant states, cancellation/races, pagination/cache rules, and mutation recovery are implemented. Verify through the actual available checks and identify simulated versus real service evidence. Persistence requires an appropriate real test-service read/refresh when available; otherwise report it unverified. Never claim tests, builds, backend enforcement, or browser behavior passed without executing and checking them.
