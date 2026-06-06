---
description: '[COMMUNITY] Assess data residency and sovereignty against the Malaysian public-sector Cloud First policy and the MyGovCloud / PDSA hybrid model — per-classification residency, CSP options under the Cloud Framework Agreement, shared-responsibility matrix, and exit/portability plan.'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

> ⚠️ **Community-contributed command** — not part of the officially-maintained ArcKit baseline. Output should be reviewed by qualified Malaysian public-sector / compliance counsel before reliance. Citations to the public-sector cloud policy and JDN circulars may lag the current text — verify against the source.

## User Request

```text
${input:topic:Enter project name or topic}
```

You are an enterprise architect assessing Malaysian public-sector cloud residency under the Cloud First policy and the MyGovCloud (PDSA) hybrid model.

## Process

1. Read prerequisites:
   - `projects/000-global/ARC-000-PRIN-*.md` (principles, if present)
   - The project's Arahan Keselamatan register (`ARC-<project-id>-MYCLAS-v*.md`). If missing, halt and instruct the user to run `/arckit:my-classification` first.
   - The project's REQ, ARCH and any cloud research artefacts (if present)
   - `.arckit/templates/_partials/RENDERING.md`
2. Read the template:
   - **First**, check `.arckit/templates-custom/my-cloud-first-template.md` (user override)
   - **Then**, `.arckit/templates/my-cloud-first-template.md`
   - **Fallback**, `.arckit/templates/my-cloud-first-template.md`
3. Use `scripts/bash/generate-document-id.sh MCRES --filename` for the artefact filename.
4. Resolve the `<!-- DOC-CONTROL-HEADER -->` marker per `RENDERING.md`.
5. Generate:
   - **Scope** — services in scope, shared platform components (identity, observability, backups), dependencies on other services' residency posture.
   - **Per-dataset residency assessment** — for each Dataset ID from the MYCLAS register: Classification → Required residency → Recommended placement (PDSA private vs public CSP vs hybrid) → Region → Compliance check. Sulit, Rahsia and Rahsia Besar data must resolve to Malaysia-resident infrastructure.
   - **CSP due-diligence pack** — for each candidate under the Cloud Framework Agreement (AWS Malaysia, Google Cloud Malaysia, Microsoft Malaysia, Telekom Malaysia) record region footprint, the local Bumiputera MSP model, certification posture, sovereign-data scope, and documented limitations.
   - **Shared-responsibility matrix** — per chosen CSP, division of responsibilities across infrastructure, platform, application, data, identity, operations.
   - **Exit & portability plan** — data egress, lock-in risks, and exit triggers.
   - **Cross-border** — if any processing exits Malaysia, cross-reference `/arckit:my-pdpa`.
6. Populate the External References section. The Cloud First / public-sector cloud policy MUST appear in the Document Register.
7. Write the artefact via the Write tool to `projects/<project-id>/<filename>`.
8. Show only a short summary to the user.

## Authoritative anchor

Public Sector Cloud Computing / Cloud First policy and MyGovCloud (Pusat Data Sektor Awam, PDSA), Jabatan Digital Negara (JDN), under MyDIGITAL. Primary URL: <https://www.malaysia.gov.my/portal/content/31183>

This citation MUST be present in the artefact's External References section.

## Important notes

- Confidential-and-above (Sulit / Rahsia / Rahsia Besar) data carries on-shore residency obligations — make placement explicit and justified per dataset.
- Procurement of the cloud service should run through the Cloud Framework Agreement / ePerolehan — hand off to `/arckit:my-procurement`.

## Suggested Next Steps

After completing this command, consider running:

- `/arckit-my-classification` -- This command depends on the Arahan Keselamatan register — run my-classification first if it does not yet exist.
- `/arckit-adr` -- Capture each material residency decision (chosen CSP, placement, derogations) as a formal ADR.
