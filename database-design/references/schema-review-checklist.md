# Schema and Logical Model Review

Examples for [schema-design](../skills/schema-design/SKILL.md). Use actual domain facts and engine semantics.

| Review question | Useful decision/evidence |
| --- | --- |
| What does each row/document represent? | Single entity/relationship/event meaning; stable key and authoritative owner |
| What are the actual cardinalities? | Optional/required one-to-one, one-to-many or many-to-many; appropriate junction constraints and relationship attributes |
| What facts determine other facts? | Candidate keys/dependencies; avoid unintended insert/update/delete anomalies |
| Which values are optional? | Deliberate null/default semantics; no empty-string/sentinel substitution without a contract |
| What is unique, in which scope? | Global/tenant/active/history uniqueness, collation/case/null and concurrent behavior |
| Which types encode the meaning? | Identifier, bounded quantity, exact money representation, status, time/zone, text/collation and large-object metadata |
| What survives changes/deletion? | Referential actions, history/snapshot ownership, soft deletion and restoration behavior |
| What is variable structure? | Justified JSON/semi-structured data with schema/version/query constraints; not a substitute for known relationships |

## Example relationship decision

A synthetic tenant/account/transfer model may use `(tenant_id, account_id)` as a referenced pair so a transfer's account relationships cannot cross tenants. Required key columns must not be nullable; inspect the actual engine's composite foreign-key semantics. This enforces relational consistency, not caller authorization.

One-to-one needs a suitable uniqueness rule, not merely a foreign-key column. A many-to-many relationship can carry real attributes such as an assigned role or effective period; those belong to the relationship's actual key/lifecycle. Choose composite versus surrogate identity from consumers, stability and enforcement needs, not an absolute rule.

## Intentional duplication

Historical transaction price and current catalog price can represent different facts. A cache/summary/current-name copy is derived and needs source, allowed staleness, update/rebuild and repair ownership. Document why any denormalization serves measured workload requirements and test failures across update paths.

Use the [documentation template](database-documentation-template.md) for concise decisions and dictionary rows. Validate actual resulting objects with [schema/integrity tests](database-testing-guide.md); an ER diagram alone proves neither enforcement nor deployment.
