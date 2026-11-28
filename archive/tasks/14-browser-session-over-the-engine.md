# Task 14 — The browser session: the UI's wrapper around the engine

Status: done 2026-11-27 (with reservations)
Serves: roadmap C4, big-picture part 4.4 "The wizard's user interface"; build step "the first path" (a path step), not the last task

## Work

Background. The engine in `../appspec-wizard` cannot undo a write: an answer it refuses
partway can leave the document changed. `builder/ui-spec.md` § 3 item 2 (ruled 2026-11-07)
rules that the UI wraps the engine in a browser session of its own, which copies the engine's
state before each step and puts the copy back when the step is refused or throws. The
headless driver has the same guard (`DriverSession.answer` in `src/driver/driver.ts`); § 3
item 2 rules that those few lines are copied and nothing else is shared. § 3 item 4 rules
that the engine's snapshot is the only source: the UI asks the session for a fresh copy
after every step and keeps none of its own. Read § 3 items 2 and 4 first.

This task builds the part of that session the first path needs (§ 5 item 5 point 2), as
logic with no screen. It has no mockup; nothing here is seen. It lives in the UI's folder
that task 13 made.

1. A session starts on a new, empty app, on the real engine (`Engine.start`).
2. It gives the question now asked, as the engine presents it (`AskedQuestion`): title,
   prompt, hint, response mode, choices. It gives nothing when the engine has no question.
3. It takes an answer. Before handing it to the engine it copies the engine's state
   (`Engine.save`). When the engine accepts, it says so. When the engine refuses or throws,
   it restores the copy (`Engine.load`) and returns the refusal's records, the `Problem`
   list task 09 gave the engine; a throw that carries no records becomes one record holding
   the error's message.
4. It gives the snapshot, a fresh copy each time: changing what it returns never changes the
   session.
5. For the third question it hands the engine `{ text }` and no id; task 12 has made the
   engine supply the id.
6. It never closes. After a refusal the same question is still asked and can be answered.

## Needs

nobody

## After

task 12, task 13

## Reading

The reviewer's result line: under 50 words.

## Cost

Estimated: 30 minutes, 300k tokens. Actual: about 6 minutes wall time, 136k tokens (the reviewer reported 10 minutes).

## Done check

In `../appspec-wizard`, `npm run check` (made by task 13) exits 0. New unit tests, named for
this task and run by `npm test`, check:

- a new session's first question is the engine's first question on an empty document;
- after the first three questions are answered, the snapshot's document equals the document
  a `DriverSession` holds after the same three answers;
- an answer the engine refuses leaves the snapshot equal to the snapshot taken just before,
  returns at least one record with a `path` and a `sentence`, and leaves the same question
  asked;
- when the engine is made to throw inside an answer (`builder/ui-spec.md` § 5 item 8
  point 3), the snapshot is likewise unchanged and one record is returned;
- after a refusal, a correct answer to the same question is accepted;
- changing an object the snapshot call returned does not change the next snapshot;
- no file of the session imports from `src/driver/`.

## Scope

In `../appspec-wizard`: new files in the UI's folder, and their unit tests. Nothing else.

## Must not

Do not build Back's stack of snapshots, Skip for now, pause, the five events raised outside
a question, saving, loading, the list of holes, or the call that writes the finished
AppSpec; each belongs to a later build step (§ 5 items 5 and 6). Do not keep a transcript.
Do not import from `src/driver/`; copy the guard's lines. Do not give the session a copy of
the document to keep. Do not make an id in the session. Do not edit any file under
`src/engine/`, `src/templates/`, `src/types/` or `src/driver/`; if the engine lacks
something this task needs, stop and report a wall. Do not add a package.
