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

### DQ-79 — The sentences a person sees when an answer check fails

- **Raised by:** task 18 (`tasks/18-engine-answer-checks.md`) — 2026-11-26
- **Status:** queued
- **Maps to:** a new question; `builder/ui-spec.md` § 3 item 8, and `notes/wizard-flow.md`
  where it gives a refusal's sentence (T1 "Name already in use", T9 "Names the wizard
  keeps").
- **What the run hit:** each record of a refused answer carries one sentence for a person.
  The task gave the wording of one, T9's kept names. The rest were written by the worker and
  are ruled nowhere: "The answer is missing “name”.", "“fit” must be one of: core, ….",
  "“required” must be true or false.", "“name” must be text.", "“id” must not be empty.",
  "“maxSize” must be a number.", "“inputs” must be a list.", "“nav” must be a set of named
  values.", "Each entry of “values” must be text.", "There is no data type with the id
  “dt-x”.", "The answer must be a set of named values." An empty name uses the flow's T1
  sentence, "A name needs at least one letter or digit." In `../appspec-wizard`:
  `src/engine/answer-checks.ts` lines 55 to 187.
- **Options:**
  - The flow gives each kind of check its sentence, and the engine is brought to match.
  - These stand as draft sentences, marked as such, until the UI task that first shows one.
  - Other: some are ruled now (those a person can reach from the UI) and the rest stand.
- **At stake:** these sentences name the answer's keys (`fit`, `required`), which a person
  using the UI never sees; a person typing into a box can reach the empty-name sentence and,
  through a stale choice, the "There is no … with the id" one. An agent driving the engine
  from the command line reads all of them.
- **What would resolve it / what the run needs to proceed:** a ruling on which sentences the
  flow words, and their words, or that they stand as drafts.
- **Blocks:** nothing running. Any later UI task whose Work shows a refused answer's sentence
  under a box waits for this.
