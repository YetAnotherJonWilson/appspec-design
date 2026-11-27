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

### DQ-78 — Whether a question checks an answer's value when the choices offered are not the values the answer carries

- **Raised by:** task 18 (`tasks/18-engine-answer-checks.md`) — 2026-11-26
- **Status:** queued
- **Maps to:** a new question; `builder/ui-spec.md` § 3 item 8 ("a choice is one of the
  choices offered"), and the Options and answer of each question named below in
  `notes/wizard-flow.md`.
- **What the run hit:** in 16 of the 26 questions the engine offers one set of words and the
  answer carries another: T3, T6, T7, T9, T9-enum, T9-media, T10, T11, T12, T13, T14, T15,
  T16, T17, T19, T20. T7 offers `"yes"` and `"no"` and its answer carries a true-or-false
  `several`; T19 offers phrases such as "build it" and its answer carries `subject` and
  `action`. Task 18's Must not said to write no check for such a value, so on branch
  `task/18` those values are checked only for being there:
  `{"subject":"component","action":"zap"}` at T19 and `{"storage":"zzz"}` at T9-media are
  accepted by the answer check. Only T0, T1 and T3.5 check a choice against the choices
  offered. In `../appspec-wizard`: `src/templates/t19-generation-gate.ts` line 76, and the
  comment above `checks` in each of the 16. `docs/driving.md` on the branch says every
  question checks that "a choice is one of those offered", which reads wider than what the
  16 do.
- **Options:**
  - Offer the answer's values as the choices, as T0 does. The check of § 3 item 8 then
    applies as written; it changes the choices of 16 questions, which the flow words and
    which the UI shows as labels, so each needs its label kept somewhere else.
  - Check against the answer type's values and leave the offered words alone. No question's
    words change; the check is then against a list the question does not offer, which § 3
    item 8 does not describe.
  - Leave as is. A wrong value in these 16 is caught, if at all, by the question as it
    writes or by the check of the whole document, and its record may not be about the
    answer.
- **At stake:** whether a wrong value sent to one of these questions is refused with a
  record the UI can show under the box. The choice also sets what task 12 changes, since its
  Scope names task 18's answer checks, and what the sentence in `docs/driving.md` should say.
- **What would resolve it / what the run needs to proceed:** one ruling on which of the
  three holds, for all 16 or question by question.
- **Blocks:** nothing running. Task 12, and any later task whose Work names the choices or
  the answer values of one of the 16 questions, waits for this.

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
