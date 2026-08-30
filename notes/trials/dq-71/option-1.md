# DQ-71 option 1 trial — a parameter-relative slot (`inputFollows`)

Worktree `../appspec-wizard-trials/dq71-opt1`, branch `trial/dq71-opt1` (commits `c2d3dc8` +
`22d2517`, on main `84ed98a` which carries the ratified DQ-68 records-themselves scope).
Report only; no recommendation — the comparison is the summarizer's, the ruling the user's.

## 1. Option tried

The entry, verbatim:

> **A parameter-relative slot.** New vocabulary for "the corpus follows a reference link
> from the `input` parameter" (e.g. supports of X plus supports of any Request whose
> `mergedInto` is X). Nobody has designed the shape; it would need its own grammar
> (which link, which direction, how many hops), engine typing + refusals, T16 wording,
> and trials. The second growth of the method grammar in two days; DQ-67 property 6's
> per-forcing-example clause would apply, as would the DQ-44 client-floor test (a client
> that fetched the records can verify the join).

**The literal reading taken** (the shape the entry deliberately leaves undesigned): one new
optional slot on a method, `inputFollows: { dataTypeId, field }` —

- **which link:** exactly one, named statically as a type + reference field (like
  `scope`'s `in`), declared on the authoring arm only (no late door — the fill arm still
  sets `input` only, the scope precedent);
- **which direction:** *backwards* along the reference — the phrase "follows a reference
  link from the `input` parameter" reads either way, but the entry's own example ("any
  Request whose `mergedInto` is X") settles it: records whose named field *points at* the
  given input record join the parameter set. Wherever the query matches the selected
  record, it also matches every record of `dataTypeId` whose `field` references it,
  whoever wrote it;
- **how many hops:** one. Not transitive — a request merged into a request merged into X
  is not followed;
- **typing** (the DQ-68 records-form mirror): allowed only on `served:"appview"` with a
  declared `input`; the named field must be a `reference` whose `refTarget` is
  `input.dataTypeId`; the type must already be modeled (the DQ-60 no-forward-reference
  mirror). Static like `scope`/`derivesFrom` — no `parameterizes` edge, no T11.

**Alternatives not tried:** the *forward* direction (following a reference field of the
input record outward — X plus X's own `mergedInto` target); transitive / multi-hop
closure (merge chains); a list of several links; folding the follow into `scope`'s
grammar as a third form rather than its own slot (rejected here because the DQ entry
itself draws the caller-relative / parameter-relative boundary); a dynamic per-call
shape; a late-fill door; a menu narrowed by the declared input (impossible — the input is
declared in the same answer the menu precedes).

## 2. Change made

Code + docs diff (the first commit, before session artifacts):

```
docs/replay-authoring.md    | 12 +++++++++
src/templates/t16-method.ts | 62 ++++++++++++++++++++++++++++++++++++++++++---
src/types/appspec.ts        | 13 ++++++++++
3 files changed, 84 insertions(+), 3 deletions(-)
```

Mechanism, in plain English: a method may now carry one extra declared fact — "this
aggregation's corpus follows one reference link back from its caller parameter." The
document type gains the optional `inputFollows` slot beside `scope`; T16's answer
interface gains the matching field; T16's mutate validates it (six refusal paths, all
exercised — see below) and writes it onto the method node; T16's prompt gains one
sentence, its guidance one, and its choice list a third header — *"Reference links (the
corpus may follow one back from the caller parameter — records pointing at the selected
one count with it)"* — listing every reference field of every modeled type as
`input follows: <type>.<field>` (the OQ9(b) over-inclusive lean; honesty depends on the
`input` being declared in the same answer, which the menu cannot know, so the typing rule
is enforced at the answer). The answer-shape catalog gains the TRIAL paragraph.

**Ripple list: empty.** No other rule or template was touched — not the engine, the
worklist, emission (methods are emitted verbatim), the DQ-68 scope logic, or any test.
The slot slid in beside `scope` exactly the way `scope` slid in beside `derivesFrom`.
The one coexistence never exercised: `scope` and `inputFollows` on the same method (legal
by construction, needed by no app yet).

Refusal paths, each checked against the real #24 document
(`sessions/check-refusals-dq71-opt1.ts`): non-appview → refused; no `input` → refused
("inputFollows is relative to the caller parameter — declare input, or leave the follow
out"); unmodeled type → refused; missing field → refused; non-reference field → refused
("dt-request.title is text"); a reference to a different type than the input's → refused.

## 3. Typecheck / tests

- `npm run typecheck`: clean, before and after.
- `npm test`: **24 files / 172 tests passed** — identical to the pre-change baseline.
  **Zero failing replays**: no replay encodes T16's prompt, guidance, or choice list
  verbatim, and the slot is optional, so nothing old had to move.

## 4. Re-drive

**Outcome: `emitted`** — the first emission of example #24 in any session. Session file:
`../appspec-wizard-trials/dq71-opt1/sessions/trial-24-dq71-opt1.json` (160 transcript
entries, `status:"emitted"`); document
`sessions/trial-24-dq71-opt1.appspec.json`. The original 129 accepted answers replayed
with the floor checked at every step (`sessions/replay-from-transcript.ts`); 31 new
steps followed, every answer from the co-spec, floor checked first
(`sessions/drive-dq71-opt1.sh`, the drive.sh discipline).

- **Step 130 — the DQ-71 wall question (T16/r12), cleared in one answer:** the floor now
  showed the third choice group with `input follows: dt-request.mergedInto` among six
  reference-link entries. Accepted: `getSupportersAcrossMerges`, `served:"appview"`,
  returns `dt-support` list, `input: dt-request`,
  `inputFollows: { dataTypeId: "dt-request", field: "mergedInto" }`, description restating
  the crossing count. No wall was declared anywhere in the session.
- **Round 3 completed** (never reached before): one T15 formed `c-ask-form` (request
  page) and `c-asks` (my-requests page) and joined r11 into `c-my-requests` and r12 into
  `c-supporters`; four T12s (re-confirms included), the asks list's drill-down declined,
  placements supplied. `c-supporters` now binds r4+r12 and **both** supporter methods.
- **Round 4 completed** (never reached before): T2 → T3 (do-data) → T3.5 keep-as-one
  (r14) → T4 → T6 new → T7 singleton → T8 `dt-settings` → T9 `defaultKind` enum
  (performer/app/product) → T13 single-writer → T17 manual → T15 with the **wire arm**
  (`wire: { inputComponentId: "c-settings" }`) → T12 form → species-B T11
  (`readComponentId: "c-board"`) wrote `c-settings.parameterizes = "c-board"` — the
  DQ-32 edge — → T20 minted `v-settings` → **T10 re-fired** with the current menu plus
  settings appended; `keep-default` took the proposal.
  **DQ-70 reproduced, as briefed:** the engine accepted a `do-data` settings form as the
  wire's input end at both the T15 wire arm and the species-B T11, against DQ-62's
  do-ui prose. Followed the engine as it stands; not resolved.
- **Gate and emission:** quiescent, `readyToFinish: true`, zero holes;
  `request-generation` surfaced no gate items; `finish` emitted. Final document: 4
  answers, 14 requirements, 6 data types, **5 methods** (getBoard, getSupporters,
  getUpdates, getAsksForMyRequests, getSupportersAcrossMerges), 12 components, 4 views,
  three-item menu landing on the board.
- **Pressure points:** 1 (merge count) — expressed in vocabulary, this trial's subject;
  2 (asks read) — already cleared by ratified DQ-68 at step 129; 3 (board filter) — still
  description prose, unchanged; 4 (conditional fields) — still silent, as hoped; 5
  (co-ownership purpose) — still free text; 6 (session two, the add-a-kind evolution
  wall) — **not attempted**: it is its own planned session against an emitted spec, out
  of this trial's scope, but it is now *unblocked* for the first time.
- **Co-spec gaps / interpretive readings** (recorded, not invented; none stopped a round):
  1. **Where the mark-as-merged control lives** — decision 8's view list never places
     r11. Read: it joins the my-requests list, the same shape as mark-fulfilled
     (interpretive reading 4 of the first run).
  2. **r12 joins `c-supporters`** rather than forming a second list — decision 8 names
     one "supporters + count" on the request page, so one list is the honest screen; the
     cost is noted in §5.
  3. **The menu reaches settings** — decision 8 makes settings a view but says nothing
     about menu membership; the T10 proposal (current menu + settings) was kept.
  4. **One hop** — the co-spec says "supporters of any request merged into it"; whether a
     *chain* of merges should count transitively is settled nowhere. The slot as built
     says one hop; if the product wants chains, that is a co-spec question first and a
     grammar question second.

## 5. What a real builder would see

At the method question, the same screen plus: one added prompt sentence ("If it takes a
caller parameter: does the corpus follow a reference link back from it — so that whatever
counts for the selected record also counts for records pointing at it?"), one guidance
sentence, and a third choice header whose six entries are the app's reference links. The
header sentence states the meaning in product terms — "records pointing at the selected
one count with it" — which is arguably more self-explanatory than the scope entries
beside it, because it describes what the *count on the page* will mean rather than a
mechanism. A builder who knew nothing of the flow could plausibly pick
`input follows: dt-request.mergedInto` from that description alone; what they could not
know unaided is the JSON key (`inputFollows`) — a driver/UI concern, same class as every
other slot — and that all six offered links happen to typecheck against `dt-request`
while only one is the product's truth (the standing over-inclusive posture, now on a
third group).

Two things a builder *would* notice afterward:

- **The supporters list now binds two methods.** After r12's join, `c-supporters` carries
  `m-get-supporters` *and* `m-get-supporters-across-merges`; nothing on any screen asked
  which one the list calls, and the document does not say. The plain `getSupporters` is
  arguably dead weight (no screen wants the non-crossing count once the crossing one
  exists), but there is no door to retire or revise a method — the same no-revision gap
  the DQ entry notes against option 3, showing up here as a leftover method instead of a
  stale description.
- **Small pre-existing wrinkle, not this option's:** the re-offered menu's settings item
  was emitted without a `label` (the T10 proposal omitted it and `keep-default` carried
  the proposal verbatim); the other two items carry labels.

At the finished app's request page, what changes under this option is invisible chrome-
wise (one supporters list, as before) but the *map* now states the crossing: a generator
or a verifying client can read `input: dt-request` + `inputFollows: dt-request.mergedInto`
and build or check the join with no prose. That is the DQ-44 floor the entry asked about
— asserted from the declaration's content, not demonstrated (no generator ran; see §8).

## 6. Consultations

Free and unlogged (per `driving.md`): `driving.md`, the answer-shape catalog in
`replay-authoring.md`, the original and trial session files, `drive.sh` /
`replay-from-transcript.ts`.

Logged:

1. **Ground phase, before any driving** (the trial method's step 1, not mid-session
   stumbles): the DQ-71 entry; #24's co-spec + both run records; `wizard-flow.md` § T16;
   `worklist.ts` header; `t16-method.ts` and the `AggregationScope` type in
   `appspec.ts` — required to implement the option at all.
2. **DQ-70 and DQ-32 entries** (design-repo notes beyond the co-spec), read before round
   4 because the launching brief directed me to note the DQ-70 spot. Legibility cost:
   none at the screen — the wire arm and species-B answer were composed from the
   answer-shape catalog alone; the entries only told me the acceptance was a known
   mismatch rather than my error.
3. **Nothing else mid-drive.** Every round-3 and round-4 question was answered from its
   own presentation, the co-spec, and the free set — no fixture, no other trial's
   report, no engine source consulted while driving.

## 7. Propagation drafted

`../appspec-wizard-trials/dq71-opt1/docs/proposed-flow-DQ-71-option-1.md` — replacement
prose for `notes/wizard-flow.md` § T16 only: the heading's grounding line, an opening-
paragraph addition ("following is still collecting — more of them"), a new **inputFollows**
step-1 bullet after **scope**, a rewrite of the scope bullet's "What the scope does not
say" closing (which currently ends "queued as DQ-71"), the **Queues** bullet's no-edge
sentence, and the **Engine is implementation** bullet's declared-facts list. Also needed,
per that file's closing section: a `methods[].inputFollows` entry in `schema/v0.md`
(beside `scope`, with the typing rules and the one-link-one-hop boundary), the DQ-71
record in `decisions.md` naming #24/r12 as the forcing example under DQ-67 property 6,
and de-TRIAL-ing the wizard repo's `replay-authoring.md` paragraph on ratification.

## 8. Honest assessment of this trial's limits

- **One forcing example, one direction, one hop.** The slot's grammar questions the DQ
  entry lists (which direction, how many hops, several links, forward follows) were
  *answered by fiat of the minimal reading*, not tested — #24 needs exactly the backward
  single hop, so nothing here says whether the shape survives reply-counts-including-
  quote-replies or attendance-including-sub-events (the entry's other candidates), let
  alone a chain of merges (§4's co-spec gap 4).
- **The declaration's consumers never ran.** No generator built the join and no client
  verified it; "the map now states the crossing" is a claim about the document's content,
  not about working software.
- **`scope` + `inputFollows` together is untested**, as is `inputFollows` on a procedure
  or beside `servedBy`.
- **The two-methods-one-list wrinkle (§5) is observed, not resolved** — this trial could
  not test what a generator does with a component bound to two query methods, and the
  alternative shapes (retiring `getSupporters`; a revision door) belong to other
  decisions.
- **Session two (the add-a-kind evolution wall) was not attempted**; emission merely
  unblocks it.
- **Replay-suite silence is weak evidence for the presentation change**: no committed
  replay asserts T16's prompt or choices, so "zero failures" says the old vocabulary
  still works, not that the new wording is right.
- **Same driver, both runs.** The 31 new answers were composed by the agent that also
  read the DQ entry and built the slot — a real builder's legibility at the new header is
  inferred from its wording, not observed.
