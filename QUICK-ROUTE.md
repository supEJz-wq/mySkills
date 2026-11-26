# Quick Route

A one-page reading aid for choosing an entry point and proportionate checks. It adds no rule, gate or approval authority. The linked root `SKILL.md` files remain authoritative. Audit material belongs in [audits/CURRENT.md](audits/CURRENT.md) and is not loaded during routine work.

| Request | Start here | Then, only if relevant | Checks before reporting |
| --- | --- | --- | --- |
| New system architecture, review, ADR or tech evaluation | [architecture-engineering](architecture-engineering/SKILL.md) | Architecture styles/patterns, decision framework, diagrams/docs and domain siblings | Pre-implementation gates explicit, assumptions/risks visible, wait for approval before coding |
| New site, redesign or visual identity | [frontend-design](frontend-design/SKILL.md) | `design-art-direction`, `design-systems`, `threejs-3d` (when 3D fits), then site-type and implementation owners | Rendered real-content slice, states/layouts, accessibility and available project checks via `frontend-validation` |
| Small frontend fix or copy edit | [frontend-design](frontend-design/SKILL.md) | `frontend-engineering`, `interaction-ux`, `frontend-validation` only as needed | Reproduce, smallest correction, meaningful regression test when warranted, report observed result |
| API, auth, jobs or integration change | [backend-design](backend-design/SKILL.md) | Relevant domain specialist; `manual-security-review` when high risk and `software-quality` for release gate | Allowed and denied effects, actual tests, high-risk manual review plus automation |
| Schema, query, migration, privilege or recovery change | [database-design](database-design/SKILL.md) | `database-security` always for persistence; root manual database review for high risk | Real-engine evidence where available, denied access/invalid data/concurrency as relevant, database gate carried into the shared record |
| Important integrated change or readiness review | [software-quality](software-quality/SKILL.md) | Cross-layer verification and the applicable domain gates | One shared evidence record, four-status assessment, gaps explicit |
| Test-first implementation, legacy characterization or flaky-test repair | [tdd-engineering](tdd-engineering/SKILL.md) | TDD modes, test doubles/automation, domain test specialists and `software-quality` | Failing RED observed for missing behavior, minimal GREEN pass, clean REFACTOR and green regressions |
| Diff/PR review or Git workflow | [engineering-roles](engineering-roles/SKILL.md) | `senior-code-reviewer` for implementation/anti-slop diff review; `secure-git-workflow` for branch/commit/PR/recovery | Actual inspection and observed evidence; role titles do not create independence |
| Clarify an idea, specify a feature or reconcile spec/code | [spec-driven-development](spec-driven-development/SKILL.md) | Discovery interview, requirements/acceptance, design/risk, tasks, verification | Acceptance traced to current evidence; a spec-only request stays spec-only |
| Check a factual claim or completion report | [evidence-and-accuracy](evidence-and-accuracy/SKILL.md) | Source/claim checks, verification and corrections | Claims scoped to inspected sources; unknowns and contradictions visible |

## Rules that apply to every route

- Inspect the actual repository and preserve its stack, conventions and unrelated work.
- Load only the specialists and reference sections the task needs, but when a trigger matches, open and read the linked file rather than relying on its one-line summary alone. A link is a conditional handoff, not an instruction to load the whole library.
- High-risk work needs **both** actual manual implementation review and applicable automated verification; a serious unresolved finding blocks an unqualified pass.
- Missing tools, runtimes, independence or authorization remain explicit gaps. They are never reported as passed, not applicable or deployment permission.
- A proposal, configuration file, mock, screenshot or green build proves only what it exercised.

## Stop boundaries

Do not implement from a discovery or spec-only request unless implementation was authorized. Do not probe production or third parties, send messages, charge accounts, change privileges, run destructive/high-volume tests or publish/deploy from these instructions. The AI cannot invent a reviewer, self-grant risk acceptance or turn a local record into approval. See [HOST-INTEGRATION.md](HOST-INTEGRATION.md) for loading and discovery limits.
