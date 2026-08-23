# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-08-22._

**C4 step 4 (the headless driver for new apps) is in progress: the machinery landed
2026-08-22 — the driver with structured outcomes (emitted / wall / abandoned; wall
kinds `no-legal-answer` · `no-question-applies` · `incomplete-document`), the
file-backed session CLI (`npm run wizard`), and the driving how-to
(`../appspec-wizard/docs/driving.md`). Typecheck clean, 156 tests across 24 files,
0 skipped. The decisions queue is empty, every example `complete` or retired, zero
coverage debt. Next: co-spec the first never-before-run app and drive it — the step's
done-gate and the door into roadmap B.**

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
`../appspec-wizard`. Steps 1–3 **done** — step 3's replay suite is complete: replays
#1–#3, #5, #6, #8–#18, #20, and #21 all green (there is no #4, #7, or #19 fixture).
Replay #20 (50 steps: 49 answers + one user event) landed green with no DQ. It
first-exercises **composite slots** (DQ-49): the realization answer's `slots` map fills
the community tabs definition's slot contract — two component-shaped fills (each an
ordered checklist-above-add-form pair) and two value fills (the tab labels) — and
slotted components count as *placed*, leaving the page's top level `[c-heading,
c-tabs]`. Also first-fired: the **T6 skip arm** (a requirement that is a property of
the data model as a whole, attachable to no single type) and the **T19 generation
gate** with the `request-generation` event — the gate surfaces the one unbound
requirement and "already covered" writes `realization:"implicit"`, the mark's first
honest use. Two judgment calls, no DQ: the component-formation step split into two
answers under the ratified no-overlap partition bound (one requirement's two components
over one type per answer), and a T11 species-B wire offer at the composite was declined
ledger-only per the documented T15-queues rule. The how-to
(`../appspec-wizard/docs/replay-authoring.md`) gained the new shapes and its
remaining-fixtures list is now **empty**. The **`replay-author` subagent**
(`.claude/agents/replay-author.md`) stays available for any future fixture.

**Immediate next action — C4 step 4's done-gate: the first driven app**
(`builder/README.md` step 4). The driver machinery exists (`../appspec-wizard/src/driver/`
+ the `npm run wizard` CLI + `docs/driving.md`); what remains is one never-before-run
app taken intent → emitted AppSpec entirely through the engine, wall hits reported as
structured outcomes. It needs a co-specified app first (product intent is the user's),
then a driven session under block-on-Red. That run opens roadmap B (the app-list
field-testing phase, whose input — the user's app-idea list — is still to be brought
into the repo).

Optional doors, user-directed and not queued: a second composite (an accordion would run
Green over the DQ-49 vocabulary — only worth running if the tick is wanted), the dormant
`widgets[]` question, procedure `output`, and the DQ-7 curated-promotion pathway. The
standing backlog of unstarted directions is `notes/roadmap.md` — newest entry **C6**
(2026-08-23): private per-user data via atproto Spaces (first slice: a secret light/dark
preference), the mechanism for the private-read construct DQ-36 left unforced; protocol
research in `notes/atproto-spaces.md`.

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

- `notes/` — design decisions and working docs: `decisions.md` (the ratified log, index at top), `open-questions.md` (unresolved questions + resolved index), `decisions-queue.md` (inbox for decisions a run surfaced, awaiting your ratification, + resolved index), `wizard-flow.md` (the dialog-side flow, the matched counterpart to the schema), `coverage-matrix.md` (the example-driven coverage ledger), `roadmap.md` (backlog of unstarted directions — for this process and the App Wizard product), `atproto-spaces.md` (reference note on atproto Spaces / permissioned data — sources, API shapes, live-verified facts; companion to roadmap C6)
- `schema/` — AppSpec schema drafts, versioned
- `examples/` — worked examples (`apps/` driving the schema) plus `queue.md`, the live run-state for the slate
- `builder/` — the C4 build process: the five-step plan + the findings log (`builder/README.md`); the code itself lives in the sibling `../appspec-wizard` repo
- `archive/` — history, moved verbatim when an item closes: `status-log.md` (session entries), `decisions-queue-resolved.md`, `open-questions-resolved.md`, `queue-history.md` (retired *Next up* progress notes), `wizard-flow-updates.md` (the flow doc's dated update log — new entries append there, not to the flow doc)
- `scripts/check-accretion.sh` — mechanical accretion check on the resume surfaces; run by `/wrap-up`'s final gate
- `.claude/agents/` — the `wizard-interviewer` subagent (runs an example under block-on-Red) and the `replay-author` subagent (authors one replay script in `../appspec-wizard`, stops-and-queues on unreachable fixture states)
- `mockups/` — column-view and dialog mockups

Directories appear as artifacts land; the list above is the plan, not a constraint.
