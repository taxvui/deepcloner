# DeepCloner Confidence Audit Report

Confidence is computed deterministically via an auditable additive rubric (never arbitrary percentages):

```json
{
  "directObservation": 0.4,
  "multiSignalCorroboration": 0.25,
  "contextMatch": 0.2,
  "provenanceValid": 0.15,
  "partialCapturePenalty": -0.15,
  "conflictPenalty": -0.35
}
```

- `INFERRED` records are strictly capped at `0.65` and require an `inferenceExplanation`.
- `CONFLICTED` records apply `conflictPenalty` when corroborating sources disagree.
- `UNKNOWN` records carry `0.00` confidence when no direct evidence or artifact exists.

## Per-Record Audit

- `ev-0add8154dab0` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-135d0b8c7e45` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-fbf08ad8efda` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-d585a6ac5ea9` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-7fec4f375745` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-3f61ba20f9cb` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-a2d3dba0b44d` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-8ea64a3add8f` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-5e3081f3fdfe` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-844a43ddef62` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-00b680dc3b33` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-78e6ae173e83` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-3f8893d4f96a` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-1e396fbafe7f` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-a040f3adaf4e` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-a54ea593b557` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-c73894342f29` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
