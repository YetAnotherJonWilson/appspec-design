# Task 18 — Each question checks its answer before writing

Status: done 2026-11-26 (with reservations: DQ-78, DQ-79)
Serves: roadmap C4, big-picture parts 4.3 "The engine" and 4.11 "Validation and completeness"

## Work

Background. The engine in `../appspec-wizard` takes an answer as an untyped value and hands it
to the question's template unexamined. `builder/ui-spec.md` § 3 item 8 (ruled 2026-11-08) has
each template check its answer first; § 5 item 10 rules it is built before the browser UI's
first path, as a chain of three tasks. This is the third. Task 09 has given the engine the
exported record type for a refusal (`Problem`) and the way a refusal's list of records
reaches the caller; task 17 has added the check of the whole document, run after the
template writes. Read § 3 item 8 in full.

1. Answer checks. Each of the 26 templates in `src/templates/` declares the checks its
   answer's values must pass. § 3 item 8 names the kinds: a name is a non-empty string after
   trimming; a choice is one of the choices offered; an id names an item that exists, where
   the template does not already check; a missing key fails. The engine runs a template's
   checks before the template writes, and refuses with `where: "answer"` records.
   Two templates have no required key, T0 (`fit`) and T9-external-id (`authorities`): each
   goes on accepting `{}` as it does today, and checks its key's value only when the key is
   present (ruled 2026-11-26).
   The field question (T9) also refuses a field name that agrees, under the name rule, with
   `id`, `importedFrom` or `userEdited`, with the sentence of the flow's T9 `**Names the wizard
keeps**` bullet, word for word; the check of the whole document does not hold this (ruled
   2026-11-26).

2. A test per template that a correctly entered answer forms the expected document
   (`builder/ui-spec.md` § 5 item 10 point 3).

## Needs

nobody

## After

task 17

## Reading

The reviewer's result line and the reservations, if any: under 100 words. The code is
reference.

## Cost

Estimated: 90 minutes, 0.9M tokens. Actual: about 16 minutes, 486k tokens.

## Done check

In `../appspec-wizard`, `npm run typecheck` passes and `npm test` passes, the 18 replay tests
(`src/engine/replay-NN.test.ts`) and every test that exists when the task starts among them,
none edited but the one Must not names. New tests, named for this task, check:

- for each of the 24 templates whose answer has a required key (all but T0 and
  T9-external-id), an answer with a required key missing is refused with a
  `where: "answer"` record, and the document and the session are unchanged after
  `DriverSession.answer` returns;
- at T0 and at T9-external-id, the answer `{}` is accepted, and an answer whose key holds a
  wrong value (a `fit` that is none of the four, an `authorities` that is not a list of
  strings) is refused with a `where: "answer"` record;
- a field named `ID`, `imported from` or `userEdited` at T9 is refused with a
  `where: "answer"` record;
- for each of the 26 templates, one correctly entered answer forms the expected document.

## Scope

In `../appspec-wizard`: `src/templates/*.ts`; `src/engine/engine.ts`; new files under
`src/engine/`; new test files beside them; `docs/driving.md`, where it describes a refusal. One test in
`src/engine/engine.test.ts`, the one Must not names.
Nothing else.

## Must not

Do not loosen or skip a check, and do not edit a fixture, a replay script or an existing
test, to make the suite pass. One exception (ruled 2026-11-26): the test "attaching an
unknown requirement id is a no-op" in `src/engine/engine.test.ts` is renamed and changed to
expect a refusal with a `where: "answer"` record and an unchanged document. A replay whose answer a check refuses is a finding: stop and
report it as a wall. Do not change a template's prompt, its choices or its answer type's
values. Where a template's offered choices and its answer type's values differ, as T7's do
(`"yes"` and `"no"` offered, a boolean `several` in its answer type), write no check
for that value and add a _needs a ruling_ line. Do not change task 09's record type or task
17's validator; anything they lack is a wall to report. Do not edit any file under
`src/driver/`. Do not change `Engine.holes`; that is task 11. Do not build the call that
takes a whole document, deletion, the saved record's shape, or anything else of
`builder/ui-spec.md` § 3 items 3, 5, 6, 7 or 9. Do not add a dependency. Do not edit
`package.json`, `tsconfig.json`, or anything in `../appspec-design` or
`../atproto-app-builder`.
