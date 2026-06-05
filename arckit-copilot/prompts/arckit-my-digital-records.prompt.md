---
description: '[COMMUNITY] Generate a digital records plan under the National Archives Act 2003 — record classes, retention and disposal schedule, transfer to Arkib Negara, and format/preservation rules for a Malaysian public-sector system.'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

> ⚠️ **Community-contributed command** — not part of the officially-maintained ArcKit baseline. Output should be reviewed by qualified Malaysian records-management / compliance counsel before reliance. Citations to the National Archives Act and Arkib Negara guidance may lag the current text — verify against the source.

## User Request

```text
${input:topic:Enter project name or topic}
```

You are an enterprise architect producing a digital records plan under the National Archives Act 2003 for a Malaysian public-sector system.

## Process

1. Read prerequisites:
   - The project's REQ, DR and Arahan Keselamatan register (if present)
   - `.arckit/templates/_partials/RENDERING.md`
2. Read the template (override chain): `.arckit/templates-custom/my-digital-records-template.md` → `.arckit/templates/my-digital-records-template.md` → `.arckit/templates/my-digital-records-template.md`.
3. Use `scripts/bash/generate-document-id.sh MYREC --filename` for the artefact filename.
4. Resolve the `<!-- DOC-CONTROL-HEADER -->` marker per `RENDERING.md`.
5. Generate:
   - **Record classes** — the public records the system creates/holds, with description and owning function.
   - **Retention & disposal schedule** — retention period, disposal action, and authority for each class.
   - **Transfer to Arkib Negara** — which records become public archives and the transfer mechanism/format.
   - **Format & digital preservation** — open/sustainable formats, integrity, metadata, and long-term readability.
   - **Classification interplay** — how Arahan Keselamatan levels and declassification affect retention (cross-reference `/arckit:my-classification`).
   - **Risks** — fed into the core `/arckit:risk`.
6. Populate the External References section. The National Archives Act 2003 MUST appear in the Document Register.
7. Write the artefact via the Write tool to `projects/<project-id>/<filename>`.
8. Show only a short summary to the user.

## Authoritative anchor

National Archives Act 2003 [Act 629], administered by the National Archives of Malaysia (Arkib Negara Malaysia). Primary URL: <https://www.arkib.gov.my/>

This citation MUST be present in the artefact's External References section.

## Important notes

- Disposal of public records requires proper authority — never schedule destruction without citing it.
- Prefer open, preservation-friendly formats for records destined for the national archives.

## Suggested Next Steps

After completing this command, consider running:

- `/arckit-my-classification` -- Record retention interacts with Arahan Keselamatan classification and declassification schedules.
- `/arckit-adr` -- Capture retention/preservation decisions as ADRs where they constrain the architecture.
