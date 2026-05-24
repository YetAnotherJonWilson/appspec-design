# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-05-24._

Designing the AppSpec schema by the **example-driven method** (`notes/coverage-matrix.md`):
hand-authored worked apps pressure-test the model, and the schema + wizard flow accrete from
them. A first schema cut exists at **`schema/v0.md`** — grounded in the canonical doc and the
existing wizard's types, with OQ-governed slots left as explicit holes.

The example slate is **finalized at nine apps**, sequenced by an isolation ladder
(`notes/decisions.md`, 2026-05-24). **#1** (single-user grocery) is an in-progress interview;
**#2–#9** have pre-specs in `examples/apps/`. Design decisions live in `notes/decisions.md`;
OQ1–OQ7 and the flow OQs in `notes/open-questions.md`.

The work is being set up to run **semi-autonomously**: each app is co-specified first, then an
agent runs the wizard flow over it under a **block-on-Red** rule — making only local,
reversible calls and stopping at any decision that resolves or creates an open question,
queuing it for review rather than guessing.

**To resume:** read `notes/decisions.md` (latest decisions) and `schema/v0.md` (current
schema), then the slate table for what's next.

## Why a separate repo

An in-repo branch would drift against `main`, split artifacts between the repo and the
strategy docs, and risk leaking into the public repo. A standalone repo keeps every
artifact type — notes, schema drafts, mockups, example components — in one tree, keeps it
private, and leaves open the option of a private remote (`gh repo create --private`).

## Context

- Design notes / strategy: `~/.claude/plans/wizard-strategy/declarative-framework.md` (canonical)
- Public product repo: `../atproto-app-builder`

## Structure

- `notes/` — design decisions and working docs (`decisions.md` logs decisions, `open-questions.md` tracks unresolved questions)
- `schema/` — AppSpec schema drafts, versioned
- `examples/` — worked examples (`components/`, `apps/`) driving the schema
- `mockups/` — column-view and dialog mockups

Directories appear as artifacts land; the list above is the plan, not a constraint.
