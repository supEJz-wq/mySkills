# Test-Driven Development Engineering

A test-first software engineering package built around **Red → Green → Refactor**, outside-in/inside-out TDD, safe legacy characterization, test-double discipline, automation architecture, flaky-test remediation and advanced quality testing. Start with [SKILL.md](SKILL.md).

## Package tree

```text
tdd-engineering/
├── README.md
├── SKILL.md
├── assets/
│   └── tdd-development-report.md
└── references/
    ├── tdd-modes-and-legacy.md
    ├── test-doubles-and-automation.md
    └── test-quality-and-advanced.md
```

## Suggested use

- "Use tdd-engineering (Strict TDD) to implement this feature: show the failing RED test, minimal GREEN code and REFACTOR pass."
- "Use outside-in TDD starting from acceptance behavior down to unit rules for this workflow."
- "Add characterization tests before refactoring this legacy module without changing behavior."
- "Audit our test suite for weak assertions, excessive mocking and flaky tests."

## Cooperation and boundaries

This package owns the test-first workflow, test-double rules, test automation structure, legacy characterization and test quality criteria. Sibling packages own domain execution and canonical release gates:

- [software-quality](../software-quality/SKILL.md) for cross-layer test strategy, CI gate rules and canonical release assessments
- [spec-driven-development](../spec-driven-development/SKILL.md) for requirements, acceptance IDs and task tracking
- [architecture-engineering](../architecture-engineering/SKILL.md) for system boundaries and testability design
- [frontend-design](../frontend-design/SKILL.md) for component, interaction, accessibility and browser validation
- [backend-design](../backend-design/SKILL.md) for backend unit/integration/API and negative security tests
- [database-design](../database-design/SKILL.md) for real-engine constraints, queries, migrations and concurrency tests
- [engineering-roles](../engineering-roles/SKILL.md) for code review and secure Git operations
- [evidence-and-accuracy](../evidence-and-accuracy/SKILL.md) for truthful claims and verified execution counts

Run `node software-quality/scripts/validate-repository.mjs --check-report` from the repository root after editing package files.

