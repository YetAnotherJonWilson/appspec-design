# Example #15 — Community cookbook (community origin)

**Status: `complete`** — run 2026-06-26, **fully Green, no Reds** (the #13 / #14 posture — Green over the
authored-ahead, propagated DQ-38 `community` origin). Self-contained `15-community-cookbook.appspec.json`
emitted; A8 `origin:community` coverage entered. With #14 (`generated`), **A8's open bottom is now fully
closed** — all four origin values (`manual` / `seeded` / `generated` / `community`) are exercised.

Post-slate forcing example for the second of A8's two open-bottom data-origin values: **`origin:community`**.
Isolation-clean — a single-writer owned editable collection (the #8 / #1 base) whose **only** new factor is
that its records are **forked from the open peer network** rather than hand-authored, seeded from one feed, or
generated.

**Rests on two ratified, PROPAGATED rulings (DQ-38, 2026-06-26) — run-ready.** Both settled in discussion,
ratified, and propagated:

1. **Community-origin reading.** Community origin = **others' public records seeded into YOUR owned editable
   collection, which you then curate / fork / edit.** It is the data analog of the `inlay` open-community
   *component* register (DQ-7's two-register model) — same philosophy, applied to records. This **closes the
   topology-collapse Red**: community origin is explicitly **not** `topology:appview` (live, unowned
   aggregation — #6). The records are **materialized into and owned by the user**, single-writer, editable.
2. **Distinct `kind`.** `community` is a **distinct `origin.kind` value**, not `kind:"seeded"` with a
   community-shaped source — because the **selective per-record fork from peers** is a different ingestion
   *operation* from subscribing to one feed (different builder flow, different runtime, plausible attribution),
   and a distinct enum value is how the model signals "handle this branch its own way." It **reuses the
   existing `origin` sub-object unchanged**: `origin:{ kind:"community", source:{ name, ref } }`, where
   `source.ref` = the **lexicon NSID peers publish** (browsed and forked). The `origin.kind` enum opens from
   the fixed `"seeded"` to **`"seeded" | "generated" | "community"`** — the two values the schema comment
   (`schema/v0.md` `:137`–`:140`) already names as open-bottom.

These rulings are promoted to `notes/decisions.md` (DQ-38 — shared with #14's generated resolution, since both
open the same `origin.kind` enum) and propagated into `schema/v0.md` (`origin.kind` now includes
`"community"`) + `notes/wizard-flow.md` (T17 `community` branch). **The run is therefore Green over a
pre-cleared, authored-ahead decision — the #10 / #13 posture.** No propagation prerequisite remains.

## Definition (co-spec draft)

A **community cookbook** — a personal recipe app whose cookbook the user **builds partly by forking recipes
other people have published**. The user **browses the open network of community-published recipes, picks the
ones they like, and forks them into their own cookbook**, where each forked recipe becomes an **ordinary owned
record** — the user can **adjust the quantities, rewrite a step, add a note, or delete it**, all in one
collection alongside recipes they **write from scratch** (mixed origin). Then they browse and cook from their
own cookbook.

The defining property — **the forked records are materialized and owned**, not a live window onto other
people's repos. Fork a recipe and edit it: your copy diverges and **persists independent of the original** (if
the author later changes or deletes theirs, your fork stands). That is what makes this `origin:community` (a
write-side, owned, editable origin — you curate copies) and **not** `topology:appview` (a live, unowned
server-side merge of everyone's records — #6). (Swap the domain freely — a community reading list you fork
into your own shelf, a community workout library you fork and tweak — the point is "the user adopts copies of
peers' public records into a collection they then own and edit.")

**The defining contrast — two lines that make `community` the honest model.**

- **vs. `appview` (#6).** An appview **live-aggregates** everyone's records server-side; the user **owns
  nothing** and edits nothing — the merged view recomputes as repos change. Community origin **materializes a
  copy into the user's own repo**; they own and edit it; it survives the source. #15 is built so the forked
  recipes are unmistakably owned copies, not a live feed.
- **vs. `seeded` (#8).** A seed subscribes to **one external source** and records **flow in as a stream**.
  Community origin is **selective per-record fork from the open peer network** — the user browses *many*
  peers and **chooses** which records to adopt (curation is the point). Same `origin` sub-object, different
  `kind`: `source.ref` = the lexicon NSID peers publish, not one feed URI.

## Target coverage

#15's one job is the second of A8's two remaining open-bottom values (closing A8's open bottom):

- **`origin:community` (A8) — first exercise** — `dt-recipe.origin = { kind:"community", source:{ name:"community
  recipes", ref:"<recipe lexicon NSID>" } }`. Others' public records forked into the user's owned editable
  collection; the data analog of the `inlay` register. With #14 (`generated`) this **closes A8's open bottom**
  (`manual` = default, `seeded` = #8, `generated` = #14, `community` = #15 — all four exercised).

**Cleanest isolation on the ladder.** #15 is the **#8 single-writer owned-editable base + exactly one new
factor** (the records' origin is `community` instead of manual/seeded/generated). It reuses #8's
owned-collection, `do-data` CRUD, and `read`-display machinery verbatim; the **only** genuinely new construct
is the `kind:"community"` value of the already-shaped `origin` sub-object. Deliberately **single-writer,
single owned type, `view:single`** so the origin kind is the *only* thing under test.

**Not #15's job (already covered; fine if they fall out, do not contrive):** `req:do-data` (#1/#8),
`req:read` (#1/#8), `arch:do-led` (#1/#8), `data:new-lexicon` (#1/#8), `topology:single-writer` (#1/#8),
`origin:manual` on the from-scratch recipes (the unmarked default — #8). `view:multi` / nav is **not**
exercised (single view by construction). **No `appview` method** (the community browse is the fork picker, not
a live aggregation — see the honesty lines).

**The honesty guardrails — THREE lines to hold for #15:**

1. **Community origin vs. appview (the headline, ratified closed).** Forked recipes are **owned, editable,
   materialized copies** (`dataTypes[].origin`, single-writer) — **not** a live `served:"appview"`
   aggregation of peers' records. If the run reaches for a `methods[]` node / `served:"appview"` /
   cross-repo live merge to "show the community's recipes," the framing has drifted to appview (#6) — stop.
   The community is the **source the fork copies from**, on the type's `origin.source`, not a live query.
2. **Community vs. seeded (the kind-distinctness, ratified distinct).** The source is the **open peer network
   browsed-and-forked** (selective per-record adoption), **not** one subscribed feed. `kind:"community"`,
   `source.ref` = the lexicon NSID peers publish. If the model collapses it to "subscribe to one source," the
   honest model is `seeded` (#8) and #15 has failed its one job.
3. **The community browse is the fork picker, not a `read-appview` requirement (latent — do not force).** To
   fork, the user browses peers' public recipes — but that browse is the **selection surface for forking**
   (consulted at adoption time, like the DQ-19 field-picker or #8's source subscription), **not** a persistent
   live display of community data. Do **not** model a standing `read-appview` requirement/component for the
   browse; it is the ingestion affordance over the community-origin type (the fetch/browse logic is
   implementation, the meta-pattern).

## Provisional model sketch — pre-interview, NOT decided

- **Archetype:** `do-led` (the primary value is building and owning a cookbook; the browse-and-fork is the
  ingestion affordance, not a standing read — the #8 / #1 shape).
- **Data type (one, owned, the new factor):**
  - `dt-recipe` — `Recipe { title:text, ingredients:text, steps:text, servings?:number }`, `source:"new"`,
    `topology:"single-writer"`, `cardinality:"collection"`. **`origin:{ kind:"community", source:{ name:"community
    recipes", ref:"<recipe lexicon NSID>" } }`** (`ref` = the NSID peers publish; co-spec may name a concrete
    NSID or leave it illustrative, as #8 left its seed `ref` absent).
- **Answers:**
  - `a1` — intent: "a community cookbook — I browse recipes other people have published, fork the ones I like
    into my own cookbook, edit them freely, also write my own, and cook from my cookbook."
- **Requirements:**
  - `r1` `do-data` — "fork community recipes into my cookbook" (the community-ingestion affordance — adopts
    selected peer records as owned editable copies; backed by the `origin:community` type).
  - `r2` `do-data` — "write, edit, and delete my own recipes" (the owned-editable affordance — proves
    materialization + mixed origin: a forked recipe is editable, a from-scratch recipe carries no origin mark).
  - `r3` `read` — "browse my cookbook" (display the user's owned recipes).
- **Components (all `first-party`):**
  - `c-community-import` — the fork affordance (browse peers, select, fork into the owned collection). Binds
    `r1`. Realization likely `componentType:"open"` (a selection/adopt affordance over the type's community
    origin — the picker pattern); confirm at T15/T12. The browse surface is the fork picker, **not** a
    standing read-appview (honesty line 3).
  - `c-recipe-form` — `form`, write/edit a recipe. Binds `r2`. Editing a forked recipe here is the
    materialization proof.
  - `c-recipe-list` — `list`, displays the user's cookbook. Binds `r3`.
- **View:**
  - `v-cookbook` (`view:single`) — holds `c-community-import`, `c-recipe-list`, `c-recipe-form`. No
    view-to-view nav is co-spec-required → no chrome (T10 not triggered), no `parameterizes` edge.

## Where a run will block (anticipated)

**Primary expectation: fully Green** — the #10 / #13 posture (Green over a pre-cleared framework decision).
The community-origin rulings are **ratified and propagated** (DQ-38; `schema/v0.md` `origin.kind` includes
`"community"`, `notes/wizard-flow.md` T17 `community` branch); the rest is #8's settled owned-collection /
`do-data` / `read` machinery. Build the chain and emit `15-community-cookbook.appspec.json`.

Latent micro-Reds the co-spec deliberately steers clear of — flag-and-queue **only if genuinely blocked**,
never invent the shape:

- **Community-vs-appview collapse (the main honesty risk).** If the model reaches for `served:"appview"` to
  "show the community's recipes," it has re-modeled #15 as a live aggregation (#6). Hold the materialization
  test — forked recipes are owned/editable copies on the type's `origin`, no method. No queue entry; hold.
- **Community-vs-seeded collapse.** If the source narrows to one feed, the honest model is `seeded` (#8). Hold
  the open-peer-network / selective-fork framing (`kind:"community"`).
- **Community browse as a standing read-appview.** The browse is the fork picker (selection-time), not a
  persistent live display — do not model a standing `read-appview` requirement (honesty line 3).
- **Per-record provenance / attribution** (which recipe I forked from whom). **OQ7-parked**, consistent with
  #8 — mixed origin needs **no per-record mark** (DQ-30). The community-origin / `inlay`-register parallel
  *does* make attribution a natural future question (credit the original author), but it is **not** forced to
  tick `origin:community`; the co-spec keeps the cookbook unmarked. Do **not** open per-record attribution.

## Notes for running the interview

- **Expect fully Green — the #13 posture.** The community-origin rulings are propagated (DQ-38;
  `schema/v0.md` `origin.kind` includes `"community"`, `notes/wizard-flow.md` T17 `community` branch), so the
  run *exercises* the authored-ahead branch without blocking. Closest precedent: #13.
- **Hold ALL THREE honesty lines.** (1) Forked recipes are owned/editable copies on `dt-recipe.origin`,
  **not** a `served:"appview"` aggregation. (2) The source is the open peer network browsed-and-forked, not
  one feed — `kind:"community"`, not `seeded`. (3) The browse is the fork picker, not a standing read-appview.
- **Keep it minimal and single-writer** — one owned type, one view, no nav; the origin kind is the only thing
  under test (steer clear of the latent micro-Reds; queue one only if genuinely blocked, never invent it).
- After the run: tick **`origin:community` (A8)** in `notes/coverage-matrix.md` (the second open-bottom A8
  value — `seeded` = #8, `generated` = #14, this = `community`), and note that with #14 + #15 **A8's open
  bottom is closed** — all four origin values (`manual` / `seeded` / `generated` / `community`) are exercised.

## Established (run output)

**Run 2026-06-26 — fully Green, no Reds.** Self-contained AppSpec at
`examples/apps/15-community-cookbook.appspec.json`. The #8 single-writer owned-editable base + exactly one
new factor (`origin:community`), the #14 shape with the sibling origin value swapped. Chain resolved
end-to-end: **1 answer → 3 requirements → 1 data type → 0 methods → 3 components → 1 view.**

- **T0 (no mutation):** PDS data is the spine — own/edit/cook a Recipe collection; the community fork is one
  ingestion path into it (good fit, not a side-organ). Advisory only.
- **T1 — archetype `do-led`** (building/owning the cookbook is the value; browse-and-fork is ingestion, not
  a standing read).
- **T2 — `a1`** (verbatim co-spec intent).
- **T3 / T3.5 — `a1` broken down (`card:answer-fanout`):**
  - **`r1` `do-data`** — "fork community recipes into my cookbook" (community-ingestion affordance; data
    substrate, user actor; backed by the `origin:community` type, **not** a method).
  - **`r2` `do-data`** — "write, edit, and delete my own recipes" (owned-editable; the materialization proof
    + mixed origin — a from-scratch recipe carries no origin mark).
  - **`r3` `read`** — "browse my cookbook" (direct read of the owned collection).
- **Data-modeling sub-flow → `dt-recipe`** (`Recipe`): T7 `cardinality:"collection"`; T8 name `Recipe`; T13
  `topology:"single-writer"` (no T14 — single-writer doesn't merge); **T17 `origin:{ kind:"community",
  source:{ name:"community recipes" } }`** — `ref` absent (co-spec names no concrete recipe-lexicon NSID;
  the kind value carries the distinctness, as #8/#14 left `ref` absent). Fields (all co-spec-named):
  `title:text!`, `ingredients:text!`, `steps:text!`, `servings:number?`.
- **T15 — one component per requirement** (no do-ui input folding). **T12 realizations:**
  - **`c-community-import`** — binds `r1`+`dt-recipe`; `componentType:"open"`, **accepted as terminal** (the
    #14 `c-generate` / #3 `c-timer` pattern — no closed `componentType` covers a fork picker / community
    browse-and-adopt). The browse is the fork picker, not a standing read-appview. Open ⇒ no `origin`.
  - **`c-recipe-form`** — binds `r2`+`dt-recipe`; `componentType:"form"`, `origin:"first-party"`. The
    materialization proof (editing a forked recipe sticks; a from-scratch recipe is unmarked).
  - **`c-recipe-list`** — binds `r3`+`dt-recipe`; `componentType:"list"`, `origin:"first-party"`. Direct read.
- **View — `v-cookbook` (`view:single`)** holds all three components. No nav (T10 not triggered — single
  view), no `parameterizes`.

**All THREE honesty lines held.** (1) community ≠ `appview` — forked recipes are owned/editable copies on
`dt-recipe.origin`, single-writer; `methods[]` is empty, no `served:"appview"`. (2) community ≠ `seeded` —
the source is the open peer network browsed-and-forked (selective per-record fork from many peers), so a
**distinct** `kind:"community"`, not a `seeded` flavor. (3) the browse is the **fork picker** (selection-time
ingestion affordance, the `open`-terminal `c-community-import`), **not** a standing `read-appview`
requirement/component. The four latent micro-Reds (community↔appview collapse, community↔seeded collapse,
browse-as-standing-read-appview, per-record provenance/attribution) were **held, not forced or queued** —
none invented, none triggered.

**Coverage:** ticks **A8 `origin:community`** (the second open-bottom value — `seeded` = #8, `generated` =
#14, this = `community`). Re-exercises `arch:do-led`, `req:do-data`, `req:read`, `data:new-lexicon`,
`topology:single-writer`, `origin:first-party`, `card:answer-fanout`, `origin:manual` (the from-scratch
recipes, unmarked). With #14, **A8's open bottom is closed** — all four origin values exercised.

## Resume here

**`complete`** — nothing left to run. A8's open bottom is fully closed (`manual` / `seeded` / `generated` /
`community` all exercised); the matrix carries no residual coverage debt. The self-contained AppSpec is at
`examples/apps/15-community-cookbook.appspec.json`.
