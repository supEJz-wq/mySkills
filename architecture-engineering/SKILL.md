---
name: architecture-engineering
description: Lead software, system, web, database, API, security and infrastructure architecture planning, review, refactoring, style selection (monolith, modular monolith, microservices, event-driven, clean/hexagonal), technology evaluation, C4/UML/ERD diagramming, ADRs and pre-implementation readiness gates. Use before coding new systems, for architecture reviews or tradeoff evaluations; delegates domain implementation, testing and release verification to sibling packages.
---

# Architecture Engineering

## Purpose

Transform business and technical requirements into clear, scalable, secure, maintainable, testable and development-ready architecture blueprints before implementation begins. Own system-wide style selection, component boundaries, cross-discipline consistency, C4/UML diagrams, Architecture Decision Records (ADRs) and pre-implementation architecture gates, while delegating domain implementation and runtime verification to specialized sibling packages.

## When to activate

Use for new project architecture planning, existing-system architecture reviews or refactoring, system design interviews, architecture documentation/diagrams, technology evaluations, ADR creation or pre-implementation architecture-to-implementation planning. Simplify deliverables proportionally for small projects while preserving core decisions, assumptions and risk boundaries.

## Scope and boundaries

Apply [evidence-and-accuracy](../evidence-and-accuracy/SKILL.md) to ground requirements, existing-code observations and technology choices; never invent business requirements, performance benchmarks or cost estimates.

**Core stop boundary:** Understand and design the system before writing application code. Wait for explicit user approval of the architecture blueprint before beginning implementation unless the user explicitly authorizes implementation. Never silently overwrite approved ADRs or conflicting domain-package standards—surface conflicts and request clarification.

Delegate detailed domain design, implementation and verification without duplicating their procedures:

| Discipline | Delegated owner |
| --- | --- |
| Requirement discovery interviews, feature specs, acceptance criteria and task slicing | [spec-driven-development](../spec-driven-development/SKILL.md) |
| Frontend/web UI hierarchy, component boundaries, routing, rendering, accessibility, SEO and performance | [frontend-design](../frontend-design/SKILL.md) |
| Backend APIs, auth/RBAC/ABAC, validation, threat modeling, manual security review, jobs, rate limits and ops/CI/secrets | [backend-design](../backend-design/SKILL.md) |
| Database schema, normalization, constraints/transactions, queries/indexing, migrations, backup/recovery and retention | [database-design](../database-design/SKILL.md) |
| Cross-layer QA strategy, automated/runtime verification and post-implementation release assessment | [software-quality](../software-quality/SKILL.md) |
| Test-first `Red → Green → Refactor` implementation, legacy characterization and testability workflows | [tdd-engineering](../tdd-engineering/SKILL.md) |
| Diff/anti-slop code review, secure Git mechanics and CI/release checklists | [engineering-roles](../engineering-roles/SKILL.md) |

## Workflow

Open and read the linked `references/*.md` and `assets/*.md` files whenever the corresponding phase or condition applies; do not guess their checklists or templates from the summary alone.

Select the matching operating mode from [modes and readiness gates](references/modes-and-readiness-gates.md) and execute relevant phases across the ten-phase blueprint lifecycle (simplifying for small scope):

1. **Requirement Discovery.** Establish project objectives, business/functional/non-functional requirements, user roles/journeys, integrations, constraints, assumptions and risks; use [spec-driven-development](../spec-driven-development/SKILL.md) when discovery interviews or formal specs are needed.
2. **Architecture Strategy.** Evaluate candidate styles (monolith, modular monolith, microservices, event-driven, serverless, layered/clean/hexagonal) using [architecture styles and patterns](references/architecture-styles-and-patterns.md) and the [decision framework and technology selection](references/decision-framework-and-tech-selection.md). Choose the simplest architecture meeting real requirements.
3. **System Architecture Design.** Define applications, services, modules, external systems, communication protocols, dependency rules, data ownership, integration points and trust boundaries.
4. **Web and Application Architecture.** Define client-server separation, rendering strategy, routing, state ownership and backend layering, delegating detailed UI and service patterns to [frontend-design](../frontend-design/SKILL.md) and [backend-design](../backend-design/SKILL.md).
5. **Database Architecture.** Define entities, relationships, keys/constraints, normalization tradeoffs, transactions, indexing, migration/backup/lifecycle strategy via [database-design](../database-design/SKILL.md).
6. **API Architecture.** Define REST/GraphQL/RPC inventory, versioning, request/response/error contracts, pagination, idempotency, rate limits and OpenAPI documentation via [backend-design](../backend-design/SKILL.md).
7. **Security Architecture.** Model assets, actors, attack surfaces, trust boundaries (STRIDE where useful), auth/RBAC/ABAC, secrets, encryption, audit logging and privacy via [backend-design](../backend-design/SKILL.md) and [database-design](../database-design/SKILL.md).
8. **Infrastructure and Deployment.** Plan environments, containers/hosting, CI/CD, IaC, reverse proxies/CDN/load balancing, observability and disaster recovery with [backend-design](../backend-design/SKILL.md) and [engineering-roles](../engineering-roles/SKILL.md); do not assume expensive cloud topology by default.
9. **QA and Testability Review.** Verify unit, integration, API, E2E, database, security and performance testability, isolation and test-data boundaries with [software-quality](../software-quality/SKILL.md) and [tdd-engineering](../tdd-engineering/SKILL.md), flagging design choices that hinder testing.
10. **Final Blueprint, Diagrams and Gates.** Produce consistent Mermaid C4/UML/ERD/DFD diagrams and optional `project-docs/architecture/` layout per [diagrams and documentation](references/diagrams-and-documentation.md) using the [architecture blueprint](assets/architecture-blueprint.md) and [ADR template](assets/adr-template.md). Assess the eight pre-implementation architecture gates in [modes and readiness gates](references/modes-and-readiness-gates.md) before seeking implementation approval.

## Implementation rules

- Never start implementation before architecture requirements are sufficiently understood and approved (unless implementation was explicitly authorized).
- Never introduce unnecessary complexity or recommend microservices merely because they are popular; justify every selected architecture style and technology against real constraints.
- Never create database tables without understanding relationships and business rules, or create APIs without explicit contracts.
- Never base authorization solely on frontend visibility, expose secrets/credentials/private configuration, or assume authentication alone secures a system.
- Never ignore error handling, logging/monitoring or testability in the design.
- Never create undocumented architectural dependencies, generate diagrams that contradict documented architecture, or silently overwrite previously approved ADRs (supersede explicitly).
- Never claim a blueprint or architecture gate proves production readiness without post-implementation verification through [software-quality](../software-quality/SKILL.md); explicitly state assumptions, unresolved decisions and risks, and prefer proven engineering practices over hype.

## Common failure modes

- Rushing into code before clarifying requirements, trust boundaries, data ownership or API contracts.
- Over-engineering small applications with premature microservices, speculative abstractions or expensive cloud infrastructure.
- Duplicating full frontend/backend/database/QA manuals inside architecture docs instead of linking and coordinating the owning packages.
- Fabricating performance benchmarks, cost numbers or business rules to fill blueprint sections, or marking unverified architecture gates as passed.

## Completion criteria

The active operating mode's deliverables are complete, consistent across prose, ADRs and diagrams, proportional to project size, and traced to actual requirements with explicit assumptions, unresolved questions and gate status. Do not claim post-implementation release readiness from a pre-implementation architecture blueprint.

