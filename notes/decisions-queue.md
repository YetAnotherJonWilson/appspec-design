# Decisions Queue

The **inbox for Red items** surfaced during block-on-Red example runs. This is a staging
area, **not** a ratified record: entries here are decisions *awaiting the user's judgment*,
laid out with context but not made. The agent's value is exhaustively *surfacing* decisions,
not picking leans (autonomy plan, `decisions.md` 2026-05-24).

**The flow.** A run hits a Red → the `wizard-interviewer` deposits an entry here (full
context, options, links — never a recommendation) → **the user decides** → the conclusion is
promoted into `notes/decisions.md` (the ratified log) and `notes/open-questions.md` is
updated (a resolved OQ keeps its line for history, per that file's convention). The
queue entry is then marked `promoted` (kept for history) or `dropped`.

Nothing leaves this queue except by the user. The subagent writes *to* it and never edits
`decisions.md` or `open-questions.md`.

## What is Red (the triage bar)

A choice is **Red** — stop and queue it — if any of these holds:

- It **resolves or creates an open question** — OQ1–OQ7 or OQ-flow-1..4 in
  `open-questions.md`, or a genuinely new one.
- It **fills a parked schema slot** — P1–P7 in `schema/v0.md`.
- It **touches framework philosophy or the closed-top vocabulary** — the requirement-type
  set, the linkage chain's shape, the closed-top/open-bottom line, the no-AI/true-document
  commitments.
- It is a **modeling fork with downstream consequences** — e.g. embedded vs. referenced
  sub-records, app-level vs. per-type topology, a new field type.
- **You are not sure which it is.** When in doubt, it is Red.

A choice is **Green** — make it and log it — only when it is fully determined by the co-spec
or an already-ratified `decisions.md` entry, is local and reversible, and touches no P-slot or
OQ. (Creating an Answer node from a co-spec sentence; naming a data type the co-spec names;
adding a field the co-spec lists with an unambiguous closed-set type.)

Never pick a tentative lean and build past it — not even one the notes already record as a
"lean." Surface it with the lean cited as *not decided*.

## Entry format

```
### DQ-N — <one-line decision/question>

- **Raised by:** example #NN (or: slate co-spec) — <date>
- **Status:** queued | under-review | promoted → decisions.md <date> | dropped
- **Maps to:** OQ_ / P_ / a new question (and the example's pre-identified block item)
- **What the run hit:** the concrete spot in the flow where the choice arose.
- **Options:** each candidate with its trade-off / what it costs downstream. Lay them out;
  do not recommend one. Cite any existing tentative lean as *lean, not decided*.
- **At stake:** what choosing wrong would lose, and what else the choice ripples into.
- **What would resolve it / what the run needs to proceed.**
- **Blocks:** which example branches are parked until this is ratified.
```

Keep entries self-contained — the user should be able to decide from the entry plus the
linked OQ/P, without replaying the run.

---

## Queue

### DQ-1 — Split example #7 (community-template) into two apps, or keep it as one?

- **Raised by:** slate co-spec (`examples/apps/07-habit-tracker.md`) — 2026-05-24. Logged
  here as the one decision known to be pending before any run; not yet run-surfaced.
- **Status:** queued.
- **Maps to:** the overload flag in #7; the matrix's "axes, not the cartesian product"
  discipline (`coverage-matrix.md`); the committed combo `origin:community-template +
  card:req-fanin`.
- **What it is:** #7 as drafted stacks four cardinality values (`req-fanin`, `req-fanout`,
  `component-reuse`, plus provenance) on one app — the contrived-cramming the matrix warns
  against.
- **Options:**
  - **Keep as one rich app.** Fewer examples; but if it over-crams, a wall there is hard to
    attribute (the exact failure the isolation ladder exists to prevent).
  - **Split** community-template + provenance (its committed-combo job) from the
    fan-out/reuse cardinalities. Cleaner attribution; one more example to run — cheaper now
    that the harness lowers per-example cost (`decisions.md` 2026-05-24).
- **At stake:** whether #7 isolates its one hard factor (community-template provenance) or
  tangles it with cardinality coverage #9 may already supply.
- **What would resolve it:** **confirm #9's actual cardinality coverage first** (per #7's own
  note). If #9 covers `req-fanin`/`req-fanout`/`component-reuse`, #7 narrows to community-
  template + provenance; if not, #7 keeps them.
- **Blocks:** running example #7 (gated in `examples/queue.md`). Decide after #9 runs.

### DQ-2 — How is an `answer-zero` (an Answer that yields no requirement) represented in the document?

- **Raised by:** example #4 (`examples/apps/04-static-info-page.md`) — 2026-05-25. First
  run-surfaced item.
- **Status:** promoted → `decisions.md` 2026-05-25.
- **Resolution:** **kept as a recorded zero-node** in `answers[]` (no requirement edge); the
  completion predicate permits orphan answers. (Option "keep" above.)
- **Maps to:** a new question (closest framing: the `card:answer-zero` axis value in
  `coverage-matrix.md`, and the true-document/self-contained stance in `decisions.md`
  2026-05-16). Matches the example's pre-identified `answer-zero` NOTE.
- **What the run hit:** T2 captured the co-spec's "make it look nice" as an Answer node;
  T3 classifies it to **zero** requirements (it is an aesthetic wish, not a `know`/`do`/
  `navigate` need). The flow has no defined disposition for an Answer that produces nothing —
  the schema's `answers[]` array allows it, but whether the document *keeps* such a node is
  undecided. The `card:answer-zero` axis asserts the case exists; nothing says how it is stored.
- **Options:**
  - **Keep a recorded zero-node.** The Answer stays in `answers[]` with no `requirements[]`
    edge pointing at it. Pro: honest provenance — "you said this; it produced nothing" is
    traceable and re-openable on evolution (`decisions.md` 2026-05-18); fits the answer-as-its-
    own-node decision (2026-05-17, one answer → *zero* requirements is explicitly legal). Con:
    the true-document then contains dangling answers a validator must tolerate; "complete" must
    be defined to permit orphan answers.
  - **Drop it.** An Answer that yields nothing is discarded; only requirement-bearing answers
    persist. Pro: no dangling nodes; simpler completion predicate. Con: loses provenance and the
    fan-out-to-zero record the 2026-05-17 decision calls "a recorded user decision"; an
    evolution pass cannot see the user already considered (and parked) the thought.
  - **Reclassify as out-of-band config.** "Make it look nice" is theming/styling, not an
    answer at all — captured (if anywhere) in app-level config, not `answers[]`. Pro: keeps
    `answers[]` requirement-bearing. Con: needs an aesthetic/theming construct the schema does
    not have, and re-introduces a parse ("is this sentence aesthetic?") the no-AI wizard cannot
    make — the user would have to self-route it.
- **At stake:** whether the document's `answers[]` may legally contain nodes with no
  downstream edge, which sets the **completion predicate** (does a `complete` true-document
  permit orphan answers?) and whether `card:answer-zero` is a stored shape or a transient
  dialog event. Choosing "drop" forecloses cheap evolution re-entry; choosing "keep" pushes
  complexity onto every consumer/validator.
- **What would resolve it:** a ruling on whether `answers[]` is provenance-complete (keeps
  zero-yield answers) or requirement-derived (only answers that produced something), plus the
  matching completion-predicate clause.
- **Blocks:** finalizing #4's Answer layer disposition and its `card:answer-zero` coverage
  claim; the completion predicate that any `complete` run depends on.

### DQ-3 — Content granularity: one `know` requirement per content block, or one `know` carrying multiple content nodes?

- **Raised by:** example #4 (`examples/apps/04-static-info-page.md`) — 2026-05-25.
- **Status:** promoted → `decisions.md` 2026-05-25 (the A′ decision).
- **Resolution:** neither option as framed — both put content on the requirement. **Content
  lives on the component**; a requirement is the user's *plan* at user-chosen, revisable
  granularity (A′). #4's Requirement→Component→View build resumes once DQ-2/DQ-4 are also ratified.
- **Maps to:** a new modeling-fork question. Touches the `card:one-to-one` vs.
  `card:req-fanin` axis (`coverage-matrix.md`) and the inherited content-node model
  (`wizard.ts` `ContentNode` / `Component.contentNodes`). Matches the example's pre-identified
  *content granularity* NOTE.
- **What the run hit:** T3 classified the co-spec's static elements (heading, description
  paragraph, schedule, location, info box "bring a laptop") as dataless `know`. T5 ("define a
  `know` requirement") then needs to know **how many requirement nodes** these elements become.
  No requirement node can be laid down without first choosing the granularity — every choice is
  a lean — so the entire Requirement→Component→View construction is blocked on this.
- **Options:**
  - **One `know` requirement per content block.** Five elements → five `know` requirements,
    each its own node. Pro: maximal traceability (each block traces to its own answer/
    requirement); uniform with how a `do` requirement is one need; lets a block be edited/
    re-ordered/removed independently. Con: inflates the requirement column for what the user
    experiences as one page of prose; pushes the grouping work onto the component layer
    (which `know`s share a text component → `card:req-fanin`).
  - **One `know` requirement carrying multiple content nodes.** A single "page content"
    requirement holds an ordered `contentNodes[]` (`heading`/`paragraph`/`infoBox`/…), as the
    existing wizard's `Component.contentNodes` already models. Pro: matches the inherited
    content-editor shape (`wizard.ts`); one requirement = the page's informational intent;
    natural `card:one-to-one` requirement→component. Con: the requirement becomes a container
    whose internal structure (the node list) is invisible to the requirement column; ordering/
    granularity now lives *inside* a node, partially off the trace graph; blurs "a requirement
    is one need."
  - **Hybrid by author grouping.** The user groups blocks into as many `know` requirements as
    they choose (one per logical section). Pro: flexible. Con: needs a grouping interaction the
    flow does not have (which blocks go together is a domain judgment — the no-AI wizard can ask
    structurally "is this a new section?" but cannot infer it); defers, not resolves, the model.
- **At stake:** the requirement↔component cardinality for *all* `know`-heavy (know-led) apps —
  whether the `know` requirement is an atomic content unit or a content container. It sets
  whether `view:single` know-led pages are typically `card:one-to-one` or `card:req-fanin`, and
  whether content ordering/structure lives on the requirement graph or inside an opaque
  content-node list. Wrong choice either floods the requirement column or hides structure from
  the trace UI the framework is built to teach.
- **What would resolve it:** a ruling on whether a `know` requirement is one content block or a
  content container (and if container, whether `content` becomes an ordered `contentNodes[]` on
  the requirement — a schema-shape change to the `know` branch). Worked confirmation that
  whichever shape still reads well in the column/trace UI.
- **Blocks:** #4's entire Requirement / Component / View construction (cannot place any `know`
  requirement node without it); the `req:know`, `view:single`, `data:dataless`,
  `card:zero-datatype` coverage claims that depend on a built graph; generalizes to every
  know-led example (#6 mixed, and any future info-heavy app).

### DQ-4 — What `topology` does a dataless app carry? (a `topology` "none"/optional, or omit the field)

- **Raised by:** example #4 (`examples/apps/04-static-info-page.md`) — 2026-05-25.
- **Status:** promoted → `decisions.md` 2026-05-25.
- **Resolution:** **`topology` is optional, present iff the app has data types** (owned or
  external-read); the fully dataless app omits it. (Option "make optional, omit" above.)
- **Maps to:** a new schema-shape gap. Relates to the A7 `topology:*` axis
  (`coverage-matrix.md`) and the `topology` top-level field in `schema/v0.md`. Not pre-listed
  in the example's *Where a run will block* (a gap the run surfaced beyond the noted ones).
- **What the run hit:** the v0 shape lists `"topology": "single-writer" | "multi-writer-merge"
  | "appview" | "read-appview"` as a top-level field. Example #4 has **no data types** (co-spec:
  "No records, no data types"; Target coverage: "Does NOT cover any data, topology, or
  computation"). Every A7 value describes how *data* is owned/merged across users; none
  describes "there is no data to own." So there is no co-spec-grounded value to set, and the
  schema offers no legal "none" — setting any A7 value would be invention; omitting it is a
  schema-shape change (making `topology` optional).
- **Options:**
  - **Make `topology` optional, omit it for dataless apps.** A spec with no `dataTypes[]` has
    no `topology`. Pro: no invented value; the field's presence tracks the presence of data.
    Con: a schema-shape edit (today the field reads as always-present); consumers must handle a
    missing `topology`.
  - **Add a `topology: "none"` value.** An explicit "no data / nothing to distribute" value.
    Pro: the field stays always-present; the dataless case is named, not absent. Con: adds an
    A7 axis value that isn't a distribution mode; "none" is a different *kind* of answer than
    the other four (absence vs. a mode).
  - **Keep `topology` always-present and required even when dataless.** Forces a value (e.g.
    default `single-writer`). Pro: no schema change. Con: invents a distribution claim for an
    app that distributes nothing — violates the no-invention / self-contained-meaning stance
    (`decisions.md` 2026-05-16); misrepresents the app.
- **At stake:** whether `topology` is intrinsically tied to data presence (and so optional) or
  an always-present app facet (needing a "none"). Sets how every dataless/know-led spec is
  shaped and whether the A7 axis needs a fourth-wall "no data" value. A wrong call either
  invents distribution semantics or leaves the most-baseline app type unrepresentable as a
  clean true-document.
- **What would resolve it:** a ruling on `topology`'s optionality vs. a `none` value — a
  `schema/v0.md` shape decision (the subagent does not edit the shape; this is surfaced for the
  user to rule on).
- **Blocks:** #4 reaching a clean self-contained true-document (the top-level shape is
  ambiguous for it); generalizes to every dataless app (any future about/link-in-bio page).

### DQ-5 — Where does a component's content structure live: explicit framework `contentNodes[]`, or only inside the Inlay `render`?

- **Raised by:** example #4 (`examples/apps/04-static-info-page.md`) — 2026-05-25 (re-run).
- **Status:** promoted → `decisions.md` 2026-05-25.
- **Resolution:** **option 1** — explicit framework `contentNodes[]` on the component (closed kind
  set heading/paragraph/caption/infoBox/banner/image); `render` is derived, not stored. (How a
  *data-bound* component's render is stored remains a separate open question.)
- **Maps to:** a new question — the content-encoding sub-fork the A′ decision (`decisions.md`
  2026-05-25) explicitly left "untouched" ("where on the component content structure lives —
  explicit `contentNodes[]` vs. only the Inlay `render`"). Touches the `components[].render`
  slot in `schema/v0.md` (annotated with exactly this fork) and the inherited content-node
  model (`wizard.ts` `ContentNode` / `Component.contentNodes`). Distinct from DQ-3/A′, which
  settled *that* content lives on the component, not *how* it is encoded there.
- **What the run hit:** under A′, #4's component c1 ("workshop info") carries the page's content
  as an ordered manifest — heading "Intro to React Workshop" / description paragraph / schedule
  / location / info box "bring a laptop". This is Green at the *descriptive* level. But emitting
  the self-contained `.appspec.json` true-document (`decisions.md` 2026-05-16) forces c1's
  content into a concrete schema encoding, and v0's `render` field is `"<InlayElement>"` with the
  encoding fork flagged but unresolved. No true-document can be written without picking one — so
  the example is structurally complete but its true-document leaf is blocked here.
- **Options:**
  - **Explicit `contentNodes[]` on the component.** The component carries a first-class,
    framework-owned ordered array of typed content nodes (`heading` / `paragraph` / `infoBox` /
    …), as the existing wizard's `Component.contentNodes` already models. The `render` is then
    derived from / composed over this list. Pro: content structure is on the spec graph —
    inspectable, re-orderable, validatable, traceable in the trace UI the framework teaches;
    matches the inherited content-node shape; keeps the true-document self-describing without
    parsing opaque Inlay JSON. Con: adds a framework vocabulary (the content-node type set) that
    must stay closed-top — every content kind a know-led page needs becomes framework surface;
    risks re-litigating which node kinds exist (a closed-top vocabulary question).
  - **Content lives only inside the Inlay `render`.** The component's content is whatever the
    composed Inlay JSON says; there is no separate `contentNodes[]`. Pro: minimal framework
    surface — content kinds are an open-bottom Inlay concern, not closed-top vocabulary; the
    wrapper stays thin (binds requirement + treats render as opaque). Con: content structure is
    off the trace graph — a validator/aggregator/trace UI must parse opaque Inlay JSON to see
    the page's blocks; ordering and "what content fulfills this requirement" are no longer
    first-class; weakens the self-describing/true-document property for the most content-heavy
    app class.
  - **Both — `contentNodes[]` is the authored model, `render` is the compiled artifact.** The
    component carries `contentNodes[]` (authoritative) and a derived `render`. Pro: trace-graph
    visibility *and* a ready-to-render artifact. Con: two representations of the same content to
    keep in sync; defines which is canonical and how `render` is regenerated on edit; more
    schema surface and a regeneration rule the no-AI flow must own.
- **At stake:** whether content structure is **on the spec graph** (first-class, inspectable,
  closed-top content vocabulary) or **inside opaque render** (thin wrapper, open-bottom content,
  off-graph). This sets the trace-UI fidelity, the validator/aggregator's job, and the
  closed-top surface for *every* know-led / content-heavy app — not just #4. It is the
  content-side mirror of the closed-top/open-bottom line.
- **What would resolve it:** a ruling on the `components[].render` shape — whether the schema
  gains an explicit `contentNodes[]` (and if so, its closed node-kind set), keeps content inside
  `render`, or carries both with a canonical-source rule. A `schema/v0.md` shape decision (the
  subagent does not edit the shape; surfaced for the user). The A′ decision deferred exactly
  this.
- **Blocks:** #4 reaching a clean self-contained `.appspec.json` true-document (the chain's
  structure is built and Green; only the content encoding is open). Generalizes to every
  know-led / content-heavy example (#6 mixed, and any future info/about/link-in-bio page). Does
  **not** block #4's descriptive chain, which is complete.

### DQ-6 — Is the open-a-list / return-to-picker movement a `navigate` requirement, or view-level structure?

- **Raised by:** example #1 (`examples/apps/01-grocery-list-single-user.md`) — 2026-05-25.
- **Status:** promoted → `decisions.md` 2026-05-27.
- **Resolution:** navigation is **view-level structure**, not a requirement; `navigate` drops from
  the requirement set (→ `know`/`do`). Two sub-kinds — **drill-down** (data-determined; collection
  component `list` → `detail` view) and **chrome** (fixed; repurposed `navType`
  direct/menu/forward-back, app-shell, auto-defaulted/gated as inherited). Structure (closed-top)
  vs. realization (a component — framework primitive now, user-authorable later) split; nav is
  encoded as a component-with-realization-slot so future look-and-feel control needs no schema
  change. The symmetry with the data-shape case completes A′ (closes the OQ1 `Answer → View`
  sliver). Detailed chrome-nav config fields deferred until a chrome example runs.
- **Maps to:** **P3** (`navigate` status) and **P4** (where view navigation is encoded) in
  `schema/v0.md`, and the **navigate sliver of OQ1** (`open-questions.md` — the View/navigate edge
  A′ left entangled with this, "A′ only forecloses a direct `Answer → View` shortcut"). Also the A1
  "are know/do/navigate the right three?" pruning question (`declarative-framework.md`). Matches
  the example's pre-identified navigate wall. The committed combo `req:navigate + view:multi-nav`
  (`coverage-matrix.md`) is this test case. No prior DQ covers it.
- **What the run hit:** under A′, a3 fans out into r3 ("see/select my lists", a `do` in the picker
  view v1) **and** a movement need — selecting "Target" opens that list's own view (v2: the list's
  name + its items + the add affordance), with a way back to the picker. Per `decisions.md`
  2026-05-21 this is a transition between two *logical* views (the "same screen vs. new screen"
  distinction is below the spec). The flow has no Green disposition for it: it is either a real
  `navigate` requirement (so a4-style `navigate` node hangs off a3) or it is view-level structure
  (a transition recorded on the views, no requirement). Neither can be laid down without picking
  the contested model — so v2's very existence, v2's contents, c2's (add-item form) view
  placement, and the v1↔v2 link are all parked on this.
- **Options:**
  - **`navigate` is a real requirement type.** The movement is a `navigate` Requirement
    (`navType: direct`/`menu`/`forward-back`, inherited from `wizard.ts`) hanging off a3. Pro:
    movement stays a first-class, traceable user need on the requirement column; matches the
    inherited wizard, which has `navigate` with subtypes; keeps the answer→requirement chain
    uniform (A′) — a3 fans out entirely into requirements. Con: `declarative-framework.md` flags
    `navigate` as "the squishiest … really about how views connect, which arguably belongs in
    view-level structure"; a navigate requirement carries no data and no content, so it is a
    requirement of a different kind than `know`/`do`; risks the requirement column holding
    plumbing rather than intent.
  - **Navigation is view-level structure (a `transitions` slot on the view).** No `navigate`
    requirement; the v1→v2 movement is a transition recorded on the `view` (P4). Pro: keeps the
    requirement set to the two data/content-bearing kinds (`know`/`do`), matching the canonical
    doc's lean that navigate "belongs in view-level structure"; movement lives where views live.
    Con: A3's movement intent then has **no** requirement node — it edges from an answer into the
    view column, the exact `Answer → View` shortcut A′ foreclosed (so this option needs A′
    reconciliation: the answer would have to first produce a `do`/`know` requirement that the
    transition rides alongside, or A′'s strictness is qualified for movement); `card:answer-fanout`
    would then mean fan-out across columns, not only within requirements.
  - **Drop `navigate` entirely; movement is implicit in view ordering.** Neither a requirement nor
    an explicit transition — view adjacency/selection implies the movement. Pro: smallest surface.
    Con: loses the explicit "you can get back" affordance as a modeled thing; under-specifies
    multi-view apps; almost certainly too lossy for the `view:multi-nav` cases.
- **At stake:** whether `navigate` survives as one of the three closed-top requirement types
  (touching the closed-top vocabulary and the chain's shape), and where view-to-view movement is
  encoded (P3/P4). It sets the model for **every** multi-view app (#2 shared grocery, and any app
  with more than one screen) and the `req:navigate + view:multi-nav` committed combo. A wrong call
  either floods the requirement column with plumbing or pushes movement off the trace graph.
- **What would resolve it:** a ruling on `navigate`'s status — a real requirement type vs.
  view-level structure (and, if structure, how it reconciles with A′'s strict no-`Answer → View`
  rule) — i.e. P3 + P4 settled together, with the OQ1-navigate sliver. (Independently, a "see a
  list's items" read for v2 needs an answer the agreed co-spec does not currently include — a
  co-spec extension, *not* part of this framework decision.)
- **Blocks:** #1's v2 (existence + contents), c2's view placement, the v1↔v2 link, and the
  `req:navigate` / `view:multi-nav` coverage; #1 reaching `complete`. Generalizes to #2 and every
  multi-view example.

### DQ-7 — How is a data-bound component's render encoded in the true-document?

- **Raised by:** example #1 (`examples/apps/01-grocery-list-single-user.md`) — 2026-05-25. First
  data-bound component to be emitted.
- **Status:** promoted → `decisions.md` 2026-05-27.
- **Resolution:** a component's realization is exactly one of `componentType` (closed-top framework
  primitive set; render **derived**, not stored — the DQ-5-option-1 parallel) **or**
  `inlayComponentRef` (open-bottom; opaque) **or** `contentNodes` (static). `origin` is derived
  from the realization. The closed `componentType` set grows additively and is fed by a community →
  closed-top promotion pathway; it caps ergonomics/traceability, not expressiveness (open-bottom
  `inlayComponentRef` is the floor; `componentType` is a pattern layer above HTML, not bounded by
  it). Nav folds in (binds the view graph). Detailed chrome-nav config fields deferred until a
  chrome example runs.
- **Maps to:** the open question DQ-5 (2026-05-25) **explicitly scoped out** — "How a *data-bound*
  component's render is represented in the stored doc (an Inlay component reference /
  `componentType` + the data binding, vs. an authored Inlay element) is a separate open question."
  Touches the parked `components[].render` placeholder in `schema/v0.md` (`"<InlayElement>"`,
  flagged parked for exactly this) and the A3 `origin:*` axis (`coverage-matrix.md`). It is the
  data-bound mirror of DQ-5 (which settled static content); no prior DQ covers the data-bound case.
- **What the run hit:** #1's c1 ("list picker", binds r3 + the `List` collection) and c2
  ("add-item form", binds r1 + `grocery-item`) are **data-bound** components. The binding edges
  (requirement ↔ component ↔ data type) and c1's static `heading` content node are Green. But a
  self-contained true-document (`decisions.md` 2026-05-16) must encode *how each component renders*
  — and unlike #4's static content (DQ-5 option 1: `contentNodes[]`, render derived), a data-bound
  list/form has no `contentNodes[]` to derive from. v0's `render` field is the parked
  `"<InlayElement>"` placeholder. The component's `origin` (`inlay` / `first-party` /
  `community-template`) is also not co-spec-determined for a generic data-bound list/form. So
  c1/c2 cannot be encoded to a leaf without picking this model.
- **Options:**
  - **Inlay component reference.** The component stores an `inlayComponentRef` (AT-URI of an Inlay
    template component, as `wizard.ts` `Component.inlayComponentRef` already does) plus the data
    binding; the Inlay component reads the bound data. Pro: open-bottom (Inlay supplies the widget
    vocabulary); matches the inherited wizard field; thin wrapper. Con: the render is opaque to a
    validator/aggregator/trace UI (must resolve the AT-URI to know what it shows); weakens the
    self-describing property for data-bound views the way DQ-5 option 2 did for content.
  - **`componentType` + binding (framework-named render).** The component stores a closed-set
    `componentType` (`list` / `form` / `table` / `card` / `detail` / `checklist` …, inherited from
    `wizard.ts` `ComponentType`) + the data binding; the render is **derived** from the type + the
    bound data type's fields (parallel to DQ-5 option 1's "render derived from `contentNodes[]`").
    Pro: render structure stays on the spec graph and traceable; consistent with the DQ-5 option-1
    bet (visible map, derived render); no opaque AT-URI. Con: adds a closed-top `componentType`
    vocabulary (which widget kinds exist) — more closed-top surface, the same cost DQ-5 accepted
    for content kinds; the field→widget mapping (which field is the label, which is the value) may
    need extra binding config (`wizard.ts` has `ChecklistConfig` for exactly this).
  - **Authored Inlay element (store the render JSON).** The component stores a concrete Inlay
    element tree. Pro: fully explicit render. Con: the render is hand/opaquely authored JSON, not
    derived — heavy, and (like DQ-5 option 2/3) puts content/structure inside opaque render the
    framework otherwise keeps on the graph; redundant with the binding.
- **At stake:** whether a data-bound component's render is **on the spec graph** (a framework
  `componentType`, render derived — extending the closed-top surface to widget kinds) or **opaque**
  (an Inlay ref / authored element — thin wrapper, open-bottom). This is the data-bound mirror of
  the closed-top/open-bottom line DQ-5 drew for static content, and it sets the encoding for
  **every** data app's components (#1, #2, #5, #6, #9 — i.e. most of the slate). It also forces the
  `origin` value for generic data-bound components. A wrong call either bloats the closed-top
  vocabulary or pushes render off the trace graph the framework is built to teach.
- **What would resolve it:** a ruling on the `components[].render` shape for data-bound components
  (Inlay ref vs. `componentType` + derived render vs. authored Inlay), ideally consistent with the
  DQ-5 option-1 precedent for static content — a `schema/v0.md` shape decision (the subagent does
  not edit the shape; surfaced for the user). DQ-5 deferred exactly this.
- **Blocks:** #1 emitting its self-contained `.appspec.json` true-document (the chain is built and
  Green; only c1/c2's render encoding is open) and reaching `complete`. Generalizes to every
  data-bound example (#1, #2, #5, #6, #9). Does **not** block #1's descriptive chain.
