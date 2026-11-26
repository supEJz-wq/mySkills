# Architecture Blueprint Template

Adapt depth to project size; collapse or omit sections that do not apply while retaining explicit requirements, contracts, trust boundaries, assumptions and gates. Link to sibling domain specs/schemas rather than duplicating full details.

## 1. Project Understanding

Summarize goals, target users, roles, core capabilities and operating mode.

## 2. Requirements Analysis

List functional requirements, measurable non-functional requirements (only supplied targets), external integrations, constraints, assumptions and unknowns.

## 3. Architecture Recommendation

Concise executive summary of the recommended technical direction.

## 4. Architecture Style and Justification

Chosen style (e.g., modular monolith, event-driven) compared against viable alternatives.

## 5. Technology Stack

Frontend, backend, database, messaging and infrastructure selections with explicit justification.

## 6. System Architecture

Components/services, dependency rules, communication protocols, data ownership and trust boundaries.

## 7. Frontend Architecture

Application layers, rendering/routing strategy, state ownership, accessibility and performance considerations (coordinate with `frontend-design`).

## 8. Backend Architecture

Service layers, middleware, validation, error/logging policy and async processing (coordinate with `backend-design`).

## 9. Database Architecture

Entities, relationships, keys/constraints, indexing, transactions, migrations, retention and backup strategy (coordinate with `database-design`).

## 10. API Architecture

Endpoint inventory, versioning, request/response/error schemas, pagination, rate limits and idempotency.

## 11. Security Architecture

Assets, threat model summary, authentication, RBAC/ABAC authorization matrix, secrets and data protection.

## 12. Infrastructure Architecture

Environments, hosting/containers, CI/CD, networking/proxies/CDN, monitoring and disaster recovery.

## 13. Architecture Diagrams

C4 Context/Container/Component, Sequence, ERD, Data Flow and Deployment diagrams (Mermaid or linked `.mmd` files) consistent with sections 6–12.

## 14. Project Folder Structure

Proposed repository and module layout aligned to project conventions.

## 15. Architecture Decision Records

Index and links to `ADR-001+` records using `adr-template.md`.

## 16. QA and Testability Review

Unit, integration, contract, E2E, database, security and performance testability boundaries and fixture isolation (coordinate with `software-quality`).

## 17. Risks and Mitigation

Technical, security, operational and cost risks with likelihood/impact and concrete mitigations.

## 18. Architecture Validation

Gate 1–8 checklist status (`Passed | Failed | Unverified`) and unresolved blockers.

## 19. Development Roadmap

Phased implementation milestones and dependency order (handoff to `spec-driven-development` for detailed task slicing).

## 20. Final Architecture Blueprint

Summary of approved decisions, open approvals required before coding, and next authorized action.

