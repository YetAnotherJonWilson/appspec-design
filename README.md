# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-05-31._

Designing the AppSpec schema by the **example-driven method** (`notes/coverage-matrix.md`):
hand-authored worked apps pressure-test the model, and the schema + wizard flow accrete from
them. A first schema cut exists at **`schema/v0.md`** — grounded in the canonical doc and the
existing wizard's types, with OQ-governed slots left as explicit holes.

The example slate is **finalized at nine apps**, sequenced by an isolation ladder
(`notes/decisions.md`, 2026-05-24). **#4** (static info page), **#1** (single-user grocery),
and **#2** (shared grocery) are `complete`. **#3** (meditation timer) is `blocked` on three
Reds (DQ-15 intervals shape, DQ-16 file/blob field, DQ-17 video-binding shape) after its
first-pass run (2026-05-30) and a 2026-05-31 partial reclassification. **#5–#9** have pre-specs
in `examples/apps/`.

**2026-05-31 — Four-category requirement-type refactor** (`decisions.md` 2026-05-31). The
inherited `know`/`do` set is replaced by `show` / `do-ui` / `do-data` / `read` — the four-way
factoring of actor × substrate, with navigation as view-level structure (DQ-6) and design
extruded from the model. Resolves OQ2, OQ3, the canonical-doc A1 question; promotes DQ-14;
closes DQ-17's classification side. Completed examples are re-classified mechanically; #3's
partial graph re-types and unblocks DQ-14's branch. Design decisions live in
`notes/decisions.md`; OQ1–OQ7 and the flow OQs in `notes/open-questions.md`.

The work runs **semi-autonomously** through a harness: each app is co-specified first, then
the `wizard-interviewer` subagent runs the wizard flow over it under a **block-on-Red** rule —
making only local, reversible calls and stopping at any decision that resolves or creates an
open question, queuing it to `notes/decisions-queue.md` for the user rather than guessing.
`examples/queue.md` holds the live run-state; `notes/decisions.md` stays the ratified log the
user promotes surfaced decisions into.

**To resume:** read `examples/queue.md` (run-state + what's next), `notes/decisions-queue.md`
(decisions awaiting you), then `notes/decisions.md` (ratified decisions; the 2026-05-31
four-category refactor is the latest load-bearing entry) and the matched `schema/v0.md` +
`notes/wizard-flow.md` pair — what a document *can be*, and the dialog flow that *produces*
one. Before delegating a run, confirm the flow reflects the latest ratified decisions (it lags
them until propagated).

## Why a separate repo

An in-repo branch would drift against `main`, split artifacts between the repo and the
strategy docs, and risk leaking into the public repo. A standalone repo keeps every
artifact type — notes, schema drafts, mockups, example components — in one tree, keeps it
private, and leaves open the option of a private remote (`gh repo create --private`).

## Context

- Design notes / strategy: `~/.claude/plans/wizard-strategy/declarative-framework.md` (canonical)
- Public product repo: `../atproto-app-builder`

## Structure

- `notes/` — design decisions and working docs: `decisions.md` (the ratified log), `open-questions.md` (unresolved questions), `decisions-queue.md` (inbox for decisions a run surfaced, awaiting your ratification), `wizard-flow.md` (the dialog-side flow, the matched counterpart to the schema), `coverage-matrix.md` (the example-driven coverage ledger)
- `schema/` — AppSpec schema drafts, versioned
- `examples/` — worked examples (`apps/` driving the schema) plus `queue.md`, the live run-state for the slate
- `.claude/agents/` — the `wizard-interviewer` subagent that runs an example under block-on-Red
- `mockups/` — column-view and dialog mockups

Directories appear as artifacts land; the list above is the plan, not a constraint.
