# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-08-02._

**The design phase is closed; the active work is building the new wizard (roadmap C4) in
the sibling `../appspec-wizard` repo.**

- **Examples:** every example is `complete` — the nine-app slate plus the post-slate
  forcing examples #10–#18 and #20 — except **#19**, retired `out-of-scope` (the DQ-44
  boundary ruling: a standing background watch fails the client-realizable-floor test).
- **Coverage:** `notes/coverage-matrix.md` stands at **zero open debt** — every axis value,
  committed combo, and chrome nav sub-axis has a `complete` example behind it.
- **Open questions:** none — OQ1–OQ8 all resolved (index in `notes/open-questions.md`);
  of the flow-side questions only OQ-flow-4 (evolution) retains open ground — its
  field-addition sliver was ratified 2026-08-02 (DQ-52).
- **Decisions queue:** **empty** — DQ-1..52 all ruled (index in `notes/decisions-queue.md`;
  full resolved entries in `archive/`).
- **Canonical pair:** `schema/v0.md` (what a document *can be*) + `notes/wizard-flow.md`
  (the dialog flow that *produces* one — templates T0–T20 incl. T3.5 and the four T9
  sub-templates). **Schema ⇄ flow ⇄ decisions are in sync as of 2026-08-02.**

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard` (private/local-only, working title). Step 1 (schema → types) and step 2
(the template catalog) are **done**, with all 20 transcription findings resolved
(`builder/transcription-notes.md`). Step 3 (the worklist engine + replay harness) has
**milestones 1–4 built and green** — the worklist + dispatcher, the engine shell, the
replay-harness scaffolding, and **replay #1 (2026-08-02): the grocery-list session
reconstructed as a 63-step answer script replays through the real engine to a full
structural match** against its committed fixture. Getting there ratified **DQ-51**
(top-level node-array order is non-normative; comparison pairs nodes by id — schema
conventions + the harness's `sortNodeArrays`) and **DQ-52** (a third user event, *revisit a
type's fields*, re-enters the T9 loop — the field-addition sliver of OQ-flow-4), and fixed
finding 20 (per-draft ledger identity for T7/T8). Typecheck + all 100 tests clean.

**Immediate next action: step-3 milestone 5 — grow the replay suite toward all 17
fixtures**, starting with #2 (shared grocery list — #1's shape plus the
multi-writer/merge-identity branch). Nothing blocks it.

Optional doors, user-directed and not queued: a second composite (an accordion would run
Green over the DQ-49 vocabulary — only worth running if the tick is wanted), the dormant
`widgets[]` question, procedure `output`, and the DQ-7 curated-promotion pathway. The
standing backlog of unstarted directions is `notes/roadmap.md`.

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
- `.claude/agents/` — the `wizard-interviewer` subagent that runs an example under block-on-Red
- `mockups/` — column-view and dialog mockups

Directories appear as artifacts land; the list above is the plan, not a constraint.
