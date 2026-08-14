# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-08-14 (second session)._

**One example is queued to run — #21, the merge-sliver forcing example; the parallel track
is the new-wizard build (roadmap C4) in the sibling `../appspec-wizard` repo.**

- **Examples:** #1–#18 and #20 `complete`; **#19** retired `out-of-scope` (DQ-44); **#21
  `pre-spec`** (`apps/21-feed-viewer-component-merge.md`, co-spec agreed 2026-08-14) — a
  session-shape forcing example: the #5 feed viewer built as *two* components wired by a
  parameterizes edge, then a late answer asks to unify them, forcing the **merge sliver of
  OQ-flow-4** (no flow construct exists; the expected run outcome is `blocked` with one
  merge DQ). The frozen Slate's history rows live in `archive/slate-history.md`.
- **Coverage:** `notes/coverage-matrix.md` stands at **zero open debt**.
- **Open questions:** OQ1–OQ8 all resolved; of the flow-side questions only OQ-flow-4
  (evolution) retains open ground — field-addition (DQ-52) and component-join (DQ-53) are
  ratified; still stubbed: split/un-join, **merging components (#21's target)**, view
  revision, field edit/removal.
- **Decisions queue:** **empty** — DQ-1..56 all ruled. **DQ-56** (2026-08-14, surfaced by
  replay #5): the DQ-19 field-pick payload rides **any** data-binding realization — T12's
  open arm carries it too; finding 11 caveated (`openDescription` = render content only).
  Also ratified 2026-08-14: templates gain an optional **Guidance** part (structural hints
  only — the no-AI line holds); first occupants T15 (consumer-cardinality one-vs-two hint)
  and T12 (open-realization render-cost note).
- **Canonical pair:** `schema/v0.md` + `notes/wizard-flow.md` (templates T0–T20).
  **Schema ⇄ flow ⇄ decisions are in sync as of 2026-08-14.**

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard`. Steps 1–2 **done**. Step 3 (worklist engine + replay harness):
milestones 1–4 done, **milestone 5 underway — replays #1–#3 and #5 green** (typecheck +
all 105 tests clean). Replay #5 (bluesky feed viewer) was authored by the new
**`replay-author` subagent** (`.claude/agents/replay-author.md` — drafts a replay from
`../appspec-wizard/docs/replay-authoring.md` + the fixture + the co-spec, stops-and-queues
on any unreachable fixture state) on its first outing: it correctly stopped on DQ-56
(fixture unemittable — ruled same-day, option (a)), and the completion followed. First
exercises: T6 already-on-network, the DQ-19 projection riding a re-asked T12 after a DQ-53
join, read-appview topology. **Next replay candidate: #6** (methods/T16, both
parameterizes species). Per-replay recaps: `archive/status-log.md`.

**Immediate next action: run example #21** — delegate to `wizard-interviewer` per the run
protocol in `examples/queue.md`. Nothing blocks it; expected outcome `blocked` with the
merge DQ queued for ruling.

Optional doors, user-directed and not queued: a second composite (an accordion would run
Green over the DQ-49 vocabulary — only worth running if the tick is wanted), the dormant
`widgets[]` question, procedure `output`, and the DQ-7 curated-promotion pathway. The
standing backlog of unstarted directions is `notes/roadmap.md` — newest entry **C5**
(2026-08-14): a uniform component interface description ("component contract") + pluggable
component sources, with live-verified notes on what published Inlay components actually
contain.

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

- `notes/` — design decisions and working docs: `decisions.md` (the ratified log, index at top), `open-questions.md` (unresolved questions + resolved index), `decisions-queue.md` (inbox for decisions a run surfaced, awaiting your ratification, + resolved index), `wizard-flow.md` (the dialog-side flow, the matched counterpart to the schema), `coverage-matrix.md` (the example-driven coverage ledger), `roadmap.md` (backlog of unstarted directions — for this process and the App Wizard product)
- `schema/` — AppSpec schema drafts, versioned
- `examples/` — worked examples (`apps/` driving the schema) plus `queue.md`, the live run-state for the slate
- `builder/` — the C4 build process: the five-step plan + the findings log (`builder/README.md`); the code itself lives in the sibling `../appspec-wizard` repo
- `archive/` — history, moved verbatim when an item closes: `status-log.md` (session entries), `decisions-queue-resolved.md`, `open-questions-resolved.md`, `queue-history.md` (retired *Next up* progress notes)
- `scripts/check-accretion.sh` — mechanical accretion check on the resume surfaces; run by `/wrap-up`'s final gate
- `.claude/agents/` — the `wizard-interviewer` subagent (runs an example under block-on-Red) and the `replay-author` subagent (authors one replay script in `../appspec-wizard`, stops-and-queues on unreachable fixture states)
- `mockups/` — column-view and dialog mockups

Directories appear as artifacts land; the list above is the plan, not a constraint.
