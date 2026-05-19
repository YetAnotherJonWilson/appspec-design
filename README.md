# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-05-18._

Designing the AppSpec schema by the **example-driven method** (`notes/coverage-matrix.md`).
Currently building **example #1**, a single-user grocery list with multiple lists — an
interview, currently paused. **To resume:** open
`examples/apps/01-grocery-list-single-user.md` and read the "Interview — resume here"
section. Resolved decisions and open questions live in `notes/`.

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
