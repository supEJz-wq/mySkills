# Database Design Coverage and Capability Discovery

Supporting index for [schema-design](../skills/schema-design/SKILL.md) and the [root](../SKILL.md). Select relevant owners and evidence; this is not another mandatory full checklist for a small edit.

## Discovery record

Record engine/service/version/edition, topology/replicas, driver/ORM/binding, connection/pool mode, runtime/migration/report identities, schema/catalog and migration ledger, application operations, data/tenant classification, source/derived facts, growth and recovery/retention requirements. Inspect actual repository/runtime evidence when available; names in a brief or ORM config are not proof of deployed capabilities.

| Decision | Evidence to capture | Owner |
| --- | --- | --- |
| Domain/workload/model fit | Entities, access/write patterns, boundaries, alternatives and real constraints | Architecture |
| Relationship/field meaning | Cardinality, keys, type/precision/null/default/time/collation/lifecycle | Schema design |
| Fact dependency/source | Update anomalies, historical versus duplicated facts, derived repair contract | Normalization |
| Durable correctness | Invariants, all writers, constraints and atomic/concurrent behavior | Integrity / transactions |
| Access/data protection | Effective role/ownership/grants/policy/pool context and allowed/denied cases | Security |
| Query/cost | Explicit results, bounded predicates/pages, plans and actual workload | Queries / indexing |
| Evolution/recovery | Version compatibility, backfill/lock risk, repair/restore and owners | Migrations / recovery |
| Lifecycle/operations | Approved retention/deletion across copies, safe signals and runbooks | Privacy / observability |

## Engine-specific questions

Use the installed engine/version's documentation and actual catalog. The examples below identify differences, not a universal configuration script.

- **Types/constraints:** check actual decimal/integer/range, null/check/unique, collation and foreign-key enforcement/deferral. SQLite has type affinity and optional STRICT tables; a DECIMAL type name alone is not fixed-decimal storage. [SQLite types](https://www.sqlite.org/datatype3.html).
- **Connection state:** verify per-connection enforcement and pool resets. For SQLite, explicitly enable and verify foreign keys outside a transaction on each connection; a declaration alone is insufficient. [SQLite foreign keys](https://www.sqlite.org/foreignkeys.html).
- **RLS/privileged execution:** inspect the actual role/owner/bypass and read/write policy semantics. PostgreSQL table owners ordinarily bypass RLS; SQL Server filter and block predicates have different jobs. [PostgreSQL RLS](https://www.postgresql.org/docs/current/ddl-rowsecurity.html), [SQL Server RLS](https://learn.microsoft.com/en-us/sql/relational-databases/security/row-level-security).
- **DDL/rollback:** check the engine, storage engine and migration runner. MySQL statements can implicitly commit; never assume a transaction/down migration undoes every DDL effect. [MySQL implicit commits](https://dev.mysql.com/doc/refman/8.4/en/implicit-commit.html).
- **Plans:** distinguish estimated plans from executing analysis. PostgreSQL EXPLAIN ANALYZE executes the statement; side-effecting functions and writes require safe scope. [PostgreSQL EXPLAIN](https://www.postgresql.org/docs/current/sql-explain.html).
- **Backups/isolation/index facilities:** validate actual engine/service support and permissions. Do not transplant PostgreSQL search-path/RLS commands, index syntax or backup semantics into another product.

## Evidence boundaries

Generated DDL, actual applied catalog, source inspection, automated test, permitted runtime-role observation and deployment inspection are distinct. Record assumptions as assumptions and gaps as Not tested/Blocked. High-risk completion uses the [database release gate](database-release-gate.md) and the backend gate once, reusing the evidence.
