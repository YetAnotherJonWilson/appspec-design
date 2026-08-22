# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-08-21._

**The decisions queue is empty — no Red awaits ruling. Replay #18 (calendar-resync,
refresh/onConflict + T18 conflict review) went green 2026-08-21 — no DQ (suite 143
passed across 21 files, 0 skipped). Every example stays `complete` or retired, zero
coverage debt. Next: author replay #20 — the how-to's last remaining fixture.**

- **Examples:** #1–#18, #20, and #21 `complete`; #19 retired `out-of-scope` (DQ-44).
  The frozen Slate's history rows live in `archive/slate-history.md`.
- **Coverage:** `notes/coverage-matrix.md` at **zero open debt**.
- **Open questions:** OQ1–OQ8 all resolved. Of OQ-flow-4 (evolution): field-addition
  (DQ-52), component-join (DQ-53), component-merge (DQ-57), provenance-attach (DQ-59),
  and method-input-fill (DQ-60) ratified; still stubbed: split/un-join, view revision,
  field edit/removal, the wholly-covered answer.
- **Decisions queue:** **empty** — DQ-1..65 all ruled. Newest, **DQ-64 (2026-08-20)**:
  one requirement may span several data types — T6 gains an **attach loop** ("does this
  involve another thing?", a leading "nothing else" decline ends it; the read-serving
  follow-up fires once, at the loop's end) and a T15 group may **narrow its copied
  types** (subset-only, non-empty). The fan-out is their composition — a requirement may
  appear in several groups whose subsets **partition** its type set; no first-class
  construct. **DQ-65 (the addendum, same day):** a repeat `new` re-runs the modeling
  sub-flow — T6's `new` arm re-opens T7/T8 past their per-requirement ledger keys (the
  DQ-53 reopens mechanism), so one requirement can create several new types.
- **Canonical pair:** `schema/v0.md` + `notes/wizard-flow.md` (templates T0–T20).
  **Schema ⇄ flow ⇄ decisions are in sync as of 2026-08-20** (DQ-64/65 needed no schema
  shape change — the subset-only bound and partition rule are stated in the existing
  agree-clauses). The flow doc's dated update log lives in `archive/wizard-flow-updates.md`
  (new entries append there).

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard`. Steps 1–2 **done**. Step 3 (worklist engine + replay harness):
milestones 1–4 done, **milestone 5 underway — replays #1–#3, #5, #6, #8–#18, and #21
green** (typecheck clean, 143 tests across 21 files, none skipped). Replay #18 (48
steps) landed green with no DQ. It first-exercises the **re-sync declaration and its
conflict review**: the origin question's answer carries `refresh:"recurring"` +
`onConflict:"ask-user"` (auto-adding a reserved `_userEdited` yes-no field the script
never authors), and the ask-user policy triggers **T18**, whose one answer creates the
whole review flow — a proposed-update data type (with a `reference` field and the new
`record-snapshot` field), two derived, already-data-bound requirements (inbox read +
resolver action) that therefore skip data-attach and grouping, and two pre-bound
components; the resolver realizes as a reconcile form
(`componentConfig:{mode:"reconcile", snapshotField:"incoming"}`). Both ordering
surprises reduced to the documented first-queued-first-asked rule (the field loop
re-queues itself at the back of the queue). One judgment call, no DQ: the fixture's
"T17 not fired" annotation for the proposed-update type was read as describing the
outcome — the scripted `{kind:"manual"}` answer writes no origin, so the emission
matches exactly. The how-to (`../appspec-wizard/docs/replay-authoring.md`) gained the
T18 answer shape (+ its aftershocks), the T17 refresh/onConflict facets with the
`_userEdited` auto-add, and the generalized back-of-queue seating in dispatch rule 4.
The **`replay-author` subagent** (`.claude/agents/replay-author.md`) authors one replay
per run, stopping-and-queuing on any unreachable fixture state.

**Immediate next action — author replay #20**
(`fixtures/20-tabbed-home-hub.appspec.json`; first-exercises per the how-to:
**composite slots** — the DQ-49 slot-contract vocabulary) via the `replay-author`
subagent. It is the how-to's last remaining fixture; milestone 5 closes when it lands.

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
