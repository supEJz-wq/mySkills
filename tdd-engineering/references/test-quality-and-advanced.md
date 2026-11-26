# Test Quality Standards and Advanced Testing

Reference for [tdd-engineering](../SKILL.md).

## Unit test design techniques

- Structure tests cleanly using **Arrange, Act, Assert** or **Given, When, Then**.
- Apply **boundary-value analysis**, **equivalence partitioning**, **negative testing** and **exception/failure testing** with deterministic inputs rather than testing only happy paths.

## Test quality evaluation dimensions

Evaluate test suites across these nine dimensions rather than relying on line-coverage percentage alone:

| Dimension | Expected quality |
| --- | --- |
| Correctness | Verifies actual acceptance requirements |
| Readability | Clear intent, setup and failure context |
| Isolation | Runs independently without shared-state bleed |
| Determinism | Produces repeatable outcomes across runs and orderings |
| Maintainability | Resists breakage from safe internal refactors |
| Diagnostic value | Pinpoints root cause immediately on failure |
| Coverage | Exercises relevant paths, boundaries and failure modes |
| Mutation resistance | Fails when meaningful implementation logic is mutated |
| Execution speed | Fast enough at each pyramid layer to run continuously |

Code coverage is a diagnostic signal, not proof of correctness—never enforce an arbitrary 100% coverage quota. Prioritize critical business logic, security-sensitive controls, financial math, data integrity, permission enforcement and high-risk user workflows.

## Advanced testing disciplines

Apply specialized techniques when system risk and complexity justify them:

- **Mutation testing:** Seed controlled code mutations to verify test assertions actually catch subtle logic defects.
- **Property-based and fuzz testing:** Generate randomized/boundary inputs against invariants (idempotency, round-trip serialization, conservation laws, parser safety).
- **Concurrency testing:** Exercise overlapping operations with deterministic barriers on real supported engines/locks.
- **Performance, load, stress, resilience and chaos testing:** Verify latency, resource bounds, backpressure and fault recovery only within explicitly authorized test environments and stop bounds per [software-quality](../../software-quality/SKILL.md) and [backend-design](../../backend-design/SKILL.md).
- **Visual regression testing:** Compare controlled UI baselines with fixed fixtures/fonts/viewports without masking the feature under test.

