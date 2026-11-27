# Task 11 — The engine reports each unfinished item as a record

Status: done 2026-11-27
Serves: roadmap C4, big-picture parts 4.3 "The engine" and 4.11 "Validation and completeness"

## Work

Background. A hole is something a working document still lacks before the engine will write
the finished AppSpec. `Engine.holes` in `../appspec-wizard/src/engine/engine.ts` returns
holes as plain sentences for a developer. `builder/ui-spec.md` § 3 item 2 (ruled 2026-11-07)
rules that each hole is a record naming the item and what is missing. Task 10 has written the
fifteen holes into `schema/v0.md` § Validity, "The finished AppSpec", each with its path, its
condition and its sentence. Task 09 has given the engine the exported record type for a
refusal, with a `where`, a `path` and a `sentence`. Build from those two.

1. `Engine.holes` returns a list of records of that same type, each with
   `where: "document"`, the path the schema's line gives with each `[]` filled by the item's
   position, counted from 0, and the schema's sentence word for
   word. The four conditions the engine checks today do not change; only what is returned
   for each does. Add the four ruled 2026-11-24, each on the condition its line in the
   schema gives: a component with no realization, an `enum` field with no values, an
   `object-list` field with no fields, and a bare `parameterizes` edge whose target component
   declares an input. Add the seven ruled 2026-11-25, each on the condition its line gives: a
   component whose `componentType` is `"open"` with no `acceptedAsTerminal`; a `do-data`
   or `read` requirement with neither `dataTypeIds` nor `readIds` and no
   `realization: "implicit"`; a data type whose `fields` is an empty list; a data type whose
   `origin.onConflict` is `"ask-user"` that no `record-snapshot` field's `snapshotOf` names;
   a component whose `componentType` is `"checklist"` with no `componentConfig`; a view
   whose `componentIds` is an empty list; and an empty `answers`.
2. `Engine.emit` still refuses a document with holes. It throws a `Refusal` carrying the
   records, not a plain `Error`: since task 23, a plain error is a bug.
3. In `src/driver/driver.ts`, the `incomplete-document` wall and `peek` carry the records in
   place of strings. `src/driver/cli.ts` prints them as it printed the strings.
4. Four existing assertions read the old strings: `src/engine/engine.test.ts`, the tests "refuses
   an incomplete document, naming the holes" and the two `mergeIdentity` assertions near it,
   and `src/driver/driver.test.ts`, "incomplete-document: quiescent but emission refuses,
   holes named". Change each to read the record's `path` and `sentence`, and change nothing
   else in them.
5. `docs/driving.md` says what a hole looks like in three places; bring them up to date.
6. Three existing tests in `src/engine/engine.test.ts` write out a finished document:
   "'already covered' marks the requirement implicit and clears the gate", which builds
   its document by hand, and "reproduces committed fixture #11…" and "reconstructs
   committed fixture #21…", which build theirs from a fixture. If the hand-built one
   trips one of the eleven new holes, give its document the one missing piece the hole
   names, and change nothing else in it. If either fixture test trips one, that is a wall.

## Needs

nobody

## After

task 18, task 10

## Reading

The reviewer's result line: under 50 words.

## Cost

Estimated: 30 minutes, 300k tokens. Actual: about 11 minutes, 254k tokens (test-writer stopped on a task defect 1 min, 47k; test-writer 3 min, 69k; worker 1 2.5 min, 59k; review 1 1 min, 30k; worker 2 1 min, 23k; review 2 under 1 min, 13k; worker 3 under 1 min, 13k).

## Done check

In `../appspec-wizard`, `npm run typecheck` passes and `npm test` passes, the 18 replay tests
among them. Existing tests are edited only at the four assertions Work step 4 names, and
in the hand-built test step 6 names, as far as those steps allow; none is deleted. New tests,
named for this task, check:

- a fresh engine reports three holes, whose paths reach `app`, `archetype` and `answers`;
- a data type without `cardinality` gives one hole whose path reaches that data type's
  `cardinality`;
- a written data type read from beyond the person's own records, with no `mergeIdentity`,
  gives one hole whose path reaches that data type's `mergeIdentity`, and the same type under
  a read an external contract answers gives none;
- a component with none of `componentType`, `inlayComponentRef` and `contentNodes` gives one
  hole whose path reaches that component, and a realized one gives none;
- an `enum` field with an empty `values` and an `object-list` field with an empty `fields`
  each give one hole whose path reaches that list;
- a bare `parameterizes` edge to a component that declares an input, its own or a bound
  read's, gives one hole whose path reaches the edge; the same edge to a component with no
  input gives none, and so does a bare edge to a view;
- a component whose `componentType` is `"open"` with no `acceptedAsTerminal` gives one hole
  whose path reaches that component's `acceptedAsTerminal`, and the same component with
  `acceptedAsTerminal: true` gives none;
- a `do-data` requirement and a `read` requirement, each with neither `dataTypeIds` nor
  `readIds`, give one hole apiece whose path reaches that requirement; the
  same requirement with either list, or with `realization: "implicit"`, gives none, and so
  does a bare `show` or `do-ui` requirement;
- a data type whose `fields` is an empty list gives one hole whose path reaches that data
  type's `fields`, for a `source` of `new` and of `existing-lexicon` alike, and a type with
  one field gives none;
- a data type whose `origin.onConflict` is `"ask-user"` gives one hole whose path reaches
  that data type's `origin` while no data type has a `record-snapshot` field whose `snapshotOf` names
  it, and none once one does; `"keep-user-edit"` and `"prefer-source"` give none;
- a `"checklist"` component with no `componentConfig` gives one hole whose path reaches that
  component's `componentConfig`, and one with a `componentConfig` gives none;
- a view whose `componentIds` is an empty list gives one hole whose path reaches that list;
- a document whose `answers` is an empty list gives one hole whose path reaches `answers`,
  beside the two for `app` and `archetype` on a fresh engine;
- every hole's sentence equals the sentence on its line in `schema/v0.md` § Validity, "The
  finished AppSpec";
- `Engine.emit` on a document with holes refuses and the refusal carries the same records;
- a document with no holes emits as before.

## Scope

In `../appspec-wizard`: `Engine.holes` and `Engine.emit` in `src/engine/engine.ts`;
`src/driver/driver.ts`; `src/driver/cli.ts`; the assertions named in point 4 of Work and the
hand-built test named in point 6; new
test files beside them; `docs/driving.md`. Nothing else.

## Must not

Do not add a hole beyond the fifteen in the schema, or change when one of today's four is
reported. Do not make the engine ask the edge's question again; that is a later task. The generation gate's three cases, the
items a deletion leaves pointing at nothing, an answer with no requirement, and a list that
uses a field that is gone are `builder/ui-spec.md` § 3 item 3's, built in a later task. Do
not add a "fix offered" part to the record. Do not reword a sentence; if a sentence in the
schema reads wrong, add a _needs a ruling_ line. Do not edit an existing test beyond what
Work steps 4 and 6 allow: each edit reads the new form or adds the one missing piece, and
none checks less than before. Do not edit a replay script or a fixture.
Do not edit `package.json`, or anything in `../appspec-design`.
