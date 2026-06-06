# NACSA NCII Cyber Security Guide

> **Guide Origin**: Community | **ArcKit Version**: [VERSION]

`/arckit:my-cyber-security` generates a Cyber Security Act 2024 / NACSA NCII Statement of Applicability — NCII determination, sector code-of-practice controls, risk-assessment and audit duties, and the 6-hour / 14-day incident-reporting posture. Anchored on the Cyber Security Act 2024 and the National Cyber Security Agency (NACSA) NCII regime.

---

## Purpose

The Cyber Security Act 2024 places binding duties on operators of National Critical Information Infrastructure (NCII): risk assessment, audit, code-of-practice compliance, and tight incident-reporting deadlines. This command first determines whether the system is NCII, then produces a Statement of Applicability and obligations register — so a designated operator knows its duties and reporting clocks before an incident forces the question.

---

## When to Use

- The system is, or may be designated, NCII in a regulated sector.
- A Statement of Applicability against the sector code of practice is needed.
- Risk-assessment and audit duties under the Act must be planned.
- The 6-hour / 14-day incident-reporting posture must be designed into operations.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements / architecture (`ARC-<id>-REQ-v1.0.md`, `-ARCH-`) | System scope and the infrastructure assessed |
| Risk register (`ARC-<id>-RISK-v1.0.md`) | Existing risks to align controls and treatment, if present |
| Classification register (`ARC-<id>-MYCLAS-v1.0.md`) | Data sensitivity driving control intensity, if present |

---

## Command

```bash
/arckit:my-cyber-security <project ID or service name>
```

Output: `projects/<id>/ARC-<id>-NCII-v1.0.md`

---

## Artefact Structure

| Section | Contents |
|---------|----------|
| NCII determination | Whether the system is NCII, the sector, and the designation basis |
| Obligations register | Risk-assessment, audit, and code-of-practice duties under the Act |
| Statement of Applicability | Sector code-of-practice controls: applicable, implemented, gap |
| Incident-reporting posture | 6-hour initial / 14-day full reporting workflow to NACSA |
| Risks | Cyber-resilience and compliance gaps for the register |

---

## Integration

| Handoff | Why |
|---------|-----|
| `/arckit:secure` | The NCII SoA complements the Secure by Design assessment. |
| [`my-classification`](./my-classification.md) | NCII control intensity tracks the Arahan Keselamatan classification of the data held. |
| [`my-pdpa`](./my-pdpa.md) | A cyber incident affecting personal data also triggers PDPA breach notification. |

Run after the risk register and Secure by Design so the SoA aligns with existing controls and treatment.

---

## Common Gaps & Fixes

| Gap | Fix |
|-----|-----|
| NCII status assumed, not determined | Make the determination explicit with the sector and designation basis. |
| Incident reporting has no clock | Build the 6-hour initial and 14-day full NACSA reporting workflow into operations. |
| Single incident process for cyber and privacy | Couple the NACSA clock with the PDPA 72-hour breach process so both fire together. |

---

## Worked Example

A national payments switch runs `/arckit:my-cyber-security PAYSW`. The determination confirms NCII status in the banking-and-finance sector. The SoA maps sector code-of-practice controls and flags a gap in independent penetration testing and 24/7 monitoring. The incident-reporting posture wires a 6-hour initial NACSA notice and a 14-day full report, coupled to the PDPA 72-hour clock for any personal-data impact. Gaps land in the risk register as go-live conditions.

---

## Key Notes

- **Anchor**: Cyber Security Act 2024; National Cyber Security Agency (NACSA) NCII regime.
- **Run order**: After `risk` and `/arckit:secure`; couples with [`my-pdpa`](./my-pdpa.md) on incident reporting.
- **Community-contributed**: Output should be reviewed against the current Act, subsidiary regulations, and the applicable sector code of practice before reliance — NCII designation and code-of-practice detail are set by NACSA and the sector lead.
