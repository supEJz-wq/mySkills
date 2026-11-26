# Diagrams, Documentation Layout and Blueprint Format

Reference for [architecture-engineering](../SKILL.md). Use [architecture-blueprint.md](../assets/architecture-blueprint.md) for the consolidated blueprint template.

## Architecture diagrams

Use Mermaid when it provides a clear, maintainable, version-controlled diagram. Never generate diagrams that contradict documented components, protocols or data ownership:

- **C4 diagrams:** Context (system, users, external systems), Container (apps, APIs, databases, queues) and Component (internal modules/services).
- **UML diagrams:** Use Case, Class (domain models/boundaries), Sequence (end-to-end request/auth/async flows), Activity (workflows) and Deployment (nodes/environments).
- **Data and network diagrams:** Entity Relationship Diagrams (ERD), Data Flow Diagrams (DFD), System Flowcharts, Infrastructure and Network Architecture diagrams.

## Project documentation layout

When creating durable repository architecture documentation, organize under `project-docs/architecture/` (or adapt to the project's existing documentation convention):

```text
project-docs/
└── architecture/
    ├── README.md
    ├── architecture-overview.md
    ├── system-architecture.md
    ├── frontend-architecture.md
    ├── backend-architecture.md
    ├── database-architecture.md
    ├── api-architecture.md
    ├── security-architecture.md
    ├── infrastructure-architecture.md
    ├── scalability-strategy.md
    ├── performance-strategy.md
    ├── qa-architecture-review.md
    ├── diagrams/
    │   ├── context.mmd
    │   ├── container.mmd
    │   ├── component.mmd
    │   ├── erd.mmd
    │   ├── sequence.mmd
    │   └── deployment.mmd
    └── decisions/
        ├── ADR-001.md
        ├── ADR-002.md
        └── ADR-003.md
```

## Required blueprint output sections

For comprehensive architecture projects, organize deliverables across these 20 sections (simplifying and merging sections for small projects while keeping essential decisions, risks and contracts explicit):

1. Project Understanding
2. Requirements Analysis
3. Architecture Recommendation
4. Architecture Style and Justification
5. Technology Stack
6. System Architecture
7. Frontend Architecture
8. Backend Architecture
9. Database Architecture
10. API Architecture
11. Security Architecture
12. Infrastructure Architecture
13. Architecture Diagrams
14. Project Folder Structure
15. Architecture Decision Records
16. QA and Testability Review
17. Risks and Mitigation
18. Architecture Validation
19. Development Roadmap
20. Final Architecture Blueprint

