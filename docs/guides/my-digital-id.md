# MyDigital ID Integration Guide

> **Guide Origin**: Community | **ArcKit Version**: [VERSION]

`/arckit:my-digital-id` produces a MyDigital ID integration design — identity assurance level, authentication and consent flows, data minimisation, and accessibility / fallback — for a Malaysian public-sector service. Anchored on the national MyDigital ID programme.

---

## Purpose

MyDigital ID is the national digital identity for citizen-facing services, and integrating it well means picking the right assurance level, minimising the claims consumed, and providing assisted routes for those who cannot use it. This command produces an integration design that makes those choices explicit — so identity is an architectural decision with a consent and accessibility posture, not an afterthought wired in at build time.

---

## When to Use

- A citizen-facing service needs authenticated sign-in via MyDigital ID.
- An identity assurance level must be chosen and justified.
- Consent and data-minimisation for identity claims need to be designed.
- An accessibility / fallback route is required for users who cannot authenticate digitally.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Principles (`ARC-000-PRIN-*.md`) | Cross-project guard-rails, if present |
| Requirements (`ARC-<id>-REQ-v1.0.md`) | Service journeys requiring authentication |
| PDPA assessment (`ARC-<id>-PDPA-v1.0.md`) | Personal-data basis for the claims consumed, if present |

---

## Command

```bash
/arckit:my-digital-id <project ID or service name>
```

Output: `projects/<id>/ARC-<id>-MYDID-v1.0.md`

---

## Artefact Structure

| Section | Contents |
|---------|----------|
| Assurance requirement | Required identity assurance level and the rationale |
| Integration pattern | Authentication and consent flow, claim mapping, and endpoints |
| Consent & data minimisation | Claims consumed, consent capture, and minimisation justification |
| Accessibility & fallback | Assisted-digital and non-digital routes for excluded users |
| Risks | Identity, consent, and exclusion risks for the register |

---

## Integration

| Handoff | Why |
|---------|-----|
| [`my-pdpa`](./my-pdpa.md) | MyDigital ID handles personal data — the integration must be reflected in the PDPA assessment. |
| `/arckit:adr` | Capture the identity / authentication decision as a formal ADR. |

Typically run alongside service design; its claim mapping feeds the integration spec and the [`my-digital-service`](./my-digital-service.md) sign-in journey.

---

## Common Gaps & Fixes

| Gap | Fix |
|-----|-----|
| Assurance level over-specified | Match the level to the actual transaction risk — higher assurance raises friction and exclusion. |
| Claims consumed beyond need | Minimise to the claims the service truly requires and justify each. |
| No non-digital fallback | Design an assisted or in-person route so the service stays inclusive. |

---

## Worked Example

A welfare-payment portal runs `/arckit:my-digital-id WELFARE`. The design selects a substantial assurance level for payment changes but a lower level for status checks, consumes only name and a verified identifier (not full demographic claims), and adds an assisted-digital counter route for elderly claimants. The identity decision is captured as an ADR, and the claim set is reflected in the PDPA assessment.

---

## Key Notes

- **Anchor**: National MyDigital ID programme.
- **Run order**: With service design; reflected in [`my-pdpa`](./my-pdpa.md) and captured via `/arckit:adr`.
- **Community-contributed**: Output should be reviewed against current MyDigital ID onboarding and assurance-level guidance before reliance — programme interfaces and assurance definitions are still maturing.
