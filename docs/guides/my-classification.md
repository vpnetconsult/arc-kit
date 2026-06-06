# Arahan Keselamatan Classification Guide

> **Guide Origin**: Community | **ArcKit Version**: [VERSION]

`/arckit:my-classification` generates an Arahan Keselamatan data classification register, mapping every dataset to Terbuka / Terhad / Sulit / Rahsia / Rahsia Besar with handling rules and a declassification schedule. Anchored on the Malaysian Chief Government Security Office (CGSO) security directive.

---

## Purpose

Classification is the spine of the Malaysia overlay: residency, data sharing, records retention, and NCII control intensity all follow from how each dataset is classified. This command produces a single register that assigns every dataset a government security level with explicit handling rules — so downstream commands inherit a consistent, authoritative classification instead of re-deciding it ad hoc.

---

## When to Use

- A federal system holds datasets that must carry an Arahan Keselamatan security marking.
- Residency, data-sharing, or records decisions depend on per-dataset sensitivity.
- An NCII determination needs the classification of the data held.
- You are starting the Malaysia chain and need the register every other command reads.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Principles (`ARC-000-PRIN-*.md`) | Cross-project guard-rails, if present |
| Project artefacts (`projects/<id>/`) | REQ, data model, and any artefacts naming datasets |
| RENDERING partial | Document Control header rendering rules |

---

## Command

```bash
/arckit:my-classification <project ID or service name>
```

Output: `projects/<id>/ARC-<id>-MYCLAS-v1.0.md`

---

## Artefact Structure

| Section | Contents |
|---------|----------|
| Classification register | Per-dataset table: dataset, security level (Terbuka / Terhad / Sulit / Rahsia / Rahsia Besar), owner |
| Handling rules | Storage, transmission, access, and marking rules per level |
| Declassification schedule | Review triggers and downgrade timelines per dataset |
| Residency implications | Levels that force on-shore / PDSA placement, handed to cloud-first |

---

## Integration

| Handoff | Why |
|---------|-----|
| `/arckit:data-model` | The register feeds the data model's entity-by-entity sensitivity tags. |
| [`my-cloud-first`](./my-cloud-first.md) | Residency obligations follow from the level — Rahsia and above drive on-shore / PDSA placement. |
| [`my-data-sharing`](./my-data-sharing.md) | MyGDX data-sharing agreements depend on per-dataset classification. |

This is the first substantive Malaysia command — most others read the register it produces.

---

## Common Gaps & Fixes

| Gap | Fix |
|-----|-----|
| Datasets marked at a single blanket level | Classify each dataset on its own merits; over-marking inflates residency and control cost. |
| No declassification schedule | Record a review trigger and downgrade timeline per dataset — markings are not permanent. |
| Personal data not cross-checked | Reconcile against the PDPA assessment so personal-data datasets are also captured. |

---

## Worked Example

A licensing service runs `/arckit:my-classification LICSVC`. The register marks applicant identity data as Sulit, aggregate licence statistics as Terbuka, and enforcement case files as Rahsia. The handling rules force Rahsia data onto MyGovCloud private infrastructure, which `/arckit:my-cloud-first` then picks up verbatim. A declassification schedule downgrades closed enforcement files to Sulit after seven years.

---

## Key Notes

- **Anchor**: Arahan Keselamatan; Chief Government Security Office (CGSO).
- **Run order**: First substantive command in the chain — feeds `data-model`, [`my-cloud-first`](./my-cloud-first.md), [`my-data-sharing`](./my-data-sharing.md), [`my-pdpa`](./my-pdpa.md), and [`my-cyber-security`](./my-cyber-security.md).
- **Community-contributed**: Output should be reviewed by a qualified departmental security officer (Pegawai Keselamatan) before reliance — the Arahan Keselamatan marking scheme and its handling rules are the authoritative source.
