# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-09-05._

**Typed inputs are on engine main and the canonical pair is current.** DQ-69 and DQ-70 (ruled
together 2026-09-04 as *typed inputs*: a read, component, or view declares named, typed inputs, each
with an optional live source and an optional starting source; a gathered read may return several types
as one list, carry a per-row facet, and declare its sort) landed via a worktree and merged to engine
main at `86886dd` (187 tests, 0 skipped). #25 re-drove whole and #24 round 4 re-drove, both to emission
(`notes/trials/typed-inputs/landing.md`). The one propagation pass then brought `schema/v0.md` and
`notes/wizard-flow.md` in line with the reads refactor, DQ-71, and this ruling together, re-copied all
18 fixtures, and renamed coverage axis A7 to the read vocabulary. The landing's readings (the single
`input` slot gone; a starting source from a singleton only; the edge names its input exactly when the
target declares one; the revisit door may set a starting source; a facet's type does not trigger T14)
were accepted 2026-09-05 and recorded under the ruling. One known unforced door: a free-text value
cannot be a typed input, so a server-side search term has no expression (roadmap E). The queue is empty;
no trial worktrees remain.

**Next action: resume the process-efficiency discussion** from `notes/process-efficiency.md`. The user
opened it 2026-09-05: we use far less weekly capacity than we have, usually one background task at a
time, and he is the bottleneck because the DQ agents' reports are long and jargon-thick rather than
summaries. The note holds his brief, the evidence (about 17,000 words handed over to rule on DQ-69;
today's two agents at roughly 390k and 356k tokens), the proposal so far (card plus record; a four-field
unit format for roadmap items; a run ledger and a kill rule), a first roadmap walk, and the two
questions he has not yet answered. The roadmap is the starting point and is **not edited** until that
discussion agrees a shape. Otherwise runnable: #24's session two (the value-list edit, expected wall);
#23 awaits reaction; #26–#27 await the one-guess-at-a-time walkthrough.

**Process (since 2026-08-26): runnable-when-unblocked.** `notes/roadmap.md` items carry
**Blocked on:** lines; a queued Red spawns option trials and ruling preparation instead of only
stopping work. Agents in `.claude/agents/`: `option-trialist`, `run-summarizer`, `red-preparer`.
The efficiency discussion above is a review of exactly this machinery.

- **Examples:** #1–#18, #20–#22, and **#25** `complete`; #19 retired `out-of-scope` (DQ-44). **#23
  `draft proposal`** (C6 Spaces slice, awaiting reaction). **#24 `in-progress`** (round 4 emitted
  2026-09-04, canonical; session two next). **#26–#27 `draft proposal`** (intake 2026-08-29). The
  frozen Slate's history rows live in `archive/slate-history.md`.
- **Coverage:** `notes/coverage-matrix.md` at **zero open debt**; A7 is now *where reads draw from*
  (`reads:self / set / network-declared / network-external`); #25's row entered 2026-09-05.
- **Open questions:** OQ1–OQ8 resolved; **OQ9 open** (parameter-relative following is its own
  slot — DQ-71; remaining widenings wait for forcing examples); **OQ10 open** (procedures, a
  dormant door). Of OQ-flow-4 (evolution): field-addition, component-join, component-merge,
  provenance-attach, method-input-fill ratified, the fill door widened by DQ-71 and again by the
  starting-source arm (DQ-69/70); still stubbed: split/un-join, view revision, field edit/removal
  (the tombstone late door, forced by #24's session two), scope-edit and unbind/retire of a read,
  the wholly-covered answer.
- **Decisions queue:** **empty** (2026-09-04); DQ-1..71 all ruled (`notes/decisions.md`, index at
  top).
- **Canonical pair:** `schema/v0.md` + `notes/wizard-flow.md` (templates T0–T20) are **in sync
  with the decisions as of 2026-09-05, no recorded exception.** The flow doc's dated update log
  lives in `archive/wizard-flow-updates.md`.

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard`. Steps 1–4 **done**; main at `86886dd`, 187 tests, 0 skipped. Known driver
gap: the CLI accepts wrong-shaped payloads. Step 5 (the browser UI) is the remaining step — its
start is the user's call, and is one of the two questions open in the efficiency note.

Optional doors, user-directed and not queued: a second composite (an accordion over the DQ-49
vocabulary), the dormant `widgets[]` question, procedure `output` (now OQ10), the DQ-7
curated-promotion pathway, and the free-text input door. The standing backlog is `notes/roadmap.md` —
**F** done (merged; propagated), **G** (XRPC lexicon queries as the reference form, now unblocked
but needing a forcing app), **C7** (identity annotations on fields), **C8** (capture-time lookup),
**C6** (the Spaces slice; research in `notes/atproto-spaces.md`), **D** (the lexicon-coverage audit,
runnable now).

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

- Design notes / strategy: `~/.claude/plans/wizard-strategy/declarative-framework.md` (canonical)
- Public product repo: `../atproto-app-builder`
- New-wizard product repo (private/local-only, working title): `../appspec-wizard` — the C4 code; this repo stays the design source until parity

## Structure

- `notes/` — design decisions and working docs: `decisions.md` (the ratified log, index at top), `open-questions.md` (unresolved questions + resolved index), `decisions-queue.md` (inbox for decisions a run surfaced, awaiting your ratification, + resolved index), `wizard-flow.md` (the dialog-side flow, the matched counterpart to the schema), `coverage-matrix.md` (the example-driven coverage ledger), `roadmap.md` (backlog of unstarted directions — for this process and the App Wizard product), `atproto-spaces.md` (reference note on atproto Spaces / permissioned data — sources, API shapes, live-verified facts; companion to roadmap C6)
- `schema/` — AppSpec schema drafts, versioned
- `examples/` — worked examples (`apps/` driving the schema) plus `queue.md`, the live run-state for the slate
- `builder/` — the C4 build process: the five-step plan + the findings log (`builder/README.md`); the code itself lives in the sibling `../appspec-wizard` repo
- `archive/` — history, moved verbatim when an item closes: `status-log.md` (session entries), `decisions-queue-resolved.md`, `open-questions-resolved.md`, `queue-history.md` (retired *Next up* progress notes), `wizard-flow-updates.md` (the flow doc's dated update log — new entries append there, not to the flow doc)
- `scripts/check-accretion.sh` — mechanical accretion check on the resume surfaces; run by `/wrap-up`'s final gate
- `scripts/check-queue-status.sh` — every co-spec's status token against its queue row, plus idea files with no co-spec; the coordinator step for parallel sessions (`examples/ideas/README.md`)
- `examples/ideas/` — the app-idea list (roadmap B): one cleaned-up idea per file under `TEMPLATE.md`; `README.md` there holds the idea→co-spec loop and the parallel-session rules
- `.claude/agents/` — the `wizard-interviewer` subagent (runs an example under block-on-Red) and the `replay-author` subagent (authors one replay script in `../appspec-wizard`, stops-and-queues on unreachable fixture states)
- `mockups/` — column-view and dialog mockups

Directories appear as artifacts land; the list above is the plan, not a constraint.
