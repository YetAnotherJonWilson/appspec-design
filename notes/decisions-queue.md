# Decisions Queue

The inbox for Red items surfaced during block-on-Red runs: decisions *awaiting the user's
judgment*, laid out with context but not made. Nothing leaves this queue except by the user:
the conclusion is promoted into `notes/decisions.md` (the ratified log, index at its top) and
`notes/open-questions.md` is updated; the entry is marked `promoted` or `dropped` and moved
verbatim to `archive/decisions-queue-resolved.md`. This file holds only what is open. The
triage bar (what counts as Red) is in `.claude/agents/wizard-interviewer.md`.

## Entry format

```
### DQ-N — <one-line decision/question>

- **Raised by:** example #NN (or: slate co-spec / task NN) — <date>
- **Status:** queued | under-review | promoted → decisions.md <date> | dropped
- **Maps to:** OQ_ / P_ / a new question (and the example's pre-identified block item)
- **What the run hit:** the concrete spot in the flow where the choice arose.
- **Options:** each candidate with its trade-off / what it costs downstream. Lay them out;
  do not recommend one. Cite any existing tentative lean as *lean, not decided*.
- **At stake:** what choosing wrong would lose, and what else the choice ripples into.
- **What would resolve it / what the run needs to proceed.**
- **Blocks:** which example branches are parked until this is ratified.
```

Keep entries self-contained — the user should be able to decide from the entry plus the
linked OQ/P, without replaying the run. Number the next entry one past the highest DQ in
`archive/decisions-queue-resolved.md`.

## Queue

_Empty (2026-09-04) — DQ-69 and DQ-70 were ruled together and promoted; the next Red is whatever the typed-inputs landing or the next driven run raises._
