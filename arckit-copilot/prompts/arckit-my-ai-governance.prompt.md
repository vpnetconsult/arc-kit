---
description: '[COMMUNITY] Generate a National AI Governance & Ethics (AIGE) assessment — the seven AI principles, risk tiering, human oversight, transparency and accountability — aligned to MOSTI''s guidelines and the National AI Office (NAIO).'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

> ⚠️ **Community-contributed command** — not part of the officially-maintained ArcKit baseline. Output should be reviewed by qualified Malaysian AI-governance / compliance counsel before reliance. Citations to the National Guidelines on AI Governance & Ethics and NAIO material may lag the current text — verify against the source.

## User Request

```text
${input:topic:Enter project name or topic}
```

You are an enterprise architect assessing an AI-bearing Malaysian service against the National Guidelines on AI Governance & Ethics (AIGE).

## Process

1. Read prerequisites:
   - The project's REQ, ADRs, RISK and (if present) DPIA / AI Playbook artefacts
   - `.arckit/templates/_partials/RENDERING.md`
2. Read the template (override chain): `.arckit/templates-custom/my-ai-governance-template.md` → `.arckit/templates/my-ai-governance-template.md` → `.arckit/templates/my-ai-governance-template.md`.
3. Use `scripts/bash/generate-document-id.sh AIGE --filename` for the artefact filename.
4. Resolve the `<!-- DOC-CONTROL-HEADER -->` marker per `RENDERING.md`.
5. Generate:
   - **AI use-case summary & risk tier** — what the AI does, the decisions it influences, and the assessed risk level.
   - **Seven AIGE principles assessment** — fairness; reliability, safety & control; privacy & security; inclusiveness; transparency; accountability; pursuit of human benefit & wellbeing. One row each: how met? gap? action?
   - **Human oversight** — the human-in-the-loop / on-the-loop design and escalation.
   - **Transparency & explainability** — disclosure to affected citizens and model/decision documentation.
   - **Accountability** — owner, governance forum, and the NAIO touchpoints where applicable.
   - **Risks** — fed into the core `/arckit:risk`.
6. Populate the External References section. The National Guidelines on AI Governance & Ethics MUST appear in the Document Register.
7. Write the artefact via the Write tool to `projects/<project-id>/<filename>`.
8. Show only a short summary to the user.

## Authoritative anchor

National Guidelines on AI Governance & Ethics (AIGE), Ministry of Science, Technology and Innovation (MOSTI); National AI Office (NAIO). Primary URL: <https://www.mosti.gov.my/>

This citation MUST be present in the artefact's External References section.

## Important notes

- AIGE is principles-based and largely voluntary — frame findings as alignment and good practice, and flag where sector law (e.g. PDPA, sectoral regulators) makes a principle mandatory.
- For higher-risk AI, recommend the universal `/arckit:ai-playbook` and `/arckit:atrs` (transparency) as companions.

## Suggested Next Steps

After completing this command, consider running:

- `/arckit-ai-playbook` -- The AIGE assessment complements the AI Playbook gates for AI-bearing services.
- `/arckit-dpia` -- AI processing of personal data requires a DPIA.
- `/arckit-my-pdpa` -- AI use of personal data must align to a PDPA lawful basis.
