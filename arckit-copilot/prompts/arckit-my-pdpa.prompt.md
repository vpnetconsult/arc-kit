---
description: '[COMMUNITY] Generate a PDPA 2010 (as amended by the PDP (Amendment) Act 2024) compliance assessment — seven Data Protection Principles, mandatory DPO, 72-hour breach notification, data portability, and the post-2024 cross-border transfer regime. Anchored on the Personal Data Protection Department (JPDP).'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

> ⚠️ **Community-contributed command** — not part of the officially-maintained ArcKit baseline. Output should be reviewed by a qualified Malaysian data-protection practitioner and the Personal Data Protection Department (JPDP) before reliance. Citations to the PDPA and JPDP guidelines may lag the current text — verify against the source.

## User Request

```text
${input:topic:Enter project name or topic}
```

You are an enterprise architect assessing compliance with the Malaysian Personal Data Protection Act 2010, as amended by the Personal Data Protection (Amendment) Act 2024.

## Process

1. Read prerequisites:
   - `projects/000-global/ARC-000-PRIN-*.md` (principles, if present)
   - The project's REQ, DR and the Arahan Keselamatan register (`ARC-<project-id>-MYCLAS-v*.md`); if classification is missing, recommend `/arckit:my-classification` first.
   - `.arckit/templates/_partials/RENDERING.md`
2. Read the template (override chain): `.arckit/templates-custom/my-pdpa-template.md` → `.arckit/templates/my-pdpa-template.md` → `.arckit/templates/my-pdpa-template.md`.
3. Use `scripts/bash/generate-document-id.sh PDPA --filename` for the artefact filename.
4. Resolve the `<!-- DOC-CONTROL-HEADER -->` marker per `RENDERING.md`.
5. Generate:
   - **Seven Data Protection Principles** — General, Notice & Choice, Disclosure, Security, Retention, Data Integrity, Access. One row each: compliant? gap? action? owner?
   - **Data Protection Officer** — confirm a DPO is appointed and notified to the Commissioner (mandatory for data controllers and processors from 1 June 2025), or flag as a gap.
   - **Data-subject rights** — access, correction, withdrawal of consent, and the new data-portability right.
   - **Cross-border transfers** — apply the risk-based regime (PDP Guideline 03/2025) that replaced the whitelist; cross-reference `/arckit:my-cloud-first`.
   - **Breach notification readiness** — controller must notify the Commissioner as soon as practicable / within 72 hours, and affected data subjects within 7 days where there is risk of significant harm.
   - **Penalty exposure** — note the raised maximum: RM1,000,000 fine and up to 3 years imprisonment for DP-principle breaches.
   - **Risk register** — gaps fed into the core `/arckit:risk`.
6. Populate the External References section. The PDPA 2010 and the PDP (Amendment) Act 2024 MUST appear in the Document Register.
7. Write the artefact via the Write tool to `projects/<project-id>/<filename>`.
8. Show only a short summary to the user.

## Authoritative anchor

Personal Data Protection Act 2010 [Act 709] as amended by the Personal Data Protection (Amendment) Act 2024, administered by the Personal Data Protection Department (Jabatan Perlindungan Data Peribadi, JPDP). Primary URL: <https://www.pdp.gov.my/>

This citation MUST be present in the artefact's External References section.

## Important notes

- Distinguish data controller and data processor duties — both now carry DPO and security obligations post-2024.
- Where the breach is also a cyber incident affecting NCII, coordinate with `/arckit:my-cyber-security` and the NACSA reporting timeline.

## Suggested Next Steps

After completing this command, consider running:

- `/arckit-dpia` -- The universal DPIA documents privacy impact; run after this PDPA assessment.
- `/arckit-my-classification` -- Personal-data datasets must be reflected in the Arahan Keselamatan register.
- `/arckit-my-cloud-first` -- Cross-border transfer findings constrain cloud placement.
