# appspec-design

Private working repo for the **declarative app framework** ("AppSpec") design — the
redesign of the AT Protocol App Wizard's central model into a visible column/trace map
with a serialized JSON form.

**Private and local-only.** This repo is deliberately separate from the public
`atproto-app-builder` repo so this work stays unpublished. Nothing here belongs in the
public repo until it is deliberately promoted.

## Current status

_Updated 2026-06-16._

Designing the AppSpec schema by the **example-driven method** (`notes/coverage-matrix.md`):
hand-authored worked apps pressure-test the model, and the schema + wizard flow accrete from
them. A first schema cut exists at **`schema/v0.md`** — grounded in the canonical doc and the
existing wizard's types, with OQ-governed slots left as explicit holes.

The example slate is **finalized at nine apps**, sequenced by an isolation ladder
(`notes/decisions.md`, 2026-05-24). **All nine are now `complete`** (as of 2026-06-16, when **#7** —
the habit tracker — closed): **#4** (static info page),
**#1** (single-user grocery), **#2** (shared grocery), **#3** (meditation timer), **#5** (Bluesky feed
viewer), **#6** (public reviews board), **#9** (media ratings + recommendations, the **capstone**), **#8**
(IRL-interests calendar), and **#7** (habit tracker). #3 closed on 2026-06-01 across its remaining Reds (DQ-15 embedded
`object-list`; DQ-16 `blob`-or-URL media; DQ-17 `external-media` content-node, scoped to static embeds;
open `componentType` accepted as terminal; DQ-18 — a7 resolved to a saved video library, data-bound
`componentType:"open"` player) over two completion runs. **#5** closed on 2026-06-04 — its first
run isolated **read-appview** and blocked on DQ-19/DQ-20; both ratified (DQ-19: an
`existing-lexicon` type's `fields[]` is a **declared projection accreted by component binding**,
keeping the doc self-contained; DQ-20: no-data `do-ui` = `open`-terminal). **#6** (public reviews
board) closed on 2026-06-08 — its first run blocked on the appview cluster (DQ-21..24); all four were
ratified and the completion run authored the graph (see below). **#9** (the capstone) closed on
2026-06-13 — composing #5's read-appview + #6's owned appview aggregation and adding the genuinely-new
computed/identity layer (DQ-25..29 ratified; OQ5 closed; see below). **#8** (IRL-interests calendar)
closed on 2026-06-15 — its three Reds (DQ-30/31/32) ratified 2026-06-14, opening the **A8 data-origin
axis** and the **union render** (see below). **#7** (habit tracker) closed on 2026-06-16 — DQ-1
ratified to **narrow** it and DQ-33 ratified to **close the A3 open question** (see below). **The slate
is complete.** Remaining work is **coverage debt** — three uncovered axis-values (`view:multi`, chrome
`view:multi-nav`, `origin:inlay`) that may want one or two small fresh apps, tracked in
`examples/queue.md` *Next up* and the coverage matrix.

**2026-06-16 — #7 complete; DQ-1 (narrow) + DQ-33 ratified, A3 open question closed** (`decisions.md`
2026-06-16). #7 (habit tracker) was the last `pre-spec` app, gated on the **overload split (DQ-1)**.
With #8/#9 complete, the split resolved to **NARROW**: #9 already covers `card:req-fanin` + the
committed combo `origin:community-template + card:req-fanin`, and #8 covers `card:req-fanout`, so #7
sheds the cramming and isolates its genuine job — **community-template provenance on a *display*
component** + the **A3** template-definition question. The run then blocked on that A3 wall (**DQ-33**),
which ratified as: a community-template **display** component stores **NSID-thin resolved-instance +
`provenance` `{templateNsid, version, params}`** — the template *definition* is **not** inlined; it
resolves from the NSID at authoring (the **DQ-19 parallel**; inline + pinned-snapshot rejected). The
entangled streak derivation is **component-internal** — a `read` component deriving a local single-user
count over its own bound `CheckIn`s needs **no method, `served` unset** (the meta-pattern; DQ-26's
`served:"computed"` is server-side/cross-repo only). This **closes the A3 open question** in full
(engine half = #9/DQ-26, display half = #7/DQ-33). The completion run authored the full graph (4 answers
· 5 reqs · 2 data types · 5 components — two `community-template` streak instances + the reused
`c-header` · 2 views), emitted no new Red, and entered coverage: **`origin:community-template` on a
display component** (first) + **`card:component-reuse`** (first). **Coverage correction (same session,
user-ratified):** #7's per-habit view was first modeled "no-nav" to claim **`view:multi`**, but a
per-habit view must identify *which* habit — the only coherent mechanism is the `parameterizes`
view-target selection, which is **`view:multi-nav` (drill-down)**, already covered. So `view:multi` is
**not** exercised by #7 and returns to debt; the lesson (a "two views, no nav" claim is honest only when
the second view is genuinely self-identifying) is logged in `decisions.md`.

**2026-06-14/15 — #8 complete; DQ-30/31/32 ratified, A8 data-origin axis opened** (`decisions.md`
2026-06-14). #8 (IRL-interests calendar) — the data-origin / heterogeneous-display example — blocked on
three Reds on its first run (2026-06-13); all three ratified 2026-06-14, and the completion run
(2026-06-15) authored the full graph with **no new Red**. **DQ-31** — heterogeneous display is a
**component-level union render**: a component binds a **closed member set** of distinct data types and
renders them by a **declared shared facet** (`bindings.union {memberTypeIds, renderBy:"date"}`), with a
generic **catch-all member** as the open-ended relief valve — not B (flatten to one discriminated type)
nor C (a type interface, which has no ATProto counterpart). A display-time merge, distinct from
appview/computed. **DQ-30** — data origin is a per-type **`origin` sub-object** (`{kind:"seeded",
source:{name, ref?}}`, **absent ⇒ manual**, the unmarked default), modeled via an **agreed co-spec
extension** (one external source seeds editable `Event`s alongside manual entry). Opens the **A8
data-origin axis** (`manual`/`seeded`), advances OQ6 (ai/community future; re-sync → OQ7), and
**discharges #9's deferred DQ-27**; new flow step **T17**. **DQ-32** — "customizable" needs **no settings
construct**: persisted preferences are ordinary single-writer **singleton** data (the slate's first
`singleton`), and ephemeral customization is out of declarative scope. The **completion run (2026-06-15)**
authored the full graph (4 answers · 5 reqs · 7 data types · 0 methods · 8 components · 1 view), emitted
`08-interests-calendar.appspec.json`, and entered coverage — four firsts (**`display:union`**,
**`origin:seeded`/A8**, **`cardinality:"singleton"`**, **`card:req-fanout`**) — **#8 is `complete`**, no
new Red. `view:multi-nav` chrome left as debt (`view:single`).

**2026-06-13 — #9 capstone complete; DQ-25..29 ratified, OQ5 closed** (`decisions.md` 2026-06-13).
The capstone's first run composed #5 (live read-appview Bluesky follows) + #6 (owned appview ratings
aggregation) cleanly at the seam, then surfaced five entangled Reds in the genuinely-new computed/
identity layer. All five ratified this session: **DQ-25** — media identity is a **hybrid,
kind-discriminated** model: an owned `Media {kind, title, externalId}` plus a new **`external-id`**
field kind (`{authority, value}`, authority-agnostic — the framework names no catalog; #9 supplies
TMDB/ISBN/MusicBrainz), federating identity to external catalogs (a conscious canonical-aggregator-moat
crossing). **DQ-26** — a computed derivation is marked **`served:"computed"`** (distinct from `appview`
aggregation; does not tick `topology:appview`), and its **engine location** lives on the *method*
(`origin`/`provenance` lifted onto computed methods); #9's recommender is a **community computed
component** — **closing OQ5** and feeding #7's DQ-1. **DQ-27** — the follow list is a **live**
read-appview read (the seed-into-owned/OQ6 facet **deferred to #8**). **DQ-28** — a multi-corpus
computed method declares **`derivesFrom:[dataTypeId]`** (a static corpus declaration, distinct from the
`input` parameter, no edge). **DQ-29** — the media-selection affordances (rate-flow kind-picker→catalog;
read-flow search→drill-down) resolved by an **agreed co-spec extension** (the DQ-24 precedent). The
**completion run (2026-06-13)** authored the full graph (3 answers · 7 reqs · 3 data types · 2 methods ·
6 components · 2 views), emitted `09-media-ratings.appspec.json`, and entered coverage (**`served:
"computed"`**, **`origin:community-template`**, the **`external-id`** field kind — all firsts; read-
appview + appview + single-writer together) — **#9 is `complete`**, no new Red. `card:component-reuse`
+ `view:multi-nav` chrome left as debt.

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

**To resume:** read `examples/queue.md` (run-state + what's next — **the slate #1–#9 is now
`complete`; what remains is coverage debt**), `notes/decisions-queue.md` (no open Reds — every entry is
`promoted`/`dropped`), then `notes/decisions.md` (ratified decisions; the 2026-05-31 four-category
refactor is the latest load-bearing *conceptual* entry, and the **2026-06-16 entries — DQ-1 (narrow #7)
and DQ-33 (community-template display component = NSID-thin provenance; local derivation
component-internal; closes the A3 open question) — are the most recent**) and the matched `schema/v0.md`
+ `notes/wizard-flow.md` pair — what a document *can be*, and the dialog flow that *produces* one.
Before delegating any future run, confirm the flow reflects the latest ratified decisions (it lags them
until propagated — schema/flow are in sync as of 2026-06-16).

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
