# TDD Operating Modes, Legacy Code and Flaky Tests

Reference for [tdd-engineering](../SKILL.md).

## Operating modes

Select the workflow matching the task (defaulting to Strict TDD for new features):

- **MODE A — Strict TDD:** Follow `Red → Green → Refactor` for every new unit of behavior.
- **MODE B — Outside-In TDD:** Start with a failing acceptance/integration test at the public boundary and drive inward through collaborators via inner `Red → Green → Refactor` loops.
- **MODE C — Inside-Out TDD:** Start with pure domain logic and invariants, then build outward through dependent services, APIs and UI layers.
- **MODE D — Legacy TDD:** Stabilize untested code with characterization tests before making structural or behavioral changes, then apply test-first to new behavior.
- **MODE E — TDD Architecture:** Design test boundaries, seams and dependency inversion for testability alongside [architecture-engineering](../../architecture-engineering/SKILL.md).
- **MODE F — Test Automation:** Structure maintainable test suites, factories/builders, parallel execution and CI stages.
- **MODE G — Test Quality Audit:** Inspect existing suites for weak assertions, order dependence, excessive mocking and false confidence.
- **MODE H — Advanced Quality Engineering:** Apply mutation, property-based, fuzz, concurrency, performance and resilience testing when risk warrants it.

## Legacy code and existing projects

When modifying existing or untested codebases:

1. Inspect the current architecture and dependency boundaries.
2. Identify existing test suites, runners and coverage gaps.
3. Run the baseline suite and record existing failures separately from regressions.
4. Identify high-risk paths (auth, money, data integrity, shared infrastructure).
5. Add **characterization tests** capturing actual current behavior before refactoring risky code.
6. Refactor in small, verified increments.
7. Introduce test-first development for all new behavior.
8. Preserve backward compatibility where required; never rewrite an entire project merely to match a preferred test layout.

## Flaky test management

Treat every flaky test as an engineering defect, never as noise to retry past:

- **Investigate root causes:** Race conditions, shared mutable state, unstable test data, wall-clock/timezone dependencies, live network instability, environment drift, order dependence and incomplete teardown.
- **Fix deterministically:** Use explicit barrier/event synchronization, isolated per-test data, controlled clocks, local deterministic fixtures and bounded cleanup.
- **Prohibited shortcuts:** Never paper over flakiness with arbitrary `sleep` delays or routine auto-retries; reserve bounded retries strictly for genuinely transient infrastructure faults and never call a routinely retried test healthy.

