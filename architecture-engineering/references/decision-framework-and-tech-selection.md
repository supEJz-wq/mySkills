# Decision Framework, Technology Selection and ADRs

Reference for [architecture-engineering](../SKILL.md). Use [adr-template.md](../assets/adr-template.md) when recording consequential decisions.

## Architecture decision framework

Whenever multiple viable architectures or technologies exist, compare them across these nine dimensions:

| Dimension | Evaluation question |
| --- | --- |
| Complexity | Is it unnecessarily complicated for the team and problem? |
| Maintainability | Can developers understand, test and modify it safely? |
| Scalability | Can it support expected growth without premature distribution? |
| Performance | Does it meet stated latency/throughput requirements? |
| Security | Does it protect sensitive data, identities and trust boundaries? |
| Reliability | Can it recover cleanly from partial and infrastructure failures? |
| Testability | Can components and integrations be isolated and verified? |
| Cost | Is development, licensing and operational cost justified? |
| Flexibility | Can foreseeable future changes be accommodated? |

For every material comparison, present: **Recommended option**, **Alternative options**, **Advantages**, **Disadvantages**, **Risks**, **Estimated implementation complexity** and **Justification**. Use measurable targets only when supplied in requirements; never fabricate performance benchmarks or cost estimates.

## Technology selection rules

Do not force one default stack onto every project; evaluate compatibility, ecosystem maturity, operational complexity, team familiarity, security and cost across actual requirements:

- **Frontend candidates:** React, Next.js, Vue, Nuxt, Angular, Svelte, Vite, Tailwind CSS (or static HTML/server templates when simpler).
- **Backend candidates:** Node.js (Express, NestJS, Fastify), Python (Django, FastAPI), PHP (Laravel), Java (Spring Boot), Go or existing project runtime.
- **Database candidates:** PostgreSQL, MySQL, MariaDB, MongoDB, Redis, SQLite, Firebase, Supabase (matched to transactional, relational, search or caching needs).
- **Infrastructure candidates:** Docker, GitHub Actions, Nginx, AWS, Azure, Google Cloud, Cloudflare, Vercel (avoid assuming heavy cloud infrastructure for small projects).

## Architecture Decision Records (ADRs)

Record every significant decision in an ADR containing:

1. ADR number and title
2. Status (`Proposed`, `Accepted`, `Deprecated`, `Superseded by ADR-NNN`)
3. Date
4. Context and problem statement
5. Decision
6. Alternatives considered
7. Advantages and disadvantages
8. Consequences and risks

Never silently overwrite a previously approved ADR; document changes with a new ADR that explicitly supersedes the prior decision.

