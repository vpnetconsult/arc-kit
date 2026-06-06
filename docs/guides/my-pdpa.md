# PDPA 2010 Compliance Playbook

> **Guide Origin**: Community | **ArcKit Version**: [VERSION]

`/arckit:my-pdpa` generates a PDPA 2010 compliance assessment — as amended by the Personal Data Protection (Amendment) Act 2024 — covering the seven Data Protection Principles, the mandatory Data Protection Officer, 72-hour breach notification, data portability, and the post-2024 cross-border transfer regime. Anchored on the Personal Data Protection Department (JPDP).

---

## Purpose

The 2024 amendments turned PDPA from a light-touch regime into one with a mandatory DPO, breach-notification deadlines, and a data-portability right. This command produces a structured compliance assessment against the seven principles plus the new obligations — so privacy is designed in, gaps are surfaced to the risk register, and the project does not discover a missing DPO or breach process at go-live.

---

## When to Use

- The system processes personal data of individuals in Malaysia.
- The 2024 amendment obligations (DPO, breach notification, portability) apply.
- A cross-border transfer of personal data is in scope.
- A DPIA or risk register needs a documented privacy baseline to build on.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Principles (`ARC-000-PRIN-*.md`) | Cross-project guard-rails, if present |
| Requirements / Data (`ARC-<id>-REQ-v1.0.md`, `-DR-`) | Processing activities and personal-data categories |
| Classification register (`ARC-<id>-MYCLAS-v1.0.md`) | Personal-data datasets and their security level |

---

## Command

```bash
/arckit:my-pdpa <project ID or service name>
```

Output: `projects/<id>/ARC-<id>-PDPA-v1.0.md`

---

## Artefact Structure

| Section | Contents |
|---------|----------|
| Seven Data Protection Principles | Per-principle compliance position (General, Notice & Choice, Disclosure, Security, Retention, Data Integrity, Access) |
| Data Protection Officer | DPO appointment, mandate, and reporting line under the 2024 amendment |
| Data-subject rights | Access, correction, portability, and withdrawal workflow with SLAs |
| Cross-border transfers | Post-2024 transfer basis, safeguards, and transfer log |
| Breach notification readiness | Detection, triage, 72-hour JPDP notification, and data-subject notice |
| Penalty exposure | Informational summary of the amended PDPA sanctions |
| Risk register | Gaps surfaced for the project risk register |

---

## Integration

| Handoff | Why |
|---------|-----|
| `/arckit:dpia` | The universal DPIA documents privacy impact — run it after this PDPA assessment. |
| [`my-classification`](./my-classification.md) | Personal-data datasets must be reflected in the Arahan Keselamatan register. |
| [`my-cloud-first`](./my-cloud-first.md) | Cross-border transfer findings constrain cloud placement. |

Best run after [`my-classification`](./my-classification.md) so personal-data datasets are already tagged.

---

## Common Gaps & Fixes

| Gap | Fix |
|-----|-----|
| No DPO appointed | Name the DPO, mandate, and reporting line — appointment is mandatory under the 2024 amendment. |
| Breach process has no deadline | Record the 72-hour JPDP notification window and the internal escalation path. |
| Cross-border transfer left as "TBD" | Document the transfer basis and safeguards under the post-2024 regime, or remove the transfer. |

---

## Worked Example

A health-screening booking service runs `/arckit:my-pdpa SCREEN`. The assessment finds notice text missing for a third-party SMS reminder processor (Notice & Choice gap), no DPO appointed, and a cross-border transfer to an overseas analytics tool with no documented basis. Each gap is written to the risk register; the DPO appointment and a 72-hour breach runbook become go-live conditions, and the analytics transfer is re-scoped to an in-country instance.

---

## Key Notes

- **Anchor**: PDPA 2010, as amended by the Personal Data Protection (Amendment) Act 2024; Personal Data Protection Department (JPDP).
- **Run order**: After [`my-classification`](./my-classification.md); feeds `dpia` and the risk register.
- **Community-contributed**: Output should be reviewed by qualified Malaysian data-protection counsel before reliance — the amendment commenced in phases and JPDP guidance continues to evolve.
