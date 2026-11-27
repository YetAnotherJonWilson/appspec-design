# Task 22 — A question's choices are one list, each with its value and its label

Status: draft
Serves: roadmap C4, big-picture part 4.3 "The engine"

## Work

Background. In `../appspec-wizard` a template lists its choices as plain strings
(`options.choices`). Task 20 added the card's words for a choice in a second list beside it
(`words.choiceLabels`, each `{ value, label, secondLine? }`), so that no existing test would
change. Every value of T0 and T1 is now written twice and nothing holds the two lists
together. In most other questions the strings in `choices` are draft phrases, not the values
the answer carries, so task 18 could check only that the answer's key is there. The user
ruled 2026-11-27: one list. This task changes the existing tests that read the old form;
that is intended.

1. The form. A choice is one object: `value`, `label`, and `secondLine` when it has one.
   `options.choices`, static or computed, is a list of these, and so is `choices` on the
   presented question. `choiceLabels` is removed from `QuestionWords`, from the presented
   question, from every template and from the command-line driver's output. A group's
   `choices` (T16) name values. `value` is a string, or `true` or `false` where the answer
   carries a boolean.
2. A choice whose stored value is not yet settled has a `label` and no `value`. Its label is
   today's phrase, unchanged. This is the state of the twelve questions the table's last row
   names: their phrases describe an answer of several parts and wait for their cards
   (`builder/ui-spec.md` § 1 item 15).
3. The values, from this table. A label not given here is today's string, unchanged.

   | Question | Answer key | Value, then label |
   | --- | --- | --- |
   | T0 | `fit` | as `choiceLabels` has them today |
   | T1 | `archetype` | as `choiceLabels` has them today, second lines included |
   | T3.5 | `mode` | `keep-as-one`, `break-down`; each its own label |
   | T7 | `several` | `true` "yes"; `false` "no" |
   | T14 | `collaborate` | `true`, the phrase starting "yes"; `false`, the phrase starting "no" |
   | T9-media | `storage` | `upload` "upload into the app"; `external-link` "link externally (URL)" |
   | T20 | `decision` | `keep-default` "keep the one-view default"; `split` "split into views" |
   | T17 | `kind` | `manual`, `seeded`, `generated`, `community`, in the order of today's four phrases |
   | T3, T6, T8, T9, T9-enum, T10, T11, T12, T13, T15, T16, T19 | | label only, no value |

4. The check. Where every choice of a question has a value, the question's check refuses an
   answer whose key holds none of them, with a `where: "answer"` record. T3.5, T0 and T1 do
   this already; T7, T14, T9-media, T20 and T17 gain it. The twelve keep the checks task 18
   gave them.
5. One title. The presented question has one `title`: the card's title where the template
   has finished words (T0, T1, T2, today's `cardTitle`), the template's existing title
   otherwise. `cardTitle` is removed.
6. The driver's refusal. `DriverSession.answer` and `DriverSession.event` return
   `{ accepted: false, problems }`; the `error` string beside it is removed. The two
   transcript entries for a refusal hold `problems` in place of `error`.
7. `docs/driving.md` and the header of `src/driver/cli.ts` say all of this.

## Needs

nobody

## After

task 18

## Reading

The reviewer's result line, and the table in Work step 3 (about 150 words).

## Cost

Estimated: 60 minutes, 0.8M tokens. Actual: —

## Done check

In `../appspec-wizard`, `npm run typecheck` passes and `npm test` passes, the 18 replay tests
among them. No replay script and no fixture is edited. Existing tests are edited only where
they read `choices`, `choiceLabels`, `cardTitle`, a presented `title`, or a refusal's
`error`, and only to read the new form; none is deleted. New tests, named for this task,
check:

- no template and no presented question has `choiceLabels` or `cardTitle`, and no driver
  refusal has `error`;
- for each of the 26 templates, every presented choice is an object with a `label`, and its
  `value`, when present, is a string or a boolean;
- the eight questions of the table's first eight rows present exactly the values the table
  gives, in its order;
- T7, T14, T9-media, T20 and T17 each refuse an answer whose key holds a value not among
  their choices, with a `where: "answer"` record, and accept each value among them;
- T0, T1 and T2 present the title their card has today, each of T2's three;
- a refused answer and a refused event each return `problems` and their transcript entry
  holds `problems`.

## Scope

In `../appspec-wizard`: `src/templates/`; `src/engine/engine.ts`; `src/engine/replay.ts`,
the one line that prints a title; `src/driver/driver.ts`; `src/driver/cli.ts`; the existing
tests the Done check names; new test files; `docs/driving.md`.
Nothing else.

## Must not

Do not give a value to any choice of the twelve questions in the table's last row, and do
not reword any label: a value or a label the table does not give is a wall to report. Do not
change an answer type, a prompt, or what any answer writes to the document. Do not keep the
old form beside the new one in any shape, an alias, a second field, or a fallback, to leave
a test or a caller unchanged: change the test or the caller. Do not weaken an existing
test's assertion while changing its form, and do not edit a replay script or a fixture; a
replay that fails is a wall. Do not change the `Refusal` class or the 84 plain errors the
templates throw; that is task 23. Do not change `Engine.holes`. Do not add a dependency.
