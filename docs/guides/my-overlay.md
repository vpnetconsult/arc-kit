# Malaysia Federal Overlay Guide

> **Overlay Origin**: Community | **ArcKit Version**: [VERSION]

The Malaysia Federal Overlay adds 12 community-contributed commands that ground architecture artefacts in the Malaysian public-sector regulatory stack — national-priorities alignment, data classification, privacy, cloud residency, digital identity, data sharing, records, cyber security, AI governance, enterprise-architecture alignment, procurement, and the rakyat-centric service standard. It targets Malaysian federal ministries, agencies, and statutory bodies, and the vendors who deliver to them.

This guide is the entry point. The companion document [`my-federal-overlay.md`](./my-federal-overlay.md) is the maintenance and citation register — the source of truth for citation provenance, the pending legal-review status, and known gaps.

> ⚠️ **`[COMMUNITY]` — not legal advice.** Output is a decision-support draft. Validate with qualified Malaysian counsel and the relevant regulator (JPDP, NACSA, JDN, MOF, BNM where applicable) before reliance. Citations to Malaysian statutes, Treasury circulars, and JDN / NACSA guidance may lag the current text — verify against the source.

---

## Purpose

Five jobs in one overlay:

1. Make Malaysian public-sector regulatory text easy to apply during architecture work, not bolted on at the end.
2. Capture Arahan Keselamatan data classification as a first-class register that residency, sharing, records, and NCII controls all read from.
3. Ground privacy in PDPA 2010 (as amended in 2024) with the new DPO, breach-notification, and cross-border obligations.
4. Tie cloud, identity, data sharing, records, and enterprise architecture to their Malaysian instruments (Cloud First / MyGovCloud, MyDigital ID, MyGDX, National Archives Act 2003, MyGovEA).
5. Anchor cyber, AI, procurement, and service delivery in the Cyber Security Act 2024 / NACSA NCII regime, the AIGE guidelines, ePerolehan / 1PP, and the rakyat-centric service standard.

---

## When to Use

Use the overlay if any of the following apply to the project:

- The contracting authority is a **Malaysian federal ministry, agency, or statutory body** (or a vendor delivering to one).
- The system processes **personal data** under the **PDPA 2010 (am. 2024)**.
- The system is, or may be designated, **National Critical Information Infrastructure (NCII)** under the **Cyber Security Act 2024**.
- A **cloud-hosting** decision must reconcile with the **public-sector Cloud First policy** and **MyGovCloud / PDSA** residency.
- An **AI use case** is in scope under the **National Guidelines on AI Governance & Ethics**.
- The project needs **MyGovEA** alignment, **MyDigital ID** integration, **MyGDX** data sharing, or an **ePerolehan / 1PP** procurement route.

For non-Malaysian projects the overlay is dormant: existing ladders are unchanged.

---

## Prerequisites

Install the core plugin and the overlay, then run the classification command first so the rest of the chain has a register to read:

```text
/plugin marketplace add tractorjuice/arc-kit
/plugin install arckit
/plugin install arckit-my
```

The overlay does **not** add a Document Control header ladder — artefacts render with the existing Generic ladder (PUBLIC / INTERNAL / CONFIDENTIAL / RESTRICTED). Arahan Keselamatan security levels (Terbuka / Terhad / Sulit / Rahsia / Rahsia Besar) are captured in the dedicated classification register produced by [`my-classification`](./my-classification.md), which downstream commands consume.

---

## The 12 Commands

### National Alignment

#### `/arckit:my-mydigital`

Generates a MyDIGITAL national-priorities alignment statement, mapping the project to the Malaysia Digital Economy Blueprint thrusts, JENDELA connectivity, and national 4IR / AI outcomes. Anchored on the Malaysia Digital Economy Blueprint. Handoffs: `strategy`, [`my-mygovea`](./my-mygovea.md), [`my-procurement`](./my-procurement.md). See [`my-mydigital.md`](./my-mydigital.md).

### Data Classification and Privacy

#### `/arckit:my-classification`

Generates an Arahan Keselamatan data classification register (Terbuka / Terhad / Sulit / Rahsia / Rahsia Besar) with handling rules and a declassification schedule. Anchored on the Chief Government Security Office (CGSO) security directive. Handoffs: `data-model`, [`my-cloud-first`](./my-cloud-first.md), [`my-data-sharing`](./my-data-sharing.md). See [`my-classification.md`](./my-classification.md).

#### `/arckit:my-pdpa`

Generates a PDPA 2010 (am. 2024) compliance assessment — seven Data Protection Principles, mandatory DPO, 72-hour breach notification, data portability, and the post-2024 cross-border regime. Anchored on the Personal Data Protection Department (JPDP). Handoffs: `dpia`, [`my-classification`](./my-classification.md), [`my-cloud-first`](./my-cloud-first.md). See [`my-pdpa.md`](./my-pdpa.md).

#### `/arckit:my-data-sharing`

Generates a MyGDX government data-sharing agreement — data items, lawful basis, classification, exchange pattern, controls, and obligations. Anchored on the Malaysian Government Central Data Exchange (MyGDX). Handoffs: [`my-classification`](./my-classification.md), [`my-pdpa`](./my-pdpa.md). See [`my-data-sharing.md`](./my-data-sharing.md).

#### `/arckit:my-digital-records`

Generates a digital records plan under the National Archives Act 2003 — record classes, retention and disposal schedule, transfer to Arkib Negara, and format / preservation rules. Anchored on the National Archives Act 2003. Handoffs: [`my-classification`](./my-classification.md), `adr`. See [`my-digital-records.md`](./my-digital-records.md).

### Cloud and Identity

#### `/arckit:my-cloud-first`

Assesses data residency against the public-sector Cloud First policy and the MyGovCloud / PDSA hybrid model — per-classification residency, CSP options, shared-responsibility matrix, and exit plan. Anchored on the Cloud First policy and MyGovCloud (PDSA). Handoffs: [`my-classification`](./my-classification.md), `adr`. See [`my-cloud-first.md`](./my-cloud-first.md).

#### `/arckit:my-digital-id`

Produces a MyDigital ID integration design — assurance level, authentication and consent flows, data minimisation, and accessibility / fallback. Anchored on the national MyDigital ID programme. Handoffs: [`my-pdpa`](./my-pdpa.md), `adr`. See [`my-digital-id.md`](./my-digital-id.md).

### Enterprise Architecture

#### `/arckit:my-mygovea`

Generates a MyGovEA Government Enterprise Architecture alignment matrix across the business, data, application, and technology reference models. Anchored on MyGovEA. Handoffs: `hld-review`, [`my-cloud-first`](./my-cloud-first.md). See [`my-mygovea.md`](./my-mygovea.md).

### Cyber and AI

#### `/arckit:my-cyber-security`

Generates a Cyber Security Act 2024 / NACSA NCII Statement of Applicability — NCII determination, code-of-practice controls, risk and audit duties, and the 6-hour / 14-day incident-reporting posture. Anchored on the Cyber Security Act 2024 and NACSA. Handoffs: `secure`, [`my-classification`](./my-classification.md), [`my-pdpa`](./my-pdpa.md). See [`my-cyber-security.md`](./my-cyber-security.md).

#### `/arckit:my-ai-governance`

Generates a National AI Governance & Ethics (AIGE) assessment — seven AI principles, risk tiering, human oversight, transparency, and accountability. Anchored on the AIGE guidelines, MOSTI, and the National AI Office (NAIO). Handoffs: `ai-playbook`, `dpia`, [`my-pdpa`](./my-pdpa.md). See [`my-ai-governance.md`](./my-ai-governance.md).

### Procurement and Service

#### `/arckit:my-procurement`

Generates an ePerolehan / Treasury Instructions (1PP) procurement strategy — route, MOF registration and Bumiputera / local-content, the Cloud Framework Agreement path, and evaluation criteria. Anchored on ePerolehan and the Treasury Instructions under the MOF. Handoffs: `score`, [`my-cloud-first`](./my-cloud-first.md). See [`my-procurement.md`](./my-procurement.md).

#### `/arckit:my-digital-service`

Runs a rakyat-centric digital service standard review — user needs, end-to-end journey, accessibility and inclusion, digital-by-default with assisted routes, and service-performance metrics. Anchored on the Malaysian rakyat-centric digital service standard. Handoffs: [`my-digital-id`](./my-digital-id.md), `operationalize`. See [`my-digital-service.md`](./my-digital-service.md).

---

## The my-federal Recipe

The overlay ships a build recipe, `my-federal`, that runs the 12 Malaysia commands together with the core ArcKit governance suite (principles, requirements, stakeholders, risk, ADRs, HLD review, SOBC, Secure by Design, DPIA, operationalize, traceability). Build the whole suite for a project with:

```bash
/arckit:build <project ID> --recipe my-federal
```

The recipe sequences the commands by dependency so each artefact has its inputs ready — classification before residency, PDPA before DPIA, and the cross-cutting commands last. Run `/arckit:build <project ID> --recipe my-federal --plan` first for a dry-run wave plan.

---

## The Canonical Chain

For a Malaysian federal project the recommended sequence is:

```text
principles
  → requirements
  → my-mydigital
  → my-classification
  → my-pdpa
  → my-cloud-first
  → my-digital-id
  → my-data-sharing
  → my-digital-records
  → my-mygovea
  → my-cyber-security
  → my-ai-governance
  → my-procurement
  → my-digital-service
  → sobc
  → framework
```

The Malaysia-specific commands sit between requirements and the cross-cutting commands (sobc, framework) that already exist in the toolkit. The handoffs declared in each command's frontmatter render as a `## Suggested Next Steps` section in non-Claude variants and as marketplace-driven follow-ups in Claude Code.

---

## Document Control Rendering

Unlike the UAE overlay, the Malaysia overlay does not register a jurisdiction-specific Document Control ladder. Artefacts render with the existing Generic ladder (PUBLIC / INTERNAL / CONFIDENTIAL / RESTRICTED) via the `<!-- DOC-CONTROL-HEADER -->` marker and `templates/_partials/RENDERING.md`. Malaysian Arahan Keselamatan security levels live in the dedicated classification register, not in the per-artefact header — so non-Malaysian projects produce unchanged Document Control output.

---

## Known Limitations

The overlay ships as `[COMMUNITY]` tier and has **not** completed a Malaysian legal-review pass. The companion register, [`my-federal-overlay.md`](./my-federal-overlay.md), records the per-instrument citation status (verification intent, not completed verification) and the known gaps. Treat every regulatory anchor as provisional until that register is re-issued with confirmed dates, and have command output reviewed by qualified Malaysian counsel before relying on it for go-live decisions.

The overlay targets the **federal (Persekutuan)** baseline; state (negeri) regimes — including Sabah and Sarawak state-specific instruments — are out of scope.

---

## Contributing

The overlay is maintained by Vpnet Cloud Solutions Sdn. Bhd. If you find a regulatory citation that has shifted, a statute or circular that has been gazetted or amended, or a code of practice that supersedes a referenced instrument, please open an issue with the source URL and the verified date. The maintenance register's citation table will be updated and the affected commands re-tested.

---

**Generated by**: ArcKit overlay documentation
**ArcKit Version**: [VERSION]
**Companion**: [`my-federal-overlay.md`](./my-federal-overlay.md)
