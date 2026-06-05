---
description: '[COMMUNITY] Generate a MyGDX government data-sharing agreement — data items, lawful basis, classification, exchange pattern, controls, and obligations between agencies via the Malaysian Government Central Data Exchange.'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

> ⚠️ **Community-contributed command** — not part of the officially-maintained ArcKit baseline. Output should be reviewed by qualified Malaysian public-sector / compliance counsel before reliance. Citations to MyGDX / JDN data-sharing policy may lag the current text — verify against the source.

## User Request

```text
${input:topic:Enter project name or topic}
```

You are an enterprise architect producing a MyGDX government data-sharing agreement for a Malaysian public-sector data exchange.

## Process

1. Read prerequisites:
   - The project's Arahan Keselamatan register (`ARC-<project-id>-MYCLAS-v*.md`) and PDPA assessment (if present)
   - The project's REQ / INT requirements
   - `.arckit/templates/_partials/RENDERING.md`
2. Read the template (override chain): `.arckit/templates-custom/my-data-sharing-template.md` → `.arckit/templates/my-data-sharing-template.md` → `.arckit/templates/my-data-sharing-template.md`.
3. Use `scripts/bash/generate-document-id.sh MGDX --filename` for the artefact filename.
4. Resolve the `<!-- DOC-CONTROL-HEADER -->` marker per `RENDERING.md`.
5. Generate:
   - **Parties & purpose** — providing and consuming agencies, the purpose limitation for the exchange.
   - **Data items & classification** — each shared item with its Arahan Keselamatan level and PDPA category.
   - **Exchange pattern** — MyGDX integration (API/message), frequency, volume, and the technical interface.
   - **Lawful basis & consent** — PDPA basis for any personal data (cross-reference `/arckit:my-pdpa`).
   - **Controls & obligations** — security, retention, onward-sharing prohibition, audit, and incident handling.
   - **Risks** — fed into the core `/arckit:risk`.
6. Populate the External References section. MyGDX MUST appear in the Document Register.
7. Write the artefact via the Write tool to `projects/<project-id>/<filename>`.
8. Show only a short summary to the user.

## Authoritative anchor

MyGDX — Malaysian Government Central Data Exchange (Pusat Pertukaran Data Kerajaan), Jabatan Digital Negara (JDN). Primary URL: <https://www.jdn.gov.my/>

This citation MUST be present in the artefact's External References section.

## Important notes

- Default to purpose limitation and prohibition of onward sharing unless a further agreement exists.
- Classification of the most-sensitive shared item drives the exchange's residency and control posture.

## Suggested Next Steps

After completing this command, consider running:

- `/arckit-my-classification` -- Data-sharing items depend on per-dataset Arahan Keselamatan classification.
- `/arckit-my-pdpa` -- Personal-data sharing must align to a PDPA lawful basis.
