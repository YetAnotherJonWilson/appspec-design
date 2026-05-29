# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-05-28._

Designing the AppSpec schema by the **example-driven method** (`notes/coverage-matrix.md`):
hand-authored worked apps pressure-test the model, and the schema + wizard flow accrete from
them. A first schema cut exists at **`schema/v0.md`** — grounded in the canonical doc and the
existing wizard's types, with OQ-governed slots left as explicit holes.

The example slate is **finalized at nine apps**, sequenced by an isolation ladder
(`notes/decisions.md`, 2026-05-24). **#4** (static info page) and **#1** (single-user grocery)
are `complete`; **#2** (shared grocery) is partly unblocked — three ratifications landed
2026-05-28 (topology per-data-type via T13, DQ-8/DQ-12; cross-repo identity per-data-type via
T14, DQ-9) — and now waits on DQ-10 (tombstone modeling) and DQ-11 (merge rule). **#3, #5–#9**
have pre-specs in `examples/apps/`. Design decisions live in `notes/decisions.md`; OQ1–OQ7 and
the flow OQs in `notes/open-questions.md`.

The work runs **semi-autonomously** through a harness: each app is co-specified first, then
the `wizard-interviewer` subagent runs the wizard flow over it under a **block-on-Red** rule —
making only local, reversible calls and stopping at any decision that resolves or creates an
open question, queuing it to `notes/decisions-queue.md` for the user rather than guessing.
`examples/queue.md` holds the live run-state; `notes/decisions.md` stays the ratified log the
user promotes surfaced decisions into.

**To resume:** read `examples/queue.md` (run-state + what's next), `notes/decisions-queue.md`
(decisions awaiting you), then `notes/decisions.md` (ratified decisions) and the matched
`schema/v0.md` + `notes/wizard-flow.md` pair — what a document *can be*, and the dialog flow
that *produces* one. Before delegating a run, confirm the flow reflects the latest ratified
decisions (it lags them until propagated).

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
