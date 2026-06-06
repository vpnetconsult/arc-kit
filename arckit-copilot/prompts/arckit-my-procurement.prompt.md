---
description: '[COMMUNITY] Generate an ePerolehan / Treasury Instructions (1PP) procurement strategy — procurement route, MOF registration and Bumiputera/local-content requirements, the Cloud Framework Agreement path for cloud, and evaluation criteria for a Malaysian public-sector acquisition.'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

> ⚠️ **Community-contributed command** — not part of the officially-maintained ArcKit baseline. Output should be reviewed by qualified Malaysian procurement / compliance counsel before reliance. Citations to Treasury Instructions (1PP) and ePerolehan guidance may lag the current text — verify against the source.

## User Request

```text
${input:topic:Enter project name or topic}
```

You are an enterprise architect producing a Malaysian public-sector procurement strategy under ePerolehan and the Treasury Instructions (1PP).

## Process

1. Read prerequisites:
   - The project's STRATEGY, REQ, RISK, ADRs (if present)
   - `.arckit/templates/_partials/RENDERING.md`
2. Read the template (override chain): `.arckit/templates-custom/my-procurement-template.md` → `.arckit/templates/my-procurement-template.md` → `.arckit/templates/my-procurement-template.md`.
3. Use `scripts/bash/generate-document-id.sh EPRO --filename` for the artefact filename.
4. Resolve the `<!-- DOC-CONTROL-HEADER -->` marker per `RENDERING.md`.
5. Generate:
   - **Procurement route** — direct purchase / quotation / tender thresholds per the Treasury Instructions, and the Cloud Framework Agreement route for cloud services.
   - **Registration & eligibility** — MOF registration, Bumiputera status, and local-content / ICV-style requirements.
   - **Approvals & timeline** — approving authority and indicative schedule.
   - **Evaluation criteria** — technical and financial criteria and weightings (cross-reference the core `/arckit:score`).
   - **Risks** — concentration, lock-in, value-for-money — fed into the core `/arckit:risk`.
6. Populate the External References section. The Treasury Instructions (1PP) and ePerolehan MUST appear in the Document Register.
7. Write the artefact via the Write tool to `projects/<project-id>/<filename>`.
8. Show only a short summary to the user.

## Authoritative anchor

ePerolehan (government e-procurement) and the Treasury Instructions / 1Pekeliling Perbendaharaan (1PP), Ministry of Finance (MOF). Primary URLs: <https://www.eperolehan.gov.my/> and <https://1pp.treasury.gov.my/>

These citations MUST be present in the artefact's External References section.

## Important notes

- State the procurement route and thresholds explicitly — they determine the approval path and timeline.
- For cloud, default to the Cloud Framework Agreement and align placement with `/arckit:my-cloud-first`.

## Suggested Next Steps

After completing this command, consider running:

- `/arckit-score` -- The evaluation criteria feed the vendor scoring matrix.
- `/arckit-my-cloud-first` -- Cloud acquisitions route through the Cloud Framework Agreement — align with the residency assessment.
