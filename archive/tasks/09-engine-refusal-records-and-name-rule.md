# Task 09 — A refusal is a list of records, and the engine can tell when two names are the same

Status: done 2026-11-26
Serves: roadmap C4, big-picture parts 4.3 "The engine" and 4.11 "Validation and completeness"

## Work

Background. The engine in `../appspec-wizard` does not check an answer itself. It hands the
answer to the question's template, and the template refuses a bad one by throwing an error
that holds one sentence. `builder/ui-spec.md` § 3 item 8 (ruled 2026-11-08) changes four things, and § 5 item 10 rules
they are built before the browser UI's first path, as a chain of three tasks. This is the
first; task 17 builds the check of the whole document and task 18 the checks of each answer,
both on what this task makes. Read § 3 item 8 in full. Task 08 has written the rules into the
documents: `schema/v0.md` § Validity, and the bullets labeled `**Name already in use**` and
`**Proposed name**` in `notes/wizard-flow.md`. Build from those.

1. Refusals as records. A refusal carries a list of records. Each record says whether it is
   about the document or about the answer, gives a path to the place, and gives one sentence
   for a person. This draft names the exported type `Problem`, with fields `where`
   (`"document"` or `"answer"`), `path` (the keys and positions from the top, as a list, the form `schema/v0.md` § Validity
   rules) and
   `sentence`. `DriverSession.answer` and `DriverSession.event` in `src/driver/driver.ts`
   return, on a refusal, `accepted: false` with `problems`, the list, and keep `error` as the
   sentences joined. How `Engine.answer` passes the list up, thrown or returned, is yours to
   choose. A template's existing thrown message becomes one record with `where: "answer"`.

2. The name rule. One exported pure function that folds a name as `schema/v0.md` § Validity,
   "The name rule" says, and one that says whether two names are the same.

3. The carried functions (`builder/ui-spec.md` § 5 item 11 point 3). Copy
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

Estimated: 60 minutes, 0.6M tokens. Actual: 8 minutes, 250k tokens (all five agent runs).

## Done check

In `../appspec-wizard`, `npm run typecheck` passes and `npm test` passes, the 18 replay tests
(`src/engine/replay-NN.test.ts`) and the 187 tests that exist today among them, none edited.
New tests, named for this task, check:

- an answer a template refuses today comes back from `DriverSession.answer` with
  `accepted: false`, one `where: "answer"` record holding the template's sentence, and
  `error` holding the same sentence;
- "Grocery Item", "grocery-item" and "groceryItem" are the same name; a name of punctuation
  alone folds to nothing;
- the carried tests pass, with no rename case left;
- a second adoption of one lexicon at T6 is refused, the sentence naming the type that has it.

## Scope

In `../appspec-wizard`: `src/engine/engine.ts`; new files under `src/engine/`; the T6
template under `src/templates/`; `src/driver/driver.ts` and `src/driver/cli.ts`; new test
files beside them; `docs/driving.md`, where it describes a refusal. Nothing else.

## Must not

Do not build the check of the whole document (task 17) or a template's checks of its answer
(task 18). Do not edit a fixture, a replay script or an existing test to make the suite
pass. Do not change a template's prompt, its choices or its answer type's values. Do not
change `Engine.holes`; that is task 11. Do not build the call that takes a whole document,
deletion, the saved record's shape, or anything else of `builder/ui-spec.md` § 3 items 3, 5,
6, 7 or 9. Do not add a dependency. Do not edit `package.json`, `tsconfig.json`, or anything
in `../appspec-design` or `../atproto-app-builder`.
