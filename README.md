# appspec-design

Working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Public since 2026-12-03** at https://github.com/YetAnotherJonWilson/appspec-design. The
website code it designs is https://github.com/YetAnotherJonWilson/starting-place.

## Current status

_Updated 2026-12-17._

**Next action:** F20, finding, building and combining components
(`notes/component-builder.md`), priority 1: D1 to D7 ruled 2026-12-17 (Basecoat and tokens,
components as data, the builder in the wizard, the library on HappyView, no Inlay, a design-token
file as the master copy of an app's look); theming folded in, with an optional theme field in
the AppSpec and trials for where a theme comes from. Building order ruled: Basecoat and tokens (B12 first), the
record type, a starter set of our own components, then the swap that replaces Inlay in the
wizard, then themes, the builder and the library. Next: piece 1, Basecoat and tokens. Staging runs the
trial until the next push to its branch. After that, next proposed from `notes/triage.md`: B8, F17, F3.
Proposed priorities awaiting the user: B8, B9, F16, F17, F19.
F6 (records from anyone on the network): we host HappyView ourselves (`notes/happyview.md`).
Status and paths: `notes/build-plan.md`, *In flight*. Wrangler needs Node 22.12 or later.
The website (starting.place): stages 1 to 4 live, code public; design calls in
`notes/build-log.md`.
Paused until version 1, then archived: the older design threads
(`mockups/ui-09-question-cards.html`, roadmap C4, C9, C10, C12, the generator spec);
`notes/build-log.md` decided much of what they left open.

*Needs your eye* and *To look at* are empty; nothing is `walled` or queued. The user approves each commit
message, then commits. Uncommitted: the trial's staging deploy and
sign-in result (the note, triage, build plan), this wrap-up.
Example-run state: `examples/queue.md` *Next up*.

## To resume

1. Read the Current status above — it names the next action and whatever blocks it, with no
   other reading required. Read `examples/queue.md` *Next up* only when the action is an
   example run; it holds the run state.
2. For history, look things up rather than reading through: `archive/status-log.md`
   (session-by-session log, newest first), `notes/decisions.md` (the ratified rulings —
   jump by the index at its top), and `archive/` (resolved queue entries and closed open
   questions, verbatim).
3. Before delegating any example run, confirm the flow reflects the latest ratified
   decisions — it lags them until propagated.

## How the work runs

The work runs **semi-autonomously** through a harness: each app is co-specified first, then
the `wizard-interviewer` subagent runs the wizard flow over it under a **block-on-Red** rule —
making only local, reversible calls and stopping at any decision that resolves or creates an
open question, queuing it to `notes/decisions-queue.md` for the user rather than guessing.
`examples/queue.md` holds the live run-state; `notes/decisions.md` stays the ratified log the
user promotes surfaced decisions into.
Since 2026-08-26 the work is also **runnable-when-unblocked**: every `notes/roadmap.md` item
names what blocks it, and a queued Red spawns work instead of only stopping it — each option
is tried in a throwaway worktree of `../appspec-wizard` (`option-trialist`), the trials are
digested into one comparison (`run-summarizer`), and the ruling is prepared with precedents
and the user-only questions (`red-preparer`). Trials are evidence; the user still rules.

## Why a separate repo

An in-repo branch would drift against `main`, split artifacts between the repo and the
strategy docs, and risk leaking into the public repo. A standalone repo keeps every
artifact type — notes, schema drafts, mockups, example components — in one tree.

## Context

- Design notes / strategy: `~/.claude/plans/wizard-strategy/` (canonical; its README indexes the files) — `declarative-framework.md` for the UI and format direction, `app-wizard-positioning.md` for positioning, free/paid, deploy, identity, and the library
- Public product repo: `../atproto-app-builder`
- Website code: `../appspec-wizard-deploy`, public as `starting-place`; the earlier `../appspec-wizard` (private) is kept for rollback

## Structure

- `notes/` — design decisions and working docs: `decisions.md` (the ratified log, index at top), `open-questions.md` (unresolved questions + resolved index), `decisions-queue.md` (inbox for decisions a run surfaced, awaiting your ratification, + resolved index), `wizard-flow.md` (the dialog-side flow, the matched counterpart to the schema), `coverage-matrix.md` (the example-driven coverage ledger), `roadmap.md` (backlog of unstarted directions — for this process and the App Wizard product), `atproto-spaces.md` (reference note on atproto Spaces / permissioned data — sources, API shapes, live-verified facts; companion to roadmap C6), `big-picture.md` (the map of the whole product: parts, precedent / decided / built / open, failure table, roadmap placement), `process-efficiency.md` (the process redesign in progress: task format, agents, workflow, merge gate)
- `schema/` — AppSpec schema drafts, versioned
- `examples/` — worked examples (`apps/` driving the schema) plus `queue.md`, the live run-state for the slate
- `builder/` — the C4 build process: the five-step plan + the findings log (`builder/README.md`); the code itself lives in the sibling `../appspec-wizard` repo
- `archive/` — history, moved verbatim when an item closes: `status-log.md` (session entries), `decisions-queue-resolved.md`, `open-questions-resolved.md`, `queue-history.md` (retired *Next up* progress notes), `wizard-flow-updates.md` (the flow doc's dated update log — new entries append there, not to the flow doc)
- `scripts/check-accretion.sh` — mechanical accretion and size check on the resume surfaces; run by `/wrap-up`'s final gate
- `scripts/check-mockup-ledger.sh` — holds Appendix B's third table (`builder/ui-spec.md`) to the files in `mockups/`; run from the accretion check, silent unless a mockup or a row changed
- `.claude/hooks/remind-succinct.py` — run by `.claude/settings.json` before each answer; adds a one-line reminder to keep replies succinct, never blocks
- `scripts/check-queue-status.sh` — every co-spec's status token against its queue row, plus idea files with no co-spec; the coordinator step for parallel sessions (`examples/ideas/README.md`)
- `examples/ideas/` — the app-idea list (roadmap B): one cleaned-up idea per file under `TEMPLATE.md`; `README.md` there holds the idea→co-spec loop and the parallel-session rules
- `.claude/agents/` — the `wizard-interviewer` subagent (runs an example under block-on-Red) and the `replay-author` subagent (authors one replay script in `../appspec-wizard`, stops-and-queues on unreachable fixture states); the task pipeline: `task-preparer` (drafts tasks from a roadmap item), `test-writer`, `worker`, `task-review`
- `.claude/workflows/run-task.js` — the saved workflow that runs one ready task through test-writer, worker, review (at most three attempts), and the trial merge; launched by name `run-task`
- `scripts/task-worktree.sh` — branch `task/NN` and its worktree; `scripts/pre-merge.sh` — trial merge of a task branch into main, the merge gate, and (`--apply`) the merge itself
- `mockups/` — the new wizard's UI design as working HTML pages: `ui-01` the five columns and the dialog card, `ui-02` the incomplete marks and the Generate modal, `ui-03` the four wireframe layouts, `ui-04` the detailed layout D, `ui-05` four landing and sign-in wireframes. The March-2026 column-layout mockups the design starts from are in `../atproto-app-builder/mockups/`

Directories appear as artifacts land; the list above is the plan, not a constraint.
