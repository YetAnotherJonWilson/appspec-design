# Example #1 — Single-user grocery list (with multiple lists)

**Status: complete** — 2026-05-27; re-classified 2026-05-31 under the four-category refactor
(decisions 2026-05-31). r1/r2 (user-driven writes) are now `do-data`; r3/r4 (app reads-and-
displays) are now `read`. The OQ2-default-datapoint framing on r3/r4 retires (`read` is the
cell, no longer a `do` defaulted from OQ2). With DQ-6 and DQ-7 ratified and the A4 co-spec
extension green-lit (all `decisions.md` 2026-05-27), the completion run built the full A′ chain
end-to-end: the picker→list movement is a **drill-down** edge on the picker component
(view-level structure, not a navigate requirement; DQ-6); each component's render is **derived**
from its realization (`componentType` for c1/c2/c3, `origin: first-party`; DQ-7); v2 ("single
list") exists as a real view with the item-list (c3, fulfilling r4) and the add-form (c2). The
self-contained `.appspec.json` is emitted (`01-grocery-list-single-user.appspec.json`,
also re-classified). **No open Red branch.** Axis tags entered in `notes/coverage-matrix.md`:
`arch:do-led`, `req:do-data`, `req:read`, `data:new-lexicon`, `topology:single-writer`,
`card:answer-fanout` (a3 → see + select-via-drill-down), plus `view:multi-nav` (drill-down) and
the **committed combo** `data:new-lexicon, hand-authored`. (r2's component-level fulfillment
stays co-spec-undetermined — no create-list UI described — and is **noted and stopped**, not
invented; its settled contribution is implying the `List` type.)

## Definition (co-spec)

A single-user grocery list app where the user keeps multiple **named** lists (e.g. "Target",
"IGA Grocery Store", and maybe others — "like when I go to the mall"). One user, their own repo,
plain CRUD — **single-writer**. The simplest baseline example for the AppSpec coverage matrix and
the first test of A′ on a **do-led** app. Example #2 will be the same app shared between two users
— see `decisions.md` (2026-05-17).

### Answer nodes (verbatim user free text — the agreed intent)

- **A1** — "I want to be able to add an item"
- **A2** — "I need multiple lists — one for my Target shopping order, and one for my IGA
  Grocery Store, and maybe others, like when I go to the mall"
- **A3** — "I see a header that says, 'Select a grocery list', and below that I see two
  options to choose from: Target and IGA Grocery." (Answer to "what's the first thing you
  see?")
- **A4** — "When I open one of my lists, I see the items on it." *(Co-spec extension, green-lit
  2026-05-27 — the v2 item read that A1–A3 didn't include. Drives v2's item-read `read` requirement
  (re-classified 2026-05-31): a `list` of grocery-item filtered to the opened List.)*

### Co-spec data shapes (grounded, reusable)

- **grocery-item** `{ name: text, list: → List (optional) }`
- **List** `{ name: text }`
- Topology: **single-writer** — one user, their own repo. "The list" is not a global object;
  the user's lists and items are simply the records in their repo.

## Target coverage

**Drives the committed combo** `data:new-lexicon`, hand-authored (the valid-AppSpec test on a
data app). Also `arch:do-led`, `req:do-data` (writes — r1, r2), `req:read` (data-backed reads —
r3, r4; their own first-class cell after the 2026-05-31 four-category refactor),
`data:new-lexicon`, `topology:single-writer`, `card:answer-fanout` (a3 → r3 see + the drill-down
select), and `view:multi-nav` — **drill-down** variant (the picker → single-list edge; DQ-6).
It is the do-led / new-lexicon / single-writer baseline, the action-side mirror of #4.
**Does NOT cover** chrome navigation (DQ-6: `view:multi-nav` chrome still needs a separate example),
appview/multi-writer topologies, widgets, or computed methods.

## Established (run output)

Completion run of the block-on-Red harness — 2026-05-27, applying ratified A′ / DQ-6 / DQ-7 and
the green-lit A4 co-spec extension. The full `Answer → Requirement → Data type → Component → View`
chain is built and **Green** end-to-end. **No open Red branch.**

**Node counts:** 4 answers · 4 requirements · 2 data types · 3 components · 2 views.

### Archetype (T1) — Green

- **`archetype: do-led`.** The co-spec is transactional (add items, keep lists). Sets the do-led
  entry path (T2 asks "what's something a user should be able to *do*?").

(Topology is no longer at the app level — DQ-8 / DQ-12 ratified 2026-05-28 — and is set
per-data-type below.)

### Answer nodes (T2) — Green

The four agreed verbatim answers (A1/A2/A3/A4 above) become Answer nodes `a1`/`a2`/`a3`/`a4`,
carrying the text verbatim. The wizard derives no structure from them.

### Classification (T3) → Granularity (T3.5) → Requirements — Green

T3 (post-2026-05-31 four-category refactor) asks two structural questions: **Q1 substrate**
("does this involve data — PDS records?") and **Q2 actor** ("is this something *you* do, or
something *the app* does on its own?"). All four answers here are data-backed (items and lists
are records); the actor question splits the user-driven writes (a1, a2) from the app-driven
reads (a3, a4). (DQ-6: there is no "movement" option — the picker→list movement is not
classified here; it surfaces later as view-level structure on c1.)

- **a1 → r1.** T3: Q1 yes (a `grocery-item` record), Q2 user (the user adds it) ⇒ `do-data`.
  T3.5: one purpose ⇒ keep-as-one. **r1** — `type: do-data`, `answerIds: [a1]`,
  `description: "add an item"`. T4: verb *add*, object *item*. Queues T6 (attach data) →
  `grocery-item`.
- **a2 → r2.** T3: Q1 yes (`List` records), Q2 user (the user keeps/creates them) ⇒ `do-data`.
  T3.5: A2 ("I need multiple lists") decomposes (strict + T3.5) into a purpose-level **list
  requirement** — the user keeps multiple named lists — which then *implies* the `List` data
  type (it does **not** edge to the data column; OQ1 strict). The co-spec grounds one purpose
  here ("I need multiple lists" = having/keeping them); the seeing/selecting purpose is A3's,
  not A2's. **r2** — `type: do-data`, `answerIds: [a2]`, `description: "keep multiple named
  lists"`. Queues T6 → new `List` type.
- **a3 → r3.** T3: Q1 yes (the options are the user's `List` records), Q2 app (the app displays
  them) ⇒ `read`. T3.5: A3's see-and-select **decomposes** (`card:answer-fanout`) into one read
  requirement (seeing the lists) plus a **selection** which — post-DQ-6 — is not a requirement
  but a **drill-down** on the read component (c1.`parameterizes`). **r3** — `type: read`,
  `answerIds: [a3]`, `description: "see my lists"` — a data-backed read in its own first-class
  cell after 2026-05-31 (OQ2 closed by the same refactor). The header text **"Select a grocery
  list"** is **content on the component** (A′ / DQ-3), not a `show` requirement — it composes
  on c1's `contentNodes[]`.
- **a4 → r4** (the v2 item read; co-spec extension green-lit 2026-05-27). T3: Q1 yes (items are
  records), Q2 app (the app displays the filtered item list) ⇒ `read`. T3.5: one purpose ⇒
  keep-as-one. **r4** — `type: read`, `answerIds: [a4]`, `description: "see the items on the
  opened list"`. The "filtered to the opened List" scoping is provided by v2's drill-down
  context (the selected `List` record from c1's `parameterizes`), not by a separate requirement.

### Data types (T6 → T7/T8/T9/T13 sub-flow) — Green; co-spec-grounded

Reached through requirements (strict chain). Both types are new lexicons (`data:new-lexicon`),
collections (T7 "a thing you keep several of?" = yes), co-spec-named (T8), with co-spec fields
(T9). Each type's topology (T13, DQ-8 / DQ-12) is **`single-writer`** — the co-spec's "one user,
their own repo" mapped to T13's closed set.

- **dt-item — `grocery-item`** (collection, source new, `topology: single-writer`). Implied by
  **r1** (writes) and read by **r4**.
  - `name: text` (required) — a single descriptive string ("milk", "1 can of Chunky's Beef Stew").
    Quantity/size/detail are carried as free text, not structured (co-spec).
  - `list: reference → dt-list` (optional) — added **additively** as an evolution event once
    `List` exists (`decisions.md` 2026-05-18: optional/additive keeps existing records valid). An
    added item lands on at most one list.
- **dt-list — `List`** (collection, source new, `topology: single-writer`). Implied by **r2** and
  read by **r3**.
  - `name: text` (required) — "Target", "IGA Grocery Store". User-created, open-ended.

### Components (T12 realization) — Green; DQ-7 applied

Each component carries `bindings` (requirements + data) and exactly one **realization** — a
framework `componentType` (closed-top primitive). Render is **derived** from the type + the
bound data type's fields; not stored. **`origin` is derived from the realization** (DQ-7):
`componentType` ⇒ `first-party`.

- **c1 — "list picker"** — `componentType: "list"`, `origin: first-party`,
  `bindings: { requirementIds: [r3], dataTypeIds: [dt-list] }`. Renders the `List` collection as
  selectable items. Carries a static `heading` `contentNode` "Select a grocery list" (DQ-5).
  Placed in **v1**. **Drill-down (T11):** `parameterizes: v2` — selecting a List record opens that
  list's detail view (the data-determined master-detail edge; DQ-6, not a requirement, not chrome).
- **c2 — "add-item form"** — `componentType: "form"`, `origin: first-party`,
  `bindings: { requirementIds: [r1], dataTypeIds: [dt-item] }`. The add-an-item affordance.
  Placed in **v2** (the single-list view: an item added here lands on the opened List by virtue
  of v2's drill-down context).
- **c3 — "items on this list"** — `componentType: "list"`, `origin: first-party`,
  `bindings: { requirementIds: [r4], dataTypeIds: [dt-item] }`. Renders the `grocery-item`
  collection filtered to the opened List (the filter scope comes from v2's drill-down context,
  not from a separate requirement). Placed in **v2**. No `parameterizes` — items themselves do not
  drill into a further detail view (co-spec describes none).
- **r2's dedicated component — co-spec-underdetermined; noted and stopped (unchanged).** The
  co-spec describes no create/rename/delete-list UI; per the no-invention rule r2's
  component-level fulfillment is **not built**. r2's settled contribution is implying the `List`
  type.

### Views (T11 drill-down) — Green

Views are logical, not routes (`decisions.md` 2026-05-21). DQ-6: view-to-view navigation is
view-level structure; here it is the **drill-down** subkind, encoded on c1, not a requirement.

- **v1 — "list picker"** (the entry view). `componentIds: [c1]`. The user sees the picker; c1's
  `parameterizes` edge handles the transition to v2 when a list is selected.
- **v2 — "single list"** (the drill-down detail view). `componentIds: [c3, c2]`. The opened
  List's items (c3) over the add-item form (c2). The return-to-picker is an **implicit back**
  intrinsic to drill-down (`decisions.md` 2026-05-27: "implicit back — no chrome"); not encoded
  as a separate edge.

(`view:multi-nav` drill-down is exercised; chrome navigation — `view:multi-nav` chrome — is
**not** in this app and is left for a future example.)

### Widgets / methods — none (Green)

The co-spec names no widgets and no computed methods. Nothing to model.

### Self-contained AppSpec — emitted

The full hand-authorable `.appspec.json` is emitted as a peer artifact:
**`examples/apps/01-grocery-list-single-user.appspec.json`** (`decisions.md` 2026-05-16). It is
**self-contained**: every field is present in the JSON, defaults are schema-defined, no render is
stored (DQ-5/DQ-7: derived at build), and the drill-down v1→v2 transition is encoded as
`c1.parameterizes`. Validates against `schema/v0.md`.

## Interview — complete

The full A′ chain is built and Green, the realization leaf is encoded for each component, and
the drill-down edge resolves the v1↔v2 transition. No open Red branch. Axis tags entered in
`notes/coverage-matrix.md` on completion: `req:do-data`, `req:read`, `arch:do-led`,
`origin:first-party`, `data:new-lexicon`, `view:multi-nav` (drill-down), `card:answer-fanout`
(a3 → r3 + the drill-down select), `topology:single-writer`. Also ticks the committed combo
**`data:new-lexicon`, hand-authored** — the valid-AppSpec test on a data app.

## Notes for running the interview

- The interview is a tool for hashing out the example; the agent may parse the co-spec prose as
  an interview *helper*. The **real wizard does no AI parsing** (`decisions.md` 2026-05-18) — the
  resulting graph is one the no-AI wizard could have produced from closed Q&A: every domain word
  re-supplied from the co-spec, every framework question one of the closed templates.
- r2's component-level fulfillment is co-spec-underdetermined (no create-list UI is described);
  **noted and stopped** rather than invented.
- v2's item-filter-by-opened-List is a property of drill-down context (the selected `List`
  record is the v2 detail's subject), not a separate requirement or a stored predicate.

## Re-authored 2026-07-03 (DQ-46 / DQ-47 — audit-surfaced)

The first full consistency audit surfaced two defects in the emitted AppSpec; both ratified fixes are
applied (`decisions.md` 2026-07-03):

- **DQ-46 (exactly-one realization affirmed):** c1 carried both `componentType:"list"` and a heading
  contentNode. The heading is authored content, so it is now its own `show` content component —
  **c4 "picker heading"**, requirement **r5** fanning from a3 (whose text names the header verbatim;
  a3 → r3 + r5 is ordinary answer fan-out).
- **DQ-47 (generation gate):** r2 ("keep multiple named lists") was bound by no component — exactly
  the gap this file's run notes recorded as "noted and stopped rather than invented" — and nothing
  wrote a `List`, so the generated picker could never show one. Resolved by **binding**, not by the
  new `realization:"implicit"` mark (which would have been false here): new **c5 "add-list form"**
  (`form` over `dt-list`) binds r2 — a user-ratified extension in the DQ-24/DQ-29 co-spec-extension
  tradition.

v1 is now `[c4, c1, c5]`. Final graph: 4 answers · 5 requirements · 2 data types · 5 components ·
2 views. No coverage change (`show` + answer-fanout already covered).
