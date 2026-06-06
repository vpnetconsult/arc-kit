# National Archives Digital Records Guide

> **Guide Origin**: Community | **ArcKit Version**: [VERSION]

`/arckit:my-digital-records` generates a digital records plan under the National Archives Act 2003 — record classes, a retention and disposal schedule, transfer to Arkib Negara, and format / preservation rules — for a Malaysian public-sector system. Anchored on the National Archives Act 2003 (Arkib Negara Malaysia).

---

## Purpose

Public records carry statutory retention, disposal, and transfer obligations under the National Archives Act 2003. This command produces a records plan that classifies the records a system creates, sets a defensible retention and disposal schedule, and plans the eventual transfer of archival records to Arkib Negara — so records management is designed into the system rather than retrofitted when a disposal audit arrives.

---

## When to Use

- A public-sector system creates records subject to the National Archives Act 2003.
- A retention and disposal schedule must be defined and defended.
- Archival records will need transfer to Arkib Negara.
- Format and digital-preservation rules must be set for long-lived records.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements / Data (`ARC-<id>-REQ-v1.0.md`, `-DR-`) | Record-creating activities and data entities |
| Classification register (`ARC-<id>-MYCLAS-v1.0.md`) | Security level interacting with retention, if present |
| RENDERING partial | Document Control header rendering rules |

---

## Command

```bash
/arckit:my-digital-records <project ID or service name>
```

Output: `projects/<id>/ARC-<id>-MYREC-v1.0.md`

---

## Artefact Structure

| Section | Contents |
|---------|----------|
| Record classes | Record series the system creates and their business owner |
| Retention & disposal schedule | Retention period, disposal trigger, and method per class |
| Transfer to Arkib Negara | Which records are archival and the transfer mechanism and timing |
| Format & digital preservation | Sustainable formats, migration, and integrity controls |
| Classification interplay | How Arahan Keselamatan markings interact with retention and disposal |
| Risks | Retention, disposal, and preservation risks |

---

## Integration

| Handoff | Why |
|---------|-----|
| [`my-classification`](./my-classification.md) | Record retention interacts with Arahan Keselamatan classification and declassification schedules. |
| `/arckit:adr` | Capture retention / preservation decisions as ADRs where they constrain the architecture. |

Run after classification so disposal and declassification schedules stay consistent.

---

## Common Gaps & Fixes

| Gap | Fix |
|-----|-----|
| Retention set without a disposal trigger | Pair every retention period with an explicit disposal trigger and method. |
| Archival records never transferred | Identify archival classes and plan the Arkib Negara transfer up front. |
| Proprietary formats for long-lived records | Choose sustainable formats and a migration plan to avoid format obsolescence. |

---

## Worked Example

A land-registry system runs `/arckit:my-digital-records LANDREG`. The plan defines title-deed records as permanent (transfer to Arkib Negara), transaction logs with a 12-year retention then secure disposal, and a PDF/A preservation format with periodic integrity checks. The classification interplay section notes that Sulit ownership records keep their marking through transfer. Disposal triggers are captured as ADRs where they affect the data model.

---

## Key Notes

- **Anchor**: National Archives Act 2003; Arkib Negara Malaysia.
- **Run order**: After [`my-classification`](./my-classification.md); decisions captured via `/arckit:adr`.
- **Community-contributed**: Output should be reviewed against current Arkib Negara disposal-schedule and transfer guidance before reliance — record-class schedules are issued and revised by the National Archives.
