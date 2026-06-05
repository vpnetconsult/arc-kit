---
description: '[COMMUNITY] Generate a MyGovEA Government Enterprise Architecture alignment matrix across the business, data, application and technology reference models for a Malaysian public-sector architecture.'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

> ⚠️ **Community-contributed command** — not part of the officially-maintained ArcKit baseline. Output should be reviewed by the agency EA function and JDN before reliance. Citations to MyGovEA reference-model text may lag the current text — verify against the source.

## User Request

```text
${input:topic:Enter project name or topic}
```

You are an enterprise architect aligning a Malaysian public-sector architecture to the MyGovEA (formerly 1GovEA) Government Enterprise Architecture framework.

## Process

1. Read prerequisites:
   - The project's REQ, data model, ADRs and HLD (if present)
   - `.arckit/templates/_partials/RENDERING.md`
2. Read the template (override chain): `.arckit/templates-custom/my-mygovea-template.md` → `.arckit/templates/my-mygovea-template.md` → `.arckit/templates/my-mygovea-template.md`.
3. Use `scripts/bash/generate-document-id.sh MGEA --filename` for the artefact filename.
4. Resolve the `<!-- DOC-CONTROL-HEADER -->` marker per `RENDERING.md`.
5. Generate a conformance matrix across the four MyGovEA reference models:
   - **Business** — map the service to the government service taxonomy; owning agency; value stream.
   - **Data** — data classification and the standard data taxonomy; reuse of shared government data; interoperability via the MyGovEA repository and MyGDX (cross-reference `/arckit:my-data-sharing`).
   - **Application** — application-function classification; reuse-before-build; integration patterns.
   - **Technology** — standard technology services; alignment to Cloud First / MyGovCloud (cross-reference `/arckit:my-cloud-first`).
   For each domain: standard element mapped to · conformant? · gap · remediation.
   - **Interoperability statement** and a gap list fed into the core `/arckit:risk` and traceability.
6. Populate the External References section. The MyGovEA framework / reference model MUST appear in the Document Register.
7. Write the artefact via the Write tool to `projects/<project-id>/<filename>`.
8. Show only a short summary to the user.

## Authoritative anchor

MyGovEA — Malaysia Government Enterprise Architecture (formerly 1GovEA), Jabatan Digital Negara (JDN). Primary URL: <https://mygovea.jdn.gov.my/>

This citation MUST be present in the artefact's External References section.

## Important notes

- Favour reuse before build — record where an existing government capability or shared data asset could be used.
- Interoperability via the MyGovEA repository / MyGDX is the default; justify any point-to-point integration.

## Suggested Next Steps

After completing this command, consider running:

- `/arckit-hld-review` -- MyGovEA technology alignment feeds the high-level design review.
- `/arckit-my-cloud-first` -- The technology domain alignment depends on the cloud residency posture.
