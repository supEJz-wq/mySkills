# Evidence and Accuracy Package

Start with [SKILL.md](SKILL.md). This shared standard helps ground project analysis, recommendations, factual answers and completion reports. It reduces unsupported claims; it does not guarantee correct AI output or certify a system.

## Package tree

```text
evidence-and-accuracy/
├── README.md
├── SKILL.md
├── assets/
│   └── claim-evidence-record.md
└── references/
    ├── source-and-claim-checks.md
    ├── verification-and-corrections.md
    └── worked-examples.md
```

## Suggested use

- "Use evidence-and-accuracy to check this project analysis against the actual files. Separate facts, assumptions and gaps."
- "Review this completion report: which changes and test results have actual supporting evidence?"
- "Help choose an approach using my requirements and existing stack. Verify material changeable facts and explain remaining uncertainty."
- "Recheck this conclusion after the requirement or implementation changed."

Read only the relevant references. Use the optional [claim record](assets/claim-evidence-record.md) when a complex review needs durable traceability; a simple answer can state the supported conclusion and its material limit directly.

## Cooperation and limits

[Software-quality](../software-quality/SKILL.md) owns integrated application verification and shared release assessments. [Engineering roles](../engineering-roles/SKILL.md) owns specialist responsibilities and independence rules. [SDD](../spec-driven-development/SKILL.md) owns user intent, specifications and task traceability. Frontend/backend/database implementation stays with the relevant existing package. Follow their required checks; this package cannot waive them.

No new executable checker is supplied: structural consistency cannot prove whether a claim is true, a source was understood, or evidence is authentic. Existing repository checks validate package structure/links and current source fingerprints, not hallucination rates or application correctness. Behavioral examples are fictional teaching scenarios until actually exercised in a real task.

Run `node software-quality/scripts/validate-repository.mjs` from the parent workspace for structural validation; `--check-report` also checks the shared current audit record. Installation and automatic host discovery are separate actions. Keep cooperating packages as siblings or update their links deliberately.
