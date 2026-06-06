---
description: '[COMMUNITY] Produce a MyDigital ID integration design — identity assurance level, authentication and consent flows, data minimisation, and accessibility/fallback — for a Malaysian public-sector service.'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

> ⚠️ **Community-contributed command** — not part of the officially-maintained ArcKit baseline. Output should be reviewed by qualified Malaysian public-sector / compliance counsel before reliance. Citations to MyDigital ID / JPN guidance may lag the current text — verify against the source.

## User Request

```text
${input:topic:Enter project name or topic}
```

You are an enterprise architect designing MyDigital ID integration for a Malaysian public-sector service.

## Process

1. Read prerequisites:
   - `projects/000-global/ARC-000-PRIN-*.md` (principles, if present)
   - The project's REQ and (if present) the PDPA assessment
   - `.arckit/templates/_partials/RENDERING.md`
2. Read the template (override chain): `.arckit/templates-custom/my-digital-id-template.md` → `.arckit/templates/my-digital-id-template.md` → `.arckit/templates/my-digital-id-template.md`.
3. Use `scripts/bash/generate-document-id.sh MYDID --filename` for the artefact filename.
4. Resolve the `<!-- DOC-CONTROL-HEADER -->` marker per `RENDERING.md`.
5. Generate:
   - **Assurance requirement** — required identity assurance level for each user journey and why.
   - **Integration pattern** — authentication flow, token handling, session management, and the attributes consumed from MyDigital ID (minimised to need).
   - **Consent & data minimisation** — what personal data is requested, the lawful basis, and consent capture (cross-reference `/arckit:my-pdpa`).
   - **Accessibility & fallback** — non-digital and assisted-digital routes for citizens without MyDigital ID.
   - **Risks** — fed into the core `/arckit:risk`.
6. Populate the External References section. The MyDigital ID programme MUST appear in the Document Register.
7. Write the artefact via the Write tool to `projects/<project-id>/<filename>`.
8. Show only a short summary to the user.

## Authoritative anchor

MyDigital ID — Malaysia's national digital identity (Jabatan Pendaftaran Negara / Digital Ministry). Primary URL: <https://www.mydigitalid.my/>

This citation MUST be present in the artefact's External References section.

## Important notes

- Treat MyDigital ID attributes as personal data subject to PDPA — minimise collection and document retention.
- Always design a fallback channel to preserve inclusion (link MyDIGITAL inclusive-society outcomes).

## Suggested Next Steps

After completing this command, consider running:

- `/arckit-my-pdpa` -- MyDigital ID handles personal data — the integration must be reflected in the PDPA assessment.
- `/arckit-adr` -- Capture the identity/authentication decision as a formal ADR.
