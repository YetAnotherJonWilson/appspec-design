# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-09-02._

**The reads-refactor implementation trial reported — green across the board; go/no-go held
until DQ-71 wraps.** The 2026-09-01 ruling (`decisions.md` § 2026-09-01; target shape in
`notes/reads-refactor.md`) was built in a worktree of `../appspec-wizard` (branch
`trial/reads-refactor`, off engine main `84ed98a`): all 18 fixtures mechanically
re-expressed and re-emitting identically, 171/171 tests green, and the
Bluesky-composer probe — the one shape v0 provably cannot express — driven to emission with
one Post type both written by the app and read from the network via an external contract.
Report: **`notes/trials/reads-refactor/report.md`** (§5 and §8 are the go/no-go reading);
three flagged wrinkles await the user: the merge-identity question firing on externally
answered reads, a tombstone late-door gap, procedures losing their authoring arm. **Review
held until DQ-71 wraps; nothing lands on main until the go/no-go.**

**DQ-71's counting rule is settled (2026-09-02) and the slot direction ratified.** Co-spec
decision 6 now says: the count follows `mergedFrom` **through chains**; a link counts only
when **both sides recorded it** (each link a mutual, signed, record-verifiable attestation);
supporters **dedupe by identity**; computed **at read time**. The user also ratified that the
rule gets a **machine-readable slot** (generic construct in the schema, the app's nouns in
its AppSpec) — the slot lets a generator build the working count unaided, and the follow
shape recurs across atproto reads; prose-behind-a-reference stays right for externally
answered reads (new roadmap **G**: XRPC lexicon queries as the eventual method reference
form). The queue entry's 2026-09-02 note has the full record; questions 4 and 5 are ruled on
the re-trial's evidence. DQ-69 stays prepared (eight user-only questions, three
trials compared; its options grow T16, which the refactor re-homes — the ruling transfers,
but it is made in v0 terms); DQ-70 stays small, no trials.

**Next action: launch DQ-71's forward-form re-trial (runnable now, in the background), and go
over the reads-refactor report with the user for the go/no-go; then rule DQ-69 and DQ-70.**
Then #25 re-drives from step 46 and #24 from step 130. Also runnable: intake walkthroughs for
#26 and #27 (and reacting to #23). Engine main at `84ed98a`; worktrees: dq69-opt1..3 (stay
until DQ-69's ruling) and reads-refactor. Roadmap D stays on the table.

**Process (since 2026-08-26): runnable-when-unblocked.** `notes/roadmap.md` items carry
**Blocked on:** lines (none = runnable now); a queued Red spawns option trials and ruling
preparation instead of only stopping work. Agents in `.claude/agents/`: `option-trialist`,
`run-summarizer`, `red-preparer` (roadmap A `active`).

- **Examples:** #1–#18 and #20–#22 `complete` (#22 — the first driven app — emitted
  2026-08-28); #19 retired `out-of-scope` (DQ-44). **#23 `draft proposal`** (C6 Spaces
  slice, awaiting reaction; not queued). **#24 `blocked`** (DQ-71, after the DQ-68 ruling cleared step 129) and **#25 `blocked`** (DQ-69) — the first two idea-list apps.
  **#26–#27 `draft proposal`** (intake 2026-08-29; not queued). The frozen Slate's history rows live in `archive/slate-history.md`.
- **Coverage:** `notes/coverage-matrix.md` at **zero open debt** (#22 entered as a
  no-target-coverage row; first `methods[].scope` exercise noted).
- **Open questions:** OQ1–OQ8 resolved; **OQ9 open** — (a)'s first widening ratified
  2026-08-30 (DQ-68: the records-themselves form; the rest still wait for forcing examples,
  and parameter-relative reads are not scopes at all — DQ-71); (b)'s over-inclusive sort lean
  confirmed by #24. Of
  OQ-flow-4 (evolution): field-addition (DQ-52), component-join (DQ-53), component-merge
  (DQ-57), provenance-attach (DQ-59), and method-input-fill (DQ-60) ratified; still stubbed:
  split/un-join, view revision, field edit/removal, the wholly-covered answer.
- **Decisions queue:** **DQ-69 and DQ-71 `under-review`** (both prepared; DQ-71's counting
  rule and slot direction ratified 2026-09-02, forward-form re-trial next), **DQ-70 queued**
  (wire-input discrepancy); DQ-1..68 ruled (`notes/decisions.md`, index at top).
- **Canonical pair:** `schema/v0.md` + `notes/wizard-flow.md` (templates T0–T20),
  **in sync with the decisions as of 2026-08-30, with one recorded exception:** the
  2026-09-01 reads-refactor ruling deliberately leaves the pair untouched until its
  implementation trial lands (its own To-apply clause; `notes/reads-refactor.md`). The flow
  doc's dated update log lives in `archive/wizard-flow-updates.md` (new entries append there).

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard`. Steps 1–4 **done**: the replay suite is complete (replays #1–#3,
#5, #6, #8–#18, #20, #21 green; no #4, #7, or #19 fixture), and step 4's done-gate closed
2026-08-28 — #22, the first never-before-run app, went intent → emitted AppSpec entirely
through the headless driver (`docs/driving.md`; the allowed-but-logged consultation rule),
across two cleanly reported walls (DQ-66, DQ-67), each queued, trialed, ruled, and
propagated. 171 tests across 24 files, 0 skipped. Known driver gap: the CLI accepts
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
- `scripts/check-queue-status.sh` — every co-spec's status token against its queue row, plus idea files with no co-spec; the coordinator step for parallel sessions (`examples/ideas/README.md`)
- `examples/ideas/` — the app-idea list (roadmap B): one cleaned-up idea per file under `TEMPLATE.md`; `README.md` there holds the idea→co-spec loop and the parallel-session rules
- `.claude/agents/` — the `wizard-interviewer` subagent (runs an example under block-on-Red) and the `replay-author` subagent (authors one replay script in `../appspec-wizard`, stops-and-queues on unreachable fixture states)
- `mockups/` — column-view and dialog mockups

Directories appear as artifacts land; the list above is the plan, not a constraint.
