# Task 22 — A question's choices are one list, each with its value and its label

Status: done 2026-11-27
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
   `value` is the piece of the answer the choice settles, as an object of the answer's own
   keys: `{ fit: "core" }`, `{ fieldType: "reference", refTarget: "dt1" }`. A caller builds
   an answer by taking the picked choice's `value` and adding what the person typed.
   `options.choices`, static or computed, is a list of these, and so is `choices` on the
   presented question. `choiceLabels` is removed from `QuestionWords`, from the presented
   question, from every template and from the command-line driver's output. A group (T16)
   names its choices by their place in the list or by label, whichever is simpler; say
   which in `docs/driving.md`.
2. A choice whose piece of the answer is not yet settled has a `label` and no `value`. Its
   label is today's phrase, unchanged. This is the state of the eight questions the table's
   last row names (`notes/decisions.md`, 2026-11-27).
3. The values, from this table. A label is today's string, unchanged, unless given here.

   | Question                                 | Each choice's `value`, then its label                                                                                                                                                                                                                                                                                                                                                                                                               |
   | ---------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | T0                                       | `{ fit: … }` for each of the four values, labels as `choiceLabels` has them today                                                                                                                                                                                                                                                                                                                                                                   |
   | T1                                       | `{ archetype: … }` for each of the three, labels and second lines as `choiceLabels` has them today                                                                                                                                                                                                                                                                                                                                                  |
   | T3.5                                     | `{ mode: "keep-as-one" }`, `{ mode: "break-down" }`                                                                                                                                                                                                                                                                                                                                                                                                 |
   | T7                                       | `{ several: true }` "yes"; `{ several: false }` "no"                                                                                                                                                                                                                                                                                                                                                                                                |
   | T14                                      | `{ collaborate: true }`, the phrase starting "yes"; `{ collaborate: false }`, the phrase starting "no"                                                                                                                                                                                                                                                                                                                                              |
   | T9-media                                 | `{ storage: "upload" }` "upload into the app"; `{ storage: "external-link" }` "link externally (URL)"                                                                                                                                                                                                                                                                                                                                               |
   | T20                                      | `{ decision: "keep-default" }` "keep the one-view default"; `{ decision: "split" }` "split into views"                                                                                                                                                                                                                                                                                                                                              |
   | T17                                      | `{ kind: … }` for `manual`, `seeded`, `generated`, `community`, in the order of today's four phrases                                                                                                                                                                                                                                                                                                                                                |
   | T19                                      | by the kind of thing the question is about. A requirement: `{ subject: "requirement", action: … }` for `build` "build it", `remove` "remove it", `already-covered` "it's already covered (requirements only)". A component: `{ subject: "component", action: … }` for `place` "place it", `remove` "remove it". A view: `{ subject: "view", action: … }` for `link` "link it (views only — re-opens the navigation question)", `remove` "remove it" |
   | T6                                       | "nothing else", when offered, `{ choice: "nothing-else" }`; each data type's name `{ choice: "existing", dataTypeId: <its id> }`; "new" `{ choice: "new" }`; "already out on the network" `{ choice: "already-on-network" }`; "skip for now" `{ choice: "skip" }`                                                                                                                                                                                   |
   | T9                                       | "text", "number", "yes-no", "date", "enum" `{ fieldType: <the same word> }`; "file / media" `{ fieldType: "file-media" }`; "a list of …" `{ fieldType: "object-list" }`; "a reference to an external catalog" `{ fieldType: "external-id" }`; each "reference to <type>" `{ fieldType: "reference", refTarget: <its id> }`; each "a list of references to <type>" `{ fieldType: "list-of-reference", refTarget: <its id> }`                         |
   | T12                                      | each of the ten building blocks `{ realization: "componentType", componentType: <its name> }`; the Inlay phrase `{ realization: "inlay" }`; the composed-content phrase `{ realization: "contentNodes" }`; the not-covered phrase `{ realization: "open" }`                                                                                                                                                                                         |
   | T3, T8, T9-enum, T10, T11, T13, T15, T16 | label only, no value                                                                                                                                                                                                                                                                                                                                                                                                                                |

   T19's list becomes a computed one: it looks its target up among the document's
   requirements, components and views, and offers that kind's choices only.

4. The check. Where every choice of a question has a value, the question's check refuses an
   answer that holds none of the offered values, with a `where: "answer"` record whose
   sentence is yours to write, in the style of task 18's (ruled 2026-11-27). An answer
   holds a value when each key of the value is in the answer with that content. Two
   exceptions stand: T0 accepts `{}` (ruled 2026-11-26), and an exit that is not a choice
   (T9's `{ done: true }`) passes. The checks task 18 wrote that this one now covers are
   removed; the eight questions with no values keep the checks task 18 gave them.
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

The reviewer's result line, and the table in Work step 3 (about 300 words).

## Cost

Estimated: 60 minutes, 0.8M tokens. Actual: about 57 minutes, about 0.5M tokens (test-writer 5 min, 152k; worker attempt 1 45 min, 184k; review 1 1 min, 68k; worker attempt 2 4 min, 15k; review 2 about 2 min, about 70k).

## Done check

In `../appspec-wizard`, `npm run typecheck` passes and `npm test` passes, the 18 replay tests
among them. No replay script and no fixture is edited. Existing tests are edited only where
they read `choices`, `choiceLabels`, `cardTitle`, a presented `title`, or a refusal's
`error`, and only to read the new form; none is deleted. New tests, named for this task,
check:

- no template and no presented question has `choiceLabels` or `cardTitle`, and no driver
  refusal has `error`;
- for each of the 26 templates, every presented choice is an object with a `label`, and its
  `value`, when present, is an object whose keys are keys of that question's answer;
- each of the twelve questions of the table's first twelve rows presents exactly the values
  the table gives, in its order: T19 for a requirement, a component and a view; T6 and T9
  on a document with two data types;
- each of those twelve accepts an answer holding each offered value, and refuses, with a
  `where: "answer"` record, an answer holding none: among them `{ storage: "zzz" }` at
  T9-media, `{ subject: "component", action: "zap" }` at T19, `{ subject: "view", action:
"remove" }` at T19 asked about a component, `{ fieldType: "reference", refTarget: <an id
that names no data type> }` at T9, and `{ realization: "componentType", componentType:
"zap" }` at T12;
- T0 accepts `{}`, and T9 accepts `{ done: true }`;
- T0, T1 and T2 present the title their card has today, each of T2's three;
- a refused answer and a refused event each return `problems` and their transcript entry
  holds `problems`.

## Scope

In `../appspec-wizard`: `src/templates/`; `src/engine/engine.ts`; `src/engine/replay.ts`,
the one line that prints a title; `src/driver/driver.ts`; `src/driver/cli.ts`; the existing
tests the Done check names; new test files; `docs/driving.md`.
Nothing else.

## Must not

Do not give a value to any choice of the eight questions in the table's last row, and do
not reword any label: a value or a label the table does not give is a wall to report. A T19
target that is not a requirement, a component or a view is a wall too, and so is a table
row that does not match what the question's own code does with that answer. Do not
change an answer type, a prompt, or what any answer writes to the document. Do not keep the
old form beside the new one in any shape, an alias, a second field, or a fallback, to leave
a test or a caller unchanged: change the test or the caller. Do not weaken an existing
test's assertion while changing its form, and do not edit a replay script or a fixture; a
replay that fails is a wall. Do not change the `Refusal` class or the 84 plain errors the
templates throw; that is task 23. Do not change `Engine.holes`. Do not add a dependency.
