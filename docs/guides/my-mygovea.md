# MyGovEA Alignment Guide

> **Guide Origin**: Community | **ArcKit Version**: [VERSION]

`/arckit:my-mygovea` generates a MyGovEA Government Enterprise Architecture alignment matrix across the business, data, application, and technology reference models for a Malaysian public-sector architecture. Anchored on MyGovEA, the Malaysian Government Enterprise Architecture framework.

---

## Purpose

MyGovEA is the reference architecture Malaysian public-sector systems are expected to align to across four domains. This command produces an alignment matrix that maps the project against the business, data, application, and technology reference models and states an interoperability position — so EA conformance is evidenced for the design review rather than asserted, and gaps are visible while they are still cheap to close.

---

## When to Use

- A public-sector architecture must evidence MyGovEA alignment.
- A design review needs an EA conformance matrix across the four domains.
- Interoperability with the wider government landscape must be stated.
- MyDIGITAL outcomes need to be operationalised into EA reference models.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements (`ARC-<id>-REQ-v1.0.md`) | Business capabilities to map to the reference models |
| Data model (`ARC-<id>-DMOD-v1.0.md`) | Data-domain alignment |
| Decisions / HLD (`ARC-<id>-ADR-*.md`, `-HLD-`) | Application and technology alignment, if present |

---

## Command

```bash
/arckit:my-mygovea <project ID or service name>
```

Output: `projects/<id>/ARC-<id>-MGEA-v1.0.md`

---

## Artefact Structure

| Section | Contents |
|---------|----------|
| Business | Conformance of business capabilities to the business reference model, with gaps |
| Data | Conformance to the data reference model, with gaps |
| Application | Conformance to the application reference model, with gaps |
| Technology | Conformance to the technology reference model, with gaps |
| Interoperability statement | Position on interoperability with the wider government landscape |

---

## Integration

| Handoff | Why |
|---------|-----|
| `/arckit:hld-review` | MyGovEA technology alignment feeds the high-level design review. |
| [`my-cloud-first`](./my-cloud-first.md) | The technology-domain alignment depends on the cloud residency posture. |

Sits after [`my-cloud-first`](./my-cloud-first.md) (so the technology domain reflects placement) and before the HLD review.

---

## Common Gaps & Fixes

| Gap | Fix |
|-----|-----|
| Domains marked "conformant" with no evidence | Cite the artefact or decision that demonstrates conformance per row. |
| Technology domain ignores residency | Reconcile the technology alignment with the [`my-cloud-first`](./my-cloud-first.md) placement. |
| No interoperability position | State how the system interoperates with shared government platforms and standards. |

---

## Worked Example

A permit-application platform runs `/arckit:my-mygovea PERMIT`. The matrix shows strong business and application alignment, a data-domain gap where a local code-list diverges from the government standard, and a technology row that inherits the MyGovCloud placement from cloud-first. The interoperability statement commits to MyGDX for cross-agency exchange. The data-domain gap is carried into the HLD review as a remediation item.

---

## Key Notes

- **Anchor**: MyGovEA — Malaysian Government Enterprise Architecture.
- **Run order**: After [`my-cloud-first`](./my-cloud-first.md); feeds `/arckit:hld-review`.
- **Community-contributed**: Output should be reviewed against the current MyGovEA reference models before reliance — the framework's domain models are maintained centrally and revised over time.
