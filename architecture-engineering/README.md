# Architecture Engineering

A system and software architecture package covering requirement-to-blueprint planning, architecture reviews, refactoring, technology evaluations, C4/UML/ERD Mermaid diagramming, Architecture Decision Records (ADRs) and pre-implementation architecture gates. Start with [SKILL.md](SKILL.md).

## Package tree

```text
architecture-engineering/
├── README.md
├── SKILL.md
├── assets/
│   ├── adr-template.md
│   └── architecture-blueprint.md
└── references/
    ├── architecture-styles-and-patterns.md
    ├── decision-framework-and-tech-selection.md
    ├── diagrams-and-documentation.md
    └── modes-and-readiness-gates.md
```

## Suggested use

- "Use architecture-engineering to design a development-ready blueprint for this system before we write any code."
- "Review our existing architecture for scaling bottlenecks, coupling, security boundary gaps and testability issues."
- "Compare modular monolith vs microservices and evaluate PostgreSQL vs MongoDB for our workload using an ADR."
- "Generate C4 Context, Container and Sequence Mermaid diagrams matching our documented services."

## Cooperation and boundaries

This package owns system-wide blueprints, style/technology tradeoffs, diagrams, ADRs and pre-implementation gates (`GATE 1`–`GATE 8`). Detailed implementation, domain security and post-implementation verification stay with sibling packages:

- [spec-driven-development](../spec-driven-development/SKILL.md) for discovery interviews, specs, acceptance criteria and task slicing
- [frontend-design](../frontend-design/SKILL.md) for UI/web implementation, accessibility, SEO and browser validation
- [backend-design](../backend-design/SKILL.md) for APIs, auth, threat modeling, security review, jobs, rate limits and ops/secrets
- [database-design](../database-design/SKILL.md) for schema modeling, constraints/transactions, queries/indexing, migrations and backup/retention
- [software-quality](../software-quality/SKILL.md) for risk-based test strategy and post-implementation release assessment
- [engineering-roles](../engineering-roles/SKILL.md) for diff/anti-slop code review and secure Git/CI checklists
- [evidence-and-accuracy](../evidence-and-accuracy/SKILL.md) for grounded claims without fabricated benchmarks or requirements

Run `node software-quality/scripts/validate-repository.mjs --check-report` from the repository root after editing package files.

