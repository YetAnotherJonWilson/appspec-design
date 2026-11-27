# Task 23 — A question's refusal says which part of the answer is wrong, and a bug is not reported as a refusal

Status: done 2026-11-27
Serves: roadmap C4, big-picture parts 4.3 "The engine" and 4.11 "Validation and completeness"

## Work

Background. In `../appspec-wizard` a refusal is a `Refusal`, an error carrying a list of
records, each with `where`, a `path` and a sentence (task 09). The templates' own refusals
were left as they were: 84 places in `src/templates/` throw a plain `Error` with a sentence.
`Engine.answer` catches anything a template throws while writing and turns it into one
record about the answer with an empty path (`problemsOf`, `src/engine/problems.ts`). Two
faults follow. The record cannot be placed under a box of the card, because its path is
empty. And a real bug inside a template, a `TypeError` for one, reaches the person as a
problem with their answer.

1. Each of the 84 places throws a `Refusal` whose record has `where: "answer"`, the same
   sentence word for word, and the path of the part of the answer the sentence is about.
   Where the sentence is about the answer as a whole, or about the document's state and no
   part of the answer, the path stays empty.
2. `Engine.answer` stops converting. A `Refusal` thrown by a template passes through as it
   does today. Anything else thrown passes through unchanged, as the error it is.
3. The driver. `DriverSession.answer` and `DriverSession.event` return a refusal for a
   `Refusal` only. Any other error is thrown to the caller, and the session's document and
   bookkeeping are as they were before the call.
   The engine's own refusals of an event follow the same rule (ruled 2026-11-27): the five
   plain errors in `revisitFields`, `revisitRead` and `combineComponents` throw a `Refusal`,
   one record with `where: "answer"`, the same sentence word for word, and the path of the
   event's key the sentence is about (`["dataTypeId"]`, for one), empty where no one key is.
4. `problemsOf` is removed if nothing uses it. The comment on `joinSentences` stops saying
   its result is what `error` holds beside `problems`; task 22 removed `error`.
5. `docs/driving.md`, where it describes a refusal, says the two cases apart.

## Needs

nobody

## After

task 22

## Reading

The reviewer's result line, and the list of places whose path stayed empty, one line each
(under 200 words).

## Cost

Estimated: 60 minutes, 0.8M tokens. Actual: about 32 minutes wall time, 0.26M tokens (test-writer and worker run 1 about 7 minutes, 183k tokens, the worker reporting about 35 minutes of work; worker run 2 about 25 minutes, 74k tokens).

## Done check

In `../appspec-wizard`, `npm run typecheck` passes and `npm test` passes, the 18 replay tests
among them, no replay script and no fixture edited. Existing tests are edited only where
they expect a template's bug to come back as a refusal; the reviewer is given the list.
New tests, named for this task, check:

- `src/templates/` holds no `throw new Error`;
- for each template that refuses in its own code, one refused answer gives a record with
  `where: "answer"`, the sentence it gave before this task, and the path the worker's list
  names for it;
- a template made to throw a `TypeError` while writing makes `Engine.answer` throw that
  `TypeError`, not a `Refusal`, and makes `DriverSession.answer` throw it too, with the
  document and the session unchanged after.

The worker writes the list the Reading field names into the task's hand-over: each of the
84 places, its sentence, and its path or "empty" with the reason in a few words.

## Scope

In `../appspec-wizard`: `src/templates/*.ts`; the catch in `Engine.answer`,
`src/engine/engine.ts`, and in that file the five errors of `revisitFields`, `revisitRead` and
`combineComponents` and the import and re-export of `problemsOf`; `src/engine/problems.ts`; `src/driver/driver.ts`; the existing tests
the Done check names; new test files; `docs/driving.md`.
Nothing else.

## Must not

Do not reword a sentence. Do not turn a refusal into a check that runs before the template
writes, or a check into a refusal: task 18's checks stay as they are. Do not change the
`Refusal` class, its message, or the record type. Do not guess a path: where it is not plain
which part of the answer a sentence is about, leave the path empty and say so in the list.
Do not keep the conversion in any shape to leave a test unchanged. Do not edit a replay
script or a fixture; a replay that fails is a wall. Do not change `Engine.holes` or the
check of the whole document. Do not add a dependency.
