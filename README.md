# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-08-20._

**The decisions queue is empty — no Red awaits ruling. DQ-60 (the methods layer) was
ratified 2026-08-19 and applied end-to-end the same session: engine, docs, and replay #6,
now green and un-skipped (suite 125 passed, 0 skipped). Every example stays `complete` or
retired, zero coverage debt. Next: author replay #8.**

- **Examples:** #1–#18, #20, and **#21** `complete`; #19 retired `out-of-scope` (DQ-44).
  The frozen Slate's history rows live in `archive/slate-history.md`.
- **Coverage:** `notes/coverage-matrix.md` at **zero open debt**; the
  `topology:appview` axis's owning nodes (#6's methods layer) are now proven
  re-enactable by the green replay.
- **Open questions:** OQ1–OQ8 all resolved. Of OQ-flow-4 (evolution): field-addition
  (DQ-52), component-join (DQ-53), component-merge (DQ-57), provenance-attach (DQ-59),
  and **method-input-fill (DQ-60)** ratified; still stubbed: split/un-join, view
  revision, field edit/removal, the wholly-covered answer.
- **Decisions queue:** **empty** — DQ-1..63 all ruled. Newest, **DQ-60 (2026-08-19)**,
  made the methods layer forward-authorable: T16 gains a **bind-existing arm** (method
  reuse — the T6 mirror) and a **`description?` slot**, and writes **both** method
  edges itself (the requirement's `methodIds` always, the formed component's
  `bindings.methodIds` when present — order-independent, chosen over a dispatch
  reorder); a method's `input` may **not** forward-reference an unmodeled type — the
  **fifth user event ("revisit a method")** fills the empty slot once the type exists
  (the DQ-52 mirror, fill-empty-only).
- **Canonical pair:** `schema/v0.md` + `notes/wizard-flow.md` (templates T0–T20).
  **Schema ⇄ flow ⇄ decisions are in sync as of 2026-08-19** (DQ-60 needed no schema
  change — `methods[].description?` and the dual edge were already its documented
  shape). The flow doc's dated update log lives in `archive/wizard-flow-updates.md`
  (new entries append there).

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard`. Steps 1–2 **done**. Step 3 (worklist engine + replay harness):
milestones 1–4 done, **milestone 5 underway — replays #1–#3, #5, #6, and #21 green**
(typecheck clean, 125 tests, none skipped). The DQ-60 mechanics are in:
`src/templates/t16-method.ts` is a three-arm answer union (`new`/`existing`/`fill`)
with the dual-edge write (`readComponentId` retired); `src/engine/engine.ts` gains
`revisitMethod` and `src/engine/replay.ts` the `revisit-method` step; unit tests cover
all three arms. Replay #6 (76 steps) exercises the methods layer end-to-end — both
`parameterizes` species, the DQ-59 attach arm, the DQ-61 exits — and confirmed the 2b
ruling's order-independence in practice: under DQ-61's pending re-offer, T16 now
dispatches *before* T15 (rule-consistent), and the pre-formation copy path lands the
component-side edge. The **`replay-author` subagent**
(`.claude/agents/replay-author.md`) authors one replay per run, stopping-and-queuing on
any unreachable fixture state; its how-to (`../appspec-wizard/docs/replay-authoring.md`)
carries the DQ-60 arms and the revisit-method late-input idiom.

**Immediate next action — author replay #8** (`fixtures/08-interests-calendar.appspec.json`;
first-exercises per the how-to: union render, seeded origin, singleton) via the
`replay-author` subagent. Then #9 (computed/`servedBy` + external-id — unparked by
DQ-60), and onward down the how-to's remaining-fixtures list (#10–#18, #20).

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
