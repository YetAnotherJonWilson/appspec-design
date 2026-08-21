# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-08-20._

**The decisions queue is empty — no Red awaits ruling. DQ-64 (one requirement, several
data types) and its addendum DQ-65 were ratified 2026-08-20 and applied end-to-end the
same session: engine, docs, and replay #8, now green and un-skipped (suite 133 passed,
0 skipped). Every example stays `complete` or retired, zero coverage debt. Next: author
replay #9.**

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
milestones 1–4 done, **milestone 5 underway — replays #1–#3, #5, #6, #8, and #21 green**
(typecheck clean, 133 tests, none skipped). The DQ-64/65 mechanics are in:
`src/templates/t6-attach-data.ts` has the `nothing-else` arm, the T6→T6 self-route
re-offer (the T9-loop pattern), and the repeat-`new` reopens of T7/T8;
`src/templates/t15-group.ts` validates per-group `dataTypeIds` narrowing (subset-only,
non-empty) and the fan-out partition BEFORE any node lands; replays #1–#3, #5, #6, #21
carry the new decline beat (the accepted extra beat per data-bound requirement). Replay
#8 (124 steps) exercises all four of its firsts — the union render, the seeded origin,
the first singleton, and the req-fanout (five per-kind forms over one five-type
requirement). Two dispatch findings are folded into the how-to
(`../appspec-wizard/docs/replay-authoring.md`): the fold-group T15 targets the *latest*
unbound requirement, and rule 5's "template-grouped" claim is corrected to
requirement-order-with-pull-forward. The **`replay-author` subagent**
(`.claude/agents/replay-author.md`) authors one replay per run, stopping-and-queuing on
any unreachable fixture state — this session it did exactly that, twice (DQ-64, DQ-65).

**Immediate next action — author replay #9** (`fixtures/09-media-ratings.appspec.json`,
the capstone; first-exercises per the how-to: computed/`servedBy` + external-id) via the
`replay-author` subagent. Then onward down the how-to's remaining-fixtures list
(#10–#18, #20).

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
