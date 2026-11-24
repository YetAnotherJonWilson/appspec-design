# Task 12 — The engine gives a new answer its id

Status: draft
Serves: roadmap C4, big-picture part 4.3 "The engine"

## Work
Background. Every item in an AppSpec has an id. In `../appspec-wizard` the engine makes none
of them: whoever answers supplies the id inside the answer. The third question of a new
session, "what should the app do" (the template T2, `src/templates/t2-intent.ts`), takes
`{ id, text }`, and `Engine.answer` in `src/engine/engine.ts` reads that id to tag the
questions that follow. The replay scripts and the headless driver supply ids this way, and
`builder/README.md` requires that they can ("Node ids must be injectable").
`builder/ui-spec.md` § 2 item 12 says of the new builder that "every id in the document is
the engine's", and no ruling says the browser supplies one. The browser UI's first path
(`builder/ui-spec.md` § 5 item 5) ends on this question, so the engine needs the piece first.

**Not yet ruled, and this draft is not to be marked ready until the user writes it here:**
the form of the id the engine makes for a new answer. The frozen examples in `fixtures/` use
`a1`, `a2` and so on; that is what exists, not a ruling.

Form of the id: _to be written by the user._

1. T2 accepts an answer of `{ text }` with no `id`. The engine then makes the id, in the form
   written above, different from every id already in the document.
2. T2 still accepts `{ id, text }` and uses the id given, as today.
3. `Engine.answer` tags the questions that follow with the id the answer ended up with,
   whichever way it came.
4. Task 09's answer check for T2 accepts a missing `id` and still refuses an `id` that is
   present and not a non-empty string, or that another item already has.

## Needs
nobody

## After
task 11

## Reading
The reviewer's result line: under 50 words.

## Cost
Estimated: 20 minutes, 200k tokens.   Actual: —

## Done check
In `../appspec-wizard`, `npm run typecheck` passes and `npm test` passes, the 18 replay tests
among them, none edited. New tests, named for this task, check:
- on a fresh engine with the first two questions answered, answering the third with
  `{ text }` adds one answer whose `text` is the text given and whose `id` has the form
  written in Work;
- the next question's `answerId` is that id;
- a second `{ text }` answer, given at the engine's next "anything else" question, gets an
  id different from the first;
- `{ id: "a1", text }` gives an answer whose id is `a1`;
- two fresh sessions given the same three answers, none carrying an id, hold equal documents.

## Scope
In `../appspec-wizard`: `src/templates/t2-intent.ts`; the lines of `Engine.answer` in
`src/engine/engine.ts` that read the T2 answer's id; a new test file beside them. Nothing
else.

## Must not
Do not choose the form of the id; if the line in Work is still unwritten, stop and report a
wall. Do not make ids for any other kind of item. Requirements, data types, components,
views and reads take ids from the answer today as well, and each is a later path step's
question. Do not remove the supplied-id path. Do not edit a replay script, a fixture or an
existing test. Do not edit `notes/wizard-flow.md` or `schema/v0.md`; if the form of an id
belongs in either, say so in the report.
