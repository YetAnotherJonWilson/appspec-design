# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-09-13._

**The browser UI (C4 step 5) is being specified before it is built.** `builder/ui-spec.md` is the
spec, written with the user over several sessions, one topic at a time: (1) what a user sees and
does, (2) what to carry over from the old builder, (3) architecture, (4) design decisions, (5) the
build process, (6) what is left open on purpose, plus an appendix on what exists today. Each
section carries `not started` / `in progress` / `settled`; the task pipeline takes over only
settled sections. Topic 1 is in progress, three rounds ruled. Agreed: two workflows (dialog by
default, manual by choice, switchable at any time on the same AppSpec — **new**, not yet in
`decisions.md` or the flow); no intermediate answer document — answers are nodes in the AppSpec;
five equal columns Answers · Requirements · Data · Components · Views (the Answers column ruled in
2026-09-13, closing the 2026-05-17 deferral, recorded in `decisions.md`); the dialog is style D
from `mockups/ui-01-dialog-columns.html` — a card beside the column it changes, on the right unless
there is no room, holding focus, with pause and exit; paused and manual modes as mocked, the
manual add/edit form inline under the column's items; a Resume button when paused and a
Switch-to-dialog button in manual; lines drawn only for the selected item, in both directions; no
sidebar and no visible worklist; login, project picker, export, and save-to-PDS in the first
version, the menu on the right; Generate as a lower-right corner button, disabled until the
AppSpec is finished, so the UI must show what is incomplete. Requirement noted for the engine
(topic 3, not started): what to ask next must be recomputable from the AppSpec as it stands.

**The process redesign** (`notes/process-efficiency.md`): step 3 — agents `test-writer`, `worker`,
`task-review`; `scripts/task-worktree.sh`; `scripts/pre-merge.sh`; saved workflow `run-task` — is
drafted, smoke-tested, and dry-run, but has not run on a real task; the first UI task will be its
first. Step 4, the run ledger, follows. Engine main is at `86886dd` (187 tests); the canonical pair
reflects the decisions through 2026-09-11 (the 2026-09-13 ruling is rendering-only, nothing to
propagate); the decisions queue is empty; *Needs your eye* is empty; no task is `walled`.
Uncommitted: the spec and the decisions log, the user's to commit.

**Next action: continue `builder/ui-spec.md` with the user** — topic-1 round four, the eight
open questions written into the spec on 2026-09-13.

**Session tooling:** `.claude/settings.json` runs `.claude/hooks/remind-succinct.py` before each
answer, adding a one-line reminder to keep replies succinct. It never blocks.

Otherwise runnable: #24's session two (the value-list edit, expected wall); #23 awaits reaction;
#26–#27 await the one-guess-at-a-time walkthrough.

- **Examples:** #1–#18, #20–#22, and #25 `complete`; #19 retired `out-of-scope` (DQ-44). #23
  `draft proposal`. #24 `in-progress` (round 4 emitted 2026-09-04, canonical; session two next).
  #26–#27 `draft proposal`. Frozen history in `archive/slate-history.md`.
- **Coverage:** `notes/coverage-matrix.md` at zero open debt.
- **Open questions:** OQ9 and OQ10 open; the rest resolved. Evolution (OQ-flow-4) partly ratified,
  the editing doors still stubbed — listed in `notes/big-picture.md` § 4.1.
- **Decisions queue:** empty; DQ-1..71 ruled (`notes/decisions.md`, index at top).
- **Canonical pair:** `schema/v0.md` + `notes/wizard-flow.md` in sync as of 2026-09-11. The flow
  doc's dated update log lives in `archive/wizard-flow-updates.md`.
- **Lexicon audit (roadmap D):** complete; the ledger is standing reference. Tasks 01–07 in
  `archive/tasks/`.

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard`. Steps 1–4 done. Step 5 (the browser UI) is being specified in
`builder/ui-spec.md`; tasks are drafted from settled sections only. Known driver gap: the CLI
accepts wrong-shaped payloads. The engine repo's own README is stale (still says step 4 in
progress).

The standing backlog is `notes/roadmap.md`; `notes/big-picture.md` § 7 places each item.

## To resume

1. Read the Current status above, then `examples/queue.md` *Next up* — together they name
   the next action and whatever blocks it, with no other reading required.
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
artifact type — notes, schema drafts, mockups, example components — in one tree, keeps it
private, and leaves open the option of a private remote (`gh repo create --private`).

## Context

- Design notes / strategy: `~/.claude/plans/wizard-strategy/` (canonical; its README indexes the files) — `declarative-framework.md` for the UI and format direction, `app-wizard-positioning.md` for positioning, free/paid, deploy, identity, and the library
- Public product repo: `../atproto-app-builder`
- New-wizard product repo (private/local-only, working title): `../appspec-wizard` — the C4 code; this repo stays the design source until parity

## Structure

- `notes/` — design decisions and working docs: `decisions.md` (the ratified log, index at top), `open-questions.md` (unresolved questions + resolved index), `decisions-queue.md` (inbox for decisions a run surfaced, awaiting your ratification, + resolved index), `wizard-flow.md` (the dialog-side flow, the matched counterpart to the schema), `coverage-matrix.md` (the example-driven coverage ledger), `roadmap.md` (backlog of unstarted directions — for this process and the App Wizard product), `atproto-spaces.md` (reference note on atproto Spaces / permissioned data — sources, API shapes, live-verified facts; companion to roadmap C6), `big-picture.md` (the map of the whole product: parts, precedent / decided / built / open, failure table, roadmap placement), `process-efficiency.md` (the process redesign in progress: task format, agents, workflow, merge gate)
- `schema/` — AppSpec schema drafts, versioned
- `examples/` — worked examples (`apps/` driving the schema) plus `queue.md`, the live run-state for the slate
- `builder/` — the C4 build process: the five-step plan + the findings log (`builder/README.md`); the code itself lives in the sibling `../appspec-wizard` repo
- `archive/` — history, moved verbatim when an item closes: `status-log.md` (session entries), `decisions-queue-resolved.md`, `open-questions-resolved.md`, `queue-history.md` (retired *Next up* progress notes), `wizard-flow-updates.md` (the flow doc's dated update log — new entries append there, not to the flow doc)
- `scripts/check-accretion.sh` — mechanical accretion check on the resume surfaces; run by `/wrap-up`'s final gate
- `scripts/check-queue-status.sh` — every co-spec's status token against its queue row, plus idea files with no co-spec; the coordinator step for parallel sessions (`examples/ideas/README.md`)
- `examples/ideas/` — the app-idea list (roadmap B): one cleaned-up idea per file under `TEMPLATE.md`; `README.md` there holds the idea→co-spec loop and the parallel-session rules
- `.claude/agents/` — the `wizard-interviewer` subagent (runs an example under block-on-Red) and the `replay-author` subagent (authors one replay script in `../appspec-wizard`, stops-and-queues on unreachable fixture states); the task pipeline: `task-preparer` (drafts tasks from a roadmap item), `test-writer`, `worker`, `task-review`
- `.claude/workflows/run-task.js` — the saved workflow that runs one ready task through test-writer, worker, review (at most three attempts), and the trial merge; launched by name `run-task`
- `scripts/task-worktree.sh` — branch `task/NN` and its worktree; `scripts/pre-merge.sh` — trial merge of a task branch into main, the merge gate, and (`--apply`) the merge itself
- `mockups/` — planned home for the new wizard's UI design; empty so far. The March-2026 column-layout mockups the design starts from are in `../atproto-app-builder/mockups/`

Directories appear as artifacts land; the list above is the plan, not a constraint.
