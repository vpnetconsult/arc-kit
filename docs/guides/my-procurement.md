# ePerolehan Procurement Guide

> **Guide Origin**: Community | **ArcKit Version**: [VERSION]

`/arckit:my-procurement` generates an ePerolehan / Treasury Instructions (1PP) procurement strategy — procurement route, MOF registration and Bumiputera / local-content requirements, the Cloud Framework Agreement path for cloud, and evaluation criteria — for a Malaysian public-sector acquisition. Anchored on ePerolehan and the Treasury Instructions / 1PP under the Ministry of Finance (MOF).

---

## Purpose

Malaysian public-sector procurement runs through ePerolehan under the Treasury Instructions, with registration, eligibility, and approval rules that shape what is buyable and how. This command produces a procurement strategy that selects the route, captures MOF registration and local-content requirements, routes cloud through the Cloud Framework Agreement, and sets evaluation criteria — so the acquisition is planned against the rules rather than discovered at tender time.

---

## When to Use

- A public-sector acquisition must run through ePerolehan / 1PP.
- A procurement route and approval timeline need to be selected and justified.
- MOF registration and Bumiputera / local-content requirements apply.
- Cloud is being acquired and must route through the Cloud Framework Agreement.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Strategy (`ARC-<id>-STRAT-*.md`) | Strategic direction the procurement must serve |
| Requirements (`ARC-<id>-REQ-v1.0.md`) | What is being acquired |
| Risk register / decisions (`ARC-<id>-RISK-v1.0.md`, `-ADR-`) | Procurement risks and material decisions |

---

## Command

```bash
/arckit:my-procurement <project ID or service name>
```

Output: `projects/<id>/ARC-<id>-EPRO-v1.0.md`

---

## Artefact Structure

| Section | Contents |
|---------|----------|
| Procurement route | Direct purchase / quotation / tender route and the threshold rationale |
| Registration & eligibility | MOF registration, Bumiputera / local-content, and supplier eligibility |
| Approvals & timeline | Approval authorities, gates, and an indicative procurement timeline |
| Evaluation criteria | Technical and commercial criteria and weightings for scoring |
| Risks | Procurement and delivery risks for the register |

---

## Integration

| Handoff | Why |
|---------|-----|
| `/arckit:score` | The evaluation criteria feed the vendor scoring matrix. |
| [`my-cloud-first`](./my-cloud-first.md) | Cloud acquisitions route through the Cloud Framework Agreement — align with the residency assessment. |

Run after `strategy` so the procurement serves a settled direction; its criteria feed `/arckit:score`.

---

## Common Gaps & Fixes

| Gap | Fix |
|-----|-----|
| Route chosen without a threshold rationale | State the value band and the Treasury Instructions route that follows from it. |
| Local-content requirements omitted | Capture MOF registration and Bumiputera / local-content rules up front. |
| Cloud bought outside the framework | Route cloud through the Cloud Framework Agreement and align with [`my-cloud-first`](./my-cloud-first.md). |

---

## Worked Example

A case-management procurement runs `/arckit:my-procurement CASEMGT`. The strategy selects an open-tender route for the value band, records the MOF registration class and Bumiputera participation requirement, and routes the hosting component through the Cloud Framework Agreement aligned to the residency assessment. Evaluation criteria weight security and MyGovEA conformance heavily; those criteria pass to `/arckit:score` for supplier evaluation.

---

## Key Notes

- **Anchor**: ePerolehan; Treasury Instructions / 1PP; Ministry of Finance (MOF); Cloud Framework Agreement.
- **Run order**: After `strategy`; feeds `/arckit:score`; aligns with [`my-cloud-first`](./my-cloud-first.md).
- **Community-contributed**: Output should be reviewed against the current Treasury Instructions, 1PP circulars, and ePerolehan rules before reliance — thresholds and local-content requirements are updated by the MOF.
