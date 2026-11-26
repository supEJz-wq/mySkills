# Safe Backend Security Testing

Examples for [backend-testing](../skills/backend-testing/SKILL.md). That skill owns test design/execution and scanner triage; this reference supplies case selection and evidence boundaries.

## Establish the permitted test

Record target/environment ownership, identities/tenants, synthetic records, permitted actions, bounded request volume/time and cleanup. Do not infer production/third-party, destructive or high-volume/DoS permission from a request for code review. Controlled local transports/resolvers/providers can exercise unsafe-destination and replay logic without hitting real internal hosts or sending real messages.

Inspect actual runners, script names, lockfiles, database/service versions and current policy. Use configured commands, not a guessed universal scanner command. Do not install tooling solely to make an example run.

| Verification layer | Useful evidence | Does not prove |
| --- | --- | --- |
| Unit | Nontrivial invariant/parser/policy boundary rules | Middleware order, actual database isolation or provider behavior |
| Service/integration | Auth + query/transaction/effect with isolated stores | Production proxy/cluster configuration not exercised |
| Direct API | Actual credential/resource/field response and side effects | Alternate endpoints or unrelated routes |
| Database/concurrency | Durable state under controlled overlapping transactions | Production load capacity |
| Static/lint/type/build/startup | The checks actually run and their scope | Runtime business/authorization safety |
| Dependency/secret/config scan | Actual versions/files/artifacts inspected and findings | No vulnerabilities everywhere; history/deployment unless covered |
| Authorized dynamic scan | Bounded actual routes and configured methods | Complete manual review or unrestricted target authorization |

## Direct API cases

Use real configured schemas/policies. Never invent password rules, tenant relationships or universal limits to populate a checklist.

- No credential; malformed/expired/incorrect-purpose credential; valid identity with insufficient privilege.
- Own object, another user in the same tenant, another tenant and ordinary/admin function boundaries.
- Tampered ownership/role/tenant/protected response/write fields; extra/missing/malformed/oversized inputs.
- Pagination/batch/cost bounds, threshold/reset and trusted/untrusted identity headers.
- Invalid state transition, replay/duplicate/concurrent request and partial effect failure.
- Invalid or replayed webhook; unauthorized download/export; error responses/logs exposing sensitive state.

Assert intended data/fields and persistent/queued/provider effects. A rejected status with an already executed side effect is a failed security case.

## Regression specifications

**Cross-tenant document access:** create synthetic tenant A/B and actors with equivalent own-tenant permissions. A reads/updates its own document successfully, then addresses B's document through the direct route and export/download paths. Assert the agreed deny response and absence of B's data/effects. Repeat with invalid credentials where relevant. Existing tenancy contracts determine 403/404 behavior.

**Protected-field overwrite:** submit an otherwise valid update plus ownership/role/price/tenant fields that this actor cannot set. Assert the contract's explicit rejection/ignore policy and authoritative unchanged protected state. Test the repository/service entry point if alternate callers bypass the controller.

**Retry after uncertain effect:** hold the provider/database response after an effect could commit; simulate timeout and retry with the real idempotency contract. Assert one durable effect and correct reconciliation. A provider mock covers orchestration only; provider persistence remains separate.

**Concurrency:** use deterministic barriers to overlap operations at the actual invariant point, then inspect committed results under the supported database engine/isolation. Do not use sleeps to approximate a race or claim an in-memory fake proves lock behavior.

## Fix and scanner evidence

For a regression, observe the original failure before the fix when feasible; inspect the patch and verify denied and allowed behavior afterward. Preserve artifact scope/revision. A separately executing verifier supplies their actual identity/type and evidence, rather than relying on an author's summary.

Manually assess important scanner reports for real affected versions, reachability, impact and false positives. An audit command failing before a scan is a blocker. An empty test run is not a pass. Record unavailable network/advisory data explicitly; do not force broad dependency upgrades or suppress checks to get green output.

The shared [release reference](security-release-gate.md) defines results and the final report once. Keep source inspection, manual-runtime, automated, mocked/real-service and not-tested boundaries explicit.
