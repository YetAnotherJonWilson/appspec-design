# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-08-14._

**The design phase is closed; the active work is building the new wizard (roadmap C4) in
the sibling `../appspec-wizard` repo.**

- **Examples:** every example is `complete` — the nine-app slate plus the post-slate
  forcing examples #10–#18 and #20 — except **#19**, retired `out-of-scope` (the DQ-44
  boundary ruling: a standing background watch fails the client-realizable-floor test).
  The frozen Slate's per-example history rows live in `archive/slate-history.md`;
  `examples/queue.md` keeps a one-line index.
- **Coverage:** `notes/coverage-matrix.md` stands at **zero open debt** — every axis value,
  committed combo, and chrome nav sub-axis has a `complete` example behind it.
- **Open questions:** none — OQ1–OQ8 all resolved (index in `notes/open-questions.md`);
  of the flow-side questions only OQ-flow-4 (evolution) retains open ground — its
  field-addition (DQ-52) and component-join (DQ-53) slivers are ratified; the rest
  (split/un-join, merging components, view revision, field edit/removal) is explicitly
  stubbed, each awaiting a forcing example.
- **Decisions queue:** **empty** — DQ-1..55 all ruled (index in `notes/decisions-queue.md`;
  full resolved entries in `archive/`).
- **Canonical pair:** `schema/v0.md` (what a document *can be*) + `notes/wizard-flow.md`
  (the dialog flow that *produces* one — templates T0–T20 incl. T3.5 and the four T9
  sub-templates). **Schema ⇄ flow ⇄ decisions are in sync as of 2026-08-05.**

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard` (private/local-only, working title). Steps 1 (types) and 2 (template
catalog) are **done**, all transcription findings resolved. Step 3 (the worklist engine +
replay harness) has milestones 1–4 done and **milestone 5 underway — replays #1–#3 green**
against their committed fixtures. Replay #3 (2026-08-05, a 106-step script — meditation
timer) forced one same-day ruling: **DQ-55** — id-reference-array order is non-normative
(a component's `bindings` arrays and a requirement's edge arrays are **sets**; comparison
pairs members by id — amends DQ-51's boundary clause again; harness extended, no fixture
edited). First exercises: T9-object (the `intervals` object-list), T9-media on both
storage arms (blob upload + external link), the open realization accepted as terminal ×2,
answer-zero + fan-out escapes, T11's drill-down creating the detail view. Per-replay
recaps: `archive/status-log.md`. Script authoring how-to:
`../appspec-wizard/docs/replay-authoring.md` (write the next replay from it + the fixture
+ the co-spec, without re-reading the engine). Typecheck + all 104 tests clean.

**Immediate next action: build a `replay-author` subagent, then use it to author and run
replay #5** (bluesky feed viewer — the first existing-lexicon type: T6's already-on-network
arm, the DQ-19 projection at T12, read-appview topology; there is no #4 or #7 fixture). The
agent (agreed 2026-08-14, `.claude/agents/`) drafts a replay script from
`../appspec-wizard/docs/replay-authoring.md` + the fixture + the co-spec, which that how-to
already makes possible without re-reading the engine. Nothing blocks it.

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
- `.claude/agents/` — the `wizard-interviewer` subagent that runs an example under block-on-Red
- `mockups/` — column-view and dialog mockups

Directories appear as artifacts land; the list above is the plan, not a constraint.
