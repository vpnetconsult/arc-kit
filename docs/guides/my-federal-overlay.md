# Malaysia Federal Overlay — Maintenance & Citation Register

> **Overlay Origin**: Community-contributed | **Maintainer**: Vpnet Cloud Solutions Sdn. Bhd. | **ArcKit Version**: [VERSION]

## Purpose

The Malaysia Federal Overlay adds 12 community-contributed commands that ground architecture artefacts in the Malaysian public-sector regulatory stack — MyDIGITAL national-priorities alignment, Arahan Keselamatan data classification, PDPA 2010 (as amended in 2024), MyGovCloud / Cloud First residency, MyDigital ID, MyGDX data sharing, National Archives digital records, the Cyber Security Act 2024 / NACSA NCII regime, National AI Governance & Ethics, MyGovEA enterprise-architecture alignment, ePerolehan procurement, and a rakyat-centric digital service standard.

The target audience is Malaysian federal ministries, agencies, and statutory bodies building or procuring information systems, and the vendors who serve them. The overlay is positioned for public-sector architects, data protection officers, NCII sector leads, and the digital-government teams supporting them.

The overlay ships as **`[COMMUNITY]`** tier rather than official baseline. Malaysian statutory and circular currency moves faster than a single maintainer can verify with confidence — the PDPA Amendment Act 2024 commenced in phases through 2025, the Cyber Security Act 2024 and its subsidiary regulations came into force in August 2024, and the National AI Governance & Ethics guidelines plus the National AI Office (NAIO) are recent (late 2024). A community tier signals: "the regulatory anchors here are the ones the maintainer has identified; you must re-verify against the primary source — and have the command output reviewed by qualified Malaysian counsel — before relying on them for go-live decisions."

> ⚠️ **Pending legal review.** This citation register and the underlying command content have **not yet completed a Malaysian legal-review pass**. The "Status" column below records verification intent, not a completed verification. Treat every anchor as provisional until the register is re-issued with confirmed dates.

---

## When to Use the Overlay

- The contracting authority is a **Malaysian federal ministry, agency, or statutory body** (or a vendor delivering to one).
- The system processes **personal data** under the **PDPA 2010 (am. 2024)**.
- The system is, or may be designated, **National Critical Information Infrastructure (NCII)** under the **Cyber Security Act 2024**.
- A **cloud-hosting** decision must be reconciled with the **public-sector Cloud First policy** and **MyGovCloud / PDSA** residency expectations.
- An **AI use case** is in scope under the **National Guidelines on AI Governance & Ethics**.
- The project needs **MyGovEA** alignment, **MyDigital ID** integration, **MyGDX** data sharing, or an **ePerolehan / 1PP** procurement route.

---

## Out of Scope

- **State (negeri) government regimes.** The overlay targets the federal (Persekutuan) baseline; Sabah and Sarawak state-specific instruments (e.g. Sarawak's own digital and data initiatives) are not covered.
- **Sector-specific financial regulation.** Bank Negara Malaysia (BNM) RMiT, Securities Commission, and Takaful/insurance instruments layer on top and need their own assessments — referenced where a project touches them, but not modelled by this overlay.
- **Classified-system engineering beyond marking.** `my-classification` produces an Arahan Keselamatan classification register; it does not specify the physical/personnel security controls that the full Arahan Keselamatan and CGSO directives mandate.
- **Syariah / halal certification, MDEC Digital Malaysia incentives, and tax instruments** — out of scope; treat as adjacent artefacts if they apply.

---

## Commands → Regulatory Anchors

| Command | Doc-type | Primary anchor(s) | Regulator / owner |
|---|---|---|---|
| `/arckit:my-mydigital` | `MYDIG` | Malaysia Digital Economy Blueprint (MyDIGITAL, 2021); JENDELA; National 4IR Policy | EPU / Digital Ministry / MCMC |
| `/arckit:my-classification` | `MYCLAS` | Arahan Keselamatan (security directive) — Terbuka / Terhad / Sulit / Rahsia / Rahsia Besar | Chief Government Security Office (CGSO / Pejabat KPKK) |
| `/arckit:my-pdpa` | `PDPA` | Personal Data Protection Act 2010 (Act 709), as amended by the PDP (Amendment) Act 2024 | Personal Data Protection Department (JPDP) |
| `/arckit:my-cloud-first` | `MCRES` | Public-sector Cloud First policy; MyGovCloud / PDSA hybrid model; Cloud Framework Agreement | Digital Ministry / JDN |
| `/arckit:my-digital-id` | `MYDID` | MyDigital ID (Pengenalan Digital Negara) programme | JDN / Digital Ministry |
| `/arckit:my-data-sharing` | `MGDX` | MyGDX (Malaysian Government Central Data Exchange) | JDN |
| `/arckit:my-digital-records` | `MYREC` | National Archives Act 2003 (Act 629) | Arkib Negara Malaysia |
| `/arckit:my-cyber-security` | `NCII` | Cyber Security Act 2024 (Act 854) + NCII subsidiary regulations 2024 | NACSA |
| `/arckit:my-ai-governance` | `AIGE` | National Guidelines on AI Governance & Ethics (2024); seven AI principles | MOSTI / National AI Office (NAIO) |
| `/arckit:my-mygovea` | `MGEA` | MyGovEA — Malaysian Government Enterprise Architecture reference models | JDN |
| `/arckit:my-procurement` | `EPRO` | ePerolehan; Treasury Instructions (Arahan Perbendaharaan) + 1PP circulars; MOF registration; Bumiputera/local-content policy | Ministry of Finance (MOF) |
| `/arckit:my-digital-service` | `MYDSS` | Rakyat-centric public-sector digital service delivery standard (composite of JDN digital-service guidance) | JDN / Digital Ministry |

---

## Citation Register

Every regulatory anchor used across the overlay's commands. **Status reflects authoring intent, not a completed legal-review verification** — see the pending-review notice above.

| Anchor | Primary source (verify) | Status | Notes |
|---|---|---|---|
| Personal Data Protection Act 2010 (Act 709) | Attorney General's Chambers (AGC) / `lom.agc.gov.my` | Awaiting legal review | Seven Personal Data Protection Principles |
| PDP (Amendment) Act 2024 | AGC; JPDP guidance at `pdp.gov.my` | Awaiting legal review | Mandatory DPO, breach notification, data portability, cross-border transfer regime — staged commencement through 2025; confirm in-force dates per provision |
| Cyber Security Act 2024 (Act 854) | AGC; NACSA at `nacsa.gov.my` | Awaiting legal review | In force 26 Aug 2024; confirm subsidiary regulations (NCII, incident notification, risk assessment, audit, licensing of CSSP) |
| NCII incident-reporting timelines (6-hour / 14-day) | Cyber Security (Notification of Cyber Security Incident) Regulations 2024 | Awaiting legal review | **Verify exact timelines and triggers against the gazetted regulation before reliance** |
| National Archives Act 2003 (Act 629) | AGC; Arkib Negara at `arkib.gov.my` | Awaiting legal review | Record classes, disposal, transfer to Arkib Negara |
| Arahan Keselamatan (security directive) | Chief Government Security Office (CGSO) | Awaiting legal review | Classification scheme + handling rules; access-restricted publication |
| Malaysia Digital Economy Blueprint (MyDIGITAL) | EPU / `mydigital.gov.my` (verify current host) | Awaiting legal review | Published Feb 2021; confirm successor strategy status |
| JENDELA (Jalinan Digital Negara) | MCMC / `myjendela.my` | Awaiting legal review | National digital connectivity plan |
| National Guidelines on AI Governance & Ethics | MOSTI | Awaiting legal review | Launched 2024; seven principles |
| National AI Office (NAIO) | NAIO / MOSTI | Awaiting legal review | Established late 2024; confirm mandate scope |
| Public-sector Cloud First policy | Digital Ministry / JDN circular | Awaiting legal review | Confirm current circular reference + MyGovCloud / PDSA model |
| Cloud Framework Agreement (CSP panel) | MOF / Digital Ministry | Awaiting legal review | Confirm current panel membership |
| MyDigital ID | JDN / `mydigitalid` programme | Awaiting legal review | Identity assurance levels + onboarding |
| MyGDX | JDN | Awaiting legal review | Government central data exchange |
| MyGovEA | JDN | Awaiting legal review | Government Enterprise Architecture reference models |
| ePerolehan | MOF / `eperolehan.gov.my` | Awaiting legal review | Government e-procurement platform |
| Treasury Instructions + 1PP circulars | MOF | Awaiting legal review | Arahan Perbendaharaan + Pekeliling Perbendaharaan (1PP); confirm current consolidation |

---

## Review Cadence

This register should be re-verified **quarterly**, and **out-of-band** whenever a material change lands (statutory amendment, new subsidiary regulation, a superseded circular, or a regulator reorganisation — e.g. the consolidation of digital-government functions under the Digital Ministry / JDN). The first scheduled review is **after the initial Malaysian legal-review pass completes**; once anchors are confirmed, the "Status" column moves to dated `Verified` / `Last Checked` entries in the style of [`us-federal-overlay.md`](us-federal-overlay.md). Material changes to an anchor trigger an update to the affected `my-*` command files within 14 days, plus a CHANGELOG entry.

---

## Known Limitations

- **Not legal advice.** Output is decision-support. Validate with qualified Malaysian counsel and the relevant regulator (JPDP, NACSA, JDN, MOF, BNM where applicable) before reliance.
- **Citation currency.** Several anchors are recent (PDPA 2024 amendments, Cyber Security Act 2024 subsidiary regulations, AI governance guidelines, NAIO) and the precise in-force dates, gazetted regulation numbers, and incident-reporting timelines must be confirmed against the primary source.
- **English/Bahasa Malaysia terminology.** Commands use both the English and Bahasa Malaysia names of instruments and classification tiers; the gazetted Bahasa Malaysia text is authoritative where they diverge.
- **Bumiputera/local-content rules** in `my-procurement` are summarised at policy level — specific thresholds and MOF registration codes must be confirmed against the current Treasury circulars for a live procurement.
- **State regimes excluded.** Sabah/Sarawak state-specific digital and data instruments are out of scope (federal baseline only).

---

## Domain Co-maintainer

The overlay is maintained by **Vpnet Cloud Solutions Sdn. Bhd.** Additional Malaysian public-sector subject-matter reviewers are welcome — particularly serving or former officers from JPDP, NACSA, JDN, or MOF, and architects with direct delivery experience against MyGovEA / MyGovCloud. To contribute or flag a citation that has moved, [open an issue](https://github.com/tractorjuice/arc-kit/issues) or DM [@tractorjuice](https://github.com/tractorjuice).

A completed Malaysian legal-review pass is a precondition for re-evaluating the overlay for official-baseline promotion.

---

## Changelog Reference

Per-release changes are recorded in the root [`CHANGELOG.md`](../../CHANGELOG.md) and the plugin [`arckit-claude/CHANGELOG.md`](../../arckit-claude/CHANGELOG.md). Citation-register verifications will be reflected here with the review date and the rows touched once the first legal-review pass completes.
