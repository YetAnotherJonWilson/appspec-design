# DQ-69 — comparison of the option trials

Written 2026-08-29 from the three trial reports (`option-1.md`, `option-2.md`, `option-3.md`), the
DQ-69 and DQ-70 entries in `notes/decisions-queue.md`, the run record in
`examples/apps/25-mental-health-community.md`, and the three trial sessions under
`../appspec-wizard-trials/dq69-opt{1,2,3}/sessions/`. Every count below was re-read from the session
files and the tests were re-run in each worktree; where a report and its transcript disagree, the
transcript is what is written here (§ 4). No recommendation: the ruling is the user's.

## 1. What was compared

**The decision.** *A gathered page that lists two kinds of record in one stream, with a count beside
each row, filtered by a field value, has no method vocabulary* (`DQ-69`). The wizard's *method*
question — the step where a builder describes a server-side query that gathers records from
everyone's repos — takes exactly one record type as "what it returns", has no slot for "each row also
carries a count", and takes a record type (not a field value) as the query's one parameter.

**The app driven.** Example #25, the mental-health community: a public board split into *divisions*
(anxiety, grief, and so on). Its main page is one division's feed of *resources* and *ideas* mixed
together newest first, with "N people marked this helped me, and who" beside each post. The original
session walled at the method question (step 47) with nothing after round 1 reached. Each trial
replayed the original answers up to the point its option diverged and then drove on from the co-spec.

**The options.**
- **Option 1 — extend the method vocabulary:** a return that names several types (a *union return*), a
  *per-row facet* (each returned row carries a count and/or the authors of a second type's records
  pointing at it), and a *field-value parameter* (the query's parameter may be one value of a field).
- **Option 2 — no vocabulary change; a mixed feed is one read per type, the count is its own read:**
  two side-by-side lists instead of one stream; the count as a separate derived read; the division
  filter in prose.
- **Option 3 — keep single-type returns; mix at the component:** two methods (one per type) bound to
  one list component, using the *union render* the flow already has for merging a reader's own
  collections, widened so a member may come from a gathered query; the count as in option 2; the
  filter in prose.
- **Option 4 — change the product to one `Post` type with a `kind`:** a co-spec edit, not an engine
  option. Not trialed.

## 2. The table

| option | change made | typecheck / tests | how far #25 got | new walls hit | other rules touched | propagation drafted? | size of change |
|---|---|---|---|---|---|---|---|
| **1** — extend the method vocabulary | The method question's answer widened three ways: `returns` may be `{dataTypeIds:[…], list:true}`; a new `rowFacet: {dataTypeId, carries:[count \| authors]}`; `input` may be `{field}`. Three new labeled choice groups and two prompt sentences on that screen. One new unit test (three forms accepted, eleven refusals); one old test made label-based. | typecheck clean; **172 / 172** (base 171; one added). One pre-existing test failed once because the new choice groups shifted the header order it asserted by index; rewritten, not a breakage. | **Emitted.** 91 questions, 0 rejected. All three co-spec rounds expressed: 3 answers, 6 requirements, 4 types, 1 method, 7 components, 3 views, menu. The wall cleared in one accepted answer at step 47. Pressure points 2 and 4 cleared by the new slots; 3 reached; 1 as before. | **None.** Round 3's settings-to-feed wire was drawn through the DQ-70 door (a stored-setting form accepted as the wire's input end). | The DQ-67 scope field check and the OQ9(b) header sort now read *every* returned type instead of one; the revisit-method fill arm validates the field form; a procedure answered with `{field}` is not written. Union render (DQ-31) not touched — the feed component carries no `bindings.union`. Collect-vs-derive line (DQ-21/26) is blurred on one method, as the entry predicted. | Yes — `docs/proposed-flow-DQ-69-option-1.md` (130 lines): new T16 bullets for the three forms, one T12 sentence. Also names the schema, decisions and catalog edits a ruling would need. | 5 files, +367 / −26 (engine: `appspec.ts` +41, `t16-method.ts` +134, test +77; docs: catalog +11, flow draft +130). Plus a replay harness and session. |
| **2** — one read per type, count as its own read | **No engine rule or answer shape changed.** Two guidance sentences added on screen (at the break-down question and the method question) stating the rule. Everything else the option needs was already legal. | typecheck clean; **171 / 171** (unchanged from base). | **Wall in round 1**, one question later than the entry predicted. 68 questions, 0 rejected. Three method questions answered (two gathered reads, one derived count with neither `returns` nor `input` — accepted without warning); grouping formed six components; the count's component realized `open`; five placements landed; the sixth — placing the count — **walled at the placement question (T20), step 69**. Document at the wall: 1 answer, 6 requirements, 3 types, 3 methods, 6 components, 1 view. Rounds 2 and 3 never reached. | **One new wall: no per-row spot exists anywhere in the flow.** A view's component list is flat; the realization step has no "inside another list's rows" block; a composite takes whole components. The `need` asks for either a per-row facet on the component side or a placement target that is a list's row. | None changed. Rules leaned on and observed: a computed method may omit `returns`; T15's copy rule binds it; T12 offers only `open` for a per-row badge. Predicted from source, not driven: `parameterizes` is one string, so a settings form could drive only one of the two lists (the DQ-70 wire becomes a one-of-two choice). | Yes — `docs/proposed-flow-DQ-69-option-2.md` (128 lines): T3.5, T16, T6, T15, T12 and T20 wording, with bracketed alternatives if the per-row question is ruled differently. Also names the user's own co-spec edit (two lists, not one stream). | 3 files, +132 / −1 (engine: 2 files, +5 / −1; flow draft +128). Plus a driver script and answer batches. |
| **3** — single-type returns; mix at the component | A validator on the realization step (`validateUnion`): a union's members may be own single-writer collections *or* the type a gathered list query bound on the same component returns; `renderBy` must be a field every member carries. A flag reproduces DQ-31's rule as ratified so a test can show the same payload refused-then-accepted. Six unit tests. T15 and T16 untouched. | typecheck clean; **177 / 177** (base 171; six added in a new file). Fixture #8's union passes the new validator. | **Emitted.** 100 questions, **1 rejected** (`renderBy:"createdAt"` — no such field on either type). All three rounds expressed: 3 answers, 9 requirements, 4 types, 3 methods, 8 components, 4 views, menu. Round 1 became seven requirements (three reads, three writes, and a `do-ui` "pick a division" the co-spec never states). One component binds all three methods; feed union `renderBy:"division"` — a placeholder, not "newest first". | **None declared.** Two findings instead: (i) the base engine **never enforced** DQ-31's own-collections clause or `renderBy` — the option's payload would have passed unmodified; (ii) co-spec gap: Resource and Idea share no time field, so "newest first" has no facet. DQ-70 reproduced (same door as option 1). | DQ-31's `renderBy` rule now enforced for the first time (so a natural "newest first" guess is refused). DQ-46/47 restated: one component over three reads. Two `parameterizes` edges (picker and settings) land on a feed whose methods declare no `input`. | Yes — `docs/proposed-flow-DQ-69-option-3.md` (108 lines): T12 union bullet widened, a T15 bullet, a T16 paragraph, the catalog line; names the schema comment and decisions entry needed. | 4 files, +284 / −4 (engine: `t12-realization.ts` +72, new test +94, `appspec.ts` +14; flow draft +108). Plus the trial session and an emitted document committed. |
| **4** — one `Post` type with a `kind` | **Not trialed.** The entry says it is a co-spec edit, the user's alone. | not trialed | not trialed | not trialed | Per the entry: makes the return single-typed but leaves the per-row count (b) and the field-value filter (c) unaddressed; loses the deliberate "two types (#25) versus one type with a kind (#24)" comparison the co-spec set up in decision 2. | none | none (a co-spec edit; no engine change) |

Size figures count engine source and docs only; every worktree also committed its driver or session
files, which are not changes to the engine. All three worktrees branch from the same base (`0ca910a`).

## 3. What the evidence settles and what it doesn't

**Settled by the trials.**
- Option 1 clears the original wall in one answer and reaches emission with no new wall; its three
  additions each hold one fact no other place in the document holds. The screen's choice list grows
  from 13 to 27 entries at that question.
- Option 2 needs no engine change, and its first half works: one read per type gives two honest
  gathered methods and two side-by-side lists. Its second half does not: the count is authorable and
  bindable but the flow has no place to put a value beside each row of another list, so the run walls
  at placement. That per-row gap is the same gap option 3 carries silently (its count is grouped onto
  the feed component, but nothing in the document says it attaches to rows).
- Option 3 reaches emission, but its central mechanism — interleaving two kinds by a shared field —
  was exercised only with a placeholder field (`division`, the same on every row of a one-division
  page). The engine had never enforced the union rule it widens; "lifting" the restriction meant
  writing it, in its widened form, for the first time.
- Every option leaves "newest first" in prose: neither post type has a time field, and ordering is
  not a method or component property. Options 2 and 3 also leave the division filter in prose;
  option 1 gives it a slot.
- The DQ-70 door (a stored-setting form accepted as a wire's input end) reproduced in both emitted
  runs; option 2 shows from source that under a two-list page that wire can reach only one list.
- Costs are as the entry predicted, with one correction: option 2's cost lands one question later
  (placement, not the method question), and option 3's "T12/T15 must allow one component over two
  methods" needed no grouping change — T15 already permits it unasked.

**Not settled — the user's to rule.**
- Should the server-side query itself be allowed to return more than one kind of record, or is
  "one stream over several kinds" a display matter that two single-type queries feed?
- May a gathered query's rows carry a derived value (a count, a list of authors)? If not, where
  does "N people found this helpful" live — its own read with a per-row placement the flow does not
  yet have, or nowhere?
- Should a query's parameter be allowed to be one value of a field, now, for this app and #24's
  board — or does the filter stay in prose?
- Is the co-spec's "one stream" a requirement of #25, or may the division page be two lists?
- Does the co-spec want a shared creation-time field on Resource and Idea, or should the flow gain
  an implicit creation-order facet, or does "newest first" stay in prose?
- Does #25 have a "pick a division" requirement? None of the three sentences stated to the wizard
  introduces one; option 3 added one, option 1 did not, and the two emitted documents differ on it.
- Is a stored setting a legitimate input end of a wire that drives a page (`DQ-70`)? Both emitted
  runs took the engine's side; neither ruled on it.
- Is a choice list of 27 entries on one screen, nine of them field-value parameters, acceptable for
  a real builder? Measured by option 1, judged by no one.
- Is option 4 — one `Post` type with a `kind` — worth losing the #24-versus-#25 comparison for?

## 4. Disagreements between reports and transcripts

None material. Every headline count in the three reports matched its session file on re-reading:
option 1 — 94 entries, 91 questions, 3 events, 0 rejected, `emitted`, the step-47 payload as quoted;
option 2 — 69 entries, 68 questions, 0 events, 0 rejected, one `no-legal-answer` wall at step 69 on
the placement question (T20) for `c-helped-marks`, the `need` as quoted, the document at the wall
as counted; option 3 — 104 entries, 100 questions, 3 events, 1 rejected at step 57
(`renderBy:"createdAt"`, refused with the message quoted), `emitted`, the node counts as stated.
Test counts re-run today: 172 / 172, 171 / 171, 177 / 177; typecheck clean in all three.

Two clarifications rather than disagreements:
- Option 3's `git diff --stat` (8 files, +6212) includes the copied original transcript (1515
  lines), the trial session (3914) and the emitted document (483). The engine-and-docs change is
  4 files, +284 / −4, which is what the table shows.
- Option 1's finding that "the engine never enforced the own-collections restriction on `union`"
  is confirmed by the base realization step, which writes an answer's `union` straight through with
  no check; option 3 reports the same and is the trial that made it enforceable.
