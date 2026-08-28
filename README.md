# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-08-27._

**DQ-66 — the one open Red — is now `under-review` with evidence attached; the next action
is still the user's ruling, but it no longer waits on nothing.** App #22 ("If you like…",
`examples/apps/22-if-you-like.md`) walled 2026-08-24 at the navigation question (T10):
drill-down answers mint detail views immediately, tripping T10's two-or-more-views trigger
before the placement pass (T20) mints the catalog views a menu needs, and T10 is asked
once, ever. On 2026-08-26/27 the four candidate mechanisms in DQ-66 were each **tried in a
throwaway worktree** of the engine (`../appspec-wizard-trials/dq66-opt1..4`, branches
`trial/dq66-optN`, each with a propagation draft `docs/proposed-flow-DQ-66-option-N.md`):
all four carry #22 past the wall with no replay disturbed; the trials also corrected the
entry's cause (the DQ-50 chain preference, not trigger order) and every one reached the
same **next** wall at the round-4 method question (T16, "recommendations from people I
follow" — the co-spec's pressure point 1, independent of DQ-66, not yet queued). Evidence:
`notes/trials/dq-66/` (four reports + `comparison.md`); the DQ-66 entry now ends with a
*Prepared for ruling* block (story, 11 precedents, per-option costs, six user-only
questions, propagation map). **Next action: the user rules on DQ-66** from that block,
then propagate (decisions → flow → engine, lifting the chosen trial branch), re-drive #22,
and queue the T16 wall.

**Process change (2026-08-26): runnable-when-unblocked.** One open Red no longer stalls
everything. `notes/roadmap.md` items carry **Blocked on:** lines (none = runnable now), and
a pending Red creates work: option trials and ruling preparation. Three new agents in
`.claude/agents/`: `option-trialist`, `run-summarizer`, `red-preparer` (roadmap A is now
`active`). Also runnable now and awaiting the user's reaction: the **C6 Spaces co-spec
draft**, `examples/apps/23-private-theme-preference.md` (draft proposal, nine numbered
decisions each with its alternative; not yet queued).

- **Examples:** #1–#18, #20, and #21 `complete`; #19 retired `out-of-scope` (DQ-44);
  **#22 `blocked`** (the first driven app — walled at T10, DQ-66; four option trials done). **#23 `draft proposal`** (C6 Spaces slice, awaiting reaction; not queued). The frozen
  Slate's history rows live in `archive/slate-history.md`.
- **Coverage:** `notes/coverage-matrix.md` at **zero open debt**.
- **Open questions:** OQ1–OQ8 all resolved. Of OQ-flow-4 (evolution): field-addition
  (DQ-52), component-join (DQ-53), component-merge (DQ-57), provenance-attach (DQ-59),
  and method-input-fill (DQ-60) ratified; still stubbed: split/un-join, view revision,
  field edit/removal, the wholly-covered answer.
- **Decisions queue:** **one open — DQ-66** (T10's worklist-ordering wall, `under-review`,
  evidence in `notes/trials/dq-66/`); DQ-1..65 ruled (`notes/decisions.md`, index at top).
- **Canonical pair:** `schema/v0.md` + `notes/wizard-flow.md` (templates T0–T20),
  **in sync with the decisions as of 2026-08-20**; DQ-66's ruling will touch T10's
  trigger/ledger prose and the engine. The flow doc's dated update log lives in
  `archive/wizard-flow-updates.md` (new entries append there).

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard`. Steps 1–3 **done**: the replay suite is complete — replays #1–#3,
#5, #6, #8–#18, #20, and #21 all green (there is no #4, #7, or #19 fixture). Step 4's
machinery landed 2026-08-22: the headless driver with structured outcomes (emitted /
wall / abandoned), the `npm run wizard` CLI, `../appspec-wizard/docs/driving.md` —
which now carries the **allowed-but-logged** consultation rule (2026-08-24); 156
tests across 24 files, 0 skipped. Known driver gap: the CLI accepts wrong-shaped
payloads (robustness note in #22's run record). The **`replay-author` subagent**
(`.claude/agents/replay-author.md`) stays available for any future fixture.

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
