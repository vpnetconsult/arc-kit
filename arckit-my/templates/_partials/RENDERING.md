# ArcKit Template Rendering Rules (Malaysia overlay)

When a template contains the marker `<!-- DOC-CONTROL-HEADER -->`, the command that reads the template MUST resolve the marker to the contents of one of the partials in this directory before writing the artefact to disk:

1. **Read the user's plugin userConfig** for `governance_framework` and `classification_scheme`.
2. **Choose the partial**:
   - If `governance_framework` is `Malaysia Federal` OR `classification_scheme` is `Arahan Keselamatan` → use `document-control-my.md`.
   - Otherwise → use `document-control-uk.md`.
3. **Inline the chosen partial's contents** at the marker location, applying the standard `${user_config.organisation_name}` and `${user_config.default_classification}` substitutions.
4. **Remove the `<!-- DOC-CONTROL-HEADER -->` marker line and its descriptive comment** from the final output.
5. **Populate the Malaysia-specific fields** (Public Sector Entity, Instrument cited, MyGovCloud placement, NCII sector) from upstream artefacts where available, or leave the `[PENDING — ...]` placeholder for the architect to fill.

The marker comment is informational only; it does not appear in any rendered artefact.

## Quick reference

| User config | Partial used | Malaysia block |
|---|---|---|
| `governance_framework: UK Gov` / `Generic`, `classification_scheme` other than `Arahan Keselamatan` | `document-control-uk.md` | omitted |
| `governance_framework: Malaysia Federal`, any `classification_scheme` | `document-control-my.md` | included |
| any `governance_framework`, `classification_scheme: Arahan Keselamatan` | `document-control-my.md` | included |
