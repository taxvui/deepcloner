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

- `ev-8bbe4d3e6489` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-3082da63364a` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-e6824fbb5f25` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-1f6cda15f324` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-88c85e192e6f` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-31b163891ce4` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-99bac7fd6d74` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-362be5462fbb` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-6fdac99f5850` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-c58b1ef10d42` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
- `ev-6457207c5d1e` (`VERIFIED`, score `1.00`): direct=0.4, corrob=0.25, ctx=0.2, prov=0.15, partialPen=0.0, conflictPen=0.0
