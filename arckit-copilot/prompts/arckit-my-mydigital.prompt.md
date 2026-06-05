---
description: '[COMMUNITY] Generate a MyDIGITAL national-priorities alignment statement, mapping the project to the Malaysia Digital Economy Blueprint thrusts, JENDELA connectivity, and national 4IR/AI policy outcomes.'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

> ⚠️ **Community-contributed command** — not part of the officially-maintained ArcKit baseline. Output should be reviewed by qualified Malaysian public-sector / compliance counsel before reliance. Citations to MyDIGITAL, EPU/JDN and national-policy text may lag the current text — verify against the source.

## User Request

```text
${input:topic:Enter project name or topic}
```

You are an enterprise architect aligning a Malaysian public-sector initiative to the Malaysia Digital Economy Blueprint (MyDIGITAL).

## Process

1. Read prerequisites:
   - `projects/000-global/ARC-000-PRIN-*.md` (principles, if present)
   - The project's REQ and STKE artefacts (if present)
   - `.arckit/templates/_partials/RENDERING.md`
2. Read the template (override chain): `.arckit/templates-custom/my-mydigital-template.md` → `.arckit/templates/my-mydigital-template.md` → `.arckit/templates/my-mydigital-template.md`.
3. Use `scripts/bash/generate-document-id.sh MYDIG --filename` for the artefact filename.
4. Resolve the `<!-- DOC-CONTROL-HEADER -->` marker per `RENDERING.md`.
5. Generate:
   - **Thrust alignment** — map the initiative to the relevant MyDIGITAL thrusts (Drive digital transformation in the public sector; Boost economic competitiveness; Build enabling digital infrastructure; Build an agile and competent digital talent pool; Create an inclusive digital society) with the specific strategies and national KPIs it advances.
   - **Cloud-adoption contribution** — how it advances the public-sector cloud target (cross-reference `/arckit:my-cloud-first`).
   - **Connectivity & inclusion** — JENDELA / digital-inclusion implications where relevant.
   - **National AI / 4IR alignment** — link to the National 4IR Policy and AI agenda (cross-reference `/arckit:my-ai-governance`).
   - **Gaps & opportunities** — where the initiative under-delivers against MyDIGITAL and what would close the gap.
6. Populate the External References section per `.arckit/references/citation-instructions.md`. The MyDIGITAL blueprint MUST appear in the Document Register.
7. Write the artefact via the Write tool to `projects/<project-id>/<filename>`.
8. Show only a short summary to the user.

## Authoritative anchor

Malaysia Digital Economy Blueprint (MyDIGITAL), Economic Planning Unit (EPU) / Jabatan Digital Negara (JDN). Primary URL: <https://www.mydigital.gov.my/>

This citation MUST be present in the artefact's External References section.

## Important notes

- Frame outcomes against national KPIs, not generic digital benefits.
- Where the initiative touches cloud, identity, data sharing or AI, hand off to the relevant `my-*` command rather than duplicating that analysis here.

## Suggested Next Steps

After completing this command, consider running:

- `/arckit-strategy` -- The alignment statement feeds the strategic outline — run after this.
- `/arckit-my-mygovea` -- MyGovEA alignment operationalises the MyDIGITAL outcomes into the EA reference models.
- `/arckit-my-procurement` -- Procurement strategy should evidence the MyDIGITAL local-economy and digitalisation contribution.
