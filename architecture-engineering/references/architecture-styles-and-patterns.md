# Architecture Styles and Software Design Patterns

Reference for [architecture-engineering](../SKILL.md). Choose the simplest style and pattern set that satisfies real requirements and reasonable future growth.

## System architecture styles

Evaluate style choices by team capability, operational overhead, consistency needs and actual scale requirements—never adopt distributed patterns by trend:

- **Monolithic / Layered:** Single deployable unit; minimal operational overhead, atomic local transactions and simple debugging for early or cohesive systems.
- **Modular Monolithic:** Single deployment with strict internal module boundaries, explicit public interfaces and isolated module data ownership; strong default for growing systems before extraction is justified.
- **Microservices / Service-Oriented:** Independently deployed services justified only by distinct scaling, compliance, release cadence or team-autonomy needs; requires explicit service boundaries, contract versioning, distributed observability and failure isolation.
- **Event-Driven / Asynchronous:** Decoupled producers/consumers via queues, streams or outbox patterns for background processing, spikes and eventual consistency; requires idempotent consumers, dead-letter handling and ordering/replay policies.
- **Serverless:** Managed ephemeral compute for bursty or event-triggered workloads; evaluate cold starts, execution limits, state externalization and vendor lock-in.

## Cross-system mechanisms

- **Inter-service communication:** Synchronous request/response (REST, gRPC, GraphQL) with explicit timeouts, versus asynchronous messaging/events.
- **Resilience & high availability:** Bounded retries with backoff/jitter, circuit breakers, bulkheads, graceful degradation, stateless horizontal scaling and multi-zone redundancy where availability targets justify the cost.
- **Caching:** Define cache ownership, TTL/invalidation, stampede protection and tenant/auth key scoping before adding a cache layer.

## Software design architecture and patterns

Apply internal code architecture to keep domain logic independent of delivery frameworks and storage details when complexity warrants it:

- **Architectural structures:** Layered Architecture (presentation → application/service → domain → persistence), Clean Architecture and Hexagonal Architecture (Ports and Adapters) to isolate core domain rules behind explicit interfaces.
- **Domain-Driven Design (DDD):** Bounded contexts, aggregates, entities/value objects and ubiquitous language aligned to real business boundaries.
- **Core principles:** SOLID, DRY (without premature coupling), KISS, YAGNI, Separation of Concerns and Dependency Injection.
- **Tactical patterns (use when justified, not by quota):** Repository, Service Layer, Factory, Strategy, Observer and Adapter patterns, documenting dependency direction and layer responsibilities explicitly.

