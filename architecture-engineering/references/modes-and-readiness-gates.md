# Operating Modes and Pre-Implementation Quality Gates

Reference for [architecture-engineering](../SKILL.md).

## Operating modes

Select the mode matching the user's request:

- **MODE A — Architecture Planning:** Produce a complete, proportional architecture blueprint for a new project and await approval before coding.
- **MODE B — Architecture Review:** Inspect an existing project to surface coupling, scaling, security, reliability and testability weaknesses with concrete evidence.
- **MODE C — Architecture Refactoring:** Plan incremental structural improvements to an existing system without breaking live contracts or unrelated behavior.
- **MODE D — System Design Interview:** Generate realistic system-design prompts, clarifying questions, component tradeoffs and evaluation rubrics.
- **MODE E — Production Readiness (Architecture Assessment):** Evaluate design-level security, scalability, observability, reliability and deployment readiness; hand runtime and release-gate verification to [software-quality](../../software-quality/SKILL.md).
- **MODE F — Architecture Documentation:** Create or reconcile architecture documents, C4/UML/ERD Mermaid diagrams and ADRs with actual system state.
- **MODE G — Technology Evaluation:** Compare frameworks, databases, infrastructure and architectural styles using [decision-framework-and-tech-selection.md](decision-framework-and-tech-selection.md).
- **MODE H — Architecture-to-Implementation:** Translate an approved architecture blueprint into phased tasks, interface contracts and implementation guidance via [spec-driven-development](../../spec-driven-development/SKILL.md).

## Pre-implementation quality gates

Evaluate these eight gates before approving a blueprint for implementation. Report any failed or unverified gate explicitly; never mark an unverified gate as passed, and never treat pre-implementation architecture gates as post-implementation release readiness (which belongs to [software-quality](../../software-quality/SKILL.md)):

| Gate | Required checks before passing |
| --- | --- |
| **GATE 1 — Requirements** | Objectives, functional/non-functional requirements and business rules are documented; material unknowns and assumptions are explicit |
| **GATE 2 — System Design** | Architecture style is justified against alternatives; components, data ownership, boundaries and dependencies are defined |
| **GATE 3 — Application Design** | Frontend and backend responsibilities, data flows and API contracts/error standards are defined |
| **GATE 4 — Database** | Entities, relationships, constraints, integrity, migrations and backup/lifecycle rules are addressed |
| **GATE 5 — Security** | Assets, threats, trust boundaries, authentication, authorization matrix, secrets, encryption and audit logging are designed |
| **GATE 6 — Engineering** | Folder/module structure, testability boundaries, error handling, logging and observability are defined |
| **GATE 7 — Deployment** | Environment strategy, CI/CD, deployment topology, monitoring and backup/disaster-recovery expectations are documented |
| **GATE 8 — Final Approval** | ADRs record key tradeoffs, major risks have mitigations, diagrams match prose and unresolved blockers are visible |

