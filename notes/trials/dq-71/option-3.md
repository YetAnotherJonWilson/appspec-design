# DQ-71 option 3 trial — bind the existing `getSupporters` as-is

**Trial worktree:** `../appspec-wizard-trials/dq71-opt3` (branch `trial/dq71-opt3`, based on
`84ed98a`, trial commit `da9a8b2`). **Outcome in one line: the app emitted for the first
time, with zero engine changes and zero rejections — and the emitted document contains a
method whose description contradicts one of the requirements bound to it, with nothing
anywhere flagging that.**

The story from scratch: on the Demand board, similar requests can be merged — the smaller
request's owner points their record's `mergedInto` link at the surviving request. The
co-spec says a request's page then counts the merged-in requests' supporters too, so demand
does not vanish when duplicates consolidate. The engine walled at the question "which query
serves that count?" because no answer could honestly say "follow the `mergedInto` link".
Option 3 says: don't say it. Pick the query that already exists for the plain supporter
count (`getSupporters`), whose own description says it returns supports "pointing at the
given request", and let the count silently mean more than that.

## 1. Option tried

The entry, verbatim (DQ-71, option 3):

> **Bind the existing `getSupporters` as-is.** No new method; the count silently means
> more than the method's description says. The quietest and the most misleading — a
> stale description with no door to revise it (T16's fill is `input`-only).

**Literal reading taken:** at the wall step (the method question for r12, the
merge-crossing count), answer with the bind-existing arm — `{"arm":"existing",
"methodId":"m-get-supporters"}` — and nothing else. No new method node, no description
edit (the flow offers no way to make one — confirmed below), no engine change, no
prose-carrying workaround. Then drive on.

**Alternatives not tried:** the option itself is fully specified; it leaves no latitude at
the wall step. The latitude in this trial was all in the *continuation* past the wall
(where the merged-marking control lives, whether an ask drills down) — those readings are
listed in section 4 and are shared territory for any option's trial, not variants of
option 3.

## 2. Change made

`git diff --stat` on the trial branch:

```
docs/proposed-flow-DQ-71-option-3.md |   75 +
sessions/drive-trial-3.sh            |   24 +
sessions/trial-24-opt3.appspec.json  |  675 ++++
sessions/trial-24-opt3.json          | 6139 ++++++++
```

**No file under `src/` changed.** The mechanism in plain English: nothing was built,
because nothing needed building — the bind-existing arm already accepts any prior method
with no check that the method's description matches the requirement being bound. The
engine wrote the requirement→method edge (`r12.methodIds = ["m-get-supporters"]`), created
no node, revised no prose, and moved on.

**Ripple list: empty.** Zero other rules or templates touched. That absence is itself the
primary finding: option 3 is not a change to the system — it is a description of what the
system already permits. The wall existed only because the driver refused to pick a
misleading answer; the engine never would have stopped anyone.

## 3. Typecheck / tests

- `npm run typecheck` — clean.
- `npm test` — **172/172 passed, 24 files**, no failures. No replay encodes the old rule
  because there is no old rule to encode: no behavior changed.

## 4. Re-drive

**Outcome: `emitted`** — the first emission for example #24 (both prior sessions walled).

- Session file: `/Users/jonwilson/atprotospace/app-builder/appspec-wizard-trials/dq71-opt3/sessions/trial-24-opt3.json`
  (163 transcript entries: 159 questions, 4 events, **0 rejected payloads**); emitted
  document at `.../sessions/trial-24-opt3.appspec.json`.
- Steps 1–129: the original transcript's answers replayed with the floor checked before
  every answer (`sessions/replay-from-transcript.ts`) — floor matched at every step.
- Step 130 (the wall spot, method question for r12): `{"arm":"existing",
  "methodId":"m-get-supporters"}` — **accepted without comment**.
- Steps 131–163 (the rounds the original run never reached): round 3's components formed
  and placed — the ask form (request page), the asks list (my-requests page), the
  merged-marking joined into the my-requests list, r12 joined into the existing supporters
  list (both joins re-opened their component's realization question, re-confirmed as
  lists); round 4 in full — the `Settings` singleton (`defaultKind`
  enum), the settings form, the settings page, the menu re-offer appending it; the
  generation gate surfaced **no items** (clean graph); `finish` emitted. Final document:
  4 answers, 14 requirements, 6 data types, 4 methods, 12 components, 4 views.
- **Pressure points:** 1 (merge count) — crossed, this option; 2 (asks read) — already
  cleared by the ratified DQ-68 form at step 129; 3 (board filter) and 5 (grant purpose)
  — stayed in description prose, as the first run found; 4 (conditional fields) — nothing
  asked, as hoped; 6 (session two, the add-a-kind evolution wall) — **not attempted**:
  the method stops at emission, and session two needs its own run against this emitted
  document.
- **No new wall.** Nothing to quote.
- **The DQ-70 spot, reached and noted (not resolved):** round 4's "the setting drives the
  board" wire. Followed the engine as it stands: the grouping answer's wire arm named the
  **do-data** settings form as the input end, the engine accepted it, and the follow-up
  wrote `c-settings-form.parameterizes = "c-board"`. The flow prose still says a wire's
  input end is a `do-ui` input; the mismatch DQ-70 records is reproduced exactly — this
  trial took the engine's side, so the emitted document embeds one side of an open
  decision.
- **Co-spec gaps / interpretive readings (recorded, not invented):**
  1. *Where the owner marks their request merged* — the co-spec's view list never says.
     Joined it into the my-requests list, following the first run's own recorded reading
     for mark-fulfilled (the same species: edit a field on my own request). A different
     trial could defensibly give it its own form.
  2. *Does selecting an ask open anything?* — co-spec silent; declined the drill-down.
     Arguable the other way: a merge ask names the asker's own request, which the owner
     might want to view before acting.
  3. *Order of components within a page* — the co-spec lists contents, not order;
     driver-chosen.

## 5. What a real builder would see

- **At the wall screen: one click, zero friction, no warning.** The method question's
  choice list shows method *names* only — `getSupporters`, never its description. The
  builder cannot see the sentence they are about to contradict at the moment they
  contradict it. Under option 3 the misleading answer is also the *easiest* answer on the
  screen.
- **In the emitted document: a quiet contradiction.** `m-get-supporters` says "The Support
  records pointing at the given request … the count is the list's length." Its bound
  requirement r12 says "the supporter count and list include the supporters of any request
  merged into it." Both sentences sit in the same document; nothing links them as being in
  tension. A generator (hypothetically — none exists) implementing the method from its
  description builds the plain count, and r12 is then satisfied by nothing, silently. This
  is DQ-44's "honest plumbing, dishonest map" in its purest form: the map now actively
  *misstates* the plumbing rather than merely omitting it.
- **The only structural traces of the merge-crossing:** `dt-request` appears in r12's
  bound types and, via the join, in the supporters component's bindings. A careful reader
  might ask "why does a supporters list bind Request?" — but nothing in the document
  answers, and the method the component binds says the answer is "it doesn't need to".
- **The "no door" cost is real and visible.** Nothing in the continuation ever offered a
  way to revise the method's description: the revisit-method event fills an empty `input`
  slot only. A builder who *noticed* the staleness mid-session could not fix it without
  abandoning the binding.
- **Would a builder who knew nothing of the flow understand what happened?** Yes —
  dangerously well. Every screen reads naturally, the app emits, and the resulting
  document looks complete. The illegibility is deferred entirely to whoever later reads or
  implements the document; the person best placed to catch it (the builder, at the
  question) is shown nothing.
- Incidental screen notes: the menu re-offer appended the settings page as an item with no
  label (the two original items carry labels); the add-a-field choice list now includes
  "reference to Request" etc., so the first run's finding 4 (no in-app reference choice)
  is fixed on this base.

## 6. Consultations

Free and unlogged: `driving.md`, the answer-shape catalog (`replay-authoring.md`
§ Answer shapes), the trial session file, the original session file / `drive.sh` /
`replay-from-transcript.ts` (the replay source and harness).

Pre-run grounding, per the trial method (before any floor was taken): the DQ-71 and DQ-70
queue entries, the #24 co-spec and both run records, `notes/wizard-flow.md` § T16,
`src/engine/worklist.ts` header comment, `src/templates/t16-method.ts`.

Logged, during the drive:

1. **`src/templates/t15-group.ts`** — read before answering the grouping questions for the
   two joins, to confirm that a joins-only answer (`groups: []` plus `joins`) is legal and
   what a join copies onto the component. **Legibility finding:** the catalog documents
   the join arm but never says whether `groups` may be empty; a real builder has a UI
   here, so the gap is driver-side, but the catalog line could say it in four words.
2. **The original session transcript** (free as harness, noted for completeness) — mined
   for the exact answer shapes of the topology, origin, and enum-values questions, reused
   verbatim for the Settings type.

## 7. Propagation drafted

`/Users/jonwilson/atprotospace/app-builder/appspec-wizard-trials/dq71-opt3/docs/proposed-flow-DQ-71-option-3.md`
— replacement prose for two spots in `notes/wizard-flow.md` § T16: a new intro paragraph
naming the parameter-relative lens and ruling it onto the bind-existing arm with the
requirement description as its only carrier, and a rewritten bind-existing arm paragraph
that states the accepted trade ("the method's description may understate what its bound
requirements ask of it; the honest reading of a method's corpus is its description
together with its bound requirements' descriptions"). Also needed if ratified:
**nothing in `schema/v0.md`** (no shape changes); a `decisions.md` entry that cites DQ-44
explicitly as the property knowingly traded away for this whole read class (reply counts
including quote-replies, attendance including sub-events, likes including reposts');
one sentence on the wizard repo's catalog line for the bind-existing arm.

## 8. Honest assessment of this trial's limits

- **It cannot price the alternatives.** Options 1, 2, and 4 were not run here; whether
  the contradiction this option embeds is worse than a new grammar (option 1) or a
  prose-described new method (option 2) is exactly the comparison this report must not
  make.
- **The cost is invisible to every instrument this trial has.** Emission, typecheck,
  tests, and the gate all pass; the damage lands on a document *reader* or a generator,
  and no generator exists to demonstrate the mis-build — that consequence is argued, not
  observed.
- **One app, one lens.** The DQ-71 "at stake" class (any count that crosses a
  relationship) is untested beyond this single supporter count; whether bind-existing
  even *exists* as an option for such reads in other apps (there may be no
  same-return-type method to bind) was not probed.
- **Session two untested.** The co-spec's second session (add a fourth kind, expected
  evolution wall) needs this emitted document as its input and was out of this trial's
  scope; the emitted document's fitness for re-entry is unverified.
- **The continuation embeds judgment calls.** The DQ-70 wire was drawn the engine's way,
  and the merged-marking placement followed a precedent rather than a co-spec sentence; a
  differently-driven continuation would emit a slightly different document around the
  same option-3 core.
- **Legibility is read by a driver, not a builder.** The "one click, no warning" reading
  is inference from the screens as presented; no naive person actually sat the interview.
