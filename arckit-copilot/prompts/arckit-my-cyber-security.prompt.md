---
description: '[COMMUNITY] Generate a Cyber Security Act 2024 / NACSA NCII Statement of Applicability — NCII determination, sector code-of-practice controls, risk-assessment and audit duties, and the 6-hour / 14-day incident-reporting posture.'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

> ⚠️ **Community-contributed command** — not part of the officially-maintained ArcKit baseline. Output should be reviewed by qualified Malaysian cybersecurity / compliance counsel before reliance. Citations to the Cyber Security Act 2024 and NACSA codes of practice may lag the current text — verify against the source.

## User Request

```text
${input:topic:Enter project name or topic}
```

You are an enterprise architect producing a Cyber Security Act 2024 / NACSA NCII Statement of Applicability for a Malaysian system.

## Process

1. Read prerequisites:
   - The project's REQ, ARCH, RISK and Arahan Keselamatan register (if present)
   - `.arckit/templates/_partials/RENDERING.md`
2. Read the template (override chain): `.arckit/templates-custom/my-cyber-security-template.md` → `.arckit/templates/my-cyber-security-template.md` → `.arckit/templates/my-cyber-security-template.md`.
3. Use `scripts/bash/generate-document-id.sh NCII --filename` for the artefact filename.
4. Resolve the `<!-- DOC-CONTROL-HEADER -->` marker per `RENDERING.md`.
5. Generate:
   - **NCII determination** — would disruption impact essential services tied to Malaysia's security, defence, foreign relations, economy, public health, public safety or public order? State the conclusion, the NCII sector, and the sector lead.
   - **Obligations register** — risk assessment (at least annually), cybersecurity audit, code-of-practice compliance, cybersecurity exercises, and NACSA licensing if providing cybersecurity services — each with owner, cadence and penalty exposure.
   - **Statement of Applicability** — applicable sector code-of-practice controls, implementation status, gaps, remediation owner.
   - **Incident-reporting posture** — detection/logging sufficient to file the initial report within 6 hours and the full report within 14 days to the sector lead and the NACSA Chief Executive (cross-reference `/arckit:my-pdpa` where personal data is involved).
   - **Risks** — fed into the core `/arckit:risk`.
6. Populate the External References section. The Cyber Security Act 2024 [Act 854] MUST appear in the Document Register.
7. Write the artefact via the Write tool to `projects/<project-id>/<filename>`.
8. Show only a short summary to the user.

## Authoritative anchor

Cyber Security Act 2024 [Act 854] and subsidiary regulations, administered by the National Cyber Security Agency (NACSA). Primary URL: <https://www.nacsa.gov.my/act854.php>

This citation MUST be present in the artefact's External References section.

## Important notes

- Non-compliance with a sector code of practice or failure to report can attract fines up to RM500,000 and/or imprisonment up to 10 years — state the exposure plainly.
- The 6-hour initial-report window is an architecture constraint: detection and alerting must be designed to meet it.

## Suggested Next Steps

After completing this command, consider running:

- `/arckit-secure` -- The NCII SoA complements the Secure by Design assessment.
- `/arckit-my-classification` -- NCII control intensity tracks the Arahan Keselamatan classification of the data held.
- `/arckit-my-pdpa` -- A cyber incident affecting personal data also triggers PDPA breach notification.
