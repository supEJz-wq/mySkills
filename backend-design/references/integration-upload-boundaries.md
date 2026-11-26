# External URL, Webhook and File Boundaries

Scenario reference for [backend-integrations](../skills/backend-integrations/SKILL.md) and [file-upload-security](../skills/file-upload-security/SKILL.md). Keep policies with their owning skills; use these examples to choose safe verification.

## URL fetching and SSRF

Trace request URL → parser/canonical policy → name resolution → connected address/proxy → redirects → response parsing → storage/output. Check each actual trust boundary, including alternative IP forms/families, resolver changes, automatic redirects and cloud/internal destination access.

Prefer explicit destination allowlists when requirements permit and suitable egress restrictions. A regex, blocklist or single DNS precheck is not proof against every destination/connect-time change. Do not copy a simplistic “safe URL” helper as a universal solution.

Use controlled DNS/transport fixtures to simulate allowed and forbidden destinations, redirects, timeouts and large responses. Ordinary verification does not need requests to cloud metadata, live internal targets or unrelated third-party systems. Record untested actual network enforcement.

## Webhook example

A synthetic provider sends signed event bytes and an event ID. The real provider contract determines signature format, timestamp tolerance and retry semantics; do not invent those values.

| Case | Expected check |
| --- | --- |
| Valid expected event | Authenticity and schema checked, authoritative resource/amount/tenant binding holds |
| Wrong/missing signature or changed body | Rejected without privileged effect |
| Expired/out-of-policy timestamp or wrong context | Rejected according to actual provider rules |
| Duplicate or reordered event | Durable deduplication/state ordering prevents invalid/double effects |
| Signature valid, business fields inconsistent | No client/provider-field shortcut bypassing authoritative local rules |
| Crash before/after business commit | Recovery avoids silently losing or duplicating the effect |

Use provider-supported original-byte verification and constant-time primitives where required; parse/re-serialize only if the protocol explicitly signs that representation. Provider authenticity is not authorization to modify any arbitrary object ID.

## File lifecycle example

Trace upload identity/metadata → bounded admission → temporary/quarantine store → scanner/processor → authorized persistent store → download/export → cleanup/retention.

Test harmless unsupported formats, mismatched media declarations, path/archive-entry escape, scanner timeout, processing budgets and cross-user/tenant downloads. Use small synthetic fixtures; no malware, decompression bomb or production data is required. Storage names and access rules are server-controlled. Content checks and malware scans reduce risk but cannot certify arbitrary files safe.

For signed object-store URLs, review issuance permission and method/resource/expiry/bearer-capability behavior, cache sharing and lifecycle. Test authorized and unauthorized issuance/retrieval within the actual sandbox; do not assume unguessability supplies revocation or tenant control.
