# The task format and the ready rule

_Drafted 2026-09-07 (process redesign step 1, `notes/process-efficiency.md` § "Agreed
2026-09-06"); accepted by the user 2026-09-07. Changing this file is a change to the process
itself, so the user merges it._

## What a task is

A task is the unit of background work: one agent run, or one conversation with the user, with a
clear finish. Roadmap items are too big to run as they stand; they get broken into tasks, and
only tasks run. A task is written so that an agent who has read nothing else this month can do
it, and so a reviewer can tell mechanically whether it is finished.

## Where tasks live

One file per task under `tasks/`, named `NN-short-name.md` (numbers never reused). The roadmap
item it serves gets a one-line pointer to the task file; the roadmap keeps its prose. Finished
and dropped tasks move to `archive/tasks/` at `/wrap-up`. `tasks/README.md` holds the index:
one line per task, its status, its scope, and what it comes after, so overlap and ordering can
be checked at a glance.

## The file

```
# Task NN — <title>

Status: draft | ready <date, by the user> | running | review | review (with reservations) | walled | done | dropped
Serves: roadmap <letter or letter.number>, big-picture part <name>

## Work
<What to do, in plain words. Concrete: the files, the objects, the expected result.>

## Needs
nobody | the user alone | the user with the session

## After
none | task NN, task MM

## Reading
<What the user must read to unblock or accept it, and about how many words.>

## Cost
Estimated: <minutes>, <tokens>.   Actual: <filled in after the run>.

## Done check
<The mechanical test. A command to run, a test file to pass, or a checklist file to tick.>

## Scope
<The files or areas the task may touch. Nothing else.>

## Must not
<Directions the task is not allowed to take, and questions it must stop on instead of answering.>
```

The seven fields, and what each is for:

- **Needs.** Who has to be present. Only a task that needs _nobody_ is given to an agent. A task
  that needs the user is still a task; it is scheduled around a session, not a background run.
- **After.** The tasks that must be `done` before this one starts, or `none`. An independent
  task says `none` and waits only until no running task is working in the same files. A task in a
  chain names the one before it.
- **Reading.** The words the user must read, counted. This is the number the whole redesign
  exists to drive down. A task whose acceptance needs more than one screen (about 300 words)
  is not ready; break it down or narrow it.
- **Cost.** Agent minutes and tokens, guessed before and recorded after. The gap between the
  two, kept in the ledger (step 4), is how the process is audited.
- **Done check.** A test that a reviewer applies without judgment. "Looks right" is not a done
  check. For engine work in `../appspec-wizard`: named tests pass, typecheck passes, the replay
  suite passes. For prose work here: a checklist file, each line a yes-or-no question about the
  output. The test-writer agent turns this field into the actual tests before the worker starts.
- **Scope.** What the task may touch. The reviewer fails the task if anything outside it changed.
  Two tasks whose scopes overlap never run at the same time.
- **Must not.** The directions to refuse. This is where product judgment is fenced off: a task
  that would need a ruling on one of these stops and reports a wall instead of guessing.

## The ready rule

A task is ready when all seven fields are filled and the user has written `ready` with the date on
its Status line. Nobody else marks ready. Claude, or the task-preparer agent, drafts; the user
edits, marks ready, or sends the draft back with a note. **No task is delegated to an agent
unless it is marked ready.** A task that is edited after being marked ready goes back to `draft`.

### Ordering

`ready` means the user approved the task; whether it may start now is a separate check. A ready
task starts when every task in its `After` line is `done` and no running task's scope overlaps.
So a chain of five can be marked ready in one sitting: task 2 waits until the reviewer sets
task 1 to `done`, then starts on its own, with no Status line edited by anyone but the user.
Two guards keep a chain honest. A task's Work refers to the done-check outputs of the tasks it
comes after, not to how they get done. And when the reviewer marks a task `done`, they look at
every task that names it in `After` and send back to `draft` any whose Work no longer holds.

## Running and finishing

- Before a ready task starts, check `tasks/README.md`: if a task in its `After` line is not
  `done`, or a running task's scope overlaps, wait.
- The worker that hits a wall (cannot finish inside scope and must-not) stops, writes what the
  wall is, and sets the status to `walled`. It does not push through.
- The reviewer checks the done check, the scope, and the must-nots, and hands back at most
  twice. The third failure is a wall.
- `done` is set only by the reviewer, after the trial merge passes. The actual cost is filled in
  at the same time.
- **Reservations.** A worker or reviewer that finishes with a judgment call the user should see
  (a classification it was unsure of, a choice the task left open, a finding that touches a later
  task) does two things: sets the status to `review (with reservations)` instead of `review`, and
  adds one line per item to the *Needs your eye* section at the top of `tasks/README.md`: task
  number, the question in plain words, and the file and line it concerns. Nothing else records
  these; a report in chat does not count. The user clears a line by deleting it, after ruling or
  deciding it needs no ruling. `/wrap-up` refuses to call the session closed while the section is
  non-empty, and names it in the resume text, so the lines are seen before anything is committed.

## Illustration (not a real task file)

```
# Task 01 — Lexicon record-schema ledger, first pass

Status: draft
Serves: roadmap D, big-picture part "schema and AppSpecs"

## Work
Read the atproto Lexicon specification's record-schema constructs (field types, constraints,
unions, refs, arrays, blobs). For each, add one row to notes/lexicon-ledger.md:
construct, AppSpec's equivalent if any, and a class: covered / not yet forced / candidate for
out of scope. Cite the schema section for every "covered".

## Needs
nobody

## After
none

## Reading
The rows classed "candidate for out of scope", about 150 words. The user rules on those; the
rest is reference.

## Cost
Estimated: 15 minutes, 150k tokens.   Actual: —

## Done check
scripts/check-lexicon-ledger.sh passes: every construct in the spec's list has one row;
every "covered" row cites a schema/v0.md heading that exists; no row is unclassified.

## Scope
notes/lexicon-ledger.md (new), scripts/check-lexicon-ledger.sh (new).

## Must not
Do not decide what is out of scope; class it "candidate" and leave the ruling to the user.
Do not edit schema/v0.md, notes/wizard-flow.md, or notes/roadmap.md.
```
