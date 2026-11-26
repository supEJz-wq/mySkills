# Manual Security Review Checklist

Supporting prompts for [manual-security-review](../skills/manual-security-review/SKILL.md). The skill owns the review workflow; this file supplies concrete tracing and abuse questions. Apply relevant rows to the actual implementation, not a fictional architecture.

## Trace record

For a reviewed operation, record: route/job, input source, caller/tenant identity, parser/schema, auth and access enforcement, service/business decision, query/transaction/cache, external effect, output/logging and failure/cleanup. Name the files actually read and the reviewed snapshot. Include shared dependencies and alternate paths when they affect the control.

| Boundary | Questions to answer from actual code | Useful negative evidence |
| --- | --- | --- |
| Identity/session | Who authenticates which credential? Are purpose, expiry, issuer/audience and revocation appropriate to the real protocol? | Missing/invalid/expired credentials rejected; recovery/MFA fallback does not bypass assurance |
| Authorization | Does this actor have this action on this object/tenant/field, at the actual side-effect point? | Other user's/tenant's ID, ordinary-to-admin and protected-field tampering denied without effects |
| Data input/sinks | What accepts unexpected fields, ambiguous parameters, raw queries/commands/templates or unsafe deserialization? | Controlled invalid/extra/oversized values fail safely; protected state unchanged |
| Output/logs | Which fields leave the trust boundary? Can errors, exports, logs or caches disclose extra data? | Sensitive fields absent; useful errors without credentials or internal detail |
| Persistent invariants | Which constraints/version/transaction rules prevent invalid or concurrent transitions? | Duplicate/reordered/overlapping requests cannot create invalid durable results |
| Files/URLs | Can the user select storage paths, archive entries, processors, redirect targets or outbound destinations? | Controlled traversal, unsafe destination, invalid content and unauthorized download cases |
| Resource control | Which route/account/IP/tenant/cost key limits work? Are proxy trust and counter updates correct? | Threshold/reset and synthetic bypass/concurrency checks; bounded size/time/query/fan-out |
| External providers | How are authenticity, freshness, event identity, schema and business-record binding enforced? | Wrong/replayed signature, duplicate delivery, provider timeout and partial effect recovery |
| Cache/worker | Is identity data isolated? Does delayed execution still have appropriate authority? | Account/tenant switch, permission revocation, stale cache and crash/retry cases |
| Config/deployment | What actually enables auth/TLS/proxy/admin/secret defaults? Which identity has privilege? | Missing config fails as designed; effective settings checked if accessible |

## Challenge the shortcuts

- Trace denial beyond an early response: no unauthorized database write, external call, cache population, job dispatch or response-field disclosure.
- Compare access on list, detail, batch, export, nested resource and background paths; shared-looking endpoints may use different guards.
- Inspect negative dependency behavior: limiter/policy/secret/scan store unavailable, timeout, unexpected provider body and queue retry. A happy path does not establish safe failure.
- Inspect replay/concurrency at the persistent effect boundary, not only a button or in-memory flag.
- Check whether error recovery or an alternate route bypasses the primary validation/authorization logic.
- Explain what a control does not cover. Network privacy is not resource authorization; a schema is not a business invariant; a transaction does not automatically serialize every race.

## Evidence row

| Requirement | Enforcing location | Abuse/failure case | Method | Observed outcome/artifact | Remaining uncertainty |
| --- | --- | --- | --- | --- | --- |
| State the real invariant | Actual inspected file/symbol | Concrete permitted test or inspection | Manual inspection / manual runtime / automated | Actual result on the recorded snapshot | Unavailable boundary or residual risk |

This is a report template, not a claim that any check ran. Use the shared [release statuses](security-release-gate.md). Keep secrets/personal records out of evidence; a source location and redacted type are sufficient to report a credential leak.

## Fix verification handoff

Pass the original finding/impact, expected invariant, actual patch and affected consumers to the verifier. Require the original failure scenario where safe, allowed and denied behavior, relevant durable effects and adjacent vulnerable paths. A verifier must inspect/run their own available evidence; repeating the author's assertion is not independent verification. Record reviewer type and independence honestly.
