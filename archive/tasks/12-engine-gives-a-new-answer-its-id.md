# Task 12 — The engine makes the id of every new item

Status: done 2026-11-27
Serves: roadmap C4, big-picture part 4.3 "The engine"

## Work
Background. Every item in an AppSpec has an id. In `../appspec-wizard` the engine makes almost
none of them: whoever answers supplies the id inside the answer. The replay scripts and the
headless driver supply ids this way, and `builder/README.md` requires that they can ("Node
ids must be injectable"). A person in the browser cannot supply one. Ruled 2026-11-24
(`builder/ui-spec.md` § 3 item 8, the ids amendment; written out in `schema/v0.md`
§ Validity, *Ids*, which is the source for every step below): the engine makes the id when
the answer carries none, for every kind of item.

1. One pure function in a new file under `src/engine/` makes an id. It takes the snapshot (the
   document and the session ledger) and a kind, and returns the kind's letters followed by
   one more than the highest number those letters carry anywhere in the snapshot, counting an
   item's own id and every reference to one; with none, 1. The letters of each kind and what
   counts as carrying a number are in *Ids*.
2. Every template whose answer carries an id for an item the answer creates accepts the
   answer without that id, and the engine makes it with the function. A quick search on
   2026-11-24 found these, which the worker confirms by reading each template: T2 `id`;
   T3.5 `id`; T6 `typeId` on the already-on-network choice; T8 `id`; T11 `detailViewId`;
   T15 `componentId`; T16 `readId`; T18's five ids; T20 `viewId` and each split view's `id`;
   T10 `componentId`. An id that names an item which already exists is not one of these and
   stays required.
3. Each of those templates still accepts the id when given, and uses it, as today.
4. A given id for a new item is refused when it already appears anywhere in the snapshot, as
   an item's id or as a reference to one. The refusal is a record in the shape task 09 gave
   refusals, its sentence naming the id.
5. `Engine.answer` tags the questions that follow a T2 answer with the id the answer ended up
   with, whichever way it came.
6. The answer checks for these templates, task 18's as task 22 left them, accept a missing
   id for a new item and still refuse one that is present and not a non-empty string.
   Task 18's tests (`src/engine/18-engine-answer-checks.test.ts`) try, at each question, a
   correct answer with one required key taken out, and expect a refusal. Where the key taken
   out is only a new item's id, that answer is now accepted, so the entry changes to take out
   a key that is still required, and the test still expects the refusal. On 2026-11-27 there
   were two: T11's `lacking` entry without `detailViewId`, and T16's without `readId`. The
   worker confirms by reading every `lacking` entry.

7. The group made when two components are combined (`combineComponents` in
   `src/engine/engine.ts`) gets its id the same way. Today the engine makes it from the
   group's name (`c-feed-viewer`) and checks only other components' ids for a collision.
   Ruled 2026-11-24: numbered like the rest. The event takes an optional `id`, used and
   refused as step 4 says; without one the function makes it. The replay script of example
   21 (`src/engine/replay-21.test.ts`) passes `id: "c-feed-viewer"` on its combine event, as
   the replays hand in every other id: the examples' ids are picked by hand, and example 21
   shares this one with example 5, the other way of building the same feed viewer. The
   driver and the replay runner pass the event's `id` on to `combineComponents`. The test in
   `src/engine/engine.test.ts` that rebuilds example 21's document ("reconstructs committed
   fixture #21") passes `"c-feed-viewer"` on its combine call and expects that id, as the
   replay does; the numbered case is this task's new tests. The test there that expects
   an id made from the name on a collision ("suffixes the derived id deterministically on
   collision") expects the numbered id instead, its name saying so.

8. The route from T15 to T11 in `src/engine/engine.ts` (`"T15→T11"`) reads the linked
   group's component ids from the answer, so an answer without them asks no T11. It reads
   the ids the components ended up with, whichever way they came.

9. The header comment of `src/engine/replay.ts`, which says no template makes ids, says what
   is true after this task.

## Needs
nobody

## After
task 11, task 23

## Reading
The reviewer's result line: under 50 words.

## Cost
Estimated: 60 minutes, 700k tokens.   Actual: about 20 minutes, 356k tokens (first test-writer and worker 13 min, 272k; second test-writer 2 min, 45k; second worker 2 min, 39k; third worker 3 min, tokens not reported).

## Done check
In `../appspec-wizard`, `npm run typecheck` passes and `npm test` passes, the 18 replay tests
among them, none edited but the one line of example 21's script that Work step 7 names, and no
other existing test edited but the lines Work steps 6 and 7 name. New tests, named for this task, check:
- the function gives `a1` for an empty document; `a2` for one holding `a1`; `a6` for one
  holding answers `a1` and `a3` and a reference to a missing `a5`; `dt1` for one whose only
  data type is `dt-event`; `r1` for one whose only ids starting with `r` are `read1` and
  `read2`;
- the function counts a reference held only in the session ledger;
- on a fresh engine with the first two questions answered, answering the third with
  `{ text }` adds one answer whose `text` is the text given and whose `id` is `a1`, and the
  next question's `answerId` is that id;
- `{ id: "a1", text }` gives an answer whose id is `a1`;
- `{ id: "a5", text }` given to the document with the reference to a missing `a5` is
  refused, the refusal's sentence naming `a5`;
- for each template listed in Work step 2, one test answers it without the new item's id and
  finds the item in the document under an id of its kind's form, and one answers it with a
  supplied id and finds that id;
- combining two components with no id given makes a group whose id is `c` and a number, not
  made from the name; with `id: "c-feed-viewer"` the group has that id; with an id already
  in use it is refused;
- a two-linked T15 answer without component ids is followed by T11 at the input
  component, as the same answer with ids is;
- two fresh sessions given the same answers, none carrying an id, hold equal documents.

## Scope
In `../appspec-wizard`: one new file under `src/engine/` for the function; the answer types
and the lines that read a new item's id in the templates Work step 2 lists, under
`src/templates/`; the lines of `Engine.answer` in `src/engine/engine.ts` that read the T2
answer's id; `combineComponents` there, the combine event's type in `src/engine/replay.ts` and
`src/driver/driver.ts`, and the lines there that pass the event to `combineComponents`; the
`"T15→T11"` route in `src/engine/engine.ts`; the header comment of `src/engine/replay.ts`;
the one event line in `src/engine/replay-21.test.ts` and in
`src/engine/engine.test.ts` the combine call and id expectations of the two tests Work step 7
names; the `lacking` entries of
`src/engine/18-engine-answer-checks.test.ts` that Work step 6 names; the answer checks for those templates; new test files beside
them; `docs/driving.md`, the lines that say an answer must carry ids. Nothing else.

## Must not
Do not change the form of the id from the one *Ids* gives. Do not remove the supplied-id
path. Do not edit a fixture. Do not edit a replay script or an existing test beyond the lines
Work steps 6 and 7 name, and those only to read the new form, never to check less. Do not edit `notes/wizard-flow.md` or `schema/v0.md`.
Do not make the id of anything that is not an item with an `id` in `schema/v0.md` (a field,
an input, an enum value).


