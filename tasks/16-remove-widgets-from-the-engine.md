# Task 16 — Remove the unused widgets list from the engine

Status: done 2026-11-25
Serves: roadmap C4, big-picture parts 4.1 "The AppSpec document (the schema)" and 4.3 "The engine"

## Work

Background. The AppSpec had a top-level `widgets` list and a `widgetId` on a component's
bindings, inherited from the old builder. No template makes a widget, no frozen example holds
one, and the engine only passes the list through. Ruled 2026-11-24 (`notes/decisions.md`,
2026-11-24 (third)): both leave the schema, and `schema/v0.md` no longer has them. This task
brings `../appspec-wizard` in line. It removes; it adds nothing.

1. `src/types/appspec.ts`: remove the `Widget` interface with its heading comment, the
   `widgets?` key of the document with its comment, and the `widgetId?` key of a component's
   bindings with its comment. In the note above `dataTypes?`, the words "which names only
   `methods`/`widgets`" become "which names only `methods`".
2. `src/engine/engine.ts`: remove the line of the emitted document that copies `widgets`, and
   `widgets` from the comment near the top that lists the absent-means-empty arrays.
3. `src/engine/replay.ts`: remove the line that copies `widgets` when a document is
   normalized for comparison.
4. Search the package for `widget` and `NonDataElement`, any case, outside `node_modules`.
   Anything left that the three steps did not name: list it in the report and leave it.

## Needs

nobody

## After

none. It shares `src/engine/engine.ts` with tasks 09, 11, 12, 17, 18 and 20, so it does not run while
one of them is running.

## Reading

The reviewer's result line: under 50 words.

## Cost

Estimated: 10 minutes, 100k tokens. Actual: 4 minutes; tokens in the run ledger.

## Done check

In `../appspec-wizard`:

- `npm run typecheck` passes;
- `npm test` passes, the 18 replay tests among them, none edited;
- `grep -rniI "widget\|NonDataElement" src docs fixtures` prints nothing, or only lines the
  report lists under step 4;
- `git diff --stat` shows only `src/types/appspec.ts`, `src/engine/engine.ts` and
  `src/engine/replay.ts`, and no added line that is not a reworded comment.

## Scope

In `../appspec-wizard`: `src/types/appspec.ts`; the two places in `src/engine/engine.ts` and
the one line in `src/engine/replay.ts` that Work names. Nothing else.

## Must not

Do not edit a fixture, a replay script or a test. Do not remove `methods`, the other list no
template fills; it stays. Do not add a replacement for `widgetId` or any way for one
component to share another's description; that is noted on the roadmap, not ruled. Do not
edit anything in the design repo.
