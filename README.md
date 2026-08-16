# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-08-16._

**Two Reds await ruling (DQ-58 / DQ-60), surfaced by the replay track — the interviews
replay cleanly but the #21 and #6 fixtures hold states no forward engine session can
produce. DQ-59 (the third of that batch) was ratified and implemented 2026-08-16. Every
example stays `complete` or retired, zero coverage debt.**

- **Examples:** #1–#18, #20, and **#21** `complete`; #19 retired `out-of-scope` (DQ-44).
  **#21 completed 2026-08-15 in one day** — phase 1 (the #5 feed viewer as two components
  + parameterizes edge) Green, the merge wall queued **DQ-57**, ratified same day, and the
  completion run emitted `apps/21-feed-viewer-component-merge.appspec.json`: a **second
  legitimate realization** of the #5 app (a `group` over the two preserved children, where
  #5's compound is one open prose description). The frozen Slate's history rows live in
  `archive/slate-history.md`.
- **Coverage:** `notes/coverage-matrix.md` at **zero open debt**; new axis
  **`evolution:combine-group`** opened + ticked by #21 (parameterizes-species ownership
  stays with #6).
- **Open questions:** OQ1–OQ8 all resolved. Of OQ-flow-4 (evolution): field-addition
  (DQ-52), component-join (DQ-53), component-merge (DQ-57), and now **provenance-attach
  (DQ-59)** ratified; still stubbed: split/un-join, view revision, field edit/removal,
  the wholly-covered answer.
- **Decisions queue:** **two open Reds** (DQ-1..57 + 59 ruled; queued 2026-08-15 by the
  two replay authorings): **DQ-58** — fixture #21 unreachable: (a) a second intent can't
  be captured before the first intent's T15 fires, (b) the species-B parameterizes edge
  can never be written on the input component (T11 only ever targets lists; #6 confirms);
  **DQ-60** — T16 can't author #6's methods layer (no bind-existing arm for method reuse;
  T15-before-T16 dispatch leaves the component-side `methodIds` edge unwritable; no
  `description` slot). **DQ-59 ratified 2026-08-16**: a later answer attaches to an
  existing requirement via **T3.5's attach arm** — a break-down piece names the
  requirement, whose `answerIds` gains the answer; no node created, no chain queued.
- **Canonical pair:** `schema/v0.md` + `notes/wizard-flow.md` (templates T0–T20).
  **Schema ⇄ flow ⇄ decisions are in sync as of 2026-08-16.** The flow doc's dated
  update log now lives in `archive/wizard-flow-updates.md` (moved 2026-08-16; new
  entries append there).

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard`. Steps 1–2 **done**. Step 3 (worklist engine + replay harness):
milestones 1–4 done, **milestone 5 underway — replays #1–#3 and #5 green; #21 and #6
authored 2026-08-15 and parked `it.skip`, #21 on DQ-58 and #6 on DQ-58(b) + DQ-60**
(steps marked in `src/engine/replay-21.test.ts` / `replay-06.test.ts`; typecheck + 114
tests green, 2 skipped). The **DQ-59 attach arm is implemented**
(`src/templates/t3-5-granularity.ts` `attachRequirementIds` + three engine tests). The DQ-57 constructs are in (the `combineComponents` user event, the `group`
componentType, a `combine-components` script event, fixture #21 frozen — 18 fixtures); the
combine event itself works (an engine test reconstructs committed #21 from its phase-1
state) — it is the interview road *to* that state that DQ-58 blocks. The
**`replay-author` subagent** (`.claude/agents/replay-author.md`) authors one replay per
run, stopping-and-queuing on any unreachable fixture state — which is exactly what both
runs did.

**Immediate next action — user rules on DQ-58 / DQ-60** (`notes/decisions-queue.md`;
options laid out, none recommended). Then: promote + propagate, implement the rulings in
the engine, un-skip replays #21 and #6 (#9's future replay reuses DQ-59's attach arm).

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
