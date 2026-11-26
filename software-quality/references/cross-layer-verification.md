# Cross-Layer Verification and Ownership

Use with [software-quality](../SKILL.md) and the existing domain skills. Apply rows according to actual architecture and risk; do not deploy a control merely because a checklist mentions it. This is an interface map, not a replacement security manual.

## Trust and quality boundaries

| Concern | Existing owner | Cross-layer observation |
| --- | --- | --- |
| Authentication/session | [backend identity](../../backend-design/skills/authentication-authorization/SKILL.md), [frontend security](../../frontend-design/skills/frontend-security/SKILL.md) | Actual login/expiry/revocation/account switch; no stale private UI/cache or unauthorized durable action |
| Authorization/tenant isolation | Backend identity plus [database security](../../database-design/skills/database-security/SKILL.md) | Own/foreign object, bulk, join, export and job paths; actual runtime role/context and no denied reads/writes |
| Validation/output/injection | [backend validation](../../backend-design/skills/input-validation-output-encoding/SKILL.md), frontend security, [query engineering](../../database-design/skills/sql-query-engineering/SKILL.md) | Tampered fields/types/bounds stay rejected; context-safe rendering/serialization; bound query values and separately allowlisted structure |
| XSS/CSRF/cross-origin | Frontend security and backend identity | Real rendering sinks; actual cookie/session design and applicable CSRF defenses; delivered headers; CORS is not authorization |
| SSRF/webhooks | [integrations](../../backend-design/skills/backend-integrations/SKILL.md) | Destination/redirect/resolution policy; original-byte signatures where required; replay/order and authoritative tenant/effect validation |
| Uploads/downloads | [file security](../../backend-design/skills/file-upload-security/SKILL.md) | Admission, size/type/processing isolation, private storage, authorized downloads and safe rendering |
| Rate/resource protection | [backend performance & rate limiting](../../backend-design/skills/backend-performance/SKILL.md), database security | Actual trusted identities/counters, query/page/batch bounds, connection/lock budgets and safe failure; no flooding |
| Secrets/dependencies/data | [deployment operations & secrets](../../backend-design/skills/backend-deployment-operations/SKILL.md), [backend testing](../../backend-design/skills/backend-testing/SKILL.md), frontend security | Lockfile/advisory and reachable-impact review, actual secret-scan scope, no client/log/trace exposure; production copies controlled |
| Durable correctness | [business logic](../../backend-design/skills/business-logic-validation/SKILL.md), [integrity & concurrency](../../database-design/skills/data-integrity/SKILL.md) | Server-owned facts, competing writes, idempotency, crash/retry and external effect reconciliation |
| Migrations/recovery/privacy | [migration owner](../../database-design/skills/migrations-versioning/SKILL.md), [recovery & retention](../../database-design/skills/backup-recovery/SKILL.md) | Old/new compatibility, transformed values/grants, isolated usable restore, deletion-state reapplication and actual recovery objectives |
| Accessibility | [responsive accessibility](../../frontend-design/skills/responsive-accessibility/SKILL.md) | Actual input/focus/errors, relevant viewports/zoom/AT and automated findings; no scan-only conformance claim |
| Performance/reliability | [frontend performance](../../frontend-design/skills/frontend-performance/SKILL.md), [backend performance](../../backend-design/skills/backend-performance/SKILL.md), [database observability](../../database-design/skills/database-observability/SKILL.md) | Comparable workload measurements, bounded failure/retry, emitted signals, recovery owner and untested scale |

Consult actual installed-version primary documentation. [OWASP ASVS](https://asvs.owasp.org/) can supply versioned requirement identifiers appropriate to the threat model; referencing it does not claim compliance or an audit.

## Example complete journey

For a protected record edit, map browser identity/form/cache → API caller/action/resource/field/tenant decision → validation/domain rules → restricted pooled database connection → constraints/transaction → response/cache refresh and related jobs. Record all affected layers and expected persisted facts.

Exercise a permitted edit and real read-after-write/reload. Then directly submit another tenant's identifier and protected ownership fields; confirm denial and absence of changes, disclosure or queued effects. Expire/switch the session and retry after a simulated lost response; verify no stale private data or duplicate durable effect. Use synthetic isolated records and the actual supported engine; mocks verify only the substituted boundary.

Contract checks should detect removed/renamed fields, null/enum/precision changes, pagination/error changes and old/new version incompatibility. Verify producer and consumer against the same actual contract revision. Do not fabricate a response shape merely to match the frontend fixture.

## Findings and evidence handoff

Record stable finding ID, confirmed/suspected state, impact/severity rationale, actual location/entry path, expected and observed effects, snapshot, evidence method, remediation and current recheck. Use the backend [finding/exception contract](../../backend-design/references/security-release-gate.md). A severe accessibility or correctness defect can block readiness just as a security defect can; a clean security check cannot cancel it.

Reuse one artifact across domain owners where it actually covers them. Record manually inspected, automatically tested and runtime evidence separately. A test may execute automatically at runtime; retain both its method and the actual runtime boundary. Missing scans, test environments, credentials, compatible engines or AT remain explicit gaps. Existing source review is useful but cannot replace missing applicable execution.
