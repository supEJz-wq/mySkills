---
name: portfolio-design
description: Curate professional work and structure personal portfolios, project indexes and case studies around actual contributions and evidence. Use when the work is the content and the goal is hiring or commissions; shared design and implementation rules remain with their owners.
---

# Portfolio Design

## Purpose

Help a reader judge the author's work and decide to make contact. Own curation, personal positioning, project presentation, skills evidence and case-study narrative.

## When to activate

Use for personal/professional portfolios, project indexes, case studies or work-led agency presentations. A single case-study edit does not require rebuilding the portfolio's identity.

## Scope and boundaries

Own audience emphasis, content selection, truthful contribution and work-first storytelling. [Art direction](../design-art-direction/SKILL.md) owns the site's concept; [design systems](../design-systems/SKILL.md) owns typography/visual rules. [Interaction-ux](../interaction-ux/SKILL.md) owns galleries, filters, contact and restricted-access flows. [Performance](../frontend-performance/SKILL.md) owns measured media/motion cost. [Anti-AI-slop QA](../anti-ai-slop-qa/SKILL.md) owns generic-design/factual-integrity review.

## Workflow

1. Identify the reader and decision: a design lead scanning quickly, an engineering manager checking working artifacts/contribution, a client judging relevance, or a specialist reading a paper/excerpt. If unknown, prioritize clear work, one accessible deep example and an easy contact path.
2. Curate the strongest relevant work. A small set, often three to six projects, can be enough; one substantial project is valid and an archive can be useful when the audience needs it. Explain selection rather than enforcing a count or age cutoff.
3. Build an index that exposes meaningful work early: artifact/thumbnail or excerpt, name, what it is, the author's role and useful context/date. Order editorially by relevance; vary emphasis only when the evidence warrants it.
4. Structure each case study around situation/constraints, contribution, decisions, artifacts and outcome. Fit the narrative to the project instead of repeating a rigid process diary.
5. Add a concise personal introduction, evidenced skills, maintained contact links and a current CV if relevant. Check permissions/confidentiality and availability statements before publication.
6. Review the scan path and depth path, then hand relevant layout/media/behavior checks to their owners and frontend-validation.

## Implementation rules

Case-study content roles, adaptable in order and length:

| Role | Useful evidence |
| --- | --- |
| Header/context | Project, role, team/client context, timeframe and a real live/repo link if shareable |
| Situation | What existed, the problem, and consequential constraints |
| Decisions | A few non-obvious tradeoffs: considered, chosen, rejected and why |
| Artifact | Large real screenshots, recordings, diagrams, prose, research or code excerpts |
| Outcome | Approved metrics with context, or an honest qualitative result |
| Reflection | A concise lesson or remaining limitation when useful |

- A short scan summary plus optional depth often serves hiring better than a compulsory word count. Avoid large methodology sections with no artifacts. Caption process material with the question/decision it actually documents.
- State personal contribution precisely on team work. Show skills through decisions/artifacts rather than arbitrary percentage meters. For engineers, show what runs, relevant technical reasoning and a usable repository link when public. For researchers/writers, expose the question/finding or actual prose and the publication link.
- Make project links descriptive and predictable. A whole-entry link can work if it contains no nested interactive controls; multiple actions may require separate links. Detailed semantics belong to responsive-accessibility.
- Respect confidentiality. Reconstruction, anonymization or a password page is appropriate only if the actual agreement permits it. A frontend password overlay is not access control; coordinate protected delivery with security and the real service, or omit restricted material.
- Use real work as thumbnails. Label concept work, illustrative reconstructions and demo data clearly; never invent client logos, outcomes or a personal role. An approved anonymous client story can still be honest.
- About copy should be specific and in the author's preferred voice. A photograph is optional; respect privacy and local expectations. Rates/availability/timezone are useful only if current, true and wanted. A custom domain is optional and does not justify a purchase requirement.
- A CV can be HTML, a maintained downloadable PDF, or both when needed. Check that shared versions agree and that download links exist. Do not create redundant formats without a purpose.
- Keep site chrome subordinate to the work. Hover previews need a non-hover route; galleries should expose detail on demand. Use [performance](../frontend-performance/SKILL.md) for large media and [SEO](../seo-metadata/SKILL.md) for public project sharing when applicable.
- Keep artifact text/details readable at the actual rendered size and provide useful captions or a detail view where needed. Check long project names, missing media, direct case-study URLs and failed embeds; an attractive tiny screenshot or simulated link is insufficient evidence. Use [design delivery](../../references/design-delivery-playbook.md) to compare both scan and depth paths.

## Common failure modes

- Name-only hero with work buried below it, a process diary without artifacts, or a gallery with no role/context.
- Invented metrics, confidential work assumed safe after anonymization, or skills shown as unsupported ratings.
- Forced custom cursors, horizontal-only navigation, delayed page transitions or entry animations obstructing review.
- Treating a missing photo/custom domain or fewer than three projects as a quality failure.

## Completion criteria

The reader can find relevant work quickly, understand the author's contribution and reach a real contact path. Project claims, publication permissions and current personal information are checked or pending explicitly. Distinct stories retain useful variation. [Frontend-validation](../frontend-validation/SKILL.md) consolidates actual link/download, interaction, responsive/accessibility and relevant media checks without inferring them from an attractive index screenshot.
