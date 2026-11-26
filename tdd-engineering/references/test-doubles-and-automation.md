# Test Doubles, Automation Architecture and Stack Adaptation

Reference for [tdd-engineering](../SKILL.md). Coordinate cross-layer CI gates and trust boundaries with [release-and-ci.md](../../software-quality/references/release-and-ci.md).

## Test doubles taxonomy and rules

Choose the simplest double that keeps tests honest:

| Double | Purpose |
| --- | --- |
| **Dummy** | Satisfies a required parameter/interface signature without being exercised |
| **Stub** | Supplies predetermined return values or error states |
| **Spy** | Records real or stubbed calls for selective verification |
| **Mock** | Asserts expected collaborator interactions when interaction itself is the contract |
| **Fake** | Working simplified implementation (e.g., in-memory store) for fast isolated tests |

**Rules:**
1. Mock external network/provider boundaries when appropriate, not internal business logic.
2. Never mock the behavior you intend to verify.
3. Do not treat mock passes as proof of real database, API or browser integration.
4. Use contract tests when mocked provider/consumer interfaces can drift.
5. Keep test doubles explicit, local and simple; avoid brittle multi-layer mock chains.

## Test automation architecture

- Organize test directories, naming conventions, fixtures, factories and test-data builders cleanly and separate test helpers from production code.
- Avoid giant monolithic helper files, shared mutable state, hidden setup dependencies, uncontrolled global fixtures, arbitrary sleeps, brittle CSS/DOM selectors and order-dependent tests.
- Design for deterministic parallel execution and readable failure output.

## Recommended CI test execution order

Stage pipeline checks from fastest feedback to heaviest integration (enforcing security/trust rules from [release-and-ci.md](../../software-quality/references/release-and-ci.md)):

1. Formatting, static analysis and linting
2. Unit tests
3. Integration tests
4. Contract tests
5. Build verification
6. End-to-end tests
7. Security checks and coverage reporting

## Stack-neutral technology adaptation

Reuse the project's existing test ecosystem and inspect installed versions/configs before writing code; never install a second runner unnecessarily:

- **JavaScript / TypeScript / React / Node.js:** Vitest, Jest, Node.js test runner (`node --test`), Testing Library (`@testing-library/*`, `user-event`), Playwright, Supertest.
- **Python:** `pytest`, `unittest`, `Hypothesis`, Playwright, `coverage.py`.
- **Java:** JUnit 5, Mockito, AssertJ, Testcontainers.
- **PHP:** PHPUnit, Pest, Laravel testing tools.
- **Databases:** Disposable PostgreSQL/supported engine instances, Testcontainers, isolated per-test schemas or transaction rollbacks and populated migration checks.

