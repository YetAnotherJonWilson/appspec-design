# Tasks — index

One line per task file in this directory: number, title, status, what it comes after, and the
files it may touch. Check here before starting a ready task: wait if anything in its After line is
not `done`, or if a running task's scope shares a file. Format and rules: `notes/task-format.md`.
Finished and dropped tasks move to `archive/tasks/` at wrap-up.

## Needs your eye

Judgment calls a worker or reviewer flagged (rule: `notes/task-format.md` § "Running and
finishing", Reservations). Read these before committing anything. Delete a line once you have
ruled on it or decided it needs no ruling. `/wrap-up` will not call the session closed while this
list is non-empty.


| # | Title | Status | After | Scope |
|---|---|---|---|---|
| 01 | Lexicon construct ledger, first pass | done | none | `notes/lexicon-ledger.md` (new), `scripts/check-lexicon-ledger.sh` (new) |
| 02 | Every AppSpec field kind compiles to a valid lexicon | draft | 01 | `notes/lexicon-samples/` (new), `scripts/check-lexicon-samples.sh` (new), ledger § "AppSpec to lexicon" |
| 03 | Bluesky's record lexicons, measured against the ledger | draft | 01 | `notes/lexicon-published-fields.md` (new), `scripts/check-lexicon-published.sh` (new), ledger § "Published lexicons sampled" |
| 04 | The user rules on the out-of-scope candidates | draft | 01, 02, 03 | ledger § "Lexicon to AppSpec" class cells, one entry in `notes/decisions.md` |
