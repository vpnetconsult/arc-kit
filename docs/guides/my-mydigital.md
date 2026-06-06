# MyDIGITAL Alignment Guide

> **Guide Origin**: Community | **ArcKit Version**: [VERSION]

`/arckit:my-mydigital` generates a MyDIGITAL national-priorities alignment statement, mapping the project to the Malaysia Digital Economy Blueprint thrusts, JENDELA connectivity, and national 4IR/AI policy outcomes. Anchored on the Malaysia Digital Economy Blueprint (MyDIGITAL).

---

## Purpose

National-priorities alignment is what turns a departmental IT project into a defensible contribution to Malaysia's digital-economy agenda. This command produces an evidence-based statement that maps the service to the MyDIGITAL thrusts, the JENDELA connectivity programme, and the national 4IR/AI outcomes — written once, early, and reused in the business case and procurement rather than reconstructed at approval time.

---

## When to Use

- The project must demonstrate contribution to national digital-economy priorities for funding or approval.
- A business case (SOBC) or procurement strategy needs to evidence MyDIGITAL alignment.
- The service touches connectivity, cloud adoption, digital inclusion, or AI/4IR capability.
- A federal ministry or agency wants its architecture work tied to MyDIGITAL outcomes.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Principles (`ARC-000-PRIN-*.md`) | Cross-project guard-rails, if present |
| Requirements (`ARC-<id>-REQ-v1.0.md`) | Service scope and outcomes to map to thrusts |
| Stakeholders (`ARC-<id>-STKE-v1.0.md`) | Beneficiaries and national-priority sponsors |

---

## Command

```bash
/arckit:my-mydigital <project ID or service name>
```

Output: `projects/<id>/ARC-<id>-MYDIG-v1.0.md`

---

## Artefact Structure

| Section | Contents |
|---------|----------|
| Thrust alignment | Mapping to the MyDIGITAL strategic thrusts and catalytic outcomes |
| Cloud-adoption contribution | How the service advances the public-sector cloud-adoption target |
| Connectivity & inclusion | JENDELA coverage dependencies and digital-inclusion contribution |
| National AI / 4IR alignment | Contribution to national AI and 4IR policy outcomes |
| Gaps & opportunities | Unaddressed priorities and where the project could contribute more |

---

## Integration

| Handoff | Why |
|---------|-----|
| `/arckit:strategy` | The alignment statement feeds the strategic outline — run strategy after this. |
| [`my-mygovea`](./my-mygovea.md) | MyGovEA alignment operationalises the MyDIGITAL outcomes into the EA reference models. |
| [`my-procurement`](./my-procurement.md) | Procurement strategy should evidence the MyDIGITAL local-economy and digitalisation contribution. |

This command sits early in the Malaysia chain — run it straight after `principles` / `requirements` so downstream artefacts can cite it.

---

## Common Gaps & Fixes

| Gap | Fix |
|-----|-----|
| Thrust mapping is aspirational, not evidenced | Tie each claimed thrust to a concrete service outcome or metric from the REQ. |
| Connectivity dependency left implicit | State the JENDELA coverage assumption explicitly where the service relies on it. |
| AI/4IR alignment claimed but no AI in scope | Drop the claim, or run [`my-ai-governance`](./my-ai-governance.md) if AI genuinely is in scope. |

---

## Worked Example

A state social-assistance portal runs `/arckit:my-mydigital SOCASSIST`. The statement maps the portal to the digital-inclusion and public-service-digitalisation thrusts, flags a JENDELA fixed-broadband dependency in two rural districts, and records a cloud-adoption contribution via MyGovCloud hosting. The "Gaps & opportunities" section notes no AI is yet in scope, so no AI/4IR claim is made. The statement is then cited in the SOBC strategic case.

---

## Key Notes

- **Anchor**: Malaysia Digital Economy Blueprint (MyDIGITAL); JENDELA; national 4IR / AI policy.
- **Run order**: Early — feeds `strategy`, [`my-mygovea`](./my-mygovea.md), and [`my-procurement`](./my-procurement.md).
- **Community-contributed**: Output should be reviewed against the current MyDIGITAL blueprint and JENDELA phase status before reliance — national-programme targets and phases shift over time.
