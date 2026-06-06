# ArcKit Template Rendering Rules

When a template contains the marker `<!-- DOC-CONTROL-HEADER -->`, the command that reads the template MUST resolve the marker to the contents of one of the partials in this directory before writing the artefact to disk:

1. **Read the user's plugin userConfig** for `governance_framework` and `classification_scheme`.
2. **Choose the partial**:
   - If `governance_framework` is `UAE Federal` OR `classification_scheme` is `UAE Smart Data` → use `document-control-uae.md`.
   - Else if `governance_framework` is `Malaysia Federal` OR `classification_scheme` is `Arahan Keselamatan` → use `document-control-my.md`.
   - Otherwise → use `document-control-uk.md`.
3. **Inline the chosen partial's contents** at the marker location, applying the standard `${user_config.organisation_name}` and `${user_config.default_classification}` substitutions.
4. **Remove the `<!-- DOC-CONTROL-HEADER -->` marker line and its descriptive comment** from the final output.
5. **Populate the jurisdiction-specific fields** from upstream artefacts where available, or leave the `[PENDING — ...]` placeholder for the architect to fill:
   - UAE (`document-control-uae.md`): Federal Entity, Cabinet Instrument cited, Sovereign Cloud Region, AI Autonomy Tier.
   - Malaysia (`document-control-my.md`): Public Sector Entity (Agensi), Instrument cited, MyGovCloud placement, NCII sector.

The marker comment is informational only; it does not appear in any rendered artefact.

## Quick reference

| User config | Partial used | Jurisdiction block |
|---|---|---|
| `governance_framework: UK Gov`, classification not `UAE Smart Data` / `Arahan Keselamatan` | `document-control-uk.md` | omitted |
| `governance_framework: Generic`, classification not `UAE Smart Data` / `Arahan Keselamatan` | `document-control-uk.md` | omitted |
| `governance_framework: UAE Federal`, any `classification_scheme` | `document-control-uae.md` | UAE |
| any `governance_framework`, `classification_scheme: UAE Smart Data` | `document-control-uae.md` | UAE |
| `governance_framework: Malaysia Federal`, any `classification_scheme` | `document-control-my.md` | Malaysia |
| any `governance_framework`, `classification_scheme: Arahan Keselamatan` | `document-control-my.md` | Malaysia |
