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
