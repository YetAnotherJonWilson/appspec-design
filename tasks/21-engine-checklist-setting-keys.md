# Task 21 — The engine's examples and tests use the ruled checklist setting

Status: done 2026-11-26
Serves: roadmap C4, big-picture parts 4.1 "The AppSpec document (the schema)" and 4.3 "The engine"

## Work

Background. A checklist component's `componentConfig` says which field is each row's label
and which the checkbox reads and writes. Ruled 2026-11-25 (`notes/decisions.md`, the eighth
entry of that day): its keys are `labelField`, `checkedField`, and, when `checkedField` is an
`enum` field, `checkedValue` and `uncheckedValue`. The examples wrote `lifecycleField`, which
is renamed `checkedField`. `schema/v0.md` states the keys at `componentConfig` in `## Shape`
and as rules 108 to 111 of § Validity; the two example apps in this repo already use them.
This task brings `../appspec-wizard` in line. It checks nothing new: the validator (task 17)
and the answer checks (task 18) enforce the rules.

1. `fixtures/02-grocery-list-shared.appspec.json`, component `c3`: `lifecycleField` becomes
   `checkedField`; add `checkedValue: "done"` and `uncheckedValue: "pending"`.
2. `fixtures/20-tabbed-home-hub.appspec.json`: the same on `c-chores`, with `"done"` and
   `"open"`, and on `c-groceries`, with `"bought"` and `"needed"`. In the `//bindings` note
   of `c-chores`, "status->lifecycle" becomes "status->checkbox (done / open)".
3. `src/engine/replay-02.test.ts` (two places), `src/engine/replay-20.test.ts` (two places)
   and `src/engine/engine.test.ts` (the answer and the expectation beside it): the same
   change, each with the values of the component it makes.
4. `src/types/appspec.ts`, `ComponentConfig`: add the four keys as optional strings, each with
   a one-line comment; keep `mode`, `snapshotField` and the open record type.
5. Search the package for `lifecycleField` outside `node_modules`. Anything left that the
   four steps did not name: list it in the report and leave it.

## Needs

nobody

## After

none. It shares no file with a draft task but `src/engine/engine.test.ts` (tasks 09, 11, 17
and 18 add tests beside it or in it), so it does not run while one of them is running.

## Reading

The reviewer's result line: under 50 words.

## Cost

Estimated: 15 minutes, 150k tokens. Actual: 6 minutes, 119k tokens.

## Done check

In `../appspec-wizard`:

- `npm run typecheck` passes;
- `npm test` passes, the 18 replay tests among them;
- `grep -rn "lifecycleField" src docs fixtures` prints nothing, or only lines the report
  lists under step 5;
- each of the three fixture components and each changed test answer holds exactly
  `labelField`, `checkedField`, `checkedValue` and `uncheckedValue`, with the values Work
  gives;
- `git diff --stat` shows only the two fixtures, the three test files and
  `src/types/appspec.ts`.

## Scope

In `../appspec-wizard`: `fixtures/02-grocery-list-shared.appspec.json`,
`fixtures/20-tabbed-home-hub.appspec.json`, the named lines of `src/engine/replay-02.test.ts`,
`src/engine/replay-20.test.ts` and `src/engine/engine.test.ts`, and `ComponentConfig` in
`src/types/appspec.ts`. Nothing else.

## Must not

Do not add a check of the setting to the engine or to a template; tasks 17 and 18 do that.
Do not change what a replay asserts beyond the setting's keys and values. Do not rule on how
a checklist knows which value means removed where the field has no `tombstoneValue` (#20's
two checklists); that is noted, not ruled. Do not edit anything in the design repo.
