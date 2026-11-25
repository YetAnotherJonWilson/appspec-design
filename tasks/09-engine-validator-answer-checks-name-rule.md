# Task 09 — The engine checks every document and every answer, and says why it refuses

Status: draft
Serves: roadmap C4, big-picture parts 4.3 "The engine" and 4.11 "Validation and completeness"

## Work
Background. The engine in `../appspec-wizard` takes an answer as an untyped value and hands it
to the question's template unexamined. A refusal is a thrown error holding one sentence.
`builder/ui-spec.md` § 3 item 8 (ruled 2026-11-08) changes four things, and § 5 item 10 rules
they are built before the browser UI's first path. Read § 3 item 8 in full. Task 08 has
written the rules into the documents: `schema/v0.md` § Validity, and the bullets labeled
`**Name already in use**` and `**Proposed name**` in `notes/wizard-flow.md`. Build from those.

1. Refusals as records. A refusal carries a list of records. Each record says whether it is
   about the document or about the answer, gives a path to the place, and gives one sentence
   for a person. This draft names the exported type `Problem`, with fields `where`
   (`"document"` or `"answer"`), `path` (the keys and indexes from the root, as a list) and
   `sentence`. `DriverSession.answer` and `DriverSession.event` in `src/driver/driver.ts`
   return, on a refusal, `accepted: false` with `problems`, the list, and keep `error` as the
   sentences joined. How `Engine.answer` passes the list up, thrown or returned, is yours to
   choose. A template's existing thrown message becomes one record with `where: "answer"`.

2. The validator. One function in a new file under `src/engine/` that takes a working
   document and returns the list of `Problem` records, empty when the document passes. It
   holds every numbered rule of `schema/v0.md` § Validity, "The working document", one check
   per rule, each with a comment citing the rule's number. It accepts a reference to an item
   that does not exist. `Engine.answer` runs it after the template has written, and refuses
   when the list is not empty. The engine has no way to undo a write; the caller's copy and
   restore, which `DriverSession` already does, puts the document back.

3. Answer checks. Each of the 26 templates in `src/templates/` declares the checks its
   answer's values must pass. § 3 item 8 names the kinds: a name is a non-empty string after
   trimming; a choice is one of the choices offered; an id names an item that exists, where
   the template does not already check; a missing key fails. The engine runs a template's
   checks before the template writes, and refuses with `where: "answer"` records.

4. The name rule. One exported pure function that folds a name as `schema/v0.md` § Validity,
   "The name rule" says, and one that says whether two names are the same. The validator
   uses them for every kind that section lists, and refuses a name that folds to nothing.
   The sentences are those task 08 wrote in the flow, word for word.

5. The carried functions (`builder/ui-spec.md` § 5 item 11 point 3). Copy
   `resolveNameCollision` and `findDuplicateNsidAdoption` from
   `../atproto-app-builder/src/app/views/panels/DataPanel.ts`, the two case helpers from
   `../atproto-app-builder/src/utils/text.ts`, and the tests
   `tests/views/resolveNameCollision.test.ts` and `tests/utils/text.test.ts`. Rework them as
   § 3 item 8's last part rules. The case helpers become the folding. The resolver reads the
   AppSpec's data types (`lexicon.nsid`), keeps its proposal as the flow's
   `**Proposed name**` bullet words it, and returns no renames. The duplicate-adoption check
   stays, and T6 refuses a second adoption of one lexicon. The carried test loses its rename
   cases and keeps the proposal and duplicate-adoption cases.

## Needs
nobody

## After
task 08

## Reading
The reviewer's result line and the reservations, if any: under 100 words. The code is
reference.

## Cost
Estimated: 240 minutes, 2.5M tokens.   Actual: —

## Done check
In `../appspec-wizard`, `npm run typecheck` passes and `npm test` passes, the 18 replay tests
(`src/engine/replay-NN.test.ts`) and the 187 tests that exist today among them, none edited.
New tests, named for this task, check:
- for each numbered rule of `schema/v0.md` § Validity, "The working document", a document
  breaking that rule alone is refused with a record whose `path` reaches the offending place;
- a document with a reference to an item that does not exist passes;
- each of the 18 files in `fixtures/` and each `*.appspec.json` in `sessions/` passes;
- for each of the 26 templates, an answer with a required key missing is refused with a
  `where: "answer"` record, and the document and the session are unchanged after
  `DriverSession.answer` returns;
- for each of the 26 templates, one correctly entered answer forms the expected document
  (`builder/ui-spec.md` § 5 item 10 point 3);
- "Grocery Item", "grocery-item" and "groceryItem" are the same name; a name of punctuation
  alone folds to nothing and is refused;
- two data types whose names fold alike are refused, and a data type and a view whose names
  fold alike are accepted;
- the carried tests pass, with no rename case left;
- a second adoption of one lexicon at T6 is refused, the sentence naming the type that has it.

## Scope
In `../appspec-wizard`: `src/engine/engine.ts`; new files under `src/engine/`;
`src/templates/*.ts`; `src/driver/driver.ts` and `src/driver/cli.ts`; new test files beside
them; `docs/driving.md`, where it describes a refusal. Nothing else.

## Must not
Do not loosen or skip a rule, and do not edit a fixture, a replay script or an existing test,
to make the suite pass. A fixture or replay that the validator refuses is a finding: stop and
report it as a wall. Do not change a template's prompt, its choices or its answer type's
values. Where a template's offered choices and its answer type's values differ, as T0's do
(`"one of several parts"` offered, `"one-of-several-parts"` in `T0Answer`), write no check
for that value and add a _needs a ruling_ line. Do not change `Engine.holes`; that is task 11.
Do not build the call that takes a whole document, deletion, the saved record's shape, or
anything else of `builder/ui-spec.md` § 3 items 3, 5, 6, 7 or 9. Do not add a dependency.
Do not edit `package.json`, `tsconfig.json`, or anything in `../appspec-design` or
`../atproto-app-builder`.

One thing is not ruled, and this draft is not to be marked ready until the user has answered
it: whether this is one task or a chain of three. `builder/ui-spec.md` § 5 item 10 point 2
makes each piece one engine task, so the validator, the answer checks for every template,
refusals as records, the name rule and the carried functions are all here, guessed at four
hours. The list in `schema/v0.md` § Validity is also completed first (DQ-73, roadmap C4; no
task drafted yet): the validator holds every rule in it.
