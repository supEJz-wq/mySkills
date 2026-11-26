# Tasks and Authorized Execution

Use with [the SDD skill](../SKILL.md) after requirements and consequential decisions are sufficiently clear for the next slice.

## Plan slices that demonstrate behavior

For each task record a stable ID, requirement/acceptance/decision links, expected change, affected areas, dependencies, done conditions and verification. Link actual file locations when known; label candidate locations instead of inventing paths. Include necessary integration, error handling, migration, review and verification work in the task that needs it or as explicit dependencies.

Prefer coherent increments that can demonstrate a user/domain outcome. Tasks such as "create five files" or "add tests" are insufficient without behavior/assertions. Do not split every small change into frontend/backend/database milestones or introduce parallel work when it creates shared-state or contract hazards. Plan dependency order based on actual contracts, data transitions and environment needs.

Map every in-scope acceptance condition to at least one task and planned verification. A task can cover multiple conditions; one condition can require several tasks. Audit implementation changes back to authorized intent or necessary supporting work. Mark future ideas deferred rather than quietly implementing them.

## Choose checks before declaring completion

Name the observable result, suitable test/review boundary and actual command when discovered. For an investigation, define the decision it must resolve and a bounded stopping condition. A task to discover existing test tooling may be legitimate; it is not evidence that tests ran.

Use [software-quality planning](../../software-quality/references/test-strategy.md) for important integrated work. High-risk controls need actual manual implementation inspection and applicable automated evidence. Include relevant runtime/integration checks when a unit mock cannot exercise enforcement or persistence. Do not demand every test layer for every condition.

## Execute within the requested mode

Spec-only and plan-only requests end with reviewable artifacts and visible gaps. Implementation requests can proceed within established authorization without asking for approval at every document stage. A project-required sign-off or consequential unresolved decision blocks dependent actions; record the actual requirement/decision rather than inventing a universal approval process.

Inspect current changes before editing. Preserve unrelated work and follow actual project instructions. Use [secure Git guidance](../../engineering-roles/skills/secure-git-workflow/SKILL.md) for repository operations; planning does not itself authorize commit, push, merge, deployment or destructive cleanup.

Keep state honest: planned, in-progress, implemented-unverified, verified, blocked or deferred. "Implemented-unverified" means the change exists but relevant completion evidence is missing. "Verified" means this task's scoped done conditions were observed; it is not a whole-feature/release claim. A blocked task identifies dependency/reason and remaining independent work. Do not mark unchecked boxes complete because code appears plausible.

## Handle discoveries

If implementation exposes a contradiction or missing contract, identify affected requirement IDs, record the finding and update only the justified design/tasks. Seek missing product or risk decisions when necessary. Preserve prior evidence as historical and rerun affected checks after material changes. Use the [task template](../assets/implementation-tasks.md) and [change guidance](verification-and-change.md) as needed.
