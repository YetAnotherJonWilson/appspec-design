# DQ-68 — trial of option 2: keep the scope field-only; serve "the asks aimed at my requests" as a `computed` derivation over Ask and Request

Trialist worktree: `/Users/jonwilson/atprotospace/app-builder/appspec-wizard-trials/dq68-opt2`
(branch `trial/dq68-opt2`, commit `88de1ce` "trial: DQ-68 option 2"). Date: 2026-08-29.
No recommendation and no ranking against the other options — this file reports what happened
when option 2, and only option 2, was tried.

**The story from scratch.** The Demand board (example #24) lets people post a *request* ("comedian
X should come to Minneapolis") and lets others *join* it. Someone can also *ask* a request's owner
for something — to merge a similar request into theirs, or to hand over ownership. An ask is a
small `Ask` record in the asker's own repo pointing at the target request. The owner has to *see
the asks aimed at their own requests* — that read is the only way an owner ever sees an ask. The
wizard's method question (T16, the step where the builder describes the server-side query) offers
a "scope" for aggregations: "keep only the records whose author (or a field) is one of the values of
a field in one of your own collections." That grammar can match *values of a field*; here the thing
to match is *the caller's own Request records themselves*, and no field of Request holds a record's
own identity. The first driven session walled there (step 129). Option 2 says: leave the scope
grammar alone, and instead declare this read as a **derivation** (`served: "computed"`) that reads
over both types (`derivesFrom: [dt-ask, dt-request]`), with the actual rule written in the method's
free-text description.

## 1. Option tried

Quoted from `notes/decisions-queue.md`, DQ-68, option 2:

> **Keep `in` field-only; serve the read as `computed` with `derivesFrom: [dt-ask, dt-request]`.**
> No grammar change. Costs: it declares a plain collect as a derivation — the exact reading
> DQ-67 rejected for #22 ("a query that returns existing records unchanged but fewer of them is
> still an aggregation"); a future developer reading `computed` would be misled; the read leaves
> the A7 aggregation axis. Ripple: reopens DQ-67's point 2.

Plus the launching brief's gloss: "the lens stated in the method description."

**Literal reading taken.** At the walled question (T16 for r13, *see the asks aimed at my
requests*), answer the authoring arm with `served: "computed"`, `returns: {dt-ask, list}`, no
`input` (the subject is whoever is asking), no `scope`, `derivesFrom: ["dt-ask", "dt-request"]`, and
a description that states the rule in words ("every Ask record across everyone's repos whose
`request` reference points at one of the caller's own Request records — matched by record
identity"). Every earlier answer of the original transcript is replayed verbatim, including the
T6 read-serving answer for r13 (`readServing: "aggregated"` — "gathered across everyone").

**Alternatives not tried.**
- Answering r13's T6 read-serving question as *worked out by the app* (`readServing: "derived"`)
  instead of *gathered across everyone*, to match the `computed` declaration. The engine keeps
  `readServing` only as a routing choice (it is never written to the document and T16 does not
  cross-check it), so the emitted document would be identical; the difference would show only in
  the transcript and — briefly — in the scope choice list's headers (a "derived" declaration also
  sorts the type under *Shared* while its method question is pending).
- Applying option 2's logic to the *second* pressure point (the supporter count following
  `mergedInto`, r12): that read was answered as an aggregation (see § 4), not as `computed`.
- Adding engine validation that `derivesFrom` ids name modeled types (see § 2, ripple).

## 2. Change made

`git diff --stat` between the branch's base (`0ca910a`) and the trial commit, engine source only:

```
src/templates/t16-method.ts | 3 ++-   (2 insertions, 1 deletion)
```

(The commit also adds the propagation draft `docs/proposed-flow-DQ-68-option-2.md`, the copied
original transcript, the trial's session and emitted document, and six helper scripts named
`*-trial-2.*` — no other engine source changed.)

**Mechanism, in plain English.** Option 2 needs **no engine change** to be answerable: the
method question already accepts `served: "computed"` with a `derivesFrom` list and a free-text
description, and the engine does not check what `derivesFrom` names. The one edit made is to the
*text the builder sees*: a sentence appended to T16's guidance line telling the builder that when
the match is against the caller's own records themselves (not a field's values), the scope cannot
say it, and the read should be served as a derivation over the two types with the rule stated in
the description — plus a matching note in the template's notes list. Without that sentence the
screen is identical to the one the original driver walled on; the option's effect at the screen
is nil unless the guidance names the route. No refusal was met: the engine accepted the payload
first time, and nothing had to be changed for it to be accepted.

The appended guidance sentence, verbatim:

> If what must match is the caller's own RECORDS THEMSELVES rather than the values of one of
> their fields (records whose reference points at one of the caller's own records), the scope
> cannot say it: serve the read as a derivation (served: computed), name the types it reads over
> (derivesFrom — the gathered type and the caller's collection), and state the lens in the
> description.

**Ripple list** (every other rule touched or that showed a side effect):
1. *None touched in code beyond T16's guidance/notes.* No type, schema, worklist, or test changed.
2. *Scope-choice headers (OQ9(b) sort) shift under this option.* At the very next method
   question (r12's), `dt-ask`'s fields moved from *Shared collections* to *Your own collections*,
   because the sort counts a type as communal only when an **appview** method returns it or an
   aggregated/derived read over it is pending. A `computed` method does not count. So under
   option 2 the Ask type — a pool everyone contributes to — is labeled as a list each person
   keeps for themself. A sort, not a filter, so nothing was blocked; but it is a mislabel this
   option creates.
3. *`derivesFrom` is unvalidated.* The engine accepts any strings in `derivesFrom` (no check that
   they name modeled types — the DQ-60 no-forward-reference rule is applied to `input` and
   `scope.in`, not here). Under option 2 the lens's structural half rides that unchecked slot.
   Not changed in this trial; noted as the minimal engine change ratification would want.
4. *The A7 `topology:appview` axis*: the asks read does not tick it (only `served:"appview"`
   does). In this app three other methods (`getBoard`, `getSupporters`, `getUpdates`) are
   appview, so the document's axis reading is unchanged; in an app whose *only* aggregation was
   record-identity-scoped, the axis would go untouched.

## 3. Typecheck / tests

- `npm run typecheck`: clean (before and after the edit).
- `npm test`: **24 files, 171 tests, 171 passed, 0 failed** — identical to the baseline before
  the edit. No replay encodes T16's guidance text, so the wording change disturbed nothing. No
  new test was added (the option asks for no engine behavior that a test could pin).

## 4. Re-drive

**Outcome: `emitted`.** Session file: `sessions/trial-24.json` in the worktree; emitted document
`sessions/trial-24.appspec.json`. 160 transcript entries: 156 questions, 4 user events
(`new-line-of-thought` ×2 replayed, `new-line-of-thought` ×1 new for round 4,
`request-generation` ×1), **0 rejected payloads**, no wall. The generation gate surfaced no
items (`holes: []`), and `finish` emitted.

**Method.** `sessions/replay-trial-2.py` replays the original transcript's 128 answers and 2
events in order, checking the floor (template id + target) before every answer — the `drive.sh`
discipline — and stops before the wall entry. The floor at that point was the same T16/r13
question, with the new guidance sentence. From there, every answer came from the co-spec via the
floor-checked helpers (`ans-trial-2.py`, `drive-loop-trial-2.py`, `seq-trial-2.py`), each of
which reads the floor and refuses to answer a mismatched question.

**What the emitted document holds.** 4 answers, 14 requirements, 6 data types (Request, Support,
Update, OwnershipGrant, Ask, Settings), 4 methods, 12 components, 4 views (board, request page,
my requests, settings) plus a three-item menu. The new method:

```
m-get-asks-for-my-requests  served: computed  returns: Ask (list)  input: none
  derivesFrom: [dt-ask, dt-request]  scope: none
  description: "The asks aimed at the caller's own requests: every Ask record across everyone's
  repos whose 'request' reference points at one of the caller's own Request records — matched
  by record identity (the caller's Request collection as a set of records, not a field's
  values), which is why this is declared a derivation over Ask and Request rather than a scoped
  aggregation. …"
```

**Rounds and pressure points reached** (numbering from the co-spec):

- **Round 3 completed** (steps 129–139). The asks read (r13) was bound to the new method; the
  merge-count read (r12) was bound; the round's four requirements were grouped (an ask form on
  the request page; an *asks aimed at my requests* list on the my-requests page; *mark as
  merged* joined into the existing my-requests list, mirroring the original run's reading that
  mark-fulfilled lives there; the merged-supporters read joined into the existing supporters
  list) and placed. The two joins re-asked the realization question for the joined components
  (the DQ-53 cost), re-confirmed as lists. The drill-down question fired only for the new asks
  list (answered *nothing* — the owner acts by hand); it did not re-fire for the joined lists.
  No menu re-offer — no new top-level page.
- **Pressure point 1 — the supporter count following `mergedInto` (r12): reached, not a wall,
  a fit finding.** The method question for r12 fired right after r13's. The engine offered
  nothing that names "follow the `mergedInto` link": the scope is caller-relative and this read
  is *parameter*-relative (which request), and every parameter-matching condition in this app
  already lives only in prose (`getSupporters`'s own "pointing at the given request" is
  description text). Three legal answers existed — bind the existing `getSupporters`; author a
  second appview method with the link-following in its description; or, by option 2's own
  logic, `computed` over Support and Request. The driver bound the **existing** `getSupporters`
  (`{arm:"existing"}`): r4 and r12 describe one query, and the bind-existing arm is for exactly
  "a repeat serving." Cost: `getSupporters`'s description still says "pointing at the given
  request" and there is no door to revise a method's description (the revisit event fills an
  empty `input` only), so the merge-following lives solely in r12's requirement text. A generator
  building from the method's description alone would not follow the link. Whether that is a
  wall-grade honesty gap or a description-revision gap is a reading the co-spec does not settle;
  it is reported here, not resolved. The alternative answers were not tried.
- **Pressure point 3 — filtering the board by kind:** unchanged from the original run
  (description prose on `getBoard`). But see round 4: the default-kind preference now reaches the
  board through a real edge.
- **Round 4 completed** (steps 140–159). Intent a4 ("The app remembers which kind I want to see
  first") → one do-data requirement (r14, kept as one) → a new `Settings` type answered as
  **not several** (`cardinality: singleton`, single-writer, manual origin) with one required enum
  field `defaultKind` (performer / app / product) → a settings form component → a new `settings`
  page → the menu re-offered with the settings page appended (accepted with the label
  "Settings"). This is the co-spec's decision 10 (the DQ-32 shape) exactly.
- **The DQ-32 `parameterizes` edge was drawn — through a door the flow prose reserves for
  something else.** At the grouping question for r14, the driver answered the *wire* arm
  (`wire: {inputComponentId: "c-settings"}`) because the co-spec's provisional sketch names the
  default-kind preference as driving the board (the DQ-32 edge). The engine accepted it, queued
  the species-B drill question at the settings form ("which read does it drive?"), and the answer
  `{species:"input-to-read", readComponentId:"c-board"}` wrote `c-settings.parameterizes =
  c-board`. The flow prose (T11 species B, T15's wire arm, DQ-62) describes that edge's input end
  as a **do-ui input**; the settings form is **do-data** (it writes a record). The engine does not
  enforce the distinction. #8's fixture drew no such edge. This is a finding independent of
  DQ-68 — any option that reached round 4 would meet it — recorded here because this trial is the
  first to reach it: either the edge is legitimate for a persisted setting (DQ-32's "where a
  setting actually drives a read, the existing `parameterizes` edge covers it") and the prose
  should say so, or the engine should refuse a do-data wire.
- **Generation gate and emission: reached.** `request-generation` surfaced nothing; `finish`
  emitted.
- **Not reached / not tested:** session two (adding a fourth kind — needs the emitted document,
  which now exists; out of this trial's brief).

**New walls:** none. **Co-spec gaps hit:** none that stopped a round. Two interpretive readings
were needed and are recorded rather than invented: (a) where *mark a request as merged* lives —
joined into the my-requests list, following the original run's reading 4 for mark-fulfilled; (b)
existing-vs-new method for r12 (above). Both are places a co-spec sentence would remove a driver
judgment.

## 5. What a real builder would see

At the walled screen, under option 2, **the question is the same question**: same prompt, same
`served: appview / computed / unset` choice, same twenty-odd `scope in:` entries under the same
two headers (with Request still sorted under *Shared*). The only difference is one more sentence
in the guidance text, saying: if you need to match your own records themselves, pick *computed*,
name both types, and write the rule in the description. A builder who knew nothing of the flow
would read "aggregation across everyone, or a derivation," look at what they want (the same Ask
records, fewer of them), and — if they read the guidance to the end — be told to call it a
derivation. They would probably follow the instruction; they would not understand *why* a query
that returns records unchanged is "a derivation," because the same guidance's first sentences and
the prompt still describe scoping as the way to keep fewer records. The screen thus asks the
builder to hold two ideas that pull against each other: "keeping fewer records is a scope, not a
derivation" and "keeping fewer records by identity is a derivation." Nothing re-fires, moves, or
appears later; the relation itself (which field points at which collection) is never captured as
data — it is a sentence the builder writes and a generator must read.

One screen later, at the next method question, the builder would see Ask's fields under *Your
own collections* (they had been under *Shared*) — a silent re-sort caused by the answer just
given, with no explanation on screen.

In round 4, a builder would be asked the grouping question's four choices for the settings form
and could pick "keep it separate, and wire it," then be asked which read it drives. That reads
naturally for a setting ("it drives the board") even though the flow's own text says the wire is
for inputs, not forms.

## 6. Consultations (allowed, but logged)

Free and unlogged: `docs/driving.md`, the answer-shape catalog in `docs/replay-authoring.md`, the
session files, `sessions/drive.sh`, the co-spec and run record of #24.

Grounding reads required by the trial brief (not driving consultations): the DQ-68 entry;
`notes/wizard-flow.md` § T16; `src/engine/worklist.ts` header; `src/templates/t16-method.ts`.

Driving-time consultations, each a legibility note:
1. **At the round-4 grouping question (T15, r14)** — read `notes/wizard-flow.md` § T11 (the
   parameter edge's two species), `notes/decisions.md` § DQ-32, fixture
   `fixtures/08-interests-calendar.appspec.json`, and `src/engine/replay-08.test.ts` (the Settings
   round), to learn how a settings record that drives a read is meant to connect to it. The
   grouping question's four choices do not say whether a do-data form counts as a wireable
   input; the co-spec's provisional sketch names a `parameterizes` edge without saying which
   question draws it. Finding: #8 drew no edge; the prose says do-ui; the engine accepts do-data.
2. **Before answering r13's method question** — read `src/types/appspec.ts` (the `Method` and
   `AggregationScope` types) and grepped `src` for `derivesFrom` / `readServing` to confirm the
   engine neither validates `derivesFrom` nor records the T6 read-serving answer. Needed to state
   the option's engine footprint honestly (§ 2), not to answer the question.
3. **After the run** — read `notes/decisions.md` § DQ-67 (the ruling's point 2) and
   `schema/v0.md`'s `served` / `derivesFrom` / `scope` entries, to draft the propagation (§ 7).

## 7. Propagation drafted

`/Users/jonwilson/atprotospace/app-builder/appspec-wizard-trials/dq68-opt2/docs/proposed-flow-DQ-68-option-2.md`.

Replaces, in `notes/wizard-flow.md` § T16: the heading's parenthetical; the intro paragraph's
closing sentences ("Scoping is still collecting…"); the `served` bullet's DQ-67 sentence; an
appended sentence on the `derivesFrom` bullet; one added sentence on the `scope` bullet (in is
field-only, no "records themselves" entry); one clause in the "Engine is implementation" bullet.

Also needed if ratified: `schema/v0.md` comments on `served` (computed also marks a
record-identity caller selection), `derivesFrom` (a second meaning beside DQ-28's corpus), and
`scope` (the stopping point: `in` is field-only); `notes/decisions.md` — DQ-67's ruling point 2
is reopened, since its two stated grounds ("`derivesFrom` keeps its single DQ-28 meaning"; "a
future developer reading `computed` on a method that returns records verbatim would be misled")
are exactly what option 2 accepts, and the ruling would need to say how the record-identity case
differs from #22's, or that it does not and the cost is taken; `notes/open-questions.md` OQ9(a)
gets its answer (the grammar stays; the forcing example was routed around it). Optional engine
follow-up: validate `derivesFrom` against modeled types.

## 8. Honest assessment of this trial's limits

- **It tests answerability, not honesty.** The engine accepted option 2 without any code change
  because `computed + derivesFrom + description` was always a legal payload; the original driver
  declined it as a mis-declaration, not because it was refused. Whether calling this read a
  derivation is acceptable is a judgment this trial cannot make — it can only show that the
  document emits and what it looks like.
- **A generator was not run.** The claim that "a generator cannot build the read from the
  document" (DQ-67's point 2) is neither confirmed nor refuted here; the relation lives in
  description prose and `derivesFrom` names the two sides, and no tool consumed it.
- **The replay kept r13's T6 answer as "aggregated."** A builder following option 2 from the
  start might answer "worked out by the app" at T6; the document would be the same, but the
  choice-list headers at T16 would differ slightly, and this trial did not exercise that path.
- **Pressure point 1 was answered by driver judgment** (bind-existing) among three legal
  answers; the other two were not tried, and the stale-description cost is reported, not
  measured.
- **The round-4 wire finding is incidental to DQ-68** and would need its own trial or DQ to
  settle whether a do-data form may be a wire's input end.
- **Session two (add a fourth kind) was not started**; the emitted document now exists in the
  worktree for it, but that is outside this brief.
- **One trialist, one run, no fixture replay of the new document** — the emitted appspec was not
  turned into a committed fixture/replay, so nothing guards it against later engine changes.
