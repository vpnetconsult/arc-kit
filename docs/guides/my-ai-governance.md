# AIGE AI Governance Guide

> **Guide Origin**: Community | **ArcKit Version**: [VERSION]

`/arckit:my-ai-governance` generates a National AI Governance & Ethics (AIGE) assessment — the seven AI principles, risk tiering, human oversight, transparency, and accountability — aligned to MOSTI's guidelines and the National AI Office (NAIO). Anchored on the National Guidelines on AI Governance & Ethics (AIGE), MOSTI and the National AI Office (NAIO).

---

## Purpose

When a public-sector service uses AI, the AIGE guidelines expect a documented position on the seven principles, a risk tier, and concrete human-oversight and transparency controls. This command produces that assessment — so AI delivery has architectural rails (oversight gates, explainability, accountability) rather than slideware, and gaps flow to the risk register before the model reaches production.

---

## When to Use

- The service includes an AI or machine-learning component.
- An AIGE position on the seven principles is needed for assurance.
- Human-oversight, transparency, and accountability controls must be designed.
- An AI risk tier must be set to size the governance effort.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements (`ARC-<id>-REQ-v1.0.md`) | AI use cases and functional scope |
| Decisions (`ARC-<id>-ADR-*.md`) | Model, autonomy, and oversight decisions |
| Risk register (`ARC-<id>-RISK-v1.0.md`) | AI risks to align and treat |
| DPIA / AI Playbook | Privacy and responsible-AI baseline, if present |

---

## Command

```bash
/arckit:my-ai-governance <project ID or service name>
```

Output: `projects/<id>/ARC-<id>-AIGE-v1.0.md`

---

## Artefact Structure

| Section | Contents |
|---------|----------|
| AI use-case summary & risk tier | What the AI does, where, and its assessed risk tier |
| Seven AIGE principles assessment | Per-principle position with how-met, gap, and action |
| Human oversight | Oversight model and approval gates for high-impact actions |
| Transparency & explainability | Disclosure, explainability, and audit-trail approach |
| Accountability | Ownership, identity, and audit obligations for AI decisions |
| Risks | AI governance gaps for the register |

---

## Integration

| Handoff | Why |
|---------|-----|
| `/arckit:ai-playbook` | The AIGE assessment complements the AI Playbook gates for AI-bearing services. |
| `/arckit:dpia` | AI processing of personal data requires a DPIA. |
| [`my-pdpa`](./my-pdpa.md) | AI use of personal data must align to a PDPA lawful basis. |

Run after the risk register and ADRs so the principles assessment reflects real model and oversight decisions.

---

## Common Gaps & Fixes

| Gap | Fix |
|-----|-----|
| Principles assessed in the abstract | Tie each principle to a concrete control, gate, or decision in the system. |
| Human oversight asserted but not enforced | Define the approval gate and where it sits in the flow for high-impact actions. |
| No risk tier | Set a risk tier so the governance effort matches the AI's potential impact. |

---

## Worked Example

A document-triage assistant runs `/arckit:my-ai-governance TRIAGE`. The assessment sets a medium risk tier, finds human oversight strong for case routing but absent for auto-rejections, and flags thin explainability for applicants. Human-in-the-loop is mandated on rejections, an explanation surface is added, and the accountability section ties each AI decision to an audit trail. The oversight gap is logged as a go-live condition in the risk register.

---

## Key Notes

- **Anchor**: National Guidelines on AI Governance & Ethics (AIGE); MOSTI; National AI Office (NAIO).
- **Run order**: After `risk` and ADRs; complements `/arckit:ai-playbook` and `/arckit:dpia`.
- **Community-contributed**: Output should be reviewed against current AIGE guidelines and NAIO guidance before reliance — Malaysia's AI governance framework is recent and still developing.
