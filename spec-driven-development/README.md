# Spec-Driven Development Package

Start with [SKILL.md](SKILL.md). This package connects requirements, design, tasks and verification across the existing engineering packages. It supports new projects and changes to existing systems without selecting a framework or requiring a particular specification tool.

## Package tree

```text
spec-driven-development/
├── README.md
├── SKILL.md
├── assets/
│   ├── design-plan.md
│   ├── feature-spec.md
│   ├── implementation-tasks.md
│   ├── project-discovery-notes.md
│   └── verification-record.md
└── references/
    ├── design-and-risk.md
    ├── project-discovery-interview.md
    ├── requirements-and-acceptance.md
    ├── tasks-and-execution.md
    ├── verification-and-change.md
    └── worked-example.md
```

## Suggested use

- "Use spec-driven-development to turn this feature request into a specification and task plan. Do not implement it yet."
- "Review this spec for ambiguous acceptance criteria, security gaps and missing failure behavior."
- "Implement this feature from its existing spec, using the current stack. Keep requirement/task/evidence links current."
- "Compare this spec with the current implementation and identify drift before making changes."
- "Help clarify this project a few questions at a time. Give relevant choices and explain recommendations using my goals and constraints."

For a small change, one short feature note can include intent, acceptance, approach and observed checks. For a consequential change, use the four [spec](assets/feature-spec.md), [design](assets/design-plan.md), [task](assets/implementation-tasks.md) and [verification](assets/verification-record.md) templates in the project's existing documentation location. These are blank reusable artifacts, not passed reviews or executable commands. The [worked example](references/worked-example.md) shows a security-sensitive change with incomplete evidence.

The [project discovery interview](references/project-discovery-interview.md) selects only unresolved relevant topics, asks a few questions per round, and offers credible choices with reasons tied to the actual project. Recommendations remain proposals; user corrections and exclusions govern the next questions. Optional [discovery notes](assets/project-discovery-notes.md) keep answers, assumptions and decisions distinct. No fixed questionnaire, extra features or approval ritual is required.

## Cooperation

[Architecture engineering](../architecture-engineering/SKILL.md) owns system-wide architecture blueprints, style/technology tradeoffs, diagrams and ADRs. The [frontend](../frontend-design/SKILL.md), [backend](../backend-design/SKILL.md) and [database](../database-design/SKILL.md) packages own implementation. [Software quality](../software-quality/SKILL.md) owns integrated evidence and release recommendations. [Engineering roles](../engineering-roles/SKILL.md) supplies relevant specialist responsibilities. SDD owns intent, feature-level decisions, task dependencies and traceability; it does not add a parallel release gate or mandatory approval ceremony.

There is no new executable helper: traceability requires inspecting actual intent and implementation, and a document parser would not prove either. Existing repository validation checks this package's inventory, metadata, links, tree and integration. Existing evidence evaluators retain their own schemas; Markdown tables do not become evaluator input automatically.

## Local verification and limits

Run `node software-quality/scripts/validate-repository.mjs` from the parent workspace to check package structure. Run its existing regression suite when changing the validator. `--check-report` additionally checks the current source fingerprints in the shared audit record. These checks do not verify a real feature or establish that specifications produce better software in every project.

This folder is the source package. Installation and automatic discovery by a host are separate actions. Keep cooperating packages as siblings or update their links deliberately.
