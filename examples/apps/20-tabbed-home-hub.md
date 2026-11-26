# Example #20 — Tabbed home hub (composite component / slot contract)

**Status: `complete` (completion run 2026-07-04)** — co-specified 2026-07-03 (composite choice = **tabs**,
agreed; the DQ-47 `realization:"implicit"` debt folded in, agreed); **first run 2026-07-03 blocked on one Red
(DQ-49) at T15 (confirmed at T12)** — the #16/#17 first-run posture, exactly as anticipated. **DQ-49 ratified
2026-07-04** (`notes/decisions.md` — six rulings) and propagated into `schema/v0.md` + `notes/wizard-flow.md`;
the completion run authored the composite branch over the new vocabulary, emitted the self-contained
`20-tabbed-home-hub.appspec.json`, and entered coverage — opening + ticking the **composite / slot-contract**
axis and ticking **`req:realization-implicit`** (the matrix's last open debt, cleared; see *Established →
Completion run* below). Forcing example for **OQ8 — composite components** (opened 2026-07-03, user-proposed in
the DQ-46 label discussion; **resolved by DQ-49**). Isolation-clean: it is **the #1/#2 owned-checklist machinery
+ exactly one new factor** — a community-defined **tabs composite** that combines existing components and
supplied values through a **declared slot contract**.

**WILL block on Red — by design (the #16/#17 first-run posture).** The construct it forces is explicitly open in
`notes/open-questions.md` OQ8 and nowhere authored-ahead: today's component layer is two-level and flat (one
primitive, one opaque Inlay ref, or a flat `contentNodes` list; views group components flatly). Nothing lets a
component take **other components (and plain values) as bindable inputs**. When the run reaches the tabbed unit,
there is nowhere to record the composite's contract or the builder's fills — `inlayComponentRef` is an opaque
AT-URI with no parameter surface — so the run is **expected to stop and queue a Red** (prospective **DQ-49**),
not invent the slot shape. This file is the co-spec the run is delegated over; it deliberately does **not**
pre-decide that shape.

## Definition (co-spec draft)

A single-page **home hub**. The user keeps two lists — **Chores** and **Groceries** — and wants them on one
page inside a **tabbed section**: two labeled tabs ("Chores" / "Groceries"), exactly one visible at a time; each
tab holds that section (its checklist and its add-form). Above the tabbed section sits a page heading. Both
lists are ordinary owned data (add, check off, remove); the two collections stay separate — chores never mix
into groceries.

**The tabbed section is a selected composite, not built in the wizard.** Per the OQ8 proposal's three
properties: (1) the tabs component is **defined elsewhere** (a community-published composite, the Inlay
register — DQ-7's open register; no third home); (2) its definition **declares what it requires to be bound** —
a slot contract, roughly "N panels (component-shaped) + N tab labels (value-shaped)"; (3) the builder uses it by
**selection and supply** — picks existing components for the panel slots, types plain text for the label slots.
Explicitly NOT in scope: designing/authoring the composite inside the App Wizard (that stays with Inlay tools;
the wizard only selects and binds).

**The one new factor.** Everything except the composite is settled machinery: owned single-writer collections
(#1), the `checklist` realization + add-`form` split (#2), the DQ-46 own-`show`-component heading, the DQ-47
gate. The genuinely new move is the composite selection + binding: **components and plain values as INPUTS to
another component** — a new edge kind in the graph.

## The forcing question (what this example exists to surface)

> How does the spec record that a component is a **composite** — a selected definition that declares a **slot
> contract** — and how does it bind the builder's **fills** (existing components for component-shaped slots,
> supplied plain values for value-shaped slots)?

Sub-questions the Red should carry (context only, **not** pre-decided — these are OQ8's list, sharpened by this
app):

- **Binding shape** — something like `bindings.slots` (fills = component refs or supplied values)? The
  supplied-value case brushes the restored-but-unexercised `widgets[]` hole.
- **Definition resolution** — the DQ-19/DQ-33 pattern is the established precedent (consult the definition live
  at authoring as the slot-picker, store the thin reference + the builder's choices; do not inline the
  definition). The Red should confirm or challenge it, not silently assume it.
- **Slot arity** — does a component-shaped slot take exactly ONE component, or an ordered list? This app forces
  the question honestly: each tab's natural content is TWO components (the section's checklist + its add-form).
- **Tree bookkeeping** — does a slotted child stay in `components[]` (traceability says yes)? Does it leave the
  view's `componentIds` (the composite represents it there)?
- **Requirement linkage** — the tabbed unit has its own honest requirement (`do-ui`: switching is non-data UI
  state). Does the composite bind that alone, inherit the union of its children's requirements, or both?
- **Value-shaped slots vs. DQ-46** — DQ-46 ruled a label over a data component is its own `show` content
  component; a tab label rides the slot contract instead. Is a supplied slot value a genuinely different thing
  from an authored label (contract fill vs. freestanding content), or does DQ-46's ruling reach here too?

## Target coverage

#20 has two jobs:

- **Composite / slot-contract binding — first exercise** (prospective new axis, opened by the ratifying
  decision DQ-49) — a component realized by a community composite definition with component-shaped and
  value-shaped fills.
- **`req:realization-implicit` — first exercise (the matrix's ONE open debt, DQ-47, folded in by agreement).**
  The requirement "chores and groceries stay separate lists" is satisfied by the data model itself (two distinct
  collections; each component binds one). Nothing needs writing and no component could bind it — the honest
  T19-gate answer is `realization:"implicit"`. **Contrast with #1's r2** (which DQ-47 fixed by BINDING, not
  implicit): there, named `List` records had to exist, so something had to write them; here, the separation is a
  structural property, not producible data. This is the mark's intended use.

**Not #20's job (already covered; fine if they fall out, do not contrive):** `req:do-data`/`read` (#1/#2),
`req:do-ui` (#3), `req:show` + DQ-46 heading-as-own-component (#1/#2 re-authored), `arch:do-led`,
`data:new-lexicon`, `topology:single-writer`, `card:multi-datatype`, `card:req-fanin` (checklist binds its
pair), `componentType:"checklist"`/`"form"` (#2), `origin:inlay` (#7 — the *value*; #20 exercises the
open-register *contract*, which is the new thing). Both data types are `origin:manual` (unmarked default). No
methods, no `parameterizes`, **one view** by construction.

## The honesty guardrails — FOUR lines to hold for #20

1. **Composite ≠ layout (the OQ8 headline).** The tabs unit earns in-spec status by **integrated behavior of
   its own** — exactly-one-panel-visible switching driven by labeled selection; the *combination* is the
   component. It must not degrade into "put these components in a box" — pure grouping is design, extruded from
   the model, the generator's job (DQ-46 ruled the label case exactly this way). If the run finds itself
   modeling a semantics-free wrapper, the framing has drifted — stop.
2. **Tabs (in-page component) ≠ menu chrome nav (#11).** A `menu` nav component connects **views** (app-level
   chrome, `bindings.viewIds` + `nav`); the tabbed unit is a component **inside one view**, alongside components
   that stay on screen regardless of the active tab (the heading). No view graph, no `navControlType`, no second
   view. If the run reaches for "two views + menu" the intent is being re-modeled — the co-spec intent is a
   page-internal control (the #13 direct-vs-menu discipline: hold the line, don't queue it).
3. **Slotted children stay first-class.** The panel fills are existing components with their own requirement +
   data bindings, authored by the normal flow (T15/T12) before the composite consumes them. The composite must
   not swallow or inline their definitions — nor inline its own (thin reference, the DQ-19/DQ-33 pattern). How
   the bookkeeping records containment is the Red's question; that the children remain visible, traceable
   components is not.
4. **The implicit mark is for the structural requirement ONLY.** Exactly one requirement (`separate lists`)
   passes the T19 gate as `realization:"implicit"`. Every other requirement is bound. Do not let the mark leak
   onto anything a component honestly realizes (that would repeat the #1-r2 mistake in reverse).

## Provisional model sketch — pre-interview, NOT decided

- **Archetype:** `do-led` (owning and working two lists is the value).
- **Data types (both `source:"new"`, `topology:"single-writer"`, `cardinality:"collection"`, origin unmarked =
  manual):**
  - `dt-chore` — `Chore { name:text!, status:enum(open|done, tombstone) }` (the #1/#2 item shape).
  - `dt-grocery` — `Grocery { name:text!, status:enum(needed|bought, tombstone) }`.
- **Answers:**
  - `a1` — intent: "one home page where I manage my chores and my grocery list side by side — a tabbed section
    with one tab for each, a page title above it, and the two lists kept separate."
- **Requirements (a1 fans out — `card:answer-fanout`):**
  - `r1` `do-data` — "add, check off, and remove chores."
  - `r2` `read` — "see my chores list."
  - `r3` `do-data` — "add, check off, and remove groceries."
  - `r4` `read` — "see my groceries list."
  - `r5` `show` — "a page title above the tabbed section" (DQ-46: its own small `show` component).
  - `r6` — "chores and groceries stay separate lists" → **`realization:"implicit"`** at the T19 gate (the DQ-47
    fold-in; see Target coverage).
  - `r7` `do-ui` — "switch between the two sections with labeled tabs" (non-data UI state — the active tab).
    **The composite's own requirement; how it links is a Red sub-question.**
- **Components:**
  - `c-heading` — `show` content component (`contentNodes: [heading]`), binds `r5`. First-party.
  - `c-chores` — `componentType:"checklist"` over `dt-chore`, binds `r1`+`r2` (`card:req-fanin`, the #2 c3
    pattern; `componentConfig` maps `name`→label, `status`→checkbox).
  - `c-add-chore` — `form` over `dt-chore`, binds `r1`.
  - `c-groceries` — `componentType:"checklist"` over `dt-grocery`, binds `r3`+`r4`.
  - `c-add-grocery` — `form` over `dt-grocery`, binds `r3`.
  - `c-tabs` — **THE COMPOSITE — blocked.** A community tabs definition selected from the open register;
    contract ≈ two panel slots (fills: [`c-chores`, `c-add-chore`] and [`c-groceries`, `c-add-grocery`] — or
    one component each, per the arity sub-question) + two label slots (supplied values "Chores" / "Groceries").
    Binds `r7` (and/or inherits — the linkage sub-question). **No schema slot exists for any of this.**
- **View:**
  - `v-hub` (`view:single`) — the page: `c-heading` + the tabbed unit. Whether the four slotted children also
    appear in `componentIds` is the bookkeeping sub-question. No second view, no nav, no `parameterizes`.

## Where a run will block (anticipated)

**Primary expectation: ONE Red (prospective DQ-49) — the composite slot contract.** The run lays the Green
prefix unproblematically — both data types, r1–r7 (r6 marked implicit at the T19 gate, which is authored-ahead
DQ-47 vocabulary and should NOT block), the five ordinary components, the single view — and reaches the tabbed
unit at **T15/T12** (grouping/realization — whichever the flow hits first). There it **stops and queues the
Red** with the full forcing question above (binding shape; definition resolution; slot arity; tree bookkeeping;
requirement linkage; value-slots vs. DQ-46), **proposing nothing** — the #16/#17 first-run posture.

Latent micro-Reds the co-spec steers clear of — do **not** open these unless genuinely and separately blocked:

- **Collapse to menu nav (guardrail 2).** Two views + `menu` chrome is a different app than the one specified.
  Hold the line; no queue entry.
- **Tab labels as `show` components.** The DQ-46 tension is real but belongs INSIDE the DQ-49 Red as a
  sub-question, not as its own queued item.
- **A `widgets[]` template.** Supplied values brush the NonDataElement hole; note the adjacency in the Red's
  context, do not open the widgets question.
- **In-wizard composite authoring.** Out of scope by the OQ8 proposal itself (the wizard selects and binds;
  authoring stays with Inlay tools). Not a gap, a boundary.
- **Curated-register promotion.** Whether "tabs" someday earns a closed-top `componentType` via the DQ-7
  promotion pathway is not the run's call; #20 exercises the open-register composite.

## Notes for running the interview

- **Expect to BLOCK — the #16/#17 first-run posture.** The construct is explicitly OQ8-open, nowhere
  authored-ahead; the honest outcome is a queued Red (prospective DQ-49), status `blocked`.
- **Build the full Green prefix first, then stop cleanly at the composite.** Everything except `c-tabs` is
  settled machinery — author it (so the queued Red carries a concrete, mostly-built graph), including the
  T19 gate pass with `r6.realization:"implicit"` (authored-ahead DQ-47 vocabulary — Green, and the matrix's one
  open debt). Then block on the missing slot-contract construct. Queue the Red with the forcing question; do
  **not** invent the binding shape or any alternative.
- **Hold ALL FOUR honesty lines** — most importantly that the composite earns its place by integrated behavior
  (not layout), and that tabs are an in-page component, not #11's menu chrome re-badged.
- **On ratification:** if the Red resolves to a slot-contract construct (whatever shape the user ratifies), a
  completion run authors the graph, emits `examples/apps/20-tabbed-home-hub.appspec.json`, and a new coverage
  axis (composite / slot-contract binding) is opened and ticked in `notes/coverage-matrix.md` — alongside the
  `req:realization-implicit` tick, clearing the matrix's last debt. An accordion sibling would then be Green
  over the same vocabulary (the #12/#13 pattern) and is NOT queued unless the tick is wanted.

## Established (run output)

**First run 2026-07-03 blocked on one Red (DQ-49) at T15, confirmed at T12** — the #16/#17 first-run posture,
exactly as anticipated. The full Green prefix was authored so the queued Red carries a concrete, mostly-built
graph; the single blocked thing is the **composite slot contract** (the tabbed unit — nowhere to record the
composite's contract or the builder's fills; `inlayComponentRef` is an opaque AT-URI with no parameter surface).

Green prefix (the #1/#2 owned-checklist machinery — chain resolved end-to-end except the one blocked unit):
**1 answer · 7 requirements · 2 data types · 0 methods · 5 components · 1 view.**

- **T0 (no mutation):** fit-framing pass — PDS data is the spine (own and work two checklists; the tabbed
  section is presentation over that data). Good fit; advisory only.
- **T1 — archetype `do-led`** (owning and working the two lists is the value). App metadata (DQ-48):
  `app.name: "Home hub"`, `app.description: "One home page for my chores and my grocery list, in a tabbed
  section."` (re-supplied from the co-spec's words); `app.author` derived from the signed-in identity.
- **`a1`** (T2) — verbatim co-spec intent: "one home page where I manage my chores and my grocery list side by
  side — a tabbed section with one tab for each, a page title above it, and the two lists kept separate."
- **T3 / T3.5 — `a1` broken down (`card:answer-fanout`) into seven requirements** (each cell derived from the
  two structural questions — substrate, then actor — never by naming the type):
  - **`r1` `do-data`** — "add, check off, and remove chores" (data substrate, user actor).
  - **`r2` `read`** — "see my chores list" (data substrate, app actor).
  - **`r3` `do-data`** — "add, check off, and remove groceries."
  - **`r4` `read`** — "see my groceries list."
  - **`r5` `show`** — "a page title above the tabbed section" (non-data substrate, app actor — the DQ-46
    own-`show`-component heading).
  - **`r6` `read`** — "chores and groceries stay separate lists" (data substrate — it is about the stored
    collections; app actor — keeping/presenting them separate is nothing the user performs; T6 answered
    `skip for now` — no single type to attach, no component could bind it). **Passed the T19 gate as
    `realization:"implicit"`** — see the gate note below.
  - **`r7` `do-ui`** — "switch between the two sections with labeled tabs" (non-data substrate — the active tab
    is UI state; user actor). **The composite's own requirement — its branch is blocked (DQ-49).**
- **Data-modeling sub-flow → two owned types** (both `source:"new"`; T7 `cardinality:"collection"`; T13
  `topology:"single-writer"` — no T14 (single-writer doesn't merge); no T17 (manual is the unmarked default —
  `origin` absent). Fields (T9, all co-spec-named, closed-set types):
  - **`dt-chore`** — `Chore { name:text!, status:enum[open|done|removed]! }`.
  - **`dt-grocery`** — `Grocery { name:text!, status:enum[needed|bought|removed]! }`.
  - *(T9-enum note:)* the co-spec's "tombstone" notation is authored as the third `removed` value (the #2
    naming); **no `tombstoneValue` slot is set** — T9-enum step 2 fires only on `multi-writer-merge` and is
    skipped on single-writer types per the flow. Non-blocking; the checklist's remove affordance works over the
    plain value.
- **T15 — component formation:** one component per requirement, except each checklist binds its section's pair
  (`card:req-fanin`, the #2 c3 pattern). **T12 realizations (all five first-party, Green):**
  - **`c-heading`** — `show` content component, binds `r5`; `contentNodes: [ { type:"heading", text:"Home
    hub" } ]` (DQ-46: its own small component; no decorative content on any data component).
  - **`c-chores`** — `componentType:"checklist"` over `dt-chore`, binds `r1`+`r2`;
    `componentConfig { labelField:"name", checkedField:"status", checkedValue:"done", uncheckedValue:"open" }`.
  - **`c-add-chore`** — `componentType:"form"` over `dt-chore`, binds `r1`.
  - **`c-groceries`** — `componentType:"checklist"` over `dt-grocery`, binds `r3`+`r4`;
    `componentConfig { labelField:"name", checkedField:"status", checkedValue:"bought", uncheckedValue:"needed" }`.
  - **`c-add-grocery`** — `componentType:"form"` over `dt-grocery`, binds `r3`.
  - **🟥 BLOCKED at T15 → DQ-49: the tabbed unit (`c-tabs`) was NOT formed.** Forming its component node
    already presumes answers the schema does not have — what its `bindings` may contain (a slot surface?),
    whether its `requirementIds` hold r7 alone or inherit its children's (the linkage sub-question), whether
    the four slotted children stay in the view (the bookkeeping sub-question). **Confirmed at T12:** no
    realization can carry a slot contract — the closed `componentType` set has no tabs; `inlayComponentRef` is
    an **opaque AT-URI with no parameter surface** (nowhere to record the contract ≈ two panel slots + two
    label slots, or the fills [`c-chores`,`c-add-chore`] / [`c-groceries`,`c-add-grocery`] + "Chores"/
    "Groceries"); `contentNodes` is static content; `open` would discard the structure the co-spec supplies.
    Queued as **DQ-49**, proposing nothing.
- **T20 — view formation → `v-hub` (`view:single`):** the one-view default, holding all five realized
  components in authoring order — `componentIds: [c-heading, c-chores, c-add-chore, c-groceries,
  c-add-grocery]`. **Final membership is pending DQ-49** (whether slotted children leave `componentIds` once
  the composite consumes them, and where the composite itself sits); the default placement is local and
  reversible. No second view, no nav (T10 not triggered), no `parameterizes`.
- **T19 — generation gate, exercised over the ledger:**
  - **`r6` → `realization:"implicit"`** (the "it's already covered" answer — authored-ahead DQ-47 vocabulary,
    Green; the matrix's one open debt, exercised). The claim is honest and deliberate: the separation is a
    **structural property of the data model** — two distinct collections, each component binding exactly one —
    not producible data; nothing needs writing and no component could bind it. **Contrast with #1's r2** (fixed
    by BINDING, not the mark): there, named `List` records had to exist, so something had to write them.
  - **`r7` → "build it"** — the honest gate answer, which lands exactly on the blocked composite (DQ-49). The
    mark did **not** leak onto r7 or anything else; every requirement except r6 is bound (r7's binding is the
    blocked branch).

**All FOUR honesty lines held:**
1. **Composite ≠ layout.** The tabbed unit was carried as a component with **integrated behavior of its own**
   (exactly-one-panel-visible switching driven by labeled selection — r7's do-ui substance); the run never
   re-framed it as "put these components in a box," and formed no semantics-free wrapper.
2. **Tabs ≠ #11's menu chrome.** One view, no `bindings.viewIds`, no `navControlType`, no second view — the
   tabbed unit is an in-page component inside `v-hub`, alongside `c-heading` which stays on screen regardless
   of the active tab. The run did not reach for "two views + menu"; the #13 direct-vs-menu discipline held with
   no queue entry.
3. **Slotted children stay first-class.** The four panel fills are ordinary components with their own
   requirement + data bindings, authored by the normal flow (T15/T12) **before** the composite consumes them;
   nothing was swallowed or inlined. How the bookkeeping records containment is inside the DQ-49 Red; that the
   children remain visible, traceable components is not.
4. **The implicit mark is on r6 ONLY.** Exactly one requirement passed the gate as `realization:"implicit"`;
   r1–r5 are bound, r7's gate answer is "build it" (blocked), and the mark leaked onto nothing a component
   honestly realizes.

The latent micro-Reds the co-spec steers clear of (menu-nav collapse; tab-labels-as-`show`-components — the
DQ-46 tension rides inside DQ-49 as its sixth sub-question; a `widgets[]` template — adjacency noted inside the
Red only; in-wizard composite authoring — a boundary, not a gap; curated-register promotion — the DQ-7 pathway's
call) were **held, not opened** — none invented, none separately queued; the single legitimate Red is the
composite slot contract.

### Completion run 2026-07-04 — DQ-49 ratified; the composite authored; AppSpec emitted; coverage entered

Completion run over the ratified, propagated DQ-49 (`notes/decisions.md` 2026-07-04 — six rulings: `bindings.slots`
fill surface; thin-reference via the existing `inlayComponentRef`; definition-owned arity + the three-rung
enforcement ladder; slotted children first-class in `components[]` and out of the view's `componentIds`; the
composite binds only its own requirement; a supplied slot value is a contract fill, distinct from DQ-46 content).
The formerly-blocked branch was authored onto the Green prefix, making the whole graph a self-contained,
fully-Green AppSpec — **no new Red**. Emitted at `examples/apps/20-tabbed-home-hub.appspec.json`.

**Final counts:** 1 answer · 7 requirements · 2 data types · 0 methods · **6 components** · 1 view.

**The composite authored (`c-tabs`):**
- **T15 — formation (DQ-49 ruling 5):** `c-tabs` binds **only its own requirement** —
  `bindings.requirementIds: ["r7"]` (the tab-switching `do-ui`, the unit's integrated behavior). The four
  slotted children keep their own requirement + data bindings; containment is recorded by slots, not
  requirement grouping. Every requirement keeps exactly one realizing component.
- **T12 — realization (rulings 1/2/3/6):** `inlayComponentRef:
  "at://did:plc:templatehub/community.appspec.inlay/tabs"` (a community tabs definition from the open Inlay
  register — the #7 AT-URI spelling; derived `origin:"inlay"`). Thin reference confirmed: the definition's
  contract (two component-shaped panel slots + two value-shaped label slots) drove the slot-filling dialog live
  at authoring and is never inlined. Fills in **`bindings.slots`**:
  - `tab1Label: { value: "Chores" }` · `tab2Label: { value: "Groceries" }` — value-shaped **contract fills**
    (inputs the definition demands, meaningless standing alone — distinct from `c-heading`'s freestanding
    DQ-46 content, ruling 6).
  - `tab1Panel: { componentIds: ["c-chores", "c-add-chore"] }` · `tab2Panel: { componentIds: ["c-groceries",
    "c-add-grocery"] }` — component-shaped fills, each an **ordered list** (the definition's arity: each tab's
    natural content is TWO components, its checklist + its add-form; the same flat ordering views use — no
    wrapper component, DQ-46's extrusion held). Enforcement: the panel slots declare no constraint (a tab panel
    takes anything); all four fills are closed-`componentType` components — ladder rung (a), checked
    in-document. Value fills are always rung (a).
  - `bindings.dataTypeIds: []` — the composite binds no data of its own (r7 is non-data UI state); the data
    bindings stay on the children.
- **Bookkeeping (ruling 4):** the four slotted children **left `v-hub`'s `componentIds`** — final top level =
  `["c-heading", "c-tabs"]` (the heading stays on screen regardless of the active tab; the composite represents
  its children). All six components stay first-class in `components[]`; every trace line survives.
- **T19 re-check (gate clean):** every requirement bound (r1–r5 by the five ordinary components, r7 by
  `c-tabs`) or honestly implicit (r6, the mark on r6 only); every component placed — two at `v-hub`'s top
  level, four in `c-tabs`' slots (**slot placement counts as placed**, the DQ-49 clause).

**All FOUR honesty lines held through completion:** (1) composite ≠ layout — `c-tabs` earns its place by r7's
integrated exactly-one-panel-visible switching, not semantics-free grouping; (2) tabs ≠ #11's menu chrome — one
view, no `viewIds`/`navControlType`; (3) slotted children first-class — nothing swallowed or inlined (thin
reference); (4) the implicit mark on r6 only.

**Coverage entered:** opened + ticked the **composite / slot-contract** axis (first exercise — resolves OQ8) and
ticked **`req:realization-implicit`** (r6 — the DQ-47 mark's first honest claim, clearing the matrix's last open
debt), plus incidental `arch:do-led`, `req:do-data`/`read`/`show`/`do-ui`, `data:new-lexicon`,
`topology:single-writer`, `card:answer-fanout`/`req-fanin`, `origin:inlay` + `origin:first-party`,
`componentType:"checklist"`/`"form"`, `view:single`.

## Resume here

**`complete` (completion run 2026-07-04).** DQ-49 ratified, propagated, and authored over the Green prefix; the
self-contained `examples/apps/20-tabbed-home-hub.appspec.json` is emitted and coverage is entered (**composite /
slot-contract** + **`req:realization-implicit`** + incidentals). The whole #20 graph is Green; no Red remains.
**OQ8 is resolved** and the matrix is at **zero open debt**. An accordion sibling would be Green over the same
vocabulary (the #12/#13 pattern) and is not queued unless the tick is wanted. **Next action:** none queued — the
example queue is clear; further work is user-directed.
