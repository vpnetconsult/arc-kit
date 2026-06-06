# Rakyat-Centric Digital Service Guide

> **Guide Origin**: Community | **ArcKit Version**: [VERSION]

`/arckit:my-digital-service` runs a rakyat-centric digital service standard review — user needs, end-to-end service journey, accessibility and inclusion, digital-by-default with assisted routes, and service-performance metrics — for a Malaysian public-sector service. Anchored on the Malaysian rakyat-centric digital service standard.

---

## Purpose

A rakyat-centric service is judged on whether it meets real user needs end to end, stays inclusive, and performs. This command runs a service-standard review across those dimensions — surfacing journey friction, accessibility gaps, and missing fallback routes — so service quality is assessed against an explicit standard and the findings become actionable, owned items rather than opinions.

---

## When to Use

- A citizen-facing (rakyat) service needs a service-standard review.
- User needs and the end-to-end journey must be assessed against a standard.
- Accessibility, inclusion, and assisted-digital routes must be checked.
- Service-performance metrics need to be defined for operational readiness.

---

## Inputs

| Artefact | Purpose |
|----------|---------|
| Requirements (`ARC-<id>-REQ-v1.0.md`) | Service scope and functional needs |
| Stakeholders (`ARC-<id>-STKE-v1.0.md`) | User groups, needs, and excluded cohorts |
| RENDERING partial | Document Control header rendering rules |

---

## Command

```bash
/arckit:my-digital-service <project ID or service name>
```

Output: `projects/<id>/ARC-<id>-MYDSS-v1.0.md`

---

## Artefact Structure

| Section | Contents |
|---------|----------|
| User needs | The needs the service must meet, by user group |
| End-to-end service journey | The journey across channels, with friction points |
| Accessibility & inclusion | Accessibility conformance and inclusion of excluded cohorts |
| Digital-by-default with fallback | Digital-first design and the assisted / non-digital routes |
| Service performance | Performance and outcome metrics for the service |
| Findings & actions | Prioritised findings with owners and remediation |

---

## Integration

| Handoff | Why |
|---------|-----|
| [`my-digital-id`](./my-digital-id.md) | Sign-in and identity journeys should use MyDigital ID where appropriate. |
| `/arckit:operationalize` | Service-performance metrics feed operational readiness. |

Run late, once the journey and identity approach are known; its metrics feed `/arckit:operationalize`.

---

## Common Gaps & Fixes

| Gap | Fix |
|-----|-----|
| Journey mapped for the happy path only | Include error, exception, and assisted journeys, not just the ideal flow. |
| Accessibility treated as a checkbox | Assess against the standard and name the excluded cohorts and their route. |
| Performance metrics undefined | Define outcome and performance metrics so `/arckit:operationalize` can monitor them. |

---

## Worked Example

A vehicle-road-tax renewal service runs `/arckit:my-digital-service ROADTAX`. The review confirms the digital journey meets the renewal need but finds no assisted route for users without MyDigital ID, a screen-reader failure on the payment step, and no defined completion-rate metric. Findings are prioritised with owners: an assisted counter route, an accessibility fix, and a completion-rate and time-to-renew metric set that passes to `/arckit:operationalize`.

---

## Key Notes

- **Anchor**: Malaysian rakyat-centric digital service standard.
- **Run order**: Late — after the journey and [`my-digital-id`](./my-digital-id.md) approach are known; feeds `/arckit:operationalize`.
- **Community-contributed**: Output should be reviewed against the current public-sector digital service standard before reliance — service-standard criteria are maintained centrally and revised over time.
