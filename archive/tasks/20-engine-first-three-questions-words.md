# Task 20 — The engine gives the first three questions in their finished words

Status: done 2026-11-26
Serves: roadmap C4, big-picture part 4.3 "The engine"

## Work

Background. A question the engine in `../appspec-wizard` presents holds a developer's title,
one prompt, an optional hint (`guidance`) and its choices as plain strings, and every prompt
is a placeholder. `builder/ui-spec.md` § 5 item 5 point 2 (ruled 2026-11-25) rules that the
first three questions' finished words reach the engine before the browser UI's first path is
built, and that the UI types none of a card's words itself. Task 19 has written the words
into `notes/wizard-flow.md`: what a question's words are, in `## Template structure`, and
the words of T0, T1 and T2. Build from those.

1. The slots. A template can give, and the presented question carries: a short title for
   the card; the explanation shown under the question (the existing `guidance`, if it
   serves, or a slot beside it); for each choice a label and an optional second line, apart
   from the value; a label for each part of an answer that has more than one part; and an
   optional label for the card's button. Every one is optional, and a template that sets
   none presents as it does today. `choices` keeps holding the values, so no existing test,
   replay or driver call changes. How the labels are carried beside the values is yours to
   choose.
2. The three templates. `t0-fit-framing.ts`, `t1-archetype.ts` and `t2-intent.ts` take their
   words from the flow, character for character. T0's choices are the four values of
   `T0Answer` (`core`, `one-of-several-parts`, `a-small-feature`, `no-data`); each gets its label. T2's
   first asking takes the flow's words, the question being the one for the document's kind
   of app. Asked because the person started a new line of thought, it takes the flow's
   words for that, again by kind of app. Its re-offer takes the flow's words for a re-offer,
   by kind of app, and its exit the label "That's everything".
3. The command-line driver shows a choice's label beside its value when it has one.
4. `docs/driving.md`, where it describes a presented question, names the new slots.

## Needs

nobody

## After

task 19

## Reading

The reviewer's result line and the reservations, if any: under 100 words.

## Cost

Estimated: 60 minutes, 0.6M tokens. Actual: about 12 minutes, about 290k tokens (the four runs before the second review 7 minutes and 196k, measured; the second review about 5 minutes and 90k, estimated).

## Done check

In `../appspec-wizard`, `npm run typecheck` passes and `npm test` passes, the 18 replay tests
and every test that exists when the task starts among them, none edited. New tests, named
for this task, check:

- the first question presents the title, question, explanation and four choice labels the
  flow gives, and its `choices` are `core`, `one-of-several-parts`, `a-small-feature` and
  `no-data`;
- the second presents the flow's title, question, explanation, part labels, three choice
  labels with their second lines, and the button label "Open the workspace";
- the third, on its first asking, presents the flow's title and explanation, and for each
  of `do-led`, `know-led` and `mixed` the flow's question for that kind;
- the third, asked because the person started a new line of thought, presents the flow's
  title and explanation for that, and for each of the three kinds the flow's question;
- the third, as a re-offer, presents the flow's title and explanation for a re-offer, for
  each of the three kinds the flow's question, and the exit's label "That's everything";
- a question of a template that sets none of the new slots presents exactly as before;
- no presented question of the three holds the words `do-led`, `know-led` or `mixed`
  outside `choices`.

## Scope

In `../appspec-wizard`: `src/templates/support.ts`, `src/templates/t0-fit-framing.ts`,
`src/templates/t1-archetype.ts`, `src/templates/t2-intent.ts`; the presented question's type
and the place it is built in `src/engine/engine.ts`; `src/driver/cli.ts`; new test files;
`docs/driving.md`. It shares `src/engine/engine.ts` and the templates with tasks 09, 11, 12,
16, 17 and 18, so it does not run while one of them is running. Nothing else.

## Must not

Do not change a word the flow gives, and do not write words for any other template. Do not
change an answer type's values, a trigger, a mutation or what a template queues. Do not edit
a fixture, a replay script or an existing test to make the suite pass; a replay that answers
the first question with a value no longer offered is a finding: stop and report it as a
wall. Do not add a dependency. Do not edit `package.json`, `tsconfig.json`, or anything in
`../appspec-design` or `../atproto-app-builder`.
