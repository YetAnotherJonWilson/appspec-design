# Example #1 — Single-user grocery list (with multiple lists)

**Status: in progress (unblocked 2026-05-27)** — DQ-6 and DQ-7 are now ratified (`decisions.md`
2026-05-27). The Green A′ chain for A1 (add an item), A2's list requirement, and A3's see/select is
built, and both former Red branches are resolved: the picker→list **movement is drill-down**
(view-level structure — the `opensView` edge, *not* a navigate requirement; DQ-6), and a
**component's realization** is `componentType` | `inlayComponentRef` with the render derived (DQ-7).
The co-spec extension is **green-lit (2026-05-27)** and recorded as **A4** below (the v2 item read).
What remains before `complete` is a single **completion run**: re-model v2 and the component leaves
under the resolutions, emit the self-contained `.appspec.json`, set `complete`, and enter coverage.
The **Definition (co-spec)** section below is the stable agreed intent (now including A4); the
**Target coverage / Where a run will block / Established (run output) / Resume here** sections still
describe the pre-ratification blocked state and are **superseded** — they will be rebuilt on the
completion run.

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
  2026-05-27 — the v2 item read that A1–A3 didn't include. Drives v2's item-read `do` requirement: a
  `list` of grocery-item filtered to the opened List.)*

### Co-spec data shapes (grounded, reusable)

- **grocery-item** `{ name: text, list: → List (optional) }`
- **List** `{ name: text }`
- Topology: **single-writer** — one user, their own repo. "The list" is not a global object;
  the user's lists and items are simply the records in their repo.

## Target coverage

**Drives the committed combo** `data:new-lexicon`, hand-authored (the true-document test on a
data app). Also `arch:do-led`, `req:do` (including a data-backed read — the OQ2 default datapoint),
`data:new-lexicon`, `topology:single-writer`, `card:answer-fanout` (A3 → see/select + the navigate
movement), and — if `navigate` survives — `req:navigate` + `view:multi-nav` (the committed
navigate test case). It is the do-led / new-lexicon / single-writer baseline, the do-side mirror
of #4. **Coverage is NOT yet entered** — the run ends blocked (navigate Red + data-bound render
Red), so no `complete` true-document exists.

## Where a run will block

- **The navigate wall (DQ-6, P3/P4 + OQ1-navigate sliver).** Selecting "Target" opens that
  list's view and offers a way back to the picker — a movement between two logical views
  (`decisions.md` 2026-05-21). Whether this is a real `navigate` requirement or collapses into
  view-level structure is the parked navigate question. A′ only foreclosed a direct
  `Answer → View` shortcut; it did **not** decide navigate's status. **Known stop point.**
- **The data-bound render wall (DQ-7).** A self-contained true-document must encode each
  component's render. DQ-5 (ratified) settled this for *static content* (`contentNodes[]`,
  render derived) but explicitly left **how a data-bound component's render is stored** open. #1's
  picker and add-form are data-bound, so emitting the `.appspec.json` leaf hits this. Surfaced by
  this run beyond the noted navigate wall.

## Established (run output)

Re-modeled under A′ (the 2026-05-21 R1/R2/R3 + V1/V2/C1 framing predated A′ and is superseded).
The Green chain `Answer → Requirement → Data type → Component(bindings) → View` is built for the
list-picker line and the add-item line; two leaves are Red-blocked (the navigate movement; the
data-bound render encoding).

**Node counts (Green / descriptive):** 3 answers · 3 requirements (+1 navigate requirement
blocked, not laid down) · 2 data types · 2 components (binding-level; render-encoding leaf
blocked) · 1 firm view (v1) (+ v2 blocked).

### Archetype (T1) — Green

- **`archetype: do-led`.** The co-spec is transactional (add items, keep lists). Sets the do-led
  entry path (T2 asks "what's something a user should be able to *do*?").
- **`topology: single-writer`.** Co-spec: one user, their own repo. The app has data types, so
  topology is required (DQ-4); `single-writer` is the co-spec value.

### Answer nodes (T2) — Green

The three agreed verbatim answers (A1/A2/A3 above) become Answer nodes `a1`/`a2`/`a3`, carrying
the text verbatim. The wizard derives no structure from them.

### Classification (T3) → Granularity (T3.5) → Requirements — Green

T3 fires "Is there data behind this?" for each answer; all three are data-backed (items and lists
are records), so each is a `do` and queues T3.5.

- **a1 → r1.** T3: data behind it? yes (an item is a record) ⇒ `do`. T3.5: one purpose ⇒
  keep-as-one. **r1** — `type: do`, `answerIds: [a1]`, `description: "add an item"`. T4: verb
  *add*, object *item*. Queues T6 (attach data) → `grocery-item`.
- **a2 → r2.** T3: data behind it? yes (lists are records) ⇒ `do`. T3.5: A2 ("I need multiple
  lists") decomposes (strict + T3.5) into a purpose-level **list requirement** — the user keeps
  multiple named lists — which then *implies* the `List` data type (it does **not** edge to the
  data column; OQ1 strict). The co-spec grounds one purpose here ("I need multiple lists" =
  having/keeping them); the seeing/selecting purpose is A3's, not A2's. **r2** — `type: do`,
  `answerIds: [a2]`, `description: "keep multiple named lists"`. Queues T6 → new `List` type.
- **a3 → r3 (Green) + a movement need (Red, see below).** T3: data behind it? yes (the options
  are the user's `List` records) ⇒ `do`. T3.5: A3 fans out. **r3** — `type: do`,
  `answerIds: [a3]`, `description: "see/select my lists"` — a **data-backed read**, modeled as
  `do` per the **ratified current behavior** (OQ2 update 2026-05-25: a data-backed read stays a
  `do`). _Note: this is the ratified default, not a resolution of OQ2 — the read-vs-write
  alternative stays open, tested by #5/#6, not here._ `card:answer-fanout`: a3 → r3 + the
  navigate movement.
  - The header text **"Select a grocery list"** is **content on the component** (A′ / DQ-3), not
    a `know` requirement — it composes on c1's `contentNodes[]`.

### Data types (T6 → T7/T8/T9 sub-flow) — Green; co-spec-grounded

Reached through requirements (strict chain). Both types are new lexicons (`data:new-lexicon`),
collections (T7 "a thing you keep several of?" = yes), co-spec-named (T8), with co-spec fields (T9).

- **dt-item — `grocery-item`** (collection, source new). Implied by **r1**.
  - `name: text` (required) — a single descriptive string ("milk", "1 can of Chunky's Beef Stew").
    Quantity/size/detail are carried as free text, not structured (co-spec).
  - `list: reference → dt-list` (optional) — added **additively** as an evolution event once
    `List` exists (`decisions.md` 2026-05-18: optional/additive keeps existing records valid). An
    added item lands on at most one list.
- **dt-list — `List`** (collection, source new). Implied by **r2**.
  - `name: text` (required) — "Target", "IGA Grocery Store". User-created, open-ended.

### Components (bindings Green; render-encoding leaf BLOCKED — DQ-7)

The binding edges (requirement ↔ component ↔ data type) and the picker's static heading are Green.
**How a data-bound component's render is stored** in the true-document is the open question DQ-5
explicitly scoped out — surfaced here as **DQ-7**. So each component's `origin` + render leaf is
**blocked**; only its bindings and (for c1) its `contentNodes[]` heading are settled.

- **c1 — "list picker".** `bindings: { requirementIds: [r3], dataTypeIds: [dt-list] }`. Carries a
  static `heading` content node "Select a grocery list" (Green, DQ-5 option 1). Renders the `List`
  collection as selectable options. Placed in **v1**. Render/origin leaf **BLOCKED (DQ-7)**.
- **c2 — "add-item form".** `bindings: { requirementIds: [r1], dataTypeIds: [dt-item] }`. The
  add-an-item affordance. Render/origin leaf **BLOCKED (DQ-7)**; its **view placement is also
  BLOCKED** — it lives in the single-list view (v2), which is part of the navigate branch (DQ-6).
- **r2's dedicated component — co-spec-underdetermined; not built.** A3 describes the picker
  *showing* two existing lists; the co-spec describes **no** create/rename/delete-list UI. So
  r2's component-level fulfillment (a create-list affordance, or the picker also serving r2 as a
  `card:req-fanin`) is **not determined by the co-spec**. Per the no-invention rule this branch is
  **noted and stopped**, not guessed — r2's settled contribution is implying the `List` type.

### Views (v1 Green; v2 + the V1↔V2 transition BLOCKED — DQ-6)

Views are logical, not routes (`decisions.md` 2026-05-21).

- **v1 — "list picker"** (the entry view). `componentIds: [c1]`. Green at the descriptive level —
  its one component is settled (c1).
- **v2 — "single list" — BLOCKED (DQ-6, navigate).** Selecting a list would open a view showing
  that list's name + items, with the add affordance (c2) and a way back to v1. The **existence of
  v2 as a distinct view, its contents, and the V1↔V2 movement** are the navigate-vs-view-structure
  question (P3/P4). Additionally, a "see a list's items" read for v2 has **no grounding answer** in
  the agreed co-spec (A1/A2/A3 don't describe the items view), so it is not modeled — it is both
  navigate-blocked and co-spec-ungrounded.

### Widgets / methods — none (Green)

The co-spec names no widgets and no computed methods. Nothing to model.

### Self-contained true-document — NOT yet emitted

Blocked on two leaves: the navigate movement (DQ-6) leaves the view graph (v2 + transition)
incomplete, and the data-bound render encoding (DQ-7) leaves c1/c2's render unrepresentable. When
both ratify, the `.appspec.json` lands. The Green skeleton so far:

```jsonc
{
  "appspec": "0",
  "app": { "name": "Grocery List" },
  "archetype": "do-led",
  "topology": "single-writer",
  "answers": [
    { "id": "a1", "text": "I want to be able to add an item" },
    { "id": "a2", "text": "I need multiple lists — one for my Target shopping order, and one for my IGA Grocery Store, and maybe others, like when I go to the mall" },
    { "id": "a3", "text": "I see a header that says, 'Select a grocery list', and below that I see two options to choose from: Target and IGA Grocery." }
  ],
  "requirements": [
    { "id": "r1", "type": "do", "answerIds": ["a1"], "description": "add an item" },
    { "id": "r2", "type": "do", "answerIds": ["a2"], "description": "keep multiple named lists" },
    { "id": "r3", "type": "do", "answerIds": ["a3"], "description": "see/select my lists" }
    // BLOCKED (DQ-6): a navigate requirement for the V1↔V2 movement (open a list / return) is
    // contested — P3/P4 / OQ1-navigate sliver. Not laid down.
  ],
  "dataTypes": [
    { "id": "dt-item", "name": "grocery-item", "cardinality": "collection", "source": "new",
      "fields": [
        { "name": "name", "type": "text", "required": true },
        { "name": "list", "type": "reference", "refTarget": "dt-list", "required": false }
      ] },
    { "id": "dt-list", "name": "List", "cardinality": "collection", "source": "new",
      "fields": [ { "name": "name", "type": "text", "required": true } ] }
  ],
  "components": [
    { "id": "c1", "name": "list picker",
      "bindings": { "requirementIds": ["r3"], "dataTypeIds": ["dt-list"] },
      "contentNodes": [ { "type": "heading", "text": "Select a grocery list" } ]
      // BLOCKED (DQ-7): data-bound render + origin encoding.
    },
    { "id": "c2", "name": "add-item form",
      "bindings": { "requirementIds": ["r1"], "dataTypeIds": ["dt-item"] }
      // BLOCKED (DQ-7): data-bound render + origin. View placement BLOCKED (DQ-6, v2).
    }
  ],
  "views": [
    { "id": "v1", "name": "list picker", "componentIds": ["c1"] }
    // BLOCKED (DQ-6): v2 "single list" (item read, add affordance c2) and the V1↔V2 transition.
  ]
}
```

## Resume here

Both open Reds are framework-decision Reds awaiting the user, not co-spec gaps:

1. **DQ-6 — navigate vs. view-structure (P3/P4, OQ1-navigate sliver).** Resolve whether the
   open-a-list / return-to-picker movement is a `navigate` requirement or view-level structure.
   Ratifying it unblocks: r-nav (or the v1↔v2 transition), v2's existence and contents, c2's view
   placement, and the `req:navigate` / `view:multi-nav` committed combo. (Note: a "see a list's
   items" read for v2 also needs an answer the agreed co-spec doesn't currently include — a
   co-spec extension, separate from the framework decision.)
2. **DQ-7 — data-bound component render encoding.** Resolve how a data-bound component's render is
   stored in the true-document (the leaf DQ-5 scoped out). Ratifying it lets c1/c2 encode their
   render and unblocks the self-contained `.appspec.json`.

On resume after both ratify: encode c1/c2's render, settle the v2/transition branch, emit the
true-document, set status `complete`, and enter coverage tags (`arch:do-led`, `req:do`,
`data:new-lexicon`, `topology:single-writer`, `card:answer-fanout`, and — per DQ-6 — possibly
`req:navigate` + `view:multi-nav`).

### Notes on running the interview

- The interview is a tool for hashing out the example; the agent may parse the co-spec prose as
  an interview *helper*. The **real wizard does no AI parsing** (`decisions.md` 2026-05-18) — the
  resulting graph is one the no-AI wizard could have produced from closed Q&A: every domain word
  re-supplied from the co-spec, every framework question one of the closed templates.
- r2's component-level fulfillment is co-spec-underdetermined (no create-list UI is described);
  noted and stopped rather than invented.
- Matrix coverage is entered only in `notes/coverage-matrix.md` when the example reaches
  `complete` — not yet, given the two open Reds.
