# Database Security Verification Playbook

Use with [database-security](../skills/database-security/SKILL.md), the [database root](../SKILL.md) and [database-testing](../skills/database-testing/SKILL.md). Convert actual threats into reproducible tests; this is not a completed audit. Carry findings into the existing [release gate](database-release-gate.md).

## Establish the boundary

Record data classification, actual engine/version/service tier, schema/code snapshots, connection/pool modes, authoritative identity source, privileged identities, deployment topology and approved test target. Inventory API routes, workers, reports, imports, admin tools, replicas and change-data-capture consumers. Mark unavailable effective configuration as unverified.

Create an access matrix in the application review, using actual principals and object names:

| Principal / entry path | Data and operations allowed | Explicitly forbidden | Enforcing layer | Evidence |
| --- | --- | --- | --- | --- |
| Restricted application identity | Necessary domain reads/writes only | Role/grant/DDL administration and unrelated data | Backend policy plus supported database controls | Actual-role positive and negative tests |
| Deployment identity | Reviewed migration objects in approved window | Ordinary application traffic and unapproved targets | Deployment authority and object grants | Applied catalog and migration evidence |
| Report/export identity | Approved fields, rows and bounded export | Writes and unrelated tenants/sensitive columns | Export authorization, grants/views/policies | Scope, redaction and resource tests |
| Maintenance/recovery identity | Explicit job or recovery scope | Routine interactive use and unapproved destinations | Controlled execution and auditing | Actual job/restore observations |

Embedded databases use actual file/process/service boundaries rather than imaginary server roles. Shared application credentials may intentionally span tenants; prove the backend tenant decision separately. If the threat model requires containment of an exploited application identity, document whether those shared credentials meet it.

## Abuse cases and assertions

| Threat | Controlled experiment | Required observation |
| --- | --- | --- |
| Object or tenant substitution | Synthetic user A supplies B's object/tenant through single, bulk, join, export and job paths | No foreign rows, count/aggregate leakage or persistent effect; permitted A behavior still works |
| Ownership/policy reassignment | Try changing protected owner, tenant, role and policy attributes | Rejected or safely scoped; verify both old-row eligibility and new-row validity |
| Pool identity leakage | Alternate A/B through reused connections after success, rollback, cancellation and missing context | No inherited identity; missing/invalid context fails closed; jobs set explicit context |
| Privilege escalation | As runtime identity attempt a small denied administrative action on disposable objects | Administrative capability remains denied; definer routines cannot widen unintended access |
| Query structure injection | Bind malicious-looking values and submit unsupported sort/field/operator choices | Values remain literal; unsupported structure is rejected; no extra statements/effects |
| Stale authorization | Revoke access while reads/jobs use replicas or cached decisions | Sensitive decisions use an authoritative path or documented acceptable revocation delay |
| Resource exhaustion | Request one item above a configured page/batch/export bound and cancel bounded work | Enforced bound, released connection/transaction and safe error; no flooding |
| Transport failure | On an isolated client test an untrusted certificate or hostname mismatch | Connection fails; no insecure fallback or secret-bearing error output |
| Audit tampering | Exercise a denied audit modification as the restricted identity | Application role cannot rewrite required audit evidence; retention and access owners are explicit |

For document/key-value engines, reject user-supplied query operators, executable expressions and arbitrary query objects; use typed, allowlisted builders. SQL binding rules alone do not validate a non-SQL filter. Inspect bulk ingestion, file access, extensions and external-network execution privileges when the actual engine supports them.

## Engine-specific decision points

Select only the applicable engine branch and consult its installed-version documentation before using commands. Managed services may restrict or alter features; record actual capability instead of treating an example as universal SQL.

- **PostgreSQL:** inspect effective role, memberships, table ownership, bypass attributes, policy composition and read/write predicates. RLS does not cover every table-wide operation. Test as the actual restricted role and check routine/schema resolution separately. See [official row-security semantics](https://www.postgresql.org/docs/current/ddl-rowsecurity.html).
- **MySQL:** establish actual version, storage engine, SQL mode, account/grant and routine execution context. Assess migration statements individually for implicit commits; a wrapper transaction is insufficient evidence of reversal. See [official implicit-commit behavior](https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html).
- **SQL Server / Azure SQL:** distinguish row filters from write-block predicates and verify the effective execution/session context and policy state in the actual product. Do not translate another engine's RLS syntax or owner assumptions. See [official row-level security](https://learn.microsoft.com/en-us/sql/relational-databases/security/row-level-security?view=sql-server-ver17).
- **SQLite:** verify foreign-key enforcement on each connection before transactions, inspect actual file access and test the connection used by the application. The fixture's composite foreign keys establish relationships, not caller authorization. See [official foreign-key behavior](https://www.sqlite.org/foreignkeys.html).
- **Other engines:** record equivalents for identity, atomicity, conditional writes, consistency, schema validation, backup and query restrictions. No branch here establishes that an unsupported engine was tested.

## Record evidence and stop safely

Capture expected/observed effects, sanitized artifact, exact code/schema snapshots, affected objects, actual engine/version/principal and manual or automated method. Automated database checks record a positive executed case count; tool startup or an empty test selection is not verification. The [helper contract](database-release-gate.md) checks record consistency, not authenticity.

Stop a test on unexpected target, excessive locks/latency, sensitive output or unapproved side effects. Preserve restricted evidence and involve the actual incident owner; do not broaden privileges or disable safeguards to get a passing result. The [OWASP database guidance](https://cheatsheetseries.owasp.org/cheatsheets/Database_Security_Cheat_Sheet.html) and [query-injection guidance](https://cheatsheetseries.owasp.org/cheatsheets/SQL_Injection_Prevention_Cheat_Sheet.html) support these checks; neither substitutes for application-specific evidence.
