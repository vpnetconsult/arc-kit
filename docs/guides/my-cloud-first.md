# Cloud First Residency Guide

> **Guide Origin**: Community | **ArcKit Version**: [VERSION]

`/arckit:my-cloud-first` assesses data residency and sovereignty against the Malaysian public-sector Cloud First policy and the MyGovCloud / PDSA hybrid model — per-classification residency, CSP options under the Cloud Framework Agreement, a shared-responsibility matrix, and an exit/portability plan. Anchored on the public-sector Cloud First policy and the MyGovCloud (PDSA) hybrid model.

---

## Purpose

Cloud placement in the Malaysian public sector is governed by classification, not preference: Rahsia and above must resolve to on-shore / PDSA infrastructure. This command turns the classification register into a concrete residency posture — per-dataset placement, an approved CSP shortlist, a clear split of responsibilities, and an exit plan — so hosting decisions are defensible and recorded as ADRs rather than assumed.

---

## When to Use

- A hosting or cloud-platform decision must reconcile with Cloud First and MyGovCloud / PDSA.
- Classified data needs a per-level residency determination.
- A CSP shortlist must be justified under the Cloud Framework Agreement.
- Residency decisions need to be captured as ADRs for the architecture.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Classification register (`ARC-<id>-MYCLAS-v1.0.md`) | Per-dataset security level that drives residency (required) |
| Principles (`ARC-000-PRIN-*.md`) | Cross-project guard-rails, if present |
| Requirements / architecture (`ARC-<id>-REQ-v1.0.md`, `-ARCH-`) | Workloads and any cloud research artefacts |

---

## Command

```bash
/arckit:my-cloud-first <project ID or service name>
```

Output: `projects/<id>/ARC-<id>-MCRES-v1.0.md`

---

## Artefact Structure

| Section | Contents |
|---------|----------|
| Scope | Services in scope, shared platform components, and residency dependencies |
| Per-dataset residency assessment | Classification → required residency → recommended placement (PDSA private / public CSP / hybrid) → region → compliance check |
| CSP due-diligence pack | Candidate CSPs under the Cloud Framework Agreement, certification posture, and limitations |
| Shared-responsibility matrix | Division of security responsibilities per chosen CSP across the stack |
| Exit & portability plan | Lock-in risks, data egress, and exit mechanics |
| Cross-border | Any out-of-country flow flagged with its legal basis |

---

## Integration

| Handoff | Why |
|---------|-----|
| [`my-classification`](./my-classification.md) | This command depends on the Arahan Keselamatan register — run it first if it does not yet exist. |
| `/arckit:adr` | Capture each material residency decision (chosen CSP, placement, derogations) as a formal ADR. |

Sits after classification and before the design review — its placement decisions feed [`my-mygovea`](./my-mygovea.md) technology alignment and [`my-procurement`](./my-procurement.md).

---

## Common Gaps & Fixes

| Gap | Fix |
|-----|-----|
| Residency decided before classification exists | Run [`my-classification`](./my-classification.md) first — residency is derived from the level. |
| CSP chosen without due diligence | Complete the due-diligence pack and certification check before naming a provider. |
| No exit plan | Document data egress and exit mechanics — Cloud First expects portability, not lock-in. |

---

## Worked Example

A grants-management platform runs `/arckit:my-cloud-first GRANTS`. The per-dataset assessment places Rahsia enforcement data on MyGovCloud private infrastructure, allows Terbuka published statistics on a public CSP region, and records a hybrid posture. The CSP due-diligence pack shortlists two Cloud Framework Agreement providers; the exit plan documents a 90-day egress path. Each placement decision is handed to `/arckit:adr`.

---

## Key Notes

- **Anchor**: Public-sector Cloud First policy; MyGovCloud / PDSA hybrid model; Cloud Framework Agreement.
- **Run order**: After [`my-classification`](./my-classification.md); decisions captured via `/arckit:adr`.
- **Community-contributed**: Output should be reviewed against current MyGovCloud / PDSA guidance and the live Cloud Framework Agreement panel before reliance — the approved-CSP list and policy text change over time.
