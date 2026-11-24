# Tasks — index

One line per task file in this directory: number, title, status, what it comes after, and the
files it may touch. Check here before starting a ready task: wait if anything in its After line is
not `done`, or if a running task's scope shares a file. Format and rules: `notes/task-format.md`.
Finished and dropped tasks move to `archive/tasks/` at wrap-up.

## Needs your eye

Judgment calls and small visible choices a worker or reviewer flagged (rule: `notes/task-format.md` § "Running and
finishing", Reservations). Read these before committing anything. Delete a line once you have
ruled on it, decided it needs no ruling, or looked at the choice. `/wrap-up` quotes any open line here and puts it first
in the next action; a session may end with lines open.

- 08, _needs a ruling_: queued as DQ-72 in `notes/decisions-queue.md`. `## Shape` states some rules without saying when they start to hold, and the interview leaves them unmet for a while: a component has no realization between T15 and T12 ("exactly one of the three"), and a shared type has no `mergeIdentity` between its read's declaration and T14 (`## Shape` says emission refuses it). Are these rules of the working document, or of the finished one only? Options seen: keep them in the working list as written; move them to "The finished AppSpec" (task 10); keep them with a "once set" condition. Left as `## Shape` words them, in the working list. `schema/v0.md` lines 1200 and 1213, on branch `task/08`.
- 08, _needs a ruling_ (reviewer): queued as DQ-73 in `notes/decisions-queue.md`. `## Shape` states conditions that fit none of the six kinds and appear in no numbered rule: "Max one menu per app" (`schema/v0.md` line 847), a component's `inputs` allowed "on any realization but composed content" (line 974), a data type's `origin` "meaningful ONLY on owned types" (line 232). The checklist asked for none of them. Does the check of the whole document hold conditions outside the six kinds, and which? `schema/v0.md` line 1167 onward, on branch `task/08`.

## To look at

One entry per finished build step of the browser UI, written by the reviewer when the step's
last task is `done` (rule: `notes/task-format.md` § "UI work"): the build step, whether it is a
path step, what is new, how to reach it, what to try, and the mockup to compare against.
Delete an entry once you have looked. While a path step's entry stands, no task of the next
build step starts.





| # | Title | Status | After | Scope |
|---|---|---|---|---|
| 01 | Lexicon construct ledger, first pass | done | none | `notes/lexicon-ledger.md` (new), `scripts/check-lexicon-ledger.sh` (new) |
| 02 | Every AppSpec field kind compiles to a valid lexicon | done | 01 | `notes/lexicon-samples/` (new), `scripts/check-lexicon-samples.sh` (new), ledger § "AppSpec to lexicon" |
| 03 | Bluesky's record lexicons, measured against the ledger | done | 01 | `notes/lexicon-published-fields.md` (new), `scripts/check-lexicon-published.sh` (new), ledger § "Published lexicons sampled" |
| 04 | The user rules on the out-of-scope candidates | done | 01, 02, 03, 05 | ledger § "Lexicon to AppSpec" class cells, one entry in `notes/decisions.md` |
| 05 | Split the ledger rows whose class depends on what qualifies the construct | done | 03 | ledger § "Lexicon to AppSpec" `array`/`array items`/`ref`/`ref ref` rows, `scripts/check-lexicon-ledger.sh` constructs list, `notes/lexicon-published-fields.md` Ledger row + Class cells, ledger § "Published lexicons sampled" counts |
| 06 | Fix the schema's lexicon mapping for the four object kinds, number, and references | done | 05 | the "Maps to lexicon at generation" comment in `schema/v0.md`, five files under `notes/lexicon-samples/`, seven rows of ledger § "AppSpec to lexicon" |
| 07 | Apply the date ruling and reclass the seven published open-union fields | done | 06 | `notes/lexicon-samples/date.json` (one value), the `date` clause of the mapping comment in `schema/v0.md`, ledger § "AppSpec to lexicon" `date` row + intro count, ledger § "Published lexicons sampled" counts table, seven Class cells in `notes/lexicon-published-fields.md` |
| 08 | Write the validity rules and the name rule into the schema and the flow | done | none | `schema/v0.md` new `## Validity` section; five new bullets in `notes/wizard-flow.md` (T1, T6, T8, T9, T20) |
| 09 | The engine checks every document and every answer, and says why it refuses | draft | 08 | `../appspec-wizard`: `src/engine/engine.ts`, new files under `src/engine/`, `src/templates/*.ts`, `src/driver/driver.ts`, `src/driver/cli.ts`, new tests, `docs/driving.md` |
| 10 | Write what makes a document unfinished into the schema | draft | 08 | `schema/v0.md` § Validity, the subsection "The finished AppSpec" only |
| 11 | The engine reports each unfinished item as a record | draft | 09, 10 | `../appspec-wizard`: `Engine.holes` and `Engine.emit` in `src/engine/engine.ts`, `src/driver/driver.ts`, `src/driver/cli.ts`, four named assertions in two existing tests, new tests, `docs/driving.md` |
| 12 | The engine makes the id of every new item | draft | 11 | `../appspec-wizard`: one new file under `src/engine/`, the id lines of ten templates under `src/templates/`, the T2 lines of `Engine.answer` in `src/engine/engine.ts`, task 09's answer checks for those templates, new tests, `docs/driving.md` |
| 13 | Set up the browser UI: an empty page in the theme, the run command and the check command | draft | none | `../appspec-wizard`: a new UI folder under `src/`, a new HTML page, new Vite and Playwright config, a new browser-tests folder, the import-check script, `package.json`, `package-lock.json`, `tsconfig.json`, `.gitignore`, `README.md` |
| 14 | The browser session: the UI's wrapper around the engine | draft | 12, 13 | `../appspec-wizard`: new files in the UI's folder and their unit tests |
| 15 | The first path: three questions answered, ending on an answer card | draft | 14 | `../appspec-wizard`: files in the UI's folder, the page's HTML, new browser tests |
| 16 | Remove the unused widgets list from the engine | draft | none | `../appspec-wizard`: `src/types/appspec.ts`, two places in `src/engine/engine.ts`, one line of `src/engine/replay.ts` |

## Preparer notes

- 08: the task told the worker to file every rule of `## Shape` under one of six kinds, but `## Shape` states conditions that fit none of them, and the checklist asked for some of those; a task that sorts existing rules into named kinds should say where a rule that fits no kind goes.
- 08: the Reading estimate said about 280 words; the five flow bullets and the name rule came to 513, because the estimate counted the drafted sentences and not the bullets around them.
