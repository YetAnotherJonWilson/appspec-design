# Digest — DQ-71 forward-form re-trial (example #24, the Demand board)

Evidence: `notes/trials/dq-71/forward-form.md`; worktree `../appspec-wizard-trials/dq71-forward`
(branch `trial/dq71-forward`, commit `48c7546`, off engine main `84ed98a`); its
`sessions/trial-24-dq71-forward.json` and `.appspec.json`; `docs/proposed-flow-DQ-71-forward.md`
there; the DQ-71 entry in `notes/decisions-queue.md`; `examples/apps/24-demand-sites.md`; the
2026-08-30 reports and comparison in this folder. Numbers below were re-checked against the
files and a fresh typecheck and test run, not copied from the report.

## 1. Outcome

**Emitted.** All four rounds of the app's first session expressed (rounds 3 and 4 had never been
reached before this decision's trials); session two (adding a fourth request kind to a finished
document, expected to wall) not attempted, now unblocked.

## 2. The story

The Demand board (example #24) lets people post requests ("comedian X should come to
Minneapolis") and lets others *join* a request to show demand; each join is a small Support
record in the joiner's own data store, pointing at the request. Two similar requests can be
*merged*, and since the co-spec amendment of 2026-08-30 both owners record it: the absorbed
request's owner sets `mergedInto`, and the absorbing request's owner adds the absorbed request
to a `mergedFrom` list. The surviving request's page must then count the absorbed request's
supporters too, following chains of merges, counting a link only when both owners recorded it,
one entry per person, computed fresh each time the page opens. On 2026-08-30 the wizard's
method question (T16) — where a server-side query is named, typed, and given its one caller
parameter — offered nothing that could say this, so the run declared a wall at step 130. This
trial built the slot in the direction the user ratified on 2026-09-02 (`inputFollows`: the
selected record follows its own links forward, through chains, with a required back-pointer,
deduplicated at read time), replayed the saved session's 129 accepted steps with the floor checked
at each, inserted two steps to add the new `mergedFrom` field while the Request type was still
being defined, and reached the method question at step 132, where one answer named
`getSupportersAcrossMerges` with `inputFollows: { field: "mergedFrom.request", transitive: true,
reciprocal: "mergedInto", dedupeBy: "author" }`. The remaining questions — grouping the ask form,
the asks list, and the merge-crossing count into components (T15), realizing them (T12), placing
them (T20), then the fourth line of thought for the remembered default kind (a Settings singleton
wired to the board), and the re-offered menu (T10) — were answered from the co-spec, the
generation request surfaced nothing, and the document emitted at step 164.

## 3. What got expressed

4 answers, 14 requirements, 6 data types, 5 methods (`getBoard`, `getSupporters`, `getUpdates`,
`getAsksForMyRequests`, `getSupportersAcrossMerges`), 12 components, 4 views (board, request
page, my requests, settings), a three-item menu landing on the board. Pressure points: 1 (the
merge count) expressed in vocabulary — this trial's subject; 2 (asks aimed at my requests)
cleared at step 131 by the ratified DQ-68 form, as on main; 3 (board filter) still description
prose; 4 (conditional fields) still silent; 5 (co-ownership purpose) still free text; 6
(session two) not attempted.

## 4. Where it stopped and why

No wall. The generation request (step 164) surfaced no gate items; the session's saved worklist
is empty and its status is `emitted`. (The report's `readyToFinish: true` and the `finish`
command are not recorded in the transcript, which logs accepted answers and events only.)

The question that walled last time, as presented at step 132: the method question for
requirement r12, with three choice groups — the caller's own collections (three `scope in:`
entries), shared collections (nineteen `scope in:` entries), and a new third group headed
"Links between records of one kind … pick the link followed and the link they must point back
with" listing exactly two entries, `input follows: dt-request.mergedInto` and
`input follows: dt-request.mergedFrom.request`. The prompt gained one sentence ("If it takes a
caller parameter: does the corpus also follow the selected record's own links to other records
of its kind … only where the linked record points back, with one record per person?") and the
guidance one.

## 5. Consultations and legibility findings

1. Before driving: the DQ-71 entry, the co-spec and both run records, the three earlier
   reports and comparison, eight prior rulings, the flow doc's method and field sections, the
   schema, and five engine source files — needed to build the slot, not to answer a question.
2. Before choosing how to add `mergedFrom`: the engine's event handling and floor logic
   (`engine.ts`, `driver.ts`), to learn that a revisit-fields event fired at the wall would
   queue its field question *behind* the method question needing the field. A real builder
   would have hit this by trying it; it saved a mis-step rather than exposing a screen gap.
3. Knowledge of DQ-70 / DQ-32 / DQ-62 from the launching brief, so the round-4 wire acceptance
   was recognized as a known open mismatch rather than a driver error.
4. Nothing mid-drive: every round-3 and round-4 question was answered from its own screen, the
   co-spec, and the free set.

Legibility findings at the screen (report §5, consistent with the transcript): the method
question's JSON keys (`field`, `reciprocal`, `transitive`, `dedupeBy`) appear nowhere on the
screen, so a builder cannot tell from the two-entry group which link is *followed* and which is
the *back-pointer*; the field question (T9) offers no "list of references" and never offers
"reference to Request" while Request is being edited (verified: the step-23 menu lists eight
kinds, none an in-app reference), so the co-spec's self-links were typed from the catalog.

## 6. Anomalies

- **The `mergedFrom` field is a reading, not the co-spec's literal shape.** The co-spec says
  `list-of-reference(Request)`; the field menu has no such kind, so it was authored as "a list
  of …" (an object-list) whose one sub-field is a reference to Request. The slot's `field` then
  had to accept a dotted path (`mergedFrom.request`). This shaped the built grammar and the
  emitted document; it did not stop the run.
- **Twin supporter methods on one list.** `c-supporters` binds requirements r4 and r12 and both
  `getSupporters` and `getSupportersAcrossMerges`; nothing asked or records which the list calls
  (verified in the document). The plain method's description ("pointing at the given request")
  is now narrower than what the page shows. Did not affect emission.
- **The probe (steps 162 and 163).** A `revisit-method` event on the plain `getSupporters` was
  accepted and re-presented the *entire* method question (33 choices, all three arms) targeted
  at that method, though the only legal answer there fills an empty `input`; the method already
  had one, so the accepted answer changed nothing (the emitted method is unchanged). A
  deliberate, logged step; no effect on the outcome.
- **DQ-70 reproduced.** The engine accepted the do-data Settings form as the input end of a
  wire at the grouping question and at the input-feeds-read question, and wrote
  `c-settings.parameterizes = "c-board"` (verified) against the flow doc's do-ui prose. Known
  open mismatch; embedded in the emitted document.
- **An object-list offered as a scope field.** The step-132 shared-collections group lists
  `scope in: dt-request.mergedFrom`, which cannot be an honest scope match. A side effect of the
  new field, not of the slot; not chosen.
- **Unlabeled settings menu item.** The emitted menu's third item is `{ "viewId": "v-settings" }`
  with no label (verified), as in all three earlier trials.
- **One test assertion was wrong on first run** (it assumed the fixture would queue a
  parameter question); corrected before commit. Final: typecheck clean, 24 files / 173 tests
  pass (verified), 172 baseline plus the new slot test; no replay asserts T16's wording, so
  the suite's silence says little about the presentation change.
- No answer was rejected on the recorded path (the transcript logs accepted answers only; the
  drive script aborts on refusal).

## 7. Files touched

- **appspec-wizard worktree `dq71-forward` (commit `48c7546`, 9 files, 7,507 insertions).**
  Source and docs, 4 files, 216 insertions, 4 deletions: `src/types/appspec.ts` (the optional
  `inputFollows` slot beside `scope`); `src/templates/t16-method.ts` (the answer field, ten
  refusal paths, the third choice group, one prompt and one guidance sentence, a 12-line
  `list.sub` resolver, and a new check that the input's type exists when a follow is declared);
  `src/engine/engine.test.ts` (one new test); `docs/replay-authoring.md` (a TRIAL catalog
  paragraph). Also: `docs/proposed-flow-DQ-71-forward.md` (124 lines, the T16 replacement
  prose), `sessions/replay-dq71-forward.ts` and `drive-dq71-forward.sh` (harness), and the trial
  session and emitted document.
- **appspec-design.** `notes/trials/dq-71/forward-form.md` (the report) and this digest. Nothing
  else changed; the engine's main branch and canonical session are untouched.

## 8. Versus the earlier option-1 (backward) trial

The built shape changed in kind, not just direction. The 2026-08-30 slot was
`inputFollows: { dataTypeId, field }` — "records of that type whose field points at the selected
record count with it": one hop, backward, no handshake, no dedupe, 87 source-and-doc lines with an
empty ripple list. This one is `{ field, transitive, reciprocal?, dedupeBy? }` on the input's own
type, followed outward through chains, and it cost 216 lines, a new engine check, a dotted-path
grammar forced by the missing list-of-reference field kind, and a new `mergedFrom` field that had
to be inserted into the replay. For user question 4 (the crossing count joined the list; the
missing revise-or-retire door), the residue is identical — twin methods on `c-supporters` — but
the evidence is stronger: the earlier trial reasoned that no door existed, while this one fired
the only method-shaped door and showed it re-asks everything and can change nothing. For user
question 5 (the choice-group floor), the picture reversed: the backward form offered six
type-legal links of which one was true; the forward form's typing rule (the link must lead from
the input's type back to itself) shrinks the group to two, and both are true for this app — one
as the followed link, one as the back-pointer — but the screen gives no place to say which is
which, a gap the six-entry version did not have to face.

## 9. For the user

- Whether a list of references authored as a list of one-reference sub-objects is an acceptable
  shape, or v0 needs a list-of-reference field kind (co-spec data sketch note; touches DQ-71's
  `list.sub` path).
- Whether the crossing count should have joined the existing supporters list or been its own
  component, and whether a door to reword or retire a superseded method should be queued as its
  own decision (DQ-71 question 4).
- Whether a two-entry, type-bounded choice group whose screen cannot say which entry is the
  followed link and which the back-pointer is acceptable under the over-inclusive lean (DQ-71
  question 5; OQ9 part b).
- Whether the forward slot as built — `inputFollows` with `field`, `transitive`, `reciprocal`,
  `dedupeBy`, no explicit read-time flag, the follow confined to the input's own type — is the
  shape to ratify, and how its four facts should be re-homed under the reads refactor's set
  grammar (DQ-71; `notes/reads-refactor.md` point 8, where the handshake and dedupe have no
  named place yet).
- The settings form accepted as a wire's input end, now embedded in #24's first emitted
  document (DQ-70).
- The unlabeled settings menu item (a T10 wrinkle) and the object-list offered as a scope field
  (a T16 choice-list wrinkle), for filing with the run findings.
