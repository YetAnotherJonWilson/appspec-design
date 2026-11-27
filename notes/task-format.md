# The task format and the ready rule

_Drafted 2026-09-07 (process redesign step 1, `notes/process-efficiency.md` § "Agreed
2026-09-06"); accepted by the user 2026-09-07; reservation tags added 2026-09-11 from the 2026-09-10 process finding; the _visible choice_ tag added 2026-11-10 from `builder/ui-spec.md` § 4 item 6; UI work added 2026-11-11 from `builder/ui-spec.md` § 5 item 12; existing tests follow the code added 2026-11-27 from task 20's two lists of choices. Changing this file is a change to the process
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
  output. For UI work in `../appspec-wizard`: browser tests, passed by the one check command
  (§ "UI work" below). The test-writer agent turns this field into the actual tests before the
  worker starts.
- **Scope.** What the task may touch. The reviewer fails the task if anything outside it changed.
  Two tasks whose scopes overlap never run at the same time.
- **Must not.** The directions to refuse. This is where product judgment is fenced off: a task
  that would need a ruling on one of these stops and reports a wall instead of guessing.

## Existing tests follow the code

A task gives the code the right shape and names the existing tests that change with it. It
never keeps an old form beside a new one, a second field, an alias, an optional part or a
fallback, so that a test or a caller is left unchanged. Task 20 did: its Work said "`choices`
keeps holding the values, so no existing test, replay or driver call changes", and the
engine got a second list repeating every value of the first (`notes/decisions.md`,
2026-11-27).

- **In the draft.** Where the work changes a form that existing tests or callers read, Work
  says so, and the Done check and Must not name which existing tests may be edited and
  how far: to read the new form, never to assert less. A sentence of the kind "X stays as
  it is so no test changes" is a defect in the draft.
- **The worker's rule is a different one and stands.** A worker does not edit an existing
  test to make the suite pass, beyond the edits its task names. That guards against a test
  being weakened to hide a failure; it is not a reason to shape the code around the tests.
  A worker who finds that the task's shape exists only to spare a test reports a wall.
- **Replay scripts and fixtures are not tests in this sense.** Each records a session the
  user ruled on. A task changes one only where a ruling changed what that session does, and
  names the line.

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
One more wait applies to UI work: no task of a build step starts while the build step before
it, if a path step, has an entry standing under _To look at_ (§ "UI work" below).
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
- **Reservations.** A worker or reviewer that finishes with something the user should see does
  two things: sets the status to `review (with reservations)` instead of `review`, and adds one
  line per item to the _Needs your eye_ section at the top of `tasks/README.md`: task number, a
  tag, the question in plain words, and the file and line it concerns. Nothing else records
  these; a report in chat does not count, and neither does a note left in an output file (task
  02's decimal and date-only findings sat in the ledger's Finding column and surfaced only when
  the user read the ledger; this rule exists to close that gap). Every line carries one of three
  tags, and the reviewer treats them differently:
  - _task defect_ — the task's own wording was wrong or short (a step that could not be done as
    written, an estimate that missed, a sentence outside scope that the work left stale) and the
    worker resolved it inside scope: did what the task allowed and flagged what it could not.
    Scope is never widened by the worker — the no-overlap rule depends on that — so a task that
    cannot be finished without an edit outside its Scope is a wall, not a reservation. The
    reviewer clears task-defect lines itself: checks the resolution stayed inside scope, deletes
    the line, and hands the defect to the task-preparer so the next task of that kind does not
    repeat it. A task-defect reservation never blocks `done`.
  - _needs a ruling_ — a design question the task cannot answer: a classification the worker was
    unsure of, a choice the task left open, a finding that changes what a later task should do.
    Before the task can be `done`, the reviewer queues it as a decision in
    `notes/decisions-queue.md` (a DQ entry with the context, options, and no lean, per that
    file's rules) and the _Needs your eye_ line points at the DQ. The user rules there, and the
    ruling is promoted as any decision is. A downstream task whose Scope or Work names anything
    the decision touches waits until the ruling is promoted, even if its `After` line is
    satisfied.
  - _visible choice_ — UI work only (`builder/ui-spec.md` § 4 item 6 point 3). A small thing a
    person using the wizard will see that neither the spec nor a mockup settles: a hover note's
    wording nobody wrote, spacing no mockup shows, a minor empty or loading state never drawn.
    The worker fills it from the nearest ruled example, wording in the style of the spec's
    text, spacing from the theme's tokens and the closest mockup, and carries on. The line says
    what was chosen and which example it followed. The test-writer writes one too, for a
    control's label that neither the spec nor a mockup gives (§ "UI work" below). The reviewer checks one thing: that the
    choice is small and not one of the cases § 4 item 6 point 2 says to stop on (a control,
    screen, step or behavior the spec does not have; the spec and a mockup disagreeing; a new
    dependency; anything touching the engine, the AppSpec or saved data; a ruled bar missed).
    If it is one of those, the reviewer retags the line _needs a ruling_ and treats it so.
    Otherwise the line stays for the user, who reads it when merging and changes the choice or
    lets it stand. A visible-choice line never blocks `done`.

  The user clears a line by deleting it, after ruling, deciding it needs no ruling, or looking
  at a visible choice. `/wrap-up`
  quotes any open line and puts the section first in the next-action text, so the lines are seen
  before anything is committed; a session may still end with lines open. Walled tasks are
  surfaced the same way, by their `walled` row in the index. A task that passed with any kind
  of reservation is still one the user merges (`notes/process-efficiency.md` § "Merge gate").

## UI work

A UI task builds part of the wizard's browser UI, in the UI's folder of `../appspec-wizard`.
The rules are `builder/ui-spec.md` § 5's; this section says where they land in a task and in
the pipeline. No field is added to the file.

- **Serves** also names the build step (§ 5 item 3), says whether it is a path step, and says
  whether this task is the step's last: `Serves: roadmap C4, big-picture part 4.4 "The wizard's user
  interface"; build step "the first path" (a path step), last task`.
- **Work** names the mockup the screen is drawn in, the one Appendix B of the spec names as
  current, and the place on it. Unless the task is a path step, whose tests answer the
  questions from the opening sentence, Work also names the saved state the tests start from
  (§ 5 item 8), in plain words: "grocery list with one data type".
- **Done check** names the conditions the browser tests must check and the one check command
  (§ 5 item 4 point 1). That command runs the task's browser tests in Chromium, Firefox and
  WebKit, every earlier UI test, the type check, the engine's tests, the replay suite, and the
  check that engine code never imports from the UI's folder.
- **The test-writer** writes the browser tests before the worker starts (§ 5 item 2). It also
  makes the tests' inputs: the saved states, by running a list of answers through the real
  engine, and the stored responses that answer the tests' network calls, each recorded once
  from the real service (§ 5 items 8 and 9). Recording is the one time an agent calls the
  real lexicon and Inlay services. Where neither the spec nor a mockup gives a control's
  label, the test-writer picks one from the nearest ruled example and records it as a
  _visible choice_ line; the worker uses the label the test names.
- **The worker** runs the tests in Chromium while it works. It writes the markup fresh and
  takes sizes, spacing and layout from the mockup's CSS, each raw value replaced by a theme
  token; it never copies the mockup's script or its knobs bar (§ 5 item 7).
- **The reviewer** runs the check command, which must pass in all three browsers. When the
  task that Serves marks as the step's last is `done`, the reviewer adds an entry under
  _To look at_ in `tasks/README.md`: the build step, whether it is a path step, what is new,
  how to reach it, what to try, and the mockup and place on it to compare against.
- **The user's look.** A build step is done when all its tasks are `done` and the user has
  looked at the running result (§ 5 item 4 point 2). The user deletes the _To look at_ entry
  after looking. While a path step's entry stands, no task of the next build step starts;
  an entry for any other step holds nothing back. What the user finds wrong becomes a new
  task or a question to rule on, never a reopening of a `done` task.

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
