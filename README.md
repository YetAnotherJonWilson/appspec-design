# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-09-03._

**The reads refactor is a GO, and DQ-71 is ruled and landed on the refactor branch; both wait
for the user's merge into engine main.** The implementation trial (reported 2026-09-02, all green)
was reviewed 2026-09-03: eight riders ruled (`notes/reads-refactor.md` § "Trial review";
`decisions.md` § 2026-09-03) — external contracts exempt from the merge-identity question and the
tombstone gate; a read with no `reads[]` entry means the whole own collection, client-answered;
derived output does not trigger the identity question; optional `servedBy`/`method` on external
contracts; the built slot names; the structural caller-owned scope check; the tombstone late
door and procedures recorded as open (OQ-flow-4; new **OQ10**), not fixed. **DQ-71 ruled the same
day** (promoted; `decisions.md` § 2026-09-03): a forward, chained, handshake-checked,
dedup-at-read `inputFollows` slot beside `scope`; a `list-of-reference` field kind; the revisit
door widened to set the slot and reword a description (the existing query is revised, never
twinned); self-links offered under two role headers. Applied **on the refactor branch**
(`trial/reads-refactor` at `98ed803`, 178/178 tests, no replay changed; report
`notes/trials/reads-refactor/dq71-landing.md`), and #24 re-driven on the new shape to emission
with one supporters read carrying the slot.

**Next action: the user reviews and merges `trial/reads-refactor` into engine main; then
propagate the pair** — `schema/v0.md` and `notes/wizard-flow.md` from the branch's
`docs/proposed-flow-reads-refactor.md`, plus fixtures and the coverage-matrix topology
vocabulary. **Meanwhile rule DQ-70 (small) and DQ-69 (prepared, eight user-only questions).**
After the merge, #24's emission is canonical and its session two (the value-list edit) is
runnable; #25 re-drives from step 46 after DQ-69. Engine main is still at `84ed98a`; worktrees:
reads-refactor (the landing), dq71-forward (evidence; removable), dq69-opt1..3 (until DQ-69).

**Process (since 2026-08-26): runnable-when-unblocked.** `notes/roadmap.md` items carry
**Blocked on:** lines; a queued Red spawns option trials and ruling preparation instead of only
stopping work. Agents in `.claude/agents/`: `option-trialist`, `run-summarizer`, `red-preparer`.

- **Examples:** #1–#18 and #20–#22 `complete`; #19 retired `out-of-scope` (DQ-44). **#23 `draft
  proposal`** (C6 Spaces slice, awaiting reaction). **#24 `in-progress`** (emitted on the refactor
  branch 2026-09-03; canonical after the merge and DQ-70) and **#25 `blocked`** (DQ-69).
  **#26–#27 `draft proposal`** (intake 2026-08-29). The frozen Slate's history rows live in
  `archive/slate-history.md`.
- **Coverage:** `notes/coverage-matrix.md` at **zero open debt**; its topology-axis vocabulary is
  renamed at the pair propagation.
- **Open questions:** OQ1–OQ8 resolved; **OQ9 open** (parameter-relative following is now its own
  slot, not a scope — DQ-71; the remaining widenings wait for forcing examples); **OQ10 open**
  (procedures, a dormant door). Of OQ-flow-4 (evolution): field-addition, component-join,
  component-merge, provenance-attach, method-input-fill ratified, the fill door widened by DQ-71;
  still stubbed: split/un-join, view revision, field edit/removal (the tombstone late door now
  named there, forced by #24's session two), scope-edit and unbind/retire of a read, the
  wholly-covered answer.
- **Decisions queue:** **DQ-69 `under-review`** (prepared) and **DQ-70 `queued`**; DQ-1..68 and
  DQ-71 ruled (`notes/decisions.md`, index at top).
- **Canonical pair:** `schema/v0.md` + `notes/wizard-flow.md` (templates T0–T20) are **in sync
  with the decisions as of 2026-08-30, with one recorded exception, now covering two rulings:**
  the reads refactor (2026-09-01, GO 2026-09-03) and DQ-71 (2026-09-03) deliberately leave the
  pair untouched until the refactor branch lands on engine main; the paste-ready prose is the
  branch's `docs/proposed-flow-reads-refactor.md`. The flow doc's dated update log lives in
  `archive/wizard-flow-updates.md`.

**The build (C4).** `builder/README.md` holds the five-step plan; the code lives in
`../appspec-wizard`. Steps 1–4 **done** (replay suite complete; #22 emitted through the headless
driver 2026-08-28). On the refactor branch: 178 tests, 0 skipped. Known driver gap: the CLI
accepts wrong-shaped payloads. Step 5 (the browser UI) is the remaining step — DQ-71's chains flag
and dedupe rule, and the role headers, are its first concrete controls.

Optional doors, user-directed and not queued: a second composite (an accordion over the DQ-49
vocabulary), the dormant `widgets[]` question, procedure `output` (now OQ10), and the DQ-7
curated-promotion pathway. The standing backlog is `notes/roadmap.md` — **F** (the refactor,
blocked on the merge), **G** (XRPC lexicon queries as the reference form, blocked on F), **C7**
(identity annotations on fields), **C8** (capture-time lookup), **C6** (the Spaces slice;
research in `notes/atproto-spaces.md`).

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
