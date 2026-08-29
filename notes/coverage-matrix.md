# Coverage Matrix

The discipline behind the example-driven schema design. It does two jobs:

1. **Up front — a spec of the design space.** The axes below enumerate every dimension
   along which AppSpecs vary, and which the schema therefore must handle. This list *is*
   the requirements on the schema, written down.
2. **As you go — a coverage tracker.** Each worked example is tagged with the axis-values
   it exercises. When every value has ≥1 example behind it, the schema is *demonstrated*
   to span the space — not hoped to.

**Target is coverage of the axes, not the cartesian product.** Don't write one example
per combination. Write enough examples that (a) every axis-value is hit by ≥1 example,
and (b) each committed "interesting combination" (below) has an example.

**To pick the next example:** find an uncovered value, choose an app that hits it.

---

## Axes

### A1 — Requirement type (`req:*`)

What kind of help a requirement expresses. Framework-defined closed set. As of 2026-05-31 the
set is the four-way factoring of **actor × substrate** (decisions 2026-05-31, the four-category
refactor that superseded the inherited `know`/`do` cut).

| Value | Meaning |
|---|---|
| `req:show` | App displays non-data UI — static content (heading, paragraph, info box). Dataless. (User-facing label: "Display UI".) |
| `req:do-ui` | User interacts with non-data UI state (timer, calculator). Dataless at the requirement layer. (User-facing: "Interact with UI".) |
| `req:do-data` | User CRUDs data — create/update/delete on PDS records. Always data-bound. (User-facing: "Interact with Data".) |
| `req:read` | App reads and displays data (collections, detail, feed views). Always data-bound. (User-facing: "Get Data".) |

**Resolved (`navigate`) — 2026-05-27 (DQ-6).** `navigate` is **dropped** as a requirement type.
Movement between views is **view-level structure** (drill-down + chrome), tracked on the A5
view axis, not here. Closes the navigate half of OQ1.

**Resolved (`know`/`do` cut) — 2026-05-31 (four-category refactor).** The inherited `know`/`do`
cut is superseded by the four-way factoring above. Reads get their own type (`read`) with its
own data binding (the read-vs-write split this slot held open under OQ2); non-data UI
interactions get their own type (`do-ui`) instead of awkwardly riding `do` (closes OQ3). The
content-on-component rule (DQ-3) carries through `show`.

### A2 — App archetype (`arch:*`)

The app's dominant mode — which drives the onboarding first-question fork.

| Value | Meaning |
|---|---|
| `arch:do-led` | Transactional; primary value is an action (save recipes, log workouts). |
| `arch:know-led` | Directory/info; primary value is reading (a guide, a directory). |
| `arch:mixed` | Both modes carry real weight. |

Correlated with the requirement-type mix but distinct: archetype is the *dominant mode /
entry path*, requirement type is *per-requirement*. A do-led app still has know
requirements (e.g. "view my saved recipes").

### A3 — Component origin (`origin:*`)

Where a component comes from. The open/extensible vocabulary layer.

| Value | Meaning |
|---|---|
| `origin:inlay` | A component referenced by `inlayComponentRef` (the open community register — an Inlay component authored by anyone, selected by AT-URI). Includes what was formerly called a "community template" (collapsed in, DQ-35). |
| `origin:first-party` | A framework primitive (`componentType`, closed-top). A broadly-useful Inlay component can graduate into this set (promotion pathway). |

**Two values only (collapsed 2026-06-21, DQ-35).** The former third value `origin:community-template`
was a phantom — a "community template" *is* an Inlay component referenced by `inlayComponentRef`, so it
collapses into `inlay`, and the component `provenance` slot (DQ-33) is removed with it. This maps the two
component registers (DQ-7): the **open community register** (`inlayComponentRef` ⇒ `inlay`) and the
**curated framework register** (`componentType` ⇒ `first-party`), with the promotion pathway between them.

**Derived from the realization (DQ-7, 2026-05-27):** a framework `componentType` ⇒ `first-party`;
an `inlayComponentRef` ⇒ `inlay`. `origin` is stored for this axis but *determined* by the component's
realization slot, not authored independently.

**NB (DQ-33's surviving half):** a *local* display derivation over a component's own bound data (a streak
count over the user's `CheckIn`s) is component-internal — no method, `served` unset (meta-pattern),
distinct from `served:"computed"`. First `origin:inlay` display-component exercise: **#7's
`c-streak-calendar`** (reframed from community-template by the DQ-35 collapse).

### A4 — Data binding (`data:*`)

How (and whether) a requirement/component is backed by a data type.

| Value | Meaning |
|---|---|
| `data:existing-lexicon` | Binds an existing published lexicon. |
| `data:new-lexicon` | Binds a new lexicon authored within the wizard. |
| `data:dataless` | No data type at all — static content, pure navigation. |

### A5 — View structure (`view:*`)

How many views the app has and whether navigation between them is modeled.

| Value | Meaning |
|---|---|
| `view:single` | The app is one view. |
| `view:multi` | Multiple views, no explicit navigation modeled between them. |
| `view:multi-nav` | Multiple views with navigation between them — **view-level structure** (DQ-6). Subdivides into **drill-down** (data-determined: a collection's item-selection opens a detail view) and **chrome** (fixed destinations: menu / forward-back / direct link). |

Navigation is view-level structure (DQ-6, 2026-05-27) — this axis is where it lives, realized by a
nav component (DQ-7). Track the two `view:multi-nav` variants separately: **drill-down** and **chrome**.

**`parameterizes` edge species (not an A5 box — edge-level, tracked here for completeness).** The
generalized `parameterizes` edge (2026-06-07) has two species: **view-target** (drill-down — under
`view:multi-nav` above; #1/#3/#6) and **component-target** (a `do-ui` input feeding an in-place sibling
read; nothing navigates, no extra view). The component-target species is **first genuinely exercised by
#6** (`c-place-search → c-place-results`, search-before-create) — it was the #5 debt (#5 collapsed to one
integrated component and never drew the edge). Both species are now covered. **#9 re-exercises both:**
component-target (`c-media-search → c-media-results`, search owned media) and view-target
(`c-media-results → v-media-detail`, drill into a media's aggregated ratings; `c-recommendations`
also view-targets `v-media-detail`). **#21 walks the component-target species through the wizard flow
itself** (T11 species B's first in-flow exercise, 2026-08-15: `c-handle-picker → c-feed`, the
two-component authoring of the #5 app); the species' committed coverage ownership **stays with #6** —
#21 does not discharge that debt — and the edge ends #21's session as the DQ-57 group's internal wiring.

### A6 — Linkage cardinality (`card:*`)

The multiplicity shapes across the column links. Structural — it *emerges* from how an
app decomposes, rather than being a label you attach. `declarative-framework.md` calls
multiplicity "the central design problem."

| Value | Meaning |
|---|---|
| `card:one-to-one` | Baseline — each requirement → one component, each component → one view. |
| `card:answer-fanout` | One free-text answer producing multiple requirements. |
| `card:answer-zero` | A free-text answer producing no requirement (not a requirement, or a stopping point). |
| `card:req-fanout` | One requirement served by multiple components. |
| `card:req-fanin` | Multiple requirements fulfilled by one component. |
| `card:component-reuse` | One component appearing in multiple views. |
| `card:multi-datatype` | One requirement bound to multiple data types. |
| `card:zero-datatype` | A requirement with zero data types. |

### A7 — Data topology (`topology:*`)

How a data type's records are owned and merged across users. Distinct from A4: A4 is *what*
the data is (which lexicon), A7 is *how it is distributed*. ATProto repos are single-writer,
so "shared" data is always reconstructed by merging repos. Per DQ-8/DQ-12 (2026-05-28),
write/ownership topology lives **on each data type**, not at the app level — an example covers a
per-type A7 value when at least one of its data types carries that value; a mixed-topology app covers
multiple. **Exception (DQ-21, 2026-06-08):** owned `appview` aggregation is **not** a per-type
topology value — it is read-side infra, marked **per-query** on `methods[].served:"appview"`; the
records aggregated are themselves `single-writer`. So `topology:appview` ticks on the **presence of an
appview-served method**, not a data type's topology. **NB (DQ-67, 2026-08-28):** an appview
method may carry a caller-relative `scope` ("only records whose author is in the caller's own
Follow list" — #22); a scoped aggregation ticks this same box — the axis does **not**
distinguish a caller-scoped aggregation from a full one (every DQ-67 option shared this;
noted, no sub-value opened).

| Value | Meaning |
|---|---|
| `topology:single-writer` | Each user reads and writes only their own repo. |
| `topology:multi-writer-merge` | Fixed, known set of participants; each writes their own repo; clients merge the events (no appview). |
| `topology:appview` | Open or large membership; owned records (each `single-writer`) merged server-side via an **owned appview**, marked per-query as `methods[].served:"appview"` (DQ-21). Ticks on an appview-served method, not a type topology. |
| `topology:read-appview` | The app reads an existing **external** public appview (e.g. displays Bluesky posts) rather than owning the data. A per-type provenance value — distinct from owned `appview`. |

### A8 — Data origin (`origin:*`)

Where an **owned** data type's records come from (DQ-30 / OQ6, 2026-06-14). Distinct from A4 (which
lexicon) and A7 (write ownership): A8 is *how the records got into the owned, editable collection*. Lives
on `dataTypes[].origin` (absent ⇒ the unmarked manual default). Meaningful only on owned types
(`source:"new"`) — live-external data is `read-appview` (A7), not an origin.

| Value | Meaning |
|---|---|
| `origin:manual` | Records are hand-authored by the user. The **unmarked default** — `origin` absent (every prior data app: groceries, reviews, ratings). |
| `origin:seeded` | Records are **seeded from one external source** into this owned, editable collection (`origin:{kind:"seeded", source:{name, ref?}}`), alongside manual entry. The seed/owned sibling of `read-appview`. Set by T17. |
| `origin:generated` | Records are **generated by an engine** into this owned, editable collection (`origin:{kind:"generated", source:{name, ref?}}`; `ref` = engine DID, absent ⇒ first-party built-in generator). The materialized-into-owned sibling of `served:"computed"` — generated cards are owned/editable (the edit sticks), **not** a method (recomputed-on-read). Set by T17. |

**Closed-bottom as of DQ-38 (2026-06-26).** `kind:"generated"` (engine-as-source — `source.ref` = engine
DID, absent ⇒ first-party generator) and `kind:"community"` (forked-into-owned from the open peer network —
`source.ref` = the lexicon NSID peers publish) are now **resolved at the schema level**: each is a distinct
`origin.kind` reusing the same `source:{name, ref?}` sub-object — the materialized-into-owned siblings of
`served:"computed"` and `served:"appview"` respectively (as `seeded` is the sibling of `read-appview`).
**`generated` exercised by #14** (AI flashcard deck, run 2026-06-26); **`community` exercised by #15**
(community cookbook, run 2026-06-26) — **A8's open bottom is now CLOSED** (`manual` / `seeded` / `generated` /
`community` all exercised). **Per-record provenance / attribution is now resolved** (DQ-41, 2026-06-27 — see the
**A8-provenance** sub-axis below; #17). **Re-sync / refresh is resolved** (DQ-42/DQ-43, 2026-06-28 — see the
**A8-resync** + **conflict-review** axes below; #18). **Subscriptions / notifications are resolved OUT OF
DECLARATIVE SCOPE** (DQ-44, 2026-07-03 — the client-realizable-floor boundary; #19 retired `out-of-scope`, **no
axis opened**) — **OQ7 is closed end to end.** First A8 exercise: **#8's `dt-event`**
(`origin:seeded`).

### A8-corpus — Origin corpus (write-side `derivesFrom`)

A sub-axis opened by **DQ-40 (2026-06-26)**, A8-adjacent: when a **non-manual** origin's records are produced
**from one or more of the app's own data types**, the corpus dependency is declared on
`dataTypes[].origin.derivesFrom: [dataTypeId]` — the **write-side analog of `methods[].derivesFrom`** (DQ-28,
the read-side computed corpus). A **static, type-level** declaration (the owned types the ingestion reads),
distinct from a per-call `input` (a runtime prompt) and from **per-record provenance** (which record came from
which source — OQ7-deferred). **No `parameterizes` edge** (the engine reads the corpus server-side; access is
implementation). It is a **structural edge** between two declared nodes — delete the corpus type and the
ingestion breaks — which is why it is in the spec while a runtime prompt is not. Lives on `origin` (the corpus
is intrinsic to *that* non-manual origin — DQ-31 placement). Authored **general to all non-manual kinds**;
exercised here on `generated`.

| Value | Meaning |
|---|---|
| `origin-corpus:none` | The non-manual origin reads **no** owned data type (`origin.derivesFrom` absent). The default for `seeded`/`generated`/`community` whose ingestion reads only an external source / runtime prompt (#8 `dt-event`, #14 `dt-card`, #15 `dt-recipe` — all `derivesFrom`-absent). |
| `origin-corpus:derivesFrom` | The non-manual origin **reads one or more owned data types** as its generation/ingestion corpus (`origin.derivesFrom: [dataTypeId]`). **First exercise: #16's `dt-card.origin.derivesFrom = ["dt-note"]`** — flashcards generated *from* the user's own notes. The write-side sibling of #9's read-side `getRecommendations.derivesFrom`. |

### A8-provenance — Per-record provenance / fork attribution (`provenance:per-record`)

A sub-axis opened by **DQ-41 (2026-06-27)**, A8-adjacent: when each record of a **non-manual** origin must
carry *which individual upstream record* it came from (distinct from the **type-level** `origin`, which names
only the source *class* — the feed/engine/NSID the collection draws from), the origin marks
`dataTypes[].origin.provenance: "per-record"`, which **auto-adds a reserved `provenance`-kind field**
(`{ name:"_source", type:"provenance", required:false }`; composite `{ sourceUri: <at-uri>, author: <did> }`)
the user does **not** author at T9 — the **write-side identity analog of `mergeIdentity:"system-id"`** (#2:
system-id is the reserved cross-user reconciliation identity for merge; provenance is the reserved
source-temporal reconciliation identity — attribution now, the #18 re-sync dedup key later). Reserved /
not T9-selectable (the `id` parallel); `required:false` ⇒ **mixed origin** (a forked/seeded/generated record
carries it, a manually-added record in the same collection carries none — DQ-30's "no per-record mark for the
origin *kind*" still holds; **attribution** is the different thing that needs the mark). A **stored snapshot**
captured at fork/seed/generate, **not** a live link (may dangle if the source changes while the owned copy
stands — #15 ownership); **attributional**, distinct from DQ-22's **functional** `reference`. Authored **general
to all non-manual kinds** (`seeded` = which upstream record · `generated` = which engine run · `community` =
which peer record); exercised here on `community`.

| Value | Meaning |
|---|---|
| `provenance:none` | The non-manual origin records **no** per-record source (`origin.provenance` absent). The default for `seeded`/`generated`/`community` whose records carry no individual attribution (#8 `dt-event`, #14 `dt-card`, #15 `dt-recipe`, #16 `dt-card` — all `provenance`-absent). |
| `provenance:per-record` | Each record records its **individual upstream source** via the reserved `_source` `provenance`-kind field (`origin.provenance:"per-record"`). **First exercise: #17's `dt-recipe.origin.provenance = "per-record"`** — each forked recipe credits the individual upstream recipe (AT-URI) + its author (DID), displayed as "forked from @author"; a from-scratch recipe in the same collection carries none. The write-side reconciliation-identity sibling of `mergeIdentity:"system-id"`; supplies the per-record identity **#18's re-sync dedup key reuses** (DQ-42). |

### A8-resync — Recurring origin / re-sync (`origin-resync:recurring`)

A new axis opened by **DQ-42 (2026-06-28)**, A8-adjacent: when a **non-manual** origin **re-pulls over time**
(rather than the one-time `seeded`/`generated`/`community` import the A8 values model), the origin marks
`dataTypes[].origin.refresh: "recurring"` (default/absent `"once"`), reconciles a re-pull against
already-imported records by **implicit dedup** on the reserved `_source` provenance field (DQ-41 — no separate
`syncKey` slot: `refresh:"recurring"` + `provenance:"per-record"` ⇒ dedup on `_source`), and declares a
**three-valued, per-record edit-precedence** policy `origin.onConflict: "keep-user-edit" | "prefer-source" |
"ask-user"`. Per-record enforcement **auto-adds a reserved `_userEdited` (`yes-no`) field** (the id/`_source`
reserved-field pattern): untouched records take source updates silently, edited records get the policy. The
**cadence** (interval/schedule/fetch), the dedup **match**, and the **which-fields-differ** diff are all
implementation (honesty lines). **Source-temporal** dedup (one writer, the source over time) — **not** #2's
multi-writer-merge (concurrent cross-user peers); the type stays `single-writer`. Authored **general to all
non-manual kinds** (a `seeded` feed re-pulls, a `generated` engine could re-run, a `community` source could
re-fork); exercised here on `seeded`. The `onConflict:"ask-user"` value is the **bridge** into the conflict-review
axis below.

| Value | Meaning |
|---|---|
| `origin-resync:once` | The non-manual origin is a **one-time** import (`origin.refresh` absent/`"once"`). The default for every prior origin (#8 `dt-event` seeded once, #14/#15/#16/#17 — all `refresh`-absent). |
| `origin-resync:recurring` | The non-manual origin **re-pulls over time** (`origin.refresh:"recurring"`), deduping implicitly on the reserved `_source` field and enforcing a three-valued per-record `origin.onConflict` policy (auto-adds the reserved `_userEdited` `yes-no` field). **First exercise: #18's `dt-event`** — `origin = {kind:"seeded", source:{name:"external event source"}, provenance:"per-record", refresh:"recurring", onConflict:"ask-user"}`; the `ask-user` value bridges into the conflict-review flow below. Closes the refresh/re-sync sliver of OQ7. |

### Conflict-review — machine-proposes / user-reviews over owned data (`conflict-review`)

A new axis opened by **DQ-43 (2026-06-28, ratified in co-spec review)**: when a recurring re-pull finds the source
changed a *user-edited* record, the change is set aside as a persisted **proposed-update** record and the user
resolves it **per field** (keep mine / take theirs). Two general constructs carry it: a **`record-snapshot`** field
type (an embedded *derived partial* of another owned type — a subset of its editable fields, each optional —
holding "the incoming version of another record"; distinct from `reference`'s pointer) and a **reconcile-`form`**
realization (`componentType:"form"` + `componentConfig:{ mode:"reconcile", snapshotField }` — binds the
proposed-update only, edits the record it *references*, renders each field as a two-candidate choice). The conflict
is modeled as **data + UI + action**; the field-diff, the apply-on-submit, and the proposal-clear are
implementation (meta-pattern). A **stored snapshot**, not a live re-fetch (#17 line); resolution is **manual per
field**, distinct from multi-writer-merge's automatic tombstone rule (#2 — single-writer; the "other writer" is the
*source over time*). The constructs were authored-ahead; **#18 exercised them** once its re-sync trigger
(`origin.onConflict:"ask-user"`, DQ-42) ratified (2026-06-28). **Ticked at the #18 completion run.**

| Value | Meaning |
|---|---|
| `conflict-review` | A proposed-update record (a `record-snapshot` of the target's incoming fields + a `reference` to it) + a reconcile-`form` resolver presenting per-field your/theirs choices. **First exercise: #18's `dt-pending-update` + `c-conflict-resolver`** (DQ-43). |

### Composite — slot-contract binding (`composite:slot-contract`)

A new axis opened by **DQ-49 (2026-07-04, resolves OQ8)**: a component realized by a community **composite**
definition — an `inlayComponentRef` whose referenced definition declares a **slot contract** (named holes the
builder must fill) — with the builder's fills recorded in **`components[].bindings.slots`**: **component-shaped**
fills (`{ componentIds: [...] }` — ordered ids from `components[]`, the same flat ordering views use; the
**definition decides arity** and may constrain fills, enforced by the three-rung ladder over **declared facts**
only) and **value-shaped** fills (`{ value: ... }` — supplied plain values; **contract fills**, distinct in kind
from DQ-46's freestanding content). **Thin-reference resolution confirmed** (DQ-19/DQ-33 — the definition drives
the T12 slot-filling dialog live at authoring and is never inlined). **Bookkeeping:** slotted children stay
first-class in `components[]` with all their own bindings and **leave the view's `componentIds`** (now the
page's *top level* only — the composite represents them; sitting in a slot counts as **placed** at T19's gate).
**Linkage:** the composite binds **only its own requirement**; children keep theirs. Composite ≠ layout (the
OQ8 honesty line): the unit earns in-spec status by integrated behavior of its own, never semantics-free
grouping. In-wizard authoring of composite definitions stays out of scope (the wizard selects and binds).

| Value | Meaning |
|---|---|
| `composite:slot-contract` | A composite component: `inlayComponentRef` to a slot-contract definition + `bindings.slots` fills (component-shaped and/or value-shaped). **First exercise: #20's `c-tabs`** — a community tabs definition; two value-shaped label slots (`"Chores"`/`"Groceries"`) + two component-shaped panel slots, each an ordered pair (checklist + add-form); binds only `r7` (the tab-switching `do-ui`); the four slotted children left `v-hub`'s top level. |

### Evolution — combine components / component group (`evolution:combine-group`)

A new axis opened by **DQ-57 (2026-08-15, settles the merge sliver of OQ-flow-4)** — the matrix's first
*session-evolution* construct: merging two already-realized, already-placed components is the **fourth
out-of-loop user event** ("combine components" — alongside "new line of thought", "generate", and DQ-52's
revisit event) and it **composes, never fuses**. The user points at two placed components; the engine mints a
first-party **`componentType:"group"`** — a framework-defined container with one ordered **`children`** slot on
the DQ-49 `bindings.slots` surface (the curated-composite pathway's first occupant; no published definition, no
fetch), meaning exactly "one placeable unit; children render in order" (no layout language — the same flat
ordering views use). Children stay first-class in `components[]` with all their own realizations, bindings, and
requirement traces; an internal `parameterizes` edge survives intact; the group takes the earlier child's view
position and both children leave the view's `componentIds` (slot placement counts as placed at T19 — the DQ-49
clause extended). The group **binds no requirement** (a pure display grouping has no behavior to trace — the
principled exception to the linkage chain's behavior guarantee). The event is **not answer-borne** (`answers[]`
untouched); **no T12 re-ask** fires (nothing about the children changed); merge **never** produces an `open`
compound — that shape stays a formation-time choice only (T15's one-integrated arm, #5's path); `group` is
**event-minted only**, never offered on T12's menu. The split/un-join counterpart stays parked.

| Value | Meaning |
|---|---|
| `evolution:combine-group` | Two placed components wrapped in an event-minted `group` (`componentType:"group"` + `bindings.slots.children`), the group alone representing them on the view. **First exercise: #21's `c-feed-viewer`** — the combine event over `c-handle-picker` (open `do-ui` input) + `c-feed` (`list` over `dt-post`), their component-target `parameterizes` wire surviving as internal wiring; the emitted document is a **second legitimate realization** of the #5 app (richer than #5's single open compound — the list's derived rendering is kept, by the ruling's design). |

### Display — heterogeneous union (`display:union`)

Tracked here for completeness (a component-render capability, not a data axis). A `read` component that
merges **several owned data types** into **one shared-facet surface** via
`components[].bindings.union: { memberTypeIds, renderBy }` (DQ-31, 2026-06-14) — a **display-time** merge
of the user's own collections, distinct from `served:"appview"` aggregation (no cross-repo) and
`served:"computed"` derivation (no new values). The member set is **closed** (the price of typed per-kind
fields); open-endedness lives in a generic catch-all member + the tag taxonomy. First (and only) exercise:
**#8's `c-calendar`** (a calendar over `Event | Deadline | TicketRelease | Todo | Note`, `renderBy:"date"`).

### Cardinality — singleton (`cardinality:singleton`)

Tracked here for completeness (a per-data-type attribute, `dataTypes[].cardinality`). A `singleton` is a
single, per-user record — the canonical settings/preferences case (DQ-32, 2026-06-14): settings are
ordinary single-writer singleton data, **no bespoke construct**. First exercise: **#8's `dt-settings`**
(`{ defaultView, visibleInterests }`); all prior emitted data types are `collection`.

---

## Cross-cutting concern — provenance

Not an axis. **Component provenance was removed (2026-06-21, DQ-35)** — the open register is just an
AT-URI, nothing to track. The only `provenance` slot left in the schema is on a *computed method* (DQ-26),
which is itself **DEFERRED for separate review** (see A3 / the #9 ledger row).

---

## Interesting combinations (committed stress targets)

Cells where two axes interact in a way that stresses the schema. Each needs an example.

- [x] **referenced computed engine (`methods[].servedBy`) + `card:req-fanin`** — engine provenance and
      multiplicity together. _(#9 — the recommendation engine is `served:"computed"` + `servedBy:<DID>` (a
      referenced external ATProto service, DQ-26 re-resolved 2026-06-22), and `c-media-detail` fans in the
      media-info display + r2 aggregated-ratings read. Was the `origin:community-template + req-fanin`
      combo; reframed by the DQ-26 callable-service model.)_
- [x] `view:multi-nav` (chrome) — a real chrome-navigation app (menu / forward-back across fixed
      views): the case that exercises nav-as-view-structure + the chrome realization (DQ-6/DQ-7).
      Drill-down `view:multi-nav` is covered by #1 (grocery list). _(#11 Multi-page personal site — three
      fixed views joined by a `c-nav` **menu** (`componentType:"menu"`, `bindings.nav.navControlType:"menu"`,
      `items:[Home/About/Links]`, `landingViewId:"v-home"`), dataless, destinations fixed and authored (no
      data type / no `parameterizes`). Exercises the **menu** branch of the DQ-37 chrome config. #12 Guided
      walkthrough — four fixed views joined by a `c-nav` **forward-back** sequence (`componentType:"forward-
      back"`, `navControlType:"forward-back"`, `pageOrder:[v-step1..v-step4]`, `landingViewId:"v-step1"`),
      dataless, Next/Back over the fixed authored sequence — the **forward-back** branch of the DQ-37 chrome
      config, the sibling of #11's menu. #13 Product landing microsite — three fixed views joined by a `c-nav`
      **direct** set of links (`componentType:"direct"`, `navControlType:"direct"`, asymmetric `links[]`:
      Home→{Features,Pricing}, Features→{Pricing,Home}, Pricing→{Home}, `landingViewId:"v-home"`), dataless,
      movement by clicking a specific authored view→view link — the **direct** branch of the DQ-37 chrome
      config, the third sibling. **All three nav subtypes (menu / forward-back / direct) are now exercised —
      the nav family is complete; no nav subtype remains un-exercised.**)_
- [x] `arch:know-led` + `data:dataless` + `card:zero-datatype` — the static-content
      know-led app; tests the "first question commits to a paradigm" tension and the zero case.
      _(#4 Static info page.)_
- [x] `data:new-lexicon`, hand-authored — confirm a spec defining a new lexicon is
      self-contained (the valid-AppSpec test). _(#1 Grocery list — single-user.)_

---

## Examples ledger

Row per worked example; cells list the axis-values it exercises. Empty until the first
example lands in `examples/`.

| Example | req | arch | origin | data | view | card | topology |
|---|---|---|---|---|---|---|---|
| #4 Static info page | `show` | `know-led` | `first-party` | `dataless` | `single` | `zero-datatype`, `answer-zero`, `one-to-one` | — |
| #1 Grocery list (single user) | `do-data`, `read` | `do-led` | `first-party` | `new-lexicon` | `multi-nav` (drill-down) | `answer-fanout` | `single-writer` |
| #2 Grocery list (shared) | `do-data`, `read` | `do-led` | `first-party` | `new-lexicon` | `multi-nav` (drill-down) | `answer-fanout`, `req-fanin` | `multi-writer-merge` |
| #3 Meditation timer (single user) | `do-ui`, `do-data`, `read` | `do-led` | `first-party` | `new-lexicon` | `multi-nav` (drill-down) | `answer-fanout`, `answer-zero`, `req-fanin` | `single-writer` |
| #5 Bluesky feed viewer | `do-ui`, `read` | `know-led` | — (single `open` component, no origin) | `existing-lexicon` | `single` | `req-fanin` | `read-appview` |
| #6 Public reviews board | `do-data`, `do-ui`, `read` | `mixed` | `first-party` (list/form; `c-place-detail` + `c-place-search` are `open`, no origin) | `new-lexicon` | `multi-nav` (drill-down) | `multi-datatype`, `req-fanin`, `answer-fanout` | `appview`, `single-writer` |
| #9 Media ratings + recommendations | `do-data`, `do-ui`, `read` | `mixed` | `first-party` (list components; the computed recommendation **method** is `served:"computed"` + **`servedBy:<DID>`** — a referenced external engine service, not a display component, DQ-26 re-resolved 2026-06-22; `c-rate-media`/`c-media-search`/`c-media-detail` are `open`, no origin) | `existing-lexicon` (follows), `new-lexicon` (Rating, Media) | `multi-nav` (drill-down) | `req-fanin`, `multi-datatype`, `answer-fanout`, `zero-datatype` | `single-writer`, `read-appview`, `appview` |
| #8 IRL-interests calendar | `do-data`, `read` | `do-led` | `first-party` (all eight components: seven forms + the `c-calendar` `list` union render) | `new-lexicon` (all seven types `source:new`) | `single` | `req-fanout` (r3 → five per-kind add-forms), `req-fanin` (`c-interest-form` binds r1+r2), `answer-fanout` (a4 → r4+r5) | `single-writer` (all seven types) · A8 `origin:seeded` (`dt-event`) · `display:union` (`c-calendar`) · `cardinality:singleton` (`dt-settings`) |
| #7 Habit tracker (Inlay streak-calendar) | `do-data`, `read`, `show` | `do-led` | `first-party` (`c-habit-list` list, `c-header` text/reused, `c-checkin-form` form); **`inlay`** on the two **DISPLAY** components `c-streak-calendar` + `c-streak-calendar-one` (`inlayComponentRef`; streak derived component-internal, no method, `served` unset — DQ-33's surviving half; reframed from community-template by the DQ-35 collapse, no provenance) | `new-lexicon` (`dt-habit`, `dt-checkin` both `source:new`) | `multi-nav` (drill-down: `c-habit-list` → `v-per-habit` via `parameterizes` view-target, parameterized by selected habit) | `answer-fanout` (a1 → r1+r5), **`component-reuse`** (`c-header` in both views) | `single-writer` (both types) |
| #10 Audience-split profile | `do-data`, `read` | `mixed` | `first-party` (`c-profile-display` detail/reused, `c-profile-edit` form) | `new-lexicon` (`dt-profile` `source:new`, `cardinality:singleton`) | **`multi`** (`v-owner` + `v-public` of one profile, **no nav edge** — audience implied by topology + requirement-actor, DQ-34/DQ-36) | **`component-reuse`** (`c-profile-display` in both views), `one-to-one` | `single-writer` (`dt-profile`) |
| #11 Multi-page personal site | `show` | `know-led` | `first-party` (`c-home`/`c-about`/`c-links` content via `contentNodes[]`; `c-nav` `componentType:"menu"`) | `dataless` (no data types, no topology) | **`multi-nav` (chrome)** — three fixed views (`v-home`/`v-about`/`v-links`) joined by the `c-nav` **menu** (`navControlType:"menu"`, `items:[Home/About/Links]`, `landingViewId:"v-home"`, `menuVisibleOn` omitted ⇒ all views; DQ-37). Destinations **fixed and authored**, not data-selected — no `parameterizes`. **menu** branch only; forward-back/direct authored-ahead, not exercised. | `component-reuse` (`c-nav` in all three views), `zero-datatype`, `one-to-one` | — |
| #12 Guided walkthrough / slideshow | `show` | `know-led` | `first-party` (`c-step1`..`c-step4` content via `contentNodes[]`; `c-nav` `componentType:"forward-back"`) | `dataless` (no data types, no topology) | **`multi-nav` (chrome — `forward-back`)** — four fixed views (`v-step1`..`v-step4`) joined by the `c-nav` **forward-back** sequence (`navControlType:"forward-back"`, `pageOrder:[v-step1..v-step4]`, `landingViewId:"v-step1"`, `prevLabel`/`nextLabel` omitted ⇒ Back/Next; DQ-37). Movement is Next/Back over the **fixed authored sequence**, not data-selected — no `parameterizes`. The **forward-back** sibling of #11's menu; **direct** still authored-ahead, not exercised. | `component-reuse` (`c-nav` in all four views), `zero-datatype`, `one-to-one`, `answer-fanout` (a1 → r1..r4) | — |
| #13 Product landing microsite (direct cross-links) | `show` | `know-led` | `first-party` (`c-home`/`c-features`/`c-pricing` content via `contentNodes[]`; `c-nav` `componentType:"direct"`) | `dataless` (no data types, no topology) | **`multi-nav` (chrome — `direct`)** — three fixed views (`v-home`/`v-features`/`v-pricing`) joined by the `c-nav` **direct** link set (`navControlType:"direct"`, asymmetric `links[]`: Home→{Features,Pricing}, Features→{Pricing,Home}, Pricing→{Home}, `landingViewId:"v-home"`; DQ-37). Movement is by clicking a **specific authored view→view link**, not data-selected — no `parameterizes`; and the graph is **asymmetric / contextual** (per `fromViewId`), NOT a uniform menu bar (else it's #11's menu). The **direct** sibling of #11's menu / #12's forward-back — completes the nav family. | `component-reuse` (`c-nav` in all three views), `zero-datatype`, `one-to-one`, `answer-fanout` (a1 → r1/r2/r3) | — |
| #14 AI flashcard deck (generated origin) | `do-data`, `read` | `do-led` | `first-party` (`c-card-form` form, `c-card-list` list); `c-generate` is **`open`** (no origin — the generate-trigger affordance, the #3 `c-timer` pattern; binds `dt-card`, carries no engine logic) | `new-lexicon` (`dt-card` `source:new`) | `single` (one owned type, one view; no nav, no `parameterizes`) | `answer-fanout` (a1 → r1/r2/r3) | `single-writer` (`dt-card`) · A8 **`origin:generated`** (`dt-card.origin = {kind:"generated", source:{name:"AI flashcard generator"}}`, `ref` absent ⇒ first-party generator — engine-as-source, materialized-into-owned sibling of `served:"computed"`; **no `methods[]`**, topic is runtime). A8 bottom half-closed (`community` = #15). |
| #15 Community cookbook (community origin) | `do-data`, `read` | `do-led` | `first-party` (`c-recipe-form` form, `c-recipe-list` list); `c-community-import` is **`open`** (no origin — the fork-picker affordance, the #14 `c-generate` / #3 `c-timer` pattern; binds `dt-recipe`, carries no fork logic) | `new-lexicon` (`dt-recipe` `source:new`) | `single` (one owned type, one view; no nav, no `parameterizes`) | `answer-fanout` (a1 → r1/r2/r3) | `single-writer` (`dt-recipe`) · A8 **`origin:community`** (`dt-recipe.origin = {kind:"community", source:{name:"community recipes"}}`, `ref` absent — forked-into-owned from the open peer network, distinct `kind`; materialized-into-owned sibling of `served:"appview"`; **no `methods[]`**, no `served:"appview"`; browse = fork picker, not a standing `read-appview`). **A8 open bottom now CLOSED** (`manual`/`seeded`/`generated`/`community` all exercised). |
| #16 Notes-to-flashcards (generation reads owned data) | `do-data`, `read` | `do-led` | `first-party` (`c-note-form` form, `c-card-form` form, `c-card-list` list); `c-generate` is **`open`** (no origin — the generate-trigger affordance, the #14 `c-generate` / #3 `c-timer` pattern; binds `dt-card`, carries no engine logic) | `new-lexicon` (`dt-note` + `dt-card` both `source:new`) | `single` (two owned types, one view; no nav, no `parameterizes`) | `answer-fanout` (a1 → r1/r2/r3/r4) | `single-writer` (both types) · A8 `origin:generated` (`dt-card`, the *value* — #14) · **A8-corpus `origin-corpus:derivesFrom`** (`dt-card.origin.derivesFrom = ["dt-note"]` — the generation reads the owned `dt-note` corpus; write-side analog of `methods[].derivesFrom`, DQ-40; static, type-level, no `parameterizes`, no per-record back-link). `dt-note` is the manual owned corpus (no `origin`, `origin:manual`). |
| #17 Forked recipe with attribution (per-record provenance) | `do-data`, `read` | `do-led` | `first-party` (`c-recipe-form` form, `c-recipe-list` list); `c-community-import` is **`open`** (no origin — the fork-picker affordance, the #15 `c-community-import` / #14 `c-generate` / #3 `c-timer` pattern; binds `dt-recipe`, captures `_source` at fork, carries no fork logic) | `new-lexicon` (`dt-recipe` `source:new`) | `single` (one owned type, one view; no nav, no `parameterizes`) | `answer-fanout` (a1 → r1/r2/r3) | `single-writer` (`dt-recipe`) · A8 `origin:community` (`dt-recipe.origin.kind = "community"`, the *value* — #15) · **A8-provenance `provenance:per-record`** (`dt-recipe.origin.provenance = "per-record"` via T17's DQ-41 follow-up — auto-adds the reserved `{name:"_source", type:"provenance", required:false}` field, composite `{sourceUri, author}`; each forked recipe credits its individual upstream source — AT-URI + author DID — `c-community-import` captures it at fork, `c-recipe-list` renders "forked from @author"; a from-scratch recipe carries none (mixed origin, `required:false`). The write-side reconciliation-identity sibling of `mergeIdentity:"system-id"`; a stored snapshot, not a live read; attributional, not DQ-22's functional `reference`; supplies #18's re-sync dedup identity). |
| #18 Re-syncing seeded calendar + conflict review | `do-data`, `read` | `do-led` | `first-party` (`c-event-form` form, `c-event-list` list, `c-pending-list` list inbox, `c-conflict-resolver` reconcile-`form`); `c-event-sync` is **`open`** (no origin — the re-pull/refresh trigger affordance, the #14 `c-generate` / #3 `c-timer` pattern; binds `dt-event`, invokes the recurring origin, carries no sync logic) | `new-lexicon` (`dt-event` + `dt-pending-update` both `source:new`) | **`multi-nav` (drill-down)** — `c-pending-list` inbox → `v-resolve` resolver via `parameterizes` view-target (already covered) | `answer-fanout` (a1 → r1..r5), `multi-datatype` (`dt-event` + `dt-pending-update`) | `single-writer` (both types) · A8 `origin:seeded` (`dt-event.origin.kind = "seeded"`, the *value* — #8) · A8-provenance `provenance:per-record` (reuse — the re-sync dedup key) · **A8-resync `origin-resync:recurring`** (`dt-event.origin.refresh = "recurring"` + implicit `_source` dedup + three-valued per-record `origin.onConflict = "ask-user"` auto-adding the reserved `_userEdited` `yes-no` field; via T17's DQ-42 re-sync follow-up — source-temporal dedup, single-writer, NOT #2's multi-writer-merge) · **`conflict-review`** (`dt-pending-update` = `record-snapshot` of `dt-event`'s incoming fields + a `reference` to it; `c-conflict-resolver` reconcile-`form` `componentConfig:{mode:"reconcile", snapshotField:"incoming"}` per-field your/theirs choice — via DQ-43, the `ask-user` bridge). FOUR honesty lines held (shape-not-cadence; re-sync ≠ multi-writer-merge; conflict record+screen+choice, not the field-diff; resolver real, not auto-merge). |
| #20 Tabbed home hub (composite / slot contract) | `do-data`, `read`, `show`, `do-ui`, **`realization-implicit`** (r6 — first honest claim of the DQ-47 gate mark: "chores and groceries stay separate lists" is a structural property of the data model — two distinct collections, each component binding exactly one — not producible data; the matrix's last open debt, cleared) | `do-led` | `first-party` (`c-heading` `contentNodes`, two `checklist`s, two `form`s); **`inlay`** on `c-tabs` (`inlayComponentRef` to a community tabs definition) | `new-lexicon` (`dt-chore` + `dt-grocery` both `source:new`, manual origin) | `single` (`v-hub` — top level = `[c-heading, c-tabs]` after the slot-filling; no nav, no `parameterizes`) | `answer-fanout` (a1 → r1..r7), `req-fanin` (each checklist binds its section's pair) | `single-writer` (both types) · **`composite:slot-contract`** (`c-tabs` — `bindings.slots` with two value-shaped label fills + two component-shaped ordered-list panel fills; binds only `r7`; slotted children first-class + placed-in-slot at T19; via DQ-49, resolves OQ8) |
| #21 Feed viewer, built as two components, then merged (OQ-flow-4 merge sliver) | `do-ui`, `read` | `know-led` | `first-party` (`c-feed` `list` + the DQ-57 **`c-feed-viewer` `group`**; `c-handle-picker` is `open`, no origin) | `existing-lexicon` (`dt-post` — the #5 DQ-19 projection, NSID-only, snapshotted at `c-feed`'s `list` realization) | `single` (one view; the **component-target `parameterizes`** species walked *through the wizard flow* for the first time — T11 species B, `c-handle-picker → c-feed`; **#6 remains that species' committed coverage owner** — the debt is not discharged here; the edge ends phase 2 as the group's internal wiring) | `one-to-one` (r1/r2 each to its own component — deliberately NOT #5's `req-fanin` fold), `zero-datatype` (r1, the no-data `do-ui` input) | `read-appview` (`dt-post`) · **`evolution:combine-group`** (`c-feed-viewer` — the DQ-57 "combine components" user event; composition, never fusion; the emitted document is a second legitimate realization of the #5 app) |
| #22 "If you like…" social recommendation catalog (the first **driven** app — no fixture, no target coverage; entered on completion 2026-08-28) | `do-data`, `read` | `mixed` | `first-party` (six catalog `list`s + six recommendation `list`s + `c-follow-list` `list`; six add-thing `form`s + six add-recommendation `form`s + `c-add-follow` `form`; `c-nav` `menu`); `c-import-follows` is **`open`** (no origin — the Bluesky follow-import picker affordance, the #3 `c-timer` / #14 `c-generate` pattern) | `new-lexicon` (all 13 types `source:new`) | `multi-nav` (chrome **menu** `c-nav` over the seven top-level pages — the first DQ-66 growth re-offer exercised — **plus** six drill-downs, `c-*-catalog` → `v-*-detail` via `parameterizes` view-target) | `answer-fanout` (a1→6, a2→6, a3→4, a4→12 requirements), `req-fanin` (`c-follow-list`) | `single-writer` (all 13 types) · `appview` (all 12 methods `served:"appview"`) · **first `methods[].scope` exercise (DQ-67)** — the six recommendation reads are **caller-scoped aggregations** (`scope {by:"author", in:{dataTypeId:dt-follow, field:person}}`): the follows lens is declared in the document, not prose (co-spec decisions 8–10) |

---

## Coverage checklist

Check a value when ≥1 example in the ledger exercises it.

**A1 — Requirement type**
- [x] `req:show` _(#4 — all five content blocks; #11 — three `show` reqs (`r1`/`r2`/`r3`), one per fixed page; #12 — four `show` reqs (`r1`..`r4`), one per fixed walkthrough step, the app presents a how-to it does not perform; #13 — three `show` reqs (`r1`/`r2`/`r3`), one per fixed landing page, the reader reads and clicks fixed cross-links)_
- [x] `req:do-ui` _(#3 — `r-start-preset-control`, `r-from-scratch`: timer interactions on non-data UI state; #5 r1 — pick a handle, a no-data input; #6 r5 — search existing places by name, a no-data input; #9 r5/r6 — kind-picker + catalog lookup, search owned media)_
- [x] `req:do-data` _(#1 r1/r2 — add an item, keep multiple named lists; #2 same plus check-off/remove; #3 — set preset, configure intervals, add sound, save video; #6 r1/r7 — write a review, add a new place; #9 r1 — record a rating; #8 r1/r2 — put in/organize interests, r3 — add/update dated items manually, r5 — edit settings; #10 r1 — edit my profile)_
- [x] `req:read` _(#1 r3/r4 — see my lists, see items on the opened list; #2 same; #3 — start-preset read, list videos, play video; #5 r2 — read the chosen account's posts; #6 r2/r3/r4/r6 — reviews-of-a-place, place list, place info, search results; #9 r2/r3/r4/r7 — ratings-of-a-media, follows, recommendations, media search results; #8 r4 — display the union calendar; #10 r2 — display the profile)_
- [x] `req:realization-implicit` _(#20 — `r6.realization:"implicit"` ("chores and groceries stay separate
      lists"), the DQ-47 generation-gate mark's FIRST HONEST CLAIM, passed at T19 in the 2026-07-03 run and
      ticked on #20 `complete` (2026-07-04). The separation is a **structural property of the data model** —
      two distinct collections (`dt-chore`/`dt-grocery`), each component binding exactly one — not producible
      data: nothing needs writing and no component could bind it. CONTRAST #1/#2's unbound r2 — the motivating
      defect — which was fixed by BINDING (a new add-list form), because there named `List` records had to
      exist, so the implicit claim would have been false. The mark stayed on r6 ONLY (r1–r5 bound; r7 bound by
      the composite). **This was the matrix's last open debt — the matrix is now at ZERO open debt.**)_
- ~~`req:know`~~ — superseded 2026-05-31 (four-category refactor); dataless content is now `show`.
- ~~`req:do`~~ — superseded 2026-05-31; user writes are `do-data`, app reads are `read`, UI interactions are `do-ui`.
- ~~`req:navigate`~~ — retired 2026-05-27 (DQ-6): navigation is view-level structure (see A5).

**A2 — App archetype**
- [x] `arch:do-led` _(#1, #3; #8 — single-writer interest calendar, primary value is the action of putting in interests + adding dated items)_
- [x] `arch:know-led` _(#4; #5 — pure display of posts with one small selection; #11 — dataless multi-page content site, the reader reads and clicks the menu; #12 — dataless guided walkthrough, the reader reads and clicks Next/Back; #13 — dataless product landing microsite, the reader reads and clicks specific authored cross-links)_
- [x] `arch:mixed` _(#6 — write a review = do-data; browse aggregated reviews = read; #9 — record a rating = do-data; consume others' ratings + recommendations = read; #10 — edit my profile = do-data; display the profile = read, both carry real weight)_

**A3 — Component origin** _(two values only — collapsed 2026-06-21, DQ-35)_
- [x] `origin:inlay` _(#7 — the two **DISPLAY** components `c-streak-calendar` + `c-streak-calendar-one`: an `inlayComponentRef` to a community streak-calendar Inlay component (the open community register), `origin:"inlay"` (derived) and nothing more — no provenance (removed by DQ-35). The streak count is derived **component-internal**, no method, `served` unset (DQ-33's surviving half). First `origin:inlay` exercise — reframed from the retracted `community-template` value.)_
- [x] `origin:first-party` _(#4, #1, #3 — forms + list; #6 — c-place-list/c-place-results (`list`), c-write-review (`form`); #10 — c-profile-display (`detail`), c-profile-edit (`form`); #11 — three content components (`c-home`/`c-about`/`c-links` via `contentNodes[]`) + the `c-nav` `menu` chrome component, all `first-party`; open-realization components carry no origin — #5's single integrated component is `open`; #6's c-place-detail + c-place-search are `open`)_
- `origin:community-template` — **REMOVED entirely.** Retracted on components (a phantom, DQ-35, 2026-06-21) and, on methods, replaced by the **`servedBy` callable-service model** (DQ-26 re-resolved 2026-06-22) — a referenced computed engine is `served:"computed"` + `servedBy:<DID>`, tracked under *Methods — engine location* below, not on this component-origin axis. _(#9's `m-get-recommendations` is the first referenced engine.)_

**A4 — Data binding**
- [x] `data:existing-lexicon` _(#5 — `app.bsky.feed.post` as a declared projection accreted by component binding, DQ-19; only the bound `text`/`createdAt` subset persists, NSID-only — no version carried; #9 — `app.bsky.graph.follow` LIVE read-appview, projection `subject` only, DQ-27)_
- [x] `data:new-lexicon` _(#1, #3 — Preset, Sound, Video all `source:new`; #6 — Review, Place both `source:new`; #9 — Rating, Media both `source:new`, Media carrying the first `external-id` field; #8 — all seven types `source:new`: Interest, Event, Deadline, TicketRelease, Todo, Note, Settings; #10 — `Profile` `source:new`, a singleton)_
- [x] `data:dataless` _(#4; #11 — no data types, no topology; the menu's destinations are fixed and authored, not data-bound; #12 — no data types, no topology; the forward-back sequence's steps are fixed and authored, not data-bound; #13 — no data types, no topology; the direct links are fixed authored view→view edges, not data-bound)_

**A5 — View structure**
- [x] `view:single` _(#4; #5 — the integrated feed-viewer in one view; #8 — v-home holds the calendar, the five add-forms, the interest form, and settings on one surface; no view-to-view nav co-spec-required)_
- [x] `view:multi` _(#10 — `v-owner` (`c-profile-display` + `c-profile-edit`) and `v-public`
      (`c-profile-display`) of **one** profile (the owner's own singleton), with **no nav edge** between
      them. First `view:multi` exercise. **DQ-34 (2026-06-21):** ≥2 views with no modeled nav is a legal,
      self-contained terminal state — nav is an optional overlay, not a completeness requirement. **DQ-36
      (2026-06-22):** view audience (owner-view vs visitor-view) is **implied** by topology +
      requirement-actor (a view holding an owner-only `do-data` write affordance over `single-writer` data
      is the owner-view; a read-only view is public) and routed by the runtime — **no declared audience
      marker**. Honesty catch (the #7 lesson) passed: both views are about the same one entity, split by
      *viewer identity* (not an in-app selection edge), so neither needs a `parameterizes` drill-down. #7,
      by contrast, was re-modeled as a drill-down 2026-06-16 because its per-habit view must identify
      *which* habit.)_
- [x] `view:multi-nav` — drill-down _(#1; #3 — video list → player detail; #6 — place list → place-detail (view-target `parameterizes`); #9 — media results → media-detail, and recommendations → media-detail (two view-target drill-downs into one detail view); #7 — `c-habit-list` → `v-per-habit`, the per-habit streak-calendar parameterized by the selected habit (view-target `parameterizes`, DQ-24); #18 — `c-pending-list` inbox → `v-resolve` resolver, the selected proposed-update parameterizing the reconcile-`form` (view-target `parameterizes`))_
- [x] `view:multi-nav` — chrome _(**menu** branch: #11 — three fixed views (`v-home`/`v-about`/`v-links`)
      joined by the `c-nav` **menu** component: `componentType:"menu"`, `bindings.viewIds:[v-home,v-about,
      v-links]` (the view-graph edge) + `bindings.nav:{navControlType:"menu", landingViewId:"v-home",
      items:[{v-home,Home},{v-about,About},{v-links,Links}]}`, `menuVisibleOn` omitted ⇒ all views (DQ-37,
      2026-06-23). **forward-back** branch: #12 — four fixed views (`v-step1`..`v-step4`) joined by the
      `c-nav` **forward-back** component: `componentType:"forward-back"`, `bindings.viewIds:[v-step1..v-step4]`
      + `bindings.nav:{navControlType:"forward-back", pageOrder:[v-step1..v-step4], landingViewId:"v-step1"}`,
      `prevLabel`/`nextLabel` omitted ⇒ framework defaults (Back/Next). Movement is Next/Back over the fixed
      authored sequence, the sibling of #11's menu. **direct** branch: #13 — three fixed views
      (`v-home`/`v-features`/`v-pricing`) joined by the `c-nav` **direct** component:
      `componentType:"direct"`, `bindings.viewIds:[v-home,v-features,v-pricing]` +
      `bindings.nav:{navControlType:"direct", landingViewId:"v-home", links:[{home→features},{home→pricing},
      {features→pricing},{features→home},{pricing→home}]}`. Movement is by clicking a specific authored
      view→view link; the link graph is **asymmetric / contextual** (per `fromViewId`: Home→{Features,Pricing},
      Features→{Pricing,Home}, Pricing→{Home}), NOT a uniform menu bar (that is #11's menu). All three branches
      are dataless; the destinations are **fixed and authored**, not data-selected — no data type, no
      collection, no `parameterizes` edge (the chrome ↔ drill-down honesty line, DQ-37 issue 1). The chrome
      axis box was closed by #11; #12 exercises its forward-back sub-axis and #13 its direct sub-axis. **All
      three authored-ahead nav subtypes (menu / forward-back / direct) are now exercised — the nav family is
      complete; no nav subtype remains un-exercised.**)_

**A6 — Linkage cardinality**
- [x] `card:one-to-one` _(#4 — each answer/requirement to its own component; #10 — a1→r1→c-profile-edit, a2→r2→c-profile-display, each requirement to its own component)_
- [x] `card:answer-fanout` _(#1; a3 → r3 + the drill-down select on c1; #3 — a3 → read + do-ui, a7 → save + list + play; #6 — a3 → r2/r3/r4, a4 → r5/r6/r7; #9 — a1 → r1/r2/r5/r6/r7, a2 → r3/r4; #8 — a4 → r4 (display the calendar) + r5 (customize / settings); #11 — a1 → r1/r2/r3 (three fixed pages); #12 — a1 → r1/r2/r3/r4 (four fixed walkthrough steps); #13 — a1 → r1/r2/r3 (three fixed landing pages); #18 — a1 → r1..r5 (recurring-sync, edit-survival, browse, review-inbox, resolve))_
- [x] `card:answer-zero` _(#4; #3 — a1 the timer-premise answer, no requirement edge)_
- [x] `card:req-fanout` _(#8 — r3 "add/update dated items manually" fans out to five per-kind add-forms (c-event-form / c-deadline-form / c-ticket-release-form / c-todo-form / c-note-form); one requirement served by multiple components — the divergent-kinds consequence of the DQ-31 union model)_
- [x] `card:req-fanin` _(#2; c3 binds r4 + r5 + r6 — items-list/check-off/remove fold onto one checklist component; #3 — c-timer binds 2 do-ui + 1 read; #5 — c-feed-viewer binds r1 do-ui + r2 read, the consumer-cardinality fold, 2026-06-07; #6 — c-place-detail binds r4 see-place + r2 reviews-read; #9 — c-rate-media binds r5 do-ui + r1 do-data (kind-picker/catalog folded into the rate form), c-media-detail binds media-info + r2 ratings-read; #8 — c-interest-form binds r1 put-in-interests + r2 organize-by-category onto one form)_
- [x] `card:component-reuse` _(#7 — `c-header` appears in BOTH `v-habits-overview` and `v-per-habit` (one component in multiple views' `componentIds`); the first true component-reuse exercise. #10 — `c-profile-display` appears in BOTH `v-owner` and `v-public` (the shared read surface across the audience split); incidental to #10's `view:multi` point. #11 — `c-nav` (the menu) appears in ALL THREE views (`v-home`/`v-about`/`v-links`); the chrome menu is one component reused across every page, incidental to #11's chrome `view:multi-nav` point. #12 — `c-nav` (the forward-back sequence) appears in ALL FOUR views (`v-step1`..`v-step4`); one nav component reused across every step, incidental to #12's forward-back `view:multi-nav` point. #13 — `c-nav` (the direct link set) appears in ALL THREE views (`v-home`/`v-features`/`v-pricing`); one nav component reused across every page (each view rendering only its outgoing `fromViewId` links), incidental to #13's direct `view:multi-nav` point. NB: #9 was considered but does NOT exercise it — its two drill-downs (search results, recommendations) target one `v-media-detail` via two edges, which is multi-edge-to-one-view, not one component in multiple views. NB on #7: its two streak-calendar nodes are distinct **instances** of the same Inlay component (one all-habits, one per-habit via the drill-down edge), not one component reused — the reuse is carried by `c-header`.)_
- [x] `card:multi-datatype` _(#6 — c-place-detail binds `Place` (info) + `Review` (via getReviewsForPlace) in one place-detail component, DQ-22/DQ-24; #9 — c-media-detail binds `Media` (info) + `Rating` (via getRatingsForMedia); c-rate-media binds `Media` + `Rating`; #18 — the app spans two owned data types (`dt-event` + `dt-pending-update`); the reconcile-`form` `c-conflict-resolver` binds `dt-pending-update` and reaches `dt-event` via its `reference`)_
- [x] `card:zero-datatype` _(#4; #9 — c-media-search is a no-data do-ui search input, `dataTypeIds: []`; #11 — all four components carry `dataTypeIds: []` (three content components + the `c-nav` menu), the dataless personal site; #12 — all five components carry `dataTypeIds: []` (four content components + the `c-nav` forward-back sequence), the dataless guided walkthrough; #13 — all four components carry `dataTypeIds: []` (three content components + the `c-nav` direct link set), the dataless landing microsite)_

**A7 — Data topology**
- [x] `topology:single-writer` _(#1; #3 — Preset, Sound, Video; #6 — `Review` and `Place` are both single-writer; the aggregation is per-query, not a type topology; #9 — `Rating` and `Media` both single-writer; #8 — all seven types single-writer; #10 — `dt-profile` single-writer, the basis for the implied audience split, DQ-36)_
- [x] `topology:multi-writer-merge` _(#2; both `dt-item` and `dt-list` `mergeIdentity:"system-id"` with framework-supplied `id` field; `dt-item.status` is the first `type:"enum"` field, carrying `tombstoneValue:"removed"`)_
- [x] `topology:appview` _(#6 — owned aggregation: `getReviewsForPlace` + `getPlaces` both `served:"appview"`; the records are `single-writer`, the marker is per-query, DQ-21; #9 — `getRatingsForMedia` `served:"appview"`. NB: #9's `getRecommendations` is `served:"computed"` — a DERIVATION, which deliberately does NOT tick this axis, DQ-26)_
- [x] `topology:read-appview` _(#5 — `dt-post` reads the public Bluesky appview; app owns no data; #9 — `dt-follow` reads `app.bsky.graph.follow` LIVE from the public Bluesky appview, DQ-27)_

**`served:"computed"` (derivation marker, not an A7 topology) — first exercise.** Tracked here for
completeness: #9's `m-get-recommendations` is the slate's first `served:"computed"` method (DQ-26 —
collaborative filtering, a derivation over the `derivesFrom` corpus `[dt-follow, dt-rating]`). It is
NOT a topology and does NOT tick `topology:appview` — the line is *aggregation collects/merges,
computation derives*.

**Methods — engine location (`servedBy`) — first exercise.** A computed (or aggregation) method is served
by a service (DQ-26 re-resolved 2026-06-22). Absent `servedBy` ⇒ the app's own appview/engine
(`first-party`); present ⇒ a **referenced** external ATProto service by **DID**. #9's
`m-get-recommendations` is the slate's first **referenced engine** (`served:"computed"` + `servedBy:<DID>`)
— the callable-service / feed-generator pattern (resolve DID → endpoint → `xrpc/{nsid}`), not a fetched
template. A bare URL is NOT `servedBy` (it is deploy config behind a `first-party` engine). Every computed
method ships a runnable default so generation always yields a working app.

**`external-id` field kind — first exercise.** #9's `dt-media.externalId` is the slate's first
`external-id` field (DQ-25), authority-agnostic with `authorities:["tmdb","isbn","musicbrainz"]`.

**A8 — Data origin**
- [x] `origin:manual` _(the unmarked default — every prior data app: #1/#2 grocery, #3 Preset/Sound/Video, #6 Review/Place, #9 Rating/Media; #8 — Deadline/TicketRelease/Todo/Note + Settings carry no `origin`; #10 — `Profile` carries no `origin`, the user authors their own profile)_
- [x] `origin:seeded` _(#8 — `dt-event.origin = {kind:"seeded", source:{name:"subscribed events source"}}` via T17, DQ-30; seeded alongside manual entry in the same owned editable collection; the slate's first origin mark and the A8 data-origin axis exercise. #18 — reuses `origin:seeded` (`dt-event`) as the base for the recurring re-sync (`refresh:"recurring"`) + conflict-review layers; the seeded value carries the A8-resync + conflict-review axes.)_
- [x] `origin:generated` _(#14 — `dt-card.origin = {kind:"generated", source:{name:"AI flashcard generator"}}` via T17, DQ-38; engine-as-source, `ref` absent ⇒ first-party built-in generator. Cards are MATERIALIZED into an owned editable collection (edit sticks; survives without re-running the engine) — the write-side sibling of `served:"computed"`, NOT a method (`methods[]` empty). The generation topic is a runtime parameter, not a schema field. First exercise of A8's first open-bottom value; A8 bottom now half-closed.)_
- [x] `origin:community` _(#15 — `dt-recipe.origin = {kind:"community", source:{name:"community recipes"}}` via T17, DQ-38b; forked-into-owned from the OPEN PEER NETWORK, a distinct `kind`. Forked recipes are MATERIALIZED into an owned editable collection (the fork diverges and survives the source) — the write-side sibling of `served:"appview"`, **not** a topology and **not** a method (`methods[]` empty, no `served:"appview"`). `source.ref` ABSENT — the co-spec names no concrete recipe-lexicon NSID (the kind value carries the distinctness, as #8/#14 left `ref` absent); the ref-reading for `community` is "the lexicon NSID peers publish". The community browse is the **fork picker** (`c-community-import`, `componentType:"open"` terminal), not a standing `read-appview`. Second (closing) exercise of A8's open bottom — **A8 is now closed-bottom** (`manual`/`seeded`/`generated`/`community` all exercised).)_

**A8-corpus — Origin corpus (write-side `derivesFrom`)** _(opened by DQ-40, 2026-06-26)_
- [x] `origin-corpus:none` _(the default — a non-manual origin reading no owned type: #8 `dt-event`, #14 `dt-card`, #15 `dt-recipe` all `derivesFrom`-absent)_
- [x] `origin-corpus:derivesFrom` _(#16 — `dt-card.origin.derivesFrom = ["dt-note"]` via T17's DQ-40 corpus follow-up; the generation reads the user's own `dt-note` collection as its corpus. The **write-side analog of `methods[].derivesFrom`** (DQ-28, #9's read-side computed corpus): a STATIC, type-level corpus declaration — the owned dataType ids the ingestion reads — distinct from a per-call `input` (#16 has no runtime prompt; the notes ARE the input) and from per-record provenance (which card came from which note — OQ7-deferred). NO `parameterizes` edge (the engine reads the corpus server-side; access is implementation). A STRUCTURAL EDGE between two declared nodes — delete `dt-note` and the generation breaks — which is why it is in the spec while a runtime prompt is not. Authored general to all non-manual kinds; exercised on `generated`. Still a materialized/owned/editable generated origin (corpus on `origin`, NOT a `served:"computed"` method; `methods[]` empty). First exercise; begins to close the `derivesFrom`-on-origin OQ7 sliver.)_

**A8-provenance — Per-record provenance / fork attribution** _(opened by DQ-41, 2026-06-27)_
- [x] `provenance:none` _(the default — a non-manual origin recording no per-record source: #8 `dt-event`, #14 `dt-card`, #15 `dt-recipe`, #16 `dt-card` all `origin.provenance`-absent)_
- [x] `provenance:per-record` _(#17 — `dt-recipe.origin.provenance = "per-record"` via T17's DQ-41 provenance follow-up; presence AUTO-ADDS the reserved `{name:"_source", type:"provenance", required:false}` field (composite `{sourceUri:<at-uri>, author:<did>}`) the user does NOT author at T9 — the **write-side identity analog of `mergeIdentity:"system-id"`** (#2: system-id = reserved cross-user reconciliation identity for merge; provenance = reserved source-temporal reconciliation identity — attribution now, #18's dedup key later, DQ-42). The TYPE-LEVEL `origin` (`kind:"community"`, `source:{name}`) names only the source CLASS; the per-record `_source` field names the INSTANCE (which upstream recipe, by which author). `c-community-import` (`open`) captures `_source` at fork (a STORED SNAPSHOT, not a live link — may dangle if the upstream changes while the fork stands, #15 ownership); `c-recipe-list` (`list`) renders "forked from @author"; a from-scratch recipe via `c-recipe-form` carries none (mixed origin, `required:false` — DQ-30's "no per-record mark for the origin KIND" holds; attribution is the different thing that needs the mark). The `provenance` kind is a DEDICATED composite (the `external-id`/DQ-25 precedent), reserved/not T9-selectable (the `id` parallel), because no existing kind carries the AT-URI + author-DID pair (`reference.refTarget` is an in-app dataType id; the author DID has no kind of its own). ATTRIBUTIONAL, distinct from DQ-22's FUNCTIONAL `reference`. Authored general to all non-manual kinds; exercised on `community`. First exercise; closes the per-record-provenance sliver of OQ7 and supplies #18's re-sync dedup identity.)_

**A8-resync — Recurring origin / re-sync** _(opened by DQ-42, 2026-06-28)_
- [x] `origin-resync:once` _(the default — every prior non-manual origin is a one-time import: #8 `dt-event` (seeded once), #14 `dt-card`, #15 `dt-recipe`, #16 `dt-card`, #17 `dt-recipe` — all `origin.refresh`-absent)_
- [x] `origin-resync:recurring` _(#18 — `dt-event.origin.refresh = "recurring"` via T17's DQ-42 re-sync follow-up; the seed re-pulls over time. **Dedup is implicit** on the reserved `_source` field (DQ-41 reuse — no `syncKey` slot: `refresh:"recurring"` + `provenance:"per-record"` ⇒ dedup on `_source`). Three-valued per-record edit-precedence `origin.onConflict = "ask-user"`, which **auto-adds the reserved `{name:"_userEdited", type:"yes-no", required:false}` field** (the id/`_source` reserved-field pattern): untouched seeded records take source updates silently, user-edited ones get the policy. **Source-temporal** dedup (one writer, the source over time) — NOT #2's multi-writer-merge; `dt-event` stays `single-writer` (honesty line 2). Cadence/fetch/diff stay implementation (honesty line 1/3). The `ask-user` value bridges into `conflict-review` below. First exercise; closes the refresh/re-sync sliver of OQ7.)_

**Conflict-review — machine-proposes / user-reviews over owned data** _(opened by DQ-43, 2026-06-28)_
- [x] `conflict-review` _(#18 — `dt-pending-update` (a `record-snapshot` `snapshotOf:"dt-event"` of the incoming differing fields + a `reference` to the edited event, single-writer collection) + `c-conflict-resolver` (reconcile-`form`: `componentType:"form"` + `componentConfig:{mode:"reconcile", snapshotField:"incoming"}`, binds the proposed-update only, edits the referenced `dt-event` via the proposal's `reference`, renders each field as a two-candidate your/theirs choice). Plus the `c-pending-list` inbox (`list` over `dt-pending-update`, `parameterizes→v-resolve` drill-down). The `record-snapshot` field type + reconcile-`form` realization were ratified **in co-spec review** (DQ-43); authored-ahead, exercised once DQ-42 ratified #18's `onConflict:"ask-user"` trigger. The conflict is modeled as **data + UI + action** — the field-diff that populates `incoming`, the apply-on-submit, and the proposal-clear are implementation (honesty line 3); the resolver is a real per-field affordance, not a silent auto-merge (honesty line 4). First exercise; ticked on #18 `complete`.)_

**Composite — slot-contract binding** _(opened by DQ-49, 2026-07-04 — resolves OQ8)_
- [x] `composite:slot-contract` _(#20 — `c-tabs`: `inlayComponentRef:
      "at://did:plc:templatehub/community.appspec.inlay/tabs"` (a community tabs definition from the open Inlay
      register, derived `origin:"inlay"`; thin reference — the contract drove T12's slot-filling dialog live at
      authoring, never inlined, DQ-19/DQ-33 confirmed) + `bindings.slots`: two **value-shaped** label fills
      (`tab1Label:{value:"Chores"}`, `tab2Label:{value:"Groceries"}` — contract fills, distinct from DQ-46's
      freestanding content) and two **component-shaped** panel fills, each an **ordered list**
      (`tab1Panel:{componentIds:[c-chores,c-add-chore]}`, `tab2Panel:{componentIds:[c-groceries,c-add-grocery]}`
      — the definition's arity; the same flat ordering views use, no wrapper component). Enforcement rung (a)
      throughout (closed-`componentType` fills, checked in-document; panel slots rightly constraint-free).
      Linkage: `c-tabs` binds **only r7** (the tab-switching `do-ui` — the unit's integrated behavior; composite
      ≠ layout held). Bookkeeping: the four slotted children stay first-class in `components[]` and **left
      `v-hub`'s `componentIds`** (top level = `[c-heading, c-tabs]`); sitting in a slot counted as placed at
      T19's gate. Tabs ≠ #11's menu chrome (in-page component, one view, no `viewIds`/`navControlType`). First
      exercise; **resolves OQ8**.)_

**Evolution — combine components / component group** _(opened by DQ-57, 2026-08-15 — settles the merge sliver of OQ-flow-4)_
- [x] `evolution:combine-group` _(#21 — the "combine components" user event fired over `c-handle-picker` +
      `c-feed` (both already realized + placed by the session's phase 1 — the two-component authoring of the #5
      feed viewer): minted `c-feed-viewer` (`componentType:"group"`, derived `origin:"first-party"`,
      `bindings.slots: {children: {componentIds: ["c-handle-picker", "c-feed"]}}` — the prior view order, input
      first), binding NO requirement; `v-feed.componentIds` collapsed to `["c-feed-viewer"]` (the earlier
      child's position; both children slot-placed at T19's gate). The children's realizations, bindings,
      requirement traces, and the internal component-target `parameterizes` edge all untouched; no T12 re-ask
      (nothing about the children changed — the DQ-56 interplay moot by construction); `answers[]` untouched
      (not answer-borne — `a1`/`a2` only, no `a3`). The emitted document is a second legitimate realization of
      the #5 app, deliberately NOT the #5 fixture's fused open compound (the DQ-57-amended target). First
      exercise; settles the OQ-flow-4 merge sliver — split/un-join stays parked.)_

**Display — heterogeneous union (`display:union`) — first exercise.** #8's `c-calendar` merges
`Event | Deadline | TicketRelease | Todo | Note` into one date-keyed surface via
`bindings.union: {memberTypeIds, renderBy:"date"}` (DQ-31) — a display-time union over the user's own
single-writer collections, distinct from `served:"appview"` aggregation and `served:"computed"`
derivation. The catch-all `Note` is the generic relief-valve member.

**Cardinality — singleton (`cardinality:singleton`) — first exercise.** #8's `dt-settings`
(`{ defaultView, visibleInterests }`) is the slate's first `cardinality:"singleton"` (DQ-32 — persisted
"customizable" as ordinary single-writer singleton preferences data, no bespoke construct). All prior
emitted data types are `collection`. #10's `dt-profile` (`{ displayName, bio, location }`) is the second
singleton — the owner's own single profile record.
