# DQ-71 forward-form re-trial — the parameter-relative slot rebuilt to the ratified direction (`inputFollows`, forward, chained, handshake-checked, dedup-at-read)

Worktree `../appspec-wizard-trials/dq71-forward`, branch `trial/dq71-forward` off engine main
`84ed98a` (the base carrying the ratified DQ-68 scope). Report only; no recommendation — the
comparison is the summarizer's and the ruling the user's.

**The story from scratch.** On the Demand board (example #24), people post requests and others
*join* a request to show demand — each join is a small Support record in the joiner's own data
store, pointing at the request. Two similar requests can be *merged*: since the 2026-08-30
co-spec amendment, both sides record it — the absorbed request's owner sets `mergedInto` on
their record, and the absorbing request's owner adds the absorbed request to a `mergedFrom` list
on theirs. The surviving request's page must then count the absorbed request's supporters too,
following the page's own record forward along its `mergedFrom` list, through chains, counting a
link only when both owners recorded it, one entry per person, computed fresh when the page
opens. The earlier session declared a wall at the method question (T16) for that count because
no slot could say it. This trial builds the slot in the direction the user ratified on
2026-09-02 and re-drives the app through to emission.

## 1. Option tried

The ratified direction, verbatim from the DQ-71 entry's Status bullet (2026-09-02):

> the counting rule gets a **machine-readable slot** (a generic construct in the schema; the
> app's own nouns — Support, Request, `mergedFrom` — stay in its AppSpec), because every fact the
> rule needs is already declared, so the slot is exactly what lets a generator build the working
> count unaided … **Next: the forward-form re-trial** — the slot in forward, chained,
> handshake-checked, dedup-at-read form

**The literal reading taken.** One optional slot on a method, beside `scope`, named
`inputFollows`, with four fields — one per fact co-spec decision 6 requires:

```
inputFollows: {
  field:       string            // the link followed, on the INPUT's own type: a reference to that
                                 // same type, or "list.sub" for a reference sub-field of an object-list
  transitive:  boolean           // records reached are followed again along the same field (chains)
  reciprocal?: string            // the handshake: a reference field of the same type that each reached
                                 // record must point back with — a link counts only when both sides say so
  dedupeBy?:   "author" | {field} // the gathered records are deduplicated by writer identity or a field
}
```

- *Forward:* `field` is on the input's own type and is followed *from* the selected record
  outward — the slot never searches other people's records for pointers at the input.
- *Through chains:* `transitive: true` (required to be stated, either way).
- *Handshake:* `reciprocal` names the back-pointer; a generator or a plain client verifies each
  link from the two signed records.
- *Dedupe by identity, at read time:* `dedupeBy: "author"` (the Support record's writer). Read-time
  computation is stated by construction — the slot rides a query method, whose aggregation is
  evaluated per call over live records; nothing is written when a merge is accepted. No explicit
  flag: the brief's own example listed four things and not this one, and a flag with one legal
  value would be noise.

**Alternatives not taken** (named, not tried): a fresh slot name (`reach`, `follow`) instead of
reusing `inputFollows` — kept because the meaning ("the input follows its links") now reads
literally, though the 2026-08-30 backward trial used the same key with different fields
(`{dataTypeId, field}`); an explicit `computedAt: "read"` flag; making `reciprocal` required
(kept optional so a one-sided forward link is expressible for a product that wants it — this app
sets it); allowing the followed link to reach a *different* type when not transitive (refused
here: the follow stays on the input's own type, the minimal rule); a `via` sub-object instead of
the dotted `list.sub` path for object-list links; folding the follow into `scope` as a third form
(the DQ entry itself draws the caller-relative / parameter-relative line); leaving the relation
between the returned type and the input (Support.request → Request) explicit — it stays as
implicit as it is for every `input` today.

## 2. Change made

`git diff --stat` for source and docs (the trial's session files and helpers excluded):

```
docs/replay-authoring.md    |  16 +++++++
src/engine/engine.test.ts   |  59 ++++++++++++++++++++++++
src/templates/t16-method.ts | 106 ++++++++++++++++++++++++++++++++++++++++++--
src/types/appspec.ts        |  39 ++++++++++++++++
4 files changed, 216 insertions(+), 4 deletions(-)
```

**Mechanism, in plain English.** The document type gains the optional `inputFollows` slot beside
`scope` on a method. The method question's answer gains the matching field; its mutation checks
it (ten refusal paths, below) and writes it onto the method node exactly as `scope` is written.
The question's prompt gains one sentence, its guidance one, and its choice list a third header —
*Links between records of one kind* — listing every self-referencing link of every modeled type
as `input follows: <type>.<field>` (or `<type>.<list>.<sub>` for a list of links). The
select-from-prior list is bounded by the typing rule, not a heuristic: only a link from a type
back to itself can ever be accepted, so nothing acceptable is hidden and nothing unacceptable is
shown. Nothing else moved — not the worklist, the engine, emission (methods are emitted verbatim,
verified below), the scope logic, or any existing test.

**Refusals, in the DQ-68 model** (each exercised in the new engine test against a fixture with a
self-referencing type; the error names the fix): not `served:"appview"`; no `input` declared
("declare input, or leave the follow out"); the input's type unmodeled; `field` (or its sub-field)
missing from the input's type; `field` not a reference; `field` referencing a type other than
the input's own ("the follow stays on dt-request, so chains can continue"); `reciprocal` missing;
`reciprocal` not a reference; `reciprocal` referencing another type; `dedupeBy.field` missing
from the returned type.

**Ripple list** — what had to be touched beyond the slot itself:

1. **The followed-field grammar needed a sub-field path, because v0 has no list-of-reference
   field kind.** The co-spec's `mergedFrom: list-of-reference(Request)?` can only be authored as
   `a list of …` (an `object-list`) whose one sub-field is a reference to Request. So the slot's
   `field` accepts `mergedFrom.request` — a path into the list's sub-object — and a small
   resolver (`resolveLinkField`, 12 lines) handles it. This is the field grammar's gap showing up
   inside the method grammar; a list-of-reference kind (a separate decision) would make the path
   unnecessary.
2. **T16 now checks that the input's type exists** when a follow is declared. Before, the
   authoring arm never verified `input.dataTypeId` against the document (DQ-60's
   no-forward-reference rule was prose only); the follow needs the type to resolve the field, so
   the check is enforced for that case. Not a behavior change for methods without a follow.
3. One engine unit test (59 lines) and one TRIAL paragraph in the answer-shape catalog.

Not touched, but noticed while building (findings, not changes): the field menu (T9) never
offers `reference to <the type being edited>` — its filter excludes the current type — so the
original session's `mergedInto` self-reference at step 23 was accepted at a menu that never
offered it; and the scope choice list now shows `scope in: dt-request.mergedFrom` (an object-list
offered as a scope *field*), which the DQ-67 typing would not refuse but which cannot be honest —
a side effect of adding the object-list field, not of the slot.

## 3. Typecheck / tests

- `npm run typecheck`: clean before and after.
- `npm test`: **24 files / 173 tests passed** — the 172 baseline plus the new slot test.
  **Zero failing replays**: no replay asserts T16's prompt, guidance, or choice list verbatim, and
  the slot is optional, so nothing old had to move. (One assertion of my own was wrong on first
  run — it assumed T16 queues a T11 for the input in the test fixture, which pre-existing
  behavior does not do there; corrected to assert the follow queues nothing the same method
  without it would not queue.)

## 4. Re-drive

**Outcome: `emitted`.** Session `../appspec-wizard-trials/dq71-forward/sessions/trial-24-dq71-forward.json`
(164 transcript entries: 159 questions, 5 events, `status:"emitted"`); document
`sessions/trial-24-dq71-forward.appspec.json`. Final document: 4 answers, 14 requirements, 6 data
types, **5 methods** (getBoard, getSupporters, getUpdates, getAsksForMyRequests,
getSupportersAcrossMerges), 12 components, 4 views, a three-item menu landing on the board. No
wall was declared anywhere.

**The wrinkle — how `mergedFrom` got into the document.** The saved session's Request type has no
`mergedFrom` (the amendment came later). Two paths were open. Replaying all 129 answers as-is and
adding the field through the DQ-52 door was checked first and found impossible in order: the
engine keeps the dispatched question on the floor across events, so a `revisit-fields` fired at
step 130 would queue its T9 *behind* the very method question that needs the field. So the path
taken was the brief's first one: replay the transcript with the floor-checking harness
(`sessions/replay-dq71-forward.ts`, the generic `replay-from-transcript.ts` plus one insertion)
and add the field inside the Request type's own field loop — right after `mergedInto` (step 23),
before the type's `done`. **Finding (the named re-trial finding):** the field menu at that step
offered `text, number, yes-no, date, enum, file / media, a list of …, a reference to an external
catalog` — **no list of references**, and no `reference to Request` either (the self-reference
exclusion above). `a list of …` routes to the object-list sub-flow, whose prompt steers the
builder the other way ("for sub-data with its own lifecycle, use a reference to a separate
collection instead") while offering no multi-reference option. The nearest declared shape is
`mergedFrom: object-list [{ request: reference(Request), required }]` — a list of one-field link
objects. **This is a reading, not the co-spec's literal field:** in lexicon terms it is an array
of objects each holding a strong reference, rather than an array of strong references. It is
the schema's own list construct used as designed, not a shape invented outside it, but whether
the wrapper is acceptable or v0 needs a list-of-reference kind is the user's call. Alternatives
not taken: wall at T9 (which would have left questions 4 and 5 without evidence); growing the
field grammar inside this trial. The insertion shifted every later step by two (the wall question
is step 132 here, 130 originally); the floor matched at all 129 replayed steps.

**Step 132 — the DQ-71 wall question (T16/r12), cleared in one answer.** The floor as presented
carried the new third group:

> Links between records of one kind (the corpus may follow the selected record's own links
> forward to others of its kind — whatever counts for it counts for them too, through chains if
> you say so, only where the linked record points back; pick the link followed and the link they
> must point back with): `input follows: dt-request.mergedInto`, `input follows: dt-request.mergedFrom.request`

Accepted: `getSupportersAcrossMerges`, `served:"appview"`, returns `dt-support` list, `input:
dt-request`, `inputFollows: { field: "mergedFrom.request", transitive: true, reciprocal:
"mergedInto", dedupeBy: "author" }`, with a description restating the rule. **The emitted
document at the slot, verbatim:**

```json
{
  "id": "m-get-supporters-across-merges",
  "name": "getSupportersAcrossMerges",
  "description": "The Support records gathered from everyone's repos for the given request and for every request merged into it: the request's own mergedFrom list is followed, and followed again from each request it reaches (chains), a link counting only where the absorbed request's mergedInto points back at the absorber (both owners recorded it). One entry per supporter — someone who joined two requests that were later merged counts once. Computed from live records each time the page is opened; nothing is written when a merge is accepted.",
  "served": "appview",
  "inputFollows": { "field": "mergedFrom.request", "transitive": true, "reciprocal": "mergedInto", "dedupeBy": "author" },
  "kind": "query",
  "returns": { "dataTypeId": "dt-support", "list": true },
  "input": { "dataTypeId": "dt-request" }
}
```

and the Request type's new field, verbatim:
`{ "name": "mergedFrom", "type": "object-list", "fields": [ { "name": "request", "type": "reference", "refTarget": "dt-request", "required": true } ], "required": false }`.

**Round 3 completed** (steps 133–141; never reached before this decision's trials): the
"that's everything" exit; one T15 forming `c-ask-form` (request page) and `c-asks` (my-requests
page) and joining r11 into `c-my-requests` and r12 into `c-supporters`; four T12s (two
re-confirms from the joins); the asks list's drill-down declined (the owner acts by hand — no
page per ask); placements deferred then supplied. **`c-supporters` now binds r4 + r12 and both
supporter methods** — see the question-4 evidence below.

**Round 4 completed** (steps 142–161): `new-line-of-thought` → T2 a4 → T3 do-data → T3.5
keep-as-one (r14) → T4 → T6 new → T7 singleton → T8 `dt-settings` → T9 `defaultKind` enum → T13
single-writer → T17 manual → T9-enum (performer / app / product) → T9 done → T6 nothing-else →
T2 done → T15 with the **wire arm** (`wire: { inputComponentId: "c-settings" }`) → T12 form →
species-B T11 (`readComponentId: "c-board"`) → T20 minted `v-settings` → T10 re-offered with the
current menu plus settings; `keep-default` took the proposal. **DQ-70 reproduced, as briefed:**
the engine accepted the do-data settings form as the wire's input end at both the T15 wire arm
and the species-B T11, and wrote `c-settings.parameterizes = "c-board"` (the DQ-32 edge), against
DQ-62's do-ui prose. Followed the engine as it stands; not fixed. The species-B T11's screen
still shows only species A's choices (`open a detail view`, `nothing`) — the read components it
could name are not listed.

**The probe (steps 162–163, a deliberate, logged step)**: with the plain `getSupporters` now
arguably dead weight, the only method-shaped door was tried — `{"event":"revisit-method",
"methodId":"m-get-supporters"}`. See question 4 below.

**Gate and emission (step 164 →):** `request-generation` surfaced no gate items (`readyToFinish:
true`, zero holes); `finish` emitted.

**Pressure points:** 1 (merge count) — expressed in vocabulary, this trial's subject; 2 (asks
read) — cleared by ratified DQ-68 at step 131 exactly as on main; 3 (board filter) — still
description prose; 4 (conditional fields) — still silent; 5 (co-ownership purpose) — still free
text; 6 (session two, the add-a-kind evolution wall) — not attempted, now unblocked.

**Co-spec gaps and interpretive readings** (recorded, not invented; none stopped a round):

1. **The shape of `mergedFrom`** — the object-list-of-one-reference reading above.
2. **Where the mark-as-merged control lives** — decision 8's view list never places r11. Read:
   it joins the my-requests list, the same shape as mark-fulfilled (the first run's reading 4).
3. **r12 joins the one supporters list** rather than forming a second — decision 8 names one
   "supporters + count" on the request page. This is the choice question 4 asks about; the
   alternative (its own component) would put two supporter lists on the page.
4. **The menu reaches settings** — decision 8 makes settings a view but says nothing about menu
   membership; the T10 proposal was kept, and its settings item was emitted **without a label**
   (the pre-existing wrinkle all three earlier trials saw).
5. **"Supporter identity" is the Support record's writer** — the schema's only identity notion
   for a record's author is `"author"` (a DID), so `dedupeBy: "author"`; the co-spec's phrase maps
   onto it with no stretch, but it is a reading.

## Evidence for the two questions to be ruled on this report

**User question 4 — the crossing count joined the list; twin methods; no door to revise or retire.**
The emitted `c-supporters` component, verbatim:

```json
{ "id": "c-supporters", "name": "who has joined (count and list)",
  "bindings": { "requirementIds": ["r4", "r12"], "dataTypeIds": ["dt-support", "dt-request"],
                "methodIds": ["m-get-supporters", "m-get-supporters-across-merges"] },
  "componentType": "list", "origin": "first-party" }
```

Nothing on any screen asked which of the two methods the list calls, and the document does not
say; both are appview queries with `input: dt-request` returning a Support list, told apart by
the slot on one and the description on both. The plain `getSupporters` no longer serves any
screen the product wants (once the crossing count exists, no page wants the non-crossing one),
yet it stays bound to r4 and offered by name in every later bind-existing list (the step-163
floor listed all five method names). **The probe:** `revisit-method` on `m-get-supporters` was
accepted and re-fired T16 targeted at the method — presenting the *entire* authoring question
(the full prompt, all three arms' wording, all 33 choices including the new group), although
the only legal answer at a method target is the fill arm, and the fill sets only an *empty*
`input`. `getSupporters` already has its input, so the accepted answer `{"arm":"fill",
"input":{"dataTypeId":"dt-request"}}` changed nothing (verified: the method is byte-identical
before and after). So: there is no door to reword the superseded method's description, to
unbind it from r4, or to retire it — DQ-60's fill-empty-only boundary is the whole of what the
event can do, and the screen it opens promises far more than that. Whether the crossing count
should have been its own component instead is a co-spec/product call this trial did not make;
the one-list reading follows decision 8's wording.

**User question 5 — the choice-group floor.** The third group had **two** entries here, against
six in the backward-form trial: `input follows: dt-request.mergedInto` and `input follows:
dt-request.mergedFrom.request`. The shrink is the typing rule doing the work — in forward form
the followed link must be a reference from the input's type back to itself (so chains can
continue), and only two such links exist in this app; the backward form's rule (any reference
*to* the input's type) admitted all six. Both entries are type-legal; **for this app both are
true — one as `field`, the other as `reciprocal`** — so for the pair the over-inclusion is zero.
Taken singly, though, the list still cannot tell a builder which is which: picking `mergedInto`
as the *followed* link would typecheck and be wrong (it would follow an absorbed request to its
absorber and count the absorber's supporters on the absorbed request's page). The header sentence
says "pick the link followed and the link they must point back with" but the screen has no
place for that assignment; the JSON keys (`field`, `reciprocal`, `transitive`, `dedupeBy`) appear
nowhere on the screen — the same class of gap DQ-68 recorded for `scope.by`. In a larger app
(several self-referencing types — replies-to-replies, sub-events, reposts) the group would grow
one entry per self-link and stay type-bounded; it never lists a link that could not be accepted
for some input. Whether a two-entry, type-bounded group is acceptable under the over-inclusive
lean — and whether the assignment gap needs a screen-side fix — is the user's call.

## 5. What a real builder would see

At the method question: the same screen plus one added prompt sentence ("If it takes a caller
parameter: does the corpus also follow the selected record's own links to other records of its
kind — so that whatever counts for it also counts for those (and, through chains, theirs), only
where the linked record points back, with one record per person?"), one guidance sentence
naming the four things to state, and the third choice header with two entries. The wording is in
product terms — "whatever counts for it counts for them too" — and a builder who knew nothing of
the flow could plausibly pick `mergedFrom.request` from it. What they could not know unaided: that
the answer is a JSON object with four keys; that `mergedInto` goes in a *different* key from
`mergedFrom.request`; that "through chains if you say so" is a boolean they must write; and that
"one per person" is `dedupeBy: "author"`. A form-based UI would carry those; the raw-JSON driver
does not.

Earlier in the session, at the field question: a builder who wants "a list of the requests merged
into this one" sees `a list of …` and, on picking it, a prompt that tells them lists are for
"sub-data interior to this type … for sub-data with its own lifecycle, use a reference" — with
no reference-list option anywhere. They would likely either author the one-field sub-object (as
this trial did) or give up and store a single `mergedInto`-style pointer. And `reference to
Request` is never offered while editing Request, so a self-link is unreachable from the menu at
all — the driver typed it from the catalog.

Afterwards: the request page still shows one supporters list (no visible change), but the
document now states the crossing rule in four machine-readable fields beside the method's
`input`; a generator or a verifying client can read "start at the request, follow
`mergedFrom.request`, repeat, keep links whose target's `mergedInto` points back, gather Support
records, one per author" with no prose. That is the DQ-44 floor asserted from the declaration's
content — no generator ran (see §8). The residue a builder *would* notice: two supporter methods
on one list, the plain one un-retirable, and a revisit door that re-asks everything and can
change nothing.

## 6. Consultations

Free and unlogged (per `driving.md`): `driving.md`, the answer-shape catalog in
`replay-authoring.md`, the original and trial session files, `drive.sh` /
`replay-from-transcript.ts`.

Logged:

1. **Ground phase, before any driving** (the method's step 1, as briefed): the DQ-71 entry; #24's
   co-spec and both run records; the three earlier trial reports and the comparison; DQ-21, 23,
   26, 28, 44, 60, 67, 68 in `decisions.md`; `wizard-flow.md` § T16 and § T9/T9-object;
   `schema/v0.md`'s field and method sections; `worklist.ts`'s header; `t16-method.ts`,
   `t9-field.ts`, `t9-object.ts`, `appspec.ts`, `support.ts`; `reads-refactor.md` point 8 and its
   DQ-71 passages. Required to build the slot at all.
2. **`engine.ts` and `driver.ts` (the event handling and `current` floor logic), read before
   choosing the `mergedFrom` path** — to learn that a `revisit-fields` event's T9 queues behind
   the question already on the floor. A real builder would have discovered the same by firing
   the event and finding the method question still there; the consultation saved a mis-step,
   not a legibility gap at any question.
3. **DQ-70 / DQ-32 / DQ-62 knowledge from the launching brief**, carried into round 4 so the
   wire-arm acceptance was recognized as a known open mismatch rather than my error; the
   answers themselves were composed from the catalog.
4. **Nothing else mid-drive.** Every round-3 and round-4 question was answered from its own
   presentation, the co-spec, and the free set.

## 7. Propagation drafted

`../appspec-wizard-trials/dq71-forward/docs/proposed-flow-DQ-71-forward.md` — replacement prose
for `notes/wizard-flow.md` § T16 only: the heading's grounding tag; an opening-paragraph
addition ("following is still collecting — more of them; relative to the parameter, not the
caller"); a new **inputFollows** step-1 bullet after **scope**; the scope bullet's closing
sentence (which now ends "queued as DQ-71"); the **Revisit a method** bullet's last sentence
(no late door for a follow, no door to reword or retire a method); the **Queues** bullet; the
**Engine is implementation** bullet's declared-facts list. Also needed, per that file's closing
section: `schema/v0.md` — a `methods[].inputFollows?` entry between `scope` and `servedBy` with
the four fields, the typing rules, the `list.sub` path convention, and a note on the
object-list comment (a list of links is a one-reference sub-object list — or a separate decision
adds a list-of-reference kind and the path goes away); `decisions.md` — the DQ-71 record
carrying the user's 2026-08-30 general principle, #24 r12 as the forcing example under DQ-67
property 6, the four properties, DQ-44's floor asserted; `open-questions.md` — the
revise-or-retire-a-method door, if the user wants it queued; and de-TRIAL-ing the wizard repo's
catalog paragraph.

## 8. Honest assessment of this trial's limits

- **The declaration's consumers never ran.** No generator built the closure, checked a
  handshake, or deduped anything; "the map states the crossing" is a claim about the document,
  not about working software. Cycle handling in a transitive follow (A into B, B into A by
  mistake) is left to implementation and untested.
- **One forcing example, one type, self-links only.** The rule "the followed link stays on the
  input's own type" fits #24 and makes chains well-defined, but the entry's other candidates
  (reply counts including quote-replies, attendance including sub-events, likes including
  reposts' likes) were not driven; some may need a follow that crosses types.
- **The `mergedFrom` shape is a reading.** The field was authored as a one-reference sub-object
  list because v0 has no list-of-reference kind; the slot's `list.sub` path exists only to reach
  it. If the user rules the wrapper dishonest, the field is a wall at T9, and this trial's
  emission stands on a shape the co-spec did not literally ask for.
- **`scope` and `inputFollows` together are untested**, as is the slot on a procedure or beside
  `servedBy`, and a one-sided follow (no `reciprocal`).
- **The two-methods-one-list residue is observed, not resolved**; the probe shows the revisit
  door cannot touch it, but the alternatives (own component; a revise/retire door) belong to
  other decisions.
- **Session two (the add-a-kind evolution wall) was not attempted**; emission merely unblocks it.
- **Replay-suite silence is weak evidence for the presentation change** — no committed replay
  asserts T16's wording.
- **Same driver, both runs.** The 32 new answers (and three events) were composed by the agent that built the slot;
  a real builder's legibility at the new header is inferred from its wording, not observed.

## 9. Mapping onto the reads refactor's set grammar

Plain reading, no building done. The refactor (`notes/reads-refactor.md`, ratified 2026-09-01)
says every read will declare *what it returns*, *whose repos it draws from* (`from`), and *who
answers it*; and point 8 says the "whose repos" set may be **derived from data**, and that
derivation "must support starting at the read's `input` record and following declared fields —
the DQ-71 shape."

- **Carries over as-is:** the `input` (the read still starts at the record the page selected);
  `field` = the declared field followed (`mergedFrom.request`); `transitive` = whether the
  following repeats. Together these are exactly point 8's "start at the input record and follow
  declared fields" — the corpus *path*. The `list.sub` path convention carries over unchanged
  unless the refactor also adds a list-of-reference kind.
- **Would be renamed or re-homed:** the slot's name and position. Today `inputFollows` sits on a
  `methods[]` node beside `scope`; under the refactor it becomes part of a read's corpus / set
  expression (the `from` half) — the same four facts, hung off the read declaration rather than
  a method, presumably as one clause of the data-derived set form. `served:"appview"` (which the
  slot is typed against) dissolves into `answeredBy`, so the "appview-only" refusal becomes
  "declared-contract network reads only."
- **Has no named home yet:** `reciprocal` (the handshake) and `dedupeBy`. Point 8 says the set
  is derived from data and the membership note leans on #24's two-sided precedent ("one-sided
  claims pollute"), so the handshake is *anticipated* but has no slot in the grammar as written;
  the refactor would need to say a derived set's links may require a back-pointer. Dedupe is
  not about whose repos at all — it shapes the *result* — so it is either a fifth thing the read
  declares or stays where it is on the returned side. Also unhomed in both: the relation between
  the returned type and the input (Support.request → Request) stays implicit in v0 and in the
  refactor's sketch alike.
- **One difference in kind:** here the follow reaches *records of the input's own type*
  (requests), and the corpus is then the Support records about them; point 8's membership case
  reaches *people* (a members field or invite/accept pair) and the corpus is those people's
  repos. Both start at the input and follow declared fields; what the closure yields (records to
  join on, or repos to fetch) differs, and the refactor's set grammar would need to say which.
