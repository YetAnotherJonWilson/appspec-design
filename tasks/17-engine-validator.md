# Task 17 — The engine checks the whole document after every answer

Status: ready 2026-11-26
Serves: roadmap C4, big-picture parts 4.3 "The engine" and 4.11 "Validation and completeness"

## Work

Background. `builder/ui-spec.md` § 3 item 8 (ruled 2026-11-08) has the engine check the whole
document after every answer and refuse what is wrong; § 5 item 10 rules it is built before
the browser UI's first path, as a chain of three tasks. This is the second. Task 09 has
given the engine the exported record type for a refusal (`Problem`), the way a refusal's
list of records reaches the caller, and the two name functions. Read § 3 item 8 in full. The
rules are in `schema/v0.md` § Validity, completed 2026-11-25 (DQ-73), with a checklist's setting added the same day: 111 rules. Build from
those.

1. The validator. One function in a new file under `src/engine/` that takes a working
   document and returns the list of `Problem` records, empty when the document passes. It
   holds every numbered rule of `schema/v0.md` § Validity, "The working document", one check
   per rule, each with a comment citing the rule's number. It accepts a reference to an item
   that does not exist. `Engine.answer` runs it after the template has written, and refuses
   when the list is not empty. The engine has no way to undo a write; the caller's copy and
   restore, which `DriverSession` already does, puts the document back.

2. Names. The validator uses task 09's two name functions for every kind `schema/v0.md`
   § Validity, "The name rule" lists, and refuses a name that folds to nothing. The sentences
   are those task 08 wrote in the flow's `**Name already in use**` bullets, word for word.

## Needs

nobody

## After

task 09, task 21 (the fixtures must hold the ruled checklist setting before rules 108
to 111 are checked)

## Reading

The reviewer's result line and the reservations, if any: under 100 words. The code is
reference.

## Cost

Estimated: 120 minutes, 1.2M tokens. Actual: —

## Done check

In `../appspec-wizard`, `npm run typecheck` passes and `npm test` passes, the 18 replay tests
(`src/engine/replay-NN.test.ts`) and every test that exists when the task starts among them,
none edited. New tests, named for this task, check:

- for each numbered rule of `schema/v0.md` § Validity, "The working document", a document
  breaking that rule alone is refused with a record whose `path` reaches the offending place;
- a document with a reference to an item that does not exist passes;
- each of the 18 files in `fixtures/` and each `*.appspec.json` in `sessions/` passes;
- two data types whose names fold alike are refused, and a data type and a view whose names
  fold alike are accepted;
- a name of punctuation alone is refused;
- after a refusal by the validator, the document and the session are unchanged when
  `DriverSession.answer` returns.

## Scope

In `../appspec-wizard`: `src/engine/engine.ts`; one new file under `src/engine/` for the
validator; new test files beside it; `docs/driving.md`, where it describes a refusal.
Nothing else.

## Must not

Do not loosen or skip a rule, and do not edit a fixture, a replay script or an existing test,
to make the suite pass. A fixture or replay that the validator refuses is a finding: stop and
report it as a wall. Do not build a template's checks of its answer (task 18). Do not change
task 09's record type or its name functions; anything they lack is a wall to report. Do not
edit any file under `src/templates/` or `src/driver/`. Do not change `Engine.holes`; that is
task 11. Do not build the call that takes a whole document, deletion, the saved record's
shape, or anything else of `builder/ui-spec.md` § 3 items 3, 5, 6, 7 or 9. Do not add a
dependency. Do not edit `package.json`, `tsconfig.json`, or anything in `../appspec-design`
or `../atproto-app-builder`.
