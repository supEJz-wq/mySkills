# Configuration, Operations and Recovery Evidence

Supporting cases for [deployment/operations & secrets](../skills/backend-deployment-operations/SKILL.md), [error/logging](../skills/error-handling-logging/SKILL.md), [performance & rate limiting](../skills/backend-performance/SKILL.md) and [backup/recovery & retention](../../database-design/skills/backup-recovery/SKILL.md).

## Intended versus delivered controls

| Concern | Inspect locally | Verify in the actual permitted environment |
| --- | --- | --- |
| TLS/proxy/CORS | Termination, trust chain, origin policy and middleware/config order | Effective ingress, forwarded identity and headers; no blanket trust or disabled verification |
| Identities/privilege | CI/cloud/app/database roles and secret consumers | Actual effective role/network/store permission, not only declared policy |
| Configuration | Loading/precedence, startup validation, debug/admin defaults | Missing/invalid config and effective safe startup/error behavior |
| Secrets | Repository/artifact/log exposure paths and rotation plan | Actual accessible stores/versions/revocation without printing values |
| Logs/errors | Structured allowlisted fields, redaction and audit guarantees | Expected failure events, client output and actual sink access/retention |
| Rollout | Code/config/schema compatibility, health and repair plan | Authorized test rollout/startup/health and real artifact identity |
| Backup/restore | Schedule, keys, access, consistency and objectives | Isolated restore with integrity, compatible schema/application and permissions |
| Deletion/retention | Primary/cache/export/log/backup lifecycle and approved holds | Actual scoped test deletion/expiry and restore-time deletion handling |

An intended setting is not proof of delivery. Source review, local startup, staging inspection and production observation must stay separate in the report.

## Safe failure and recovery cases

- Missing key/config, unavailable policy/limiter/audit store and provider timeout: the documented per-operation behavior holds without credentials or internal detail leaking.
- A worker crashes after a persistent/provider effect: retry/reconciliation follows the durable contract without a retry storm.
- Rollback returns to a compatible code/schema/config snapshot; irreversible data loss needs a tested backup/forward-repair strategy rather than an assumed rollback.
- Restore uses an isolated target and test identities, with verified keys, data integrity, permission boundaries and downstream effect suppression.
- Retention/deletion reflects approved policy and actual copies, not an invented universal duration or a promise that every backup was instantly purged.

Do not rotate real secrets, change cloud privileges, deploy, delete production data or overwrite live recovery targets just to gather evidence. Permission for the consequential action remains separate. If necessary evidence cannot be obtained, identify it as incomplete; do not create fake observations.
