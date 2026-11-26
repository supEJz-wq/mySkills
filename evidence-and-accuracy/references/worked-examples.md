# Worked Examples of Bounded Claims

These fictional examples illustrate [the accuracy skill](../SKILL.md). No real project commands, runtime checks or trials were executed for these scenarios. The corrected statements are examples of reporting discipline, not application findings.

## Configuration versus delivery

Situation: a repository file defines a browser security header, but the deployed environment has not been inspected.

Unsupported: "The deployed site sends this header."

Supported: "The inspected configuration defines the header. Delivery by the actual deployment remains unverified." Follow the real routing/proxy/framework boundary and inspect an authorized response if that claim is required. Do not invent a deployment URL to fill the gap.

## No test discovery

Situation: a test command completes with no discovered test cases.

Unsupported: "All tests passed."

Supported: "The command completed but discovered no tests, so it provides no executed test coverage." Inspect the relevant runner/discovery configuration; do not fabricate a positive test count or silently remove the check.

## Tenant-sensitive behavior behind a mock

Situation: unit tests use a mocked data client and a UI hides another organization's document, but actual server authorization/storage effects are not inspected or exercised.

Unsupported: "Cross-organization access is prevented."

Supported: "The scoped unit/UI behavior is covered at its mocked boundary. Actual server authorization and denied data effects remain unverified." Use the existing technical and quality owners for real allowed/denied checks; a recommendation to verify is not an executed result.

## Unknown version or current cost

Situation: a project has not supplied its installed library version, hosting provider or intended usage. An agent remembers a popular API and a historical free tier.

Unsupported: "Use this exact API; the service will be free."

Supported: "The installed version and actual provider/workload are not established. Inspect the manifest/lockfile and current official terms/capabilities before relying on this API or cost assumption." Keep exploring known project needs; don't turn uncertainty into an unrelated framework/provider replacement.

## Negative search and a correction

Situation: a search in UI components finds no permission check. A later source inspection finds authorization in the shared server handler.

Unsupported: "The application has no authorization."

Correction: "The earlier conclusion exceeded the searched UI scope. The inspected server handler performs this check; other relevant entry paths and runtime denial effects still need assessment." Update affected findings/recommendations rather than retaining the earlier claim or jumping to "authorization is fully secure."

## Choice versus user intent

Situation: a project questionnaire preselects a recommended contact approach, but the user has not submitted an answer.

Unsupported: "The user chose the recommended approach."

Supported: "That approach is a recommendation; the user's decision remains pending." Continue independent safe work, preserve their eventual correction, and do not treat silence as a required answer. If the user explicitly delegates the choice, record the actual delegation and project-based rationale.
