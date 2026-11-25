# Example #17 — Forked recipe with attribution (per-record provenance)

**Status: `complete`** — co-specified 2026-06-27; first run 2026-06-27 blocked on one Red (**DQ-41**) at T9
(confirmed at T17); **DQ-41 ratified + propagated 2026-06-27** (Option A — per-record provenance facet +
reserved `provenance` field kind); **completion run 2026-06-27** authored the unblocked slot, emitted
`17-recipe-fork-attribution.appspec.json`, and entered coverage (the new **per-record provenance / fork
attribution** axis, first exercise). Post-slate forcing example reopening **OQ7** (the data-origin / over-time
tail). First of three sequenced OQ7 forcing examples (#17 provenance → #18 re-sync → #19 subscriptions).
Isolation-clean: it is **#15 (`origin:community`) + exactly one new factor** — each forked record carries, and
the app **displays**, the *individual* upstream record it was forked from (its **provenance / attribution**), as
opposed to the *type-level* origin #15 already models. **#18 is now unblocked** (its re-sync dedup key reuses
this provenance identity).

**WILL block on Red — by design (the #16 first-run posture, NOT the #14/#15 Green posture).** Unlike #14/#15 —
whose origin vocabulary DQ-38 had **authored-ahead** — this example forces a construct that is **explicitly
OQ7-deferred** in the schema today: `schema/v0.md` (`origin.source` comment, ~`:159`–`:166`) states per-record
provenance "(which records are generated/forked, or forked from whom — natural for community/inlay attribution)
is likewise OQ7-deferred (only re-sync dedup / attribution would force it)." **#17 is the attribution forcing
case that comment names.** When the run reaches a forked recipe that must carry + show its individual source,
there is nowhere to record it — so the run is **expected to stop and queue a Red** (prospective **DQ-41**), not
invent the slot. This file is the co-spec the run is delegated over; it deliberately does **not** pre-decide the
shape.

## Definition (co-spec draft)

A **community cookbook that credits its sources** — #15's cookbook, plus attribution. The user **browses the
open network of community-published recipes, forks the ones they like into their own owned cookbook** (the #15
machinery), edits them freely, and writes their own from scratch (mixed origin). **The one new thing:** a forked
recipe **carries a visible credit to where it came from** — "forked from **@alice**'s *Lemon Risotto*" — and the
cookbook **shows that credit** on each forked recipe. A from-scratch recipe shows no credit (it has no source).

The credit is a **stored snapshot captured at fork time**: the upstream recipe's identity (its AT-URI) and its
author (a DID/handle). Editing the fork freely is still allowed (#15's ownership line) — the credit records
*where the copy came from*, not a live window onto the original; if the author later edits or deletes theirs,
your fork (and its credit stamp) stands.

**The one new thing vs. #15.** #15 modeled origin **at the type level** — `dt-recipe.origin = {kind:"community",
source:{name:"community recipes"}}` says *this collection forks from the community*. It deliberately did **not**
mark *which* peer record each copy came from (#15 honesty line 4 / micro-Red 4: "per-record
provenance/attribution … OQ7-parked … the co-spec keeps the cookbook unmarked"). #17 removes exactly that
omission: it **displays** per-recipe attribution, which makes the individual source **load-bearing** — you
cannot render "forked from @alice" from a credit that is not in the spec. So the run must put the individual
source *somewhere*, and the schema has no slot for it. (Same forcing shape as #16: there, "no runtime prompt ⇒
the owned corpus is the only input ⇒ it must be modeled"; here, "the app displays the source ⇒ the per-record
source must be modeled.")

## The forcing question (what this example exists to surface)

> When a record is **forked** (community), **seeded** (#8), or **generated** (#16) from a **specific upstream
> record**, how does the spec declare *that individual record's* source — its **provenance / attribution** —
> distinct from the **type-level** `origin` (which names only the source *kind / feed / NSID*, not the
> individual record)?

The natural candidates — **not to be assumed by the run** — bracket a real fork:

- **(A) A framework-reserved provenance facet** — a marker (e.g. `origin.provenance: "per-record"`) that, like
  `mergeIdentity:"system-id"` auto-adding a reserved `id` field (#2), auto-adds a reserved per-record source
  field (AT-URI + author DID) with **runtime semantics** (render attribution; later, serve as the re-sync dedup
  key — #18). The #2 system-id precedent.
- **(B) An ordinary user-modeled field** — the user adds a `forkedFrom` field of the existing cross-repo
  **`reference`** kind (DQ-22, the `Place` AT-URI reference) plus an author `did`/handle, with **no** framework
  semantics — just data the display reads. The DQ-22 precedent.
- **(C) A hybrid** — a `reference` field *marked* as the provenance, so the runtime knows to use it for
  attribution + dedup, but the user still owns its shape.

Sub-questions the Red should carry (context only, **not** pre-decided):

- **Reserved facet vs. user field** — the #2 system-id path (framework-owned, auto-added) vs. the DQ-22
  reference path (user-modeled). Provenance has a runtime *meaning* (attribution, and the #18 dedup key), which
  argues toward a marked/reserved construct; but it is also "just where this came from," which argues toward
  plain data.
- **Field kind** — does it reuse DQ-22's `reference` (AT-URI to the upstream record) + a `did`/handle for the
  author, or does provenance want a dedicated composite (e.g. `{sourceUri, author}`) like `external-id`
  (DQ-25)? The author identity (a DID/handle) is the part no existing kind cleanly carries.
- **Granularity / optionality** — it is **per-record and optional**: a forked recipe has provenance, a
  from-scratch one does not. This is the **mixed-origin** shape #8 already established (a non-manual kind +
  manual records in one collection, no per-record mark *required*) — except here the per-record mark is exactly
  what's *added*. So the question sharpens to: does mixed-origin attribution need an **optional per-record**
  slot the type-level `origin` cannot provide? (#8/DQ-30 said mixed origin needs no per-record mark *for the
  origin kind*; #17 asks whether *attribution* — a different thing — does.)
- **Forward dependency to #18** — the re-sync dedup key (#18) needs a per-record identity of "which upstream
  record this copy is." If #17's provenance is that identity, #18 reuses it; the Red should note the link
  without resolving #18.

## Target coverage

#17's one job is the per-record-provenance / fork-attribution OQ7 sliver:

- **`provenance:per-record` (per-record source / fork attribution) — first exercise** (prospective new axis,
  opened by the ratifying decision) — each forked `dt-recipe` carries its individual upstream source (AT-URI +
  author), distinct from the type-level `dt-recipe.origin` (#15). The data-side attribution analog the schema
  comment flagged as "natural for community/inlay attribution."

**Cleanest isolation on the ladder.** #17 is **#15's community-origin base + exactly one new factor** (each
record carries + the app displays its individual source). It reuses #15's owned-collection, `do-data` CRUD,
`read`-display, community-browse-and-fork, and `origin:community` machinery verbatim; the **only** genuinely new
construct is the per-record provenance slot. Deliberately **single-writer, single owned type, `view:single`** so
provenance is the *only* thing under test.

**Not #17's job (already covered; fine if they fall out, do not contrive):** `req:do-data` (#1/#8/#15),
`req:read` (#1/#8/#15), `arch:do-led` (#8/#15), `data:new-lexicon` (#1/#8/#15), `topology:single-writer`
(#1/#8/#15), `origin:community` (the *value* is #15; #17 exercises its **per-record attribution** form),
`origin:manual` on from-scratch recipes (the unmarked default — #8/#15). `view:multi` / nav is **not** exercised
(single view by construction). **No `served:"appview"` method** (the community browse is the fork picker — #15
honesty line 1 — not a live aggregation). **No re-sync** (one-time fork; that is #18).

## The honesty guardrails — THREE lines to hold for #17

1. **Per-record provenance vs. type-level origin (the headline).** `dt-recipe.origin` already says *this
   collection forks from the community* (#15) — that is the **kind / source feed**, NOT the individual record.
   The new thing is *which specific upstream recipe, by which author* each copy came from. The run must **not**
   wave the gap away with "the type-level `origin` already covers it" — it does not (it names the source class,
   not the instance). The legitimate Red is the **per-record** slot the type-level mark cannot provide.
2. **Provenance is a stored snapshot, not a live link (the #15 ownership line, instance version).** The credit
   is **captured at fork time** — an AT-URI + author DID stamped onto the owned copy. The fork stays
   **owned/editable** (#15); if the source is later edited or deleted, the credit may dangle but **your copy
   stands**. It must **not** become a live `read-appview` of the source recipe (re-fetching its content). The
   *content* shown is the owned copy; only the *attribution* names the origin. If the run reaches for a live
   read to "show the original," the framing has drifted — stop.
3. **Provenance (attributional) vs. DQ-22 reference (functional).** DQ-22's `Place` reference is a **functional**
   pointer — the review *is about* that place; the app resolves it to **show place data**. Provenance is
   **historical/attributional** — *where my copy came from*; it may dangle and the app still works. They may
   share the `reference` *construct* (an AT-URI field) or be distinct — that is part of the forcing question,
   **not** a thing the run silently assumes. Do not collapse provenance into "just a DQ-22 reference" without
   surfacing the author-identity gap (a DID/handle, which no existing kind cleanly carries) and the
   attribution-vs-function distinction.

## Provisional model sketch — pre-interview, NOT decided

- **Archetype:** `do-led` (build and own a cookbook; browse-and-fork is the ingestion affordance — the #15
  shape).
- **Data type (one owned, carrying the new factor):**
  - `dt-recipe` — `Recipe { title:text, ingredients:text, steps:text, servings?:number }`, `source:"new"`,
    `topology:"single-writer"`, `cardinality:"collection"`,
    `origin:{ kind:"community", source:{ name:"community recipes" } }` (the #15 graph, `ref` left absent).
    **New factor:** a forked record carries its **individual source** — upstream recipe AT-URI + author
    DID/handle — captured at fork, **displayed** on the recipe. **Where this lives is the Red** (no schema slot;
    `origin` is type-level). Optional per record (from-scratch recipes carry none — mixed-origin, the #8 shape).
- **Answers:**
  - `a1` — intent: "a community cookbook where I fork recipes other people published — keeping a credit to the
    original author — edit them, write my own, and browse my cookbook with each forked recipe showing who it
    came from."
- **Requirements:**
  - `r1` `do-data` — "fork community recipes into my cookbook, **crediting the source**" (the #15 fork
    affordance, now *capturing* the individual upstream source onto the copy — this is where per-record
    provenance is written).
  - `r2` `do-data` — "write, edit, and delete my own recipes" (the owned-editable / mixed-origin proof — a
    forked recipe is editable and keeps its credit; a from-scratch recipe has no credit).
  - `r3` `read` — "browse my cookbook, **seeing who each forked recipe came from**" (the display that makes
    provenance load-bearing — you cannot render a credit that is not modeled).
- **Components (all `first-party`):**
  - `c-community-import` — the fork affordance (browse peers, select, fork **with attribution captured**). Binds
    `r1`. Realization likely `componentType:"open"` (the #15 `c-community-import` fork-picker pattern). The
    browse is the fork picker, **not** a standing read-appview (#15 line 3 carried forward).
  - `c-recipe-form` — `form`, write/edit a recipe. Binds `r2`. Editing a forked recipe here is the
    ownership/mixed-origin proof; it does **not** clear the credit.
  - `c-recipe-list` — `list`/`detail`, displays the cookbook **with per-recipe attribution**. Binds `r3`. This
    component's need to render the credit is what forces provenance into the spec.
- **View:**
  - `v-cookbook` (`view:single`) — holds `c-community-import`, `c-recipe-list`, `c-recipe-form`. No view-to-view
    nav co-spec-required → no chrome (T10 not triggered), no `parameterizes` edge.

## Where a run will block (anticipated)

**Primary expectation: ONE Red (prospective DQ-41) — the per-record provenance slot.** The run lays the #15
Green prefix unproblematically — `dt-recipe` with `origin:{kind:"community", source:{name}}`, the
`do-data`/`read` requirements, the fork picker, the single view — and reaches the point where a forked record
must carry its **individual** source (at T9 field-modeling when the attribution field has no kind that fits, or
at T17 when `origin` proves type-level only — whichever the flow hits first). There it **stops and queues the
Red** with the full forcing question above (reserved facet vs. user field; field kind incl. the author DID;
optional-per-record granularity; the #18 dedup-key link), **proposing nothing** — the #16 first-run posture.

Latent micro-Reds the co-spec steers clear of — do **not** open these unless genuinely and separately blocked:

- **"Type-level `origin` already covers it" (the main honesty risk).** It does not — it names the source class,
  not the individual record (guardrail 1). This is a real gap, so the *legitimate* Red is the per-record slot;
  do not let the run dismiss it.
- **Live read of the source (guardrail 2).** Provenance is a stored snapshot, not a `read-appview` of the
  original. No queue entry; hold the line.
- **Re-sync / dedup (that is #18).** #17's provenance is **attribution-only** over a **one-time** fork. Do not
  pull recurrence or dedup into #17; note only that #18 will reuse the provenance identity as its dedup key.
- **Generalizing the slot to seeded/generated now.** #17 isolates **community** attribution; whether the slot
  is authored general to all non-manual kinds (as `derivesFrom` was) is a sub-question for the ratifying
  decision, not a thing the run decides.

## Notes for running the interview

- **Expect to BLOCK — the #16 first-run posture.** The construct it forces is **not** authored-ahead (it is
  OQ7-deferred in `schema/v0.md`), so the honest outcome is a queued Red (prospective DQ-41), status `blocked`.
  Closest precedent for the posture: #16 (`examples/apps/16-notes-to-flashcards.md`).
- **Build the full Green prefix first, then stop cleanly at the provenance slot.** Everything except the
  per-record source is settled #15 machinery — author it (so the queued Red carries a concrete, mostly-built
  graph for context), then block on the missing per-record provenance slot. Queue the Red with the forcing
  question; do **not** invent the slot or any alternative shape.
- **Hold ALL THREE honesty lines** — most importantly that per-record provenance is **not** covered by the
  type-level `origin`, and that the credit is a **stored snapshot**, not a live read of the source.
- **Keep it minimal and single-writer** — one owned type, one view, no nav; per-record provenance is the only
  thing under test.
- **On ratification:** if the Red resolves to a per-record provenance construct (whatever shape the user
  ratifies), a completion run authors the graph, emits `examples/apps/17-recipe-fork-attribution.appspec.json`,
  and a new coverage axis (per-record provenance / fork attribution) is opened and ticked in
  `notes/coverage-matrix.md`. This begins to close the per-record-provenance OQ7 sliver and **unblocks #18**
  (whose dedup key reuses this identity).

## Established (run output)

**First run 2026-06-27** (over the ratified, propagated `origin:community` machinery — DQ-38, the #15 base)
**blocked on one Red (DQ-41) at T9, confirmed at T17** — the #16 first-run posture, exactly as anticipated.
The full Green prefix was authored so the queued Red carries a concrete, mostly-built graph; the single blocked
thing is the **per-record provenance slot** (the individual upstream source — AT-URI + author — each forked
recipe must carry + display, for which the schema has no slot; the type-level `origin` cannot hold it).

Green prefix (the #15 community-cookbook machinery verbatim — chain resolved end-to-end except the one blocked
slot): **1 answer · 3 requirements · 1 data type · 0 methods · 3 components · 1 view.**

- **T0 (no mutation):** fit-framing pass — PDS data is the spine (own/edit/cook a Recipe collection; the
  community fork is one ingestion path into it). The one new factor: each forked recipe carries + the app
  **displays** its *individual* upstream source. Good fit; advisory only.
- **T1 — archetype `do-led`** (building/owning the cookbook is the value; browse-and-fork is the ingestion
  affordance — the #15 / #8 shape).
- **`a1`** (T2) — verbatim co-spec intent: "a community cookbook where I fork recipes other people published —
  keeping a credit to the original author — edit them, write my own, and browse my cookbook with each forked
  recipe showing who it came from."
- **T3 / T3.5 — `a1` broken down (`card:answer-fanout`) into three requirements:**
  - **`r1` `do-data`** — "fork community recipes into my cookbook, **crediting the source**" (the #15 fork
    affordance; data substrate, user actor — but now *capturing* the individual upstream source onto the copy;
    backed by the `origin:community` type, **not** a method). **This is where per-record provenance is
    written — blocked.**
  - **`r2` `do-data`** — "write, edit, and delete my own recipes" (the owned-editable / mixed-origin proof — a
    forked recipe is editable and keeps its credit; a from-scratch recipe carries no credit).
  - **`r3` `read`** — "browse my cookbook, **seeing who each forked recipe came from**" (direct read of the owned
    collection). **The display that makes provenance load-bearing — blocked on the missing slot.**
- **Data-modeling sub-flow → `dt-recipe`** (`Recipe`): T7 `cardinality:"collection"`; T8 name `Recipe`; T13
  `topology:"single-writer"` (no T14 — single-writer doesn't merge); **T17 `origin:{ kind:"community", source:{
  name:"community recipes" } }`** — `ref` absent (co-spec names no concrete recipe-lexicon NSID; the kind value
  carries the distinctness, as #8/#14/#15 left `ref` absent). Fields (T9, all co-spec-named, all Green):
  `title:text!`, `ingredients:text!`, `steps:text!`, `servings:number?`.
  - **🟥 BLOCKED at T9 → DQ-41:** the per-record **credit / source** field (the upstream recipe's AT-URI + its
    author's DID/handle, captured at fork, displayed on the recipe) has **no field kind that cleanly fits** — a
    DQ-22 `reference`'s `refTarget` is an *app* dataType id (not a peer's same-lexicon record) and carries no
    author identity, and the **author DID/handle has no existing field kind** (not `reference`, not
    `external-id`, not plain `text` without losing the structural meaning). **Confirmed at T17:** the `origin`
    sub-object is **type-level only** (it names the source *class* for the whole collection — `kind:"community"`
    — not the individual record each copy came from), so it cannot hold per-record provenance either. Whether
    the slot is a framework-reserved provenance facet (auto-adding a reserved field, the #2 system-id path),
    an ordinary user field (the DQ-22 reference path), or a marked hybrid is **the Red** — queued, not invented.
- **T15 — one component per requirement** (no do-ui input folding). **T12 realizations:**
  - **`c-community-import`** — binds `r1`+`dt-recipe`; `componentType:"open"`, **accepted as terminal** (the #15
    `c-community-import` / #14 `c-generate` / #3 `c-timer` fork-picker pattern — no closed `componentType` covers
    a community browse-and-fork). The browse is the **fork picker, not a standing `read-appview`** (#15 honesty
    line 3 carried forward). Open ⇒ no `origin`. **🟥 Its fork-with-attribution-captured step is blocked** — it
    has nowhere to write the per-record source (DQ-41).
  - **`c-recipe-form`** — binds `r2`+`dt-recipe`; `componentType:"form"`, `origin:"first-party"`. Editing a
    forked recipe here is the ownership / mixed-origin proof; it does **not** clear the credit. Green.
  - **`c-recipe-list`** — binds `r3`+`dt-recipe`; `componentType:"list"`/`detail`, `origin:"first-party"`.
    Direct read of the owned cookbook. **🟥 Its per-recipe-attribution render is blocked** — it cannot render a
    credit that is not modeled (DQ-41). The component is otherwise Green (it lists the owned recipes).
- **View — `v-cookbook` (`view:single`)** holds `c-community-import`, `c-recipe-list`, `c-recipe-form`. No
  view-to-view nav co-spec-required → no chrome (T10 not triggered), no `parameterizes` edge. Green.

**All THREE honesty lines held:**
1. **Per-record provenance ≠ type-level `origin` (the headline).** `dt-recipe.origin = {kind:"community",
   source:{name:"community recipes"}}` says *this collection forks from the community* (the source **class**) —
   it does **not** name *which specific upstream recipe, by which author* each copy came from (the **instance**).
   The run did **not** wave the gap away with "`origin` already covers it"; the legitimate Red is the
   **per-record** slot the type-level mark cannot provide.
2. **Provenance is a stored snapshot, not a live read.** The credit is captured at fork time (an AT-URI + author
   DID stamped on the owned copy); the *content* shown is the owned editable copy (the #15 ownership line), and
   only the *attribution* names the origin — it may dangle if the source is later edited/deleted while the fork
   stands. The run did **not** reach for a `read-appview` re-fetch of the source recipe.
3. **Provenance (attributional) ≠ DQ-22 reference (functional).** DQ-22's `Place` reference is a *functional*
   pointer the review *is about* (resolved to *show place data*); provenance is *historical/attributional*
   (*where my copy came from*; may dangle, app still works). The run did **not** silently collapse provenance
   into "just a DQ-22 reference" — it surfaced the **author-DID gap** (no existing kind cleanly carries a
   DID/handle) and the attribution-vs-function distinction as part of the queued Red.

The latent micro-Reds the co-spec steers clear of (type-level-`origin`-already-covers-it, live-read-of-source,
re-sync/dedup = #18, generalize-to-seeded/generated-now) were **held, not opened** — none invented, none
separately queued; the single legitimate Red is the per-record provenance slot.

**First-run blocked branch (now resolved):** the per-record provenance slot — the `dt-recipe` credit/source
field (T9), the attribution capture by `c-community-import`, and the attribution display by `c-recipe-list`.
Everything else was Green.

## Completion run (2026-06-27 — DQ-41 ratified + propagated)

DQ-41 resolved **Option A** (`notes/decisions.md` 2026-06-27): a non-manual `origin` may mark
`provenance:"per-record"`, which — like `mergeIdentity:"system-id"` auto-adding the reserved `{name:"id",
type:"id"}` field (#2) — **auto-adds a reserved `provenance`-kind field** the user does not author at T9. The
`provenance` field kind is a framework-owned composite `{ sourceUri: <at-uri>, author: <did> }` (the
`external-id`/DQ-25 dedicated-composite precedent), because no existing kind carries the pair. The completion
run authored the one unblocked slot over the first run's Green prefix and emitted the self-contained AppSpec.

**The unblocked slot, as authored:**

- `dt-recipe.origin = { kind:"community", source:{ name:"community recipes" }, provenance:"per-record" }` (the
  `provenance` follow-up added to #15's type-level origin via T17).
- The presence of `provenance:"per-record"` **auto-adds the reserved field** to `dt-recipe.fields[]`:
  `{ name:"importedFrom", type:"provenance", required:false }` — composite `{ sourceUri, author }`, reserved /
  not T9-selectable (the `id`/system-id parallel), `required:false` (mixed origin).
- `c-community-import` (`open`, terminal) **captures** `importedFrom` at fork time (a stored snapshot — AT-URI +
  author DID); `c-recipe-list` (`list`) **renders** the attribution ("forked from @author"). A from-scratch
  recipe written via `c-recipe-form` carries no `importedFrom` (mixed origin, `required:false`).

**Final graph (unchanged counts from the Green prefix — the slot fills inside `dt-recipe`):**
**1 answer · 3 requirements · 1 data type (+1 reserved `importedFrom` field) · 0 methods · 3 components · 1 view.**
Emitted: `examples/apps/17-recipe-fork-attribution.appspec.json`.

**All THREE honesty lines held — now satisfied, not deferred:**
1. **Per-record provenance ≠ type-level `origin`.** `origin.provenance:"per-record"` + the reserved `importedFrom`
   field hold the *instance* (which specific upstream recipe, by which author); `origin.kind:"community"` +
   `source.name` hold the *class* (which feed/NSID). The slot the type-level mark could not provide is now the
   distinct facet that does.
2. **`importedFrom` is a stored snapshot, not a live read.** Captured at fork time onto the owned editable copy; the
   *content* shown is the owned copy, only the *attribution* names the origin; the credit may **dangle** if the
   upstream is later edited/deleted while the fork stands. No `methods[]`, no `read-appview` re-fetch.
3. **Provenance (attributional) ≠ DQ-22 reference (functional).** `importedFrom` records *where my copy came from*
   (may dangle, app still works) — a dedicated composite carrying the author DID no existing kind cleanly
   holds — distinct from DQ-22's `reference` (the pointer a record *is about*, resolved to show target data).

**Coverage entered:** the new **per-record provenance / fork attribution** axis (first exercise) opened +
ticked, plus re-exercised incidentals: `arch:do-led`, `req:do-data`/`read`, `data:new-lexicon`,
`topology:single-writer`, `origin:community` (the value, #15), `card:answer-fanout`, open-`componentType`
terminal (`c-community-import`).

## Resume here

**`complete`** — completion run 2026-06-27 over the ratified, propagated DQ-41. The self-contained AppSpec is at
`examples/apps/17-recipe-fork-attribution.appspec.json`; coverage is entered (the new per-record provenance /
fork attribution axis, first exercise). `dt-recipe.origin.provenance = "per-record"` auto-adds the reserved
`{ name:"importedFrom", type:"provenance", required:false }` field. **#18 is now unblocked** — its re-sync dedup key
reuses this per-record provenance identity (DQ-42). **Next action:** run #18 (`apps/18-calendar-resync.md`),
expected to block on Red by design (prospective DQ-42).
