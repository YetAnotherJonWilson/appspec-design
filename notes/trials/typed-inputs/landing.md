# Typed inputs landed on the reads refactor — DQ-69 + DQ-70 (two sources per input, the multi-type return, the per-row facet, the declared sort, the fixed-value candidate rule)

Worktree `../appspec-wizard-trials/typed-inputs`, branch `land/typed-inputs`, commit `86886dd`
("land: typed inputs (DQ-69 + DQ-70) on the reads refactor") on top of engine main `98ed803`
(the reads refactor + the DQ-71 landing). This is landing work, not a trial: it
builds what the 2026-09-04 ruling (`notes/decisions.md` § "DQ-69 + DQ-70, ruled together") says,
porting the DQ-69 option-1 trial's three query slots (`trial/dq69-opt1`, `3c65964`, written
against the old `methods[]`) onto the read declaration, and adding the ruling's typed inputs, the
two sources, the sort, and the candidate narrowing. It reports what happened; it recommends
nothing.

**The story from scratch.** Two apps were stuck on the same missing idea. In the mental-health
community (example #25), the main page is one division's feed: *resources* (a book, a therapist)
and *ideas* (a thought, a question) mixed together, newest first, each with "N people marked this
helped me — and who". Every post and every mark lives in its author's own data store, so the page
is gathered across everyone — a *read* the wizard asks about at its **read question**. That
question could name only one kind of returned record, had no way to say "each row also carries a
count", and could take only a *record* as its parameter — never a *value* such as "which
division". The app walled there on 2026-08-29 (DQ-69). In the Demand board (#24), people set a
default kind (performer, app, product) in a settings record so the board opens on it; the wizard
accepted the settings *form* as the thing that "drives" the board, while the flow's own rule said
only a control the reader operates (a picker, a search box) may drive a display, and the board's
read declared no parameter for anything to fill (DQ-70). The ruling of 2026-09-04 reframed both:
a read, a component, or a view takes **inputs**, the way a UI component takes props — each named
and **typed** (a record of a kind; one value of a fixed-value field such as `kind` or `division`;
or a fixed list) — and each input has **two separate sources**: a **starting** source (where its
value comes from before the reader does anything — a field of the reader's own saved settings
record, or a constant) and a **live** source (a control the reader operates, wired through the
existing "keep it separate, and wire it" connection, which now names the input it fills). The
setting is the starting source; the picker is the live source; a form is never a live source. On
top of that, a gathered read may return **several kinds as one list**, carry a **per-row facet**
(the count and authors of records pointing at each row), and **declare its sort** by a field.
This landing builds all of it, re-drives #25 whole and #24's fourth round, and both reach an
emitted document.

## 1. What was built

**Point 1 — typed inputs.** `inputs: [{ name, type, startsFrom? }]` on a read, a component, and a
view (`src/types/appspec.ts`: `TypedInput`, `InputType`, `StartingSource`). `type` is one of
`{ dataTypeId }` (a record), `{ field: { dataTypeId, field } }` (one value of a field that must be
an enum, a reference, or a list of references), `{ enum: [...] }` (a fixed list, non-empty and
distinct). Names are unique on the node. *The landing decides:* **`input` is removed**, not kept
as sugar — the ruling leaned to "one case of `inputs[]`" and a second spelling of the same fact
would be a slot with two forms. The old key is refused by name at authoring and at the door
("the single `input` slot is gone"), so a stale driver learns the new shape. **`inputFollows`
gains an optional `input`** naming which record-typed input the follow is relative to; required
when the read declares several record inputs, absent otherwise (the read's one). The set
question's data-derived form `{ of: "input", field }` gains the same optional `input`.

**Point 2 — two sources, type-checked.** The **live** source is the `parameterizes` edge,
which may now be `{ target, input }` (`ParameterEdge = string | { target; input }`). *The landing
decides:* the object form is **required whenever the target component declares any input** (its
own or a bound read's) and **refused where it declares none**; the bare string form survives for
a drill-down (a view) and for a search narrowing a plain self read — the reads refactor's rider 4
case, where the target has no read entry and therefore no input to name (fixtures #6, #9, #21
keep their edges unchanged). The source must be a **do-ui piece**: it realizes at least one
`do-ui` requirement and no `do-data` one — checked at T11 species B and at T15's wire arm, the two
places the edge is drawn. That is DQ-70's fix; the refusal names the fix ("a saved value that a
display should START from is the input's startsFrom, declared at the read question"). A source
that declares its own typed inputs must hold one of the same type as the input it fills. The
**starting** source `startsFrom` is `{ dataTypeId, field }` or `{ constant }`. *The landing
decides:* a saved field must belong to a **singleton** type — the reader's one record — because
a collection would leave a generator asking *which* record; the ruling's only example is
`Settings.defaultKind` and its test was generator-buildability. Type checks: an enum field's
saved values must all be legal values of the input; a reference (or list) starts a same-kind
input at the same target, or a record-typed input at that target (single reference only); a
constant must be one of a closed-list input's values and never a record. A control's own input
may start from the same saved field as the display it drives (#25's picker does).

**Point 3 — the declaring question asks the starting source.** T16 (and T13) take
`startsFrom` inside each `inputs[]` entry; T12 takes a component's `inputs`; T20's split arm
takes a view's. The grouping step's wire arm keeps its do-ui recognition rule and now refuses a
form before anything lands. *The landing decides — the revisit door:* yes, it may set a starting
source. The fill answer is `{ arm:"fill", inputs?, starts?, inputFollows?, description? }` and does
four things, each **set-when-absent**: `inputs` adds inputs the read does not yet declare (each
with its starting source — the DQ-60 door per named input; a declared input is refused, never
overwritten); `starts: [{ input, startsFrom }]` sets a starting source on a declared input that
has none; `inputFollows` sets an absent follow; `description` rewords. `scope`, `returns`,
`rowFacet`, `orderBy` keys are refused by name. This is the forcing case, not a nicety: in both
apps the read is declared rounds before the Settings singleton exists, so the starting source
can only arrive through the door (DQ-60's no-forward-reference rule).

**Point 4 — the multi-type return.** `returns: { dataTypeIds: [...], list: true }` (ported from
option 1 (a) unchanged): at least two distinct modeled types, always a list. Every rule that read
"the returned type" now reads every returned type: `scope.by` (and the DQ-68 records-themselves
typing), the follow's `dedupeBy`, `orderBy`, the facet's pointing rule, T14's structural trigger,
emission's merge-identity hole, the tombstone gate, `isForeign`, and the scope headers' sort. The
feed's component is a plain `list` with no `bindings.union`, as the trial read it.

**Point 5 — the per-row facet.** `rowFacet: { dataTypeId, count?: true, authors?: true }` — the
ruling's booleans, not the trial's `carries[]`. The facet type must be a collection with a
reference **or a list of references** pointing at every returned type (*a reading beyond the
trial:* DQ-71 made the list kind a pointing kind, so it counts here too), and at least one of
count/authors. Refused on a derived read. *The landing decides:* the facet's type is **not**
"read beyond self" — no copies of its records reach the client, only a count or authors derived
where the rows are gathered — so it does not trigger T14 and sorts under "Your own collections"
at later scope questions (visible in #25's round 3 screen).

**Point 6 — the declared sort.** `orderBy: { field, direction: "asc" | "desc" }`; the field must
exist on every returned type; refused on a derived read. No choice entry — it rides the answer
as keys, like DQ-71's `transitive`.

**Point 7 — nothing engine-side for the picker** beyond what the drive exercised: a do-ui piece
realized `open`, declaring its own input at T12, wired at T15/T11.

**Point 8 — candidate narrowing.** The read question's parameter candidates are `input record:
<type>` for each type and `input field: <type>.<field>` for **fixed-value fields only**; a
free-text or date field never appears, and answering with one is refused. #25's screen shows
five field entries where the trial showed nine — the ruling's own count. A fourth new header,
*Starting sources*, lists `starts from: <singleton>.<field>` for every fixed-value field of every
singleton type (empty until a singleton exists).

**Where the checks live.** One new module, `src/templates/inputs.ts` (245 lines), holds every
check — `checkTypedInputs`, `checkReturns`, `checkRowFacet`, `checkOrderBy`, `recordInput`,
`assertDoUiPiece`, `componentInputs`, `inputTypeEquals` — and the six templates call it; nothing
is checked in two places. `support.ts` gains `returnedTypeIds` and `edgeTarget`.

## 2. Typecheck / tests

- `npm run typecheck`: clean.
- `npm test`: **24 files / 187 tests passed, 0 skipped** — main's 178 plus nine in one
  `describe` (`engine.test.ts`, "typed inputs (DQ-69 + DQ-70 …)"): the whole #25 feed in one
  answer, with T14 firing for both returned types and not for the facet's type, and the four new
  headers' exact entries (free text absent; only the singleton's fixed-value fields as starting
  sources); every input type and both starting-source forms accepted, the old key refused;
  the free-text parameter refusal (point 8) and the unmodeled/empty/repeating refusals; **nine
  starting-source mismatches** each refused by name (a constant outside the values, a constant
  for a record, a collection type, a missing field, a text field, an enum whose values the input
  cannot hold — both for a field-typed and a fixed-list input — a non-reference for a record
  input, an unmodeled type); the multi-type return's three refusals, the facet's five (derived,
  no returns, singleton, a type pointing at only one returned type, nothing carried), the sort's
  three (a field one type lacks, a bad direction, derived); the live source naming its input,
  the bare edge refused where the target declares one, a wrong name, a missing target, a
  control whose own input is a different type, a component input shadowing a read's, and a
  view's inputs checked and written; **the DQ-70 refusal at T15's wire arm and at T11** (a form
  as the source), plus a component with no do-ui requirement; the door adding an input, setting
  a starting source (queueing nothing), refusing returns/facet/sort keys, refusing a second
  starting source and a re-declared input, and adding a new input beside a declared one; a
  follow naming its record input when there are several.
- **Existing tests changed (three, each an expectation of the old rule, not a breakage):**
  (i) the DQ-60 "revisitRead fills only the empty input slot" test — its payloads used `input`;
  now `inputs`, and its "second fill is a silent no-op" expectation became "a second fill is
  refused by name" (the ruling's set-when-absent, per named input); (ii) the OQ9(b) header test
  asserted the scope headers at indices 0 and 1 — the ruling's four groups precede them, so it
  finds them by label, relative order still asserted (the same change the option-1 trial made);
  (iii) the DQ-71 block's shared `base` read used `input` — now the named `request` input, with
  the two "no input" refusal regexes re-worded.
- **Fixtures changed (two, mechanically):** #6's `m-get-reviews-for-place` and #9's
  `m-get-ratings-for-media` — `input: { dataTypeId }` → `inputs: [{ name, type: { dataTypeId } }]`,
  the name being the type id minus `dt-` (`place`, `media`). Their replays' T16 answers followed
  (replay-06's late fill, replay-09's inline input). The three species-B edges in fixtures
  (#6, #9, #21) are untouched: each targets a component whose read declares no input, so the
  bare edge is the legal form. No other fixture or replay changed.

## 3. Re-drives

**#25 whole — outcome: `emitted`.** Session
`sessions/25-mental-health-community.typed-inputs.json` (worktree; 105 entries: 100 questions,
5 events, zero rejected answers, no wall), document
`sessions/25-mental-health-community.typed-inputs.appspec.json`: 4 answers, 7 requirements, 4
types, **1 read**, 8 components, 3 views, a three-item menu. Helper
`sessions/drive-25-mental-health-community.typed-inputs.sh`; the original's steps 1–46 were
re-expressed with `sessions/reexpress-transcript.ts` (its mechanical rules, plus one new one:
`input` → `inputs`) and an edits file. *Adaptations:* the three per-type topology steps dropped by
rule (14, 28, 37 — no such question); step 46's `readServing:"aggregated"` → `readFrom:"network"`;
two insertions from the amended co-spec — `createdAt` (a `date`, required) on Resource after
step 21 and on Idea after step 31. Floor matched at all 45 replayed answers.

The old wall's floor (T16 / r1) cleared in one accepted answer — the read declared with
`returns: {dataTypeIds: [dt-resource, dt-idea], list: true}`, `inputs: [{name: "division", type:
{field: {dataTypeId: "dt-resource", field: "division"}}}]` (no starting source yet: Settings did not
exist), `rowFacet: {dataTypeId: "dt-helped", count: true, authors: true}`, `orderBy: {field:
"createdAt", direction: "desc"}`, `answeredBy: {contract: "declared"}`. Then T14 for Resource and
for Idea (`collaborate: false` — every record written only by its owner), and round 1 as the
option-1 trial drove it (four components, the feed a plain `list`, no post page, one Division
view). Round 2 (my posts): a self read over both types, the DQ-31 union render — *a reading:* with
`createdAt` now on both types the shared facet is `renderBy: "createdAt"` (the trial used
`division`, the only shared field then); the co-spec names none. Round 3 (the remembered
default): the Settings singleton, then **`revisit-read` on the feed** fired the moment the
singleton existed; its question dispatched after the round's realization and before placement
(the event's item takes no cuts), and the fill was `{arm: "fill", starts: [{input: "division",
startsFrom: {dataTypeId: "dt-settings", field: "defaultDivision"}}], description: …}` — accepted
first time. The settings form was a **plain group, no wire**. Round 4 — the picker — entered as
its own line of thought in the amendment's words ("The division page also carries a division
picker, so I can switch division on the page"): a do-ui requirement, formed with T15's **wire
arm** (the DQ-62 late-arrival shape; the counterpart feed already formed), realized `open` with
`inputs: [{name: "division", type: {field: {…division}}, startsFrom: {…defaultDivision}}]` — the
control's own input starting from the same saved field — then T11 species B `{species:
"input-to-read", readComponentId: "c-division-feed", input: "division"}`, placed above the feed.
Gate: no items. `finish` emitted. The emitted read node and the picker, verbatim:

```json
{ "id": "m-get-division-feed", "name": "getDivisionFeed",
  "returns": { "dataTypeIds": ["dt-resource", "dt-idea"], "list": true },
  "inputs": [ { "name": "division",
                "type": { "field": { "dataTypeId": "dt-resource", "field": "division" } },
                "startsFrom": { "dataTypeId": "dt-settings", "field": "defaultDivision" } } ],
  "rowFacet": { "dataTypeId": "dt-helped", "count": true, "authors": true },
  "orderBy": { "field": "createdAt", "direction": "desc" },
  "from": "network", "answeredBy": { "contract": "declared" }, "description": "…" }

{ "id": "c-division-picker", "componentType": "open", "acceptedAsTerminal": true,
  "bindings": { "requirementIds": ["r7"] },
  "inputs": [ { "name": "division", "type": { "field": { "dataTypeId": "dt-resource", "field": "division" } },
                "startsFrom": { "dataTypeId": "dt-settings", "field": "defaultDivision" } } ],
  "parameterizes": { "target": "c-division-feed", "input": "division" } }
```

Setting → picker's start → feed's live value, with the feed's own start on the same field: the
ruling's "opens on my default division, switchable", every fact declared. Pressure points: 1
(a mark at one of two types) — passed as before, the exactly-one rule still in prose; 2 (count
per row) — the facet; 3 (the page parameterized by a value, opened on the default) — the typed
input with both sources; 4 (two types as one stream) — the multi-type return.

*Co-spec gaps and readings (recorded, not invented):* **(a)** the picker has no "Stated to the
wizard" sentence — decision 7's amendment added it without one; the driver entered it as a
fourth round in the amendment's own words, after the Settings round so its own starting source
could be declared at its realization (had it been in round 1, no door could have set that
later — see § 7). **(b)** "My posts" names no ordering facet; `createdAt` is the reading. **(c)**
The picker's realization is `open` (a no-data do-ui piece — DQ-20), its description mine. **(d)**
The division input's type names `dt-resource.division`; Idea's `division` has the same values,
and nothing in the ruling ties a field-value input to the returned types, so no rule was
invented (see § 7).

**#24 round 4 — outcome: `emitted`.** Session `sessions/24-demand-sites.typed-inputs.json`
(worktree; 162 entries: 156 questions, 6 events, zero rejected answers, no wall), document
`sessions/24-demand-sites.typed-inputs.appspec.json`: 4 answers, 14 requirements, 6 types, 4
reads, 12 components, 4 views. Helper `sessions/drive-24-demand-sites.typed-inputs.sh`. The
refactor-branch session's 141 accepted entries (rounds 1–3, through the DQ-71 crossing count)
were re-expressed into a fresh session with the harness (`stopBefore: 142`); its two T16 answers
carrying `input: {dataTypeId: "dt-request"}` (getSupporters, getUpdates) became the named
`request` input by the mechanical rule; the floor matched at every step and the session was
quiescent at the end of round 3. Round 4 then: the Settings singleton exactly as before (T6 new →
T7 → T8 → T9 `defaultKind` → T17 → T9-enum → T9 done → T6 decline), **`revisit-read` on
`getBoard`** fired once the singleton existed, T2 exit, **T15 as a plain group** (no wire), T12
form, then the door — its screen offering `starts from: dt-settings.defaultKind` — answered with
`{arm: "fill", inputs: [{name: "kind", type: {field: {dataTypeId: "dt-request", field: "kind"}},
startsFrom: {dataTypeId: "dt-settings", field: "defaultKind"}}], description: …}` (the board read
had declared no input at all; the kind filter was prose — so the door's original add-an-input
arm carried the starting source in the same entry). T20 placed the settings page; T10's re-offer
kept the menu; gate clean; emitted. **The `parameterizes` edge left the document**: `c-settings`
carries none, and no species-B question was asked anywhere in round 4. The board read, verbatim:

```json
{ "id": "m-get-board", "name": "getBoard",
  "returns": { "dataTypeId": "dt-request", "list": true },
  "from": "network", "answeredBy": { "contract": "declared" },
  "inputs": [ { "name": "kind", "type": { "field": { "dataTypeId": "dt-request", "field": "kind" } },
                "startsFrom": { "dataTypeId": "dt-settings", "field": "defaultKind" } } ],
  "description": "The board: open requests gathered from everyone's repos, one kind at a time — the read's kind input (one value of Request.kind), which starts from the viewer's own Settings.defaultKind so the board opens on their remembered default. Fulfilled requests and requests merged into another are left out; the open-only and not-merged filtering is done by the app over what this returns." }
```

**DQ-70, refused rather than reproduced.** On a scratch copy of the session at the round-4
grouping question, the 2026-09-03 answer (`wire: {inputComponentId: "c-settings"}`) now comes back
`accepted: false`:

> T15 wire (the live source): c-settings stores something (it realizes do-data r14) — a live
> source is a control the reader operates (do-ui), never a form. A saved value that a display
> should START from is the input's startsFrom, declared at the read question (DQ-70)

*Co-spec gap:* decision 8 says the board's kind is "switchable" and decision 10 says a switcher
is the live source "if authored as a do-ui control", but none of the four intent sentences names
one — so no switcher was authored and the board's `kind` input has a starting source only (a
filter the reader cannot change on the page, in the ruling's words). The open-only and
not-merged filters remain description (pressure point 3's other half; unruled). The settings
menu item is again emitted without a label (the pre-existing T10 wrinkle).

## 4. What a builder sees at the screen

- **At the read question:** the prompt now asks, in order, what it returns (one kind, or several
  as one list), its caller inputs each named and typed, *where each input starts* (a saved
  setting or a constant) with the live control explicitly deferred to the grouping step, the
  per-row count, the sort, and then who answers. Four new headers precede the scope's: *Returns*,
  *Per-row facets* (#25: one entry — "Helped pointing at Resource / Idea (count / authors)"),
  *Caller parameters — typed inputs* (#25 round 1: three record entries and five field entries;
  `title`, `body`, `why`, `link`, `createdAt` absent), and *Starting sources* (empty in round 1;
  "starts from: dt-settings.defaultDivision" from round 3). The guidance's first sentences say
  the two-sources idea in the app's own terms ("'which division' is one value of the division
  field … Each input has two separate questions"). What a builder still cannot know unaided: that
  a fixed list, a constant and the sort are JSON keys with no entry, and that the field-value
  parameter is typed on one type even when the return has two.
- **At the revisit door:** the prompt names the read and its four allowed things; "starts from:
  …" is on the screen the moment a singleton exists. The rest of the choice list (every read
  name, "new", every `returns:` / `input record:` / `scope in:` entry) is still shown beneath it
  though none is a legal answer there — the DQ-71 landing's presentation debt, now longer.
- **At the grouping question for the settings form:** the four choices are unchanged, and "keep
  it separate, and wire it" still reads as the natural pick for "a setting that drives the
  board" — the DQ-68 option-2 trial's legibility finding stands. The difference is that picking
  it is now **refused with a sentence that says where the setting goes** instead of silently
  writing a wrong edge. The T15 guidance itself does not yet say it.
- **At the picker's realization:** a builder declares the control's own input and its start in
  the same JSON as the realization; nothing on the T12 screen mentions inputs (the template's
  prompt and choices are unchanged — an honest limit; the catalog line documents the key).
- **At the wire question for the picker:** the species-B prompt is unchanged ("which read does
  it drive?"); the answer must now also name *which input* — the refusal lists the target's
  inputs, so a wrong or missing name is corrected in one round trip.

## 5. Ripple list

Every rule, template, fixture or replay touched beyond the eight points' letter:

1. **`input` removed from `Read`, `T16NewAnswer`, `T16FillAnswer`, `T13Answer`** — the ruling's
   "one case of `inputs[]`", taken literally; the old key refused by name (three places).
2. **`ReadSet`'s data-derived form and `InputFollow`** each gain an optional `input` name.
3. **`ParameterEdge`** replaces the bare string on `Component.parameterizes`; `support.ts`'s
   `topLevelViewIds` and `reachableViewIds` read the target through `edgeTarget`.
4. **T13** shares the returns/inputs checks (a multi-type return is legal on a set read; a facet
   and a sort are *not* offered there — no example needed them, recorded in its notes).
5. **T12** gains `inputs` on the componentType/inlay/open arms and a name-clash check against
   bound reads' inputs. **T20**'s split entries gain `inputs`.
6. **T15's wire arm** checks the input end is a do-ui piece before pass 2 (the DQ-70 fix's
   second seat). **T11**'s species B: the do-ui check, the input name, the type check.
7. **`typesReadBeyondSelf`, `clientMergedTypeIds`, `isForeign`, `scopeChoiceGroups`,
   `checkInputFollows`' dedupe, the scope `by` typing** — "the returned type" → every returned
   type (same rules, plural; the option-1 trial's ripples 1–2, re-homed).
8. **The facet type does not count as read beyond self** (a reading; § 1 point 5).
9. **T6's silence note** no longer says a field-value filter has no slot.
10. **Fixtures #6 and #9, replays 06 and 09** — the mechanical `input` → `inputs` translation
    with the `place` / `media` names.
11. **`sessions/reexpress-transcript.ts`** — one more mechanical rule (`input` → `inputs` on
    T13/T16 answers and fills). Two edits files, two drive helpers, two sessions and their
    emitted documents added; the historical sessions (`24-demand-sites.refactor.json`,
    `25-mental-health-community.json`, `trial-composer.json`) untouched.
12. **`docs/replay-authoring.md`** (T13, T16, T15, T12, T11, T20 lines; two idioms),
    **`docs/driving.md`** (the door's four things; the setting-is-a-starting-source rule),
    **`appspec.ts`'s header constraint list**, **`engine.ts`'s `revisitRead` comment**.

Nothing else moved: no worklist rule or invariant, no dispatch change, no emission change
beyond the nodes carrying new keys, T14/T9/T17/T18/T10/T19 untouched.

## 6. Propagation drafted

In the worktree, ready to copy when the branch lands:

- **`docs/proposed-flow-typed-inputs.md`** — replacement prose for `notes/wizard-flow.md`,
  written to sit on top of `docs/proposed-flow-reads-refactor.md`: the T6 silence note; T16's
  intro paragraph (the reframing), the `returns` / `inputs` / `rowFacet` / `orderBy` bullets,
  the four typed headers and the point-8 candidate rule, the widened revisit door, the queues
  line; T13's declaration shape; T11 species B typed; T15's wire rule and the "not where a
  setting is attached" sentence with DQ-32/DQ-20(b) restated; T12's `inputs` bullet; T20's one
  sentence; the consequential edits (the precedent walk as flow-doc lines; the vocabulary
  sweep). Its closing section drafts the **`schema/v0.md` deltas**: `returns` widened,
  `inputs?` on reads/components/views with its rules, `parameterizes` widened with the
  validator's do-ui rule, `rowFacet?`, `orderBy?`, and the revisit note extended.
- **`docs/replay-authoring.md`** and **`docs/driving.md`** as in § 5.

Design-repo sections each feeds (not written by this landing): `schema/v0.md` (the six deltas);
`notes/wizard-flow.md` (§§ T6, T11, T12, T13, T15, T16, T20, the revisit-read user-event
bullet, the vocabulary sweep); `notes/decisions.md` (the 2026-09-04 entry's shape block replaced
by the shape as landed — `inputs[]` replacing `input`, `parameterizes`' two forms, the singleton
rule, the door's `starts` arm, the facet's list-of-reference pointing and T14 exemption, the
`inputFollows.input` name); `notes/open-questions.md` (OQ-flow-4: the door's four things; a
component's inputs have no door; OQ9(b) untouched); `examples/apps/25-mental-health-community.md`
(a run record for this emission — the first; the picker's missing intent sentence; the `renderBy`
reading; status off `blocked`); `examples/apps/24-demand-sites.md` (a run record: round 4
canonical, DQ-70 refused, the switcher gap, the unlabeled item; session two runnable);
`notes/decisions-queue.md` (DQ-69/DQ-70 status: applied on the branch); fixtures #6/#9 in
`examples/` (the `inputs` translation).

## 7. Honest limits

- **The declarations' consumers never ran.** No generator read `startsFrom`, filled an input
  from a `{ target, input }` edge, interleaved a multi-type return, counted a facet, or sorted by
  `orderBy`; emission proves the engine accepts the documents.
- **The field-value input is typed on one type.** #25's `division` input names
  `dt-resource.division`; the feed also returns Idea, whose `division` happens to have the same
  values. The ruling types the value, not its use, so no rule ties a field-value input to the
  returned types — a generator filtering Idea rows by it relies on the value sets matching.
- **The singleton rule for a saved starting source is a reading**, and stricter than the
  ruling's words ("a field of a saved record"); a ruling that a collection's field may start an
  input would need a way to say which record.
- **A component's own inputs have no late door.** #25's picker could declare its starting
  source only because it was authored after the Settings singleton; a control modeled in round 1
  would have carried its input without a start and nothing could add one later. The read's
  input carries the page's opening default either way.
- **The live source's type check is weak for the common case.** A search box or picker that
  declares no inputs of its own (#6, #9, #21, and any `open` control without `inputs`) passes
  unchecked, as before; only a control that declares its input is compared.
- **The picker's round has no intent sentence in the co-spec**, and the choice to run it as a
  fourth round (rather than inside round 1) was made so its starting source could be declared —
  a driver's sequencing decision the co-spec does not settle.
- **A set read (T13) cannot carry a facet or a sort**, and no session exercises a multi-type
  return, a typed input with a starting source, or a data-derived set naming its input on T13.
- **The `{ enum }` fixed-list type, `{ constant }` starting sources, several inputs on one read,
  a reference-typed input's starting source, and a view's inputs** are exercised only in unit
  tests, never in a session.
- **The revisit door's screen is longer, not trimmed**; the T12 and T15 prompts say nothing
  about inputs or the do-ui rule (the catalog and the refusals carry them).
- **The trial's known softness stands:** a facet type with two references at the same target
  cannot say which one counts.
- **Same agent built and drove.** The legibility remarks in § 4 are an informed reading of the
  screens, not evidence an ordinary builder would sail through.
