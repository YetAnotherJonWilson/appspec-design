# Example #6 — Public reviews board

**Status: complete — completion run 2026-06-08; self-contained true-document emitted, coverage entered.**
First run (2026-06-07) laid down the Green answer/requirement core and stopped at four entangled Reds; **all four
ratified 2026-06-08** (`decisions.md`): **DQ-21** — appview marker is **per-query**
(`methods[].served:"appview"`; `Review.topology = single-writer`; appview is read-side infra,
orthogonal to write topology, so `"appview"` is removed from the per-type topology enum); **DQ-22** — a
place is **owned `Place`** data referenced **cross-repo** (an AT-URI strong ref, no system-id),
duplicates handled by search-before-create; **DQ-23** — a read **binds the method** (`methodIds`), the
query gains an `input` slot, and `parameterizes` supplies the runtime value (P7 resolved); **DQ-24** —
the place-selection affordance is added by the **co-spec extension** below, and #6 exercises **both**
`parameterizes` species. The completion run (author the full graph, emit the JSON, enter coverage) is
the remaining work; see *Resume here*. Isolates **appview aggregation** of owned data over open
membership; prerequisite for the #9 capstone.

## Definition (co-spec draft)

Anyone can review a place (a café, a venue): write a rating + comment to their own repo. The app
shows **all reviews of a given place**, aggregated across everyone — open membership, so an
**appview** merges the repos and answers "give me the reviews for place X." No external graphs,
no recommendation algorithm — just write-your-own + see-everyone's.

## Co-spec extension — place-selection affordance (ratified 2026-06-08, DQ-24)

The Definition establishes that the reviews read is *parameterized by a place* but does not name the
**place-selection affordance** (product intent the agent may not invent). This ratified extension
supplies it:

> The app's home is a **browsable list of places** — every user's `Place` records, aggregated across
> repos via an appview query `getPlaces`. Selecting a place opens its **place-detail view**: the
> place's info **plus all its reviews** (aggregated across everyone via `getReviewsForPlace`), and an
> affordance to **write a review for that place** (so `Review.place` is the place in context). To add a
> review for a place not yet listed, the user **searches existing places first** — a place-search input
> filtering an in-place results list (search-before-create); if none match, they **add a new `Place`**.

This draws **both** `parameterizes` species: the place-list → place-detail selection is the
**view-target (drill-down)** species; the place-search → in-place-results is the **component-target
(do-ui-input→read)** species (the #5 debt, first genuinely exercised). Search-before-create is
**required**, not optional — owned-`Place` identity (DQ-22) only coheres with duplicate dedup. *Not*
added: a "my reviews" view / review-card reuse (left as separate coverage debt, not crammed).

## Target coverage

**Drives:** `topology:appview` (open-membership server-side aggregation). Also `arch:mixed`
(write a review = do; browse = read), `card:multi-datatype` (a place view binds Place + Review),
`card:req-fanin` (one "place detail" component serves "see place" + "see its reviews"), likely
`card:component-reuse` (a review-card across "a place's reviews" and "my reviews").

**Isolation:** appview aggregation *alone* — contrast with #2 (client-side merge, fixed set) and
#5 (read-appview, external data). **Does NOT cover:** read-appview, computation, know/dataless.

## Provisional model sketch — pre-interview, NOT decided

- **Data types:** `Review { score: number, comment: text, place: → Place }`, `Place`. new-lexicon.
- **Methods (appview):** a query `getReviewsForPlace → list of Review` (v0 `methods[]`, `kind:
  query`). The aggregation *logic* is implementation (meta-pattern); the spec declares the shape.
- **Components:** a review-card; a place-detail (the fan-in component).
- **Views:** a place view; a "my reviews" view (`view:multi`).
- **Topology:** `appview`; whether the spec marks it app-level (v0) or per aggregated type/query
  is a fork.

## Where a run will block

- **Appview aggregation in the spec** — `topology: appview` app-level vs. per-query markers. BLOCK.
- **Place identity** — own `Place` records vs. a canonical/external ID (so two users review the
  same place). A smaller cousin of #9's media-identity question. BLOCK.
- **Method threading (P7)** — how `getReviewsForPlace`'s output feeds the place-detail. BLOCK.

## Established (run output)

**Completion run — 2026-06-08.** Built the full graph from the ratified appview cluster
(`decisions.md` 2026-06-08, DQ-21..24) + the agreed co-spec extension. No new Red surfaced. The
self-contained true-document is emitted at `examples/apps/06-reviews-board.appspec.json`.

**Node counts:** 1 archetype (`mixed`) · 4 answers · 7 requirements · 2 data types
(`Review`, `Place`) · 2 methods (both `served:"appview"`) · 5 components · 2 views.

**The chain that resolved:** `Answer → Requirement → (Review | Place via methods) → Component → View`,
with the appview aggregation marked per-query on the methods and both `parameterizes` species drawn.

### Archetype (T1) — `mixed`

The co-spec names it (`arch:mixed` — "write a review = do; browse = read"). Both modes carry real
weight: writing a review (`do-data`) and browsing aggregated reviews (`read`).

### Answers (T2) and requirements (T3 / T3.5 / T4 / T5)

The Definition's two intent sentences are **a1**/**a2**; the ratified **co-spec extension** supplies
**a3** (browsable place list → place-detail = info + reviews) and **a4** (search-before-create / add a
new place). Every domain word is re-supplied from the co-spec/extension text (no-AI).

| id | type | answers | description |
|---|---|---|---|
| r1 | `do-data` | a1 | write a review (rating + comment) for a place |
| r2 | `read` | a2, a3 | show all reviews of a given place, aggregated across everyone |
| r3 | `read` | a3 | browse the list of places (aggregated across repos) |
| r4 | `read` | a3 | see a place's info |
| r5 | `do-ui` | a4 | search existing places by name |
| r6 | `read` | a4 | see the places matching the search (in-place results) |
| r7 | `do-data` | a4 | add a new place |

### Data types (T6 → T7/T8/T9/T13)

- **`dt-review` (`Review`)** — `collection`, `source: new`, **`topology: single-writer`** (DQ-21:
  each author owns their review; the aggregation is per-query, not a type topology — so **no
  `mergeIdentity`**). Fields: `score: number` (req), `comment: text` (req), and **`place:
  reference → dt-place` (req)** — the slate's first **cross-repo** reference (DQ-22; an AT-URI strong
  ref that may point at a `Place` in another user's repo).
- **`dt-place` (`Place`)** — `collection`, `source: new`, **`topology: single-writer`** (DQ-22: owned
  data, created once, referenced cross-repo, never co-edited; no `mergeIdentity`). Field: **`name:
  text` (req)** only — the Definition's "a café, a venue" and the extension's place-list/place-search
  both key on the name. No further `Place` field is co-spec-grounded; inventing one (address,
  category) would be unsupported, so none is added (accrete additively if a future extension names
  them). Duplicate places are handled by search-before-create app-UX (the component-target
  `parameterizes` below), not framework merge.

### Methods (T16) — both `served: "appview"`

- **`m-get-reviews-for-place` (`getReviewsForPlace`)** — `kind: query`, `served: "appview"`,
  `input: {dataTypeId: dt-place}`, `returns: {dataTypeId: dt-review, list: true}`. The query input
  slot is legal on queries (DQ-23 broadening); the runtime place value rides `parameterizes`.
- **`m-get-places` (`getPlaces`)** — `kind: query`, `served: "appview"`,
  `returns: {dataTypeId: dt-place, list: true}`. No input (the full aggregated list).

The cross-repo merge engine is implementation (meta-pattern); the methods declare only I/O shape.
The `topology:appview` axis ticks on the **presence of these appview-served methods** (DQ-21).

### Components (T15 / T12) and the `parameterizes` edges (T11)

| id | binds (reqs · data · method) | realization | edge |
|---|---|---|---|
| `c-place-list` | r3 · `dt-place` · `m-get-places` | `componentType: list` (first-party) | `parameterizes → v-place-detail` (**drill-down, view-target**) |
| `c-place-detail` | r4, r2 · `dt-place`, `dt-review` · `m-get-reviews-for-place` | `open` (terminal) | parameterized **by** the selected place |
| `c-write-review` | r1 · `dt-review` | `componentType: form` (first-party) | reached from place-detail; `Review.place` = place in context |
| `c-place-search` | r5 · — | `open` (terminal) | `parameterizes → c-place-results` (**component-target**) |
| `c-place-results` | r6, r7 · `dt-place` · `m-get-places` | `componentType: list` (first-party) | parameterized **by** `c-place-search` |

- **`c-place-detail`** is the **`card:req-fanin`** (r4 + r2) and **`card:multi-datatype`** (`Place` +
  `Review`) component. It **binds the method** (`methodIds`, DQ-23/P7): the reviews render derives
  from `getReviewsForPlace.returns` (list of Review). An info-header-atop-a-reviews-list is a compound
  the closed `componentType` set has no single primitive for, so the realization is **`open`,
  accepted as terminal** (desired kind recorded in `name`; the #5 input-atop-list / #3 `c-timer`
  pattern). The completion predicate permits an open-terminal component.
- **`c-place-search`** is a no-data `do-ui` input → `open`-terminal (DQ-20 pattern). T15 keeps it
  **separate** from `c-place-results` (independent purpose — search-before-create dedup; the typed
  value is reused to decide add-vs-open), so T11 draws the **component-target** `parameterizes` edge —
  the previously-unexercised species (#5 debt), now genuinely exercised.

### Views (T12)

- **`v-home`** — `[c-place-list, c-place-search, c-place-results]` (the browsable place list **and**
  search-before-create — searching/adding a place is a home/browse affordance, reached when your place
  isn't in the list, so it lives here rather than inside a specific place's detail; QA fix A,
  2026-06-08).
- **`v-place-detail`** — `[c-place-detail, c-write-review]` (a selected place's info + its aggregated
  reviews, and the write-review affordance — the place in context comes from the home drill-down).

### No-invention check

Every domain word traces to the co-spec or the ratified extension; every framework question is a
closed template (T13 topology, T16 methods, T15 grouping, T11 `parameterizes`, T12 realization). The
**"my reviews" view + review-card reuse** (`view:multi`, `card:component-reuse`) are **not** built —
deliberately left as separate coverage debt (not ratified), per the extension's explicit scope note.

## Resume here

**Done.** #6 is `complete` — self-contained true-document at `examples/apps/06-reviews-board.appspec.json`,
coverage entered (`topology:appview` first exercise; `arch:mixed`; `card:multi-datatype`;
`card:req-fanin`; both `parameterizes` species). No new Red surfaced. **Coverage debt carried
forward:** `view:multi` and `card:component-reuse` (the "my reviews" view / review-card reuse) — a
future example, not #6.

## Notes for running the interview

- Run before #9 — it isolates the appview half the capstone builds on.
- The agent may parse the co-spec prose as an interview *helper*; the real wizard does no AI parsing
  (`decisions.md` 2026-05-18). The Green graph here is one a no-AI wizard could have produced from
  closed Q&A (every domain word re-supplied; every framework question a closed template).
- The Definition under-specifies the place-selection affordance (DQ-24) — a co-spec extension is the
  honest unblock there, not invention from the provisional sketch.
