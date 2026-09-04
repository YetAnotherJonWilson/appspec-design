# DQ-71 landed on the reads refactor — the follow slot, the list-of-reference field kind, the widened revisit door, the role headers, and rider 1

Worktree `../appspec-wizard-trials/reads-refactor`, branch `trial/reads-refactor`, commit `98ed803`
("land: DQ-71 on the reads refactor") on top of `bb456e3` (the refactor trial). This is landing
work, not a trial: it builds what the DQ-71 ruling (decisions-queue entry, 2026-09-02/03) and
the refactor's trial review (`notes/reads-refactor.md` § "Trial review", the eight riders) say,
re-homed from the `trial/dq71-forward` branch onto the read declaration. It reports what
happened; it recommends nothing.

**The story from scratch.** On the Demand board (example #24), people post requests and others
*join* a request to show demand — each join is a small Support record in the joiner's own data
store, pointing at the request. Two similar requests can be *merged*; since the co-spec's
2026-08-30 amendment both sides record it: the absorbed request's owner sets `mergedInto` on
their record, and the absorbing request's owner adds the absorbed request to a `mergedFrom`
list on theirs. The absorbing request's page must then count the absorbed request's
supporters too — following the page's own record forward along `mergedFrom`, through chains,
counting a link only when both owners recorded it, one entry per person, computed fresh when
the page opens. The wizard's read question (T16) had no slot that could say this (the wall of
2026-08-30, DQ-71); the ruling gives it one. Under the reads refactor a "method" is a **read
declaration** — an entry in `reads[]` saying what a read returns, whose repos it draws from
(`from`), and who answers it (`answeredBy`) — so the slot lives on that entry.

## 1. What was built

**A. The follow slot, re-homed onto the read declaration.** A `reads[]` entry may carry
`inputFollows: { field, transitive, reciprocal?, dedupeBy? }` — the trial's four facts, the
trial's semantics: the corpus starts at the record the read's `input` selected and follows
that record's own `field` (a reference, or a list of references, from the input's type back
to that same type) to other records of that type, repeating when `transitive`; a link counts
only where the reached record's `reciprocal` field points back at the record it was reached
from; the gathered records dedupe by `dedupeBy` (`"author"` = one per writer identity, or a
field of the returned type). Homed as **its own slot beside `scope`** on the `Read` type, as
ruled: `scope` is relative to the caller's own records, `inputFollows` to the parameter; and
the follow yields *records to join on*, not *repos to fetch*, so it is not a form of the
`from` set grammar. The home proved honest in the code — nothing had to be forced: the read
node already carries `input`, `returns`, `from`, `answeredBy`, and the check reads them.

*Refusals*, the trial's ten re-based plus the ruled eleventh, each naming the fix: a derived
read; an external contract ("someone else's API answers its own way and will not follow this
spec's links" — the trial's "appview-only" became "declared-contract network reads only"); a
set read (the `from:{set}` form T13 writes); no `input`; an input naming no modeled type; a
`field` the input's type lacks; a `field` that is not a reference or list of references; a
`field` pointing at another type ("the follow stays on dt-request, so chains can continue");
`reciprocal` missing / not a (list of) reference / pointing at another type; **`field` and
`reciprocal` the same field** (new, per the ruling); a `dedupeBy.field` the returned type
lacks. The same check runs at authoring and at the revisit door.

*Literal readings taken:* (i) `reciprocal` is typed exactly like `field` — a `reference` **or**
a `list-of-reference` back to the input's type — because the trial typed both the same way and
the ruling changed only the kind set; the alternative (reciprocal must be a single reference)
was not taken. (ii) `dedupeBy` and `reciprocal` stay optional, as trialed. (iii) The
`list.sub` path convention (the trial's `mergedFrom.request`) is **dropped**: nothing else on
the branch used it — it existed only to reach a reference inside an object-list, which the
new field kind makes unnecessary — so `field` is a plain field name and `inputFollows.field`
names `mergedFrom` directly.

**B. The `list-of-reference` field kind, and the self-reference at T9.** `ListOfReferenceField
{ type:"list-of-reference", refTarget }` joins the closed `Field` union in `src/types/appspec.ts`
(typed like `reference`, list-valued; it joins the object-list sub-field set automatically by the
2026-07-12 "whatever T9 offers" rule). T9's answer type gains `fieldType:"list-of-reference"` +
`refTarget`; its mutation writes the field in one beat, no sub-flow (it re-offers T9 like a
reference does). The field menu now lists, for **every** modeled type including the one being
edited, `reference to <T>` and `a list of references to <T>`; the old `t.id !== target` filter
that hid the current type is removed. *One presentation choice beyond the letter:* the two
self entries are suffixed `(another one of these)` / `(others of these)` so a builder editing
Request reads "reference to Request (another one of these)" rather than wondering whether it
means this record; the alternative (the bare label) was not taken. Nothing else in the engine
enumerates field kinds (`replay.ts`'s field sort is by name; `isReservedField` is unaffected).

**C. The widened revisit door.** The "revisit a read" event (`revisit-read`, DQ-60's door,
renamed on this branch) re-fires T16 targeted at the read. Its fill answer is now
`{ arm:"fill", input?, inputFollows?, description? }` and does **exactly three things**: fills an
*empty* `input` (unchanged — a set input is never overwritten); *sets* `inputFollows` on a read
that has none; *rewords* `description`. Nothing else: a `scope` key in the payload is refused
by name ("an open OQ-flow-4 sliver"), and unbinding/retiring have no payload shape at all.
*Literal reading taken:* "a revisit may set the `inputFollows` slot" was read as **set when
absent** — a second set on a read that already has a follow is refused ("already carries a
follow … the revisit door sets an absent inputFollows and never edits one"), the DQ-60
fill-empty-only boundary extended to the new slot; allowing replacement was the alternative not
taken. `description`, by contrast, is replaced outright — that is what "reword" means. A
follow-only fill queues nothing; a fill that supplies `input` still queues T11 as before.
*One presentation change:* at a revisit the T16 prompt now says what the door can do
("Revisiting the declared read getSupporters. You may fill its caller parameter if it has none
yet, set how its corpus follows … and reword its description … Nothing else changes here")
instead of re-asking the whole authoring question — the forward-form trial's finding that the
screen promised far more than the fill could change. The choice list is *not* trimmed at the
door (see § 8).

**D. The two role-labeled headers.** `inputFollowChoiceGroups` offers every self-referencing
link of every modeled type twice: under **"The link to follow (…)"** as
`input follows: <type>.<field>` and under **"The link they must point back with (…)"** as
`points back with: <type>.<field>` — the same links under each header (a sort, never a filter,
DQ-68; every grouped entry is also in the flat `choices`). The trial's single "Links between
records of one kind" header is gone. The typing rule bounds the list (only links from a type
back to itself), so #24 shows two entries per header. The chains flag and the dedupe rule have
no choice entry — they ride the answer as JSON keys, as ruled (a form UI would carry them).

**E. The riders needing engine changes.** (1) A new `clientMergedTypeIds(doc)` in
`support.ts` — types the app writes that some **non-external** read returns from beyond self
(or names beyond self in a derivation corpus) — replaces the `written ∩ typesReadBeyondSelf`
pair in **three** places: T14's trigger, emission's "written and read beyond self but has no
mergeIdentity" hole, and **T9-enum's tombstone gate** (the third is a ripple the ruling did not
name: the gate used the identical condition, and a tombstone means nothing on a type that
never merges — leaving it un-exempted would have offered a merge-wins value on a type T14 never
asks about). `typesReadBeyondSelf` itself is unchanged and still drives the scope choices'
"Shared collections" header — an externally answered type *is* gathered from everyone.
(2) Rider 4 needed no engine change and got none: plain self reads still produce no `reads[]`
entry; a drill-down/search selection stays on the component's `parameterizes` edge. The
meaning is stated in T6's notes and in the proposed flow prose. Riders 5–8 verified as already
built: `servedBy`/`method` optional on an external contract (the `AnsweredBy` type); a derived
read's `returns` does not count for T14 (derived reads carry no `from`, only their corpus
entries do); the names `reads[]` / `readIds` / `revisit-read`; the two-condition caller-owned
check (`isForeign`: not written AND some network read returns it). The "scope on an external
contract" point is unruled and nothing was changed for it.

## 2. Change made

`git diff --stat bb456e3..98ed803`:

```
 docs/driving.md                                    |   10 +
 docs/proposed-flow-reads-refactor.md               |  174 +-
 docs/replay-authoring.md                           |   46 +-
 sessions/24-demand-sites.refactor.appspec.json     |  693 +++
 sessions/24-demand-sites.refactor.edits.json       |   10 +
 sessions/24-demand-sites.refactor.json             | 6405 ++++++++++++++++++++
 ...trial-composer.2026-09-02-pre-dq71.appspec.json |  127 +      (archived, the pre-DQ-71 probe)
 .../trial-composer.2026-09-02-pre-dq71.json        |  881 +++     (archived)
 sessions/drive-24-refactor.sh                      |   25 +
 sessions/reexpress-transcript.ts                   |  120 +
 sessions/trial-composer.appspec.json               |    1 -
 sessions/trial-composer.json                       |   42 +-
 src/engine/engine.test.ts                          |  215 +
 src/engine/engine.ts                               |   30 +-
 src/templates/support.ts                           |   22 +
 src/templates/t14-merge-identity.ts                |   15 +-
 src/templates/t16-read-declaration.ts              |  179 +-
 src/templates/t6-attach-data.ts                    |    1 +
 src/templates/t9-enum.ts                           |    6 +-
 src/templates/t9-field.ts                          |   26 +-
 src/types/appspec.ts                               |   66 +-
 21 files changed, 8995 insertions(+), 99 deletions(-)
```

Source and docs alone: 11 files, roughly +570 / −60; the rest is session evidence.

**Mechanism in plain English.** The document type gains one field kind and one optional slot
on a read. The read question's answer gains the matching `inputFollows` key; one shared check
(`checkInputFollows`) validates it against the read as it will stand — at authoring against
the answer, at the revisit door against the existing node after the fill's `input` is applied
— and refuses by name. The question's prompt gains one sentence, its guidance one, and its
choice list two headers built from the self-referencing links. The fill arm's mutation applies
its three permitted keys and throws on `scope`. The field menu stops filtering out the current
type and adds a second entry per type; its mutation writes the new kind. One helper narrows
the merge condition to non-external reads and three callers switch to it. The worklist,
dispatch invariants, emission shape, scope logic, T13, T15, T11 are untouched.

**Ripple list** — every rule touched beyond A–E's letter:

1. **T9-enum's tombstone gate** now reads `clientMergedTypeIds` (rider 1's condition), not the
   bare beyond-self set — described under E(1).
2. **T16's prompt became a function of the target** (revisit vs. authoring) — the door's screen
   says what it can do. Presentation only; no replay asserts T16's prompt.
3. **T9's self-entry labels** carry the `(another one of these)` / `(others of these)` suffix.
4. **The `list.sub` path convention** from the forward-form trial was not carried over (nothing
   needed it once the kind exists).
5. **`sessions/reexpress-transcript.ts`** — a new harness: the generic floor-checking replay
   plus the branch's mechanical old→new rules (drop per-type T13 answers; `readServing` →
   `readFrom`; T16 method answers → read declarations; `revisit-method` → `revisit-read`) and
   an edits file (`skip`, `insertAfter`, `whenOnFloor`, `stopBefore`). Every departure from a
   source transcript is logged as an insertion, so the deliberate content change stays visible.
6. **The composer probe session was re-replayed** and its pre-DQ-71 files archived under
   `sessions/archive/trial-composer.2026-09-02-pre-dq71.*` (see § 3).
7. `engine.ts`'s `revisitRead` comment, `t6`'s notes (rider 4), `t14`/`t16`'s notes and
   grounding lines, and `appspec.ts`'s header constraint list were updated to say the new rules.

Nothing else moved: no fixture, no replay script, no worklist rule.

## 3. Typecheck / tests

- `npm run typecheck`: clean (one intermediate `exactOptionalPropertyTypes` mismatch in the
  shared check's parameter type, fixed by typing the read-like parameter's keys as
  `Read[K] | undefined`).
- `npm test`: **24 files / 178 tests passed** — the branch's 171 plus seven new tests in one
  `describe` (`engine.test.ts`, "DQ-71 on the reads refactor"): A's acceptance (slot written
  beside scope; static — the pending queue equals the same read's without the follow; the list
  kind and the single reference accepted in either role; a one-sided follow; a field dedupe);
  A's refusals — **each of the twelve exercised** by regex on its message, and the document
  verified untouched afterwards; D's two headers (exact entries under each; both prefixed forms
  in the flat choices; a link to another type in neither; the trial's header absent); C's door
  (scope refused; the follow typed at the door; set + reword on the existing read; a
  follow-only fill queues nothing; a second set refused; a description-only reword still legal;
  the original empty-input fill; input + follow in one fill; a follow refused when the read has
  no input even at the door); B's menu entries and the written kind; E(1)'s exemption (no T14,
  no hole under an external contract; T14 and the hole under a declared one).
- **Zero existing replays changed.** No replay asserts T16's prompt or choice list; the slot,
  the kind, and the door are all additive; and no fixture has a written type read only through
  an external contract (#5 and #21 write nothing), so the T14 exemption touched no emitted
  fixture.
- **The composer probe:** `sessions/trial-composer.json` was re-replayed from its archived
  transcript with one edit, `skip:[16]` (the old T14 step for Post). The floor matched at all
  23 other steps — proof the identity question did not fire — and `finish` emitted. The new
  document is **identical to the old except that `dt-post` no longer carries
  `mergeIdentity:"per-record"`** (23 steps vs 24; verified by structural comparison after
  removing that one key). That is exactly rider 1's stated effect.

## 4. Re-drive of #24 on the new shape

**Outcome: `emitted`.** Session `sessions/24-demand-sites.refactor.json` (worktree; 161 transcript
entries: 156 questions, 5 events, zero rejected answers, no wall), document
`sessions/24-demand-sites.refactor.appspec.json`. Final document: 4 answers, 14 requirements, 6
data types, **4 reads** (getBoard, getSupporters, getUpdates, getAsksForMyRequests — one fewer
than the forward-form trial's five), 12 components, 4 views, a three-item menu landing on the
board; no `methods[]` key (nothing procedural).

**The re-expression rules applied** (the harness's mechanical rules, from the original
v0-shaped 129 accepted answers): the five per-type T13 topology answers dropped (steps 14, 30,
69, 78, 114 — no such question on this shape; the floor matched T9 → T17 → T9 at each seat);
`readServing:"aggregated"` → `readFrom:"network"` (steps 35, 38, 87, 127, 128) and `"direct"` →
`readFrom:"self"` (step 83); the four T16 method answers (steps 39, 40, 88, 129) → read
declarations with `answeredBy:{contract:"declared"}`, ids kept (`m-get-*`, as the fixture
translations kept theirs), `kind`/`served` dropped — step 129's DQ-68 scope answer thus became a
scoped declared-contract network read, transplanted verbatim. **The one deliberate content
change** was an insertion after step 23 (`mergedInto`): `T9 dt-request {fieldName:"mergedFrom",
required:false, fieldType:"list-of-reference", refTarget:"dt-request"}` — the co-spec's literal
field. **Four structural T14 answers** were inserted where the new shape asked a question the
source never met (after getBoard → Request, getSupporters → Support, getUpdates → Update,
getAsksForMyRequests → Ask): `{collaborate:false}`, the report's own translation row ("each
record distinct"; the co-spec: every record written only by its owner). Total: 128 replayed
answers to the old step 129, floor matched at every one.

**The crossing read — bind, then revise.** The floor at the old step 130 (T16 / r12, the read
"on a request's page, the supporter count and list include the supporters of any request merged
into it"), as presented — prompt tail, and the two new headers verbatim:

> … If it takes a caller parameter: does the corpus also follow the selected record's own links
> to other records of its kind — so that whatever counts for it also counts for those (and,
> through chains, theirs), only where the linked record points back, with one record per person?
>
> Groups: … **The link to follow** (a link from the selected record's own kind back to that same
> kind: the corpus follows it from the selected record outward to others of its kind — through
> chains if you say so — so whatever counts for the selected record counts for those too):
> `input follows: dt-request.mergedInto`, `input follows: dt-request.mergedFrom`; **The link they
> must point back with** (the same links, in the other role: a followed link counts only where
> the reached record points back at the one it was reached from — both sides recorded it; must
> differ from the link followed): `points back with: dt-request.mergedInto`,
> `points back with: dt-request.mergedFrom`

Answered (step 130) with the bind-existing arm: `{"arm":"existing","readId":"m-get-supporters"}`
— edges only, no node. Then (step 131) `{"event":"revisit-read","readId":"m-get-supporters"}`.
The revisit's question queued *behind* the round's pending work (the T2 re-offer, round 3's
T15/T12s/T11 — the event's item takes no cuts, as DQ-60 documented), and dispatched at step 139
with the door's own prompt:

> Revisiting the declared read getSupporters. You may fill its caller parameter if it has none
> yet, set how its corpus follows the selected record's own links to others of its kind (if it
> takes a caller parameter and has no follow yet), and reword its description so it stays true.
> Nothing else changes here.

(same guidance, same choice list and headers as above). Answered:
`{"arm":"fill", "inputFollows": {"field":"mergedFrom","transitive":true,"reciprocal":"mergedInto",
"dedupeBy":"author"}, "description": "…"}`. Accepted first time. After it: one supporters-shaped
read in the document; `c-supporters` binds `r4` + `r12` with `readIds: ["m-get-supporters"]`
only; both requirements' `readIds` name the same read.

**Round 3 (steps 132–141):** T2 exit; T15 forming `c-ask-form` (request page) and `c-asks`
(my-requests page) and joining r11 into `c-my-requests` and r12 into `c-supporters`; four T12s
(two re-confirms from the joins); the asks list's drill-down declined (the owner acts by hand —
no page per ask); placements deferred then supplied; quiescent with no holes. **Round 4
(steps 142–160):** the Settings singleton as in the forward-form trial minus its T13 (T9
defaultKind → T17 manual → T9-enum → T9 done), T15 with the wire arm, T12 form, species-B T11
naming `c-board`, T20 minting `v-settings`, T10's re-offer taken with `keep-default`.
**DQ-70 reproduced, as briefed and not fixed:** the engine accepted the do-data settings form as
the wire's input end at both the T15 wire arm and the species-B T11 and wrote
`c-settings.parameterizes = "c-board"` (the DQ-32 edge), against DQ-62's do-ui prose; the
species-B T11's screen still shows only species A's choices. The T10 proposal's settings item was
again emitted **without a label** (the pre-existing wrinkle). Gate (step 161,
`request-generation`): no items, zero holes; `finish` emitted.

**Co-spec gaps and readings** (recorded, not invented; none stopped a round): the same five the
forward-form trial recorded, minus the first — `mergedFrom`'s shape is now the co-spec's literal
field. Still readings: where the mark-as-merged control lives (joined to the my-requests list,
like mark-fulfilled); r12 joining the one supporters list rather than forming a second (decision
8's one "supporters + count" — now also the ruling's question 4(i)); the menu reaching settings
(the T10 proposal kept); "supporter identity" = the Support record's writer (`dedupeBy:"author"`).
The description reword is mine, composed from decision 6's counting rule and the original
description's "who has joined (with their location on performer requests); the count is the
list's length" — the co-spec settles the rule, not the sentence.

**The emitted slot, verbatim** (the whole read node):

```json
{
  "id": "m-get-supporters",
  "name": "getSupporters",
  "description": "The Support records gathered from everyone's repos for the given request and for every request merged into it: the request's own mergedFrom list is followed, and followed again from each request it reaches (chains), a link counting only where the absorbed request's mergedInto points back at the absorber (both owners recorded it). Who has joined (with their location on performer requests); one entry per supporter — someone who joined two requests that were later merged counts once; the count is the list's length. Computed from live records each time the page is opened; nothing is written when a merge is accepted.",
  "returns": { "dataTypeId": "dt-support", "list": true },
  "input": { "dataTypeId": "dt-request" },
  "from": "network",
  "answeredBy": { "contract": "declared" },
  "inputFollows": { "field": "mergedFrom", "transitive": true, "reciprocal": "mergedInto", "dedupeBy": "author" }
}
```

and the Request type's field: `{ "name": "mergedFrom", "type": "list-of-reference", "refTarget":
"dt-request", "required": false }` — no wrapper.

Pressure points: 1 (merge count) — in vocabulary, on the *existing* read; 2 (asks read) — the
DQ-68 scope transplanted verbatim onto a declared network read; 3 (board filter) — still prose;
4 (conditional fields) — still silent; 5 (co-ownership purpose) — still free text; 6 (session
two, the add-a-kind wall) — not attempted, unblocked by emission.

## 5. What a real builder would see

- **At the field question, editing Request:** the menu now ends with `reference to Request
  (another one of these)`, `a list of references to Request (others of these)`, and the same
  pair for every other type. A builder wanting "the requests merged into this one" finds a
  one-beat answer; the `a list of …` route (object-list) still exists for genuine sub-records.
  #24's first-run finding 4 ("a reference to another of this app's things is not among the
  choices") is closed for the self case; `reference to <other type>` was already offered.
- **At the read question:** one more prompt sentence, one more guidance sentence, and two new
  headers. In #24 each header carries the same two entries. The header text says which role a
  pick fills; a builder can plausibly put `mergedFrom` under "the link to follow" and
  `mergedInto` under "the link they must point back with" from the wording alone — and if they
  pick the same link for both, the refusal says so. What they still cannot know unaided: that
  "through chains if you say so" is a boolean key and "one per person" is `dedupeBy:"author"` —
  the raw-JSON driver's gap, as ruled (the browser UI's controls).
- **At the crossing count:** picking the existing `getSupporters` by name is one click (as
  before); the difference is that the door afterwards **can** fix what that click left false.
- **At the revisit door:** the prompt names the read and the three things allowed. The rest of
  the screen — the four read names, "new", the answered-by line, every `scope in:` entry — is
  still shown beneath it, though none of it is a legal answer at this target (§ 8).
- **A builder of the composer** is no longer asked whether two users can "collaborate on the
  same post" when the only reader of posts is Bluesky's API.

## 6. Consultations (logged)

The implementer and the driver were the same agent, so the drive is not blind; the
expressiveness evidence (§ 4's document) is unaffected, the legibility remarks in § 5 are an
informed reading of the screens. Beyond `docs/driving.md` and the answer-shape catalog (free):

1. **Ground phase, before any change** (as briefed): `notes/reads-refactor.md` whole; the
   DQ-71 entry (all dated notes); the #24 co-spec (decision 6, the data sketch, both run
   records); `notes/trials/reads-refactor/report.md`; `notes/trials/dq-71/forward-form.md`
   (§ 9 especially); `git show 48c7546` on `trial/dq71-forward` (the slot's source); in the
   worktree `driving.md`, `replay-authoring.md`, `proposed-flow-reads-refactor.md`,
   `worklist.ts`'s header and dispatch, `engine.ts`, `driver.ts`, `cli.ts`, `support.ts`,
   `t6`/`t9-field`/`t9-object`/`t9-enum`/`t13`/`t14`/`t16`, `appspec.ts`, `replay.ts`,
   `catalog.test.ts`, `engine.test.ts`'s read fixture and revisit test, fixtures 02/06/09's
   read ids, `drive.sh`, `replay-from-transcript.ts`. Required to build at all.
2. **The original `sessions/24-demand-sites.json`** (main checkout, read-only) and the
   forward-form trial's `trial-24-dq71-forward.json` steps 129–164 — the answers re-expressed
   and, for rounds 3–4, followed where they still applied.
3. **The two emitted composer documents** were diffed structurally to state § 3's claim.
4. **Nothing mid-drive.** Every answer from step 130 on was composed from the floor's own
   presentation, the co-spec, and the forward-form transcript; DQ-70's reproduction was
   recognized from the launching brief.

## 7. Propagation drafted

In the worktree (commit `98ed803`), ready to copy when the branch lands:

- **`docs/proposed-flow-reads-refactor.md`** — replacement prose for `notes/wizard-flow.md`:
  § T6's follow-up clause now states rider 4 (silence = the whole own collection); a new
  **"Edit inside T9"** block (the `list-of-reference` kind; self-reference on the menu;
  T9-object inherits it); § T14 rewritten with the ruled external-contract exemption (and its
  reach into emission and the tombstone gate) and rider 6; § T16 rewritten with the
  `inputFollows` bullet after `scope`, the refusals, the two role headers, the bind-then-revise
  guidance on the bind-existing arm, and the widened revisit door; the consequential edits list
  gains the user-event bullet's rename and re-scoping, T9-object, and the open-questions
  cross-references. Its closing section drafts the **`schema/v0.md` deltas**: the field-kind
  enum line with `list-of-reference` (and the lexicon mapping: an array of strong refs, not of
  objects), `reads[].inputFollows?` with its shape and rules, and a validator-facing note on
  what the revisit door may change post-authoring.
- **`docs/replay-authoring.md`** — answer shapes: T9 (`list-of-reference`, the self entries),
  T16 (the widened fill arm; the `inputFollows` paragraph re-based from the trial's TRIAL
  paragraph, de-trialed; the two headers), and a new idiom "a crossing count revises the
  existing read through the same door".
- **`docs/driving.md`** — the revisit door's three things and the bind-then-revise sequence.

Design-repo sections each replaces or feeds (not written by this landing):

- **`schema/v0.md`** — the fields block's `type` enum and `refTarget` clause; a new
  `reads[].inputFollows?` entry beside `scope` (inside the refactor's own `reads[]` propagation);
  the revisit note. From the proposed-flow doc's last section.
- **`notes/wizard-flow.md`** — §§ T6 (follow-up clause), T9 (menu + kinds), T9-object (one
  line), T13/T14/T16 (whole), the "Revisit a method" user-event bullet (rename + widened scope),
  the Two-layers section's invariant 3 and family list, T8/T18/emission-completeness lines, the
  vocabulary sweep. From the proposed-flow doc.
- **`notes/open-questions.md`** — OQ9: the DQ-71 note closes (parameter-relative corpora have
  their own slot; the scope grammar's boundary holds); OQ-flow-4: the revisit door's widening
  recorded, with scope-edit, unbind, retire listed as still open, plus rider 2's tombstone
  late-door sliver naming #24 session two as the forcing run, and rider 3's dormant procedure
  door.
- **`notes/decisions.md`** — DQ-71's promotion (the six-point ruling + the field kind; the
  slot as landed, with the re-based refusal list and the field ≠ reciprocal rule; the
  2026-08-30 general principle); the refactor's 2026-09-01 entry's To-apply list gains the
  eight riders as landed (rider 1's reach into the tombstone gate stated; rider 4's meaning
  stated; riders 5–8 as verified) and the slot names.
- **`examples/apps/24-demand-sites.md`** — a run record for this re-drive (the first emission
  on the canonical shape; DQ-70 reproduced; the unlabeled settings item); status moves off
  `blocked`; session two becomes runnable.
- **`notes/decisions-queue.md`** — DQ-71's Status bullet: applied on the branch, commit
  `98ed803`; DQ-70 gains a fourth reproduction.

## 8. Honest limits

- **The declaration's consumers never ran.** No generator built the closure, checked a
  handshake, or deduped anything; "one supporters read carrying the slot" is a claim about the
  document. Cycle handling in a transitive follow is left to implementation.
- **One forcing example, self-links only.** The follow stays on the input's own type; the
  entry's other candidates (quote-replies, sub-events, reposts' likes) were not driven and
  some may need a cross-type follow.
- **The revisit door's choice list is not trimmed.** The prompt now says what the door does,
  but the screen still lists every read name, "new", the answered-by line and every scope entry
  beneath it — none of them legal at a read target. Presentation debt, not a rule.
- **"Set when absent" for the follow is my reading** of "a revisit may set the `inputFollows`
  slot"; a ruling that a revisit may *replace* a follow would be a one-line change.
- **`reciprocal` typed as reference-or-list** is likewise a reading (the trial typed both roles
  alike); only the single-reference back-pointer is exercised in any session.
- **`scope` and `inputFollows` together** are still untested in any session (#24's scoped read
  and its followed read are different reads); so is a follow beside `servedBy`, and a
  `list-of-reference` as the *reciprocal*.
- **Scope entries now list `dt-request.mergedFrom`** as a `scope in:` field (the trial noted the
  same for its object-list). The DQ-67 typing does not refuse a list-valued `in.field`; whether
  it should is unruled, and the DQ-68 "by must be a reference" rule was not extended to the
  list kind.
- **The composer's T14 removal is verified only by the replay's floor checks and the document
  diff**; no test asserts the composer session itself.
- **`sessions/24-demand-sites.json`, `22-if-you-like.json`, `25-*.json` in the worktree** still
  carry old-shape answers (historical records, untouched, as the refactor report said). The
  canonical #24 session for the design repo's orbit is now `24-demand-sites.refactor.json`;
  what to do with the main checkout's v0-shaped `24-demand-sites.json` when the branch lands is
  a landing question, not settled here.
- **Session two (the add-a-kind evolution wall) was not attempted**; emission unblocks it.
- **Same agent built and drove.** Legibility findings in § 5 are inferred from wording.
