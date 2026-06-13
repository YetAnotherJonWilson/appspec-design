# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-06-08._

Designing the AppSpec schema by the **example-driven method** (`notes/coverage-matrix.md`):
hand-authored worked apps pressure-test the model, and the schema + wizard flow accrete from
them. A first schema cut exists at **`schema/v0.md`** — grounded in the canonical doc and the
existing wizard's types, with OQ-governed slots left as explicit holes.

The example slate is **finalized at nine apps**, sequenced by an isolation ladder
(`notes/decisions.md`, 2026-05-24). **#4** (static info page), **#1** (single-user grocery),
**#2** (shared grocery), **#3** (meditation timer), **#5** (Bluesky feed viewer), and **#6**
(public reviews board) are `complete`. #3 closed on 2026-06-01 across its remaining Reds (DQ-15 embedded `object-list`;
DQ-16 `blob`-or-URL media; DQ-17 `external-media` content-node, scoped to static embeds; open
`componentType` accepted as terminal; DQ-18 — a7 resolved to a saved video library, data-bound
`componentType:"open"` player) over two completion runs. **#5** closed on 2026-06-04 — its first
run isolated **read-appview** and blocked on DQ-19/DQ-20; both ratified (DQ-19: an
`existing-lexicon` type's `fields[]` is a **declared projection accreted by component binding**,
keeping the doc self-contained; DQ-20: no-data `do-ui` = `open`-terminal). **#6** (public reviews
board) closed on 2026-06-08 — its first run blocked on the appview cluster (DQ-21..24); all four were
ratified and the completion run authored the graph (see below). **#7–#9** have pre-specs in
`examples/apps/`.

**2026-06-08 — #6 appview cluster ratified (DQ-21..24)** (`decisions.md` 2026-06-08). #6's first run
blocked on four entangled Reds; all four ratified together. **Owned appview aggregation is read-side
infra, marked per-query** (`methods[].served:"appview"`) — *not* a per-type topology (DQ-21; owned
`appview` dropped from the topology enum; aggregated records are `single-writer`). A shared entity is
**owned data referenced cross-repo** (DQ-22: a `Place` type, AT-URI reference, no system-id — the
slate's first cross-repo ref). **P7 resolved** (DQ-23): a read **binds the method**
(`bindings.methodIds`), the query gains an `input` slot, and `parameterizes` carries the runtime
parameter. A **co-spec extension** (DQ-24) names the place-selection affordance, so #6 exercises
**both** `parameterizes` species (drill-down + the previously-unexercised in-place input→read). New
flow step **T16** authors appview query methods. The **completion run (2026-06-08)** then authored
the full graph (4 answers · 7 reqs · 2 data types · 2 appview methods · 5 components · 2 views) over
the ratified cluster + the co-spec extension, emitted `06-reviews-board.appspec.json`, and entered
coverage (**`topology:appview`** first; both `parameterizes` species) — **#6 is `complete`**, no new
Red.

**2026-06-07 — #5 revisited: component grouping + the parameter edge** (`decisions.md` 2026-06-07).
Re-opening #5's picker/feed relationship exposed that the flow had **no component-formation step** —
its two components fell out of a silent one-per-requirement default. Two fixes: a new flow step **T15**
groups requirements into components by the **consumer-cardinality criterion** (a single-consumer input
with no purpose of its own folds into the read it drives); and drill-down's `opensView` is generalized
into the **`parameterizes`** edge (view-target = drill-down, read-component-target = in-place
input→read), **superseding DQ-20(b)**'s "app-level wiring." #5 re-authored to **one integrated
component** under the default; the parameter edge ships documented-but-unexercised (debt → #6).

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
four-category refactor is the latest load-bearing *conceptual* entry, with the 2026-06-08 entry —
the #6 appview cluster (per-query appview marker, owned cross-repo `Place`, P7 resolved, both
`parameterizes` species) — the most recent) and the matched `schema/v0.md` +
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
