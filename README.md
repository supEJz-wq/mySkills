# Software Engineering Skills

Reusable, cooperating packages for website and application development. These folders provide engineering instructions and local quality helpers; they do not include a running application or certify a production system.

| Package | Entry point | Responsibility |
| --- | --- | --- |
| Architecture | [architecture-engineering](architecture-engineering/SKILL.md) | System blueprints, style/tech evaluation, C4/UML diagrams, ADRs and pre-implementation gates |
| Frontend | [frontend-design](frontend-design/SKILL.md) | Visual direction, accessible UI, browser behavior, frontend security/testing/performance |
| Backend | [backend-design](backend-design/SKILL.md) | APIs, identity, authorization, integrations, jobs, ops/secrets, security review and shared record schema |
| Database | [database-design](database-design/SKILL.md) | Modeling, integrity/concurrency, queries/indexing, privileges, migrations, backup/recovery and retention |
| Software quality | [software-quality](software-quality/SKILL.md) | Risk-based testing, cross-layer evidence, CI and canonical release assessments |
| TDD engineering | [tdd-engineering](tdd-engineering/SKILL.md) | Test-first `Red -> Green -> Refactor`, legacy characterization, test doubles and flaky-test fixes |
| Engineering roles | [engineering-roles](engineering-roles/SKILL.md) | Code/anti-slop diff review, secure Git workflow and CI/release checklists |
| Spec-driven development | [spec-driven-development](spec-driven-development/SKILL.md) | Requirements, acceptance criteria, design decisions, task dependencies and traceability to verified outcomes |
| Evidence and accuracy | [evidence-and-accuracy](evidence-and-accuracy/SKILL.md) | Grounded claims, source checks, honest uncertainty, truthful execution reports and corrections |

Use the relevant implementation entry point for a scoped task. Use software-quality for important integrated changes, quality audits, test strategy or production-readiness assessment; it reuses the domain owners rather than duplicating them. Preserve existing stack/conventions and load only relevant instructions.

Use [architecture-engineering](architecture-engineering/README.md) before coding a new system, for architecture reviews/refactoring, technology selection, C4/UML diagrams or ADRs; wait for architecture approval before implementation unless implementation was authorized, and delegate domain details to the sibling packages.

Use [tdd-engineering](tdd-engineering/README.md) for test-first `Red -> Green -> Refactor` feature development, legacy characterization tests, test-double discipline, automation architecture and flaky-test remediation; domain execution and canonical release gates remain with the domain packages and `software-quality`.

Use [engineering roles](engineering-roles/README.md) when a task calls for a senior specialist review or source-control/platform governance. Select relevant roles, inspect actual code/state and reuse the same domain/quality evidence; role titles do not supply credentials, independent approval or permission to publish/deploy.

Use [spec-driven development](spec-driven-development/README.md) to specify or review a feature, plan its implementation, implement an existing spec when authorized, or reconcile code/spec drift. Keep artifacts proportional to the task and reuse existing implementation/quality owners. A spec-only request stays spec-only; written plans and checked tasks do not establish release readiness.

Use [evidence and accuracy](evidence-and-accuracy/README.md) for shared claim-grounding discipline. Inspect actual sources, distinguish assumptions/inference from facts, and report only observed results. Technical packages reuse this standard directly or through software-quality; it does not guarantee correct AI output or create a separate release gate.

High-risk work requires both actual manual implementation review and applicable automated verification. Record runtime boundaries, denied effects, findings, actual commands/results, skipped checks and limitations. Critical/High unresolved findings block an unqualified pass by default. Missing evidence remains incomplete; actual authorized risk acceptance is scoped and conditional. A local result never authorizes deployment.

See [quality commands and helper limits](software-quality/README.md). Audit artifacts live under [audits/](audits/CURRENT.md); the active record is [SOFTWARE-QUALITY-VERIFICATION.json](audits/SOFTWARE-QUALITY-VERIFICATION.json) and the exact previous snapshot is preserved in `audits/archive/`. Historical reports describe their own snapshots; new edits invalidate affected old verification. Host installation and automatic discovery remain untested; see [host integration](HOST-INTEGRATION.md).

For navigation, use the [one-page quick route](QUICK-ROUTE.md): task type → entry point → proportionate checks. It is a reading aid, not an extra gate.

## Evidence maintenance

[audits/CURRENT.md](audits/CURRENT.md) identifies which audit is current and which are historical, including the later [Three.js/3D guidance upgrade](audits/THREEJS-3D-UPGRADE-AUDIT.md) that the older frontend audit does not cover. The [frontend upgrade audit](audits/FRONTEND-DESIGN-AUDIT.md) records design delivery, content resilience and browser lifecycle guidance. The [engineering roles audit](audits/ENGINEERING-ROLES-AUDIT.md), [SDD package audit](audits/SPEC-DRIVEN-DEVELOPMENT-AUDIT.md) and [accuracy package audit](audits/EVIDENCE-AND-ACCURACY-AUDIT.md) record their own package snapshots and limitations.

After **any** edit to a skill package, run the current-evidence check before calling the work done:

```text
node software-quality/scripts/validate-repository.mjs --check-report
```

Exit 1 with `Current audit source fingerprints are stale or incomplete` is a failure, not a warning: refresh `audits/SOFTWARE-QUALITY-VERIFICATION.json` in the same change, re-run the tests and record the actual commands/results. A passing structural check without `--check-report` does not establish current evidence.
