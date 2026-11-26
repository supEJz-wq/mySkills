# Project Discovery Interview

Use with [the SDD skill](../SKILL.md) when consequential project or feature intent is unclear. This is an adaptive conversation, not a questionnaire every user must finish. For a narrow change, ask only about that change. Read [requirements and acceptance](requirements-and-acceptance.md) when converting answers into testable behavior.

## Start with what is already known

Read the user's request, earlier answers and relevant project documents/source before asking. Briefly reflect the actual goal, intended users, requested outcome, explicit constraints and exclusions. Distinguish user-confirmed intent from observed implementation facts and your assumptions. Do not treat existing code as proof of the user's desired product.

Identify the next unresolved decision that would materially change scope, behavior, risk or acceptance. Explain in plain language what its answer will change. Ask roughly one to three related questions per round, fewer if the decision needs thought. Skip answered or irrelevant topics, and adapt follow-ups to the answer. Do not restart discovery when the user corrects one detail.

## Choose relevant topics

| Topic | Ask when it affects this project | Useful question direction |
| --- | --- | --- |
| Purpose and success | The outcome is unclear | What should people accomplish, and what would a successful first version let them do? |
| Users and access | Different people may perform different actions | Who uses this workflow, and which actions/data should each role access? |
| First-release scope | Priorities or boundaries are unresolved | Which requested outcomes must work first, and what has the user explicitly deferred? |
| Main journey | Steps, inputs or failure behavior are ambiguous | How does the user start, complete and recover from this task? |
| Design and content | The interface needs a direction or real content | What audience, reference, existing brand/content and device needs should guide this specific interface? |
| Data and safety | Collection, sensitive information or irreversible effects are involved | What data is necessary, who may use it, and what should happen on denial, deletion or failure? |
| Connections | A required outcome needs another service | Which existing systems/accounts must participate, and what should happen if they are unavailable? |
| Delivery constraints | A real tradeoff depends on timing, maintenance, budget, hosting or an existing stack | What constraints are fixed, and who will maintain the result? Ask only for necessary information. |

This table is a topic selector, not an instruction to ask every row. Do not request secrets, real customer records or unnecessary personal/financial information. Ask technical questions in terms of desired behavior when the user does not know implementation details. Do not ask the user to choose a database or framework before relevant needs are understood.

## Give choices that help a real decision

When credible alternatives exist, offer two or three short, project-specific choices for the same decision. Make clear whether one option or multiple answers are appropriate. Describe the behavioral result and material cost, maintenance or safety tradeoff; keep options comparable and avoid overlapping labels that obscure what the user selects.

Recommend one choice only when the known goal, constraints and relevant facts support it. Explain the fit in a sentence: "I recommend A because you need X and have constraint Y; B would fit better if Z matters." Do not invent a condition merely to fill this formula. When there is insufficient evidence, ask for that evidence and say the recommendation is provisional or that no option can yet be preferred. A free-text question is better than invented choices.

Leave room for the user's own approach, a combination, uncertainty or deferral where appropriate. If the question tool already provides free-text/Other, do not add a duplicate option. Use that tool's supported option/recommendation format. A preselected recommendation is not a submitted answer. When no suitable tool exists, ask a concise question with labeled options in normal conversation.

Avoid filler alternatives that nobody would reasonably choose, fashionable features, unjustified architecture changes and repeated upsells. Do not introduce payments, accounts, AI, dashboards, analytics, subscriptions or new providers without a connection to the requested outcome. A meaningful safety requirement is relevant when it follows from the actual data/action; explain that connection instead of using generic safety concerns to expand the product.

## Keep recommendations accountable to the project

Before presenting a recommendation, check:

- Which explicit goal or unresolved need does it serve? If none, omit it.
- Does it preserve the user's chosen scope, stack and constraints? Do not reopen a settled choice without new evidence or a material conflict.
- What is the smallest adequate option that still satisfies the user's must-haves? Simplicity does not justify dropping required behavior.
- What practical tradeoff could make the user choose another option? State material drawbacks without exaggerating an alternative's complexity or risk.
- Are any supporting price, capability, availability or compatibility claims unverified or changeable? Verify them against current primary sources before relying on them, or label the uncertainty and avoid a definite recommendation.

User preference prevails among viable choices. If a requested choice conflicts with a concrete requirement, safety boundary or feasibility constraint, explain the specific conflict and offer the closest viable paths. Do not silently substitute another project. "You decide" permits a justified design choice within the user's scope, not unrelated purchases, publication or production actions.

## Record answers and know when to stop

Use [discovery notes](../assets/project-discovery-notes.md) when multiple rounds need a durable record; for a small change, keep a short note in the feature spec. Record the actual question, answer/source, chosen option, recommendation/reason, affected requirement/decision IDs, and unresolved dependencies. Recommended, assumed and user-selected are different states. Honor free-text corrections, retain relevant exclusions/rejections and revisit them only if the user changes direction or new evidence matters.

After a useful round, reflect the resulting scope and what remains undecided. Continue independent safe work while consequential answers are pending. Waiting, silence or a tool default never supplies a required answer/approval. Reversible optional assumptions may be stated and used when appropriate under the conversation rules; keep dependent work blocked for a required decision.

Stop interviewing when the next authorized slice has clear users/outcomes, scope/exclusions, testable acceptance and resolved consequential dependencies. Do not require a ceremonial final approval unless the user or project actually requires it. End spec-only work with concrete artifacts and visible remaining questions; proceed with implementation only when the task authorizes it.

## Examples of adapting the conversation

**Small service website.** Confirmed facts: the user wants visitors to contact the business, has a low maintenance budget, and explicitly excludes accounts and online payments. Unknown: the contact flow. Ask: "Which primary contact approach should we build for the first version?" Offer "Email/phone links (Recommended): meets your contact goal with the least site maintenance; visitors use their own email or phone app" and "Website inquiry form: visitors send a structured request on the site; this needs delivery, spam handling and responsible collection of contact details." Accept another answer or a combination. Do not introduce bookings or a payment provider. If an on-site form was already requested, honor that and clarify only its actual fields/delivery needs.

**Existing staff inventory workflow.** Confirmed facts: retain the existing stack; a new quantity-edit feature is requested. Unknown: who may edit. Ask which actual existing staff roles should edit quantities; offer the discovered viable role-policy choices and explain their operational fit. Do not invent roles, recommend a rewrite, or add alerts and forecasting. If the roles/policy are unknown, ask a plain-language access question first instead of claiming a preferred policy.

**Correction after a recommendation.** The service-site user says an on-site inquiry form is essential. Record that as a requirement, withdraw the links-only recommendation, and ask only about needed contact fields/delivery if unresolved. Evaluate a minimal adequate form and its relevant safety requirements. Do not repeatedly push the rejected option or call the form out of scope simply because it costs more work.
