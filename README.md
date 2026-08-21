# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-08-20._

**The decisions queue is empty — no Red awaits ruling. Replay #17 (recipe-fork-attribution,
per-record provenance) went green on its first run 2026-08-20 — no DQ, no dispatch
surprises (suite 142 passed, 0 skipped). Every example stays `complete` or retired,
zero coverage debt. Next: author replay #18.**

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
milestones 1–4 done, **milestone 5 underway — replays #1–#3, #5, #6, #8–#17, and #21
green** (typecheck clean, 142 tests, none skipped). Replay #17 (33 steps, no user
events) landed green on its first run — no harness mismatch, no DQ. It first-exercises
**per-record provenance** (DQ-41): the origin question's answer carries
`provenance:"per-record"` alongside the community-origin declaration, and that answer
auto-adds a reserved optional `{name:"_source", type:"provenance"}` field to the type —
the AT-URI + author DID of the upstream record a fork was copied from, snapshotted at
fork time. The script never authors `_source` through the field-modeling question; the
fixture's fifth field appears in the emission purely from that one T17 answer (the
system-id auto-add pattern). Everything else was settled machinery (T6 attach-loop
declines, an open-realization fork-picker terminal, defer-placement, one view). The
how-to (`../appspec-wizard/docs/replay-authoring.md`) T17 answer-shape entry gained the
per-record auto-add note. The **`replay-author` subagent** (`.claude/agents/replay-author.md`)
authors one replay per run, stopping-and-queuing on any unreachable fixture state.

**Immediate next action — author replay #18**
(`fixtures/18-calendar-resync.appspec.json`; first-exercises per the how-to:
**refresh/onConflict + T18** — the re-sync declaration for seeded data and the conflict
review it triggers) via the `replay-author` subagent. Then #20 (composite slots), the
how-to's last remaining fixture.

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
