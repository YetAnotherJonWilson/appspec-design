# DQ-69 trial — option 1: extend the method vocabulary (union return, per-row facet, field-value parameter)

Trialist report, 2026-08-29. Worktree `../appspec-wizard-trials/dq69-opt1`, branch
`trial/dq69-opt1`, commit `3c65964`. App re-driven: example #25, the mental-health community.

**The story in one paragraph.** The mental-health community is a public board split into
*divisions* (anxiety, grief, …). Its main page is one division's feed: *resources* (a book, a
therapist, with a link) and *ideas* (a thought, a question) mixed together newest first, and
beside each post how many people marked it "this helped me" and who they were. Every post and
every mark lives in its author's own repo, so the page is gathered across everyone — an appview
query, which the wizard models as a *method*. The original run stopped at the **method question**
(the step where the builder describes that server-side query): its "what does it return?" slot
takes exactly one record type, nothing says "each row also carries a count", and its parameter
slot takes a record type while the page's parameter (which division) is a value of a field. This
trial added those three things to the method vocabulary and re-drove the app. **The wall clears in
one answer and the app reaches emission**; the rest of the drive met no new wall.

## 1. Option tried

The entry, verbatim (`notes/decisions-queue.md`, DQ-69, option 1):

> **Extend the method vocabulary to say what the page is** — three small additions, the
> server-side counterparts of things the flow already has: **(a)** a union return
> (`returns: {dataTypeIds: [...], list: true}` — the server-side twin of DQ-31's client-side
> union); **(b)** a per-row aggregate facet (each returned row carries a count and/or the authors
> of a second type's records pointing at it — a derived facet on a collect, not a second read);
> **(c)** a field-value parameter (`input` may name a field of the returned type, not only a
> record type). Costs: three schema entries, T16 wording and choices, engine typing + refusal
> tests, the DQ-31 union's component render extended to an aggregated source (or a second union
> species). Ripple: (b) blurs DQ-21/DQ-26's collect-vs-derive line on one method (a collect whose
> rows carry a derived value); (c) also settles #24's board filter finding.

**The literal reading taken.**

- **(a)** `returns` may be `{ dataTypeIds: [...], list: true }` exactly as the entry writes it: at
  least two distinct ids, each an already-modeled type (the DQ-60 no-forward-reference rule),
  and `list` fixed `true` (a union return is always a list). Not restricted to `served:
  "appview"` — the entry names no such restriction. The *component side* took the entry's
  parenthetical "or a second union species": the read's component binds the method and its
  render derives from `returns.dataTypeIds` (the DQ-23 rule, "render derives from `returns`"),
  so it needs **no** `bindings.union` — the server has already merged. DQ-31's `bindings.union`
  was left as the client-side case.
- **(b)** The entry gives no JSON; the shape chosen is the smallest that says what the sentence
  says: `rowFacet: { dataTypeId, carries: ["count" | "authors", ...] }` — one facet, over one
  second type, carrying a non-empty subset of {count, authors}. "Pointing at it" is read as: the
  facet type carries a `reference` field targeting **each** returned type (Helped's `resource`
  and `idea`), checked at authoring. "A derived facet on a collect" is read as: allowed only on
  `served: "appview"` and only with a declared `returns`; it does not make the method `computed`.
- **(c)** `input` may be `{ field }` — a field of the returned type, and for a union return a
  field **every** member carries (the DQ-31 `renderBy` rule mirrored). The type is implied by
  `returns`, so the field form does not repeat it. Refused with no `returns` or on a field some
  returned type lacks. It still queues T11 like a record input; the runtime value rides
  `parameterizes` as before.

**Alternatives not tried.** (a) restricting the union return to appview methods; a component-side
`bindings.union` on the method-bound feed (would need a `renderBy` facet both types share — see
the co-spec gaps below). (b) an explicit `via: [fieldName]` naming which reference field does the
pointing instead of computing it; several facets per method; other carried values (a sum, the
latest). (c) `{ dataTypeId, field }` naming the type as well as the field; restricting the
field-value parameter to enum fields; a filter *set* rather than one value.

## 2. Change made

`git diff --stat` on the branch (source and docs; the session files are listed in § 4):

```
 docs/proposed-flow-DQ-69-option-1.md | 130 +++
 docs/replay-authoring.md             |  11 +
 sessions/drive-trial-1.sh            |  19 +
 sessions/replay-trial-1.ts           |  30 +
 src/engine/engine.test.ts            |  77 +-
 src/templates/t16-method.ts          | 134 +++++-
 src/types/appspec.ts                 |  41 +-
```

- `src/types/appspec.ts` @332–370: `QueryReturns` (single or union), `RowFacet`, `QueryInput`
  (record or field); `QueryMethod.returns`/`input` retyped, `QueryMethod.rowFacet` added.
  `ProcedureMethod.input` unchanged (record form only).
- `src/templates/t16-method.ts`: the answer type (@16–37); `returnedTypeIds()` (@89–94);
  `widenedChoiceGroups()` — the three new labeled groups (@118–142); the `checkReturns` /
  `checkInput` / `checkRowFacet` refusal helpers (@143–180); prompt + guidance (@189–191);
  choices/groups (@202–205); the fill arm's field-form check (@212–215); the authoring-arm
  checks (@219–224); the scope `by:{field}` check over every returned type (@240–243); the
  `rowFacet` write and the procedure-input guard (@263–267); one template note (@294).
- `src/engine/engine.test.ts`: one existing header-sort expectation made label-based; one new
  test (the three forms accepted; eleven refusals; the single-type forms untouched).
- `docs/replay-authoring.md` @204–214: the T16 answer-shape line gains the trial's forms.

**Mechanism in plain English.** The method question used to accept one type in "what it returns"
and one type in "its parameter", and wrote them through. Now "what it returns" may be a short
list of types (the engine checks there are at least two, all already modeled, and that the
answer says it is a list); the parameter may instead be the name of a field (the engine checks
every returned type has that field); and an aggregation may add "each row also carries a count
and/or the authors of the records of type X that point at it" (the engine checks X is a
collection with a reference field aimed at every returned type, and that at least one of
count/authors is asked for). All three are stored on the method node as answered. Nothing after
the method question changed: the requirement→method and component→method edges are written as
before, T15 copies the method onto the feed's component, T12 realizes it as a plain `list`, and
emission copies `methods[]` through verbatim. The screen gained three labeled groups of choices
before the scope groups (*Returns*, *Per-row facets*, *Caller parameter as a field value*) and two
sentences of prompt and guidance.

**Ripple list** — every rule or template touched beyond the three the option names:

1. *The DQ-67 scope's `by:{field}` typing rule* (T16): it checked the field against "the returned
   type"; with a union return it now checks every returned type. Same rule, plural.
2. *The OQ9(b) header sort* (T16's `scopeChoiceGroups`): it read `returns.dataTypeId` to decide
   which types are "Shared"; now reads all returned ids. Same rule, plural. Its test asserted the
   scope headers at indices 0 and 1; the new groups precede them, so the test now finds the
   headers by label (relative order still asserted).
3. *The revisit-method fill arm* (DQ-60): the fill accepts the field form too, so it validates the
   field against the method's `returns`. Fill-empty-only is unchanged.
4. *The procedure branch*: a field-value input is a query's, so a procedure answered with `{field}`
   is not written (the record-input requirement holds).
5. *T12 / DQ-31's union render*: **nothing to change in the engine** — it never enforced the
   schema's "own single-writer collections only" restriction, and the feed's component carries no
   `bindings.union` under the reading taken. The lift the entry prices is prose (schema comment
   and flow) only; drafted in § 7.
6. *Not touched*: the worklist and its invariants, T6's read-serving routing, T15's copy rule,
   T11, the T19 gate, emission, `holes()`.

## 3. Typecheck / tests

- `npm run typecheck`: clean before and after every step.
- `npm test`, first run after the source change: **170 passed / 1 failed** of 171. The failure:
  *sorts the scope choices under 'your own' and 'shared' headers without dropping any (OQ9(b)
  lean)* — the expectation encodes the old screen (`groups[0]` is "Your own", `groups[1]` is
  "Shared"); the three new groups now come first. Old-rule expectation, not a breakage.
- After making that test label-based and adding the widening test: **172 passed / 0 failed**
  (two intermediate runs failed only on the *new* test's own expectations while it was being
  written — a wrong header list, and an assumption that T16's `queues: ["T11"]` enqueues without
  a trigger hit; it does not, for record inputs either). All 18 fixture replays pass unchanged.

## 4. Re-drive

**Outcome: `emitted`.** Session file
`../appspec-wizard-trials/dq69-opt1/sessions/trial-25.json` — 94 transcript entries: **91
questions, 3 events (`new-line-of-thought` ×2, `request-generation` ×1), 0 rejected payloads, 0
walls**. Emitted document: `sessions/trial-25.appspec.json` — 3 answers, 6 requirements, 4 data
types (Resource, Idea, Helped, Settings), 1 method, 7 components, 3 views plus a three-item menu.
Replay harness: `sessions/replay-trial-1.ts` (in-process; floor-checks template id and target
before every answer and stops before the wall entry); continuation: `sessions/drive-trial-1.sh`
(drive.sh with the trial's session path). The generation gate surfaced no items (`holes: []`).

**What was reached.**

- Steps 1–46: the original transcript replayed exactly; every floor matched; nothing rejected.
  Document at step 46 identical in shape to the original's at its wall (1 answer, 4
  requirements, 3 types, 0 methods).
- Step 47 — **the original wall's floor, cleared in one accepted answer** (T16 for r1):
  ```
  {"methodId":"m-get-division-feed","name":"getDivisionFeed","kind":"query","served":"appview",
   "description":"A division's resources and ideas as one list, newest first, gathered across
   everyone's repos; each post carries how many Helped records point at it and who wrote them.",
   "returns":{"dataTypeIds":["dt-resource","dt-idea"],"list":true},
   "rowFacet":{"dataTypeId":"dt-helped","carries":["count","authors"]},
   "input":{"field":"division"}}
  ```
  The screen at that step offered, under *Per-row facets*, exactly one entry — `row facet:
  dt-helped pointing at dt-resource / dt-idea (count / authors)` — and under *Caller parameter as
  a field value*, `input field: dt-resource.division` and `input field: dt-idea.division` among
  nine field entries. The node in the emitted document is the payload verbatim; r1 gained
  `methodIds: ["m-get-division-feed"]`.
- **Round 1 completed** (steps 48–58): T15 formed four components (the feed, the resource form,
  the idea form, the mark-helped form); the feed realized as `list` — no `bindings.union` — and
  T15's copy rule bound the method (`bindings.methodIds`) beside the three types; the drill-down
  question for the feed was answered *nothing* (no post page, co-spec decision 7); one view,
  *Division*, holds all four.
- **Round 2 completed** (steps 59–70, "I can see what I have posted"): one read (r5) over
  Resource and Idea, served *direct*; one component realized as a `list` with the DQ-31 union
  render `{memberTypeIds: [dt-resource, dt-idea], renderBy: "division"}` (see the readings
  below); a *My posts* view; the menu (Division, My posts) accepted as proposed, then placed on
  both views by the T20 re-fire.
- **Round 3 completed** (steps 72–93, "The app remembers which division I want to see first"):
  a `Settings` singleton (not several; single-writer; manual; one required enum
  `defaultDivision` with the seven divisions); **the DQ-32 edge drawn through the DQ-70 door**:
  at the grouping question for r6 the floor offered its four fixed choices, and the *wire* arm
  (`wire: {inputComponentId: "c-settings-form"}`) was accepted with a `do-data` form as the
  input end; the routed species-B question at the settings form then took
  `{species:"input-to-read", readComponentId:"c-division-feed"}` and wrote
  `c-settings-form.parameterizes = "c-division-feed"`. Same door, same acceptance as the DQ-68
  option-2 trial reported. A *Settings* view; the menu re-offered with Settings appended and
  kept (placed on the new page by the DQ-66 default).
- Generation gate: no items. `finish`: emitted.

**Pressure points** (co-spec numbering): 1 — passed at replay as before (no slot for "exactly
one of the two references"; unchanged). 2 — **cleared** by (b): the count and the markers are on
the method as `rowFacet`. 3 — reached: the field-value parameter is (c) on the method, and the
remembered default reaches the feed by the `parameterizes` wire from the settings form (the
DQ-70 door, see above). 4 — **cleared** by (a): one method, one `list` component, one stream.

**New walls:** none. **Co-spec gaps hit** (recorded, not invented):

1. **The *divisions* page has no requirement behind it.** Decision 7 says "divisions → division
   page" and names a *Divisions* menu item, but none of the three "Stated to the wizard"
   sentences introduces choosing a division, and the replayed round-1 break-down has no such
   requirement. The driver did not add one. Consequence in the emitted app: the division feed's
   parameter is supplied **only** by the settings default — there is no picker to change
   division, and the menu's first item is the division page itself (label derived: "Division").
   A sentence in the co-spec ("I can pick a division to browse") would add a `do-ui` picker and a
   second wire; it was not the driver's to write.
2. **"Newest first" has no slot** — neither Resource nor Idea has a date field, and ordering is
   not a method or component property; it lives in the method's description, as in every prior
   app. Fit note, not a wall.
3. **My posts as one list over two of my own types** is exactly DQ-31's union render; it needs a
   `renderBy` facet both types carry, and the co-spec names none. The only field both carry is
   `division`; the drive used it. Alternative not taken: a plain `list` bound to both types
   with no union.
4. **"The mark button beside each post"**: the mark-helped form is its own component placed on
   the division view; the vocabulary has no per-row placement inside a list. Fit note.

**Interpretive readings** (the co-spec does not settle these; recorded):
rounds entered with the `{done: true}` exit and `new-line-of-thought` between them (#24's
shape); the mark-helped `do-data` realized as a `form` (the do-data building block); the menu
taken as proposed (labels derived from view names — "Division", not "Divisions"); r5 classified
`substrate: data, actor: app` (a read).

## 5. What a real builder would see

At the walled screen, the method question is the same question with two more sentences and three
more groups of choices:

1. The prompt now says "what it returns — one kind of record, or several kinds as one list — and
   its caller parameter if any: a record, or one value of a field the returned records carry. If it
   is an aggregation: does each returned row also carry a count of (or the people behind) the
   records that point at it?"
2. The guidance opens with three sentences, one per addition, each with the app's own example
   ("resources and ideas together, newest first"; "the 'N people found this helpful' beside a
   post"; "which division, which kind").
3. Before the scope's two headers, three new headers: *Returns* (each modeled type, plus
   "several types as one list"); *Per-row facets* (one entry here: "Helped pointing at Resource /
   Idea (count / authors)"); *Caller parameter as a field value* (every field of every type —
   nine entries here, including ones that make no sense as a parameter, such as
   `dt-helped.resource`).

No question re-fires, moves, or is added; the drill-down, grouping, placement and menu questions
after it are unchanged. Would a builder who knew nothing of the flow understand it? The per-row
facet entry reads naturally — it names the pointing type and what it points at, and the
phrase in the guidance ("N people found this helpful") is the thing they want. The union return
is readable once "several types as one list" is seen, though the builder must then know the
JSON key is `dataTypeIds` and list the kinds themselves — the entry is a label, not a form. The
field-value parameter is the weakest: the list is long and unsorted by fitness, the prompt does
not say the field must be one every returned kind carries, and the refusal ("returned type
dt-idea has no field title") is the first place that rule appears. The choice list has grown from
13 entries to 27 on this screen. Nothing on the screen says how "newest first" is declared
(it is not). At round 3's grouping question a builder sees the four fixed choices and would pick
"keep it separate, and wire it" for a setting that drives the feed — it reads naturally, as the
DQ-68 option-2 trial found, even though the flow's text says the wire is for inputs.

## 6. Consultations

Free and unlogged: `docs/driving.md`, the answer-shape catalog (`docs/replay-authoring.md`), the
trial session file, the original transcript, `sessions/drive.sh`, the #25 co-spec and run record.

Grounding reads required by the trial brief, before the drive (not driving consultations): the
DQ-69 and DQ-70 entries; `notes/wizard-flow.md` § T16 and § T12's union and settings bullets;
`schema/v0.md` `methods[]` and `components[].bindings.union`; `src/engine/worklist.ts` header;
`src/templates/t16-method.ts`, `t12-realization.ts`, `t15-group.ts`, `t11-parameterizes.ts`;
`src/types/appspec.ts`; `src/engine/engine.ts` (`EXPLICIT_ROUTES`, `sync`, `holes`);
`src/engine/engine.test.ts` (the T16 tests); `src/driver/cli.ts` and `driver.ts` (to write the
replay harness); `fixtures/08-interests-calendar.appspec.json` (the one union-render instance);
`notes/trials/dq-68/option-1.md` and `option-2.md` (report format, and the round-4 wire
precedent the brief pointed at).

Driving-time consultations, each a legibility note:

1. **At round 2's classification question (T3, a2)** — read `src/templates/t3-classify.ts` to
   confirm which substrate/actor pair yields `read` (data × app). The prompt asks the two
   questions but does not say what each pairing produces, and the catalog line lists the four
   outcomes without the mapping.
2. **After the run** — read the emitted `trial-25.appspec.json` to check the method node, the
   feed's bindings and the settings wire, for § 4. Not needed for any floor.

## 7. Propagation drafted

`/Users/jonwilson/atprotospace/app-builder/appspec-wizard-trials/dq69-opt1/docs/proposed-flow-DQ-69-option-1.md`
— replacement prose for `notes/wizard-flow.md` § T16: the heading's grounding tag; one added
paragraph to the intro; the **returns** bullet (union form); the **input** bullet (field-value
form); a new **rowFacet** bullet after **scope**; one clause each in the *Mutation*, *Queues* and
*Engine is implementation* bullets; and one added sentence to § T12's *Heterogeneous-union
render* bullet (a gathered one-list-over-several-kinds page is a union *return*, and its
component needs no `bindings.union`).

Also needed if ratified: `schema/v0.md` — `methods[].returns` and `.input` widened with the
two comments, a new `methods[].rowFacet` entry beside `scope` (appview-only pairing, the
reference-typing rule), one sentence on `bindings.union`; `notes/decisions.md` — the DQ-69
ruling; DQ-21/DQ-26's collect-vs-derive line restated as drawn at the row (a collect may carry a
derived per-row facet); DQ-31's own-collections restriction confirmed with its method-bound twin
named; DQ-23's "input = a record type" widened; #24's board-filter finding closed by (c);
`docs/replay-authoring.md` T16 line — the worktree's edit is the proposed wording.

## 8. Honest assessment of this trial's limits

- **Emission proves the engine accepts the document, not that a generator can render it.** No
  generator reads `returns.dataTypeIds` or `rowFacet`; "render derives from returns" is a rule
  about a component that does not exist yet. Whether a union-return list and a per-row count can
  be derived without a `renderBy`-style facet is untested here.
- **Were all three additions needed?** For *emission*, none: a returns-less, input-less
  aggregation is legal and the gate does not look at methods. For *expressing the page as the
  wall declared it*, all three were used, and each is the only place its fact lives in the
  document. (c) is the one whose absence the drive would have survived most quietly — the
  settings wire draws without a declared parameter, and #24 carried the same filter in prose.
- **The divisions page was never modeled** (co-spec gap 1), so the field-value parameter was
  exercised with one supplier (the settings singleton), never with a `do-ui` picker; two wires
  into one read, and how a picker over enum values is realized, are untested.
- **The DQ-70 door was taken, not examined**: the `do-data` form as a wire's input end was
  accepted exactly as in the DQ-68 option-2 trial; this trial adds a second instance, not a
  ruling.
- **One exercise of each form**, all on one method, plus one unit test with eleven refusals; no
  fixture replay uses any of the three, so a regression outside that test would be invisible to
  `npm test`.
- **The per-row facet's "pointing at" rule is computed, not chosen**: a type with two reference
  fields at the same target (e.g. `author` and `editor`, both → Person) would be accepted with
  no way to say which one counts. Not met here; a known softness of the shape chosen.
- **The choice-list growth was measured, not judged**: 27 entries on the screen, nine of them
  field-value parameters; how a person would fare with the list was not observed.
- **Ordering ("newest first") and per-row placement ("the button beside each post") remain in
  prose**; this option does not touch them, and this trial did not test whether a ruling wants
  them to.
