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
| `origin:inlay` | A component from the Inlay system (existing community JSON). |
| `origin:first-party` | A component we author. |
| `origin:community-template` | A component instantiated from a community-contributed template. |

**Derived from the realization (DQ-7, 2026-05-27):** a framework `componentType` ⇒ `first-party`;
an `inlayComponentRef` ⇒ `inlay` / `community-template`. `origin` is stored for this axis but
*determined* by the component's realization slot, not authored independently.

**Open question:** does the schema describe the *template definition* itself, or only the
resolved instance plus provenance (template NSID + version + params)? Deferred to the
example work.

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
integrated component and never drew the edge). Both species are now covered.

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
appview-served method**, not a data type's topology.

| Value | Meaning |
|---|---|
| `topology:single-writer` | Each user reads and writes only their own repo. |
| `topology:multi-writer-merge` | Fixed, known set of participants; each writes their own repo; clients merge the events (no appview). |
| `topology:appview` | Open or large membership; owned records (each `single-writer`) merged server-side via an **owned appview**, marked per-query as `methods[].served:"appview"` (DQ-21). Ticks on an appview-served method, not a type topology. |
| `topology:read-appview` | The app reads an existing **external** public appview (e.g. displays Bluesky posts) rather than owning the data. A per-type provenance value — distinct from owned `appview`. |

---

## Cross-cutting concern — provenance

Not an axis, but the schema must carry it and some examples should exercise it:

- **Component provenance** — which template/version/params a `community-template`
  component was instantiated from.

---

## Interesting combinations (committed stress targets)

Cells where two axes interact in a way that stresses the schema. Each needs an example.

- [ ] `origin:community-template` + `card:req-fanin` — provenance and multiplicity together.
- [ ] `view:multi-nav` (chrome) — a real chrome-navigation app (menu / forward-back across fixed
      views): the case that exercises nav-as-view-structure + the chrome realization (DQ-6/DQ-7).
      Drill-down `view:multi-nav` is covered by #1 (grocery list).
- [x] `arch:know-led` + `data:dataless` + `card:zero-datatype` — the static-content
      know-led app; tests the "first question commits to a paradigm" tension and the zero case.
      _(#4 Static info page.)_
- [x] `data:new-lexicon`, hand-authored — confirm a spec defining a new lexicon is
      self-contained (the true-document test). _(#1 Grocery list — single-user.)_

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

---

## Coverage checklist

Check a value when ≥1 example in the ledger exercises it.

**A1 — Requirement type**
- [x] `req:show` _(#4 — all five content blocks)_
- [x] `req:do-ui` _(#3 — `r-start-preset-control`, `r-from-scratch`: timer interactions on non-data UI state; #5 r1 — pick a handle, a no-data input; #6 r5 — search existing places by name, a no-data input)_
- [x] `req:do-data` _(#1 r1/r2 — add an item, keep multiple named lists; #2 same plus check-off/remove; #3 — set preset, configure intervals, add sound, save video; #6 r1/r7 — write a review, add a new place)_
- [x] `req:read` _(#1 r3/r4 — see my lists, see items on the opened list; #2 same; #3 — start-preset read, list videos, play video; #5 r2 — read the chosen account's posts; #6 r2/r3/r4/r6 — reviews-of-a-place, place list, place info, search results)_
- ~~`req:know`~~ — superseded 2026-05-31 (four-category refactor); dataless content is now `show`.
- ~~`req:do`~~ — superseded 2026-05-31; user writes are `do-data`, app reads are `read`, UI interactions are `do-ui`.
- ~~`req:navigate`~~ — retired 2026-05-27 (DQ-6): navigation is view-level structure (see A5).

**A2 — App archetype**
- [x] `arch:do-led` _(#1, #3)_
- [x] `arch:know-led` _(#4; #5 — pure display of posts with one small selection)_
- [x] `arch:mixed` _(#6 — write a review = do-data; browse aggregated reviews = read)_

**A3 — Component origin**
- [ ] `origin:inlay`
- [x] `origin:first-party` _(#4, #1, #3 — forms + list; #6 — c-place-list/c-place-results (`list`), c-write-review (`form`); open-realization components carry no origin — #5's single integrated component is `open`; #6's c-place-detail + c-place-search are `open`)_
- [ ] `origin:community-template`

**A4 — Data binding**
- [x] `data:existing-lexicon` _(#5 — `app.bsky.feed.post` as a declared projection accreted by component binding, DQ-19; only the bound `text`/`createdAt` subset persists, NSID-only — no version carried)_
- [x] `data:new-lexicon` _(#1, #3 — Preset, Sound, Video all `source:new`; #6 — Review, Place both `source:new`)_
- [x] `data:dataless` _(#4)_

**A5 — View structure**
- [x] `view:single` _(#4; #5 — the integrated feed-viewer in one view)_
- [ ] `view:multi`
- [x] `view:multi-nav` — drill-down _(#1; #3 — video list → player detail; #6 — place list → place-detail (view-target `parameterizes`))_
- [ ] `view:multi-nav` — chrome _(needs an example)_

**A6 — Linkage cardinality**
- [x] `card:one-to-one` _(#4 — each answer/requirement to its own component)_
- [x] `card:answer-fanout` _(#1; a3 → r3 + the drill-down select on c1; #3 — a3 → read + do-ui, a7 → save + list + play; #6 — a3 → r2/r3/r4, a4 → r5/r6/r7)_
- [x] `card:answer-zero` _(#4; #3 — a1 the timer-premise answer, no requirement edge)_
- [ ] `card:req-fanout`
- [x] `card:req-fanin` _(#2; c3 binds r4 + r5 + r6 — items-list/check-off/remove fold onto one checklist component; #3 — c-timer binds 2 do-ui + 1 read; #5 — c-feed-viewer binds r1 do-ui + r2 read, the consumer-cardinality fold, 2026-06-07; #6 — c-place-detail binds r4 see-place + r2 reviews-read)_
- [ ] `card:component-reuse`
- [x] `card:multi-datatype` _(#6 — c-place-detail binds `Place` (info) + `Review` (via getReviewsForPlace) in one place-detail component, DQ-22/DQ-24)_
- [x] `card:zero-datatype` _(#4)_

**A7 — Data topology**
- [x] `topology:single-writer` _(#1; #3 — Preset, Sound, Video; #6 — `Review` and `Place` are both single-writer; the aggregation is per-query, not a type topology)_
- [x] `topology:multi-writer-merge` _(#2; both `dt-item` and `dt-list` `mergeIdentity:"system-id"` with framework-supplied `id` field; `dt-item.status` is the first `type:"enum"` field, carrying `tombstoneValue:"removed"`)_
- [x] `topology:appview` _(#6 — owned aggregation: `getReviewsForPlace` + `getPlaces` both `served:"appview"`; the records are `single-writer`, the marker is per-query, DQ-21)_
- [x] `topology:read-appview` _(#5 — `dt-post` reads the public Bluesky appview; app owns no data)_
