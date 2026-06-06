# MyGDX Data Sharing Guide

> **Guide Origin**: Community | **ArcKit Version**: [VERSION]

`/arckit:my-data-sharing` generates a MyGDX government data-sharing agreement — data items, lawful basis, classification, exchange pattern, controls, and obligations between agencies via the Malaysian Government Central Data Exchange. Anchored on MyGDX (the Malaysian Government Central Data Exchange).

---

## Purpose

Cross-agency data sharing in the Malaysian government runs through MyGDX, and each share needs a documented agreement: what is shared, at what classification, on what lawful basis, and under what controls. This command produces that agreement — so a share is governed by an explicit record rather than an informal arrangement, and so classification and PDPA obligations are carried through to the exchange.

---

## When to Use

- The service exchanges data with another agency via MyGDX.
- A data-sharing agreement is needed to govern items, basis, and controls.
- Personal-data sharing must be tied to a PDPA lawful basis.
- An exchange pattern (API, federation, batch) must be documented with its controls.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Classification register (`ARC-<id>-MYCLAS-v1.0.md`) | Per-item security level for shared data |
| PDPA assessment (`ARC-<id>-PDPA-v1.0.md`) | Lawful basis for any personal-data items, if present |
| Requirements / integration (`ARC-<id>-REQ-v1.0.md`, `-INT-`) | Exchange needs and interface requirements |

---

## Command

```bash
/arckit:my-data-sharing <project ID or service name>
```

Output: `projects/<id>/ARC-<id>-MGDX-v1.0.md`

---

## Artefact Structure

| Section | Contents |
|---------|----------|
| Parties & purpose | Provider and consumer agencies, purpose, and duration of the share |
| Data items & classification | Each shared item with its Arahan Keselamatan level |
| Exchange pattern | API / federation / batch mechanism via MyGDX and its cadence |
| Lawful basis & consent | PDPA basis and consent position for personal-data items |
| Controls & obligations | Access controls, audit, retention, and onward-sharing restrictions |
| Risks | Sharing, re-identification, and onward-use risks |

---

## Integration

| Handoff | Why |
|---------|-----|
| [`my-classification`](./my-classification.md) | Data-sharing items depend on per-dataset Arahan Keselamatan classification. |
| [`my-pdpa`](./my-pdpa.md) | Personal-data sharing must align to a PDPA lawful basis. |

Run after classification and PDPA so the agreement inherits both the level and the lawful basis for each item.

---

## Common Gaps & Fixes

| Gap | Fix |
|-----|-----|
| Items shared without a classification | Classify every shared item first via [`my-classification`](./my-classification.md). |
| Personal data shared with no lawful basis | Record the PDPA basis per item from [`my-pdpa`](./my-pdpa.md). |
| No onward-sharing restriction | State whether the consuming agency may re-share, and under what controls. |

---

## Worked Example

A disaster-relief coordination service runs `/arckit:my-data-sharing RELIEF`. The agreement shares affected-citizen contact data (Sulit) from the welfare agency to the relief agency via a MyGDX API, on a public-interest PDPA basis, with a 30-day retention cap and no onward sharing. Aggregate damage statistics (Terbuka) are shared by batch. Re-identification risk is logged, and access is restricted to named relief coordinators.

---

## Key Notes

- **Anchor**: MyGDX — Malaysian Government Central Data Exchange.
- **Run order**: After [`my-classification`](./my-classification.md) and [`my-pdpa`](./my-pdpa.md).
- **Community-contributed**: Output should be reviewed against current MyGDX onboarding and data-sharing policy before reliance — exchange mechanisms and governance terms evolve.
