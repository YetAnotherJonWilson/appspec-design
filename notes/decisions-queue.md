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

### DQ-72 — Do the rules `## Shape` states without a starting point hold for a document still being worked on, or only for the finished one?

- **Raised by:** task 08 (the worker's reservation) — 2026-11-24
- **Status:** queued
- **Maps to:** a new question. Source: `tasks/08-validity-and-name-rule-in-the-documents.md`; `schema/v0.md` § Validity, "The working document", rules 20 and 27 (lines 1200 and 1213 on branch `task/08`); `builder/ui-spec.md` § 3 item 8.
- **What the run hit:** task 08 collected the rules `## Shape` states into one numbered list that a document must pass while it is being worked on. Two of them are unmet for a stretch of every ordinary interview. A component "carries exactly one of the three" realizations (`componentType`, `inlayComponentRef`, `contentNodes`), yet a component is formed at T15 and gets its realization at T12, so it has none in between. A data type's `mergeIdentity` is "required iff" the app writes the type and a read draws it from beyond the person's own repo, yet it is set at T14, after that read is declared; `## Shape` itself says "Emission refuses a document whose written, client-merged type has none", and the engine reports the missing value as an unfinished item today. The worker left both in the working list, worded as `## Shape` words them.
- **Options:**
  - Keep both in the working list as written. Costs: the check of the whole document (the validator, task 09), run after every answer, would refuse the document between T15 and T12 and between the read's declaration and T14, unless the engine treats those rules specially.
  - Move both to "The finished AppSpec" (task 10 fills that subsection). Costs: the working list no longer matches `## Shape` line for line, and each becomes an unfinished item with a record and a sentence; task 10 already lists a missing `mergeIdentity` as one of its four.
  - Keep both in the working list with a "once set" condition (at most one realization while working; exactly one when finished). Costs: each rule is stated twice, in two strengths, and `## Shape` gives that wording for neither.
- **At stake:** whether the engine refuses ordinary answers part-way through an interview, and what the list of unfinished items contains. The same answer applies to any other rule in the list that the interview meets only later.
- **What would resolve it / what the run needs to proceed:** a ruling on which list each of the two rules belongs to, and whether that reading extends to the other conditional rules (rules 21 to 31).
- **Blocks:** task 09 (its validator holds every numbered rule of the working list) and task 10 (it writes the finished document's list).

### DQ-73 — Which conditions of `## Shape` outside § 3 item 8's six kinds does the check of the whole document hold?

- **Raised by:** task 08 (the reviewer, on reading the list against `## Shape`) — 2026-11-24
- **Status:** queued
- **Maps to:** a new question. Source: `tasks/08-validity-and-name-rule-in-the-documents.md`; `schema/v0.md` § Validity, "The working document" (line 1167 onward on branch `task/08`); `builder/ui-spec.md` § 3 item 8.
- **What the run hit:** § 3 item 8 names six kinds of rule, and task 08 asked for every rule of those kinds. `## Shape` also states conditions that fit none of the six. The worker listed some under the nearest kind (a navigation component's `componentType` equal to its `navControlType`; exactly one realization; `rowFacet` and `orderBy` never on a derived read; where `openDescription` is legal). Others appear in no rule: "Max one menu per app" (the comment on `nav` `items`, `schema/v0.md` line 847); a component's `inputs` allowed "on any realization but composed content" (line 974); a data type's `origin` "meaningful ONLY on owned types (source:"new")" (line 232). Task 08's checklist asked for none of the three, so the task passed without them.
- **Options:**
  - The six kinds are the whole list: conditions outside them are not checked on the whole document, and the ones the worker filed under a nearest kind come out. Costs: a document can break a condition `## Shape` states and still pass.
  - Every condition `## Shape` states on the document is in the list: a seventh kind is added and the three missing ones go in. Costs: § 3 item 8's sentence naming six kinds needs amending, and the list has to be read against `## Shape` again for others of the same sort.
  - Keep what the worker listed and leave the rest out until an example needs them. Costs: the line between listed and unlisted is where the checklist happened to fall.
- **At stake:** what the engine's check refuses, and whether `schema/v0.md` § Validity can be read as the full statement of what a valid document is.
- **What would resolve it / what the run needs to proceed:** a ruling on whether the list is bounded by the six kinds or by `## Shape`, and, if the latter, a task to complete it.
- **Blocks:** task 09 (it writes one check per numbered rule).
