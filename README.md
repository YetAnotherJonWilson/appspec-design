# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-08-17._

**Two Reds await ruling: DQ-60 (the methods layer — the only one blocking work) and
DQ-63 (a replay-authoring convention; blocks nothing). DQ-61 (wizard-led intake) and
DQ-62 (the late-arrival wire arm) were both ratified and implemented 2026-08-17; every
example stays `complete` or retired, zero coverage debt.**

- **Examples:** #1–#18, #20, and **#21** `complete`; #19 retired `out-of-scope` (DQ-44).
  #21's emitted AppSpec is a **second legitimate realization** of the #5 app (a `group`
  over two preserved children); its committed fixture is proven re-enactable by the
  green replay. The frozen Slate's history rows live in `archive/slate-history.md`.
- **Coverage:** `notes/coverage-matrix.md` at **zero open debt**; newest axis
  **`evolution:combine-group`** opened + ticked by #21 (parameterizes-species ownership
  stays with #6).
- **Open questions:** OQ1–OQ8 all resolved. Of OQ-flow-4 (evolution): field-addition
  (DQ-52), component-join (DQ-53), component-merge (DQ-57), and provenance-attach
  (DQ-59) ratified; still stubbed: split/un-join, view revision, field edit/removal,
  the wholly-covered answer.
- **Decisions queue:** **two open Reds** (DQ-1..59, DQ-61, and DQ-62 ruled): **DQ-60** —
  T16 can't author #6's methods layer (no bind-existing arm for method reuse;
  T15-before-T16 dispatch leaves the component-side `methodIds` edge unwritable; no
  `description` slot); **DQ-63** — should replays declare their out-of-loop event
  dependencies and timing sensitivity. **DQ-62 ratified 2026-08-17** (option b): T15's
  late-arrival question gains a **wire arm** — "keep it separate, and wire it" forms the
  late half of an input/read pair as its own component and queues T11 species B at the
  input (the DQ-58(b) route reused; the answer pins the input end, T11's answer picks
  the read; no realization churn on the counterpart), with fork guidance stating the
  join's open-placeholder cost against the wire's ready-made-primitives payoff; declined
  wires stay an OQ-flow-4 repair.
- **Canonical pair:** `schema/v0.md` + `notes/wizard-flow.md` (templates T0–T20).
  **Schema ⇄ flow ⇄ decisions are in sync as of 2026-08-17.** The flow doc's dated
  update log lives in `archive/wizard-flow-updates.md` (new entries append there).

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard`. Steps 1–2 **done**. Step 3 (worklist engine + replay harness):
milestones 1–4 done, **milestone 5 underway — replays #1–#3, #5, and #21 green; #6
parked `it.skip` on DQ-60 alone** (typecheck + 122 tests green, 1 skipped). The DQ-62
wire arm is in (`src/templates/t15-group.ts` `wire` answer field + choice + guidance;
`src/engine/engine.ts` `T15→T11` route prefers the pinned input; unit tests cover both
arrival orders), alongside the DQ-61 intake mechanics (T2 answer union + self-queue,
chain-transparent dispatch), the DQ-58 route/invariant, the DQ-59 attach arm, and the
DQ-57 combine constructs; replays #1/#2/#3/#5 carry per-round exit steps and #21's
event is replaced by the re-offer. #6's parked draft predates DQ-61 — its re-script
folds the exits in. The **`replay-author` subagent**
(`.claude/agents/replay-author.md`) authors one replay per run, stopping-and-queuing on
any unreachable fixture state; its how-to (`../appspec-wizard/docs/replay-authoring.md`)
carries the DQ-61 re-offer/exit idiom and the DQ-62 wire-arm answer shape.

**Immediate next action — user rules on DQ-60** (`notes/decisions-queue.md`; options
laid out per gap, none recommended). Then: promote + propagate, implement the ruling in
the engine, re-script #6's T16 steps and un-skip it. DQ-63 can be ruled any time; it
blocks nothing.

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
- `archive/` — history, moved verbatim when an item closes: `status-log.md` (session entries), `decisions-queue-resolved.md`, `open-questions-resolved.md`, `queue-history.md` (retired *Next up* progress notes), `wizard-flow-updates.md` (the flow doc's dated update log — new entries append there, not to the flow doc)
- `scripts/check-accretion.sh` — mechanical accretion check on the resume surfaces; run by `/wrap-up`'s final gate
- `.claude/agents/` — the `wizard-interviewer` subagent (runs an example under block-on-Red) and the `replay-author` subagent (authors one replay script in `../appspec-wizard`, stops-and-queues on unreachable fixture states)
- `mockups/` — column-view and dialog mockups

Directories appear as artifacts land; the list above is the plan, not a constraint.
