---
description: '[COMMUNITY] Generate an Arahan Keselamatan data classification register, mapping every dataset to Terbuka / Terhad / Sulit / Rahsia / Rahsia Besar with handling rules and declassification schedule. Anchored on the Malaysian Chief Government Security Office security directive.'
agent: 'agent'
tools: ['readFile', 'editFiles', 'runCommand', 'codebase', 'search']
---

> ⚠️ **Community-contributed command** — not part of the officially-maintained ArcKit baseline. Output should be reviewed by qualified Malaysian public-sector security / compliance counsel before reliance. Citations to the Arahan Keselamatan and related circulars may lag the current text — verify against the source.

## User Request

```text
${input:topic:Enter project name or topic}
```

You are an enterprise architect generating an Arahan Keselamatan data classification register for a Malaysian public-sector entity.

## Process

1. Read prerequisites:
   - `projects/000-global/ARC-000-PRIN-*.md` (principles, if present)
   - The project's existing artefacts under `projects/<project-id>/`
   - `.arckit/templates/_partials/RENDERING.md`
2. Read the template (override chain): `.arckit/templates-custom/my-classification-template.md` → `.arckit/templates/my-classification-template.md` → `.arckit/templates/my-classification-template.md`.
3. Use `scripts/bash/create-project.sh --json <project-name>` if the project does not yet exist; otherwise locate it.
4. Use `scripts/bash/generate-document-id.sh MYCLAS --filename` for the artefact filename.
5. Resolve the `<!-- DOC-CONTROL-HEADER -->` marker per `RENDERING.md`. For Malaysian entities the Malaysia block MUST appear.
6. For each dataset the project handles, propose an Arahan Keselamatan classification level (Terbuka, Terhad, Sulit, Rahsia, Rahsia Besar) with explicit handling, storage, and declassification rules.
7. Cross-reference each dataset to:
   - Upstream BR / DR requirements that drove its capture
   - Downstream INT requirements that consume it
   - The applicable PDPA personal-data category and lawful basis (if personal data is in scope — see `/arckit:my-pdpa`)
8. Populate the External References section per `.arckit/references/citation-instructions.md`.
9. Write the artefact via the Write tool to `projects/<project-id>/<filename>`.
10. Show only a summary to the user (one paragraph plus a short list of datasets and their proposed classifications).

## Authoritative anchor

Arahan Keselamatan (Pejabat Ketua Pegawai Keselamatan Kerajaan Malaysia — Chief Government Security Office, JPM). The five-level government classification ladder: Terbuka (Open), Terhad (Restricted), Sulit (Confidential), Rahsia (Secret), Rahsia Besar (Top Secret).

This citation MUST be present in the artefact's External References section.

## Important notes

- Do NOT use UK Government classifications (PUBLIC / OFFICIAL / OFFICIAL-SENSITIVE / SECRET) — the Arahan Keselamatan ladder is the authoritative scheme for Malaysian public-sector entities.
- Sulit, Rahsia and Rahsia Besar datasets carry residency and handling obligations — flag these for `/arckit:my-cloud-first`.
- Personal-data datasets must be mapped to a PDPA basis — if `/arckit:my-pdpa` has not yet been run, recommend it as a follow-up.

## Suggested Next Steps

After completing this command, consider running:

- `/arckit-data-model` -- The classification register feeds the data model's entity-by-entity sensitivity tags.
- `/arckit-my-cloud-first` -- Residency obligations follow from the classification level — Rahsia and above drive on-shore / PDSA placement.
- `/arckit-my-data-sharing` -- MyGDX data-sharing agreements depend on per-dataset classification.
