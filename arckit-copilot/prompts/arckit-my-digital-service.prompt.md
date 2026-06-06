---
description: '[COMMUNITY] Run a rakyat-centric digital service standard review — user needs, end-to-end service journey, accessibility and inclusion, digital-by-default with assisted routes, and service performance metrics — for a Malaysian public-sector service.'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

> ⚠️ **Community-contributed command** — not part of the officially-maintained ArcKit baseline. Output should be reviewed by the agency service owner before reliance. Citations to Malaysian public-sector service-delivery guidance may lag the current text — verify against the source.

## User Request

```text
${input:topic:Enter project name or topic}
```

You are an enterprise architect running a rakyat-centric (citizen-centric) digital service standard review for a Malaysian public-sector service.

## Process

1. Read prerequisites:
   - The project's REQ, STKE, and (if present) OPS artefacts
   - `.arckit/templates/_partials/RENDERING.md`
2. Read the template (override chain): `.arckit/templates-custom/my-digital-service-template.md` → `.arckit/templates/my-digital-service-template.md` → `.arckit/templates/my-digital-service-template.md`.
3. Use `scripts/bash/generate-document-id.sh MYDSS --filename` for the artefact filename.
4. Resolve the `<!-- DOC-CONTROL-HEADER -->` marker per `RENDERING.md`.
5. Generate:
   - **User needs** — the citizen/business needs the service meets, with evidence.
   - **End-to-end service journey** — the whole service across channels, including the offline touchpoints, and bureaucracy to eliminate.
   - **Accessibility & inclusion** — accessibility standard, language (BM/English), and assisted-digital routes for those who cannot self-serve.
   - **Digital-by-default with fallback** — default online with a clear non-digital path; sign-in via MyDigital ID where appropriate (cross-reference `/arckit:my-digital-id`).
   - **Service performance** — the metrics to publish (completion rate, satisfaction, cost-per-transaction, digital take-up).
   - **Findings & actions** — fed into the core `/arckit:risk` where they carry delivery risk.
6. Populate the External References section.
7. Write the artefact via the Write tool to `projects/<project-id>/<filename>`.
8. Show only a short summary to the user.

## Authoritative anchor

Rakyat-centric public-sector digital service delivery under MyDIGITAL and JDN whole-of-government service guidance. Primary URL: <https://www.jdn.gov.my/>

This citation MUST be present in the artefact's External References section.

## Important notes

- "Whole service" includes offline steps — do not stop at the website.
- Always preserve an assisted/non-digital route to protect inclusion.

## Suggested Next Steps

After completing this command, consider running:

- `/arckit-my-digital-id` -- Sign-in and identity journeys should use MyDigital ID where appropriate.
- `/arckit-operationalize` -- Service performance metrics feed operational readiness.
