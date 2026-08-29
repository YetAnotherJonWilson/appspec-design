# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-08-28._

**DQ-67 ruled; #22 emitted and `complete`; C4 step 4's done-gate is closed.** The ruling
(`decisions.md` 2026-08-28, option 1 of five trialed): a follows-filtered feed is an
**aggregation with a declared scope**, not a derivation and not prose — `methods[]` gains an
optional caller-relative **`scope`** slot (`{by: "author" | {field}, in: {dataTypeId,
field}}`), legal only with `served:"appview"`, edge-less and static like `derivesFrom`,
minimal grammar grown per forcing example under the DQ-44 client-floor test. **OQ9 opened**
(scope-grammar stopping point; the caller-kept-vs-communal collection distinction the trial's
choice-list wart exposed). Propagated into `schema/v0.md`, `notes/wizard-flow.md` § T16, and
the engine (`../appspec-wizard`, **uncommitted on `main`**: 169 tests, replays green — the
option-1 trial's four files lifted).

**#22 re-driven to emission 2026-08-28** by replaying the option-1 trial's 317-step
transcript with the floor asserted at every step — zero mismatches, zero rejections, the
document byte-identical to the trial's. Session + document:
`../appspec-wizard/sessions/22-if-you-like.json` / `.appspec.json` (4 answers, 28
requirements, 13 data types, 12 methods — six carrying the scope — 28 components, 13 views);
run record in `apps/22-if-you-like.md`; coverage entered (first `scope` exercise; A7 NB).
All nine trial worktrees/branches (DQ-66's and DQ-67's) are retired; trial evidence stays in
`notes/trials/`. **Next action: the user picks the next direction** — bring a first tranche
of the app-idea list (roadmap **B**, now ungated on the engine side), react to the C6 Spaces
co-spec draft (`examples/apps/23-private-theme-preference.md`), or open a roadmap item with
an empty *Blocked on:* line (D, the lexicon audit, is the ready one).

**Process (since 2026-08-26): runnable-when-unblocked.** `notes/roadmap.md` items carry
**Blocked on:** lines (none = runnable now); a queued Red spawns option trials and ruling
preparation instead of only stopping work. Agents in `.claude/agents/`: `option-trialist`,
`run-summarizer`, `red-preparer` (roadmap A `active`).

- **Examples:** #1–#18 and #20–#22 `complete` (#22 — the first driven app — emitted
  2026-08-28); #19 retired `out-of-scope` (DQ-44). **#23 `draft proposal`** (C6 Spaces
  slice, awaiting reaction; not queued). The frozen Slate's history rows live in
  `archive/slate-history.md`.
- **Coverage:** `notes/coverage-matrix.md` at **zero open debt** (#22 entered as a
  no-target-coverage row; first `methods[].scope` exercise noted).
- **Open questions:** OQ1–OQ8 resolved; **OQ9 open** (scope grammar / caller-kept
  collections — waits for a forcing example). Of OQ-flow-4 (evolution): field-addition
  (DQ-52), component-join (DQ-53), component-merge (DQ-57), provenance-attach (DQ-59),
  and method-input-fill (DQ-60) ratified; still stubbed: split/un-join, view revision,
  field edit/removal, the wholly-covered answer.
- **Decisions queue:** **empty** — DQ-1..67 ruled (`notes/decisions.md`, index at top).
- **Canonical pair:** `schema/v0.md` + `notes/wizard-flow.md` (templates T0–T20),
  **in sync with the decisions as of 2026-08-28** (DQ-67 propagated). The flow doc's dated
  update log lives in `archive/wizard-flow-updates.md` (new entries append there).

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard`. Steps 1–4 **done**: the replay suite is complete (replays #1–#3,
#5, #6, #8–#18, #20, #21 green; no #4, #7, or #19 fixture), and step 4's done-gate closed
2026-08-28 — #22, the first never-before-run app, went intent → emitted AppSpec entirely
through the headless driver (`docs/driving.md`; the allowed-but-logged consultation rule),
across two cleanly reported walls (DQ-66, DQ-67), each queued, trialed, ruled, and
propagated. 169 tests across 24 files, 0 skipped. Known driver gap: the CLI accepts
wrong-shaped payloads (robustness note in #22's run record). Step 5 (the browser UI) is
the remaining step; the **`replay-author` subagent** stays available for any future fixture.

Optional doors, user-directed and not queued: a second composite (an accordion would run
Green over the DQ-49 vocabulary — only worth running if the tick is wanted), the dormant
`widgets[]` question, procedure `output`, and the DQ-7 curated-promotion pathway. The
standing backlog of unstarted directions is `notes/roadmap.md` — newest entries **C7**
(identity annotations on fields — agreed direction, awaiting a future session) and
**C8** (capture-time lookup as a flow concept, low priority); **C6** remains the Spaces
private-data slice, with protocol research in `notes/atproto-spaces.md`.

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
Since 2026-08-26 the work is also **runnable-when-unblocked**: every `notes/roadmap.md` item
names what blocks it, and a queued Red spawns work instead of only stopping it — each option
is tried in a throwaway worktree of `../appspec-wizard` (`option-trialist`), the trials are
digested into one comparison (`run-summarizer`), and the ruling is prepared with precedents
and the user-only questions (`red-preparer`). Trials are evidence; the user still rules.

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
