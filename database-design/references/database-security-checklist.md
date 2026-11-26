# Database Security Review Cases

Supporting reference for [database-security](../skills/database-security/SKILL.md) and the [database root](../SKILL.md). The backend [manual review](../../backend-design/skills/manual-security-review/SKILL.md) owns the shared procedure; these are database-specific prompts.

## Trace actual enforcement

For each important operation identify API/job actor → action/resource/tenant/field decision → validated input → pooled connection/context → effective role/object/function/policy → query/results → effects/logs. Inspect alternate writers and exports, not only changed lines.

| Boundary | Inspect | Relevant safe test |
| --- | --- | --- |
| Identity/privilege | Runtime versus migration/report/admin rights, memberships, object ownership, default grants and execution rights | Connect as actual restricted runtime principal; allowed and denied objects/actions |
| Tenant policy | Scoped lookups/joins/writes, policy read/write predicates, bypass privileges | Same-tenant/other-user/cross-tenant read/update/delete/report/export/job cases |
| Pool context | Source/validation/setting/reset of identity context and transaction/session mode | Alternate synthetic tenants through reused connections, errors and rollback |
| Query trust | Bindings, dynamic identifiers/operators/order, raw routines and query generation | Controlled malformed/boundary/injection inputs; verify literal values and no extra effects |
| Privileged objects | Schema/search-path resolution, definer/owner rights, triggers/extensions/routines | Restricted caller exercises intended permissions and cannot select a malicious resolution context |
| Data exposure | Selected fields, stored credentials/password hashes, safe logs/errors/telemetry | No unnecessary sensitive output or raw connection/query values |
| Network/storage/keys | Effective exposure, verified transport, storage/backup access and separate key custody | Actual permitted settings/connection evidence, not config intent alone |
| Resource protection | Statements/connections/time/rows/batch/report/locks/cost bounds | Small deterministic bound/failure tests, no flood or live DoS |

RLS is one available layer, not a replacement for application policy or least privilege. A composite tenant foreign key prevents inconsistent relationships; it does not stop an unauthorized SELECT. SQLite does not provide PostgreSQL-style server roles/RLS: review actual file/process/service controls and backend authorization instead of fabricating a grant test.

## Manual finding record

Capture stable ID, severity/rationale, inspected files/objects/operations, attacker capability, actual enforcing path, realistic impact, evidence/method/snapshot, remediation and recheck. Differentiate suspected from confirmed. Redact credentials and real personal rows; an exposed privileged credential is compromised and needs authorized revocation/rotation handling through [backend-deployment-operations](../../backend-design/skills/backend-deployment-operations/SKILL.md).

High-risk fixes require root-cause review, allowed and denied persistent-effect checks, meaningful regressions and a genuinely separate verifier under the shared backend process. Missing role/runtime/independence is a gap, not approval.

## Primary security guidance

[OWASP Database Security](https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html) supports the privilege/network/credential review; [OWASP SQL Injection Prevention](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) supports value binding and separate handling of dynamic structure. Consult engine/provider documentation for actual features and versions; no checklist establishes complete security.
