# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-09-08._

**The process is being redesigned; the task format and the task-preparer agent exist, four draft
tasks await the user's review, and nothing is delegated to an agent until a task is marked ready.**
Engine main is at `86886dd` (187 tests, 0 skipped); the canonical pair is in sync with the decisions
as of 2026-09-05; the decisions queue is empty; no trial worktrees remain.

**What was agreed 2026-09-06** (`notes/process-efficiency.md` § "Agreed 2026-09-06"): the unit of
background work is a *task* with seven fields (who it needs, what it comes after, words the user
must read, expected cost, done check, scope, must-not); a task is ready only when the user says so,
and nothing unready is delegated. Tasks with overlapping scope never run together. Every agent stops at a wall and reports
it. Five agents are to be built: task-preparer, test-writer, worker, task-review, and a pre-merge
*script*; a saved workflow script chains them per task, since agents cannot call each other. The
merge gate moves to the front: the user's ready mark is the intent check, and a task that passes
review and a clean trial merge merges automatically, except changes to standing rules
(`decisions.md`, `wizard-flow.md`), to the process itself, or passed with reservations. Playwright is
the browser-UI test tool once the UI exists.

**Next action: the user reviews the first drafted tasks.** Step (2) ran 2026-09-08: the
`task-preparer` agent (`.claude/agents/task-preparer.md`, a process change the user merges) broke
roadmap D, the lexicon-coverage audit, into four draft tasks under `tasks/` (index `tasks/README.md`;
one Tasks pointer line under D in the roadmap): the construct ledger; AppSpec-to-lexicon soundness
checks; Bluesky's record lexicons measured against the ledger; and the user's ruling on out-of-scope
candidates. No walls; product judgment is fenced into each task's Must-not. The user edits, marks
`ready`, or sends back. Step (1), **`notes/task-format.md`**, was accepted 2026-09-07 (one file per
task, seven fields, a one-screen reading cap, the ready rule, and the ordering rule: a ready task
starts on its own once its `After` tasks are `done` and no running task shares its files). Then (3)
the four pipeline agents and the workflow script; (4) the run ledger.
Step (0), **`notes/big-picture.md`**, is done (twelve parts, each with precedent / decided / built /
open; a failure table; every roadmap item placed under a part). Its open items: how a hand-made
change feeds back into the dialog flow; lexicons at the person's own domain; whether a private app
can avoid publishing lexicons; private app hosting.

**Session tooling:** `.claude/settings.json` runs `.claude/hooks/remind-succinct.py` before each
answer, adding a one-line reminder to keep replies succinct. It never blocks. The earlier blocking
Stop hook was removed 2026-09-07 at the user's request (rewrites cost time, tokens, and context).

Otherwise runnable, once tasks exist: #24's session two (the value-list edit, expected wall);
#23 awaits reaction; #26–#27 await the one-guess-at-a-time walkthrough.

- **Examples:** #1–#18, #20–#22, and #25 `complete`; #19 retired `out-of-scope` (DQ-44). #23
  `draft proposal`. #24 `in-progress` (round 4 emitted 2026-09-04, canonical; session two next).
  #26–#27 `draft proposal`. Frozen history in `archive/slate-history.md`.
- **Coverage:** `notes/coverage-matrix.md` at zero open debt.
- **Open questions:** OQ9 and OQ10 open; the rest resolved. Evolution (OQ-flow-4) partly ratified,
  the editing doors still stubbed — listed in `notes/big-picture.md` § 4.1.
- **Decisions queue:** empty; DQ-1..71 ruled (`notes/decisions.md`, index at top).
- **Canonical pair:** `schema/v0.md` + `notes/wizard-flow.md` in sync as of 2026-09-05. The flow
  doc's dated update log lives in `archive/wizard-flow-updates.md`.

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard`. Steps 1–4 done. Step 5 (the browser UI) is next but is too big to delegate as
it stands; it will be broken into tasks by the task-preparer. Known driver gap: the CLI accepts
wrong-shaped payloads. The engine repo's own README is stale (still says step 4 in progress).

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
- `.claude/agents/` — the `wizard-interviewer` subagent (runs an example under block-on-Red) and the `replay-author` subagent (authors one replay script in `../appspec-wizard`, stops-and-queues on unreachable fixture states)
- `mockups/` — planned home for the new wizard's UI design; empty so far. The March-2026 column-layout mockups the design starts from are in `../atproto-app-builder/mockups/`

Directories appear as artifacts land; the list above is the plan, not a constraint.
