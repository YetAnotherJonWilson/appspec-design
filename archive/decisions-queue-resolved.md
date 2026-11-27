# Resolved decisions-queue entries

The ruled-on entries from `notes/decisions-queue.md`, moved here verbatim once marked
`promoted` or `dropped`. Each entry preserves the full context the ruling was made against —
the options considered, what was at stake, what it blocked. The rulings themselves live in
`notes/decisions.md`; the queue file keeps only open items plus a one-line index of these.

DQ-45–DQ-48 do not appear here: they were audit-session rulings recorded directly in
`notes/decisions.md` without passing through the queue.

## Entries

### DQ-1 — Split example #7 (community-template) into two apps, or keep it as one?

- **Raised by:** slate co-spec (`examples/apps/07-habit-tracker.md`) — 2026-05-24. Logged
  here as the one decision known to be pending before any run; not yet run-surfaced.
- **Status:** promoted → `decisions.md` 2026-06-16. **Resolution: NARROW #7.** #9 covers
  `card:req-fanin` + the committed combo `origin:community-template + card:req-fanin`; #8 covers
  `card:req-fanout` — so #7 sheds the cramming and narrows to the genuinely-uncovered axes
  (`card:component-reuse` + `view:multi`) plus its core community-template **display-component**
  provenance job + the A3 question. Split rejected (overkill); keep-as-one rejected (cramming). The A3
  modeling question stays an open BLOCK for the run to surface.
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
  `coverage-matrix.md`, and the first-class-AppSpec stance in `decisions.md`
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
    the AppSpec then contains dangling answers a validator must tolerate; "complete" must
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
  downstream edge, which sets the **completion predicate** (does a `complete` AppSpec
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
  clean AppSpec.
- **What would resolve it:** a ruling on `topology`'s optionality vs. a `none` value — a
  `schema/v0.md` shape decision (the subagent does not edit the shape; this is surfaced for the
  user to rule on).
- **Blocks:** #4 reaching a clean self-contained AppSpec (the top-level shape is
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
  the self-contained `.appspec.json` (`decisions.md` 2026-05-16) forces c1's
  content into a concrete schema encoding, and v0's `render` field is `"<InlayElement>"` with the
  encoding fork flagged but unresolved. No AppSpec can be written without picking one — so
  the example is structurally complete but its AppSpec leaf is blocked here.
- **Options:**
  - **Explicit `contentNodes[]` on the component.** The component carries a first-class,
    framework-owned ordered array of typed content nodes (`heading` / `paragraph` / `infoBox` /
    …), as the existing wizard's `Component.contentNodes` already models. The `render` is then
    derived from / composed over this list. Pro: content structure is on the spec graph —
    inspectable, re-orderable, validatable, traceable in the trace UI the framework teaches;
    matches the inherited content-node shape; keeps the AppSpec self-describing without
    parsing opaque Inlay JSON. Con: adds a framework vocabulary (the content-node type set) that
    must stay closed-top — every content kind a know-led page needs becomes framework surface;
    risks re-litigating which node kinds exist (a closed-top vocabulary question).
  - **Content lives only inside the Inlay `render`.** The component's content is whatever the
    composed Inlay JSON says; there is no separate `contentNodes[]`. Pro: minimal framework
    surface — content kinds are an open-bottom Inlay concern, not closed-top vocabulary; the
    wrapper stays thin (binds requirement + treats render as opaque). Con: content structure is
    off the trace graph — a validator/aggregator/trace UI must parse opaque Inlay JSON to see
    the page's blocks; ordering and "what content fulfills this requirement" are no longer
    first-class; weakens the self-describing / first-class property for the most content-heavy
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
- **Blocks:** #4 reaching a clean self-contained `.appspec.json` (the chain's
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

### DQ-7 — How is a data-bound component's render encoded in the AppSpec?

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
  self-contained AppSpec (`decisions.md` 2026-05-16) must encode *how each component renders*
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
- **Blocks:** #1 emitting its self-contained `.appspec.json` (the chain is built and
  Green; only c1/c2's render encoding is open) and reaching `complete`. Generalizes to every
  data-bound example (#1, #2, #5, #6, #9). Does **not** block #1's descriptive chain.

### DQ-8 — How does the sharing/topology layer enter the answer-driven flow (A′)?

- **Raised by:** example #2 (`examples/apps/02-grocery-list-shared.md`) — 2026-05-27. First run, the
  differential-over-#1.
- **Status:** **promoted → `decisions.md` 2026-05-28** (resolved together with DQ-12). Topology is a
  property of the data type, not the app: a closed structural attribute on each `dataTypes[]` entry,
  set by a closed template in the data-type sub-flow. A′-symmetric without a new implication kind;
  no co-spec extension needed for #2; required & explicit per data type.
- **Maps to:** a new question about A′ (the strict-chain decision, `decisions.md` 2026-05-25) and
  the `topology` field's relationship to the chain (`schema/v0.md` top-level slot). Touches the
  closed-top/open-bottom line and OQ1's already-closed strict reading. **Not** pre-listed in the
  example's *Where a run will block* (a surfaced wall the run hit beyond the three noted Reds; it
  precedes them — those three depend on a model into which the sharing layer is allowed to be
  authored at all).
- **What the run hit:** the co-spec authorizes `topology: multi-writer-merge` (fixed two-user
  share, client-side repo merge, tombstones). The schema already has `topology` as a top-level
  field, and #1 set `topology: single-writer` directly off the co-spec — no requirement edge.
  Trying to extend #2's graph beyond the #1 baseline immediately raises the question: **how does
  the sharing intent enter A′?** The co-spec gives framework prose ("shared between two known
  users") but does **not** supply a user-voice answer like "I want to share my lists with my
  partner" — per no-invention (`decisions.md` 2026-05-18, 2026-05-16), the wizard cannot
  manufacture one. So the sharing layer's authoring path is undefined: either topology is
  app-config that bypasses A′, or A′ admits a route by which a sharing answer decomposes into
  requirements that imply topology, or `topology` itself is reached through a requirement
  (analogous to how a data-shape answer reaches the data column *through* requirements per the
  A′ resolution). #1 leaned on `topology` as silently app-level config because `single-writer` is
  the default behavior; #2 cannot rely on that — every value of `topology` other than
  `single-writer` is a meaningful claim that should have authoring provenance.
- **Options:**
  - **Topology is app-level configuration, outside A′.** The user sets `topology` directly on
    the app (not through an answer/requirement). Pro: matches how the schema is already shaped
    (a top-level field, not a downstream-of-requirement field); preserves A′'s strict
    answer→requirement chain. Con: the sharing layer is then *not* on the trace graph the
    framework is built to teach — provenance is absent for the most consequential per-app
    structural choice; an aggregator/validator sees `multi-writer-merge` with no record of why.
    Pulls topology out of the answer→requirement-driven model the framework otherwise insists on.
  - **Topology is reached through requirements (A′-consistent).** A sharing-shaped answer ("I
    want this list shared with my partner") decomposes into requirements that imply
    `multi-writer-merge` topology — symmetric to the A′ treatment of data-shape and navigation
    (both reached *through* requirements). Pro: trace-visible authoring; consistent with the A′
    pattern across data, nav, and now topology; the closed chain becomes uniform on all
    structural facets. Con: needs a new *kind* of implication ("requirement R implies topology
    T") the chain does not yet model; opens "what shape of requirement implies which topology?";
    the co-spec did **not** supply a user-voice answer for this, so the example cannot proceed
    without a **co-spec extension** (a new agreed answer like "I want this list shared between
    me and my partner").
  - **Topology is a hybrid: app-level value, with a recorded provenance answer if any.** The
    field stays app-level; if the user reached the value via an answer that named sharing intent,
    that answer is recorded with an annotation linking it to the topology setting (not through
    A′ — a sibling provenance edge). Pro: keeps the schema shape, adds light provenance. Con: a
    new edge kind sits beside A′ ("structural-provenance"), partially undoing A′'s uniformity;
    requires defining when a topology-setting answer is recognized (and the wizard cannot parse
    it — no-AI — so this likely needs a structured topology-setting interaction, which is
    option 1 with extra book-keeping).
- **At stake:** whether **every structural facet of an AppSpec — data shape, navigation,
  topology — is reached through the same A′ chain**, or whether topology is the exception that
  rides as app-level config. Sets the model for `topology:multi-writer-merge`, `topology:appview`,
  and `topology:read-appview` (i.e. #2, #5, #6, #9 — most of the slate's distributed apps), and
  whether the trace UI shows authoring provenance for an app's distribution mode. The closed-top
  symmetry decided for nav and data in DQ-6 was a load-bearing call; the topology version is the
  same question one layer up. Wrong call either pulls topology off the trace graph (option 1) or
  needs a new wizard interaction the co-spec does not authorize without an extension (option 2).
- **What would resolve it:** a ruling on whether `topology` is set through an
  answer→requirement chain (and if so, the kind of requirement/implication involved — a
  "topology" requirement type? a structural decomposition rule?) or kept as app-level config
  off the chain. If through-the-chain, a co-spec extension for #2 supplying the user-voice
  sharing answer is needed before #2 can extend its graph past the baseline.
- **Blocks:** #2's entire sharing-layer authoring (any extension beyond the #1 baseline; even
  the Green `topology: multi-writer-merge` value setting depends on knowing whether it has an
  authoring path or is silently app-config). Cascades to whether DQ-9/DQ-10/DQ-11 (shared-list
  identity, tombstone modeling, merge rule) need answer/requirement provenance or are
  structural-config decisions. Generalizes to every distributed-topology example (#2, #5, #6, #9).

### DQ-9 — Shared-list identity across repos: how do two writers agree on "the same list"?

- **Raised by:** example #2 (`examples/apps/02-grocery-list-shared.md`) — 2026-05-27. The
  differential-over-#1 sharing layer.
- **Status:** **promoted → `decisions.md` 2026-05-28**. Per-data-type `mergeIdentity` slot on
  multi-writer-merge data types: `"per-record"` (default for items/events; each write distinct)
  or `{ sharedKey: "<fieldName>" }` (records with matching field value merge across repos). User
  nominates an existing field; no new field type, no new record type, no invite UI. Wizard
  authoring is the two-step **T14** template (yes/no, then field pick). For #2: `dt-list` =
  `{ sharedKey: "name" }`; `dt-item` = `"per-record"`. Sets up DQ-10/11 as smaller decisions.
- **Maps to:** a new modeling-fork question downstream of `topology:multi-writer-merge`
  (`coverage-matrix.md` A7). Touches the inherited data-modeling vocabulary (`dataTypes[]`,
  `reference`/`refTarget` in `schema/v0.md`) and possibly extends it. Matches the example's
  pre-identified **shared-list identity** wall. No prior DQ covers it.
- **What the run hit:** the co-spec has both users writing `List` and `grocery-item` records to
  their own ATProto repos. For both to add items to "the Target list" they must agree this is
  the **same** list. Each user's repo independently contains a `List` record; nothing in the #1
  model says how those two records denote one identity. The co-spec asserts the *outcome*
  (merged view shows one Target list) but does **not** specify the identity mechanism. No
  inherited concept exists in `wizard.ts` for cross-repo identity (verified by search). The
  graph cannot be extended to model how `dt-list` records co-refer across two repos without
  picking the model.
- **Options:**
  - **Shared list ID (UUID/external identifier).** Both users' `List` records carry a
    framework-blessed shared id (a UUID, or a content-hash, or a co-spec-defined identifier
    field). Two `List` records merge iff their shared-id matches. Pro: simple data-shape addition
    (one new field on the `List` type, or a system field); the merge rule has a clear key. Con:
    requires answering how the id is *created* and *propagated* — does user A pick the id and
    tell user B? does the wizard generate one? — which is itself an authoring question with no
    inherited handling; introduces a new field-type or system-field concept.
  - **Mutual grant / capability record.** A separate record type ("grant" / "share") in each
    repo names the other repo as a writer for a specific list — the list-identity is the *pair
    of grants*. Pro: models the sharing as a first-class record (more honest about ATProto's
    single-writer repos); the spec gains a sharing primitive. Con: adds a record type the
    co-spec did not name; the merge rule is more complex (resolve identity via the grant edges);
    overkill for a fixed two-user case.
  - **Invite record / pairing.** One user creates an "invite" record; the other repo accepts it
    by writing a paired record; subsequent `List` records under that invite are co-identified.
    Pro: matches a familiar UX pattern. Con: introduces an interactive sharing flow the co-spec
    explicitly does not specify (the co-spec gives "two known users" as a fixed starting state,
    no invite UI); inventing this is forbidden.
  - **Implicit identity by name within the participant set.** Within a fixed two-user pair,
    `List` records with the same `name` field are the same list. Pro: simplest — no new schema
    or data; uses the existing `name` field as the merge key. Con: brittle (rename collisions);
    no first-class identity construct; merges silently across same-named-but-distinct lists;
    arguably under-specifies what the framework owes the app.
- **At stake:** the **data-layer primitive for cross-repo identity** in
  `topology:multi-writer-merge` (and likely also `topology:appview`). Sets whether the schema
  gains a shared-id field type, a grant/share record kind, or relies on existing fields. Defines
  what every multi-writer-merge app must include to be coherent — this is foundational data
  modeling, not optional sugar. Wrong call either burdens every shared app with an invented
  ceremony (option 2/3) or leaves the merge undefined (option 4) or adds schema surface
  prematurely (option 1's id field/type).
- **What would resolve it:** a ruling on whether shared-record identity is (a) a new
  framework primitive (system-field/shared-id type, or a grant/invite record kind), (b) authored
  by the user via existing field-types (the implicit-by-name path), or (c) deferred entirely as
  out-of-spec (a meta-pattern call: "the framework declares the topology; the identity scheme is
  per-app implementation"). Likely needs DQ-8 ratified first (whether topology has authoring
  provenance affects whether identity does too).
- **Blocks:** #2's sharing-layer data model; the `topology:multi-writer-merge` coverage tag;
  generalizes to every shared app (#6 review board, #9 social).

### DQ-10 — Tombstone modeling: separate record type vs. field/state on the item

- **Raised by:** example #2 (`examples/apps/02-grocery-list-shared.md`) — 2026-05-27.
- **Status:** **promoted → `decisions.md` 2026-05-30** (resolved together with DQ-11 and the
  OQ-flow-2 enum extension). Tombstones are not a separate record kind: a data type expresses
  lifecycle states via a field of new type `enum` (closed-top kind, user-supplied values), and
  the field optionally carries a `tombstoneValue` — the value that, when present on a record,
  wins the merge for its identity group. Subsumes the soft-delete Boolean (a 2-value enum)
  while also expressing richer lifecycles like #2's `pending` / `done` / `removed`. Removability
  is per-data-type, opted in: a `multi-writer-merge` type without any enum-with-tombstoneValue
  field has no tombstone semantic. For #2: `dt-item` gains a `status` enum
  with `tombstoneValue: "removed"`; `dt-list` does not (the co-spec doesn't author list removal).
- **Maps to:** a new modeling-fork question. Touches `dataTypes[]` shape in `schema/v0.md`
  (whether a new "tombstone" kind of record-type concept appears, or whether existing field
  types suffice). Matches the example's pre-identified **tombstone modeling** wall. No prior DQ
  covers it.
- **What the run hit:** the co-spec says removal is a **tombstone**, not a delete — so that a
  merge cannot resurrect a removed item. The co-spec names the *outcome* (tombstones survive
  merge) but does not specify whether a tombstone is:
  - a **separate record type** (e.g. a `grocery-item-tombstone` lexicon, written when an item is
    removed, holding a reference to the removed item's id), or
  - a **state field** on the existing `grocery-item` (a `deleted: yes-no` field, or a `status`
    enum), or
  - a **per-membership event record** (a `list-membership-event` type with `added`/`removed`
    states), or
  - something else entirely (a control-plane construct outside `dataTypes[]`).
  No `grocery-item` tombstone records can be authored, and the merge rule (DQ-11) depends on
  this — both `r1` ("add an item") and any future "remove an item" requirement need to know
  what record is written on removal.
- **Options:**
  - **Separate tombstone record type.** A new data type (e.g. `grocery-item-tombstone`) with a
    reference to the removed item's id (and possibly the removing user). Pro: data-pure (no
    soft-delete state polluting the live record); the merge can union live records and tombstone
    records cleanly; matches ATProto's append-only-ish event model. Con: every removable record
    type needs a paired tombstone type — schema doubles; introduces "reference to a removed
    id" which the current `reference` field type doesn't quite express (the target is gone);
    adds modeling complexity.
  - **`deleted: yes-no` field on the item.** Each item carries a soft-delete flag; merge logic
    treats `deleted: true` as a tombstone (winner over `deleted: false`). Pro: single record
    type; no new schema surface; minimal. Con: the record *is* still there in the repo (just
    flagged), not a removal — clashes with the co-spec's "removal" framing; conflates *state* with
    *event*; doesn't capture *who* removed it.
  - **Status enum on the item (`active` / `tombstoned`).** Like (2) but as an enum, anticipating
    other states. Pro: extensible. Con: requires an `enum` field type the schema doesn't have
    (OQ-flow-2 deferral); otherwise same as (2).
  - **Per-item event log (membership/lifecycle events).** A `list-membership-event` record type
    captures add/remove events; the item itself has no state; merged view is a fold over events.
    Pro: clean event-sourcing model; merge becomes trivial fold; tombstones are just removal
    events. Con: heavy modeling shift — items as state vs. items as event-folds — pushes
    complexity onto every shared data type and onto how `do` requirements like "add an item"
    realize.
  - **Out of declarative scope (meta-pattern).** Tombstones are an implementation detail of the
    `multi-writer-merge` topology — the spec declares "this is a multi-writer-merge app," and
    *how* removal/merge are realized is implementation behind that topology, like a Timer's
    countdown logic (`decisions.md` 2026-05-24 meta-pattern). Pro: keeps the spec declarative;
    matches the established "declare presence + I/O shape, logic is implementation" line. Con:
    "what record gets written on remove" is *user-visible data shape*, not behavior — pushing
    it out of scope leaves the data model under-described; a hand-authored AppSpec for #2
    would then lack a tombstone schema and break the self-contained property.
- **At stake:** the **data-shape primitive for state-vs-event** in shared topologies. Sets
  whether the schema needs a tombstone-record concept, a soft-delete field convention, an enum
  type, an event-sourcing pattern, or treats lifecycle entirely as implementation. Affects every
  removable data type in every multi-writer-merge / appview app — likely the whole social slate
  (#2, #6, #9). Wrong call either over-engineers (option 4) or under-describes (option 5) or
  pollutes data shape with control flags (option 2/3).
- **What would resolve it:** a ruling on which modeling shape tombstones take in the schema,
  and whether new field/record concepts are needed (e.g. tombstone-record-kind, enum type,
  membership-event type). Connects to DQ-11 (merge rule depends on tombstone shape).
- **Blocks:** #2's removal/tombstone modeling; the merge-rule encoding (DQ-11); generalizes to
  every multi-writer-merge / appview app's lifecycle.

### DQ-11 — Merge rule: declared intent in the spec, or out-of-scope logic?

- **Raised by:** example #2 (`examples/apps/02-grocery-list-shared.md`) — 2026-05-27.
- **Status:** **promoted → `decisions.md` 2026-05-30** (resolved together with DQ-10 and the
  OQ-flow-2 enum extension). The merge rule is implicit from the enum field's shape: records
  grouped by `mergeIdentity` (DQ-9 / DQ-13); within each group, any record whose enum field
  equals `tombstoneValue` wins. No separate `mergeRule` slot today — non-tombstone resolutions
  (two writers both set status to non-tombstone values, conflicting writes on other fields)
  fall back to topology defaults under the meta-pattern (2026-05-24, "behavior is declared by
  reference; its logic is implementation"). Future explicit merge rules (`last-writer-wins`,
  `union`, …) can be added additively when an example demands them.
- **Maps to:** a new question about the **meta-pattern boundary** (`decisions.md` 2026-05-24,
  "Behavior is declared by reference; its logic is implementation"). Touches both `topology` and
  `dataTypes[]` in `schema/v0.md`. Matches the example's pre-identified **merge rule** wall and
  the note that the merge *logic* is implementation; the *intent* may be declared. No prior DQ
  covers it; closest cousin is DQ-10 (tombstones), which it sits atop.
- **What the run hit:** the co-spec asserts that on merge, "a removal can't resurrect a removed
  item" — i.e. tombstones win over live records — but says nothing else about merge semantics
  (what happens when both users edit the same item? add the same item twice? rename a list
  divergently?). The schema's `topology: multi-writer-merge` declares the *fact* of merge; it
  carries no per-merge-rule slot. Two questions sit here:
  - **What part of the merge rule, if any, is declared in the spec?** (presence and shape vs.
    full semantics)
  - **Is the merge rule per-data-type or per-app?** (a `List` and a `grocery-item` may want
    different rules.)
- **Options:**
  - **Out-of-declarative-scope entirely (meta-pattern).** The spec declares
    `multi-writer-merge`; the merge rule is implementation, like a recommendation algorithm
    (`decisions.md` 2026-05-24). Pro: consistent with the meta-pattern; keeps the spec
    declarative. Con: the co-spec asserts a specific rule ("tombstones win") that the spec
    therefore *cannot* encode — leaves the most important merge guarantee invisible to
    validators/aggregators; weakens the self-contained property for shared apps.
  - **Declare a merge-rule reference per topology.** The `topology: multi-writer-merge` setting
    carries a `mergeRule` slot whose value is a closed-set name (`last-writer-wins` /
    `union-with-tombstones-winning` / …) — the meta-pattern shape (declare by reference). Pro:
    fits the meta-pattern's "declare presence + I/O shape, by reference"; gives validators a
    rule name to consult; closed-top vocabulary keeps it framework-owned. Con: introduces a new
    closed-top set (merge rules) that must enumerate the realistic options; one app-level rule
    may not fit when different data types want different rules.
  - **Declare per-data-type merge rules.** Each data type carries its own merge rule (the
    `List` type and `grocery-item` type might pick different rules). Pro: matches the
    topology-placement question (the **NOTE** in the example file about app-level vs. per-type
    topology); flexible. Con: more schema surface; complicates the "topology is one field"
    shape; cascades into DQ-8 (is topology itself per-type?).
  - **Declare merge *intent* in prose, not as a rule reference.** A free-text field on the
    topology slot describes what the merge should achieve (e.g. "tombstones win, additions
    union"). Pro: maximally descriptive. Con: free-text is opaque to validators; against the
    no-AI / closed-top stance.
  - **Tombstone-shape determines merge rule (no separate merge declaration).** If DQ-10 picks
    an event-sourcing or tombstone-record model, the merge rule is implied by the shape (fold
    events / union live with tombstones-winning). Pro: no new schema slot. Con: couples DQ-10
    and DQ-11 tightly; doesn't let two apps with the same data shape pick different merge rules.
- **At stake:** how much of the **distributed-app behavior contract** lives in the spec vs.
  implementation. This is the social-app version of the OQ5 question for computed methods —
  what shape of behavior gets a declarative slot? Affects every `multi-writer-merge` / `appview`
  app's coherence as a self-contained AppSpec. Wrong call either bloats the schema with
  rule slots that don't generalize, or pushes the most consequential per-app guarantee
  (correctness of merge) outside the spec where a hand-author can't see it.
- **What would resolve it:** a ruling on (a) whether merge rules are declared in the schema
  (and if so, in what shape — closed-set reference, per-data-type, etc.), and (b) the
  meta-pattern alignment (is "merge rule" of the same kind as "recommendation algorithm" — pure
  implementation — or of the same kind as "data type" — declared shape?). DQ-10 must be
  ratified first or in tandem.
- **Blocks:** #2's tombstone/merge semantics; the `topology:multi-writer-merge` coverage tag's
  completeness; generalizes to every distributed app.

### DQ-12 — Topology placement: app-level singleton vs. per-data-type

- **Raised by:** example #2 (`examples/apps/02-grocery-list-shared.md`) — 2026-05-27. Listed
  in the example as a **NOTE** (not pre-identified as a Red wall, but the run brushed it).
- **Status:** **promoted → `decisions.md` 2026-05-28** (resolved together with DQ-8, same question
  at two levels). Per-data-type wins: `topology` is a closed structural attribute on each
  `dataTypes[]` entry; the top-level field is dropped. Required & explicit per data type; the
  canonical illustration is user-settings (single-writer) layered onto shared grocery
  (multi-writer-merge). Mixed apps are the normal case.
- **Maps to:** a new schema-shape question. Touches the `topology` field placement in
  `schema/v0.md` (currently app-level singleton). Matches the example's pre-identified
  **topology placement** NOTE. No prior DQ covers it.
- **What the run hit:** `topology` is currently a top-level app field with one value
  (`schema/v0.md` line 26). #2's co-spec describes a *uniformly* shared app — every data type
  (both `List` and `grocery-item`) is multi-writer-merge — so a single app-level value suffices.
  But the existence of #2 alongside future apps that **mix** topologies (e.g. a shared list app
  where each user also has a private settings record — single-writer config beside
  multi-writer-merge shared data) raises the placement question for the schema as a whole. It is
  flagged in the example file as a NOTE because the #2 run doesn't strictly *need* to resolve it
  (#2 is uniformly shared), but every future mixed-topology app does. Tracking it now while
  shared-app modeling is fresh.
- **Options:**
  - **Keep `topology` app-level only.** A single field; apps with mixed needs either pick the
    dominant topology or are factored into multiple apps. Pro: schema simplicity; the matrix's
    A7 axis already reads as app-level. Con: forces apps that genuinely mix (shared user data +
    private settings) into either a single-axis claim that misrepresents one half, or into two
    separate apps that aren't conceptually one.
  - **Per-data-type `topology` field.** Each `dataTypes[]` entry carries its own `topology`
    value; the app-level field is dropped (or becomes a roll-up). Pro: faithful to mixed apps;
    composes with DQ-10/DQ-11 cleanly (each type's tombstone/merge rule is local). Con: most
    apps have one topology — every spec carries N copies of the same value; the coverage axis
    becomes per-type, not per-app.
  - **Hybrid: app-level default + per-data-type override.** `topology` stays app-level (one
    default value), and each `dataTypes[]` may carry an override. Pro: simple apps stay simple;
    mixed apps can express the mix. Con: two places to set the same field; consumers must walk
    both; the matrix-axis semantics are murky (do we tag by app default or per-type?).
- **At stake:** the **schema-level placement of topology** for mixed-topology apps. Doesn't
  affect #2 specifically (which is uniformly shared) but does affect every later distributed
  app (#5 may mix `read-appview` with a private setting, #6 mixes `appview` aggregation with
  per-user data, etc.). A wrong call now either prevents mixed apps from being modeled honestly
  or balloons the schema for the common uniform case.
- **What would resolve it:** a ruling on `topology`'s placement and (if per-type or hybrid) how
  the A7 coverage axis is tagged. A schema-shape decision (the subagent does not edit the
  shape). Coupled with DQ-8 (whether topology has authoring provenance via A′ at all) and
  DQ-11 (per-type merge rules); decide together.
- **Blocks:** does **not** block #2 (uniformly shared). Surfaces for ratification ahead of the
  first genuinely mixed-topology example (#5 / #6).

### DQ-13 — Composite sharedKey identity: should `mergeIdentity.sharedKey` admit more than one field?

- **Raised by:** session work on DQ-10 / DQ-11 — 2026-05-30. Surfaced when #2's `dt-item`
  identity was reconsidered as part of choosing the tombstone shape: the shopping intent wants
  both users' "milk" on the *Target* list to merge (one item either can update), but **not**
  "milk on Target" and "milk on Trader Joe's." DQ-9's single-field sharedKey can't express the
  scoping; with `sharedKey: "name"` alone, all same-named items across lists would collide.
- **Status:** **promoted → `decisions.md` 2026-05-30, then superseded → `decisions.md`
  2026-05-30 (later same day)** by the subtractive identity ratification. The composite shape
  was traded in favor of `mergeIdentity: "per-record" | "system-id"`; framework-supplied opaque
  ids with an explicit `id` field replace content-keyed merging, and app-level UX
  ("an item named X already exists — view it, or add another?") replaces the framework-level
  silent merging composite would have provided. T14 collapses to one step. See the superseding
  entry for rationale.
- **Maps to:** an extension of DQ-9 (2026-05-28). Touches the `mergeIdentity` shape in
  `schema/v0.md` and T14 step 2 in `wizard-flow.md`. Surfaced inline during DQ-10/11
  ratification; never sat queued as an open Red.
- **What the run hit:** N/A — surfaced in conversation, not by an interview run.
- **For #2:** `dt-list` → `{ sharedKey: ["name"] }` (single-field shape now a length-1 list).
  `dt-item` → `{ sharedKey: ["name", "list"] }` (was `"per-record"`); the `list` field becomes
  required because identity depends on it being set.
- **Blocks:** none remaining — ratified inline. Was a prerequisite to #2's completion run
  (without a coherent items identity, the completion run couldn't emit a self-contained
  `.appspec.json`).

### DQ-14 — Is a non-data UI interaction (the timer) a `do`, its own requirement type, or non-requirement structure?

- **Raised by:** example #3 (`examples/apps/03-meditation-timer-single-user.md`) — 2026-05-30.
  First widget-bearing run.
- **Status:** **promoted → `decisions.md` 2026-05-31** (the four-category refactor). Resolved
  by replacing `know`/`do` with `show`/`do-ui`/`do-data`/`read`: a non-data UI interaction is
  `do-ui`, its own first-class requirement type. None of the four options as queued was
  adopted; the broader move dissolves the question itself — there is no longer a `do` for a
  widget to be "only," and no growth of a parallel category, because the same
  re-factoring that adds `do-ui` retires `do` by splitting it into `do-data`/`read` along the
  read-vs-write line. a3/a4 reclassify (a3 → `read` Preset + `do-ui` Timer; a4 → `do-ui`); a1
  is answer-zero (recorded only). See [`decisions.md` 2026-05-31](decisions.md) for the
  rationale and the propagation list.
- **Maps to:** **OQ3** (`open-questions.md` — non-data UI interaction as its own category) and
  **P5** (`schema/v0.md` — widget classification parked). Matches the example's pre-identified
  **OQ3 / P5** wall and (because the timer is the headline action) the **archetype nuance**
  NOTE in the same file. Also touches the **closed-top requirement-type vocabulary** (the
  `know`/`do` set after DQ-6) and the inherited wizard's widget-only `do` shape
  (`wizard.ts` `Requirement.elementId` — max one NonDataElement, valid with no
  `dataTypeIds`).
- **What the run hit:** T3 fires on three timer-related Answers and cannot classify any of
  them under the current closed `know`/`do` set without picking the contested model:
  - **a1** "shows me a timer that I can interact with" (the headline) — Q1 "is there data
    behind this?" returns *no* (a timer is a widget, not data), yet it is plainly not
    static content (`know`); under the redesign lean it falls into a third bucket the set
    does not include.
  - **a3** "start a preset" — has data behind it (the Preset to start), *and* is realized
    by configuring the Timer widget from that Preset. Whether this is a `do` (data-feeds-
    into-widget) or split (a data `do` + a separate widget interaction) is the same
    question.
  - **a4** "set and start the timer from scratch" — explicitly no saved data. The example
    file's stated **OQ3 test case**: under the inherited reading this is a widget-only
    `do` (with `elementId` set, no `dataTypeIds`); under the redesign lean it is *not* a
    `do` and may not be a requirement at all.

  T3's elicitation question ("is there data behind this?") is binary; it has no answer that
  routes a3 or a4 to the right node, and a1 cannot be classified to `know` (it is not
  static content) or to `do` (the redesign disputes that). Beyond classification, there is
  also no template for declaring a widget itself: `wizard-flow.md`'s coverage note records
  that `widgets[]` (and `methods[]`) "have no template yet — to add when the meditation,
  media-ratings, and a chrome-nav example run," so even the act of laying down a `Timer`
  NonDataElement node is templateless. The classification model and the widget-declaration
  template are entangled — both depend on this.
- **Options:** (laid out; no recommendation.)
  - **Keep inherited: a widget interaction is a `do`.** A `do` requirement may bind a
    NonDataElement (`bindings.widgetId`) instead of or in addition to a data type; widget-only
    `do` is valid. Pro: zero schema surface added; matches `wizard.ts` `Requirement.elementId`;
    closed-top set stays `know`/`do`; the data-feeds-into-widget case (a3, "start a preset")
    is one `do` binding both the Preset data type and the Timer widget. Con: keeps the
    `do`/"Data Interaction" label covering data-less interactions (the long-noted squishiness
    in OQ2/OQ3); a4 ("set and start from scratch") becomes a `do` with no data, which reads
    oddly; preserves the conflation the redesign lean was trying to undo.
  - **Split: introduce a new requirement type (e.g. `interact` / `widget`) — closed-top vocabulary extension.**
    `do` reserved for data-bound interaction; a new dataless interactive-UI type covers a4
    cleanly and a1 (the timer view). Mixed cases (a3 "start a preset") become *either* a
    `do` binding both data and widget *or* a fan-out into a data `do` + an interactive
    requirement. Pro: dissolves the `do`/"Data Interaction" misnomer; gives the timer a
    home in the trace UI as user intent; aligns with the canonical
    closed-top/open-bottom principle (the new type is closed-top vocabulary). Con: grows
    the requirement-type set, exactly the kind of change DQ-6 just made *subtractive*
    (dropping `navigate`); needs a new T3 question or a third T3 branch; renames `do`
    or accepts the asymmetry; ripples to every example's requirement classification.
  - **Treat widget interaction as below-the-spec implementation; the requirement is the data plan only.**
    A widget is implementation behind a `do` (cf. the 2026-05-24 meta-pattern: "behavior is
    declared by reference; its logic is implementation"). a1/a4 are not requirements at all;
    a3 is a data `do` ("use a saved preset") and the Timer widget is named in
    `widgets[]` but not on the requirement column — it is realization-layer surface bound on
    a component. Pro: keeps requirement-set small (`know`/`do`); matches the existing
    meta-pattern; widgets behave as named hooks (per 2026-05-24). Con: the headline user
    intent ("I can interact with a timer") has no node in the requirement column — exactly
    the opposite of trace-graph visibility the framework bets on; a4's intent is lost.
  - **Reclassify the timer as content (DQ-5 `contentNodes` extension).** Add an
    `interactive-widget` content-node kind to the DQ-5 closed set; a timer view becomes a
    `know` component carrying a widget-content-node. Pro: reuses the DQ-5 mechanism. Con:
    content nodes are inert/presentational by definition (heading / paragraph / infoBox /
    image); making them interactive collapses a distinction the framework is built on
    (data-bound vs. dataless vs. interactive); semantically wrong even if mechanically
    expedient.
- **At stake:** the **closed-top requirement-type vocabulary** (`know`/`do` after DQ-6);
  the redesign's stance on whether `do` is "data interaction" or "any interaction"; how
  widget intent enters the trace graph; whether the inherited wizard's `Requirement.elementId`
  shape survives or is restructured; the **archetype nuance** (whether `arch:do-led` covers
  widget-led apps, which the example file's NOTE explicitly ties to this). A wrong call
  either keeps a misnamed type (option 1) or grows the closed set just after DQ-6
  pruned it (option 2) or pushes headline intent off the requirement column (option 3)
  or breaks the content-node abstraction (option 4). Cascades to **every widget example**
  (timer here, canvas, calculator, video player — and the OQ4 external-video bonus is
  the same family).
- **What would resolve it:** a ruling on (a) whether the closed requirement-type set
  stays `know`/`do` or gains a third interactive-UI type, (b) whether a widget-only `do`
  is legal (the inherited shape) or rejected (the redesign lean), and (c) what T3's
  classification question becomes when "is there data behind this?" doesn't suffice for
  widget answers. Also: a **widget-declaration template** in `wizard-flow.md` — when does
  a NonDataElement enter `widgets[]`, by whose initiative, with what name? The closed
  template shape depends on the classification ruling. The OQ2 read-vs-write split (still
  open) is a related but separate cut; this DQ does not resolve OQ2.
- **Blocks:** a1, a3, a4 classification on #3 (three of the seven Answers in the co-spec);
  the **Timer NonDataElement** ever being authored; #3's headline interaction chain
  (Answer→Requirement→Component→View for the timer view); the `arch:do-led` resolution for
  this archetype; the widget-declaration template gap. Does **not** block the data-only
  branches (a2 "set a preset", a5 data-shape decomposition, a6 "add sounds") on the
  classification axis — those have their *own* Reds (DQ-15, DQ-16). Generalizes to every
  future widget app and the OQ4 external-media bonus (DQ-17).

### DQ-15 — Nested/ordered sub-records: how does a Preset model its intervals?

- **Raised by:** example #3 (`examples/apps/03-meditation-timer-single-user.md`) — 2026-05-30.
- **Status:** **promoted → `decisions.md` 2026-06-01.** Embedded `object-list` field kind (option 1):
  an ordered array of embedded sub-objects, one-level nested field-set, positional ordering.
  Rule: embed interior co-edited sub-data; reference independent-lifecycle data. Closes P6.
- **Maps to:** **P6** (`schema/v0.md` — nested/ordered sub-records parked). Matches the
  example's pre-identified **P6** wall. Touches the closed field-type set
  (`text`/`number`/`yes-no`/`date`/`reference`/`enum`/`id`) and the inherited wizard's
  flat-records-plus-references model. No prior DQ covers it. Distinct from
  OQ-flow-2 / DQ-16 (file/blob field-kind extension is additive, not a structural fork).
- **What the run hit:** T6 attached a `Preset` data type to r-set-preset and T9 began
  authoring fields. A Preset's user-meaningful structure includes **an ordered list of
  intervals** (each an interval with `duration` and `sound`). The v0 closed field-type set
  has no value that expresses "ordered list of sub-objects":
  - `reference` (+ `refTarget`) names one record id, not many, and is unordered.
  - There is no array/list field kind; no embedded-object field kind.
  - The inherited wizard's `RecordType.fields[]` is also flat — no precedent for embedding.
  T9 cannot author the `intervals` field without picking a model. The Preset's `name: text`
  field is Green; the intervals field is the wall. Knock-on: a5's data-shape decomposition
  ("all presets… should allow intervals, with custom sounds") implies the same shape on
  whichever path it takes.
- **Options:**
  - **Embedded object-array on Preset.** `Preset.intervals: list-of-object { duration:
    number, sound: reference→Sound, order: number }`, all stored inside the Preset record.
    Add a new field kind (e.g. `list` or `embedded-object`) to the closed field-type set; the
    sub-object schema is itself a closed-top field-set. Ordering is positional (array order)
    or explicit (`order: number`). Pro: matches the user's mental model (a preset *contains*
    its intervals); one record per preset, no orphans; conceptually closest to the
    "intervals are part of a preset" co-spec phrasing. Con: introduces nested data-shape
    surface the schema has avoided; needs a sub-flow for authoring the sub-object's
    fields (a T9-recursive); ATProto lexicons can express arrays of objects, but multi-writer
    merge / appview shapes get more complex when records nest; ordering inside an array vs.
    explicit `order` field is its own sub-question.
  - **Referenced `Interval` collection + explicit ordering.** A separate `Interval` data type
    (`{ presetId: reference→Preset, order: number, duration: number, sound: reference→Sound
    }`); a preset's intervals are reconstructed by querying Intervals with the matching
    presetId, sorted by `order`. Pro: schema stays flat-records-plus-references — no new
    field kinds; consistent with #1's grocery-item ↔ List shape (a join on
    `reference` + a parent-id field); each interval is its own record (editable, removable,
    re-orderable as discrete operations); generalizes to other "owned ordered sub-record"
    shapes. Con: ordering lives in a field (`order: number`) the framework doesn't currently
    treat structurally — sorts/inserts/re-orders are app-level logic; an Interval orphaned
    by Preset deletion is possible; the co-spec's "a preset has intervals" reads more like
    containment than join.
  - **Referenced collection + framework ordering primitive.** Like option 2, but add a
    framework-owned ordered-list primitive on the Preset that points at an ordered tuple
    of Interval ids (e.g. `Preset.intervalIds: list-of-reference → Interval`). Pro: keeps
    Interval as its own record (option 2's pros), but order is structural (the list) not
    a numeric field. Con: adds a new field kind anyway (list-of-reference); two arrays for
    one relation if reverse-references are needed; the existence of a list-of-reference
    field type is itself a closed-top extension that needs its own ratification, and once
    you have it you may want it for unordered multi-references too.
  - **Out of scope until a wider sub-record discussion (defer).** Reject this example's
    intervals modeling until a deliberate sub-record fork is opened across the slate.
    Pro: doesn't accrete the wrong shape under pressure. Con: blocks #3's main data axis
    indefinitely; pushes the question to a hypothetical future trigger.
- **At stake:** whether the schema gains **nested/embedded data-shape** primitives (option 1
  or 3) or stays flat-records-plus-references (option 2). Sets the model for **every
  ordered-sub-record relation** in the slate's future (e.g. a habit-tracker's habit-entries,
  a calendar event's RSVPs, a reviews-board's threaded comments). Touches additive lexicon
  versioning (an embedded shape is harder to evolve than a separate record type). A wrong
  call either bloats the field-type set with nested-data surface (options 1/3) or burdens
  every parent-child relation with ad-hoc parent-id + order fields and app-level sort/insert
  logic (option 2).
- **What would resolve it:** a ruling on the modeling shape — embedded-object array,
  referenced collection with `order` field, list-of-reference primitive, or defer. If
  embedded, the sub-object's field-set authoring story (T9 recursion?) needs sketching.
  If referenced, a convention or template for the parent-id + ordering pair. A
  `schema/v0.md` shape decision (the subagent does not edit the shape).
- **Blocks:** authoring Preset's `intervals` field; the `Interval` data type (its very
  existence depends on option 2 or 3); the components/views that render presets; a5's
  data-shape decomposition; ultimately a2 ("set a preset"), a3 ("start a preset"), and a5
  data-modeling. Does **not** block a6 ("add sounds") — Sound is a flat record. Generalizes
  to every nested/ordered sub-record example.

### DQ-16 — file/blob field type: extend the closed field-type set for audio (and binary media) fields?

- **Raised by:** example #3 (`examples/apps/03-meditation-timer-single-user.md`) — 2026-05-30.
- **Status:** **promoted → `decisions.md` 2026-06-01 (expanded).** Both paths: a single `blob` kind
  (optional `accept` MIME-glob + optional `maxSize`) **and** external-URL-in-`text`, routed by a new
  **T9-media** upload-vs-link chooser. Not MIME-specific kinds. #3's `Sound.audio` uses blob. Closes
  the file/blob part of OQ-flow-2 (`datetime` still deferred).
- **Maps to:** **OQ-flow-2** (`wizard-flow.md` — closed field-type set, "file/blob still
  deferred"). Matches the example's pre-identified **file/blob field** NOTE (the example
  file frames it as not-a-fork but unformalized; the run treats it as Red because authoring
  the Sound's `audio` field requires a field-type value that does not exist in the closed
  set, and adding one is a closed-top vocabulary change). Distinct from DQ-15 (a structural
  modeling fork) — this is a field-kind extension parallel to the DQ-10 `enum` and
  subtractive-identity `id` extensions.
- **What the run hit:** T9 on the `Sound` data type ("name: text", "audio: <?>"). The
  co-spec says custom sounds are user-uploaded audio files. The closed field-type set
  (`text`/`number`/`yes-no`/`date`/`reference`/`enum`/`id`) has no kind for binary file
  content. T9's `closed-choice` cannot offer one that doesn't exist; nothing else in the
  set is a substitute (a `text` URL would shift the storage off-spec; `reference` requires
  a target data type, not a binary). The audio field is unauthorable.
- **Options:**
  - **Add `file`/`blob` as a closed field-type kind.** Extend the set to include a
    framework-owned binary-content kind (one of `file`/`blob`/`media`; the precise name and
    whether to subdivide by MIME family is part of the decision). Maps to ATProto's existing
    `blob` ref shape in lexicons (`{ "$type": "blob", "mimeType": ..., "ref": ..., "size":
    ... }`). Pro: matches OQ-flow-2's accrete-from-examples discipline (additive lexicon
    versioning); ATProto already has the wire-level construct, so generation is mechanical;
    same closed-top/open-bottom shape as `enum` (kind framework-owned, MIME values
    user/upload-supplied); the meditation app is the canonical triggering example
    OQ-flow-2 listed; generalizes to image/video apps. Con: closed-top vocabulary grows
    again (the same cost DQ-6 just pruned in the requirement set); MIME constraints
    (audio-only vs. any-binary) are themselves a sub-question — one kind or several
    (`audio`/`image`/`video`/generic-`blob`)?; size-limit/validation semantics are
    framework or app-level?
  - **Reference an external URL via `text` field.** Audio lives off-spec (e.g. a CDN); the
    `audio` field is a `text` URL. Pro: no schema extension; matches the OQ4 spirit
    (external-media-as-reference). Con: violates the first-class-AppSpec stance
    (`decisions.md` 2026-05-16) — the audio is part of the app's payload, not metadata about
    something elsewhere; user-uploaded sounds need *somewhere to live*, and the spec
    doesn't say where; conflates two semantics (a `text` field that happens to be a URL vs.
    a `text` field that's a label).
  - **Out of scope — sounds are app implementation (meta-pattern).** The framework declares
    "Sound has a name + an audio asset"; the asset storage is implementation behind the app
    (cf. 2026-05-24 meta-pattern). The schema does not model the audio at all. Pro:
    consistent with the widget/method/source pattern. Con: the *data shape* of a Sound is
    structural (it is owned ATProto data, not behavior); pushing audio out of scope leaves
    the data type under-described; analogous to DQ-10 option 5 ("merge rule is
    implementation"), which the user rejected on the same grounds (data shape is in scope).
  - **Defer the example branch until OQ-flow-2 is opened broadly.** Same as DQ-15's
    defer option, scoped to this branch. Pro: doesn't accrete the wrong field-kind under
    pressure. Con: blocks a6 indefinitely; the meditation app was selected to *force* this
    decision.
- **At stake:** whether ATProto's `blob` field type gets a first-class closed-top home in
  the AppSpec, and the precedent for further OQ-flow-2 extensions (`datetime` and the
  external-media question — DQ-17 — are next in line). Sets the model for **every binary-
  media app** (image gallery, audio note app, video clipper). A wrong call either grows
  the closed-top vocabulary the wrong way (e.g. one `blob` kind when MIME-specific
  variants were wanted) or leaves the most-baseline user-content app type unrepresentable
  cleanly.
- **What would resolve it:** a ruling on (a) whether to extend the closed field-type set
  with a binary-content kind, (b) one kind (`blob`) or several MIME-grouped kinds
  (`audio`/`image`/`video`), (c) any field-level constraints (max size, MIME constraint
  list), and (d) a T9-extension sketch (does the kind sub-flow into a constraints prompt,
  parallel to `enum`'s values sub-flow?). A `schema/v0.md` shape decision (the subagent
  does not edit the shape).
- **Blocks:** a6 ("add sounds") data-modeling — the Sound data type's `audio` field is
  the wall; consequently c-add-sound (a form to add a Sound) and its view. Cascades to
  a3 ("start a preset") via Intervals referencing Sounds (the field type for `audio` on
  Sound is independent of DQ-15, but Intervals reference Sounds, so a3 needs *both*).
  Generalizes to every binary-media example.

### DQ-17 — External media embedding: how does an in-app video player enter the spec?

- **Raised by:** example #3 (`examples/apps/03-meditation-timer-single-user.md`) — 2026-05-30.
  The co-spec's *bonus* item; the file's *Where a run will block* marks it BLOCK / defer.
- **Status:** **promoted → `decisions.md` 2026-06-01, then SCOPED → `decisions.md` 2026-06-01
  (later).** The `external-media` content-node kind was added (`src` literal URL + `mediaKind` +
  optional `title`, parallel to `image`). **Scoped by DQ-18:** it is the carrier for **static /
  fixed-literal** embeds only; **#3's a7 does *not* use it** (a7's video library is saved data —
  see DQ-18). The node is **kept by user decision** but is **currently un-exercised by the slate**
  (a deliberate accrete-from-examples exception, awaiting a fixed-embed example). OQ4 now has a
  **two-case** resolution (static→this node; data-bound→url field + player component).
- **Maps to:** **OQ4** (`open-questions.md` — embedding external media / third-party
  content). Matches the example's pre-identified **OQ4** wall. Distinct from DQ-14 (a
  *widget* is interactive UI for the local app; an external video is third-party content)
  but related — the OQ4 candidate "a widget/component taking an external URL as config" is
  the same family as the OQ3 widget path. Also touches OQ-flow-2 (a media-URL field type).
- **What the run hit:** a7 "Bonus: play external videos in-app." T3 fires: Q1 "is there
  data behind this?" The video itself is not the app's data (it lives on YouTube/Vimeo/an
  external host) — so the answer is *no*, which would route to `know` (static content),
  but a video player is not static content. Routes to OQ3 territory (interactive non-data
  UI) but adds a third-party dimension `widgets` does not currently model (a Timer's
  countdown is owned; a YouTube embed reaches off-host). T3 has no path; even if DQ-14
  introduced a widget-type, a video embed may need its own primitive that takes a URL +
  media kind as config.
- **Options:** (from OQ4's candidate list, plus run-surfaced expansions.)
  - **An embed component (open-bottom widget/Inlay).** Treat the video player as a
    NonDataElement (widget) of kind "embed" or as an `inlayComponentRef` taking a URL
    config. Pro: reuses existing realization shapes (DQ-7) — Inlay/component refs are the
    open-bottom register; matches OQ4's "widget/component" candidate; no new closed-top
    surface. Con: a YouTube embed's iframe-sandbox and security model is non-trivial
    framework concern (cookies, autoplay policy, fullscreen, ads); pushed onto the
    open-bottom Inlay, which has no precedent for cross-origin embeds in this design;
    confounded with DQ-14 (widget classification).
  - **A first-class external-content node (DQ-5 set extension).** Add an
    `external-media` content-node kind (or `embed`/`iframe`) to the DQ-5 closed set; the
    component carries it in `contentNodes[]` alongside heading/paragraph. Pro: parallel to
    the existing image content-node; uniform with the static-content abstraction (a video
    is "embedded media" not "interactive widget"); validators see the kind and the URL.
    Con: content nodes are inert by definition (DQ-5: "render is derived" — but an iframe
    is not derivable from a URL string in a meaningful presentational sense); collapses
    the inert-content boundary again (same con as DQ-14 option 4); video playback has
    interactivity (play/pause) that static content-nodes don't.
  - **An external-source data type (OQ6 family).** Treat the video as data sourced
    externally; declare an `ExternalMedia` data type with `topology: read-appview` or a
    new external-source topology (OQ6 candidate). Pro: data-shape uniformity; aligns with
    OQ6's external-source axis (#8 calendar). Con: a one-off video is not really a "data
    type" with records — it's a single asset; bends OQ6 (which is about a *user's* records
    coming from a non-user source) to cover what is really an embedded asset; heavy.
  - **Out of v1 scope (stretch).** The OQ4 candidate's third option. The bonus is
    explicitly *deferred* in the example file. Pro: clearest scope discipline; matches
    the file's stated stance. Con: a future media app will hit the same wall; doesn't
    settle the model, only postpones it; the redesign accumulates one more parked item.
- **At stake:** whether the framework gains an **external-content primitive** at all, and
  if so where it lives (widget/Inlay register, content-node register, data register, or
  out of scope). Sets the precedent for every third-party-content app (media embeds,
  iframes, OAuth-embedded views). Closely entangled with DQ-14 (widget classification);
  the resolution of DQ-14 likely constrains which OQ4 options remain viable. A wrong call
  either grows the wrong register or pushes a common app feature out of scope.
- **What would resolve it:** a ruling on OQ4's candidate shapes (or a defer-to-v2 ruling
  with explicit scope), ideally after DQ-14 is settled so the widget vs. content vs. data
  registers are clearer. A `schema/v0.md` shape decision (the subagent does not edit the
  shape).
- **Blocks:** a7 (the bonus); does **not** block the rest of #3. Generalizes to every
  external-media example.

### DQ-18 — Where does the a7 external-video `src` come from: a fixed baked-in URL, runtime user input, or saved data?

- **Raised by:** example #3 (`examples/apps/03-meditation-timer-single-user.md`) — 2026-06-01,
  surfaced by the completion run.
- **Status:** **promoted → `decisions.md` 2026-06-01 (later).** Resolved by an agreed co-spec
  extension: a7 is a **saved video library** (option "saved as data"). Source = a `text` `url`
  field on a `Video` data type (DQ-16 external-URL pattern); a7 = `do-data` (save title+url) +
  `read` (list/pick + display the selected embed), displayed by a **data-bound player component**
  realized by `componentType:"open"` (the `c-timer` pattern). Does **not** use DQ-17's
  `external-media` content-node. Classification supersedes the earlier-today `show`+`do-ui` (which
  assumed a fixed literal).
- **Maps to:** **OQ4** (now RESOLVED for the binding *shape* by DQ-17) — this is the residual
  *source-provenance* sub-fork DQ-17 did **not** settle. Also touches the **A1 requirement-type
  cell** for a7 (`show`+`do-ui` vs. `read`/`do-data`) and the self-contained / no-invention
  stance (`decisions.md` 2026-05-16, 2026-05-18). New question.
- **What the run hit:** DQ-17 (ratified 2026-06-01) settled that a7 ("Bonus: play external
  videos in-app") is classified `show` + `do-ui` and realized by a component carrying an
  **`external-media`** content-node (`{ src: <URL>, mediaKind: "video", title? }`). To emit that
  node in the self-contained AppSpec, the run must supply a concrete `src`. The co-spec
  provides **no URL**, and phrases the intent as a *capability* — "play external **videos**
  in-app" (plural). A content-node `src` is an inert literal (like an `image` node's `src` or a
  heading's `text`), which models **one fixed, baked-in** video — not a capability to play
  arbitrary external videos. The run cannot lay down the `external-media` node without either
  inventing a URL or deciding where the URL comes from — a structural fork DQ-17's classification
  presumes away.
- **Options:**
  - **Fixed baked-in URL (literal `src` content-node).** The co-spec author supplies one specific
    external video URL; the `external-media` node carries it literally. Pro: exactly the DQ-17
    shape, no new construct; `show` + `do-ui` classification holds; render derivable up to the
    embed. Con: needs a co-spec extension (the user must name the URL) — the run cannot invent one
    without violating no-invention; models a *single fixed embed*, which fits "play **a** video"
    but not the co-spec's plural "play external videos" capability.
  - **Runtime user-pasted URL (a `do-ui` input feeding a player).** The user pastes/enters a video
    URL at runtime; the app embeds whatever they provide. Pro: matches the plural-capability
    reading; no baked-in URL needed, so no co-spec extension and no invention; classification stays
    `show` (the embed) + `do-ui` (entering the URL + playback). Con: an inert `external-media`
    content-node with a literal `src` is the **wrong carrier** (its `src` is fixed, not a runtime
    slot) — this needs either a `do-ui` text-input feeding a player realization, or a new "src comes
    from a UI field" binding the schema does not yet model; DQ-17's content-node shape does not cover
    it.
  - **Saved as data (a data type with a URL/blob field → `read`/`do-data`).** Video references are
    PDS records the user manages (e.g. a `Video { name, url }` collection); a7 becomes `do-data`
    (add a video) + `read` (display/play one). Pro: uniform with the rest of the app's owned data;
    no baked-in URL; fully self-contained. Con: **contradicts DQ-17's ratified classification**
    (`show`+`do-ui`, explicitly *not* `read` because external media is not PDS data) — the URL would
    be PDS data even if the video isn't; re-opens the classification DQ-17 just closed; heavier than
    a bonus warrants.
- **At stake:** whether a7 can be modeled at all without a co-spec extension, and which A1 cell it
  truly occupies. The three readings diverge on classification (`show`+`do-ui` vs. `read`/`do-data`)
  and on whether the `external-media` content-node (DQ-17's chosen carrier) is even the right
  structure — a fixed literal `src` (option 1) is the only reading that fits the content-node as
  ratified, and it is the one the co-spec does not supply data for. Sets the precedent for every
  "embed external media the app can play" feature (where does the src come from?).
- **What would resolve it:** either (a) a **co-spec extension** naming a specific fixed video URL
  (makes option 1 Green, no framework decision needed), or (b) a ruling that "play external videos"
  is a runtime-input capability and a sketch of how a runtime `src` binds to an `external-media`-style
  realization (option 2 — a small schema/flow extension), or (c) a ruling to model it as owned data
  (option 3 — which re-opens DQ-17's classification). Until one is chosen, the a7 `external-media`
  node cannot be authored without invention.
- **Blocks:** a7's component + content-node + view (the bonus). Does **not** block the rest of #3 —
  the timer, presets (incl. `intervals` object-list), and sounds (incl. `audio` blob) branches are
  all Green and emitted. #3 reaches `blocked` (not `complete`) solely on this branch; coverage is
  **not** entered until it resolves.

### DQ-19 — Existing-lexicon binding shape: how does a `source: "existing-lexicon"` data type carry its field set (and version) and stay a self-contained AppSpec?

- **Raised by:** example #5 (`examples/apps/05-bluesky-feed-viewer.md`) — 2026-06-03. First
  `existing-lexicon` / `read-appview` run. The example's pre-identified **existing-lexicon
  binding shape = BLOCK** wall.
- **Status:** **promoted → `decisions.md` 2026-06-04.** Resolved as a **declared projection
  accreted by component binding** (queue-option 3 + option-2 version pin): the existing-lexicon
  type carries `source` + `lexicon: { nsid }` (NSID-only); the published lexicon is consulted live
  *only at authoring* as a field-picker; T9 field-authoring is deferred; component binding (T12)
  snapshots the bound subset into `fields[]`; only that projection is persisted, so the emitted
  doc stays self-contained. Field-type-set growth for un-expressible lexicon constructs is
  deferred by construction (only a real binding forces it).
- **Maps to:** a new schema-shape question on `dataTypes[]` for `source: "existing-lexicon"`
  (`schema/v0.md` — `source`, `lexicon: { nsid }`, and the `fields[]` array, which v0 specifies
  for the *new*-lexicon case but never resolved for the existing-lexicon case). Touches the
  **first-class-AppSpec** stance (`decisions.md` 2026-05-16: "everything needed to
  reconstruct the app's meaning is in the JSON") and the closed-top/open-bottom line (a lexicon is
  the canonical open-bottom data dialect). Grounded against the inherited wizard's `RecordType`
  (`wizard.ts`: `source: 'new' | 'adopted'`, with `adoptedNsid` + `adoptedSchema` — *the full
  schema JSON for reference* — for the adopted case), which v0 trimmed to `lexicon: { nsid }`
  without deciding the field story. No prior DQ covers it (DQ-15/DQ-16 extended fields for
  *new*-lexicon authoring; this is about *referencing an external published* lexicon).
- **What the run hit:** `r2` (`read`) fired T6 → the data-modeling sub-flow for `app.bsky.feed.post`,
  which the co-spec names as an **existing published lexicon** (no new lexicon authored). T7
  (cardinality = `collection`), T8 (name + `lexicon.nsid = "app.bsky.feed.post"`), and T13
  (`topology = "read-appview"`) are all Green. But **T9 (add fields)** has no defined behavior for an
  existing lexicon: the field set is owned *externally* by the published lexicon, not authored by the
  user. The run cannot lay down `dt-post.fields[]` without picking how an existing-lexicon binding
  represents (or omits) its fields — and that choice determines whether the emitted `.appspec.json`
  is still self-contained.
- **Options:** (laid out; no recommendation.)
  - **Reference by NSID only (+ optional version), no inlined fields.** `dt-post` carries
    `source: "existing-lexicon"`, `lexicon: { nsid, version? }`, and **no** `fields[]`; the field
    shape is resolved by fetching/looking up the published lexicon. Pro: minimal; the lexicon stays
    the single source of truth (no drift between an inlined copy and the canonical lexicon); matches
    the closed-top/open-bottom "lexicons are an existing community JSON dialect we compose, not
    re-author" framing (canonical doc). Con: **breaks self-containedness** — a validator/aggregator/
    trace UI cannot know the post's shape (or render a derived `componentType` whose render depends on
    the bound type's fields) without resolving the NSID against a live registry; a AppSpec is no
    longer self-describing; pins the spec's meaning to an external, possibly-mutable lexicon.
  - **Inline a frozen snapshot of the external lexicon's fields (the inherited `adoptedSchema`
    shape).** `dt-post` carries `source: "existing-lexicon"`, `lexicon: { nsid, version }`, **and** a
    `fields[]` (or a full embedded `lexicon.schema`) that copies the external lexicon's shape at adopt
    time. Pro: fully self-contained — the AppSpec carries everything needed to render/validate;
    matches `wizard.ts` `RecordType.adoptedSchema` ("full schema JSON for reference"); a derived
    `componentType` render has fields to derive from. Con: the inlined copy can **drift** from the
    canonical lexicon as the latter evolves; raises "which version, and what happens on upstream
    change?" (a freeze + explicit re-adopt step?); duplicates a large external schema into every
    consumer; the appspec field-type closed set may not losslessly express every lexicon construct
    (`app.bsky.feed.post` has unions, facets, blob embeds — possibly beyond v0's
    `text`/`number`/`yes-no`/`date`/`reference`/`enum`/`id`/`blob`/`object-list` set), forcing either
    a lossy projection or an extension of the field-type set.
  - **Reference by NSID + a thin declared projection of just the fields the app uses.** `dt-post`
    references the NSID and lists **only the subset of fields the components actually bind** (e.g.
    `text`, `author`, `createdAt` for a feed display), not the whole lexicon. Pro: self-contained for
    *what the app uses*; avoids copying the entire external schema; sidesteps un-expressible lexicon
    constructs the app ignores. Con: a partial copy still drifts; introduces a "projection" concept
    (which fields, validated how against the upstream?) the schema doesn't have; blurs whether
    `fields[]` on an existing-lexicon type is authoritative or a convenience view; the projection is a
    new authoring step with no template.
  - **Defer existing-lexicon field representation until a deliberate lexicon-adoption fork.** Reject
    pinning the shape under #5's pressure; resolve it as a cross-slate decision (it recurs in #6 and
    #9). Pro: avoids accreting the wrong shape; the question genuinely spans the read-appview/appview
    examples. Con: blocks #5 entirely (its only data type is existing-lexicon); #5 is the isolating
    example chosen to *force* this decision (per the isolation-ladder rationale, `decisions.md`
    2026-05-24).
- **At stake:** whether an AppSpec that consumes an **external published lexicon** remains a
  **self-contained AppSpec** — the central property the framework bets the aggregator moat
  on (`decisions.md` 2026-05-16) — or whether existing-lexicon types are an explicit exception that
  pin meaning to an external registry. Sets the model for **every** `data:existing-lexicon` /
  `read-appview` / `appview` consumer (#5, #6, #9 — the whole social half of the slate) and any app
  adopting a published lexicon. It also forces a secondary question: whether the appspec field-type
  closed set must grow to losslessly project real lexicons (unions, facets, embeds), or accept a
  lossy projection, or treat the lexicon as opaque. A wrong call either breaks self-containedness for
  the most reuse-heavy app class or balloons every spec with drifting copies of large external
  schemas.
- **What would resolve it:** a ruling on the `dataTypes[]` shape for `source: "existing-lexicon"` —
  (a) NSID-reference-only vs. inlined-snapshot vs. thin-projection; (b) whether/how a version is
  pinned and what happens on upstream evolution; (c) if fields are inlined, whether the appspec
  field-type set must extend to cover lexicon constructs it can't currently express (or accept a
  lossy projection / opaque carry). A `schema/v0.md` shape decision (the subagent does not edit the
  shape; surfaced for the user).
- **Blocks:** #5's `dt-post.fields[]`; the feed read component (`c-feed`) realization (a derived
  `componentType` render depends on the bound type's fields — see the secondary realization fork in
  DQ-20's sibling note below); the feed view; #5 reaching a self-contained `.appspec.json` and
  `complete`. Generalizes to **#6** (appview aggregation over published lexicons) and **#9**
  (read-appview + appview compose) — i.e. the read/social half of the slate. Does **not** block #5's
  Green answer/requirement layer or the `dt-post` Green attributes (cardinality, source, nsid,
  topology), which are emitted in the partial `.appspec.json`.

### DQ-20 — Realization of a non-data-bound `do-ui` input (the handle-picker): `form`-with-no-data, `open`-as-terminal, or an Inlay ref?

- **Raised by:** example #5 (`examples/apps/05-bluesky-feed-viewer.md`) — 2026-06-03.
- **Status:** **promoted → `decisions.md` 2026-06-04; clause (b) REVISED → `decisions.md` 2026-06-07.**
  (a) The handle-picker is realized as `componentType: "open"`, **accepted as terminal** (the #3
  `c-timer` pattern); `form`-no-data and `inlay` rejected — **stands.** (b) ~~The parameter→read wiring
  stays app-level (meta-pattern) — no new schema edge.~~ **Superseded 2026-06-07:** when the input and
  read are *separate* components the tie is the modeled **`parameterizes`** edge (generalized from
  `opensView`); and whether they are separate at all is now the consumer-cardinality call (flow T15).
  See the 2026-06-07 entry in `decisions.md`.
- **Maps to:** the **component-realization step (T12)** (`wizard-flow.md`) and the
  `components[].componentType` closed set + the `"open"`-as-terminal disposition (`schema/v0.md`;
  ratified `decisions.md` 2026-06-01, the open-componentType-as-terminal rule). Touches the
  closed-top `componentType` vocabulary and the question of what realizes a `do-ui` requirement that
  binds **no** data type. Related to — but distinct from — #3's `c-timer` (a `do-ui` widget accepted
  as `componentType: "open"`): here the `do-ui` is an *input that drives an external read*, not a
  self-contained widget. No prior DQ covers the no-data `do-ui` input realization specifically.
- **What the run hit:** `r1` (`do-ui`, "pick a handle/feed") fired T4 → T12 (component realization;
  no data attach, since `do-ui` is dataless at the requirement layer). The handle-picker is a
  free-text/handle **input** that, on submit, parameterizes the external feed read (`r2`). T12's
  closed `componentType` set (`list`/`detail`/`form`/`table`/`card`/`menu`/`text`/`checklist`/`open`)
  offers no clean fit: `form` is the input shape, but a `form`'s render **derives from a bound data
  type's fields** (per DQ-7) — and this input binds **no** data type (it produces a transient
  parameter, not a PDS record), so there are no fields to derive from. The run cannot finalize the
  realization without picking a model.
- **Options:** (laid out; no recommendation.)
  - **`componentType: "form"` with no data binding.** Treat the handle-picker as a form whose output
    is a transient UI parameter rather than a record. Pro: reuses an existing closed primitive; an
    input form is the obvious shape. Con: every other `form` in the slate (#1 add-item, #2, #3) is
    **data-bound** and derives its fields from the bound data type; a `form` with no `dataTypeIds`
    has no field-derivation source — so this either needs a new "form whose fields are declared
    inline / are UI-only params" sub-shape, or it stretches `form`'s meaning; the parameter→read
    wiring (the submitted handle drives `r2`'s read) has no modeled binding.
  - **`componentType: "open"`, accepted as terminal (the #3 `c-timer` pattern).** Record the picker
    as an open realization with a description ("handle/feed picker input that parameterizes the feed
    read"). Pro: matches the ratified open-as-terminal disposition (`decisions.md` 2026-06-01) — a
    `do-ui` realization the closed set doesn't cover; no fake primitive minted; feeds the
    community→closed-top promotion pathway. Con: the **accept-as-terminal call is the user's per
    component** (the agent may not make it); an open realization softens self-containedness (render
    not derivable); a handle-input may be common enough to deserve a closed primitive rather than an
    open slot, which is itself a (deferred) judgment.
  - **`inlayComponentRef` — an open-bottom Inlay search/picker component.** Point the realization at
    an authored/chosen Inlay handle-search component (AT-URI). Pro: open-bottom register handles a
    rich picker (typeahead, validation) better than a closed primitive; the co-spec's own lean is
    `origin:inlay` for the feed side, and the picker is the same register. Con: opaque to the trace
    UI/validator; requires an actual Inlay component to reference (none named by the co-spec — so the
    AT-URI would be invented, against no-invention, unless the co-spec is extended to name one).
- **At stake:** how a **dataless `do-ui` input that parameterizes a read** is realized — the first
  such case in the slate (the handle/feed picker). Sets a precedent for every "user-supplied
  parameter that drives an external/appview read" (handle pickers, search boxes, filter inputs —
  recurring in #6 and #9). Also sketches the missing **parameter→read binding**: how a `do-ui`
  input's value reaches the `read` it drives (the schema currently has no edge for "this UI input
  parameterizes that read"). A wrong call either overloads `form` with a no-data variant, or accepts
  an open slot for what may warrant a primitive, or pins to an un-named Inlay ref.
- **What would resolve it:** a ruling on (a) the realization for a no-data `do-ui` input
  (`form`-no-data vs. `open`-terminal vs. `inlay`), and (b) whether/how the input's value **binds to
  the read it parameterizes** (a new edge, or left as app-level wiring per the meta-pattern). Lower
  stakes than DQ-19 and partially analogous to #3's resolved `c-timer`; but the parameter→read
  binding is a genuinely new sub-question. A `schema/v0.md` / `wizard-flow.md` decision (the subagent
  does not edit the shape).
- **Blocks:** #5's handle-picker component (`c-handle-picker`) and its view placement; the
  parameter→read wiring between `r1` and `r2`. Does **not** independently block the data layer
  (that's DQ-19), and does **not** block #5's Green answer/requirement nodes. Both DQ-19 and DQ-20
  must clear for #5 to reach a self-contained `.appspec.json`.

### DQ-21 — Appview aggregation: how is `topology: "appview"` marked, and where (app-level vs. per-data-type vs. per-query)?

- **Raised by:** example #6 (`examples/apps/06-reviews-board.md`) — 2026-06-07. First run; first
  example to exercise `topology:appview` for **owned-and-aggregated** data (contrast #5's
  `read-appview`, which reads *someone else's* appview and owns nothing).
- **Status:** promoted → `decisions.md` 2026-06-08. **Per-query marker** (`methods[].served:"appview"`;
  `Review.topology = single-writer`); owned `appview` removed from the per-type topology enum.
- **Maps to:** **A7** `topology:appview` (`coverage-matrix.md`) and the `dataTypes[].topology`
  slot (`schema/v0.md`, where `appview`/`read-appview` identity is annotated "**deferred until
  exercised**"). Also touches the **per-data-type topology placement** ratified for the
  single-writer / multi-writer-merge cases (DQ-8/DQ-12, `decisions.md` 2026-05-28) — whether that
  placement is the right home for the *aggregation* marker too. Matches the example's
  pre-identified **appview aggregation marker** wall. No prior DQ resolves the appview case (DQ-8/
  DQ-12 settled placement for the *non-appview* topologies; DQ-19/DQ-20 settled #5's *read*-appview
  consumption, not owned aggregation).
- **What the run hit:** the data-modeling sub-flow for `Review` reaches **T13** ("Who writes this
  data?"). The co-spec authorizes `appview` ("open membership, so an **appview** merges the repos
  and answers 'give me the reviews for place X'"). T13's closed set *includes* `appview`, so
  re-supplying the value is mechanically available — but two things are unresolved the moment it is
  set:
  - **(a) Where does the aggregation marker live?** DQ-8/DQ-12 put topology *per data type*, with
    the canonical motivation being **mixed** apps (shared lists + private settings). An appview is
    not obviously a property of one data type: it is a *server-side merge endpoint* that spans many
    users' `Review` repos and is queried *by place*. The marker could sit (i) on the `Review` data
    type (`topology: "appview"`, consistent with DQ-8/DQ-12), (ii) **app-level** (the app declares
    "this is an appview-backed app"), or (iii) **per-query** — on the aggregation method
    (`getReviewsForPlace`) rather than the data type, since the query is what the appview actually
    serves. The example's own *Where a run will block* names exactly this fork ("app-level vs.
    per-query markers").
  - **(b) What does `appview` *commit the document to*** beyond a label? The schema explicitly
    **defers** appview identity/aggregation modeling ("appview/read-appview identity deferred until
    exercised"). Setting the value without resolving (a) writes a label whose downstream contract
    (how merge identity works across repos — see DQ-22; how a query reaches it — see DQ-23) is
    undefined. Unlike `single-writer` (no merge) the appview value is a load-bearing structural
    claim.
- **Options:** (laid out; no recommendation.)
  - **Per-data-type `topology: "appview"` (extend DQ-8/DQ-12 as-is).** `Review` carries
    `topology: "appview"`; the aggregation is understood as a property of how that type is
    distributed. Pro: zero schema-shape change — reuses the ratified per-type slot; uniform with
    `single-writer`/`multi-writer-merge`/`read-appview`; mixed-topology apps (a per-user `Place`
    + an aggregated `Review`) compose. Con: an appview is a *cross-user endpoint*, not really an
    attribute of one repo's records — the per-type slot may under-describe "there is a server-side
    aggregator"; says nothing about *which* query the appview answers; the identity question
    (DQ-22) still has no home.
  - **App-level appview marker.** A top-level flag/section declaring the app is appview-backed
    (and naming the aggregated types/queries). Pro: matches the intuition that an appview is an
    app-wide piece of infrastructure; one place to find "is this aggregated server-side." Con:
    re-introduces an app-level topology field DQ-8/DQ-12 deliberately **dropped**; forks topology
    into "per-type for ownership, app-level for aggregation" — two mechanisms for one axis;
    cuts against the per-type uniformity just ratified.
  - **Per-query marker (topology on the method, not the type).** The aggregation lives on
    `methods[]` (the `getReviewsForPlace` query is marked as appview-served); the `Review` data
    type carries only its *ownership* topology (each review is `single-writer` in its author's
    repo — what's aggregated is the *read*, via the query). Pro: most faithful to ATProto's actual
    shape — reviews ARE single-writer records; the appview is a *read-side* merge expressed as a
    query; cleanly separates ownership (per-type) from aggregation (per-query); ties directly to
    the method-threading question (DQ-23). Con: needs the methods construct to carry a topology/
    appview marker (a new slot on `methods[]`); splits the A7 axis's "appview" value across the
    type and the query (coverage-tagging ambiguity); the wizard needs a template to set it.
  - **Defer the appview marker until the place-identity + method-threading questions are settled
    together.** Treat #6's appview layer as one entangled decision (DQ-21/22/23) and resolve the
    marker only once identity (DQ-22) and threading (DQ-23) pick a shape. Pro: avoids pinning the
    marker before its downstream contract exists. Con: blocks #6's entire data + aggregation layer;
    #6 is the isolating example chosen to *force* the appview decision.
- **At stake:** the **model for every owned-and-aggregated (appview) app** (#6 and the #6 half of
  #9's capstone). Sets whether aggregation is a per-type attribute, an app-level fact, or a
  per-query endpoint property — which in turn determines where merge identity (DQ-22) and method
  threading (DQ-23) attach. A wrong call either under-describes the aggregator (per-type label
  only), re-forks the topology axis (app-level), or grows the methods construct prematurely
  (per-query). Tightly coupled to DQ-22 (identity) and DQ-23 (threading) — likely decided together.
- **What would resolve it:** a ruling on (a) the marker's **placement** (per-type / app-level /
  per-query) and (b) what the `appview` value **commits the document to** (does it require a
  companion identity slot — DQ-22 — and a companion query — DQ-23?). A `schema/v0.md` shape
  decision (the subagent does not edit the shape; surfaced for the user).
- **Blocks:** `Review`'s topology (T13) and therefore the whole `Review` data type completion;
  #6's aggregation layer; #6 reaching a self-contained `.appspec.json`. Generalizes to #9
  (read-appview + appview compose). Does **not** block #6's Green answer/requirement nodes or
  `Review`'s co-spec-named scalar fields (`score`, `comment`).

### DQ-22 — Place identity across repos: own `Place` records, or a canonical/external place ID, so two users review the same place?

- **Raised by:** example #6 (`examples/apps/06-reviews-board.md`) — 2026-06-07. The appview's
  core modeling problem.
- **Status:** promoted → `decisions.md` 2026-06-08. **Owned `Place`** (single-writer), `Review.place`
  = cross-repo `reference → Place`, **no system-id**; duplicates via search-before-create.
- **Maps to:** a new modeling-fork question for `topology:appview` identity — the appview cousin of
  the multi-writer-merge identity decision (**DQ-9** / subtractive-identity ratification,
  `decisions.md` 2026-05-28 / 2026-05-30), which the schema **explicitly scopes to merge topology
  only** ("appview/read-appview identity deferred until exercised"). Touches `dataTypes[]` shape
  (a possible `Place` type and/or a new identity field kind) in `schema/v0.md`. Grounded against
  `wizard.ts`, which has **no** cross-repo / canonical-entity identity primitive (verified —
  `RecordType` has only `source: new|adopted`, no shared/canonical id concept). Matches the
  example's pre-identified **place identity** wall. A smaller cousin of #9's media-identity question.
- **What the run hit:** classifying a1 (`do-data`, "write a review") and attaching its data type
  (`Review`) reaches the `Review.place` reference in T9. The co-spec requires that **two users
  reviewing the same café produce reviews the appview can group under one place** ("aggregated
  across everyone … reviews for place X"). For that, "place X" needs a **shared identity** every
  reviewer's `Review` agrees on — but the co-spec does not say what a place *is* in the data model.
  `Review.place` cannot be authored (and the appview cannot group by place) without picking the
  identity model. This is structurally the DQ-9 question (how do independent repos denote "the same
  thing?") but in the *appview* setting, which DQ-9's resolution explicitly did not cover.
- **Options:** (laid out; no recommendation.)
  - **Own `Place` records with a framework system-id (the appview analogue of `system-id`).** A
    `Place` data type is owned data; a `Place`'s cross-repo identity is a framework-supplied opaque
    id (the subtractive-identity `system-id` mechanism, `decisions.md` 2026-05-30), so a `Place`
    first created by user A and referenced by user B's review groups under one id. `Review.place` is
    a `reference → Place`. Pro: reuses the ratified system-id primitive; uniform with the
    multi-writer-merge identity model; `Place` stays first-class owned data. Con: system-id was
    designed for *merge* topology, not appview — extending it needs a ruling (does an appview
    `Place` carry `mergeIdentity`? the slot is currently "required iff multi-writer-merge");
    the "two users independently create the same place" duplicate problem is exactly the
    app-level-duplicate-detection case system-id pushes to app UX (acceptable, but it means the
    appview may see two `Place` records for one real café until reconciled).
  - **Canonical / external place ID (no owned `Place` type).** A place is identified by an
    *external canonical id* (e.g. a maps/POI id, a geo-hash, a URL) carried directly on the
    `Review` (`Review.placeId: text` or a new `external-id` field kind). Two reviews group iff their
    `placeId` matches. Pro: no owned `Place` type to reconcile; the canonical id is globally agreed
    by construction (every reviewer of the same café uses the same maps id), so the appview groups
    cleanly with no duplicate-place problem; lightest data model. Con: introduces dependence on an
    external identity authority the framework does not model (which registry? what format?) — an
    invention risk unless the co-spec names one; loses `Place` as queryable owned data (no place
    metadata — name, address — unless separately modeled); a plain `text` placeId carries no
    structural "this is a canonical external id" mark (the DQ-16 text-URL tradeoff, one level up).
  - **Own `Place` records keyed by content (a re-opened composite/content-key identity).** A
    `Place` type whose identity is a content key (e.g. name + address); reviews reference a place by
    that key. Pro: no external authority; places are owned, queryable data. Con: this is exactly
    the **content-keyed sharedKey** shape the subtractive-identity ratification (`decisions.md`
    2026-05-30) **removed** in favor of system-id — re-opening it re-introduces the
    same-name-collision foot-gun that ratification rejected; inconsistent with the ratified
    identity direction.
  - **Defer place identity to app-level / out of declarative scope (meta-pattern).** The spec
    declares `Review` references "a place"; *how* place identity is established is implementation
    behind the appview (the meta-pattern, `decisions.md` 2026-05-24). Pro: keeps the schema
    declarative; matches "declare presence + shape, logic is implementation." Con: place identity
    is **user-visible data shape** (it determines what `Review.place` *is*), not behavior — pushing
    it out leaves the data model under-described and the appview's grouping key invisible to a
    validator (the same objection that defeated the out-of-scope option for DQ-10 tombstones).
- **At stake:** the **cross-repo entity-identity primitive for the appview topology** — whether the
  framework reuses system-id, adds an external/canonical-id field kind, re-opens content-keying, or
  defers. Sets the model for every appview app that aggregates reviews/ratings/annotations *about a
  shared external or owned entity* (#6 places, #9 media — the capstone's media-identity question is
  the same family one size up). A wrong call either stretches a merge-only primitive into appview,
  invents an external authority, re-introduces a rejected foot-gun, or hides the grouping key.
- **What would resolve it:** a ruling on (a) whether a place is **owned data** (a `Place` type) or
  an **external canonical id**, (b) which identity mechanism groups reviews across repos (system-id
  / external-id field kind / content key / deferred), and (c) whether the `mergeIdentity` slot (or a
  new appview-identity slot) extends to `topology:appview`. A `schema/v0.md` shape decision (the
  subagent does not edit the shape). Coupled with DQ-21 (the appview marker) and DQ-23 (threading).
- **Blocks:** the `Place` data type (its very existence depends on owned-vs-external), `Review.place`
  (the reference cannot be authored), the appview's grouping key, and #6's data layer; #6 reaching
  `complete`. Generalizes to #9. Does **not** block a1/a2/r1/r2 (Green) or `Review`'s scalar fields.

### DQ-23 — Method threading (P7): how does `getReviewsForPlace`'s output feed the place-detail component, and how is the query's input (the place) declared?

- **Raised by:** example #6 (`examples/apps/06-reviews-board.md`) — 2026-06-07. First example to
  exercise a query method whose output drives a component.
- **Status:** promoted → `decisions.md` 2026-06-08. **(a)** component **binds the method** (`methodIds`);
  **(b)** broaden `input` to queries **and** `parameterizes` for the runtime value. **P7 resolved.**
- **Maps to:** **P7** (`schema/v0.md` — "how computed/derived data threads the chain," parked) and
  **OQ5** (`open-questions.md` — computed/derived data). Touches the `methods[]` construct
  (restored in v0) and `components[].bindings`. Grounded against `wizard.ts` `QueryMethod`
  (`{ name, description, returnsRecordType, returnsList }`) — which **has no input/parameter field**
  (verified): the inherited shape cannot express `getReviewsForPlace(place)`'s *input*, only its
  output. Matches the example's pre-identified **method threading (P7)** wall. P7's own test case
  was named as media-ratings (#9); #6 hits it first, in a simpler form (aggregation query, no
  recommendation algorithm).
- **What the run hit:** r2 (`read`, "show all reviews of a given place") is realized by reading the
  appview's aggregation. The co-spec names the query: `getReviewsForPlace → list of Review`. Two
  threading questions block authoring the read component:
  - **(a) Output threading (P7 proper).** Does the place-detail/reviews component **bind the method**
    (`getReviewsForPlace`) directly, or bind the **output data type** (`Review`) with the method as
    an upstream source? v0 parks exactly this ("does a component bind a method, or just the method's
    output dataType?"). The component cannot be realized without choosing.
  - **(b) Input declaration (a gap surfaced beyond P7's framing).** `getReviewsForPlace` takes a
    **place** as input — but the inherited `QueryMethod` shape (and v0's `methods[]`, which mirrors
    it: `returns` only, `input` only on procedures) has **no query-input slot**. The query's
    parameter (the place identity from DQ-22) has nowhere to be declared. Expressing "this query is
    parameterized by a place" needs either a new `input` on query methods, or it rides the
    **`parameterizes` edge** (the component supplying the place parameterizes the read) — which ties
    this to DQ-24.
- **Options:** (laid out; no recommendation.)
  - **(a-i) Component binds the method.** The reviews component's bindings name `getReviewsForPlace`;
    the render derives from the method's declared `returns` shape (`list of Review`). Pro: explicit —
    the component's data source is the named endpoint; a validator sees "this view is served by that
    query"; matches "declare by reference" (meta-pattern). Con: adds a method-binding to
    `components[].bindings` (a new binding target beyond `dataTypeIds`/`viewIds`/`widgetId`); the
    component now depends on two constructs (the method and, transitively, its output type).
  - **(a-ii) Component binds the output data type; the method is an upstream source.** The component
    binds `Review` (as any `read` does); the fact that `Review` here arrives via `getReviewsForPlace`
    is recorded on the data type / method, not the component. Pro: components stay uniform (always
    bind data types); the appview-vs-direct-read distinction lives on the data layer (ties to DQ-21's
    per-type-vs-per-query fork). Con: the component no longer shows *which* query feeds it (the
    place-parameterized aggregation is invisible at the component); threading is implicit.
  - **(b-i) Add a query `input` slot to `methods[]`.** Extend the query shape with
    `input?: { dataTypeId }` (or a place-id parameter), so `getReviewsForPlace`'s place parameter is
    declared. Pro: makes the query self-describing (input + output); fixes the inherited
    `QueryMethod` input gap. Con: grows the methods construct; raises "what *kind* of input — a data
    type, a scalar place-id, an identity from DQ-22?"; the value's *runtime source* (the selected
    place) still needs wiring (the `parameterizes` edge, DQ-24).
  - **(b-ii) The place parameter rides the `parameterizes` edge, not a method input.** The component
    that supplies the place (a place selector / detail) `parameterizes` the reviews read; no method
    input slot is added. Pro: reuses the generalized `parameterizes` edge (`decisions.md`
    2026-06-07); no methods-construct growth. Con: the method's I/O shape is then incomplete on its
    own (input only visible via the edge); blurs whether the parameter is the *method's* input or the
    *component's* read parameter (which is precisely DQ-24's question).
  - **Defer (resolve with DQ-21/DQ-22).** Method threading depends on whether aggregation is even
    per-query (DQ-21) and what a place *is* (DQ-22). Pro: avoids threading a query whose placement
    and parameter type are unsettled. Con: blocks the reviews read component and #6's read side.
- **At stake:** the **P7 resolution** — how a declared method's output reaches the UI, plus the
  surfaced **query-input gap** in the methods construct. Sets the model for every computed/aggregated
  read (#6 aggregation, #9 recommendations). It is P7's first concrete exercise; a wrong call either
  grows `components[].bindings` and `methods[]` prematurely, or leaves the query-to-UI thread
  implicit and the query's input undeclarable. Tightly coupled to DQ-21 (is aggregation per-query?)
  and DQ-24 (does the place parameter ride the `parameterizes` edge?).
- **What would resolve it:** a ruling on (a) method-output threading (component-binds-method vs.
  component-binds-output-type), (b) how a **query's input** is declared (a new `methods[]` input slot
  vs. the `parameterizes` edge vs. both), and the P7 / OQ5 alignment (is the aggregation engine
  out-of-scope implementation, a first-party computed component, or community?). A `schema/v0.md` +
  `wizard-flow.md` decision (the subagent does not edit the shape).
- **Blocks:** the reviews-read / place-detail component realization; the `getReviewsForPlace` method
  authoring (its input is undeclarable); #6's read side; #6 reaching `complete`. Generalizes to #9
  (P7's named capstone test). Does **not** block a2/r2 as Green nodes, only their component leaf.

### DQ-24 — The first genuine `parameterizes` exercise: how is "a given place" selected and threaded to the reviews read — drill-down (view target) or do-ui input → read (component target)?

- **Raised by:** example #6 (`examples/apps/06-reviews-board.md`) — 2026-06-07. The
  `parameterizes` edge's first genuine test — #5's documented-but-unexercised debt
  (`decisions.md` 2026-06-07).
- **Status:** promoted → `decisions.md` 2026-06-08. **Full co-spec extension** (place-list drill-down +
  search-before-create); #6 exercises **both** `parameterizes` species.
- **Maps to:** the **`parameterizes`** edge and **T15** (component grouping by the
  consumer-cardinality criterion) — both ratified `decisions.md` 2026-06-07; the edge shipped
  *documented-but-unexercised*, with #6 named as where it would first fire. Touches
  `components[].parameterizes` and `bindings.requirementIds` (`schema/v0.md`). Matches the
  brief's pre-identified **first genuine `parameterizes` exercise** wall. No prior DQ resolves it
  (DQ-20(b) was the *unexercised* precursor; #5 collapsed to one component and never drew the edge).
- **What the run hit:** r2 reads "all reviews of **a given place**" — so the app must let the user
  identify *which* place, and that selection must reach the reviews read (and, per DQ-23, the
  `getReviewsForPlace` query). This is exactly the `parameterizes` situation, and the **species is
  ambiguous from the Definition alone**:
  - **View-target (drill-down):** if places are an owned, listable `Place` collection (DQ-22
    option 1), the natural shape is a **place list → place-detail view**, where selecting a place
    *drill-down-parameterizes* the detail view (the original `opensView` semantics). The reviews
    read lives in the detail view, parameterized by the selected place.
    But the **Definition does not describe a place list** — it describes writing a review and showing
    a given place's reviews; a browsable list of places is in the *provisional sketch / target
    coverage*, **not** the agreed Definition. Asserting a place-list drill-down would **invent
    product intent** the co-spec does not authorize.
  - **Component-target (do-ui input → read):** if "a given place" is supplied by a **search/filter
    input** (type a place / paste a canonical id), that input `parameterizes` a sibling reviews-read
    component that stays on screen (the in-place species, #5's debt). This fits DQ-22 option 2
    (external canonical id) more naturally. But the **Definition does not describe a search input
    either** — it is, again, sketch/target-coverage material.
  In short: the Definition establishes that the reviews read **is parameterized by a place**, but
  does **not** specify the **selection affordance** (browse-a-list vs. search-an-input), so the
  `parameterizes` **species cannot be chosen without inventing intent** — and the species choice is
  also entangled with place identity (DQ-22: owned `Place` ⇒ drill-down is natural; external id ⇒
  input is natural) and method threading (DQ-23).
- **Options:** (laid out; no recommendation. The first two require a co-spec extension to choose
  honestly.)
  - **Drill-down (view-target species) over a `Place` collection — needs a co-spec extension.** A
    place list (read) whose item-selection `parameterizes` a place-detail view holding the reviews
    read. Pro: exercises the original drill-down species cleanly; gives `card:req-fanin` (the
    place-detail serves "see place" + "see its reviews") and a real `view:multi-nav` drill-down;
    natural if DQ-22 picks owned `Place` records. Con: the Definition names **no** place-browsing
    UI — adopting this **invents intent** unless the co-spec is extended to authorize a place list;
    presumes DQ-22's owned-`Place` answer.
  - **Do-ui input → read (component-target species) — needs a co-spec extension.** A place
    search/filter `do-ui` input that `parameterizes` an in-place reviews-read component (the #5-debt
    species). Pro: exercises the *new* (unexercised) species the brief targets; natural if DQ-22
    picks an external canonical id. Con: the Definition names **no** search input — also **invents
    intent** without a co-spec extension; presumes DQ-22's external-id answer.
  - **Record the parameterization abstractly; defer the species until DQ-22/DQ-23 and a co-spec
    selection-affordance extension.** Note that the reviews read is place-parameterized (Green at
    the *descriptive* level) but **do not draw the edge** until (i) place identity (DQ-22) fixes
    whether selection is over owned records or an external id, (ii) method threading (DQ-23) fixes
    where the parameter attaches, and (iii) the co-spec is extended to name the selection affordance.
    Pro: no invented intent; no premature species commitment. Con: the `parameterizes` edge stays
    **unexercised again** (the debt rolls forward); #6's read-side UI is unbuildable until resolved.
- **At stake:** whether #6 actually **exercises the `parameterizes` edge** (and which species), and
  whether doing so requires a **co-spec extension** for the place-selection affordance (the
  Definition under-specifies it). Sets the precedent for every "select/identify an entity, then read
  data about it" UI in the appview/social half of the slate (#9). The species choice is **not
  free** — it is determined by DQ-22 (identity) and DQ-23 (threading), so this is best decided
  *after* (or with) them, plus a co-spec extension naming the selection UI.
- **What would resolve it:** (a) a ruling on DQ-22 (owned `Place` ⇒ drill-down; external id ⇒
  input) and DQ-23 (where the parameter attaches), and (b) a **co-spec extension** stating the
  place-selection affordance (a browsable place list, or a search/filter input) — product intent
  the agent may not invent. With both, the species follows and the edge is drawn (Green).
- **Blocks:** the reviews-read component's view placement and the v1↔(place-detail) transition (or
  the in-place input→read wiring); #6's read-side UI; #6 reaching `complete`. Does **not** block
  a1/a2/r1/r2 as Green nodes. The `parameterizes` edge remains coverage debt until this resolves.

### DQ-25 — Media identity across repos: owned `Media` records (cross-repo ref, the #6 `Place` cousin), an external-catalog id, or system-id — so two users rate "the same movie"?

- **Raised by:** example #9 (`examples/apps/09-media-ratings.md`) — 2026-06-13. The capstone's
  core modeling problem; pre-identified in the brief ("Media identity — canonical/external
  reference. BLOCK").
- **Status:** **`promoted → 2026-06-13`** (decisions.md 2026-06-13). RESOLVED in full: the **hybrid,
  kind-discriminated** option below, grounded by a co-spec extension (the DQ-24 precedent) — owned
  `Media {kind, title, externalId}` + `externalId` convergence key, catalog per kind (movie → TMDB,
  book → ISBN, music → MusicBrainz). Both residual sub-questions ratified: **(a)** `externalId` is a
  **new `external-id` closed-set field kind** (`{authority, value}`, structural mark — not plain
  `text`); **(b)** the framework stays **authority-agnostic** (open-bottom `authorities?: [string]`;
  the app supplies `["tmdb","isbn","musicbrainz"]`). Schema updated; `external-id` added to
  `fields[].type`. **system-id** and **pure-defer** closed out. Knock-on: **DQ-29 resolved**, **DQ-28**
  output type fixed. See the *Update (2026-06-13)* note at the end of this entry.
- **Maps to:** a new modeling-fork question for cross-repo **entity identity in an aggregated
  (appview) setting** — the **direct cousin of DQ-22** (#6's place identity), which itself noted
  "the capstone's media-identity question is the same family one size up." Touches `dataTypes[]`
  shape (whether a `Media` type exists; whether a new external-/canonical-id field kind is needed)
  in `schema/v0.md`. The schema's `mergeIdentity` is **scoped to multi-writer-merge only**;
  `reference.refTarget` (DQ-22) now admits cross-repo AT-URIs. Grounded against `wizard.ts`: still
  **no** canonical-entity / external-catalog identity primitive (`RecordType.source` is only
  `new|adopted`). Matches the example's pre-identified **Media identity** wall.
- **What the run hit:** classifying r1 (`do-data`, "record a rating of media") and attaching its
  data type (`Rating`) reaches the **`Rating.media` reference** in T9. The co-spec requires that two
  users rating the same movie produce ratings the appview can **group under one media identity**
  ("check if they have ratings of media … compile those records"). For that, "this movie" needs a
  shared identity every rater agrees on — but the co-spec does not say what a piece of media *is* in
  the data model (the sketch parks it: "a community lexicon for 'a movie' or an external-catalog
  reference (IMDb/ISBN/MusicBrainz)"). `Rating.media` and the `getRatingsForMedia` input cannot be
  authored without the identity model. **This differs from DQ-22** in two ways the brief flags: (i)
  media has a *natural external canonical authority* (IMDb / ISBN / MusicBrainz) that places largely
  lacked, and (ii) it spans **three kinds** (movie / music / book), each with a different catalog —
  so a single owned `Media` type and a single external authority are both strained.
- **Options:** (laid out; no recommendation.)
  - **Owned `Media` records, cross-repo reference (the ratified DQ-22 `Place` shape).** A `Media`
    data type (`single-writer`, `source: new`), `Media.kind: enum["movie","music","book"]`,
    `Media.title: text` (+ identity fields); `Rating.media` is a cross-repo `reference → Media`
    (an AT-URI strong ref, possibly into another user's repo — the DQ-22 mechanism). Duplicates
    (two users add "Inception" → two `Media` records) handled by **search-before-create** app-UX
    (the DQ-24 / DQ-29 component-target `parameterizes`). Pro: directly reuses the ratified #6
    machinery (no new primitive); hits `card:multi-datatype`; `Media` is queryable owned data;
    consistent identity direction. Con: the duplicate-media problem is *worse* than duplicate-place
    (a hugely popular title gets many owned-`Media` records before reconciliation; recommendations
    over fragmented media ids are degraded — and recommendations are #9's whole point); ignores the
    real external canonical authorities that exist for media.
  - **External-catalog canonical id (no owned `Media` type, or `Media` keyed by it).** Media is
    identified by an external id (IMDb tt-id / ISBN / MusicBrainz MBID), carried on `Rating`
    (`Rating.mediaId: text` or a new `external-id` field kind, perhaps `+ mediaKind: enum`). Two
    ratings group iff `mediaId` matches. Pro: globally agreed *by construction* — every rater of the
    same movie uses the same IMDb id, so the appview groups cleanly with **no duplicate problem**
    (exactly what recommendations need); lightest model. Con: introduces dependence on an external
    identity authority the framework does not model (which catalog per kind? what id format? this is
    a real **canonical-aggregator-moat** question — see *At stake*); a plain `text` id carries no
    structural "this is a canonical external id" mark (the DQ-16 text-URL tradeoff, one level up); a
    new `external-id` field kind would be a closed-top field-set extension; loses owned media
    metadata unless separately modeled; needs **three** catalogs (movies/music/books) — does one
    `external-id` field span them, or one per kind?
  - **Hybrid: owned `Media` *with* an optional external-catalog id field.** `Media` is owned
    (queryable, has a title/kind), AND carries an optional `externalId` so records that cite the same
    catalog id reconcile. Pro: queryable owned data + a convergence key; degrades gracefully (media
    with no external id falls back to owned-record identity). Con: most schema surface; the
    convergence rule (group by externalId when present, else by owned id) is a new merge-ish
    semantic; "which catalog" question persists; partial adoption fragments anyway.
  - **system-id (the subtractive-identity merge primitive).** Reuse `mergeIdentity:"system-id"` so a
    `Media` first created by A and referenced by B groups under one framework id. Pro: reuses a
    ratified primitive. Con: **DQ-22 explicitly rejected system-id for the reference case** — system-id
    is for *co-edited merge* records, and media (like a place) is *referenced, never co-edited*; this
    option is recorded for completeness but cuts against the just-ratified #6 reasoning.
  - **Defer (out-of-scope, meta-pattern).** Declare `Rating` references "a media"; the identity
    scheme is implementation. Con: media identity is **user-visible data shape** that determines what
    `Rating.media` *is* and what the appview groups by — the same objection that defeated out-of-scope
    for DQ-10 / DQ-22.
- **At stake:** the **cross-repo entity-identity primitive for media in the aggregated/computed
  setting**, and with it whether the framework takes a position on **external canonical catalogs** —
  which is the **canonical-aggregator moat** (moat #4) surfacing in the data model: recommendations
  are only as good as media identity converges, so a wrong call here degrades the capstone's headline
  feature. Sets the model for every "rate/annotate a shared external cultural entity" app. Coupled to
  DQ-26 (recommendations consume media identity), DQ-28 (the method's output is `list of Media`), and
  DQ-29 (selecting which media to view).
- **What would resolve it:** a ruling on (a) owned `Media` vs. external-catalog id vs. hybrid vs.
  system-id vs. defer; (b) if external, **which authority per kind** and whether a new `external-id`
  field kind enters the closed field-type set; (c) whether/how this extends the identity slot to the
  appview/computed setting. A `schema/v0.md` shape decision (the subagent does not edit the shape).
- **Blocks:** `Rating.media` (the reference can't be authored); the `dt-media` type's very existence;
  `getRatingsForMedia`'s input; `getRecommendations`'s output (`list of Media`); the rate-media form,
  the ratings-read component, the recommendations component; #9's entire data + aggregation +
  computation layer. Does **not** block a1/a2/a3, r1..r4 as Green nodes, or `Rating`'s scalar fields
  (`score`, `note`) and `single-writer` topology.
- **Update (2026-06-13) — co-spec extension narrows this to its residual.** The user + session agreed
  the **hybrid, kind-discriminated** option (owned `Media {kind, title, externalId}` + `externalId`
  convergence key; movie → TMDB / book → ISBN / music → MusicBrainz) as the DQ-25 *direction*, recorded
  as an *Agreed co-spec extension* in `examples/apps/09-media-ratings.md`. Rationale: recommendations
  (the capstone's headline feature) are only as good as media identity *converges*, which kills
  owned-only (fragments on popular titles); pure-external loses queryable display metadata and forces a
  single strained authority across three kinds; the hybrid keeps owned title/kind for display while the
  external id converges, and **making `kind` explicit up front dissolves the "one authority across three
  kinds" objection**. The catalog **lookup is implementation** (meta-pattern); only the id shape is data.
  This consciously crosses the **canonical-aggregator moat** (federate to existing authorities, not a
  first-party registry). **Still to ratify (the residual):** (a) `text` vs. a new `external-id` field
  kind for `externalId`; (b) whether `schema/v0.md` names the three authorities or stays
  authority-agnostic. Once (a)/(b) land, `dt-media`'s field shape and `Rating.media` go Green. The
  system-id and pure-defer options are **closed out** (rejected, as DQ-22 reasoning predicted). Knock-on:
  **DQ-29 resolved**, **DQ-28** output type fixed (see those entries).

### DQ-26 — Computed-recommendation method: engine location (first-party vs. community computed component) and the `served` marker for a *computed* (vs. aggregation) query

- **Raised by:** example #9 (`examples/apps/09-media-ratings.md`) — 2026-06-13. **OQ5's named test
  case** — the remaining open sliver after #6/DQ-23 resolved P7 threading. Pre-identified in the
  brief ("OQ5 — computed-data threading (P7) and engine location. BLOCK") and in the schema's P7
  note ("whether a *recommendation* engine is first-party or community is still open — test case #9").
- **Status:** **`promoted → 2026-06-13`** (decisions.md 2026-06-13; **OQ5 CLOSED**) — but **part (b)
  REOPENED / DEFERRED FOR SEPARATE REVIEW → 2026-06-21** (DQ-35 collapse). RESOLVED both parts:
  **(a)** new **`served:"computed"`** derivation marker (distinct from `appview` aggregation; does NOT
  tick `topology:appview`) — **stands**; **(b)** engine location modeled on the **method** via
  `origin?:"first-party"|"community-template"` + `provenance` (lifted from components-only — the engine
  is the method's logic). #9 authored with the **community computed component** path (moat-#4). **⚠ The
  2026-06-21 DQ-35 collapse retracted `community-template` + `provenance` on the *component* axis** (a
  phantom — a community template is an Inlay component). That orphans part (b)'s method vocabulary: the
  method now names a `community-template` origin the component axis no longer has. Methods are a different
  resolution problem (no Inlay open-register for server-side logic), so the collapse **left the method
  slots untouched but flagged DEFERRED** — part (b) is the open item for a dedicated DQ-26 review (keep,
  rename, or remodel the method engine-location). Schema `methods[].origin`/`provenance` carry a DEFERRED
  note; `served:"computed"` is unaffected. **➤ RE-RESOLVED → 2026-06-22** (decisions.md 2026-06-22): part
  (b) remodeled — a computed engine is a **callable service**, not a fetched template (the old model used
  the wrong Inlay analogy). **Dropped `methods[].origin` + `provenance`; added `methods[].servedBy?:<DID>`**
  (absent ⇒ own appview/engine = first-party; present ⇒ referenced external ATProto service, resolve DID →
  endpoint → call `xrpc/{nsid}` — the appview/feed-generator pattern). DID-only (a URL is deploy config
  behind a first-party engine). Plus generator stances: runnable default always; foregrounded engine-pick;
  custom = scaffolded stub + one config value. OQ5 engine-location half re-closed. Part (a) unchanged.
- **Maps to:** **OQ5** (`open-questions.md` — "where does the computed engine live: first-party vs.
  community component," explicitly left open after the 2026-06-08 threading resolution) and the
  **P7 remainder** (`schema/v0.md` — "the engine's home … stays open for #9"). Touches `methods[]`
  (`served`) and `components[].origin`/`provenance` (`origin:community-template`) in `schema/v0.md`.
  Distinct from DQ-23, which resolved *threading* (component-binds-method) and the *appview
  aggregation* marker — DQ-26 is the **computed** case, which DQ-23 did not exercise (#6 had no
  algorithm; it explicitly noted "the engine-location sub-question … stays open for #9").
- **What the run hit:** r4 (`read`, "see recommendations") is realized by a computed method
  `getRecommendations`. Threading is settled (the component binds the method, render derives from
  `returns` — DQ-23). But two computed-specific questions block authoring the method:
  - **(a) `served` marker.** #6 ratified `served: "appview"` = *server-side cross-repo aggregation*.
    A recommendation is **not** an aggregation — it is a *computed derivation* (collaborative
    filtering over the aggregated ratings + the follow graph). Does `getRecommendations` carry
    `served:"appview"` anyway (it does run server-side, over many repos)? a **new** marker value
    (e.g. `served:"computed"`)? or **no** marker (a plain computed query)? The A7 `topology:appview`
    axis ticks on an appview-served method (DQ-21) — mis-marking a computed method as `appview` would
    falsely tick that axis or conflate two different server-side things.
  - **(b) Engine location (OQ5's open sliver).** Is the recommendation engine **first-party**
    (framework/app-supplied) or a **community computed component** (`origin:community-template` with
    `provenance`, the moat-#4 extensibility path the OQ5 lean floated)? The method declares I/O shape
    (meta-pattern — the *algorithm* is implementation either way), but **where the implementation is
    sourced** changes whether `provenance` is recorded and whether the read component's `origin` is
    `community-template`.
- **Options:** (laid out; no recommendation. Cite the OQ5 lean as *lean, not decided*.)
  - **(a) `served` marker — three sub-options:**
    - **Reuse `served:"appview"`.** Pro: it *is* server-side over many repos; no new value. Con:
      conflates aggregation with computation; falsely ticks `topology:appview`; loses the
      aggregation-vs-derivation distinction the methods construct otherwise makes visible.
    - **New `served:"computed"` (or similar) value.** Pro: names the derivation honestly; keeps the
      appview axis clean; gives the engine-location question (b) a home. Con: grows the closed-top
      `served` set on first sighting; needs a clear line between "aggregation" and "computation"
      (collaborative filtering aggregates *and* computes).
    - **No `served` marker (plain computed query).** Pro: minimal; the method is just a declared
      computed endpoint, logic out of scope (meta-pattern). Con: a validator can't tell a
      heavy server-side recommendation engine from a trivial local computed field; loses the
      where-does-this-run signal.
  - **(b) Engine location — two sub-options:**
    - **First-party / framework-supplied engine.** Pro: simplest; the method names the shape, the
      app/framework supplies the algorithm; no provenance machinery. Con: forfeits the moat-#4
      community-extensibility story for the canonical computed-app case; every app re-implements.
    - **Community computed component (`origin:community-template` + `provenance`).** *Lean, not
      decided* (OQ5, 2026-05-24: "engine likely an open-bottom component"). Pro: the recommendation
      engine becomes a shareable, canonical, parameterized community artifact — extensibility at the
      bottom layer where the moats live; reuses the ratified `origin:community-template` +
      `provenance` slots (#7's committed-combo territory). Con: ties #9 to the community-template
      machinery #7 isolates (which is itself gated on DQ-1, partly on #9's coverage); raises how a
      *computed-method* engine (not a render component) carries provenance — the `origin`/`provenance`
      slots live on **components**, but the engine is a **method**'s logic, so the home is ambiguous.
- **At stake:** **OQ5's final resolution** — where computed logic lives and how the spec marks it.
  Sets the model for every computed-derivation app (recommendations, rankings, digests). It is the
  computed parallel to DQ-21's aggregation marker. A wrong call either conflates computation with
  aggregation (mis-ticks the appview axis), forfeits the community-extensibility moat, or grows the
  `served` set / provenance machinery prematurely. Coupled to DQ-28 (the same method's input shape)
  and DQ-25 (its output type).
- **What would resolve it:** a ruling on (a) the `served` marker for a computed (vs. aggregation)
  query and (b) the engine's home (first-party vs. community computed component), with how
  `origin`/`provenance` attach when the engine is a *method*'s logic rather than a component's render.
  A `schema/v0.md` + `wizard-flow.md` decision (the subagent does not edit the shape).
- **Blocks:** `m-get-recommendations` authoring and the `c-recommendations` component's realization;
  #9's computation layer; OQ5's closure. Does **not** block r4 as a Green node. Note: this is the
  decision #7's overload-split (DQ-1) was waiting on ("confirm #9's actual cardinality coverage
  first") for the community-template question — its engine-location resolution feeds DQ-1.

### DQ-27 — Follow list: seed-from-external into an editable owned list, or live read of the Bluesky appview?

- **Raised by:** example #9 (`examples/apps/09-media-ratings.md`) — 2026-06-13. Pre-identified in
  the brief ("Seed-from-external vs. live-read (the follow list) — OQ6. BLOCK") and the sketch
  ("read from the appview, then seeded into an editable own list vs. read live — PARKED (OQ6)").
- **Status:** **`promoted → 2026-06-13`** (decisions.md 2026-06-13). RESOLVED **LIVE read** — the user
  re-specified intent as live use of current follows; `dt-follow` = `existing-lexicon` /
  `read-appview` / projection `subject` (the exact #5 model, now Green, no new machinery). **OQ6
  (seed-into-owned / A8 data-origin facet) stays OPEN, deferred to #8** (its isolated test case); #9
  did not exercise seeding. No schema change.
- **Maps to:** **OQ6** (`open-questions.md` — data origin: "external seeding is the same family";
  the media-ratings "seed from Bluesky follows" thread is named there). Touches `dataTypes[]`
  topology/source and the standing question of whether `read-appview` is a topology value or an
  **A8 data-origin facet** (OQ6, still standing after #5). #5 set `read-appview` for a **pure live
  read** (owns nothing); #9's a2 says the follow list is **"pre-seeded from my Bluesky follows"** —
  *seeding* implies a one-time copy into owned, editable data, which is a **different** disposition
  than #5's live read.
- **What the run hit:** classifying r3 (`read`, "read the list of people I follow") and attaching its
  data type at T6/T13. Two readings of "pre-seeded from my Bluesky follows" give two different graphs:
  - **Live read (#5's model).** `dt-follow` is `source: existing-lexicon`
    (`app.bsky.graph.follow`), `topology: read-appview`; the app reads the current follows live, owns
    nothing. "Pre-seeded" is then just a UX phrasing for "defaults to your follows."
  - **Seed-into-owned (a new disposition #5 did not cover).** The Bluesky follows are read **once**
    and **copied** into an **owned, editable** data type (`source: new`, `topology: single-writer`)
    the user then curates (add/remove people independent of their live Bluesky follows). This is an
    **ingestion / data-origin** act (OQ6's `external-sync`/seeding family) that the framework does
    **not** currently model — #5 only did pure live read.
  The co-spec word "**pre-seeded**" leans toward seed-into-owned, but a2 also says "**use a list of
  people I follow**" which reads as live use. The disposition is genuinely ambiguous and **changes
  the data type's source + topology + whether a second owned type exists** — not a Green pick.
- **Options:** (laid out; no recommendation.)
  - **Live read (reuse #5 read-appview).** Pro: zero new machinery — exactly #5's ratified model;
    follows stay current automatically. Con: the user can't curate the recommendation cohort
    (remove a followed account from *just this app* without unfollowing on Bluesky); doesn't honor
    "pre-seeded … editable" if that is the intent; recommendations are hostage to the live graph.
  - **Seed-into-owned editable list (a new data-origin disposition).** A one-time ingestion copies
    follows into an owned `single-writer` `Person`/`follow` collection the user curates. Pro: honors
    "pre-seeded" + editability; the recommendation cohort is user-controlled and stable. Con:
    introduces an **ingestion/seeding mechanism the framework does not model** (the OQ6 `external-sync`
    family — *when* does the seed run? once? re-syncable? this is exactly OQ6/OQ7 territory); a new
    data-origin facet or construct; more schema surface; the seed *logic* is implementation
    (meta-pattern) but its *declared shape* (source = "seeded from app.bsky.graph.follow") has no slot.
  - **Both, user-chosen (a `read-appview` source with an optional owned overlay).** Pro: maximal
    flexibility. Con: most surface; defers the model; needs both mechanisms.
  - **Defer the origin facet; record r3 as a read-appview read for now (the #5 default).** Pro:
    unblocks the *read* descriptively. Con: if the intent is seed-into-owned, this mis-models it and
    the OQ6 question (raised by this very thread) goes unanswered — the capstone was meant to force it.
- **At stake:** whether the framework gains a **data-origin / ingestion (seeding) disposition** beyond
  #5's pure live read — i.e. whether **OQ6 (data origin / A8 axis) resolves here or stays deferred to
  #8**. Sets the model for every "seed an owned, editable working set from an external source" app
  (a recurring social pattern). A wrong call either denies the user a curatable cohort (live-only) or
  invents an ingestion construct the co-spec doesn't fully specify. Coupled to OQ7 (subscription/sync
  over time) if the seed is re-syncable, and to #8 (the named OQ6 test case).
- **What would resolve it:** a ruling on whether the follow list is a **live read-appview read** or a
  **seeded owned collection** (and if seeded, whether the framework models the ingestion as an
  A8 data-origin facet / a new construct, or treats only the declared origin while the sync logic is
  meta-pattern implementation). Likely best decided **with #8** (the OQ6/A8 test case) since they are
  the same family. A `schema/v0.md` + possibly `coverage-matrix.md` (A8) decision.
- **Blocks:** `dt-follow`'s final `source`/`topology` and whether a second owned `Person` type
  exists; the `c-follows` component; the recommendation method's follow-list input (DQ-28). Does
  **not** block r3 as a Green node. Note: the existing-lexicon **projection** (`subject` field) is
  authorable as Green *only* under the live-read reading; under seed-into-owned the owned type's
  fields would be authored fresh (T9), so the projection is provisional on this.

### DQ-28 — Multi-input computed method: `getRecommendations` consumes the follow list AND aggregated ratings, but `methods[].input?` is single-valued

- **Raised by:** example #9 (`examples/apps/09-media-ratings.md`) — 2026-06-13. Surfaced beyond the
  brief's four pre-identified walls (a genuinely new gap the capstone's *combination* forces).
- **Status:** **`promoted → 2026-06-13`** (decisions.md 2026-06-13). RESOLVED via a new
  **`derivesFrom?: [dataTypeId]`** corpus slot on computed methods — distinct from `input` (the
  per-call caller parameter, DQ-23). `getRecommendations.derivesFrom = ["dt-follow","dt-rating"]`, no
  `input` (subject = ambient current user). Visible dependency, pure static declaration (no
  `parameterizes` edge — corpus read server-side, meta-pattern). The output-type half was already fixed
  by the DQ-25 co-spec extension (`returns: {dataTypeId: dt-media, list: true}`). Schema updated.
  **DQ-25..29 now all resolved.**
- **Maps to:** the **`methods[]` construct** in `schema/v0.md` — specifically `input?: { dataTypeId }`
  (DQ-23, 2026-06-08, broadened the inherited output-only `QueryMethod` to carry a **single** input
  on queries). Grounded against `wizard.ts`: `QueryMethod` has **no input field at all** (verified),
  and the v0 broadening added exactly one. A recommendation's **two-input** signature has no shape.
  Adjacent to DQ-23 (which added the single input) and DQ-26 (the same method's engine/marker).
- **What the run hit:** authoring `m-get-recommendations` at T16. The recommendation is computed from
  **two** distinct data inputs: (i) **the follow list** (which people — `dt-follow`, DQ-27) and
  (ii) **the aggregated ratings of those followed users** (`dt-rating` via the appview, DQ-25's media
  grouping). v0's `input?: { dataTypeId }` expresses **one** input data type. The query's signature
  cannot be declared without either picking *one* input (lossy — the method then doesn't self-describe
  what it consumes) or extending the shape. #6's `getReviewsForPlace` had exactly one input
  (`dt-place`), so the single-input shape sufficed there and the gap never surfaced.
- **Options:** (laid out; no recommendation.)
  - **Broaden `input?` to a list — `inputs?: [{ dataTypeId }]`.** Pro: directly expresses the
    multi-input signature; small additive change; symmetric with how `returns` already exists; keeps
    the method self-describing. Con: a schema-shape change to the methods construct on first sighting;
    raises whether order/role of inputs matters (is one the "subject" and others "context"?); the
    runtime values still need wiring (the follow list and ratings are themselves reads — do they ride
    `parameterizes` edges, or are they implicit appview context?).
  - **Single `input` = the primary subject; other inputs are implicit appview/engine context.**
    Treat `getRecommendations`'s declared input as just the *user* (or nothing), and let the engine
    pull the follow list + ratings as ambient server-side context (not declared inputs). Pro: no
    schema change; matches the meta-pattern (the engine's data access is implementation). Con: the
    method no longer self-describes what it depends on — the follow-list and ratings dependencies are
    invisible to a validator/trace UI, exactly the visibility cost DQ-23(a) chose *against* when it
    made the component bind the method.
  - **Model each input as a `parameterizes` edge from its source read, no `input` list.** The
    follows-read and ratings-read components `parameterize` the recommendations read. Pro: reuses the
    generalized `parameterizes` edge; no methods-construct growth; the data flow is visible at the
    component layer. Con: `parameterizes` was generalized for *one* producer→one consumer
    (DQ-24/2026-06-07); multiple producers into one read is a new multiplicity; blurs the method's
    *static signature* (DQ-23 deliberately kept signature on the method, runtime value on the edge —
    this option pushes signature onto edges too).
  - **Defer (resolve with DQ-26).** The multi-input shape only matters once the recommendation method
    exists, which DQ-26 (engine/marker) and DQ-25 (output type) gate. Pro: avoids growing the
    construct before its siblings settle. Con: leaves the method un-authorable.
- **At stake:** whether the **methods construct expresses multi-input computed signatures** — the
  first computed method with more than one data dependency. Sets the model for every multi-input
  computed/derived endpoint (recommendations, joins, cross-references). A wrong call either grows the
  construct prematurely, hides the method's dependencies (invisibility cost), or overloads
  `parameterizes` with multiplicity it wasn't designed for. Coupled to DQ-26 (same method) and DQ-25
  (output type) — likely decided together.
- **What would resolve it:** a ruling on how a computed method declares **more than one input** —
  broaden `input` to a list, treat extra inputs as implicit engine context, model them as
  `parameterizes` edges, or defer. A `schema/v0.md` + `wizard-flow.md` (T16) decision.
- **Blocks:** `m-get-recommendations`'s signature; the `c-recommendations` component; #9's
  computation layer. Does **not** block r4 as a Green node.

### DQ-29 — Media-selection affordance for the ratings read: the co-spec under-specifies *how* a user picks the media to view ratings for (the #6 DQ-24 cousin)

- **Raised by:** example #9 (`examples/apps/09-media-ratings.md`) — 2026-06-13. Surfaced beyond the
  brief's four pre-identified walls; the **direct analogue of #6's DQ-24** (place-selection
  affordance), which needed a co-spec extension.
- **Status:** **RESOLVED (2026-06-13) by an agreed co-spec extension** — exactly the DQ-24 unblock
  shape (the Source intent under-specified the affordance; the user supplied it rather than the agent
  inventing it). The extension (in `examples/apps/09-media-ratings.md`) names **both** affordances:
  the **rate flow** opens with a **kind-picker → per-kind catalog search** (movie → TMDB / book → ISBN
  / music → MusicBrainz); the **read flow** selects which media to view via a **search over owned
  `Media` → media-detail drill-down**. With DQ-25's direction now **hybrid (owned `Media`)**, the
  species is fixed: **view-target (drill-down)** for the read — the first option below. Only the
  residual DQ-25 field-type call (`text` vs. `external-id`) gates Green authoring of the edge.
- **Maps to:** the **`parameterizes`** edge + **T15** (component grouping) — both ratified
  (`decisions.md` 2026-06-07) and exercised by #6 (DQ-24). Touches `components[].parameterizes` and
  `bindings.requirementIds` (`schema/v0.md`). The **same shape** as DQ-24: a "select/identify an
  entity, then read aggregated data about it" UI whose affordance the Definition does not name.
- **What the run hit:** r2 reads "ratings of media … aggregated across everyone" — so the app must
  let the user identify *which* media, and that selection must reach the ratings read (and the
  `getRatingsForMedia` query input, DQ-25). This is exactly the `parameterizes` situation, and the
  **species is ambiguous from the co-spec alone** (mirroring DQ-24):
  - **View-target (drill-down):** if media is owned/listable (DQ-25 option 1, owned `Media`), a media
    list → media-detail view where selecting a media drill-down-parameterizes the detail holding the
    ratings read. But the co-spec **describes no media-browsing list** (it is sketch/coverage
    material, not the agreed Source intent) — asserting one **invents intent**.
  - **Component-target (do-ui input → read):** if media is an external id (DQ-25 option 2), a
    media-search input that `parameterizes` an in-place ratings-read. The co-spec **describes no
    search input either**.
  In short: the Source intent establishes the ratings read **is parameterized by a media**, but does
  **not** specify the **selection affordance** — so the species can't be chosen without inventing
  intent, and (as in DQ-24) the choice is **entangled with DQ-25** (owned `Media` ⇒ drill-down
  natural; external id ⇒ input natural).
- **Options:** (laid out; no recommendation. The first two require a co-spec extension to choose
  honestly — exactly the DQ-24 resolution shape.)
  - **Drill-down (view-target) over an owned `Media` collection — needs a co-spec extension.** A
    media list whose item-selection `parameterizes` a media-detail view holding the ratings read.
    Pro: exercises the drill-down species; `card:req-fanin` (media-detail serves "see media" + "see
    its ratings"); natural if DQ-25 picks owned `Media`. Con: invents a media-browsing UI the
    co-spec doesn't name; presumes DQ-25's owned-`Media` answer.
  - **Do-ui input → read (component-target) — needs a co-spec extension.** A media search/filter
    input `parameterizing` an in-place ratings-read. Pro: re-exercises the component-target species;
    natural if DQ-25 picks external id; supports the search-before-create dedup an owned-`Media`
    model would also need. Con: invents a search input the co-spec doesn't name; presumes the
    external-id (or owned-with-search) answer.
  - **Defer; record the parameterization abstractly until DQ-25 and a co-spec selection-affordance
    extension.** Note the ratings read is media-parameterized (Green descriptively) but **do not draw
    the edge** until DQ-25 fixes identity and the co-spec is extended to name the affordance. Pro: no
    invented intent. Con: #9's read-side UI is unbuildable until resolved.
- **At stake:** whether #9 **exercises the media-selection `parameterizes` edge** (and which species),
  and whether doing so needs a **co-spec extension** (the Source intent under-specifies it — exactly
  the DQ-24 precedent, where the honest unblock was a user-authored extension, not invention). Sets
  how the social half of the slate handles "identify an entity, then read aggregated/computed data
  about it." The species is **not free** — DQ-25 determines it.
- **What would resolve it:** (a) DQ-25 (owned `Media` ⇒ drill-down; external id ⇒ input) and (b) a
  **co-spec extension** naming the media-selection affordance (a browsable media list, or a
  search/filter input) — product intent the agent may not invent (per the DQ-24 precedent). With
  both, the species follows and the edge is Green.
- **Blocks:** the ratings-read component (`c-ratings-for-media`) view placement and its
  `parameterizes` species; #9's read-side UI. Does **not** block a1/a2/r1/r2 as Green nodes.

### DQ-30 — Data origin / ingestion (OQ6 / A8): per-data-type `source` facet vs. per-ingestion mechanism, and how "manual" (and the external-sync/seed/community spectrum) is declared

- **Raised by:** example #8 (`examples/apps/08-interests-calendar.md`) — 2026-06-13. The named OQ6/A8
  test case (pre-identified: "**OQ6 / A8 — data-origin facet.** Per data type or per ingestion mechanism.
  BLOCK"). **Absorbs DQ-27's deferral** — #9's seed-into-owned follow-list facet was explicitly deferred
  to #8 (decisions.md / open-questions.md 2026-06-13).
- **Status:** **promoted → `decisions.md` 2026-06-14.** RESOLVED via an **agreed co-spec extension**
  (one external source seeds editable `Event`s alongside manual entry) + a per-type **`origin` sub-object**:
  `dataTypes[].origin?: { kind:"seeded", source:{ name, ref? } }`, **absent ⇒ manual** (the unmarked
  default). Placement = the per-type option upgraded to a structured sub-object (so it can name the
  source) and kept off the top level (DQ-31 discipline). Per-type bare enum rejected (breaks on mixed
  origin; can't name source); per-record field deferred (its need — re-sync dedup — is OQ7); top-level
  ingestion construct deferred until reuse. **A8 becomes a real axis** (`manual`/`seeded`); **OQ6
  advanced** (`generated`/`community` future; re-sync → OQ7); **DQ-27 discharged** (#9 stays complete on
  its live branch). #8 now gated **only on DQ-32**.
- **Maps to:** **OQ6** (`open-questions.md` — "Data origin: where do a data type's records come from?";
  candidate axis **A8**). Touches `dataTypes[]` in `schema/v0.md` — specifically whether a new
  **origin/source-of-records** facet is added. NB: v0's existing `dataTypes[].source` is *lexicon
  provenance* (`new` | `existing-lexicon`), a different thing — it says which lexicon shape the type uses,
  not where its *records* come from. Also touches **OQ7** (subscription/sync over time) if the external
  origin is re-syncable, and **`coverage-matrix.md`** (whether A8 becomes a real axis).
- **What the run hit:** classifying `r3` (`do-data`, "updates the upcoming events manually") at T6 and
  authoring the dated-item data type's facets at T13. The co-spec word "**manually**" is the headline
  data-origin facet: the source intent contrasts "updates… manually" against "or uses ai or subscribes
  to updates… or maybe community" — i.e. *manual* is one value of an origin spectrum
  (manual / external-sync / generated / community, per OQ6). v0 has **no slot** to record an item's
  origin: every dated item would be authored with no mark distinguishing "the user typed this" from "a
  feed populated this." The in-scope value here is purely **manual**, but recording even that requires
  deciding the facet exists and its shape. (The non-manual values are co-spec-parked as OQ6/OQ7, but the
  facet's *shape* must accommodate them, or a later seed/sync example re-opens it.)
- **Options:** (laid out; no recommendation. The 2026-05-24 lean is *declare the origin, logic is
  implementation* — **lean, not decided**.)
  - **Per-data-type `source`/`origin` facet** (a closed-set value on each `dataTypes[]` entry, e.g.
    `origin: "manual" | "external-sync" | "generated" | "community"`). Pro: A′-symmetric with how
    `topology` became a per-data-type closed structural attribute (DQ-8/DQ-12); one origin per type is the
    common case (a calendar's Events are all manual); small additive slot; the in-scope `manual` value is
    immediately authorable. Con: a type whose records come from *mixed* origins (some manual, some seeded)
    can't be expressed at the type level — pushes mixed-origin to a per-record field; collides with the
    existing `source` name (lexicon provenance) so needs a distinct key (`origin`).
  - **Per-record origin field** (a framework-supplied field on records, like the `id` system field).
    Pro: handles mixed-origin collections (manual + seeded records in one type); honest about
    record-level provenance. Con: more surface on every record; the wizard auto-adds yet another system
    field; over-modeled for the common single-origin case.
  - **Per-ingestion-mechanism construct** (origin is a property of an *ingestion* node — a declared
    sync/seed mechanism that targets a data type — not of the type itself). Pro: cleanly models
    external-sync/seed/community as first-class mechanisms with their own declared shape (source URL/feed,
    one-time vs. recurring — the **seed-into-owned** disposition DQ-27 deferred here); separates "where
    records come from" from "what shape they are." Con: a whole new construct (ingestion nodes) the schema
    doesn't have; heavier; the manual case maps to "no ingestion mechanism," so `manual` is the *absence*
    of a node rather than a value — asymmetric.
  - **Out of declarative scope (meta-pattern).** Origin/ingestion is implementation behind the topology,
    like merge logic — the spec declares the data type, and *how* records arrive is app-level. Pro:
    smallest surface; consistent with the meta-pattern line. Con: OQ6 was raised precisely because origin
    is *user-visible app intent* ("populated manually" vs. "subscribed from a source" is a product
    difference, not hidden logic); leaves the named A8 axis unrepresentable; #9's deferred seed-into-owned
    cohort question (DQ-27) then has no home either.
- **Seed-into-owned sub-case (from DQ-27):** if the facet admits an `external-sync`/seed origin, a paired
  question is whether seeded records are copied into an **owned, editable** collection (`source: new`,
  curatable) vs. read **live** (`existing-lexicon` / `read-appview`, #5's model). #8's dated items are
  manual (owned, editable) so this sub-case is **not** forced by #8's in-scope data — but the facet's
  shape should decide whether "seed-into-owned" is an origin value, an ingestion-construct property, or
  out of scope, since #9 punted it here.
- **At stake:** whether the framework gains a **data-origin / ingestion declaration** (and where it
  lives — per-type facet, per-record field, per-ingestion construct, or nowhere). Sets the model for
  every app whose records come from somewhere other than direct user entry (feeds, AI, community,
  seeded working sets) — a recurring pattern (#8's non-manual variations, #9's follow seeding). A wrong
  call either invents an ingestion construct the in-scope co-spec doesn't need, or leaves the A8 axis (and
  DQ-27's seeding) permanently unmodeled.
- **What would resolve it:** a ruling on (a) whether data-origin is declared in the spec at all (vs.
  meta-pattern implementation), (b) if so, its placement (per-type facet / per-record field / ingestion
  construct), and (c) whether A8 becomes a coverage axis. A `schema/v0.md` (+ possibly
  `coverage-matrix.md` and `wizard-flow.md` T13/new-template) decision. The in-scope #8 data needs only
  the `manual` value; the spectrum's other values are co-spec-parked but shape the facet.
- **Blocks:** `r3`'s data attachment with an origin mark; the dated-item types' origin facet; whether A8
  is entered on the matrix. Does **not** block `r3` as a Green `do-data` classification node, nor the
  Interest branch. Entangled with **DQ-31** (the dated-item type shape) — both gate the same dated-item
  authoring.

### DQ-31 — Heterogeneous / union calendar display: four dated-item types + a union-display component, or one `DatedItem` type with a `kind` discriminator?

- **Raised by:** example #8 (`examples/apps/08-interests-calendar.md`) — 2026-06-13. Pre-identified:
  "**Union display** — can a component bind a heterogeneous set and render by a shared field. BLOCK."
- **Status:** **promoted → `decisions.md` 2026-06-14.** RESOLVED — option **(a)** heterogeneous union,
  scoped to a **component-level render**: `components[].bindings.union?: { memberTypeIds, renderBy }` (a
  closed member set + a shared facet; a **display-time** merge of the user's own collections — not an
  appview/computed method). Open-endedness lives in the interest tags + a **generic catch-all member**
  (closure is the price of typed per-kind fields). **(b)** rejected (lossy flatten of divergent kinds);
  **(c)** rejected (no ATProto counterpart, and sits atop (a) anyway). The field-level `union` type stays
  parked; a top-level `unions[]` is deferred. #8 stays **`blocked`** on **DQ-30** + **DQ-32**.
- **Maps to:** a new modeling-fork question. Touches `dataTypes[]` (whether the dated items are four
  types or one discriminated type) and `components[].bindings.dataTypeIds` (whether a component renders a
  **heterogeneous union** by a shared facet) in `schema/v0.md`. Touches the inherited `wizard.ts` `union`
  Field type (verified: line 8-10 — `union` is a *field* type there, deliberately **not** in v0's closed
  field-type set; there is no inherited component-level union-render). Adjacent to the `card:multi-datatype`
  axis (`coverage-matrix.md`) — but distinct: #6/#9 had multiple types where each component bound *one*;
  this is one component over *several at once*.
- **What the run hit:** authoring `a4`'s dated items and the calendar. The co-spec calendar must show
  "not just event dates, but deadlines, ticket releases, early bird deadlines, research todos" — i.e. one
  calendar surface over a **heterogeneous** set, unified by each item's shared `date`. Two models give two
  different graphs and the choice has downstream consequences, so it is not a Green pick:
  - **(a) Four data types + union-display component.** `Event` / `Deadline` / `TicketRelease` / `Todo`
    (early-bird = a Deadline; research todos = `Todo`), each `{ date, → Interest, … }`, and a calendar
    component that binds **all four** (`bindings.dataTypeIds: [dt-event, dt-deadline, …]`) and renders them
    as one date-sorted surface. This is the **heterogeneous-union render** v0 has no semantics for —
    `bindings.dataTypeIds` is plural, but no v0 component renders a heterogeneous list unified by a shared
    field; the existing plural binding is for a component that needs several types as inputs, not for
    "merge these into one homogeneous-by-date list."
  - **(b) One `DatedItem` type with a `kind` enum.** A single `DatedItem { date, kind: enum[event,
    deadline, ticket-release, early-bird, todo], → Interest, … }`; the calendar is then a **plain
    single-type list/calendar** over `DatedItem`, sorted by `date`, with `kind` as a per-item facet. No
    union-render needed (reuses ordinary single-type binding); but it flattens four distinct things into
    one shape — fields specific to one kind (e.g. a ticket-release URL, a todo's done-state) either become
    optional-on-all or don't exist.
  - **(c) A shared base + per-kind extension** (a `dated`/`calendar-item` interface the four types
    satisfy). Pro: keeps distinct shapes AND a unifying facet. Con: v0 has no type-inheritance/interface
    construct; this is the heaviest, inventing a new modeling primitive.
- **At stake:** whether v0 gains a **heterogeneous-union display** semantic (a component rendering several
  data types as one shared-facet list) — touching the closed-top component model and the chain's Component
  node — **or** whether such cases are always remodeled as one discriminated type (no new render semantic,
  at the cost of flattening distinct shapes). Sets the model for every "one surface over several kinds of
  thing, unified by a common field" app (calendars, activity feeds, mixed timelines) — a common pattern.
  A wrong call either adds union-render surface that may not generalize, or forces unnatural flattening of
  genuinely-distinct record shapes. Also gates DQ-30 (origin) for the same data — neither the dated types
  nor their origin facet can be authored until the type shape is fixed.
- **What would resolve it:** a ruling on (a) whether a component may bind a **heterogeneous** set of data
  types and render them unified by a shared field (a new component-render semantic), or (b) the framework
  prefers a single discriminated type for such cases (and if so, whether a `kind`-enum-discriminated type
  is the sanctioned pattern), or (c) a shared-base/interface construct. A `schema/v0.md` (component
  realization / bindings) + `wizard-flow.md` (T6/T12) decision.
- **Blocks:** the dated-item data types (`Event`/`Deadline`/`TicketRelease`/`Todo` **or** `DatedItem`),
  the calendar component, `r3`'s data attachment, and consequently DQ-30's origin facet on those types.
  Does **not** block the Interest branch (`a1`/`a2`/`r1`/`r2`/`dt-interest`), which is Green and built.

### DQ-32 — Customizable calendar UI: does per-user view customization force a model construct, or is it out of declarative scope?

- **Raised by:** example #8 (`examples/apps/08-interests-calendar.md`) — 2026-06-13. Pre-identified as a
  NOTE: "**Customizable UI** — per-user view customization: spec-level or out of scope? NOTE."
- **Status:** **promoted → `decisions.md` 2026-06-14.** RESOLVED — **no settings/customization construct.**
  Re-posed (original intent unrecalled) as the framework question: settings are **ordinary single-writer
  SINGLETON data**, fully expressible today (`cardinality:"singleton"` + `single-writer` + scalar/enum
  fields + a `form`) via the existing flow — adding a bespoke "Settings" primitive would over-model
  (don't-add-until-forced, per DQ-31/DQ-30). *Ephemeral* customization = out of declarative scope
  (meta-pattern, app UI); *persisted* customization = a singleton `Settings` type. Config-consumption (a
  setting configuring a component) is meta-pattern / the existing `parameterizes` edge — no new edge. **#8
  takes the persisted reading** and authors a small singleton `Settings` — the slate's **first
  `cardinality:"singleton"` exercise** (13/13 emitted types are `collection`). **With DQ-30/31/32 all
  ratified, #8 has no open Red — ready to resume the run.**
- **Maps to:** a (likely new) question about the boundary of declarative scope for **per-user UI
  customization**. Touches the meta-pattern (`decisions.md` 2026-05-24 — behavior/logic is implementation)
  and potentially `dataTypes[]` (if customization persists as owned per-user preference data) and `views`/
  `components` (if a view variant is modeled). Closest cousins: DQ-32 has no prior DQ; the meta-pattern is
  the nearest ratified principle.
- **What the run hit:** `a4` says "a calendar that **can be customized**." Customization could mean
  (i) ephemeral UI state (which interests/kinds are filtered in, calendar month/week view) — pure app-level
  affordance, or (ii) **persisted, per-user** customization (saved layouts, saved filters, pinned
  interests) — which is *owned data* and would need a data type. The co-spec does not say which, and the
  two readings produce different graphs.
- **Options:** (laid out; no recommendation.)
  - **Out of declarative scope (meta-pattern).** "Customizable" is an app-level UI affordance (filters,
    view toggles) the rendered component provides; the spec declares the calendar component, and *how* it
    is customized is implementation — like a Timer's countdown. Pro: smallest surface; consistent with the
    meta-pattern; no new construct. Con: if customization is *persisted per user* (saved filters/layout),
    that is owned data the spec would otherwise model — pushing it out of scope leaves real user data
    undescribed; "customizable" then carries no spec consequence at all.
  - **Persisted-preference data type (owned, single-writer).** A `CalendarPreference` /
    `ViewSettings` singleton (cardinality `singleton`, `single-writer`) holding saved filters/layout,
    bound by the calendar component. Pro: customization that survives reload is honest owned data; reuses
    existing constructs (a singleton type + a binding). Con: the co-spec doesn't name such a type
    (authoring it risks **inventing intent** — what exactly is saved?); over-models if the user only meant
    ephemeral toggles.
  - **A view-variant / configuration construct.** Customization as a first-class per-user *view*
    configuration (saved view variants). Pro: models "the user shapes their own view" directly. Con: v0
    has no view-variant/per-user-view construct; heaviest; almost certainly beyond what the co-spec asks.
- **At stake:** the **boundary of declarative scope for per-user UI customization** — whether "the user
  can customize their view" is always app-level (meta-pattern) or sometimes owned preference data the spec
  must model. Sets the pattern for every customizable/personalizable surface (dashboards, filtered feeds,
  saved views). A wrong call either pushes real persisted user data out of the spec, or invents a
  preference/view-variant construct the co-spec doesn't authorize.
- **What would resolve it:** (a) a ruling on whether persisted per-user customization is in declarative
  scope, and if so its shape (a preference data type vs. a view-variant construct vs. nothing); and
  (b) — to choose honestly — a **co-spec clarification** of what "customized" means here (ephemeral
  toggles vs. saved per-user settings), since modeling saved preferences the co-spec doesn't name would
  invent intent (the DQ-24/DQ-29 precedent: under-specified affordances get a user-supplied co-spec
  extension, not agent invention).
- **Blocks:** any "customized" facet of the calendar component; whether a preference data type exists.
  Does **not** block the calendar component's core display (which is itself blocked on DQ-31), nor the
  Interest branch.

### DQ-33 — Community-template on a *display* component: does the spec capture the template's *definition*, or only the resolved instance + provenance? (and where does the streak derivation live?)

- **Raised by:** example #7 (`examples/apps/07-habit-tracker.md`) — 2026-06-16. The narrowed #7's
  primary, pre-identified BLOCK (DQ-1 → NARROW, `decisions.md` 2026-06-16).
- **Status:** promoted → `decisions.md` 2026-06-16; **PROVENANCE HALF SUPERSEDED → 2026-06-21 (DQ-35
  collapse).** The original resolution's first half (NSID-thin resolved-instance + `provenance`) is
  **retracted**: `origin:community-template` was a phantom — a community template *is* an Inlay component
  (`inlayComponentRef` ⇒ `origin:inlay`), so it collapsed into `inlay` and the component `provenance` slot
  was removed (DQ-35, `decisions.md` 2026-06-21). #7's streak-calendars are now plain `origin:inlay`, no
  provenance. The **streak-derivation half survives unchanged**: the streak-calendar is a `read` component
  binding `dt-checkin`/`dt-habit`, deriving the streak **component-internal** — **no method, `served`
  unset** (a local single-user derivation is implementation per the meta-pattern; DQ-26 reserves
  `served:"computed"` for cross-repo/server-side). The A3 display-half "definition vs instance" question is
  **dissolved** (no provenance to store; the `inlayComponentRef` is opaque, render not derived per DQ-7).
  _(Original 2026-06-16 resolution retained below for history.)_
- **Maps to:** the **A3 axis open question** (`coverage-matrix.md` A3, verbatim: "does the schema
  describe the *template definition* itself, or only the resolved instance plus provenance — template
  NSID + version + params? Deferred to the example work.") — the **display-component half**. The
  *engine-location* half of A3 was settled by **#9/DQ-26** (OQ5 CLOSED): for a *computed method* the
  engine/provenance lives on the method. This is the still-open **display-component** half, which #9
  explicitly did NOT exercise (its `c-recommendations` is a plain first-party read binding a
  community-template *method*; the provenance is on the method, not a display component). Touches the
  `components[].origin: "community-template"` + `components[].provenance: {templateNsid, version,
  params}` slots in `schema/v0.md` (lines ~444-447) — present in v0 but un-exercised on a display
  component. **NB:** `provenance`/`origin` on a component are v0 redesign additions — NOT inherited;
  `wizard.ts` `Component` has only `componentType`/`inlayComponentRef`/`contentNodes`, no template
  provenance (verified). So this is a genuine schema-shape question, not a re-statement of inherited
  behavior. **Entangled secondary:** the streak-derivation shape (the "Computed streak?" NOTE in #7).
- **What the run hit:** #7's a3 ("the user sees streaks") classifies to r3 (`read`), fulfilled by the
  **streak-calendar** — a community-contributed template the app instantiates with params. T12
  (component-realization) must encode how this component renders + where it came from, to a leaf, for a
  self-contained AppSpec. v0 offers `inlayComponentRef` (open-bottom AT-URI) with derived
  `origin: "community-template"` + a `provenance` object — but it is **undecided whether that resolved-
  instance-plus-provenance shape is sufficient**, or whether the document must also capture the
  streak-calendar **template's definition** (its parameter schema / structure) so the spec stays self-
  contained without resolving the template NSID downstream. The two readings cannot both be the leaf;
  picking one is the A3 call. Until then `c-streak-calendar` cannot be laid down — and with it the
  substantive content of `v-per-habit` (whose natural occupant is a per-habit streak instance).
- **Entangled streak-derivation sub-question (the "Computed streak?" NOTE):** a streak is a derived
  count over the user's own single-writer `CheckIn`s — a value present in no source record. #9/DQ-26's
  `served:"computed"` + engine-on-method path *exists*, but **that path put the derivation on a declared
  server-side `methods[]` node**, whereas here the derivation appears to live **inside the community
  display-component template itself** (the streak-calendar both computes AND renders). The non-obvious
  fork: (a) the streak is a `served:"computed"` method the display component binds (mirrors #9 exactly —
  but invents a method the co-spec doesn't name, and a *local single-user* derivation is not the cross-
  repo/aggregation case #9's `computed` marker was forged for — DQ-26 notes "a purely local computed
  field leaves [served] unset"); or (b) the derivation is internal to the community template (no
  `methods[]` node; the provenance + params on the component carry it) — which folds the computed
  question *into* the A3 display-component question rather than answering it separately. Whether these
  are one decision or two is itself part of what needs ruling.
- **Options (display-component shape):**
  - **Resolved instance + provenance only (no template definition stored).** The component stores
    `inlayComponentRef` (or a template ref) + `origin: "community-template"` + `provenance:
    {templateNsid, version, params}`; the template's *definition* is NOT inlined — it is resolved from
    the NSID at authoring/build, like an existing-lexicon binding (DQ-19's "declared projection, NSID-
    only, drift bounded by the NSID contract"). Pro: thin, consistent with DQ-19's NSID-only stance and
    DQ-7's "render not derived for `inlayComponentRef`"; the moat-#4 aggregator can group instances by
    `templateNsid`. Con: the AppSpec is NOT fully self-contained for rendering — a consumer must
    resolve the template NSID to know what the streak-calendar shows/expects (the same self-contained
    tension DQ-5/DQ-7 weighed for render); `params` validity can't be checked without the definition.
  - **Capture the template definition (inline or pinned).** The document carries enough of the
    streak-calendar template's *definition* (its parameter schema, maybe its structure) that the spec is
    self-contained without NSID resolution. Pro: fully self-contained AppSpec; `params` are
    checkable against the inlined schema; trace UI can show the template's shape. Con: heavy — inlines a
    foreign artifact the app doesn't own; duplication/drift vs. the published template (the exact problem
    DQ-19 avoided for lexicons by going NSID-only); blurs "the app's spec" vs. "the template's spec";
    needs a template-definition sub-schema v0 doesn't have.
  - **Hybrid — provenance + a pinned content snapshot (the DQ-19 parallel).** Store provenance
    (`templateNsid`+`version`+`params`) AND a snapshot of just the *bound surface* (e.g. the params the
    instance actually sets + their resolved types), not the whole definition — mirroring DQ-19's
    "snapshot only the projected fields." Pro: self-contained for the bound surface without inlining the
    whole template; consistent precedent (DQ-19). Con: defines a new snapshot shape for templates;
    partial self-containment (structure beyond the bound params still needs resolution).
- **Options (the entangled streak derivation) — surface, do not pick:**
  - **`served:"computed"` method bound by the display component** (the #9/DQ-26 path applied locally).
    Pro: uniform with #9; the derivation is a visible declared node. Con: invents an unnamed method;
    stretches the `computed` marker (forged for cross-repo/aggregation derivations) onto a purely-local
    single-user count, which DQ-26 itself suggests "leaves served unset."
  - **Derivation internal to the community template** (no `methods[]` node; carried by the component's
    provenance/params). Pro: no invented method; matches "the streak-calendar template computes its own
    streak." Con: the derivation is then invisible at the spec level — folded inside the opaque template,
    resolvable only via the A3 ruling above; the spec doesn't *say* a streak is computed.
- **At stake:** the **template-vs-instance line for a community DISPLAY component** — the last open half
  of A3, and the model for **every** community-template UI component (the moat-#4 commons of shareable
  app components). It sets whether a AppSpec inlines foreign template definitions or stays NSID-
  thin (rippling to the self-contained property the framework rests on), and — via the entangled sub-
  question — whether a *local* derivation must be a declared method or may live inside a template. A
  wrong call either bloats every template instance with an inlined definition, or leaves the most
  consequential reuse mechanism unresolvable from the document alone.
- **What would resolve it:** a ruling on the `components[]` community-template shape — resolved-instance+
  provenance (NSID-thin, DQ-19 parallel) vs. inlined template definition vs. a pinned hybrid snapshot —
  ideally consistent with the DQ-19 (existing-lexicon NSID-only) and DQ-7 (`inlayComponentRef` opaque,
  render-not-derived) precedents; AND a paired ruling on whether the streak derivation is a declared
  `served:"computed"` method, template-internal, or `served`-unset (local), and whether that is one
  decision with the display-component shape or a separable second one.
- **Blocks:** `c-streak-calendar` (r3's realization leaf) and the substantive content of `v-per-habit`
  (its natural per-habit streak occupant); #7's `origin:community-template` (display-component) +
  provenance coverage and reaching `complete`. Does **NOT** block #7's Green portion — r1/r2/r4/r5,
  `dt-habit`/`dt-checkin`, `c-habit-list`/`c-header`/`c-checkin-form`, the two views' Green parts
  (incl. `card:component-reuse` via the reused `c-header` and `view:multi`), which are built and
  self-contained. Generalizes to every community-template **display** component across the commons.

### DQ-34 — Is `view:multi` (multiple views, no navigation modeled between them) a legal *terminal* spec state?

- **Raised by:** example #10 (`examples/apps/10-audience-split-profile.md`) — 2026-06-21, pre-run (settled
  up-front so #10 runs Green rather than blocking).
- **Status:** **ratified → `decisions.md` 2026-06-21.** **Resolution:** YES — `view:multi` is a legal,
  self-contained terminal state. An app may declare ≥2 views with no edge between them and be complete;
  navigation is an **optional overlay** (drill-down via `parameterizes`, or chrome — DQ-24/DQ-6/DQ-7), not
  a completeness requirement. No new construct. **Honesty catch (the #7 lesson):** a second view that must
  identify *which* entity it is about is a parameterized **drill-down** (`view:multi-nav`), not no-nav; so
  `view:multi` is honest only when each view is self-standing (e.g. an audience split — owner-view vs
  visitor-view of one profile — selected by *viewer identity*, not an in-app selection edge).
- **At stake:** whether the last no-nav display axis can ever be ticked, or whether every multi-view app is
  forced into a nav species (which would make `view:multi` permanently uncoverable).

### DQ-35 — What distinguishes `origin:inlay` from `origin:community-template`? (collapse the component origin axis)

- **Raised by:** the #10 co-spec investigation — 2026-06-21. Surfaced while scoping `origin:inlay`: both
  values are realized by the **same** `inlayComponentRef` slot (DQ-7), with no real discriminator.
- **Status:** **ratified → `decisions.md` 2026-06-21.** **Resolution:** COLLAPSE. `components[].origin ∈
  {first-party, inlay}` (+ static `contentNodes`); `community-template` and the component `provenance` slot
  (DQ-33) are **removed**. The split was a phantom — a "community template" *is* an Inlay component
  referenced by AT-URI; DQ-7 had hung two origin values on one realization, and DQ-33 invented `provenance`
  to prop up the second. The real answer to "how do community members create/use components" is DQ-7's
  already-ratified **two-register model** (open `inlayComponentRef` register + curated `componentType`
  register + promotion pathway); no third "component template" shape (keeps the generator tractable —
  resolves only `componentType` + `inlayComponentRef`). **Ripples:** DQ-33's provenance half retracted (its
  streak-internal half stands); #7 re-ticks `origin:inlay`. **DQ-26 DEFERRED** — the method-side
  `origin:"community-template"`/`provenance` (#9's engine) is a different resolution problem (no Inlay
  open-register for server-side logic); left untouched but flagged for separate review (naming tension: the
  method names a value the component axis no longer has).
- **At stake:** the component-origin vocabulary and the self-contained-document property; getting it wrong
  carried a phantom category + an unused `provenance` shape through the whole schema. Grounded against the
  existing wizard (no `origin` enum, no template-params), but decided on the redesign's own merits per
  [[ground-concepts-in-existing-wizard]] — the wizard's scoping is not a ceiling.

### DQ-36 — How does the spec express a view's *audience* (owner-view vs visitor-view)?

- **Raised by:** the #10 co-spec draft — 2026-06-22. Surfaced while modeling the audience-split profile
  (`view:multi`): two views of one profile selected by viewer identity. Pre-cleared so #10 runs Green.
- **Status:** **ratified → `decisions.md` 2026-06-22.** **Resolution:** NO new construct — view audience
  is **derived, not declared**. `dt-profile` is **single-writer**, so a `do-data` write component is
  inherently owner-only (a visitor can't write another's repo); a view holding an owner-only write
  affordance *is* the owner-view, a read-only view is public. The runtime routing the right view to the
  right viewer is render/UX (meta-pattern). So a `view:multi` audience-split needs zero new schema: two
  views, no nav (DQ-34), audience implied by topology + requirement-actor. Rejected: a per-view
  `audience`/`visibility` marker (redundant with topology; a top-level field the model doesn't need,
  DQ-31 discipline).
- **Scope boundary:** holds when views differ only by **write affordances** over shared publicly-readable
  data (= #10). Owner-only *readable* private fields (field-level read visibility) is a **separate,
  still-open** question no current app forces; #10 avoids it.
- **At stake:** whether `view:multi` audience-split apps are runnable without a new construct (yes) — and
  keeping read/write capability where it already lives (topology + requirement classification) rather than
  duplicating it into a view-level visibility field.

### DQ-37 — Chrome nav config shape: how does a nav component declare its menu (navControlType / labels / pageOrder / landing view / config location)?

- **Raised by:** example #11 (`examples/apps/11-personal-site.md`) — 2026-06-23. The slate's last
  coverage-debt app; the **expected, intended** block (this is the chrome-nav example the deferral waited
  for).
- **Status:** promoted → decisions.md 2026-06-23. **Ruled:** Option **D** (per-subtype config discriminated
  by `navControlType`, on the nav component); **issue 1 → (ii)** `direct` is its own `nav.links[]` construct,
  distinct from `parameterizes`; **issue 2 → (a)** the whole three-branch vocabulary ratified now (#11
  exercises the menu branch; forward-back/direct authored-ahead). Options A (too implicit), B (uniform shape
  misfits forward-back/direct), C (app-shell singleton — breaks nav-is-a-component) rejected. Propagated to
  `schema/v0.md` (`bindings.nav` + P4) and `wizard-flow.md` T10. Secondary `link` contentNode kind left
  unopened (unforced).
- **Maps to:** **P4** — the *deferred chrome-config slot*. DQ-6 (promoted → `decisions.md` 2026-05-27)
  resolved *where* chrome nav lives (a nav component binding the view graph via `bindings.viewIds`,
  realized by `componentType "menu"`/… via T12). It **explicitly deferred** the detailed config fields
  "until a chrome-nav example runs" — recorded in `schema/v0.md` at `:370-371` (the `viewIds` binding
  comment), `:486-487` (the views-block nav note), and P4 at `:521-525`, and in `wizard-flow.md` T10's
  *Status* note (`:518-520`). This is the example's pre-identified Red wall. Closing it ticks the last
  open display axis (chrome `view:multi-nav`). No prior DQ covers the config detail (DQ-6/DQ-7 settled
  only the *that*, not the *how*).
- **What the run hit:** the Green prefix built cleanly — archetype `know-led`; `a1`; three `show`
  requirements (`r1`/`r2`/`r3`); three `contentNodes[]` content components (`c-home`/`c-about`/`c-links`);
  three views (`v-home`/`v-about`/`v-links`); and the nav component `c-nav` with its **Green**
  `bindings.viewIds: [v-home, v-about, v-links]` (the DQ-6/P4-settled part). T10 fired (≥2 views), proposed
  a menu, and the run reached **T12 to realize `c-nav`** — at which point the nav component must declare its
  config, and there is no settled schema for it. Nothing past `c-nav`'s realization can be authored without
  picking that shape, so the self-contained AppSpec is blocked here.
- **The sub-decisions bundled in this one slot** (each could be ruled together or separately):
  1. **`navControlType` (the chrome subtype).** The inherited `navType` set is
     `direct` / `menu` / `forward-back` (`wizard.ts`; DQ-6 repurposed it as the chrome subtype,
     closed-top). #11 wants **menu** (all destinations always visible). Question: does the inherited
     three-value set carry over unchanged as the closed `navControlType` vocabulary, and is `menu` the
     value #11 sets? (T10's *Status* note already lists `menuItems`/`menuVisibleOn`/`pageOrder`/
     `navControlType`/button-text as unpinned.)
  2. **Labels / `menuItems` — where the destination labels live.** Does each destination carry an
     **explicit label** distinct from the view (`"Home"` vs the id `v-home` / the view `name`), or is the
     label **derived from the view's `name`**? If explicit, a `menuItems: [{viewId, label}]`-style array on
     the nav component; if derived, no per-item config (just `bindings.viewIds`, label = the view name).
  3. **`pageOrder` — ordering.** Is an explicit order over views **always present** (so a menu renders in a
     declared order, not array-incidental), or **only for `forward-back`** (where sequence is intrinsic)?
     For a menu, is `bindings.viewIds` order the menu order, or is a separate `pageOrder` needed?
  4. **Landing / default view — how the first-shown view is declared.** One of the three views is the
     landing view (#11: presumably Home). How is that said? A `landingViewId` field on the nav component,
     a `default: true` flag on the view, or an app-shell-level field? (Co-spec: "which one, and how that is
     declared, is part of the deferred chrome config.")
  5. **Config location — where these fields live.** All on `c-nav` (a config sub-object / extended
     `bindings` on the nav component), or partly **app-shell-level** (DQ-6 called nav an "app-shell
     singleton — max one menu", so landing-view + global menu could be an app-level singleton rather than a
     component field)?
- **Options** (the shape space; lay out, do not recommend — no existing lean is decided):
  - **A — Everything on the nav component, minimal.** `c-nav` carries `componentType: "menu"` +
    `bindings.viewIds`; labels **derived from each view's `name`**; menu order = `viewIds` array order;
    landing = first in `viewIds` (or a `landingViewId` on `c-nav`). *Trade-off:* smallest surface, fully
    component-local, self-contained; but couples menu label to view name (renaming the view renames the
    menu item), and array-position-as-order is implicit/fragile.
  - **B — Explicit `menuItems` config on the nav component.** `c-nav` carries an ordered
    `menuItems: [{ viewId, label }]` (labels explicit, order explicit) + a `navControlType` enum
    (`menu`/`forward-back`/`direct`) + a `landingViewId`. *Trade-off:* most explicit/traceable, decouples
    label from view name, one place to read the whole menu; but more closed-top surface and partial
    redundancy with `bindings.viewIds` (two lists of views to keep consistent — validation needed).
  - **C — App-shell singleton for chrome.** The menu + landing view live at **app level** (an `appShell` /
    `navigation` singleton: `{ navControlType, items:[{viewId,label}], landingViewId }`), not on a
    component; `c-nav` collapses or becomes a thin per-view marker. *Trade-off:* matches DQ-6's "app-shell
    singleton — max one menu" framing and naturally expresses "present on every page" + the single landing
    view; but moves chrome **off** the component realization layer DQ-7 unified everything onto (a new
    top-level construct), and breaks the "nav is a component" symmetry DQ-6/DQ-7 chose.
  - **D — Per-subtype field set.** `navControlType` is closed (`menu`/`forward-back`/`direct`) and the
    *other* fields are conditioned on it: `forward-back` requires `pageOrder` + button labels; `menu`
    needs only item labels (or none if derived); `direct` is a from-view→to-view edge (already akin to a
    `parameterizes` view edge). *Trade-off:* models each chrome kind faithfully (no `pageOrder` on a menu
    that doesn't need it); but a conditional/variant config shape is more complex to validate and to
    surface in T10, and `direct` overlaps the existing `parameterizes` view-target edge (need to delineate
    chrome-`direct` from drill-down).
- **Secondary, lower-priority (noted, NOT opened as its own DQ this run):** a dedicated **`link` /
  `linkList` contentNode kind**. The closed contentNode set is
  `heading`/`paragraph`/`caption`/`infoBox`/`banner`/`image`/`external-media` — no `link`. #11's Links page
  renders link entries with **existing** kinds (`caption`/`paragraph` carrying label + URL), per the
  co-spec's deliberate avoidance, so chrome nav stays the sole factor under test. If a future example wants
  first-class link blocks, adding a `link` contentNode kind is a *separate* closed-set extension (a new
  member of the closed contentNode vocabulary) — flagged here for visibility; **not** decided or opened as
  a blocking DQ in this run.
- **At stake:** the **closed-top chrome-nav vocabulary** (`navControlType` set + the config field shape)
  and **where chrome lives** (component-local vs. app-shell singleton). This sets the model for **every**
  chrome-nav app (menu / forward-back / direct across fixed views), and whether chrome stays on the
  component realization layer (DQ-7's unification) or becomes an app-level construct. It also fixes how a
  landing/default view is declared — a question every multi-view app eventually hits. A wrong call either
  bloats the closed-top surface, splits chrome off the component graph, or leaves the menu under-described
  (label/order/landing implicit) so the AppSpec isn't self-contained for the most basic multi-page app.
- **What would resolve it:** a ruling on (1) the `navControlType` closed set (confirm the inherited
  `direct`/`menu`/`forward-back` carries over), (2) whether labels are explicit (`menuItems`) or
  view-name-derived, (3) whether/where `pageOrder` lives, (4) how the landing view is declared, and
  (5) whether the config sits on the nav component or an app-shell singleton — i.e. the deferred
  chrome-config slot under **P4**, as a `schema/v0.md` shape decision (the subagent does not edit the
  shape; surfaced for the user). T10's *Status* note in `wizard-flow.md` lists exactly these fields as
  pending; ratifying DQ-37 fills them in both schema and flow.
- **Blocks:** #11's `c-nav` realization, its self-contained `.appspec.json`, and its `complete` status;
  the chrome `view:multi-nav` coverage tag (the **last** open display axis on the slate — see
  `coverage-matrix.md` / `examples/queue.md` *Coverage debt*). Generalizes to every future chrome-nav app
  (forward-back wizards, tabbed apps). Does **not** block the Green prefix, which is fully built.

### DQ-38 — A8 open bottom: how are `origin:generated` and `origin:community` modeled?

- **Raised by:** slate co-spec (`examples/apps/14-ai-flashcard-deck.md` + `15-community-cookbook.md`) —
  2026-06-26. **Design-discussion-surfaced, not a block-on-Red run** (co-speccing the two A8 forcing
  examples; the user ratified the resolution in discussion). Logged here for ledger completeness.
- **Status:** promoted → `decisions.md` 2026-06-26.
- **Resolution:** both are new values of the existing `origin.kind` enum (opened from fixed `"seeded"` to
  `"seeded" | "generated" | "community"`), reusing the `source:{name, ref?}` sub-object unchanged — the
  materialized-into-owned siblings of `served:"computed"` / `served:"appview"` (as `seeded` is of
  `read-appview`). **`generated`** = engine-as-source (`source.ref` = engine DID; absent ⇒ first-party
  generator). **`community`** = others' public records forked into an owned editable collection (`source.ref`
  = the lexicon NSID peers publish); a **distinct kind** (selective per-record fork ≠ a one-feed stream),
  kept distinct from `appview` (forked copies are owned/editable, not live-aggregated). Per-record
  provenance/attribution stays OQ7. Closes A8's open bottom at the schema level (coverage ticks gated on the
  #14/#15 runs).
- **Maps to:** OQ6 (closed at the schema level) / A8 (`coverage-matrix.md`); the `dataTypes[].origin`
  sub-object (`schema/v0.md`) and T17 (`wizard-flow.md`).
- **Propagated:** `decisions.md` (DQ-38), `schema/v0.md` (`origin.kind` opened), `wizard-flow.md` (T17 four-way
  origin choice), `coverage-matrix.md` + `open-questions.md` (schema-resolved, coverage-pending).
- **Blocks:** nothing — #14/#15 are now run-ready (expect Green, the #13 posture).

### DQ-39 — Front-of-flow fit framing: should the Wizard set scope expectations before T1?

- **Raised by:** slate co-spec (`examples/apps/14-ai-flashcard-deck.md`) — 2026-06-26. **Design-discussion-
  surfaced, not a block-on-Red run** (the AI example raised *which apps are good Wizard candidates*; the user
  ratified in discussion). Logged here for ledger completeness.
- **Status:** promoted → `decisions.md` 2026-06-26.
- **Resolution:** add a new front-of-flow step **T0 — Fit framing & scope-setting** before T1: a non-blocking,
  **no-mutation** preamble stating the Wizard builds the **PDS-data layer** (*what* data + *how* it's
  viewed/interacted) — the app-level statement of the meta-pattern. Soft gate, not hard (it informs, never
  blocks entry); hands the creator the **spine vs. side-organ** discriminator (good fit = PDS data is the
  app's spine; poor fit = a graphics-heavy game using a PDS only for high scores). Flow-only — **no schema
  change** by construction.
- **Maps to:** A2 archetype framing (`coverage-matrix.md`); the meta-pattern (`decisions.md` 2026-05-24);
  `wizard-flow.md` only (T0 + onboarding Mermaid).
- **Propagated:** `decisions.md` (DQ-39), `wizard-flow.md` (T0 template + `Start → T0 → T1` + Update note);
  `schema/v0.md` untouched (intended).
- **Blocks:** nothing.

### DQ-40 — Corpus-on-origin: how does a non-manual (generated/seeded/community) origin declare that its records are produced from one or more owned data types?

- **Raised by:** example #16 (`examples/apps/16-notes-to-flashcards.md`) — 2026-06-26. **First
  run-surfaced item since DQ-29** (DQ-38/39 were design-discussion-surfaced). The #6/#8/#9 first-run
  posture, exactly as the co-spec anticipated.
- **Status:** **promoted → `decisions.md` 2026-06-26.** RESOLVED — **Option A**: add
  **`origin.derivesFrom?: [dataTypeId]`** (the write-side analog of `methods[].derivesFrom`, DQ-28), placed on
  `origin` beside `source`, authored **general** to all non-manual kinds (#16 exercises `generated`). Static
  type-level corpus, no `parameterizes` edge; distinct from the runtime prompt/`input` (out of scope) and from
  per-record provenance (OQ7, deferred). Options B (type-level), C (per-record `reference`), D (omit) rejected.
  Propagated to `schema/v0.md` (`origin.derivesFrom?`) + `notes/wizard-flow.md` (T17 corpus follow-up). **#16
  unblocked — ready for the completion run.**
- **Maps to:** **OQ7** — specifically the **`derivesFrom`-on-origin sliver** the README flagged for #14
  (the write-side analog of the read-side `methods[].derivesFrom`, DQ-28). Touches the
  `dataTypes[].origin` sub-object in `schema/v0.md` (currently `origin = { kind, source:{ name, ref? } }`,
  with **no corpus slot**). Distinct from per-record provenance (which card came from which note), which is
  the *separate* OQ7 sliver and stays deferred. **No P-slot** — P1–P7 are all resolved; this would extend
  the `origin` sub-object's shape. Matches #16's pre-identified single block at T17.
- **What the run hit:** the full Green prefix built unproblematically (1 answer · 4 reqs · `dt-note` complete
  as the manual owned corpus · `dt-card` with `cardinality`/`source`/`topology`/`fields` · 4 components · 1
  view). At **T17** on `dt-card`'s origin, the run set `kind:"generated"` + `source:{ name:"AI flashcard
  generator" }` Green (authored-ahead by DQ-38). But the co-spec says the generation **reads `dt-note`** as
  its corpus — a structural dependency between two declared nodes (delete `dt-note` and generation breaks).
  The `origin` sub-object has **no slot to record that corpus dependency**, so the run **stops and queues
  this Red rather than inventing the slot**. #16 has **no runtime prompt at all** (the notes *are* the
  generation input), so if the corpus is not declared in the spec it is **nowhere** — the dependency would be
  silently lost.
- **What the run did NOT do (honesty line, for the record — not an option here):** it did **not** model the
  notes→cards generation as a `served:"computed"` method with a read-side `derivesFrom`. That would re-frame
  #16 as a read-side derivation and lose the owned/editable disposition (generated cards are materialized,
  editable, and survive without the engine; the materialization test holds). The corpus dependency belongs on
  the **origin** (a write-side, materialize-once construct), not on a method — which is precisely why the
  legitimate gap is *a corpus slot on the origin*, not a missing method. This is held, not queued.
- **Options (laid out; not recommended):**
  - **(A) Add `origin.derivesFrom?: [dataTypeId]` — the write-side analog of `methods[].derivesFrom`,
    beside `source` on the `origin` sub-object.** `dt-card.origin = { kind:"generated", source:{ name:"AI
    flashcard generator" }, derivesFrom:["dt-note"] }`.
    - *Pro:* clean symmetry with the read-side `derivesFrom` (DQ-28, 2026-06-13 — "a static corpus
      declaration, distinct from the `input` parameter, no edge"); same corpus-declaration *shape* on a
      *different construct* (origin = materialize-once / owned / editable vs. method = recompute-on-read /
      unowned). The corpus is intrinsic to *that* non-manual origin, so it sits where origin sits (DQ-31
      placement discipline). Pure static declaration: read server-side by the engine (access is
      implementation), so it needs **no** `parameterizes` edge. No new top-level construct.
    - *Con:* adds a slot to `origin` that is meaningful only for *some* kinds (an `origin` with no corpus
      still omits it); raises the generality sub-question (B′ below) about which kinds may carry it. The
      symmetry with the read side is the *argument* this example makes — but it is an argument, not a ruling.
  - **(B) Place the corpus slot type-level (e.g. `dataTypes[].derivesFrom`), not on `origin`.**
    - *Pro:* keeps the `origin` sub-object minimal (just `kind` + `source`); the corpus could read as a
      property of the type itself.
    - *Con:* detaches the corpus from the origin that actually consumes it; weakens the DQ-31 "the corpus is
      intrinsic to *that* non-manual origin" placement reading; a manual type would carry a meaningless slot.
  - **(C) Model the corpus as a `reference` field on `dt-card` pointing at `dt-note`.**
    - *Pro:* reuses the existing `reference`/`refTarget` field type — no new construct.
    - *Con:* a `reference` is **per-record** (each card → a note), i.e. exactly the **per-record provenance**
      that is OQ7-deferred and that the co-spec rules out for v0 (guardrail 3). The dependency here is
      **type-level** (the *collection* `dt-card` derives from the *collection* `dt-note`), not per-card.
      Wrong semantics — surfaced for completeness, not as a fit.
  - **(D) Leave it out of the spec (corpus is implementation behind the engine).**
    - *Pro:* smallest surface — matches the meta-pattern's "the generate logic is implementation."
    - *Con:* the corpus is **not** logic — it is a structural edge between two *declared* nodes (delete
      `dt-note` and generation breaks). With #16 having no runtime prompt, omitting it leaves the *only*
      generation input nowhere; the spec could not show the `dt-card` ← `dt-note` architecture the read-side
      already shows for computed methods. Breaks the self-contained property for generation-reads-owned-data.
- **Sub-questions the chosen shape must also settle (context, not pre-decided):**
  - **Placement** — on `origin` (option A) vs. type-level (option B). *Provisional lean (not decided):* on
    `origin`, beside `source`, per DQ-31 placement discipline.
  - **Generality** — does the slot belong to `generated` only, or to **all** non-manual `origin.kind`s
    (a `seeded` pipeline or a `community` fork could also read owned data)? #16 isolates `generated`; the
    slot may be authored general. *Not decided.*
  - **`input` vs. corpus** — mirroring the read side: a runtime prompt (if any) is the per-run `input`; the
    owned corpus is the static `derivesFrom`. #16 has **no** runtime prompt (the notes *are* the input),
    which sharpens the case but does not by itself decide whether both concepts need slots on `origin`.
- **At stake:** whether the spec can declare a **write-side corpus dependency** at all — the structural edge
  from a materialized, owned, generated collection to the owned data its generation reads. Sets the model for
  every generation-reads-owned-data app (and, by generality, seeded/community pipelines that read owned data).
  A wrong call either loses the dependency (D), mis-types it as per-record provenance (C), or commits to a
  placement (A vs. B) before the generality question is weighed. The README flagged this exact `derivesFrom`-
  on-origin sliver as left open by #14's prompt-only deferral.
- **What would resolve it:** a ruling on (1) whether a write-side corpus declaration is added at all, (2) its
  shape and placement (`origin.derivesFrom?: [dataTypeId]` vs. type-level vs. none), and (3) its generality
  (`generated`-only vs. all non-manual kinds) and relation to a runtime `input`. A `schema/v0.md` shape
  decision on the `origin` sub-object (the agent does not edit the shape; surfaced for the user).
- **Blocks:** #16 reaching `complete` — specifically the corpus dependency `dt-card` ← `dt-note` on
  `dt-card.origin`, and `c-generate`'s functional completeness (its invocation has nowhere to point its
  corpus). The full Green prefix (everything except that one edge) is built and unaffected. Generalizes to
  any future generation/seed/fork-reads-owned-data example. On ratification, a completion run emits
  `examples/apps/16-notes-to-flashcards.appspec.json` and opens + ticks a new **origin-corpus / write-side
  `derivesFrom`** coverage axis.

### DQ-41 — Per-record provenance / fork attribution: how does the spec declare *which individual upstream record* a forked/seeded/generated copy came from (AT-URI + author), distinct from the type-level `origin`?

- **Raised by:** example #17 (`examples/apps/17-recipe-fork-attribution.md`) — 2026-06-27. The first of the
  three OQ7-reopener forcing examples (#17 provenance → #18 re-sync → #19 subscriptions). The #16 first-run
  posture, exactly as the co-spec anticipated.
- **Status:** promoted → decisions.md 2026-06-27 (**Option A** ratified — `origin.provenance:"per-record"` facet
  auto-adds a reserved per-record source field, a dedicated `provenance` composite `{sourceUri, author-DID}`;
  per-record optional; general to all non-manual kinds; the #2 system-id parallel; supplies #18's dedup key).
- **Maps to:** **OQ7** — specifically the **per-record provenance / fork-attribution sliver** the schema
  comment already names. `schema/v0.md` (`origin.source` comment, `:163`–`:166`) states that per-record
  provenance "(which records are generated/forked, or forked from whom — natural for community/inlay
  attribution) is likewise OQ7-deferred (only re-sync dedup / attribution would force it)." **#17 is the
  attribution forcing case that comment names.** Touches the `dataTypes[].origin` sub-object and the `fields[]`
  / field-type closed set in `schema/v0.md`. **No P-slot** — P1–P7 are all resolved; this would either extend
  the `origin` sub-object (a reserved facet) or be authored as an ordinary field (and possibly extend the field
  kind set). Distinct from DQ-40 (corpus-on-origin), which is *type-level* and resolved; per-record provenance
  is the *separate* OQ7 sliver DQ-40 explicitly left deferred. Matches #17's pre-identified single block.
- **What the run hit:** the full Green prefix built unproblematically — the #15 community-cookbook machinery
  verbatim (1 answer · 3 reqs · `dt-recipe` with `cardinality:collection` / `source:new` / `topology:single-writer`
  / four co-spec fields · `origin:{kind:"community", source:{name:"community recipes"}}`, `ref` absent ·
  `c-community-import` open-terminal fork picker · `c-recipe-form` · `c-recipe-list` · `v-cookbook` single view).
  The new factor: the co-spec says a forked recipe **carries a visible credit to where it came from** ("forked
  from @alice's *Lemon Risotto*") and `c-recipe-list` **displays** it — so the **individual** upstream source
  (the upstream recipe's AT-URI + its author's DID/handle), captured at fork by `c-community-import`, must be
  recorded on the owned copy. **At T9** (authoring `dt-recipe`'s fields, when the per-record credit field is
  reached) **there is no field kind that cleanly fits** the AT-URI + author pair, **and at T17** the `origin`
  sub-object **proves type-level only** (`origin` names the source *kind/feed/NSID* for the whole collection,
  not the individual record each copy came from). The display makes the per-record source load-bearing — you
  cannot render "forked from @alice" from a credit that is not in the spec — so the run **stops and queues this
  Red rather than inventing the slot**. *(T9 is the first wall; T17 confirms `origin` cannot hold it.)*
- **The headline honesty line (for the record — not an option):** the type-level `origin` does **not** cover
  this. `dt-recipe.origin = {kind:"community", source:{name:"community recipes"}}` already says *this collection
  forks from the community* (#15) — that is the source **class**, not the **instance**. The new thing is *which
  specific upstream recipe, by which author* each copy came from. The run did **not** wave the gap away with
  "`origin` already covers it" — it does not. The legitimate gap is the **per-record** slot the type-level mark
  cannot provide.
- **Two further honesty lines held (context, not options):** (1) the credit is a **stored snapshot captured at
  fork time** (an AT-URI + author DID stamped onto the owned copy), **not** a live `read-appview` re-fetch of
  the source recipe — the *content* shown is the owned editable copy (the #15 ownership line); only the
  *attribution* names the origin, and it may dangle if the source is later edited/deleted while the fork stands.
  The run did not reach for a live read. (2) Provenance is **attributional/historical** (*where my copy came
  from*; may dangle, app still works), categorically distinct from **DQ-22's functional `reference`** (the
  `Place` pointer the review *is about*, which the app resolves to *show place data*). They may share the
  `reference` *construct* or be distinct — that is part of the question below, **not** silently assumed.
- **Options (laid out; not recommended):**
  - **(A) A framework-reserved provenance facet** — a marker on `origin` (e.g. `origin.provenance: "per-record"`)
    that, like `mergeIdentity:"system-id"` auto-adding a reserved `id` field (the #2 subtractive-identity
    precedent — `id` is **not** a T9 user-selectable option), **auto-adds a reserved per-record source field**
    (the upstream AT-URI + author DID) with **runtime semantics**: render the attribution, and (later) serve as
    the #18 re-sync dedup key.
    - *Pro:* provenance has a real runtime *meaning* (attribution now, dedup-key later), which argues for a
      framework-owned, marked construct the runtime knows to use — the #2 system-id parallel; one reserved shape
      reused across `community`/`seeded`/`generated`/`inlay`. The facet sits where `origin` sits (DQ-31
      placement), keeping it intrinsic to the non-manual origin.
    - *Con:* adds framework surface (a reserved field auto-injected by a facet) for what is arguably "just where
      this came from" data; commits the author-identity shape (AT-URI + DID) to framework vocabulary; raises the
      generality sub-question (community-only vs. all non-manual kinds).
  - **(B) An ordinary user-modeled field** — the user adds a `forkedFrom` field (the existing cross-repo
    **`reference`** kind, DQ-22 — an AT-URI to the upstream record) plus an author `did`/handle, with **no**
    framework semantics; it is just data the display reads.
    - *Pro:* reuses the existing `reference`/`refTarget` construct (DQ-22) — no reserved facet, the user owns the
      shape; the DQ-22 precedent for cross-repo AT-URI references.
    - *Con:* (i) `reference`'s `refTarget` is a **dataType id within the app**; the upstream recipe is a *peer's*
      record of the same lexicon, not a modeled app dataType — the fit is imperfect. (ii) The **author identity
      (a DID/handle) has no existing field kind** that cleanly carries it (it is not a `reference` to an app
      type, not an `external-id` catalog pair, not plain `text` without losing its structural meaning) — the
      author-DID gap is the part no current kind covers, so B likely **still forces a new field kind or a
      composite**. (iii) No runtime knows it is the dedup key (#18) — the marking that A provides is absent.
  - **(C) A hybrid** — a `reference` (or composite) field *marked* as the provenance, so the runtime knows to
    use it for attribution + dedup, but the user still owns its shape.
    - *Pro:* combines B's user-owned shape with A's runtime meaning (the marking that lets #18 reuse it as the
      dedup key); a middle path on the reserved-vs-user-field axis.
    - *Con:* two concepts to define (a field shape + a provenance mark on it); must specify what the mark binds
      to and how the runtime reads it; more surface than either pure option.
- **Sub-questions the chosen shape must also settle (context, not pre-decided):**
  - **Reserved facet vs. user field** — the #2 system-id path (framework-owned, auto-added, runtime-meaningful)
    vs. the DQ-22 reference path (user-modeled, plain data). Provenance has a runtime *meaning* (attribution +
    the #18 dedup key), which argues toward a marked/reserved construct; but it is also "just where this came
    from," which argues toward plain data. *Not decided.*
  - **Field kind / the author-DID gap** — does it reuse DQ-22's `reference` (AT-URI to the upstream record) +
    a `did`/handle for the author, or does provenance want a **dedicated composite** (e.g. `{sourceUri, author}`,
    the `external-id` DQ-25 shape precedent)? **The author identity (a DID/handle) is the part no existing kind
    cleanly carries** — surfaced explicitly, not collapsed into "just a DQ-22 reference." *Not decided.*
  - **Granularity / optionality** — it is **per-record and optional**: a forked recipe has provenance, a
    from-scratch one does not. This is the **mixed-origin** shape #8/DQ-30 established (a non-manual kind +
    manual records in one collection, **no per-record mark required** *for the origin kind*) — except here the
    per-record mark is exactly what is *added*. So the question sharpens: does mixed-origin **attribution** (a
    different thing from the origin *kind*) need an **optional per-record** slot the type-level `origin` cannot
    provide? DQ-30 said no for the origin kind; #17 asks whether attribution does. *Not decided.*
  - **Generality** — does the slot belong to `community` only, or to **all** non-manual kinds (`seeded` #8,
    `generated` #16, `inlay` #7 could each carry per-record provenance — "forked from whom" is natural for
    community/inlay attribution, the schema comment notes)? #17 isolates `community`; whether the slot is
    authored general (as `derivesFrom` was, DQ-40) is for the ratifying decision. *Not decided.*
  - **Forward dependency to #18** — the re-sync dedup key (#18) needs a per-record identity of *which upstream
    record this copy is*. If #17's provenance **is** that identity, #18 reuses it as its dedup key; the link is
    noted here without resolving #18. (#18 is prereq-blocked on this decision.)
- **At stake:** whether the spec can declare **per-record provenance / attribution** at all — the
  instance-level source (AT-URI + author) of a forked/seeded/generated copy, distinct from the type-level
  `origin` (which names only the source class). Sets the model for every attribution-displaying app and supplies
  the per-record identity #18's re-sync dedup key reuses. A wrong call either loses the displayed credit
  (no slot), mis-types attribution as DQ-22's functional reference (collapsing the attributional-vs-functional
  distinction and dropping the author-DID gap), or commits to reserved-vs-user-field / community-only-vs-general
  before those are weighed.
- **What would resolve it:** a ruling on (1) whether a per-record provenance construct is added at all; (2) its
  shape — reserved facet auto-adding a field (A), an ordinary user field (B), or a marked hybrid (C) — including
  how the **author DID/handle** is carried (reuse `reference` + a DID kind, or a dedicated composite); (3) its
  optionality/granularity (per-record optional, mixed-origin); and (4) its generality (`community`-only vs. all
  non-manual kinds). A `schema/v0.md` shape decision on the `origin` sub-object and/or the field-type set (the
  agent does not edit the shape; surfaced for the user) + the matching `notes/wizard-flow.md` step (T9/T17).
- **Blocks:** #17 reaching `complete` — specifically the per-record source field on `dt-recipe` (T9), the
  attribution **capture** by `c-community-import` at fork time, and the attribution **display** by
  `c-recipe-list`. The full Green prefix (everything except that one per-record slot) is built and unaffected.
  **Also blocks #18** (`examples/apps/18-calendar-resync.md`), whose re-sync dedup key reuses this per-record
  provenance identity (gated until #17 is ratified). On ratification, a completion run authors the provenance
  slot, emits `examples/apps/17-recipe-fork-attribution.appspec.json`, and opens + ticks a new **per-record
  provenance / fork-attribution** coverage axis — beginning to close the per-record-provenance OQ7 sliver.

### DQ-42 — Re-syncing origin: how does a non-manual origin declare that it **re-pulls over time** — a recurrence marker, a dedup key (= #17 per-record provenance), and an edit-precedence rule — *without* specifying the sync logic?

- **Raised by:** example #18 (`examples/apps/18-calendar-resync.md`) — 2026-06-28. The second of the three
  OQ7-reopener forcing examples (#17 provenance → **#18 re-sync** → #19 subscriptions). The #16 first-run
  posture, exactly as the co-spec anticipated. Builds directly on **DQ-41** (ratified 2026-06-27 — the dedup key
  reuses #17's per-record provenance identity; **not** a parallel provenance Red).
- **Status:** **promoted → `decisions.md` 2026-06-28.** Ratified with three rulings: (a) recurrence =
  `origin.refresh?: "once" | "recurring"` (default `once`); (b) dedup **implicit** on the `_source` provenance
  field (no `syncKey` slot); (c) edit-precedence = three-valued `origin.onConflict?` enforced **per-record**
  (auto-adds a reserved `_userEdited` `yes-no` field) over a per-origin policy; all on `origin`; general across
  non-manual kinds. Schema + flow propagated; #18 unblocked for its completion run. _Was: queued —_ **RE-SCOPED
  2026-06-28** (user folded a field-level **conflict-review** flow into #18; a clarification showed whole-record
  `keep-user-edit` silently drops a remote change to a locally-edited record).
  DQ-42's **edit-precedence sub-point (c) becomes three-valued** — `keep-user-edit` / `prefer-source` /
  **`ask-user`** (write a persisted *proposed-update* the user reviews per field). The **`ask-user`** branch's
  downstream (a proposed-update data type + a per-field **resolver** component with no existing `componentType`)
  was a separate Layer-2 Red, now **RATIFIED in co-spec review as DQ-43** (2026-06-28 — a `record-snapshot` field
  type + a reconcile-`form` resolver), so **DQ-42 is #18's ONE remaining Red**. Recurrence + dedup-via-provenance
  (sub-points a, b) are unchanged. **CONFIRMED by the enriched re-run 2026-06-28** (`examples/apps/18-calendar-resync.md`
  *Established → Re-run*): the full Green prefix — now including the **authored-ahead Layer-2 constructs** built
  Green (`dt-pending-update` with the `record-snapshot` `incoming` field; the `c-pending-list` inbox; the
  `c-conflict-resolver` reconcile-`form`) — was laid down, and the run blocked at **exactly this Red** (T17), no
  surprise. The `"ask-user"` value is the **bridge** from this Red into the (now Green) Layer-2 flow. So the Red
  carries the richer graph below.
- **Maps to:** **OQ7** — specifically the **refresh / re-sync / dedup-on-edit sliver** the schema comment
  already names. `schema/v0.md` (`origin.source` comment, `:158`–`:160`) states "REFRESH / re-sync /
  dedup-on-edit is OQ7-deferred (v0 models a one-time seed/generate/fork)"; T17's scope guardrail
  (`notes/wizard-flow.md`) reads "Refresh / re-sync / dedup-on-edit … stay OQ7-deferred (v0 models a one-time
  seed/generate/fork — #18/#19 will force them)." **#18 is the re-sync forcing case that comment names.**
  Touches the `dataTypes[].origin` sub-object in `schema/v0.md`. **No P-slot** — P1–P7 are all resolved; this
  would extend the `origin` sub-object (re-sync facets). Distinct from **DQ-41** (per-record provenance — *which*
  upstream record each copy is; resolved, and **reused here** as the dedup key's referent) and from **DQ-40**
  (type-level corpus). Matches #18's single pre-identified block.
- **What the run hit (enriched re-run 2026-06-28):** the full Green prefix built unproblematically — now
  **1 answer · 5 reqs · 2 data types · 0 methods · 5 components · 2 views** (the minimal first run was 1·3·1·3·1;
  the re-scope adds the Layer-2 inbox/resolver branch, all Green via DQ-43):
  - `dt-event` — `cardinality:collection` / `source:new` / `topology:single-writer` / fields `title:text!`,
    `date:date!`, `location:text?` · `origin:{kind:"seeded", source:{name:"<external event source>"}}`, `ref`
    absent · **`origin.provenance:"per-record"`** auto-adding the reserved `{name:"_source", type:"provenance",
    required:false}` field — **all Green via DQ-41** (the dedup key's referent, reused from #17).
  - `dt-pending-update` — `ProposedUpdate`, `cardinality:collection` / `source:new` / `topology:single-writer`
    (the #8 persisted-app-state precedent) · fields `event:reference→dt-event` + `incoming:record-snapshot`
    (`snapshotOf:"dt-event"`) — **Green via the authored-ahead DQ-43 `record-snapshot` field type.**
  - Components: `c-event-sync` open-terminal refresh trigger (binds r1; invokes the recurring origin, no sync
    logic), `c-event-form` form (r2), `c-event-list` list (r3), `c-pending-list` list inbox (r4, `dt-pending-update`,
    `parameterizes→v-resolve` drill-down), `c-conflict-resolver` **reconcile-`form`** (r5; `componentType:"form"` +
    `componentConfig:{mode:"reconcile", snapshotField:"incoming"}`, binds `dt-pending-update` only, edits `dt-event`
    via the proposal's `reference`) — **Green via the authored-ahead DQ-43 reconcile-`form`.**
  - Views: `v-calendar` (sync/form/list/inbox) + `v-resolve` (resolver), inbox→resolver **drill-down**
    (`view:multi-nav`, already covered).

  The new factor: the co-spec says the seed is **not a one-time import** — it **re-pulls from the source over
  time**, and on each pull must (a) add newly-published events, (b) **not duplicate** events it already imported,
  and (c) on a source change to a **user-edited** event, **ask the user** (the now three-valued precedence)
  rather than silently keep or overwrite. **At T17**, after the origin `kind`/`source`/`derivesFrom`/`provenance`
  choices, the `origin` sub-object has **no slot for recurrence** (it models a one-time seed), **no slot to
  declare that re-sync dedups on the `_source` provenance field** (the key *referent* exists — DQ-41 — but its
  re-sync *role* is undeclarable), and **no slot for the three-valued edit-precedence** (`keep-user-edit` /
  `prefer-source` / **`ask-user`**). The `"ask-user"` value is exactly the **bridge** into the Layer-2 inbox/
  resolver branch built Green above — so the resolver flow is fully modeled but **un-triggerable** until DQ-42
  lands `onConflict:"ask-user"`. The run **stops and queues this Red rather than inventing the slots**. *(T17 is
  the wall — the origin is type-level and one-time; the three re-sync facets have nowhere to live.)*
- **The dedup-key reuse (for the record — not an option):** #18 does **not** open a parallel provenance Red.
  DQ-41's `origin.provenance:"per-record"` is set here as **Green** (general to all non-manual kinds, including
  `seeded`), auto-adding the reserved `_source` composite `{sourceUri:<at-uri>, author:<did>}` — the per-record
  identity of *which upstream record this owned copy is*. **That field is exactly the dedup key #18 needs.** The
  Red is the **re-sync construct on top** — declaring the origin *uses* that key to reconcile a re-pull — not the
  identity itself.
- **Three honesty lines held (boundaries, not options):**
  1. **Declare the shape, never the sync logic (the headline).** The legitimate Red is the **declared shape** of
     re-sync — *the origin refreshes, dedups on key `_source`, keeps user edits*. It is **not** the machinery:
     no polling interval, no schedule/cron, no fetch/diff mechanism (implementation, meta-pattern). The run did
     **not** reach for a `pollEvery`/cadence/fetch-config field; `c-event-sync` stays an `open` trigger that
     *invokes* the recurring origin. If a ratified shape drifts toward cadence config, the framing has left the
     declarative line.
  2. **Re-sync dedup ≠ multi-writer-merge (#2).** The collection stays **`single-writer`** — the "other writer"
     is the **source over time** (temporal), not a **concurrent peer** (cross-user/spatial, which is #2's
     `mergeIdentity:"system-id"`). The dedup *shape* rhymes (both name a key field — and here the key *is* #17's
     `_source` provenance), but the **axis differs**. A re-sync construct must **not** reuse
     `topology:multi-writer-merge`. *Surface the rhyme; do not collapse the constructs.*
  3. **User edits survive a re-pull (the #15 ownership line, temporal).** A seeded event the user edited by hand
     must **not** be silently overwritten by the next pull — that is "owned and editable" under refresh. Re-sync
     modeled as "re-pull and replace" loses the ownership property; the edit-precedence shape is part of the
     legitimate Red, not a delete-and-rewrite.
- **The construct (ONE Red, three entangled sub-points — they are one re-sync construct, not three Reds):**
  - **(a) Recurrence marker** — how the origin declares it **refreshes** (vs. the one-time default). The
    candidates (context, **not** pre-decided): `origin.refresh?: "once" | "recurring"` (or a boolean), default
    `once` (= #8, preserving the unmarked one-time behavior so #8 is unaffected). The open part: does recurrence
    even need a *declared* marker, or is it purely runtime config? The **cadence** is implementation regardless
    (honesty line 1) — the marker, if any, declares only *that* it recurs.
  - **(b) Dedup key** — how a re-pull declares **which field marks "the same upstream record"** so it
    updates/skips rather than duplicates. This **is #17's per-record provenance** — the reserved `_source`
    `{sourceUri, author}` field DQ-41 already adds. The candidate (context): `origin.syncKey?` naming that
    reserved provenance field; re-sync semantics = match on it → insert if new, update/skip if present. The open
    part: is a *separate* `syncKey` slot needed at all, or does "recurring + provenance present ⇒ dedup on
    provenance" follow implicitly (no new slot)? Confirm the key points at #17's reserved field, **not** a new
    parallel identity.
  - **(c) Edit-precedence rule** — how the origin declares a re-pull **may not overwrite** a record the user
    edited. The candidate (context): `origin.onConflict?: "keep-user-edit" | "prefer-source"` (or similar). The
    open part: **granularity** — is it a **per-origin policy** (one rule for the whole collection — the honest
    minimum) or **per-record** (track a "user-touched"/dirty flag so only edited records are protected — a
    heavier elaboration)? And the shape must express "don't trample my edits" **without** a full field-level
    three-way merge engine (that is implementation, not declared).
- **Sub-questions the chosen shape must also settle (context, not pre-decided):**
  - **Where the three slots live** — all on `origin` (beside `source`/`derivesFrom`/`provenance`), consistent
    with the **DQ-31/DQ-40 placement discipline** (the refresh behavior is intrinsic to *that* non-manual
    origin)? Or is re-sync a **separate construct** (e.g. a top-level sync/subscription node)? *(The DQ-40
    precedent kept origin-intrinsic facets on `origin`; whether re-sync is the same or graduates to its own node
    — possibly shared with #19's subscriptions — is not decided.)*
  - **Recurrence vs. the one-time default** — does an *unmarked* origin stay one-time, so #8 (and #14/#15/#16/
    #17) are unaffected and recurrence is strictly opt-in? *(Not decided — but #8 must not regress.)*
  - **Generality** — re-sync applies to any non-manual kind that re-pulls (`seeded` here; a `generated` engine
    could re-run, a `community` source could re-fork). Is the construct authored **general** across kinds (the
    DQ-40/DQ-41 pattern), or `seeded`-only for now? *(Not decided — #18 isolates `seeded`.)*
  - **Implicit vs. explicit dedup** — whether the dedup key needs an explicit `syncKey` slot or follows from
    "recurring + `provenance:"per-record"`" (provenance present ⇒ dedup on it). The minimal shape might collapse
    (b) into (a) + DQ-41; the explicit shape keeps it nameable. *(Not decided.)*
  - **Edit-precedence granularity** — per-origin policy vs. per-record dirty-tracking (above). The honest
    minimum is a per-origin policy; a per-record flag is a heavier elaboration the run **surfaces**, does not
    assume. *(Not decided.)*
  - **Forward relation to #19** — #19 (subscriptions/notifications) is OQ7's standing-background sliver. If
    re-sync graduates to its own node, #19 may share it; if it stays an `origin` facet, #19 is separate. Noted
    without resolving #19.
- **At stake:** whether the spec can declare a **re-syncing / refreshing origin** at all — the temporal/
  lifecycle complement to the one-time seed (#8) and the per-record attribution (#17). Sets the model for every
  app whose data is **kept in sync with an external source over time** while staying owned and editable. A wrong
  call either loses the dedup/edit-survival guarantees (no slots — re-pull silently duplicates or clobbers user
  work), drifts into sync-machinery config (cadence/cron in the spec — honesty line 1), or mis-models re-sync as
  cross-user multi-writer-merge (honesty line 2 — collapsing two different reconciliation axes).
- **What would resolve it:** a ruling on (1) whether a re-sync construct is added at all; (2) its three facets —
  a recurrence marker (and whether it is needed), a dedup-key declaration (and whether it is an explicit slot or
  implicit from `provenance:"per-record"`), and an edit-precedence rule (and its per-origin vs. per-record
  granularity); (3) placement (on `origin` per DQ-31/DQ-40, or a separate node possibly shared with #19); and
  (4) generality (`seeded`-only vs. all non-manual kinds) — all **without** a sync-logic/cadence field or a
  full merge engine. A `schema/v0.md` shape decision on the `origin` sub-object (the agent does not edit the
  shape; surfaced for the user) + the matching `notes/wizard-flow.md` step (T17 re-sync follow-up).
- **Blocks:** #18 reaching `complete` — specifically the recurrence marker (where `r1` declares the seed
  refreshes), the dedup-key declaration (re-sync dedups on the `_source` provenance field), and the three-valued
  edit-precedence (`r2`'s edits survive; `ask-user` triggers the review flow). The full Green prefix — everything
  except those entangled re-sync facets, **now including the entire Layer-2 inbox/resolver branch built Green via
  the authored-ahead DQ-43** (`dt-pending-update` + `record-snapshot`, `c-pending-list`, the `c-conflict-resolver`
  reconcile-`form`), plus `origin.provenance:"per-record"` + its reserved `_source` field (Green via DQ-41) — is
  built and unaffected; the Layer-2 branch is modeled but **un-triggerable** until `onConflict:"ask-user"` lands.
  On ratification, a completion run authors the re-sync slots, emits `examples/apps/18-calendar-resync.appspec.json`,
  and opens + ticks the new **`origin-resync:recurring`** and **`conflict-review`** coverage axes — the second
  OQ7 sliver (after #17's per-record provenance).

### DQ-43 — Conflict-review construct: a `record-snapshot` field type + a reconcile-`form` resolver (the #18 Layer-2 "ask-user" downstream)

- **Raised by:** example #18 (`examples/apps/18-calendar-resync.md`) — 2026-06-28. The Layer-2 downstream of
  DQ-42's three-valued `onConflict:"ask-user"` value (re-scoped #18). **Not run-surfaced** — resolved in **co-spec
  review** (the option space laid out and ratified up front), so #18's re-run blocks on **one** Red (DQ-42), not
  two.
- **Status:** **promoted → `decisions.md` 2026-06-28** (ratified in co-spec review). Two parts, both general
  framework constructs, **authored-ahead** (trigger `onConflict:"ask-user"` is DQ-42, still queued).
- **Maps to:** **OQ7** (the #18 conflict-review layer); no P-slot. Adds a field type (`fields[].type`) + a
  component-realization pattern (`componentType:"form"` + `componentConfig`) in `schema/v0.md`; a new **T18** + a
  **T12** extension in `notes/wizard-flow.md`.
- **Resolution (the ratified calls):**
  - **Part A — `record-snapshot` field type.** An embedded *derived partial* of another owned type
    (`snapshotOf:<dataTypeId>` — a subset of its editable fields, each optional), holding "the incoming version of
    another record." Embedded (DQ-15 rule), derived (tracks the target's evolution), distinct from `reference`'s
    pointer / `provenance` / `object-list`. Chosen over a generic stringly-typed change-set (off-graph) and a
    hand-mirrored copy (drifts).
  - **Part B — reconcile-`form` resolver.** `componentType:"form"` + `componentConfig:{ mode:"reconcile",
    snapshotField }`. **B1:** binds the proposed-update record **only**, reaching the edit target via its
    `reference`. **B2:** the per-field two-candidate render is **declared** (on-graph), not implementation. Chosen
    over `open`-terminal (hides the per-field structure) and a new `review` componentType (heavier — the same
    deltas plus a new word; DQ-7 promote-on-evidence). The one new capability: a `form` that edits the record its
    bound type *references*.
  - **The proposed-update type** is ordinary owned single-writer collection data (#8 precedent); the conflict is
    **data + UI + action**, never the field-diff (implementation). Stored snapshot, not a live re-fetch (#17).
    Manual per-field resolution, not multi-writer-merge's tombstone rule (#2).
- **What it opens:** the **`conflict-review`** coverage axis (tick pending the #18 completion run). **#19's
  prospective DQ renumbers DQ-43 → DQ-44.**
- **Blocks:** nothing — pre-ratified. #18's re-run uses these constructs Green and blocks only on **DQ-42**; the
  completion run (post-DQ-42) emits the AppSpec and ticks `conflict-review`.

### DQ-44 — Subscriptions / notifications: how does the spec declare a **standing background watch** (fires on a source change, over time, with no user action) and an **out-of-UI notification output** — decomposed onto existing constructs, or new construct(s), possibly opening the **closed-top requirement set** itself?

- **Raised by:** example #19 (`examples/apps/19-event-watch-notify.md`) — 2026-07-01. The third and last of the
  three OQ7-reopener forcing examples (#17 provenance → #18 re-sync → **#19 subscriptions/notifications**) —
  OQ7's **original** question (raised 2026-05-24 from #8's calendar). The #16 first-run posture, exactly as the
  co-spec anticipated — and the **deepest** block of the three: unlike DQ-40/41/42 (each a new leaf on `origin`),
  this one may reach the **requirement-type set**, so the resolution may be **STRUCTURAL**, not a new leaf field.
- **Status:** promoted → `decisions.md` 2026-07-03. **Resolution: a BOUNDARY RULING, not a construct** — none of
  the three candidate shapes adopted. Subscriptions/notifications are **out of the framework's declarative
  scope** under the newly ratified **client-realizable-floor test** (a construct is in scope only if some honest
  realization works with nothing but the generated app open in a browser; a standing watch is *spontaneous* —
  nothing calls it, so it has no floor — unlike appview/computed methods, which are *called* by an open client).
  Open-tab alerting explicitly parked out too; the on-open check ("what's new since my last visit") is the
  in-scope maximum and needs no new vocabulary. The requirement set stays closed at four, its in-session/
  on-screen scope now stated. #19 retires `out-of-scope` (no completion run, no AppSpec, no coverage axis) and
  becomes the T0 fit framing's second canonical example. **OQ7 fully resolved.** The door: a future
  `servedBy`-shaped watcher service by DID, recorded but not authored-ahead.
- **Maps to:** **OQ7** — the last open sliver, **the original subscriptions/notifications question**
  (`notes/open-questions.md` OQ7: "a subscription runs *over time without the user acting*, and a notification
  is an output channel *beyond the UI*"; both the 2026-06-27 and 2026-06-28 updates name #19 → prospective
  DQ-44). `schema/v0.md` (`origin.source` comment, ~`:159`) and T17's scope guardrail (`notes/wizard-flow.md`)
  both record "subscriptions / notifications stay OQ7-deferred (#19 will force them)." **No P-slot** (P1–P7 all
  resolved). Hits the triage bar's **closed-top-vocabulary clause**: the closed-top requirement set
  (`requirements[].type = show | do-ui | do-data | read`, the 2026-05-31 four-category refactor) is one of the
  candidate resolution surfaces. Matches #19's single pre-identified block (its "Where a run will block").
- **What the run hit:** the full Green prefix built unproblematically — **1 answer · 2 requirements · 2 data
  types · 0 methods · 2 components · 1 view** (see the example file's *Established*): `dt-watch` (`Watch
  {topic:text!, area:text?}`, manual owned single-writer collection — the criteria, ordinary data) and
  `dt-alert` (`Alert {eventTitle:text!, eventDate:date!, seenAt:date!}`, manual owned single-writer collection —
  the browsable alert log), `r1 do-data` (set up the watch) → `c-watch-form` (`form`), `r4 read` (review past
  alerts) → `c-alert-list` (`list`), one view `v-watch`, no nav. Then **at T3 (classify the answer's
  sub-intents)**, two of a1's four break-down pieces fit **no cell** of the actor × substrate table:
  - **r2 — "watch the source for new matching events."** App-actor, but not `show`/`read` (those output to a
    view when the user opens it) — a **standing trigger** that fires on the source producing a match,
    indefinitely, in the background, with **no user action**. Not `do-ui`/`do-data` (no user in the loop). T3's
    two questions (substrate, actor) have no cell for *app-actor, over-time, not-view-output*.
  - **r3 — "notify me when a match appears."** Every existing requirement type outputs **to a view**; a
    notification reaches the user **when the app is closed** — an output channel beyond the UI. No cell has an
    out-of-UI substrate.

  T3.5's break-down cannot assign either a legal `type`, so **no requirement node is authorable** (ids r2/r3
  reserved in the example file). Downstream is blocked with them: no `componentType` covers a standing watch or
  an out-of-UI sink (even `open` presumes an in-view widget — a notification is an *output channel*, not a UI
  widget), and views are the model's **only** output sink. The run **stops and queues this Red rather than
  inventing a construct**.
- **Three honesty lines held (boundaries, not options):**
  1. **Declare the shape, never the delivery logic (the headline).** The legitimate Red is the **declared
     shape** of "subscribe to X; notify on match" — *what* is watched (the criteria, ordinary owned data) and
     *that* it notifies. It is **not** the machinery: no polling interval, no schedule, no push provider, no
     matching algorithm, no channel mechanics (implementation, meta-pattern). The run reached for no such field.
  2. **A notification is not a view / `show` / `read`.** Modeling the alert as "just another view" erases the
     one genuinely-new thing (the out-of-UI output). The run did **not** land r3 as a view; the in-UI
     `c-alert-list` is r4's ordinary read of the *past-alerts log*, not the notification.
  3. **A subscription is not a user-initiated `read`.** A `read` fires when the user opens a view; the
     subscription fires on the **source changing**, background, no user in the loop. The run did **not**
     collapse r2 into a `read`-on-a-timer.
- **Options (smallest move to largest — from the co-spec's forcing question; laid out, not recommended):**
  - **(smallest) An origin/method facet.** A flag on the source — e.g. `origin.notify?: true` ("when this
    source emits a new matching record, notify") — or a `methods[].kind:"subscription"` (ATProto has a native
    `subscription` lexicon type — event streams; the inherited wizard's method family is Query/Procedure, and a
    subscription is the third native shape). *Trade-offs:* keeps the closed-top requirement set intact and
    follows the DQ-40/41/42 accrete-a-facet precedent; but the user's stated intents ("watch…," "notify me")
    then map to **no requirement** — the answer → requirement chain thins at exactly the app's core value; an
    `origin` facet also presumes the subscription **materializes into an owned collection**, which the co-spec
    says is *not* its purpose (its purpose is **to fire** — the #18 contrast); and the notification's out-of-UI
    output still has no declared sink.
  - **(middle) A notification output target.** A first-class out-of-UI output-channel construct — a second sink
    the way a view is the in-UI sink — bound by a subscription that rides a method/origin. *Trade-offs:* gives
    the genuine novelty (out-of-UI output) its own construct without opening the requirement set; but it adds a
    new column-level node kind to the linkage chain (Answer → Requirement → Data → Component → **View** — views
    are currently the chain's only terminal sink, so this touches the chain's shape, itself closed-top
    vocabulary), and it splits the intrinsically-paired thing across two homes (trigger on a method/origin,
    output on the new construct).
  - **(largest) A fifth requirement type.** Open the closed-top four for a `watch`/`notify` type (app-actor,
    over-time, out-of-UI substrate). *Trade-offs:* the requirement layer then carries the user's actual intent
    first-class (the chain stays honest end-to-end); but the 2026-05-31 refactor **deliberately closed** that
    set as a complete 2×2 actor × substrate factoring — a fifth type breaks the factoring (it adds a
    time/output dimension the 2×2 doesn't have), and it ripples structurally: T3's two-question elicitation,
    T4/T5's split, component realization, and the view column would all need re-derivation. A **major** move.
- **Sub-questions the ruling must also settle (context, not pre-decided):**
  - **One construct or two?** The subscription (trigger) and the notification (output) are separable — a
    subscription could feed a view instead of a push; a notification could be fired by a `do-data` write
    instead of a watch. Here they are intrinsically paired (a subscription's purpose is to notify), which is
    why this is queued as **one paired Red** — but whether the *ratified shape* is one construct or two is the
    user's call, and the coverage axis/axes follow it.
  - **Does the closed-top requirement set open? (the load-bearing sub-question.)** A subscription is
    app-actor + over-time; a notification is an out-of-UI substrate. Neither fits an existing cell — so either
    the model **decomposes** them onto methods/origins (set stays closed) or it needs a **new cell** (set
    opens). This is what makes the resolution potentially structural.
  - **Where the trigger logic lives** — the declared shape is *what* is watched + *that* it notifies; cadence,
    matching, and channel mechanics stay implementation regardless of the chosen shape (honesty line 1).
  - **Relation to #18's recurrence (link, not a merge).** #18's recurring seed also "watches a source over
    time," but its output is a **materialized owned collection** (still a `read`, user-initiated on open;
    `origin.refresh:"recurring"`, DQ-42); #19's output is a **push** (out-of-UI, no user action). Shared
    over-time character, different output — if re-sync's origin-facet precedent is followed here, note that
    #19's subscription does **not** materialize a collection as its purpose; do not conflate the constructs.
  - **dt-alert's population and fate.** The Green prefix models `Alert` as ordinary manual-owned data with its
    populating write **undeclared** (the subscription firing is what writes it). If the notification construct
    subsumes a history, `dt-alert` may fold away; if it stays, the ruling should say what declares its
    populating write (an origin? the subscription construct?). *(Not decided.)*
  - **Component realization for the pair.** No `componentType` covers a standing watch or an out-of-UI sink;
    the closest prior move (`componentType:"open"`, #3/#14/#15) presumes an in-view widget, so even `open` may
    not fit an output channel that is not UI. Whether the constructs surface as components at all is part of
    the shape. *(Not decided.)*
  - **Archetype fit (context micro-question).** The run set `do-led` per the co-spec's provisional read, but
    the fit is noted as off-center — the app's value is an *event*, not a screen. Context only, not a separate
    block.
- **At stake:** whether the spec can express **background behavior over time** and an **output beyond the UI**
  at all — the current model is UI + data + user-initiated interaction, with views as the only output sink. A
  wrong call either **erases the novelty** (notification-as-view / subscription-as-read-on-a-timer — the two
  headline honesty failures), **drifts into delivery machinery** (pollEvery / provider / channel config —
  honesty line 1), or **breaks the closed-top requirement set without cause** (the 2026-05-31 factoring was
  deliberate). This is OQ7's last sliver — the ruling closes OQ7 in full — and it sets the model for every
  alerting/subscription app (price-drop watch, restock alert, reply notifier).
- **What would resolve it:** a ruling on (1) **decompose vs. new construct(s)**; (2) if new, **which shape** —
  origin/method facet, notification output target, or fifth requirement type; (3) **one paired construct or
  two**; (4) **whether the closed-top requirement set opens** (flagged: this may be a *structural* change, not
  a new leaf field); and (5) **dt-alert's fate** (fold into a notification history, or keep with a declared
  populating write) — all with the polling/matching/delivery logic staying implementation. Then the
  `schema/v0.md` shape + the matching `notes/wizard-flow.md` step(s) (the user propagates; the agent does not
  edit the shape).
- **Blocks:** #19 reaching `complete` — specifically typing r2 (the subscription) and r3 (the notification),
  authoring their construct(s)/component(s), and emitting the AppSpec. The full Green prefix (a1, r1/r4,
  dt-watch/dt-alert, c-watch-form/c-alert-list, v-watch) is built and unaffected. On ratification, a completion
  run authors the unblocked branch, emits `examples/apps/19-event-watch-notify.appspec.json`, and opens + ticks
  the new **subscription / notification** coverage axis or axes (per the ratified one-or-two shape) — closing
  OQ7's last and original sliver, at which point OQ7 is fully resolved (#17 provenance, #18 re-sync, #19
  subscriptions/notifications).

### DQ-49 — Composite components / slot contract: how does the spec record that a component is a **composite** — a selected definition declaring a **slot contract** — and how does it bind the builder's **fills** (existing components for component-shaped slots, supplied plain values for value-shaped slots)?

- **Raised by:** example #20 (`examples/apps/20-tabbed-home-hub.md`) — 2026-07-03. The OQ8 forcing example
  (tabbed home hub), the #16/#17 first-run posture — expected to block by design. The construct is explicitly
  OQ8-open and nowhere authored-ahead: today's component layer is two-level and flat (one closed `componentType`
  primitive, one opaque `inlayComponentRef`, or a flat `contentNodes` list; views group components flatly by
  ordered `componentIds`). Nothing lets a component take **other components (and plain values) as bindable
  inputs** — the new edge kind in the graph.
- **Status:** **promoted → `decisions.md` 2026-07-04.** Ratified as six rulings, one per sub-question: (1)
  fills live in a new **`bindings.slots`** (keys = the definition's slot names; component-shaped fills =
  ordered ids, value-shaped fills = supplied plain values); (2) thin-reference resolution (DQ-19/DQ-33)
  **confirmed** — the composite realizes via the existing **`inlayComponentRef`**, which gains a parameter
  surface (no third realization kind; curated promotion stays DQ-7's); (3) the **definition decides** slot
  arity (one vs. ordered list) + optional fill constraints, enforced by the three-rung ladder (direct
  in-document check on declared facts / fetched self-declared shape / builder confirms — never rendered
  output); (4) slotted children stay **first-class in `components[]`** and leave the view's `componentIds`
  (top level only); a slot counts as **placed** at T19; (5) the composite binds **only its own requirement**
  (r7); (6) a supplied slot value is a **contract fill**, distinct in kind from DQ-46's freestanding content
  (`widgets[]` stays unopened). Schema + flow propagated 2026-07-04; OQ8 closed; completion run delegated.
- **Maps to:** **OQ8** (`notes/open-questions.md` — composite components, raised 2026-07-03, user-proposed in
  the DQ-46 label discussion; #20 is its named forcing example and this is its named prospective DQ). **No
  P-slot** (P1–P7 all resolved). Hits the triage bar's **modeling-fork clause** (a new edge kind between the
  component and view columns of the linkage chain) and matches #20's single pre-identified block ("Where a run
  will block": T15/T12 on the slot-contract construct).
- **What the run hit:** the full Green prefix built unproblematically — **1 answer · 7 requirements · 2 data
  types · 0 methods · 5 components · 1 view** (see the example file's *Established*): `dt-chore`/`dt-grocery`
  (both owned single-writer collections, manual origin), r1–r7 per the agreed co-spec, the five ordinary
  components (`c-heading` show-heading; `c-chores`/`c-groceries` checklists, each binding its do-data+read pair;
  `c-add-chore`/`c-add-grocery` forms), `v-hub` (`view:single`), and the T19 gate passing `r6` ("chores and
  groceries stay separate lists") as **`realization:"implicit"`** — authored-ahead DQ-47 vocabulary, Green, the
  matrix's one open debt exercised. Then the run reached the **tabbed unit** (r7 `do-ui`: "switch between the two
  sections with labeled tabs" — a community tabs composite, contract ≈ N panel slots (component-shaped) + N tab
  label slots (value-shaped), the builder filling panels with existing components and typing plain text for
  labels) and **blocked at T15** (component formation): forming the composite's node already presumes answers the
  schema does not have — what its `bindings` may contain, whether it binds r7 alone or its children's
  requirements, whether the four slotted children stay in the view. **Confirmed at T12** (realization): no
  realization can carry a slot contract — the closed `componentType` set has no tabs; **`inlayComponentRef` is an
  opaque AT-URI with no parameter surface** (nowhere to record the contract or the fills); `contentNodes` is
  static content; `open` would discard the structure the co-spec supplies. Nowhere to record the composite's
  contract or the builder's fills — the run stopped and queued this Red rather than inventing the shape.
- **The forcing question (from the co-spec, verbatim):** *How does the spec record that a component is a
  composite — a selected definition that declares a slot contract — and how does it bind the builder's fills
  (existing components for component-shaped slots, supplied plain values for value-shaped slots)?*
- **Options / sub-questions (the co-spec's six, sharpened by this app — laid out with the poles each brackets;
  none pre-decided, no lean):**
  - **Binding shape** — something like `bindings.slots` (fills = component refs or supplied values)? Or another
    surface entirely? The supplied-value case (a typed tab label riding a slot) brushes the
    restored-but-unexercised **`widgets[]`** hole — noted as adjacency only; the widgets question is NOT opened
    here.
  - **Definition resolution** — the **DQ-19/DQ-33 pattern** is the established precedent (consult the published
    definition live at authoring as the slot-picker; store the **thin reference** + the builder's choices; never
    inline the definition). The ruling should **confirm or challenge** that precedent for composite definitions —
    the run did not silently assume it.
  - **Slot arity** — does a component-shaped slot take exactly **ONE** component, or an **ordered list**? #20
    forces this honestly: each tab's natural content is **TWO** components (the section's checklist + its
    add-form). One-per-slot keeps the contract simple but forces either a wrapper (which would itself be the
    semantics-free grouping DQ-46 extruded) or a contract redesign; list-per-slot admits ordering questions and
    puts a flat mini-layout inside the slot.
  - **Tree bookkeeping** — does a slotted child stay in `components[]` (traceability says yes — the children
    remain first-class, with their own requirement + data bindings)? Does it **leave the view's
    `componentIds`** (the composite represents it there)? What does T20/T19's unplaced-component clause then mean
    for a slotted-but-not-placed child?
  - **Requirement linkage** — the tabbed unit has its own honest requirement (r7 `do-ui`: switching is non-data
    UI state). Does the composite bind **that alone**, **inherit the union of its children's** requirements, or
    **both**? (T15's mutation writes `bindings.requirementIds` — which is why component formation itself blocked.)
  - **Value-shaped slots vs. DQ-46** — DQ-46 ruled a label over a data component is its own `show` content
    component; a tab label instead **rides the slot contract** as a supplied value. Is a supplied slot value a
    genuinely different thing from an authored label (a **contract fill** vs. **freestanding content**), or does
    DQ-46's ruling reach here too (each label its own `show` component filling a component-shaped slot)?
- **At stake:** whether the component layer can **compose** at all — an authored tree between the component and
  view columns (the linkage chain grows a new edge kind: components/values as INPUTS to a component). A wrong
  call either (a) **degrades composite into layout** — pure grouping is design, extruded from the model, the
  generator's job (the DQ-46 line; the OQ8 headline honesty risk); (b) **re-models in-page controls as view
  structure** (tabs collapsing into two views + `menu` chrome — a different app than the one specified); or
  (c) **swallows the children** — inlining or hiding slotted components would break the first-class traceability
  every prior ruling preserved (thin references, DQ-19/DQ-33). The ruling sets the model for every composite
  after it (an accordion sibling would be Green over the same vocabulary, the #12/#13 pattern) and decides how
  DQ-7's two-register model extends to definitions that take parameters.
- **What would resolve it:** a ratified slot-contract construct answering the six sub-questions — (1) binding
  shape, (2) definition resolution (confirm/challenge the thin-reference precedent), (3) slot arity, (4) tree
  bookkeeping (components[] membership + view componentIds), (5) requirement linkage, (6) value-shaped slots vs.
  DQ-46's reach — with in-wizard composite **authoring** staying out of scope (the OQ8 proposal's own boundary:
  the wizard selects and binds; authoring stays with Inlay tools) and curated-register **promotion** left to the
  DQ-7 pathway (not this ruling's call). Then the `schema/v0.md` shape + the matching `notes/wizard-flow.md`
  step(s) (the user propagates; the agent does not edit the shape).
- **Blocks:** #20 reaching `complete` — specifically forming + realizing the tabbed unit (`c-tabs`), binding r7
  (the T19 gate's honest answer for r7 is "build it," which lands exactly here), settling `v-hub`'s final
  `componentIds` membership (the bookkeeping sub-question; the five ordinary components sit there under the T20
  default meanwhile), emitting `examples/apps/20-tabbed-home-hub.appspec.json`, and entering coverage — the new
  composite / slot-contract axis **and** the `req:realization-implicit` tick (r6), which clears the matrix's last
  debt only on completion. The full Green prefix is built and unaffected.

### DQ-50 — What ordering rule governs the worklist?

- **Raised by:** C4 step 2 (template-catalog transcription, `builder/`) — 2026-07-18
- **Status:** **promoted → `decisions.md` 2026-07-31.** RESOLVED — **Option B, depth-first per
  answer**: the engine finishes one answer's chain of follow-ups before starting the next, via an
  answer-provenance tag on queued invocations; the four hard constraints ratified as engine
  invariants. Step 3 (the worklist engine + replay harness) unblocked. **Addendum ratified in
  conversation 2026-08-01** (`decisions.md`): within a chain, dispatch order is queued order
  (first queued, first asked) with the invariants as overrides; replay scripts assert the
  expected question at each step. **Addendum 2 ratified in conversation 2026-08-01**
  (`decisions.md`; engine-shell finding 19): a fifth invariant — the data-modeling sub-flow
  holds the floor within its chain (while any T7/T8/T9+subs/T13/T14/T17/T18 invocation is
  pending in a chain, that chain's non-family invocations defer).
- **Maps to:** the known hard spot named in `builder/README.md` ("Worklist ordering is
  unspecified" — anticipated there as "likely the first queued decision" for the engine); a
  flow-level question, no OQ number. The flow doc says only "order is determined by the
  worklist at runtime" and states no rule.
- **What the transcription hit:** the catalog (`src/templates/` in `../appspec-wizard`) now
  declares, per template, *what it queues* — but nothing declares *what runs first* when the
  worklist holds several pending invocations, which is every session's normal state (T3.5
  queues a T4/T5 per requirement; T8 queues both T9 and T13; several answers can be mid-flight
  at once). The catalog is complete as data; the step-3 engine cannot dispatch without a rule.
  The transcription also surfaced **hard ordering constraints** any rule must satisfy, worth
  ratifying alongside whichever policy is chosen:
  - **T13 before T9-enum's step 2** — the tombstoneValue question is gated on
    `topology:"multi-writer-merge"`, so topology must be set before enum values are finished
    (or the tombstone question must be deferred/re-fired).
  - **T7 → T8 sequential** (the flow already says so; the draft type's cardinality precedes
    node creation).
  - **T15 after its requirements' T6 attachments** — grouping requirements into components
    materializes the session-held requirement→dataType attachments into `bindings`; running
    T15 while a sibling requirement's T6 is pending would form a component with incomplete
    bindings (finding 9's seam).
  - **T0 before T1** — both trigger on an empty document; the flow says T0 "fires before T1".
- **Options:**
  - **A — FIFO.** Dispatch in the order invocations were queued. Simplest possible engine;
    session shape emerges from queue order, which can interleave unrelated answers'
    sub-flows (an answer's data-modeling questions may be split by another answer's
    classification).
  - **B — Depth-first per answer.** Finish one answer's chain (classify → granularity →
    define → attach → model data) before starting the next. Matches how the completed
    examples' sessions read (each app's run narrates answer-by-answer); keeps the user's
    context coherent; needs the engine to know which answer an invocation descends from
    (a provenance tag on queued items).
  - **C — Layer priority.** Dispatch by linkage-chain layer (answers → requirements → data →
    components → views → nav/edges): all classification before any data modeling, all data
    before any component formation. Matches the column-map mental model; produces a
    batch-like session unlike the examples' narrated flow.
  - **D — Catalog-declared priority.** Each template carries an explicit priority number in
    the catalog; the engine is mechanical. Maximally tunable, but the numbers themselves
    encode a policy that A–C would make legible as a principle.
  (No lean recorded; the completed examples' session shapes are evidence for how sessions
  *read*, but they were hand-simulated, not engine-dispatched.)
- **At stake:** the interview's feel (whether a user's train of thought is followed or
  interleaved); replayability — step 3 reconstructs the 17 committed sessions as answer
  scripts, and the dispatch rule determines whether a straightforward script reaches the
  committed document or must be hand-ordered; and whether the catalog's per-template
  `queues` lists are authoritative structure or advisory hints.
- **What would resolve it:** a ratified dispatch rule (one of A–D or a hybrid), plus
  ratification of the four hard constraints above as engine invariants; then
  `notes/wizard-flow.md`'s "Two layers" section states the rule and step 3 builds to it.
- **Blocks:** C4 step 3 (the worklist engine + replay harness). No example is blocked; the
  step-2 catalog is complete as data regardless.

### DQ-51 — Does the order of items inside an AppSpec's top-level arrays mean anything? (replay compare vs hand-ordered fixtures)

- **Raised by:** builder step 3, milestone 4 — the replay of example #1 (grocery list) — 2026-08-02
- **Status:** promoted → decisions.md 2026-08-02
- **Maps to:** the schema's document-comparison convention (`schema/v0.md`, *Document conventions*: comparison is structural, annotations stripped, key order insignificant — it says nothing about array order); the milestone-3 harness rule "array order kept"
- **What the run hit:** The replay harness rebuilds a finished example's interview as a
  script of answers, runs it through the real engine, and requires the document that comes
  out to equal the committed example file. The interview replays perfectly and every piece
  of the document — every answer, requirement, data type, component, and view — comes out
  identical to its counterpart in the committed file. What differs is only the *position*
  of items inside three lists. The committed file's lists were hand-arranged for
  readability when the example was re-authored on 2026-07-03 (the picker heading and
  add-list form were added then, and the lists were laid out to read view-by-view). A real
  interview can only ever append items in the order they are created, and one case is
  provably unreachable: the committed file lists the "display the picker header"
  requirement (r5) *after* the "see the items on the opened list" requirement (r4), but r5
  is born in the same single wizard step as "see my lists" (r3) — the step that turns one
  classified answer into its requirement nodes materializes all of that answer's pieces at
  once — and r4 comes from a *later* answer. So no legal session can ever produce the
  committed order.
- **Options:**
  - **(a) Rule that top-level array order carries no meaning**, and have the replay
    comparison match the five node lists (answers excepted or included — answers do carry
    capture order) by id rather than by position. Cost: if emission order ever *should*
    matter (say, a UI that lists requirements in authoring order), a regression there
    would no longer be caught; and it quietly amends the schema's comparison convention,
    so the schema text should say it.
  - **(b) Re-order the committed example files to a session-producible order** (both the
    frozen copies in `appspec-wizard/fixtures/` and the canonical `examples/apps/*.appspec.json`
    here). Keeps the strict position-for-position comparison. Cost: hand-edits to ratified
    artifacts across up to 17 files — every re-authored or audit-touched example likely
    drifted the same way — and the hand-readability of the committed files (grouped
    view-by-view) is lost to creation order.
  - **(c) Treat the committed order as canonical and accept that #1 (and its like) cannot
    replay.** Cost: the 17-fixture conformance suite the plan counts on stops being
    reachable — this mostly defeats milestone 5.
- **At stake:** what the conformance suite actually certifies. Choosing (a) certifies
  content but not presentation order; choosing (b) certifies both but rewrites canon;
  choosing (c) gives up the suite's breadth.
- **What would resolve it:** one ruling on whether node-array order is part of an
  AppSpec's meaning, recorded in the schema's conventions section, plus the matching
  harness (or fixture) change.
- **Blocks:** milestone 4's final strict compare (pinned as an expected-failure test in
  `src/engine/replay-01.test.ts`), and milestone 5 (all 17 fixtures) behind it.

### DQ-52 — How does a later answer add a field to an already-modeled data type? (the OQ-flow-4 evolution sliver, forced by #1's own data model)

- **Raised by:** builder step 3, milestone 4 — the replay of example #1 (grocery list) — 2026-08-02
- **Status:** promoted → decisions.md 2026-08-02
- **Maps to:** OQ-flow-4 (how evolution events fit — `notes/wizard-flow.md`), which names exactly this example; the C4 plan's "v1 is forward-only with revision stubbed, but the stance should be explicit"
- **What the run hit:** In the grocery-list example, the user's first intent ("I want to
  be able to add an item") produces the `grocery-item` data type, and the wizard
  immediately asks for its fields. At that moment the user can give it a name field — but
  the committed example also gives `grocery-item` a second field: a *reference* pointing
  each item at the `List` it belongs to. `List` is born from the user's *second* intent
  ("I need multiple lists"), which hasn't been said yet. The wizard's field-type menu only
  offers "reference to X" for types that already exist, so at `grocery-item`'s field step
  the reference is not offerable; and once a type's field step is finished, nothing in the
  transcribed flow ever re-opens it — the field question's trigger only covers a type with
  no fields yet. The flow doc saw this coming: its open question OQ-flow-4 says a late
  answer like "I need multiple lists" should flow through the same templates but *add
  fields to existing types*, and adds "worth explicit examples once Example #1 reaches the
  point where A2's data-model consequence is wizard-modeled." The replay is that point.
- **Options:**
  - **(a) A revisit event.** Alongside the two existing out-of-loop user events (starting
    a new line of thought; asking to generate), add a third: "add a field to <existing
    type>", which re-queues that type's field-loop question. The loop machinery already
    handles everything after the re-entry. Cost: a new flow-level user event — a real
    piece of the OQ-flow-4 answer, decided now rather than as part of a full evolution
    design.
  - **(b) A trigger extension.** When a new data type is created, the wizard itself
    re-offers the field loop on existing types ("does grocery-item relate to List?").
    Cost: decides wizard-led evolution behavior (when to interrupt, for which types) —
    a bigger bite of OQ-flow-4 than (a), and it fires whether or not the user wanted it.
  - **(c) A v1 stand-in in the script only.** Keep the engine forward-only; have the
    replay script answer the reference field during `grocery-item`'s original field loop,
    before `List` exists (the engine accepts it — nothing validates a reference target's
    existence yet). Cost: the "reconstructed session" contains an answer the wizard could
    never have offered, so replay #1 certifies the engine against a session no user could
    have; the validator checklist would also eventually flag the forward reference.
  - **(d) Change the example** so the relation is authored differently (e.g. the reference
    lives on `List`, or the field is dropped). Cost: edits the schema's own worked
    instance — the canonical example — to fit the tool.
- **At stake:** whether v1's "forward-only, revision stubbed" stance survives contact with
  the very first fixture — and if it does (option c), whether the conformance suite is
  allowed to contain impossible answers; if it doesn't (a or b), how much of OQ-flow-4
  gets decided now.
- **What would resolve it:** a ruling picking one of the four (or a variant), plus — for
  (a)/(b) — the matching flow-doc note under OQ-flow-4.
- **Blocks:** milestone 4's final strict compare (pinned as an expected-failure test in
  `src/engine/replay-01.test.ts`; with DQ-51 ruled 2026-08-02 this is the sole remaining
  block), and any milestone-5 fixture whose data model carries a cross-type reference
  authored across intents (#2 shares #1's shape; others likely).

### DQ-53 — How does a later answer's requirement land on an already-formed component? (the component-layer evolution sliver, forced by replay #2)

- **Raised by:** C4 step-3 milestone 5 — reconstructing fixture #2 (grocery list, shared) as a forward-only replay script — 2026-08-03
- **Status:** promoted → decisions.md 2026-08-03
- **Maps to:** OQ-flow-4 (evolution events — the component-layer ground DQ-52 explicitly left stubbed); the unspecified "evolution event" in `wizard-flow.md` T15's *Revisable* line
- **What the run hit:** In #2's session, the check-off and remove answers (a5, a6) arrive *after* the items-list component c3 already exists — it was formed and realized as `list` in a4's chain (depth-first ordering, DQ-50). The committed fixture ends with r5/r6 in c3's bindings and c3 realized `checklist` with `componentConfig: {labelField: "name", lifecycleField: "status"}`. But the flow has no legal path there: T15's mutation only *creates* components (answering r5's T15 with c3's id would push a duplicate node), and T12 only fires for a component with *no* realization — nothing re-opens either. Realizing c3 as `checklist` up front in a4's chain is not honest either: `lifecycleField: "status"` references a field that doesn't exist until the lifecycle answers arrive. The original 2026-05-30 completion run did this fold by hand, outside the strict template loop; the flow doc defers it to "an evolution event" that was never specified.
- **Options:**
  - **(A) A new user event, the DQ-52 parallel** — "revisit a component's grouping/realization" re-enters T15 (and consequently T12) for the affected pieces. Symmetric with the ratified data-layer pattern (a user event re-opens the normal loop). Costs: the event's shape is wider than DQ-52's (grouping touches several requirements and components at once — what exactly re-opens?).
  - **(B) T15 gains a "join an existing component" answer arm** — a group naming an existing component id merges its `requirementIds` (and copied `dataTypeIds`) into that component's bindings; realization stays as-is. Costs: #2 still needs a *second* mechanism to re-open c3's realization (`list` → `checklist` + config), so B alone doesn't unblock.
  - **(C) The join arm of (B), and joining re-opens realization** — merging a requirement into a component clears its realization, so T12's existing trigger re-fires naturally and the user re-confirms how the now-larger component renders (picking `checklist`, supplying `componentConfig` once `status` exists). One mechanism, no new event. Costs: a join forces a re-ask even when the realization would not change; and since T12 queues T20, a re-realized component re-raises placement it already has (any option must say what re-placement means — re-confirm, or skip when already placed).
- **At stake:** the shape of the whole evolution-events family (OQ-flow-4). DQ-52 set the data-layer pattern; this decides whether the component layer follows the same user-event pattern or grows answer-arm machinery inside T15 — i.e. whether "this requirement belongs to an existing component" is a grouping-time fact or an after-the-fact edit.
- **What the run needs to proceed:** any ratified mechanism by which r5/r6 legally join c3's bindings and c3's realization legally becomes `checklist` + `componentConfig` after the `status` field exists.
- **Blocks:** replay #2 (step-3 milestone 5). May also gate later replays whose fixtures carry cross-answer fan-in onto one component — to check as each script is written; #2 is the first forcing.

### DQ-54 — Where does the framework-supplied `id` field sit in `fields[]`? (fixture #2's id-first order vs the append convention)

- **Raised by:** C4 step-3 milestone 5 — same reconstruction — 2026-08-03
- **Status:** promoted → decisions.md 2026-08-03
- **Maps to:** DQ-51's nested-array clause (`fields[]` keeps declared order — normative); the subtractive-identity ratification (2026-05-30, the auto-added `id` field); the reserved-field precedent in #17/#18
- **What the run hit:** T14 (merge identity → system-id) auto-adds `{name: "id", type: "id", required: true}` by *appending*. Session order for dt-item is: `name` authored first (T9), then T13/T14 in the same chain — so the engine emits `[name, id, list, status]`. The committed fixture hand-places `id` first: `[id, name, list, status]`. Under DQ-51, `fields[]` order is normative, so replay #2 can never match. Meanwhile the later reserved fields — `_source` (#17) and `_userEdited` (#18) — sit *last* in their fixtures, matching the engine's append and contradicting #2's id-first arrangement.
- **Options:**
  - **(1) Ratify append** — auto-added reserved fields land at the end of `fields[]` at the moment they're added (the #17/#18 precedent, and what the engine already does), and **correct #2's `.appspec.json` + frozen fixture** to `[name, id, list, status]`. Costs: touching a committed fixture (re-authoring precedent exists, 2026-07-03).
  - **(2) Ratify identity-first** — the `id` field prepends. Costs: either an id-only special case (id prepends, underscore reserved fields append — two conventions), or all reserved fields prepend (then #17/#18 fixtures *and* the engine change).
  - **(3) Extend DQ-51** — `fields[]` order is non-normative too; the harness pairs fields by name. Costs: gives up declared-order-as-render-order semantics for fields, a day after DQ-51 deliberately kept nested arrays ordered.
- **At stake:** whether `fields[]` order carries meaning downstream (form/render order in the generated app), and fixture integrity as frozen evidence.
- **What the run needs to proceed:** one convention for where an auto-added reserved field sits, and — if (1) or (2) — the corrected fixture(s) to compare against.
- **Blocks:** replay #2's final compare (even once DQ-53 is ratified).

### DQ-55 — Does the order of a component's `bindings.requirementIds` (and sibling id-reference arrays) mean anything? (fixture #3's hand-arranged c-timer bindings vs any reachable session order)

- **Raised by:** replay #3 reconstruction (meditation timer, fixture `03-*.appspec.json`) — 2026-08-05
- **Status:** promoted → decisions.md 2026-08-05 (option (a) — id-reference arrays are non-normative sets; comparison pairs members by id)
- **Maps to:** the DQ-51 boundary clause (which nested arrays are "declared order"), as amended by DQ-54 — this is the same question one level further in, at the id-reference arrays.
- **What the run hit:** the fixture's `c-timer` binds `["r-start-preset-control", "r-from-scratch", "r-start-preset-read"]` — the two timer modes first, the read peer last, the design doc's narrative order. No forward session reaches that order: during a3 only the read + control requirements exist, so the natural DQ-53 session forms `c-timer` over those two and a4's join **appends** `r-from-scratch` — giving `[control, read, from-scratch]`, read in the middle impossible. The harness's structural compare keeps nested arrays ordered (DQ-51's clause), so the natural session fails the fixture on order alone, with identical membership.
- **Options:**
  - **(a) Id-reference arrays are non-normative sets** — comparison pairs them by member id (sort both sides), the DQ-51/DQ-54 mechanism extended to `bindings.requirementIds` / `bindings.dataTypeIds` / `bindings.methodIds` (and the requirement-side edges `dataTypeIds` / `methodIds`). Harness `sortNodeArrays` extended; no fixture edited; the natural form-then-join session replays. Cost: one more clause narrowing DQ-51's "nested arrays keep declared order" — the ordered survivors are then only the genuinely consumed lists (a view's `componentIds` render order, nav lists, contentNodes, `fields[]` authoring order per DQ-54, slot fills).
  - **(b) Order is normative; the session must produce it** — reachable only by answering a3's two T15 asks with *no formation* (empty `groups`), leaving both requirements unbound past their ask, then forming `c-timer` at a4 with all three ids typed in the fixture's order. Cost: ratifies a **T15 defer arm** the flow's option set doesn't currently declare ("form nothing yet" as a legal answer, the unbound requirement caught later by another T15's groups or the T19 gate); scripts stay hostage to hand-arranged fixture orders (the DQ-51 problem re-admitted one level down).
  - **(c) Edit the fixture** to a session-reachable order. Cost: breaks the standing rule that fixtures are frozen snapshots of the ratified emitted documents (DQ-54 explicitly chose "no fixture edited").
- **At stake:** whether bindings arrays are semantically sets (a component fulfills *a set of* requirements) or ordered lists something consumes; every future fixture with a multi-requirement component hits the same wall; option (b) additionally decides a flow-vocabulary question (T15 deferral) as a side effect.
- **What would resolve it:** a ruling on where these arrays fall under the DQ-51 boundary clause, and (if (b)) whether T15 has a defer answer.
- **Blocks:** replay #3 (`replay-03.test.ts`) — the reconstruction is otherwise complete; no other fork surfaced.

### DQ-56 — Where does the DQ-19 projection (and cardinality snapshot) live when the only component binding an existing-lexicon type is `open`-realized?

- **Raised by:** replay #05 (bluesky feed viewer) — 2026-08-14
- **Status:** promoted → decisions.md 2026-08-14 (option (a) — the pick payload rides any data-binding realization; T12's open arm gains `lexiconFieldPicks`, finding 11 caveated to render content)
- **Maps to:** the intersection of three ratified rulings — DQ-19 (an existing-lexicon
  type's `fields[]` is a declared projection accreted at T12 from what the binding
  component projects), finding 15 (2026-07-27: cardinality is snapshotted at T12 with the
  projection, never asked — T7 doesn't run for these types), and finding 11 (2026-07-25:
  an `open` realization's entire content is `openDescription` + `acceptedAsTerminal`).
  No OQ/P slot; a new question their intersection forces.
- **What the run hit:** the replay re-enacts fixture #5's interview exactly — a1's handle
  input forms `c-feed-viewer` (open-terminal, DQ-20), the one-view T20 places it, a2's
  read attaches `dt-post` via T6 `already-on-network` (NSID-only, empty `fields[]`, no
  cardinality — both left for T12 per the T6 template's own notes), T13 sets
  `read-appview`, and T15 joins r2 into the component (DQ-53), re-opening T12. That
  re-asked T12 is the only step where the projection could ride — but the honest answer
  is the same `open` realization, and T12's `open` answer variant carries no
  `lexiconFieldPicks` (both the answer type and the mutate restrict picks to
  `componentType`/`inlay`). All 20 steps match; then `emit()` itself throws **"document
  incomplete — cannot emit: dataType dt-post has no cardinality (T7 / T12 snapshot)"** —
  so the fixture's document state (dt-post with `cardinality: "collection"` and the
  projected `text`/`createdAt` fields, bound only by an open component) is unreachable
  by any forward session, and is in fact un-emittable by the engine.
- **Options:**
  - **(a) Extend T12's `open` variant to carry `lexiconFieldPicks`.** The projection is
    a fact about the *bound type* (what the component consumes from the consulted
    lexicon), not about the render, so arguably it is realization-independent and the
    open arm should carry it like the other binding realizations. Cost: a template
    change, and finding 11's "openDescription is the open realization's entire content"
    needs a caveat — the open arm gains structured authoring beyond its description.
  - **(b) Move the projection + cardinality snapshot off T12** — e.g. a T6 follow-up or
    a dedicated sub-template queued by `already-on-network`, running the lexicon
    field-picker when the type is attached. Makes the snapshot independent of
    realization kind (open / contentNodes / future arms all covered uniformly). Cost:
    changes DQ-19's ratified locus — "accreted by component *binding*" elicits the
    projection at the realization step, and at T6 time no component exists yet, so the
    picker would run before anything binds; a later second binding component's
    union-merge semantics would also need a new home.
  - **(c) Amend the fixture side** — either revert #5 to the superseded two-component
    shape (the `list`-realized `c-feed` carries the picks; but this un-ratifies the
    2026-06-07 consumer-cardinality re-authoring and un-exercises the integrated open
    compound), or drop the projection/cardinality from open-bound existing-lexicon
    types (but the projection is the heart of DQ-19's self-containedness, and the
    engine's emit gate requires cardinality regardless — this would also need an engine
    ruling for what completeness means for such types).
- **At stake:** whether DQ-19's projection-by-binding model survives the DQ-53 /
  consumer-cardinality world in which compounds over external data go `open`. Any future
  app whose only consumer of a network lexicon is an open-realized compound hits the same
  wall — and not just as a replay mismatch: the emit-time completeness check makes the
  document unemittable, so this is a live wizard dead-end, not a test artifact. #6/#9
  also build on existing-lexicon reads (their feed/list components are expected to be
  componentType-realized, so they may not hit it, but the gap is structural).
- **What would resolve it:** a ruling on where the projection and cardinality snapshot
  live when no `componentType`/`inlay` realization binds the type. Once ratified (and
  the corresponding template/engine change made by the user's side), replay #5 completes:
  the draft script (`../appspec-wizard/src/engine/replay-05.test.ts`, currently
  `it.skip` with the blocked step marked) needs only the ratified projection-carrying
  answer added.
- **Blocks:** replay #5 (fixture 05 is unreachable/unemittable as-is); first replay
  coverage of `data:existing-lexicon` and `topology:read-appview`.

### DQ-57 — The merge event: how does a session unify two already-realized, already-placed components into one?

- **Raised by:** example #21 (feed viewer built as two components, then merged) — 2026-08-15
- **Status:** promoted → `decisions.md` 2026-08-15. **Resolution: composition, never fusion** — the ruling adopted the user-directed option (e) with (b)'s vehicle: a fourth out-of-loop user event ("combine components") wraps the two components in a first-party `componentType:"group"` container (one ordered `children` slot on the DQ-49 `bindings.slots` surface); children keep their realizations, bindings, and traces; the internal parameterizes edge survives; the group binds no requirement; merge never produces an `open` compound (that stays a formation-time T15 outcome). #21's co-spec target amended: a second legitimate realization of the app, not fixture equality with #5.
- **Maps to:** **OQ-flow-4, the merge sliver** (`notes/wizard-flow.md` — "merging two
  components (forcing example #21 queued 2026-08-14)", explicitly stubbed by the DQ-53
  session). The example's pre-identified BLOCK item ("the merge event itself"), with the
  pre-identified survivor-identity and edge-dissolution items folded in (assessed not
  genuinely separable — each is meaningless without the event).
- **What the run hit:** Phase 1 built the #5 feed viewer the other legitimate way, all
  Green: `c-handle-picker` (open-terminal `do-ui` input, the DQ-20 shape) and `c-feed`
  (`list` over `dt-post`, carrying the DQ-19 projection), wired by
  `c-handle-picker.parameterizes = "c-feed"` (T11 species B, first wizard-flow exercise),
  both placed on `v-feed`. Then the co-spec's late intent — *the input and the feed should
  be one integrated piece* (the same judgment the consumer-cardinality criterion reaches) —
  had no next step. T15's DQ-53 **join** arm needs a *new, ungrouped* requirement landing on
  an existing component; here both requirements are already bound to already-realized,
  already-placed components, so T15 never triggers. The DQ-52 revisit event re-enters a
  type's field loop only. No template or user event in `notes/wizard-flow.md` merges two
  components. The run stopped **before** capturing the intent as an Answer node, because
  even the intake vehicle is part of the open ground (see options).
- **Open ground the ruling must cover** (from the co-spec's phase-2 sketch, confirmed by
  the run):
  1. **What the event is and where it lives** — template arm vs. out-of-loop user event,
     and its intake vehicle (answer-borne or pointing).
  2. **Survivor identity/naming** — which component id/name the merged piece carries, or
     whether a fresh id is minted. NB the #5 fixture's `c-feed-viewer` matches *neither*
     natural phase-1 id, and structural comparison (DQ-51) pairs nodes **by id** — so
     "the merged document equals the committed #5 fixture" is literally satisfiable only
     if the event lets the id/name land on `c-feed-viewer` (fresh mint from a user-supplied
     name, a rename step, or the equality claim is loosened).
  3. **Binding union** — `requirementIds` and dataType/method edges union into the
     survivor (the DQ-53 formation-copy rule extended to a whole component's bindings).
  4. **Parameterizes-edge dissolution** — the edge's two ends become one component.
     Silent removal (an edge from a node to itself is an illegal state removed by
     construction) vs. a confirming step (the no-silent-default posture, DQ-8 — though
     that posture has so far governed *authored* slots, not cleanup of a state the user's
     own merge choice made meaningless). Folded here, not separate: the question cannot
     arise without the event.
  5. **Whether the intent leaves an `answers[]` trace** — couples to (1): an answer-borne
     event adds a third answer node the #5 fixture does not have (its `answers[]` is
     a1/a2 only); a pointing user event leaves the document's answers untouched. Decides
     whether fixture equality can include `answers[]`.
- **Likely resolvable by precedent once the event exists (NOTE, not part of the fork):**
  the merged component's **realization** — DQ-53's clear-and-re-ask rule (realization
  cleared, T12's standing trigger re-fires; the honest answer for the input-atop-list
  compound is `open` + re-authored `openDescription` + block-or-accept). The **DQ-56
  composition check comes out clean**: `dt-post`'s projection and cardinality were already
  snapshotted by phase 1's `list` realization (write-once union), so the merged re-ask has
  nothing left to author type-side. **Placement**: T20's rules nearly cover it — DQ-53
  says "placement stands", but here *two* slots in `v-feed.componentIds` collapse to one
  (the donor's slot must vacate), a small clause DQ-53's single-component wording does not
  literally state. Both are flagged so the ruling can absorb them in a sentence each, not
  options requiring their own forks.
- **User constraint (2026-08-15, recorded during review — governs whichever option wins):**
  the merge must **not** discard the children's concrete renderings. As built, `c-feed` is
  `list`-realized (first-party, render derived from the data) and `c-handle-picker` is
  `open` with its own accepted description; fusing both into one fresh `open` component —
  the natural end state of (a)–(d), and the #5 fixture's literal shape — re-authors the
  whole render as prose and loses the list's derived rendering (exactly the T12
  render-cost guidance's trap). The ruling should preserve the children.
- **Options** (laid out, none recommended):
  - **(a) Extend T15 with a merge arm** (generalize DQ-53's join): a user event re-enters
    T15 pointing at two existing components; the survivor absorbs the other's
    `requirementIds` + data/method edges, the donor is deleted, realization cleared per
    DQ-53. *Trade-offs:* keeps all grouping judgment in one template and reuses the join
    machinery; but T15's trigger is graph-state-driven (ungrouped requirements) and this
    needs a user-initiated entry anyway, so the "arm" is really a new event wearing T15's
    name — and the join arm's asymmetric survivor (the named existing component) may not
    generalize cleanly to a symmetric two-component pick.
  - **(b) A new out-of-loop user event** ("merge two components"), the DQ-52 precedent:
    user points at two components; the engine unions bindings into the survivor, deletes
    the donor, dissolves a parameterizes edge whose ends coincide, clears the realization
    (T12 re-fires), collapses the placement slots. *Trade-offs:* symmetric with the
    ratified revisit-fields event and decides nothing about T3/T15; but mints a new user
    event from one example (the DQ-52 session accepted exactly that for its sliver), and
    the un-join/split counterpart stays parked — a later split ruling might have wanted a
    shared shape.
  - **(c) Answer-driven through T2 → T3:** honors "evolution uses the same machinery"
    (decisions.md 2026-05-18) most literally. *Trade-offs:* no T3 cell holds a
    structure-revision intent — the four-cell set is scoped to in-session on-screen
    capabilities (DQ-44), so this either grows the closed classification surface (heavy —
    touches the closed-top vocabulary) or lands answer-zero + a separate mechanism (the
    answer records honestly as an inert node, and some event from (a)/(b) still has to
    exist — so (c) reduces to (a)/(b) plus an extra answer node the #5 fixture lacks).
    Finding 18's precedent cuts the other way: a framework-shaped intent may enter by a
    closed choice rather than free text.
  - **(d) Decompose into existing vocabulary — remove both, re-form:** un-place and
    remove both components, returning r1/r2 to ungrouped, so T15's standing trigger
    re-fires and the *ratified one-integrated arm* rebuilds the compound (fresh id —
    which would incidentally explain a neither-phase-1-id fixture like `c-feed-viewer`).
    *Trade-offs:* no new merge construct at all; but a component-removal user event is
    *also* unspecified (a second hole in place of the first), the session loses
    continuity (ledger outcomes, acceptedAsTerminal sign-offs re-asked), and "merge"
    becomes an indirect two-step no user would recognize as one action.
  - **(e) (added 2026-08-15 at user direction) Merge as composition — wrap, don't fuse:**
    the merge event (vehicle per (a)/(b) — the user's current lean is (b)'s pointing
    user event) creates a **container** holding both existing components as children,
    reusing the **DQ-49 composite bookkeeping wholesale**: children stay first-class in
    `components[]` with all their own bindings and realizations, leave `v-feed`'s
    top-level `componentIds` (the container alone sits there — the two-slots-collapse
    question answers itself), and slot placement counts as placed at T19. The
    parameterizes edge **survives intact** — its ends remain distinct components — so
    edge-dissolution (open-ground item 4) evaporates rather than needing a rule. No
    realization clear/re-ask on the children. *Open sub-forks this option carries:*
    (i) the container's source — a DQ-49 composite needs a *published* definition with
    a slot contract, and no generic stack/container definition exists today (it would
    be hypothetical); the alternative is a **first-party curated container** (a closed
    `componentType` using `bindings.slots`, the pathway DQ-49 §2 explicitly anticipated)
    — which must answer DQ-46's rejection of semantics-free grouping (here the wrapper
    arguably *carries* semantics: the internal parameter tie). (ii) **Requirement
    linkage** — DQ-49 §5 has the composite bind its own requirement; this wrapper has
    none (r1/r2 stay with the children), so a requirement-less container is new ground.
    (iii) **The example's target end state changes**: the merged document can never
    equal the #5 fixture (one open component); the co-spec's "Target end state" would
    be amended to "a second, different-but-legitimate realization of the same app" —
    a co-spec change only the user can make. *Trade-offs:* honors the render-cost
    guidance and keeps every trace line; but it redefines "merge" (the two pieces are
    grouped, not unified — arguably what the builder's "one integrated piece" intent
    actually wants), and it opens the curated-container question (a) – (d) avoid.
- **At stake:** the shape of component-layer evolution. Choosing an event that can't
  state survivor identity deterministically breaks replay/conformance against committed
  fixtures (DQ-51 pairs by id); choosing (c)'s classification growth touches the
  closed-top requirement surface for a non-requirement need; choosing (d) trades one
  missing event for another. The reverse sliver (split/un-join) is still parked — the
  ruling here sets the pattern it will likely mirror.
- **What would resolve it:** a ratified merge event — its home (template arm vs. user
  event), intake vehicle + answers[] trace, survivor-id/name rule, binding-union rule,
  edge-dissolution behavior, and one-sentence confirmations of the realization-re-ask and
  placement-collapse precedents — promoted into `notes/wizard-flow.md` (and
  `decisions.md`/OQ-flow-4). Then #21's phase 2 can run to the fixture-equal end state.
- **Blocks:** #21 phase 2 (the merge, the example's whole purpose — status `blocked`).
  Phase 1's graph stands and blocks nothing else; no other example depends on this.

### DQ-59 — How does a later answer attach to an already-materialized requirement? (fixture #6's `r2.answerIds: ["a2","a3"]`)

- **Raised by:** replay #6 (public reviews board) — 2026-08-15
- **Status:** promoted → `decisions.md` 2026-08-16. **Resolution: option (a), the T3.5 attach arm** — a break-down piece may name an existing requirement ("this part of my answer is that requirement"), adding the answer to its `answerIds` (append-only, set semantics per DQ-55); no node created, no chain queued for the attached piece. The arm rides break-down only; the wholly-covered-answer case stays open under OQ-flow-4. Engine + tests landed same day; replay #6 stays parked on DQ-58(b)/DQ-60.
- **Maps to:** OQ-flow-4 (evolution events) — the third sliver in the DQ-52 (a later
  answer adds a *field* to an existing type) / DQ-53 (a later answer's requirement lands
  on an existing *component*) series, one layer up: a later answer standing behind an
  existing *requirement*.
- **What the run hit:** In the fixture, the reviews-read requirement r2 traces to two
  answers — a2 ("the app shows all reviews of a given place, aggregated across
  everyone") *and* a3 (the co-spec extension's sentence, whose detail-view half re-states
  the same reviews read). In a forward session, a2's keep-as-one T3.5 creates r2 with
  `answerIds: ["a2"]`, and when a3 arrives nothing can add a3 to it: T3.5 only *creates*
  requirements (each new node gets `answerIds: [the current answer]`), and no other
  template or user event writes an existing requirement's `answerIds`. DQ-55 already
  reads `answerIds` as a set, noting "no example yet turns on it" — #6 is the example
  that turns on it, and the set has no reachable second member. The draft replay runs the
  whole interview to quiescence and its emission differs from the fixture exactly here
  (among the DQ-58(b)/DQ-60 spots).
- **Options:**
  - **(a) A T3.5 attach arm** — a break-down piece may name an *existing* requirement id,
    meaning "this part of my answer is that requirement", adding the answer to its
    `answerIds` instead of creating a node. Cost: the keep-as-one/break-down menu gains a
    third choice to ratify, and T3.5's mutation stops being create-only.
  - **(b) An out-of-loop user event** (the DQ-52/DQ-53 mechanism): "this answer is
    already covered by requirement X" — the provenance edge drawn without touching
    T3.5's closed menu. Cost: a new user event; the edge lands outside any template's
    prompt, so the flow doc's answer-driven story needs a line for it.
  - **(c) Read the fixture's `["a2","a3"]` as hand-authored provenance and drop a3
    from it** — a fixture edit; breaks fixtures-as-frozen-snapshots (the DQ-54 line).
  - Note: fixture #9 carries the same shape (a requirement with `answerIds:
    ["a2","a3"]`), so the choice repeats at the capstone.
- **At stake:** whether answer→requirement provenance can accrete after materialization
  or is frozen at the moment T3.5 runs — i.e. whether "which answers does this
  requirement trace to" stays honest when a later answer re-states earlier intent.
- **What would resolve it:** a ratified arm/event (or the fixture ruling); replay #6
  then scripts the step.
- **Blocks:** replay #6 (draft parked at `../appspec-wizard/src/engine/replay-06.test.ts`,
  skipped, blocked steps marked); replay #9 when it comes.

### DQ-58 — Fixture #21 is unreachable by any forward engine session: (a) a second intent cannot be captured before the first intent's grouping step fires, and (b) the "input feeds a read" edge can never be written on the input component

- **Raised by:** replay #21 (feed viewer component merge) — 2026-08-15
- **Status:** promoted → `decisions.md` 2026-08-16. **Resolution: a2 + b1** — (a) a sixth ordering invariant, T15 waits while any T2 is pending (the invariant-4 mirror), plus the answered-T2 chain hand-off (T2 is the chain source), so one T15 dispatched on the later intent's chain forms both components; (b) T15's two-linked answer queues T11 species B targeted at the input component (`routed`, sweep-exempt), whose answer writes the edge there. Engine + tests landed same day; replay #21 un-skipped and green.
- **Maps to:** facet (a) — the DQ-50 worklist-ordering ground (the "one line of thought
  drains before the next begins" rule) and T15's dispatch invariants; facet (b) — the
  T11 species-B (component-target `parameterizes`) contract from DQ-24, first committed
  in fixture #21 and also needed by #6's search inputs.
- **What the run hit:** The #21 co-spec narrates a session where the builder gives both
  intents up front ("the user picks a handle"; "the app reads … and displays them"), and
  only then does the wizard ask how to group the first intent's requirement into
  components — one T15 ask, answered "two linked components", naming both
  `c-handle-picker` and `c-feed`. The engine cannot re-enact that shape, and even when the
  shape is forced, the parameter edge cannot be written:
  1. *Intake.* After the first intent (a1) is answered, its chain — classify (T3),
     granularity (T3.5), confirm (T4), then group (T15) — runs to completion before a
     second intent question can dispatch. The "new line of thought" event fired while an
     intent question is already pending is absorbed (afterwards the pending queue is
     empty); fired after a1 is answered, its T2 waits behind the whole chain. The run's
     concrete block: at step 8 the script expected the second T2 and got
     `the engine asks T15:r1 — pending: [T2:]`. At that point `r2` does not exist, so the
     T15 answer cannot honestly name `c-feed` (the formation copy of `dt-post` onto the
     feed's bindings needs `r2.dataTypeIds`, written later by T6), and the species-B queue
     condition — one T15 answer holding a pure `do-ui` group *and* a read group — can
     never be satisfied in any session where the input and the read come from different
     answers.
  2. *The edge.* A probe run deferred the early T15 with an empty answer (`groups: []` —
     accepted by the engine; the requirement stays unbound and the later T15:r2 then
     forms both components correctly and queues T11). Even so, the engine's only T11
     invocation targets the *list*: at the probe's step 18 the script expected
     `T11:c-handle-picker` and got `the engine asks T11:c-feed — pending:
     [T20:c-handle-picker, T20:c-feed]`, and after answering it (species A, "nothing") no
     input-targeted T11 ever dispatched. T11's trigger computes only species-A targets
     (collection-bound lists); the item T15 queues resolves to that same target; and T11's
     mutate writes `parameterizes` on its target. So the fixture's committed
     `c-handle-picker.parameterizes = "c-feed"` — the species-B edge on the input,
     pointing at its consumer, which is also the template's own documented semantics —
     cannot be produced by any legal answer. (Answering the c-feed-targeted ask with the
     species-B shape would write a self-edge on the feed.) The empty-`groups` defer
     itself matches no option on T15's menu and no narrated builder turn, so scripting it
     would invent interview content — it is a probe, not a path.
- **Options:**
  - *Facet (a) — how a forward session reaches the one-T15-forms-both shape:*
    - **a1. Intake-first dispatch.** Let `new-line-of-thought` during intake queue a
      second T2 that dispatches before the first answer's chain (the co-spec's "T2 ×2
      intake"). Cost: pierces the ratified DQ-50 rule that a chain drains before the next
      T2; needs a carve-out (e.g. consecutive T2s legal only before any chain item has
      been asked) and every existing replay's ordering re-checked against it.
    - **a2. T15 waits while any T2 is pending.** A new worklist invariant mirroring the
      existing "T15 waits while any T6 is pending": the builder defers grouping simply by
      opening the next line of thought before the chain reaches T15. Cost: an engine
      change; the co-spec's narrated reason ("the sibling read's T6 is pending") is
      replaced by a pending-T2 reason, and single-intent sessions are unchanged.
    - **a3. An explicit defer choice on T15's menu** ("wait — more intents coming"),
      making a defer-then-answer session the canonical narrative; the probe shows the
      engine already tolerates the equivalent empty answer. Cost: a menu surface that
      exists only for session sequencing; the co-spec's run-output (one T15) would need
      amending, and the empty-answer tolerance is promoted from accident to contract.
    - **a4. Doc-aware species-B queueing.** Keep two natural T15 firings (r1 forms the
      input alone; r2 forms the feed alone) and change T15's queue condition to consult
      the document (a separate all-`do-ui` component exists alongside this answer's read
      group) instead of requiring both groups in one answer. Cost: no dispatch change,
      but the co-spec's single-T15 narration (the builder overrides the pre-answer once)
      would need re-narration as two answers, and the consumer-cardinality guidance shows
      twice.
  - *Facet (b) — how the edge lands on the input (needed under every (a) option):*
    - **b1. Target the queued item.** When T15's two-linked answer queues T11, give that
      queued item the `do-ui` input component as its target (the trigger keeps computing
      species A only). Cost: the worklist must carry per-item targets derived from the
      queuing answer's content (today T15 queues plain template ids).
    - **b2. A species-B trigger arm.** Extend T11's trigger to also target a
      `do-ui`-only component with no `parameterizes` while a read component exists.
      Cost: doc-computed, so it can fire in sessions where no wire is wanted, and needs
      an asked-ledger "nothing" convention like species A's.
    - **b3. Re-point the answer.** Keep the ask targeted at the read component and have
      the species-B answer name the input (`inputComponentId`), with mutate writing the
      edge on the named input. Cost: the asked component and the mutated component
      diverge — unlike every other template — and the prompt's "this input" phrasing no
      longer matches the target.
- **At stake:** whether the committed #21 fixture and its DQ-57-ratified run narrative
  are reachable at all — the replay suite's honesty claim that every fixture is a
  re-enactable session; the shape of multi-intent intake for every future example; and
  the species-B edge itself, which #6 (the species' committed coverage owner — its search
  inputs) will hit again at replay time. Choosing wrong on (b) either strands species B
  or bends the target-equals-mutated-node convention.
- **What would resolve it:** a ratified ruling per facet, promoted to
  `notes/decisions.md`, with the engine/worklist/template edits made outside the replay
  author's remit — or, if instead the co-spec/fixture is amended (e.g. a two-T15
  narration under a4), the replay follows the amended narrative.
- **Blocks:** replay #21 (draft parked at `../appspec-wizard/src/engine/replay-21.test.ts`,
  skipped, blocked step marked); the species-B leg of the eventual #6 replay.

### DQ-61 — Should intent intake be wizard-led? An "anything else?" ask at chain-drain vs. relying on the unprompted "new line of thought" event

- **Raised by:** user review of replay #21's walkthrough (discussion, not a run) — 2026-08-17
- **Status:** promoted → decisions.md 2026-08-17
- **Maps to:** T2's trigger ("user explicitly starting a new line of thought"); the DQ-58(a)
  invariant (T15 waits while any T2 is pending); the DQ-52 no-wizard-led-interruption
  posture; the out-of-loop user-event set (now four: new-line-of-thought, generate, DQ-52
  revisit, DQ-57 combine).
- **What the review hit:** replay #21's target state is reachable only because the builder
  fires "new line of thought" *before* the first intent's chain drains. If they don't, T15
  dispatches at chain-drain, silently forms the input component alone, and the one-vs-two
  grouping ask (with its ratified guidance) can never fire for that pair — see DQ-62 for
  what becomes unreachable. Nothing tells the builder the event exists or that its *timing*
  carries meaning; it is unprompted by design, and a builder cannot be expected to intuit
  it. Grounding: the inherited builder's intake is a standing, visible **"+ Add
  Requirement"** panel affordance (`atproto-app-builder` RequirementsPanel) — the redesign
  turned that into an interrupt whose timing silently matters. Mitigation already on the
  books: the natural single-sentence phrasing of a paired intent ("pick a handle and see
  the posts") routes through T3's stated **both** escape (finding 16) and fans out at T3.5,
  needing no event — the exposure is builders who voice intents one at a time.
- **Options:**
  - **(a) Wizard-led "anything else?"** — after an answer's chain drains, before
    formation-stage items dispatch, T2 re-offers itself as a direct question ("Is there
    anything else this app should do?" / "that's everything"). The DQ-58(a) invariant
    already does the waiting (a pending T2 holds T15 back), so no new sequencing rule; the
    event survives as an *interrupt* (answer early, mid-chain) rather than the only door.
    Costs: one more ask per intent in every session; needs an explicit "that's everything"
    exit so sessions can drain; must be squared with the DQ-52 posture (arguably ordinary
    intake, not an interruption of it — the ruling should say so explicitly either way).
  - **(b) Keep the event unprompted but make it visible** — a standing "+ add another
    thought" affordance shown during chains (the inherited panel's shape, no new ask).
    Costs: still relies on the builder noticing and knowing they *should*; the timing
    sensitivity remains silent.
  - **(c) Status quo** — rely on the finding-16 "both" escape for the common phrasing and
    on after-the-fact repair (DQ-62) for the rest. Costs: one-at-a-time builders silently
    lose the grouping choice and its guidance.
- **At stake:** whether component-grouping outcomes depend on the unprompted timing of an
  undiscoverable event; the realism of every multi-intent replay; the intake shape of every
  future session.
- **What would resolve it:** a ruling on whether T2 re-offers itself at chain-drain (and
  its exit), or the event stays the only door with what visibility.
- **Blocks:** nothing parked; interacts with DQ-62 (each shrinks the other's exposure).

### DQ-62 — Can the input-feeds-read wire (T11 species B) be authored after formation? The late-second-intent ordering makes the wired two-component shape unreachable

- **Raised by:** user review of replay #21's walkthrough (discussion, not a run) — 2026-08-17
- **Maps to:** T11 species B's trigger (queue-driven per DQ-58(b) — routed only by T15's
  two-linked answer); T15's join arm (DQ-53); the OQ-flow-4 evolution family (late
  structure on formed components).
- **Status:** promoted → decisions.md 2026-08-17
- **What the review hit:** if the second intent of an input/read pair arrives *after* the
  first intent's component has formed (the builder never fired, or late-fired, "new line of
  thought" — DQ-61), T15's one-vs-two ask cannot fire: its interesting case needs both
  requirements coexisting ungrouped, and species B is queued *only* by that ask's
  two-linked answer (DQ-58(b) — T11's own trigger computes species-A list targets only).
  Consequence: no forward path reaches the two-separate-components-plus-`parameterizes`
  shape (#21's phase-1 graph). The only in-wizard landing is the DQ-53 join arm → cleared
  realization → re-ask → the single open compound (#5's shape) — a legitimate realization
  of the app, but the *richer* one (derived list render + modeled wire) is lost with no
  in-wizard repair. The wire is the one genuinely unrecoverable piece; everything else
  about a missed grouping degrades gracefully.
- **Options:**
  - **(a) Doc-computed species-B trigger** — an input component realized separately, a
    read component it could drive, no edge between them → fire the "which read does this
    drive?" ask (with a "none" answer). Makes ordering not matter at all. Costs: must be
    reconciled with DQ-58(b)'s queue-driven rationale (that ruling solved *targeting*; a
    doc-computed trigger must decide where a "none" answer is recorded so the ask doesn't
    re-fire — session ledger vs. document state); risks asking about pairs that were
    deliberately left unwired.
  - **(b) A wire arm on the late-arrival T15 ask** — when a late requirement's formation
    ask offers the DQ-53 join, add "keep it separate, and wire it": form the new component
    and queue species B targeted at the input. Costs: covers only arrivals through T15
    (a pair *both* formed long ago stays unwireable); needs both orderings handled (input
    arriving second vs. read arriving second — species B's mutation writes on the input).
  - **(c) Status quo** — late arrivals reach only the compound shape; the wire is
    repairable only by the eventual direct-edit tools / fresh-session-over-existing-app
    machinery (OQ-flow-4). Costs: a modeled edge whose authorability depends on intent
    order within a session.
- **At stake:** ordering-robustness of a modeled structural edge; whether both legitimate
  realizations of an input/read app stay reachable regardless of when the builder voices
  which intent.
- **What would resolve it:** a ruling picking the trigger shape (doc-computed vs. a T15
  arm vs. deferred to editing tools), including where a declined wire is recorded.
- **Blocks:** nothing parked; DQ-61 (ratified 2026-08-17 — the wizard-led intake
  re-offer) shrinks how often this ordering occurs but does not eliminate it: a builder
  who answers "that's everything" and later voices the pair's second intent lands here.

### DQ-63 — Replay-authoring convention: must a replay declare its out-of-loop user-event dependencies (and their timing sensitivity)?

- **Raised by:** user review of replay #21's walkthrough (discussion, not a run) — 2026-08-17
- **Status:** promoted → decisions.md 2026-08-17. **Resolution: (a), required** — every
  replay's header comment ends with a `User events (DQ-63):` block (event, builder
  motivation, `precondition:`/`TIMING:` reachability constraint; `none` if no events);
  part of the done bar, enforced via the how-to. One-time sweep of all six existing
  replays done same day; none TIMING-sensitive post-DQ-61.
- **Maps to:** the replay-authoring how-to (`../appspec-wizard/docs/replay-authoring.md`);
  DQ-51 (scripted events are deterministic under pair-by-id compare — determinism is not
  the issue; *discoverability* is).
- **What the review hit:** replay #21 depends on two out-of-loop user events, of very
  different character, and nothing marks the difference: **combine-components** (the
  example's purpose; inherently user-initiated by DQ-57 ruling 1 — unproblematic) and
  **new-line-of-thought** (an accidental fragility: the target state is reachable only if
  the event fires before the first chain drains — DQ-61/DQ-62). The fragility surfaced
  only in post-hoc review of the walkthrough, not at authoring time. A replay that scripts
  an event is silently asserting "a real builder would do this, unprompted, at this exact
  moment" — an assertion worth making visible.
- **Options:**
  - **(a) Required declaration in the replay** — the how-to gains a rule: every replay's
    header comment lists the out-of-loop events it scripts, and flags any whose *timing*
    (not just occurrence) is what makes the fixture reachable; the replay-author agent
    checks it.
  - **(b) Declaration in the example doc instead/also** — the flag lives in the example
    `.md` (co-spec / coverage notes), where session-shape assumptions are already
    discussed, and the replay header just points there.
  - **(c) Status quo** — event dependencies stay implicit in the script's step list.
- **At stake:** whether UX fragilities of the kind DQ-61/DQ-62 name are surfaced when a
  replay is authored, instead of discovered in later review.
- **What would resolve it:** a ruling on where the declaration lives (replay header, example
  doc, or both) and whether it is required or advisory; then a one-time sweep of existing
  replays.
- **Blocks:** nothing parked; purely an authoring-process convention.

### DQ-60 — Can T16 author fixture #6's methods layer? Three gaps: no bind-existing arm (method reuse), a one-sided `methodIds` edge under T15-before-T16 dispatch, and no `description` slot

- **Raised by:** replay #6 (public reviews board) — 2026-08-15
- **Status:** promoted → decisions.md 2026-08-19
- **Maps to:** P7 / DQ-21 / DQ-23 (the methods layer) and finding 13 (T6's read-serving
  follow-up routing) — their first forward-session exercise; #6 is the methods layer's
  isolating example.
- **What the run hit** (three concrete spots, all confirmed by the draft replay's
  emission diff — every other part of the methods layer replayed cleanly, including
  T6's aggregated routing, the T16 asks themselves, and both `served:"appview"` nodes):
  1. **Reuse.** Two reads are served by the same aggregation: r3 (browse the place list)
     and r6 (the in-place search results) both bind `m-get-places`. T6's "gathered
     across everyone" follow-up queues T16 for each read, and T16's mutation *always
     creates* a `methods[]` node — answering the r6 ask emits a duplicate
     `m-get-places`. There is no "bind the existing method" arm (T6 has one for data
     types; T16 does not).
  2. **The dual edge.** The fixture puts each method on *both* the requirement
     (`r2/r3/r6.methodIds`) and the consuming component (`bindings.methodIds`) — the
     DQ-23/P7 shape. But the engine dispatches T15 (component formation, which copies
     the requirement's edges onto the new component) *before* the same T6's queued T16
     (the engine's declared order), and T16 then writes exactly one side — the named
     component's bindings XOR the target requirement's `methodIds`. No session order
     produces both edges: all three method-bound components (c-place-detail,
     c-place-list, c-place-results) emit without `bindings.methodIds`. (A mechanical
     workaround exists but is unratified and partial: re-listing an already-bound
     requirement in a later T15 join re-merges its edges — and no later join touches
     c-place-list or c-place-results at all.)
  3. **Description.** Both fixture methods carry prose `description`; T16's answer shape
     has no such field, so it is unauthorable.
  - Honesty caveat (accepted by the engine, no emission diff):
    `getReviewsForPlace.input = {dataTypeId: dt-place}` is answered at a2, one chain
    before dt-place exists — a forward reference T16's select-from-prior could not
    actually offer (the methods-layer analog of DQ-52's late-reference problem; no
    revisit event exists for methods).
- **Options:**
  - *Gap 1 (reuse):* **(1a)** a T16 bind-existing arm — select a prior method, write
    only the edge (mirrors T6's `existing`); **(1b)** answer the second read's serving
    as `direct` and accept it carries no method edge (a fixture edit — r6 and
    c-place-results lose `methodIds`, and the "also the source for the search results"
    tie goes undeclared); **(1c)** dedup by `methodId` inside the mutation (silent;
    hides genuine id collisions).
  - *Gap 2 (dual edge):* **(2a)** T16 outranks T15 in dispatch — the method is authored
    before formation, and the existing copy rule then lands both edges; **(2b)** T16
    writes both edges (the requirement's *and*, when formed, the consuming component's);
    **(2c)** the fixture drops one side (edit — against the DQ-54 line, and the schema
    prose treats the two edges as deliberate symmetry).
  - *Gap 3 (description):* **(3a)** add `description?` to T16's answer (re-supplied
    prose, like T4/T5 descriptions); **(3b)** treat method descriptions as annotation
    the compare strips (they are not `"//"`-prefixed today, so this widens the DQ-51
    stripping rule); **(3c)** drop them from the fixture (edit).
  - *Caveat:* fold into the ruling whether a query's `input` may forward-reference a
    not-yet-modeled type, or whether methods need a DQ-52-style revisit event.
- **At stake:** the entire methods layer's forward authorability — #6 isolates it, #9's
  capstone (computed / `servedBy` / `derivesFrom`) builds directly on it, and the
  `topology:appview` coverage axis ticks on exactly these nodes.
- **What would resolve it:** a ruling per gap (any mix of template arms, dispatch rank,
  compare rule, or fixture edits — the user's call, made outside the replay author's
  remit); replay #6 then re-scripts its T16 steps.
- **Blocks:** replay #6 (draft parked at `../appspec-wizard/src/engine/replay-06.test.ts`,
  skipped, blocked steps marked); replay #9. Note replay #6's fifth divergence — the
  species-B `parameterizes` edge on c-place-search — was DQ-58's facet (b), ratified
  2026-08-16 (T15 routes T11 at the input); #6's re-script picks it up for free.

### DQ-64 — Fixture #8's `card:req-fanout` is unreachable: one requirement can never bind several data types, and T15 can never fan it out into per-type components

- **Raised by:** replay #08 — 2026-08-20
- **Status:** promoted → decisions.md 2026-08-20
- **Maps to:** a new question (the flow-coverage cousin of DQ-58/DQ-60: a committed fixture
  state no forward engine session reaches). The #8 co-spec names `card:req-fanout` as a
  first exercise; no ratified template mechanism implements it.
- **What the run hit:** In plain terms: the #8 calendar app has one requirement, r3 ("add
  and update upcoming dated items manually"), that spans five different kinds of dated item
  — Event, Deadline, TicketRelease, Todo, Note — each its own data type (the DQ-31 ruling:
  the kinds genuinely diverge, so they are distinct types). The committed fixture therefore
  gives r3 a `dataTypeIds` list of five entries, gives the calendar's read requirement r4
  the same five, and fans r3 out into five add-forms, each form binding r3 plus exactly ONE
  of the five types. The replay run got through the interests branch and through modeling
  the first dated type (Event, including its seeded origin) and then stopped: after Event
  attached to r3, the wizard never asks r3 the "what thing does this involve?" question
  (T6) again. Three template facts each independently make the fixture unreachable:
  (a) T6's trigger fires only while a requirement's `dataTypeIds`/`methodIds` are empty,
  and nothing ever re-queues T6 — so a requirement attaches at most one data type, ever;
  (b) new data types are created only through some requirement's T6 (`new` /
  `already-on-network`), so the five dated types cannot all come into existence via r3 and
  r4 (two requirements ⇒ at most two creations); (c) even granting a five-type r3, T15's
  formation copy rule gives every group the UNION of its requirements' type edges — five
  form groups binding `["r3"]` would all carry the identical five-entry `dataTypeIds`,
  never the fixture's one-type-per-form bindings. The blocked step is marked in the draft
  `appspec-wizard/src/engine/replay-08.test.ts` (suite-skipped). Note the stop is ONLY this
  layer: #8's other firsts — the union render (T12 `union`), the seeded origin (T17), the
  singleton (T7) — are all scriptable as-is.
- **Options:**
  1. **A T6 re-offer loop ("does this involve another thing?").** After a type completes
     (or an existing type attaches), T6 re-fires / is re-queued on the same requirement
     until the builder says "no more". Gets r3 and r4 their five types. Trade-off: every
     single-type requirement — the overwhelmingly common case — gains an extra beat to
     decline; and this alone does NOT produce the per-form bindings (fact (c) still
     stands), so it needs pairing with option 2 or 3.
  2. **T15 per-group type subsetting.** Give a T15 group an optional `dataTypeIds` (a
     subset of what the copy rule would produce) so a fan-out group can bind one member
     type. Trade-off: component bindings stop being purely derived facts — the copy rule
     gains a user override the validator must bound (subset-only?); needs option 1 (or 3)
     to get the types onto the requirement in the first place.
  3. **A first-class fan-out arm.** Model `card:req-fanout` as its own construct — e.g. a
     T15 arm ("this requirement fans out one component per bound type", auto-naming or
     eliciting a component per type and auto-subsetting each binding), possibly with the
     multi-type attach elicited in the same move. Trade-off: a new construct to ratify and
     an elicitation script to design, but it matches the co-spec's own card and keeps the
     common path untouched.
  4. **Refit the fixture/co-spec instead.** Split r3 into five per-kind do-data
     requirements. Trade-off: it rewrites a committed true-document plus the co-spec
     narrative whose stated point is req-fanout; and it does not fully cover r4 — the
     union read is deliberately ONE requirement over five member types (splitting it into
     five reads contradicts the single merged surface), so r4 still needs a multi-type
     attach from options 1–3 (T12's union payload writes `bindings.union` only, not the
     requirement's `dataTypeIds`).
- **At stake:** whether one requirement can span several data types at all. The fixture's
  fan-out shape and the union display's requirement-level member set both hang on it, and
  any later heterogeneous fixture will re-hit it. Choosing a mechanism also fixes where
  the elicitation cost lands (every requirement vs. only fan-out ones).
- **What would resolve it / what the run needs to proceed:** a ratified mechanism for
  (i) attaching further data types to an already-typed requirement and (ii) forming
  per-type components whose bindings subset the requirement's type set — or a ratified
  revision of fixture #8 + its co-spec. The replay then scripts a3/a4 to green.
- **Blocks:** replay #8 (`fixtures/08-interests-calendar.appspec.json`); the how-to's
  "Remaining fixtures" #8 line stays until then.

### DQ-65 — The DQ-64 attach loop cannot create a SECOND new data type on the same requirement: T7/T8's per-requirement ledger keys block the repeat modeling sub-flow

- **Raised by:** replay #8 — 2026-08-20
- **Status:** promoted → decisions.md 2026-08-20 (DQ-64 addendum)
- **Maps to:** DQ-64's ratified mechanics (the T6 attach loop), one gap deeper; the engine-side cousin of finding 20 (which keyed T7/T8 to the routing requirement so *different* requirements' drafts don't collide). Blocks fixture #8's `card:req-fanout`.
- **What the run hit:** Plain story first. Fixture #8 has one requirement, r3 ("add and update upcoming dated items manually"), that must end up owning FIVE newly-created data types — Event, Deadline, TicketRelease, Todo, Note. Under DQ-64 the session does this by answering the "what thing does this involve?" question (T6) with "new" five times: each "new" runs the modeling sub-flow — "do you keep several?" (T7), "what's it called?" (T8), then the field questions — and then T6 re-offers on the same requirement. The FIRST "new" works end to end (Event is fully modeled, seeded origin and all). The SECOND "new" — replay step 43 — is accepted by the engine (it sets a fresh prospective-type draft) but the cardinality question never comes: T7's invocation is keyed `T7:r3` in the session's asked-ledger, that key was recorded when Event's T7 was answered, and the engine's enqueue admits only trigger hits NOT already in the ledger. There is no explicit `T6→T7` route (unlike `T6→T6` and `T6→T16`) and nothing un-ledgers T7/T8 (only T15's join declares `reopens`, and only for T12). So T7 never re-fires, T8 (queued only by T7) never runs, the draft sits orphaned in session state, and the second type can never be created. The engine re-asks the T6 re-offer instead — a loop that can attach *existing* types forever but create only one *new* one, ever, per requirement. Counting escape routes: every fixture type is `source:"new"`, so `already-on-network` (which creates the type itself, no T7/T8) is not a legal stand-in; the five dated kinds' only possible creators are r3 and r4 (r1/r2 are fixed to dt-interest, r5 to dt-settings), and each can create at most one — five types cannot come from two first-`new`s. No forward session reaches the fixture. The engine's own DQ-64 tests never hit this: they pre-seed the types in the snapshot and drive the loop with `existing` attaches only.
- **Options:**
  1. **An explicit `T6→T7` route** (the mechanism already used for `T6→T6`, `T6→T16`, and the T9 loop): a `new` answer directly enqueues T7 at the requirement, bypassing the asked-ledger. Cost: the explicit-route table grows another engine special case; T8 still rides T7's `queues`, so one route suffices — but the "routed item bypasses the ledger" exemption widens.
  2. **T6's `new` arm declares `reopens` for T7/T8 on its requirement** (the DQ-53 mechanism: delete the ledger keys so the standing triggers re-fire on the sweep). Cost: `reopens` was designed for *re-confirming* an existing answer (T12 after a join); stretching it to "a fresh question about a fresh draft" blurs that meaning.
  3. **Re-key T7/T8's ledger identity per draft** (finding 20's fix taken one level deeper — e.g. the target carries a draft ordinal, or the key includes a per-draft nonce). Cost: targets become synthetic strings the replay harness and scripts must mirror; finding 20's clean "target = the routing requirement" rule is lost.
  4. **Amend DQ-64 / the fixture instead of the engine:** rule that one requirement may *attach* several types but *create* only its first new one, so #8's a3 must break down into per-kind requirements (or the kinds must be created elsewhere). Cost: changes committed fixture #8 and the co-spec's `card:req-fanout` narrative — the very state DQ-64 was ratified to reach — and re-opens the one-requirement-five-forms design.
- **At stake:** whether `card:req-fanout` over freshly-modeled kinds is honestly reachable — DQ-64's headline case. #8's five divergent kinds are the motivating example; any future fixture where one intent yields several new types hits the same wall. Choosing a ledger-bypass mechanism (1–3) also sets precedent for every "the same question, legitimately again" situation.
- **What would resolve it:** a ratified ruling picking the repeat-T7/T8 mechanism (or amending DQ-64/the fixture), applied to the engine. The replay script is otherwise complete — its prefix replays green through the second `new` and the remainder is the full intended transcription.
- **Blocks:** replay #8 from its marked step (the second `new` on r3) — r3's remaining four kinds, r4's five-type union read, the T15 subset fan-out, c-calendar's union T12, and the single-view close are all downstream. The suite skips replay #8 until then.

### DQ-66 — The navigation question fires before the views it should link exist (and it never re-fires)

- **Raised by:** example #22 ("If you like…"), the first **driven** run — 2026-08-24
- **Status:** promoted → decisions.md 2026-08-27
- **Maps to:** a new question — worklist ordering territory (the same family as the queued
  DQ-50 "T0-before-T1 is worklist ordering" note); touches the flow's re-offer/ledger
  rules, not the schema.
- **What the run hit (the story, from scratch):** The app has six catalogs (movies, songs,
  albums, musicians, books, authors). Each catalog is a list component; clicking an item
  opens that thing's own detail page. In the flow, saying "clicking opens a detail page"
  (the drill-down answer, template T11) **creates the detail page's view immediately**. The
  catalog pages themselves, though, don't exist yet at that point: under the standing
  defer-placement idiom, the top-level pages are only created at the very end, in the
  placement pass (template T20). So mid-session the document briefly holds *only* the six
  detail views. That count tripped the navigation question (template T10 — "here's a menu
  linking all your views — keep, change, or remove?"), which triggers on "two or more views
  exist." It jumped ahead of the six pending placement questions. At that moment the only
  views a menu could reference were the six detail pages — and a menu between detail pages
  is meaningless; the menu the app actually needs links the six *catalog* pages (plus a
  follows page from a later round). T10 is also asked **once, ever** (an asked-ledger in
  its trigger), so "answer it later" is not an option the flow offers.
- **The wall as declared:** `no-legal-answer` at T10. The session file
  (`../appspec-wizard/sessions/archive/22-if-you-like.2026-08-24-dq66-wall.json`) holds the full transcript and the
  wall's `need` verbatim; the question as presented offered `menu / forward-back / direct`
  plus keep/change/remove over the six detail views only.
- **Why no fixture ever hit this:** every replay that has chrome navigation (#11 menu,
  #12 forward-back, #13 direct) built its views through the final placement pass with no
  drill-downs, so T10 fired *after* all views existed; every replay with drill-down detail
  views (#3, #6, #9) declined navigation. The combination "drill-down-created views + chrome
  navigation" had never been exercised — the driven run's first genuinely new state.
- **Options (laid out, not recommended):**
  1. **Order the worklist so placement precedes navigation:** let the pending T20
     (placement) items drain before a triggered T10 takes the floor. Cost: a global
     worklist-priority rule where today floor-taking is trigger-order; may ripple into
     other trigger-vs-queue races (the DQ-50 family).
  2. **Drop T10's asked-ledger — re-offer navigation when the view set grows:** T10
     becomes re-offerable (like T6's attach loop), each firing proposing a menu over the
     *current* views; the last firing is the binding one. Cost: re-answer/supersede
     semantics for a component that was already created whole (the nav component's
     config would need revision machinery the flow deliberately lacks).
  3. **Add an explicit late door — a `revisit-nav` user event** (the DQ-52 `revisit-fields`
     / DQ-60 `revisit-method` pattern): T10 declined mid-session stays declinable, and the
     builder re-opens navigation deliberately once the real views exist. Cost: one more
     out-of-loop event; the honesty rule (DQ-63) needs a story for when firing it is
     plausible.
  4. **Sanction forward references in nav answers:** allow the menu to name view ids the
     defer-placement pass will mint later (validated at emission, not at answer time).
     Cost: breaks the "every domain value is a VIEW REFERENCE, never free text" invariant
     mid-session; the late-reference precedents (DQ-52/DQ-60) chose explicit doors over
     forward promises, so this would reverse that stance.
- **At stake:** whether chrome navigation is usable at all in any app whose lists drill
  into detail views — under current rules those apps can only ever decline navigation.
  That is most catalog-shaped apps, so the gap is broad, not a #22 quirk.
- **What would resolve it:** a ruling picking one mechanism (or a different cut), promoted
  into `decisions.md`, propagated into `notes/wizard-flow.md` (T10's trigger/ledger prose)
  and the engine, plus — for options 2/3 — the re-offer/event semantics spelled out.
- **Blocks:** example #22 entirely (the driven session stopped at the wall; rounds still
  unexpressed: create-missing-thing, follows + Bluesky import, the follows-filtered
  recommendation lens — including anticipated pressure points 1 and 2, which the run never
  reached).
- **Prepared for ruling (2026-08-27):**
  - *The story, from scratch:* App #22, "If you like…", is a shared catalog of six kinds of
    things (movies, songs, albums, musicians, books, authors) where people publish "if you like
    X, try Y" recommendations and read only the ones written by people they follow. The builder's
    first intent was "browse, filter and search the six catalogs." The wizard modeled six thing
    types, six reads, six methods and six list components, then asked the drill-down question
    (T11, "when someone selects an item in this list, what happens?") six times; "open a detail
    page" creates that page on the spot. The catalog pages themselves are made only by the
    placement pass (T20, "which page does each piece go on?"), and its six questions were queued
    but waiting. So the document briefly held six detail pages and nothing else, which tripped
    the navigation question (T10, "here's a menu linking all your views — keep, change, or
    remove?"), which fires once two or more pages exist. It took the floor at step 105, ahead of
    the six placements. **One correction to "What the run hit" above:** trigger order did not put
    T10 first. The worklist (the queue that picks the next question) follows the DQ-50 rule —
    finish one intent's questions before another's — and prefers items tagged with the intent in
    progress. Placement questions are global and carry no tag; the T10 queued by the drill-down
    answer carried intent a1's tag, so it beat six earlier-queued untagged placements.
    `Worklist.next()` on main confirms it (the in-chain pool is taken first). T10 is also asked
    once, ever: the asked-ledger (the session's memory of questions already put, kept so a
    declined default does not re-fire) blocks a second firing. The floor offered `menu (max 1) /
    forward-back (max 1) / direct (multiple)` over the six detail pages; the wall's `need` reads
    in part: keep or customize "can only reference the six detail views … decline permanently
    forfeits chrome nav leaving the six catalogs unreachable, and answering with not-yet-minted
    view ids … has no sanctioning idiom." The driver declared `no-legal-answer`. The run's own
    legibility note: nothing on screen says the question never returns, so a real builder would
    most likely decline and ship six catalogs with no way to reach them.
  - *Precedents:*
    - 2026-05-27 DQ-6 — navigation is page-level structure, gated behind two or more pages and
      auto-defaulted as the inherited wizard does. Every option keeps that trigger; option 1
      changes when it dispatches, option 2 how often it fires.
    - 2026-06-21 DQ-34 — two or more pages with no navigation is a legal finished app. Why a
      decline is legal, and why no gate reports an unreachable page (the silent outcome options
      1 and 3 leave for a page added late).
    - 2026-06-23 DQ-37 / 2026-07-03 DQ-45 — the menu's config shape and must-match component
      type. No option changes the shape; option 2 rewrites a config written whole, option 4 adds
      an emission-time check on the page ids it names.
    - 2026-07-03 DQ-48 — the placement pass is created (default: one page holding everything);
      the generation gate catches unplaced components, not unreachable pages. The late minting of
      pages is this ruling's design.
    - 2026-07-23 finding 10 — the asked-ledger is session state; "T10's declined default menu"
      is its named example. Option 2 carves T10 out; the others keep it.
    - 2026-07-31 DQ-50, its 2026-08-01 addenda, 2026-08-16 DQ-58(a) — depth-first per intent,
      queued order within a chain, six invariants added one at a time from forcing examples. The
      cause of the early firing; option 1 adds a seventh invariant in the same style, though
      DQ-50 also rejected "layer priority" as a policy, which placement-before-navigation
      resembles in miniature.
    - 2026-08-02 DQ-52 / 2026-08-19 DQ-60 — a reference to something not yet existing is handled
      by an explicit user event, never a forward promise; DQ-52 also rejected a wizard-led
      trigger extension. Supports option 3's shape; option 4 reverses it for navigation; option
      2's automatic re-ask is the wizard-led move DQ-52 declined (2026-08-17 DQ-61 later ruled an
      end-of-chain intake re-offer "not an interruption," which option 2 could cite or not).
    - 2026-08-03 DQ-53 — a join re-opens a realization via the `reopens` hook; a general
      "revisit a component" event was rejected as wider than its example. Option 2 is the first
      template to re-open itself; option 3's event is narrower than the rejected one.
    - 2026-08-17 DQ-63 — replays declare user events with motivation and timing, and a
      timing-sensitive event "is a UX fragility worth a DQ." Option 3's event is
      timing-sensitive. **Pulls against DQ-52/DQ-60**, which point to a user event.
    - 2026-08-16 DQ-58(b) — the item-level `routed` sweep exemption; option 3 leans on it.
  - *Per option:*
    1. **Placement first.** A seventh dispatch invariant: a queued T10 waits while any T20 is
       pending, across chains. Cost: a cross-chain rule where the six existing ones are
       within-chain or at intake; and it fixes only the "fires too early" half — a page added in
       a later round never joins the menu and nothing says so. Trial (`option-1.md`): 14 non-test
       lines, 158 tests, no replay moved; #22 got three rounds further; a probe emitted with the
       follows page unreachable and no gate item. Consistent with DQ-50's practice and finding
       10; leaves DQ-34's silent unreachable page. At the screen: place, then link — reads
       naturally; but the menu's contents depend on the order intents were voiced.
    2. **Re-offer when the page set grows.** T10 loses its once-ever key, fires whenever the
       page set differs from the last one it asked about; the latest answer replaces the menu (a
       decline removes it). Cost: the revision machinery the flow deliberately lacks — about
       twenty lines of replace/remove logic, a persisted session field, a template re-opening
       itself. Trial (`option-2.md`): 156 tests, none new, the new paths covered by no fixture;
       T10 fired three times; the third firing picked up the follows page unprompted; the revised
       menu lands on a new page only if the builder named it at that page's placement. Carves
       T10 out of finding 10 and DQ-61's examples; sits beside DQ-52's posture. At the screen:
       the same prompt three times; the first still asks the builder to decline without being
       told it returns, and a later "keep" silently overwrites a customized menu with the default.
    3. **A "revisit navigation" door.** A sixth user event re-queues T10 when two pages exist and
       no menu does; refused otherwise. Cost: one more affordance to know about; and once a menu
       exists the door is shut, so a top-level page added after it is stranded. Trial
       (`option-3.md`): 31 non-test lines, 160 tests; the only main session that emitted (13
       pages, a seven-item menu) — though that rests on its driver answering the later method
       question the other three walled on. Matches DQ-52/DQ-60 and DQ-58(b); strained by DQ-63's
       timing signal. At the screen: the first question is unchanged; "remove it, come back
       later" is invisible without a guidance sentence; the timing burden is the builder's.
    4. **Forward references.** T10 says a menu may name pages not yet created; the promise is
       checked only at emission. Cost: reverses DQ-52/DQ-60 for navigation alone; a broken
       promise ends in a dead end at finish with nothing left to answer. Trial (`option-4.md`):
       157 tests; seven promised pages, all kept; a side session emitted; a second that stopped
       early walled `incomplete-document` with no door. Also required surfacing `guidance` for
       every template, which the engine never did. At the screen: the permission is on the
       question, the obligation is not on the placement question; a typo in a page id surfaces
       only at finish.
  - *What the evidence settles / does not settle:*
    - Settles: each mechanism carries #22 past the wall and moves none of the 19 replays; the
      early firing is the DQ-50 chain preference; only option 1 stops it, the others make it
      survivable; a page added after the menu exists is picked up only under option 2 (or under 4
      if promised); the gate is silent about an unreachable page under every option; no fixture
      reaches the drill-down-plus-chrome state, so the new paths rest on one driven session and a
      few unit tests.
    - Does not settle: whether the first question should ever be asked over detail pages;
      whether replacing a whole menu is "revision"; whether "decline now, return later" is fair
      to ask; what a broken promise should do; whether the default menu should list detail pages
      at all (every trial trimmed a twelve- or thirteen-item default — adjacent, not this
      question). Separately: all four trials reached the same wall or near-wall at the round-4
      method question (T16, "recommendations from people I follow" — no slot for a reader-relative
      filter on an aggregation). That is the co-spec's anticipated pressure point 1, independent
      of DQ-66, and needs its own queue entry.
  - *The questions only the user can answer:*
    1. Should the wizard ever propose a menu before the pages a menu would link exist, or should
       the navigation question always wait until placement has run?
    2. When a later intent adds a top-level page after a menu exists, should the menu be revised
       automatically, only on the builder's request, or not at all?
    3. Does replacing an already-created menu whole count as the revision machinery the flow
       deliberately lacks, or is a page-set-driven re-ask an ordinary forward step?
    4. Is a promise to a page that does not exist yet acceptable in a navigation answer, given
       DQ-52 and DQ-60 chose explicit doors over promises — and if so, what happens when it is
       broken?
    5. Is "decline now, come back later" a fair thing to ask of a builder if the prompt says so,
       or must the honest first answer always be final?
    6. Is a page nobody can reach a defect the generation gate should report, or a legal outcome
       under DQ-34?
  - *Propagation, per option* (each trial drafted the flow prose on its branch; none touches
    `open-questions.md`, whose flow slivers live in `wizard-flow.md` OQ-flow-4; every option
    re-drives #22 from step 105 and meets the T16 wall next):
    1. `decisions.md` ruling, noting T10 stays asked-once. `wizard-flow.md`: *Two layers*
       invariant list, T10 *Trigger*, one T20 *Interplay* sentence, one T11 clause — branch
       `trial/dq66-opt1`, `docs/proposed-flow-DQ-66-option-1.md`. `schema/v0.md`: nothing.
       Engine: `src/engine/worklist.ts` + tests, `docs/replay-authoring.md`. Replays: none move.
    2. `decisions.md` ruling plus carve-outs of finding 10's and DQ-61's "declined T10" examples.
       `wizard-flow.md`: T10 *Trigger*, *Mutation*, a "last firing binds" bullet, the ledger
       paragraph of *Two layers*, one T20 and one T11 clause — `trial/dq66-opt2`,
       `docs/proposed-flow-DQ-66-option-2.md`. `schema/v0.md`: nothing. Engine:
       `src/templates/t10-nav.ts`, `src/templates/support.ts`, `src/engine/engine.ts`,
       `docs/replay-authoring.md`; the re-fire/replace/remove paths need tests. Replays: none move.
    3. `decisions.md` ruling with the DQ-63 honesty story and what the event refuses.
       `wizard-flow.md`: T10 *Trigger* plus a "sixth user event" bullet, one T20 and one T11
       sentence, the event enumeration, an OQ-flow-4 paragraph — `trial/dq66-opt3`,
       `docs/proposed-flow-DQ-66-option-3.md`. `schema/v0.md`: nothing. Engine:
       `src/engine/engine.ts`, `src/engine/replay.ts`, `src/driver/driver.ts`, `docs/driving.md`,
       `docs/replay-authoring.md`. Replays: none move; a future #22 replay declares
       `revisit-nav ×1` with a precondition.
    4. `decisions.md` ruling recording the DQ-52/DQ-60 reversal for navigation and the broken-
       promise behaviour. `wizard-flow.md`: T10 *Response mode*, *Mutation*, a *Forward
       references* bullet, T20 *Interplay*, a T19 note — `trial/dq66-opt4`,
       `docs/proposed-flow-DQ-66-option-4.md`. `schema/v0.md`: no shape change; a note that
       `viewIds ⊆ views` is checked at emission. Engine: `src/templates/t10-nav.ts`,
       `src/engine/engine.ts` (`holes()`, `present()` surfaces `guidance`),
       `docs/replay-authoring.md`, `docs/driving.md`. Replays: none move.

### DQ-67 — An aggregation query cannot be scoped to the caller's own records: "recommendations from people I follow" has no method vocabulary

- **Raised by:** example #22 ("If you like…", the first driven app) — 2026-08-27, the re-drive
  after the DQ-66 ruling. Session: `../appspec-wizard/sessions/22-if-you-like.json`
  (step 273, `no-legal-answer`). The co-spec named this in advance as pressure point 1; all
  four DQ-66 option trials reached the same floor.
- **Status:** promoted → decisions.md 2026-08-28
- **Maps to:** a new question (no open OQ; no parked P-slot). Touches the ratified
  aggregation/derivation line — DQ-21 (`served:"appview"` = collect and merge existing records
  across repos), DQ-26 (`served:"computed"` = derive values present in no record), DQ-23
  (`input` = the one per-call caller parameter), DQ-28 (`derivesFrom` = a computed method's
  corpus, paired with `computed`). The co-spec's pre-identified block item: pressure point 1.
- **What the run hit — the story from scratch.** "If you like…" is a social recommendation
  catalog. Everyone contributes to shared catalogs of movies, songs, albums, musicians, books,
  and authors, and anyone can publish a recommendation of the form "if you like this movie,
  you might also like that one", with an optional note. Every recommendation is a public
  record in its author's own repo. The app's one deliberate twist is the **reading lens**: when
  I open a movie's page, I do not see everyone's recommendations for it — I see only the ones
  written by **people I follow**. "People I follow" are Follow records I own in this app (one
  per followed person, holding their handle or DID), added by hand or copied in once from my
  Bluesky follows. There is no "everyone's recommendations" view at all; the follows lens is
  the only one. So the read is: gather every recommendation record for this movie across
  everyone's repos, then keep only those whose author is in my own Follow collection.

  The session had expressed everything up to that point: the six catalogs, the create forms,
  the follows page with its import picker, and the six Recommendation types (a link from one
  thing to another of the same kind, plus a note). At the attach loop's decline the read was
  declared `aggregated` (served by gathering across everyone), which queues the **method
  question** (T16) — the step where the wizard asks the builder to describe the server-side
  query that serves an aggregated read: its name, whether it is a query or a procedure, how it
  is served, what it returns, and its caller parameter. The floor, verbatim:

  > **Author an appview/computed query method and bind it to its read** (T16, target
  > `r-see-movie-recs`, answer `a4`)
  > Is this an existing query of this app, or a new one? If new: name it, its kind, how it is
  > served (an aggregation across everyone, or a derivation), what it returns, and its caller
  > parameter if any. Default engine: the app's own — or pick a published engine by DID.
  > Choices: getMovies, getSongs, getAlbums, getMusicians, getBooks, getAuthors, new, query,
  > procedure, served: appview / computed / unset.

  The answer shape offers `served` (appview or computed), `returns` (one type, list or not),
  `input` (one caller-parameter type — here the movie whose page is open), `derivesFrom` (the
  corpus a *computed* derivation reads), `servedBy` (which engine), and a free-text
  `description`. Nothing in it says "restrict the aggregated records to those whose author is
  in one of the caller's own collections". The wall's `need`, verbatim:

  > The read on the floor is 'on a movie's page, see the recommendations for it written by
  > people I follow' — an aggregation of EXISTING Movie recommendation records across everyone's
  > repos (input: the movie on the page), restricted to records whose author appears in the
  > caller's own Follow collection (Follow.person). The co-spec makes this the app's only
  > reading lens: there is no everyone's-recommendations read. No presented option expresses
  > the restriction. served:appview is the aggregation marker — collect/merge existing records
  > across repos, with one caller parameter (input) — and has no slot that scopes the corpus to
  > the caller's follows; input is already the movie and takes one type. served:computed is the
  > derivation marker — a method that derives values present in no source record — and
  > derivesFrom is that derivation's corpus; nothing here is derived, the records are returned
  > as they are, so computed + derivesFrom [dt-movie-rec, dt-follow] would mis-declare an
  > aggregation as a derivation (#9's getRecommendations pairs them because collaborative
  > filtering does derive new values). Binding an existing query (getMovies etc.) is the wrong
  > return type. Writing the filter into the method's free-text description carries the app's
  > defining lens outside the vocabulary, where nothing checks or generates it — three of four
  > DQ-66 trials rejected that reading and the user has not ruled otherwise. The need: a way for
  > an aggregation query to declare a caller-relative corpus scope — filter the aggregated
  > records by a field/author relation against one of the CALLER's own collections (here: author
  > DID in the caller's Follow.person set) — as a first-class slot beside input/returns, or a
  > ruling that the description is where it lives. First exercise of a follows-filtered
  > aggregation; #9's follow graph feeds a computed derivation, not an aggregation filter, so no
  > fixture covers it. The same wall would repeat on the five sibling reads (songs, albums,
  > musicians, books, authors) queued behind this one.

  Why the nearest precedent does not cover it: example #9 (media ratings) has a
  `getRecommendations` method that reads the follow list and everyone's ratings — but it
  *computes* new suggestions by collaborative filtering, so it is honestly `computed` with
  `derivesFrom ["dt-follow","dt-rating"]`. Here nothing is computed: the recommendation records
  are returned exactly as their authors wrote them, just fewer of them.
- **Options** (laid out, not recommended):
  1. **A new slot on aggregation methods: a caller-relative scope.** Something like
     `scope: { by: "author", in: { dataTypeId: "dt-follow", field: "person" } }` — "keep only
     records whose author is a value of the caller's own Follow.person". The method question
     gains one more thing to ask when the builder says "aggregation". *Costs:* a new schema
     slot with its own small grammar (which record property — author, a field — matched
     against which of the caller's collections); the first place the method vocabulary refers
     to the *caller's* data rather than a parameter; the generator must honor it; it is
     exactly the kind of construct the closed-top vocabulary has so far kept out (P7's line:
     the spec declares shape, the engine computes).
  2. **Let `derivesFrom` ride on an `appview` method too**, meaning "this aggregation also
     reads these caller-owned collections while filtering". Same `derivesFrom
     ["dt-follow"]` as #9, on a `served:"appview"` method. *Costs:* DQ-28 defined `derivesFrom`
     as a computed method's corpus and the schema comment says it pairs with `computed`; the
     line "aggregation collects, computation derives" blurs, and the slot would no longer say
     *what* the relation is (author-in-follows is implied, not stated) — a reader of the spec
     would have to guess how the follow list is used.
  3. **Call it a derivation: `served:"computed"`, `derivesFrom ["dt-movie-rec","dt-follow"]`.**
     Treat "filter through my follow graph" as computation, the #9 reading. No schema change.
     *Costs:* mis-marks the app — `computed` ticks a different architecture axis than
     `appview` (only `appview` counts as the cross-repo aggregation, A7), so the spec would say
     the app has no aggregation reads when its whole catalog is one; and the DQ-26 definition
     ("derives values present in no source record") is false here. Every follows-filtered
     feed, the most common shape in social apps, would become a "derivation".
  4. **The description carries it** (the option-3 trial's reading): `served:"appview"`,
     `input` the movie, and the free-text description says "only recommendations by people
     the caller follows". Search and filter inside a catalog list were already treated as
     implementation detail beneath the spec's altitude in round 1; this extends that stance
     to the follows filter. No schema change; the run continues at once. *Costs:* the app's
     defining lens is invisible to anything that reads the graph — nothing checks it, nothing
     generates it, and a spec reader sees six ordinary "get recommendations" aggregations.
     Three of the four DQ-66 trial drivers declined this reading as dishonest to the co-spec's
     decision 3 ("the only lens").
  5. **The lens is not the method's job: aggregate everything, filter on the client.** The
     method stays a plain aggregation of all recommendations for the movie; the follows lens
     is expressed as a data-flow edge — the follow list component feeds (`parameterizes`) the
     recommendations list, the way an input control feeds a read (T11 species B). *Costs:*
     the follows-only guarantee becomes a UI-side filter over data the app already fetched,
     which is a different product (the co-spec says no everyone's view exists, not that one is
     hidden); the wire vocabulary was made for a user-facing input control, not an ambient
     collection; and it would put the follow list on every detail page, or invent an invisible
     component.
- **At stake:** whether the method vocabulary can express the most common social-app read —
  "things from people I follow" — without either misusing the aggregation/derivation
  distinction or pushing the app's defining behavior into prose. Choosing wrong either
  swells the closed top with a filter grammar (option 1, and where does it stop: "not from
  people I block", "only from the last week"?) or leaves any follows-scoped, blocks-scoped,
  or list-scoped feed inexpressible in the spec, which would make many of roadmap B's
  candidate apps un-specifiable at their defining feature. It also decides what `derivesFrom`
  means from here on (options 2 and 3 both stretch it).
- **What would resolve it / what the run needs to proceed:** a ruling on which of the five
  shapes (or another) is the honest expression, and if a slot is added, its name and grammar
  in `schema/v0.md` plus the method question's extra sub-question in `notes/wizard-flow.md`
  and `../appspec-wizard/src/templates/t16-*.ts`. The session then resumes from the saved
  file at the same floor — six method questions (one per kind), the twelve recommendation
  components, their placement on the six detail pages, and emission are all that remain.
- **Blocks:** example #22's completion (and with it C4 step 4's done-gate and roadmap B).
  Nothing else in the queue depends on it; the DQ-66 half of the session is done and needs no
  further ruling.
- **Prepared for ruling (2026-08-27):**
  - *The story, from scratch:* App #22, "If you like…", is a shared catalog of six kinds of
    things (movies, songs, albums, musicians, books, authors). Anyone adds things to the catalogs
    and anyone publishes a recommendation: "if you like this movie, you might also like that one",
    with an optional note. Every recommendation is a public record in its author's own repo. The
    app's one twist is how recommendations are read: on a movie's page you see only the ones
    written by people you follow, where "people you follow" are Follow records you own in this
    app (added by hand or copied once from Bluesky). There is no "everyone's recommendations"
    view at all — that is settled product intent (co-spec decisions 8–10). The wizard had
    already expressed the six catalogs, the create forms, and the follows page with its import
    picker. For the read "on a movie's page, see the recommendations for it written by people I
    follow", the builder told the attach step (T6, "what thing does this involve?") that the read
    is *gathered across everyone*, which queues the **method question** (T16) — the step where
    the builder describes the server-side query behind such a read: its name, how it is served,
    what it returns, and its one caller parameter. The question offers two ways a query is served:
    an **aggregation** (`served:"appview"` — collect existing records across everyone's repos)
    or a **derivation** (`served:"computed"` — work out values present in no record, like #9's
    collaborative-filtering recommender, which also names the collections it reads over in
    `derivesFrom`, its **corpus**). The caller parameter (`input`) is already the movie. Nothing
    in the question can say "and keep only the records whose author is in my own Follow list".
    The driver declared `no-legal-answer` at step 273; the same wall waits behind it for the five
    sibling reads. Five option trials (`notes/trials/dq-67/`) each replayed the 273 answers with
    the floor matching at every step and drove on; four emitted, one (option 5, reading A) walled
    again twenty questions later.
  - *Precedents:*
    - 2026-05-24 meta-pattern — a behavior's presence and I/O shape are declared by reference;
      its logic is implementation. Option 1 reads the scope as shape (a named collection and a
      relation); options 4 and 5 read the whole filter as logic. Both sides can cite this line.
    - 2026-06-04 DQ-20 and its 2026-06-07 revision — an input folded into the one read it drives
      needs no edge (internal tie); an input that is its own component gets a `parameterizes`
      edge, and "search/filter inputs" were named as the expected first case. This is the
      framework's actual stance on search inside a list: beneath the altitude only when the input
      is not a separate component. See the note under option 4.
    - 2026-06-08 DQ-21 — the aggregation marker lives per query on the method; the A7
      coverage axis ticks on the presence of an appview-served method. Options 1, 2, 4, 5 keep the
      six methods on that axis; option 3 takes the defining read off it.
    - 2026-06-08 DQ-23 (P7 resolved) — `input` is the one per-call caller parameter; the static
      signature and the runtime data flow are separate things; the aggregation engine stays
      implementation. Option 1 leaves `input` untouched; option 5 adds a second runtime producer
      to a one-input method.
    - 2026-06-08 DQ-24 — #6's place search was modeled as a `do-ui` input feeding a read by a
      `parameterizes` edge, "realized, not hand-waved". Cuts against reading round 1's folded-in
      search as a ratified "search is beneath the spec" rule.
    - 2026-06-13 DQ-26 (part (a) unchanged 2026-06-22) — `computed` marks a derivation that
      "derives values present in no source record"; "aggregation collects/merges, computation
      derives". Option 3 contradicts the definition as written; option 1 and 4 keep it; option 2
      keeps it but blurs the corpus pairing.
    - 2026-06-13 DQ-28 — `derivesFrom` is a computed method's corpus: a pure static declaration,
      no edge, "pairs with `served:"computed"`", and its stated payoff was making a dependency
      *visible* in the graph rather than hiding it as ambient engine context. Option 2 widens the
      slot; option 1 copies its static/no-edge properties onto a new slot; option 4 chooses the
      invisibility DQ-28 rejected.
    - 2026-06-13 DQ-27 — #9's follow list is a live read of Bluesky, not owned records. Here the
      follows are owned single-writer records, which is why a "caller's own collection" slot
      (option 1) can even name them.
    - 2026-06-22 DQ-36 — a view's audience (owner vs visitor) is derived from topology and the
      meta-pattern, not declared; a declared construct is "reserved for the unforced private-read
      case". Supports the derive-don't-declare posture of options 4 and 5; but the follows lens is
      a caller-relative *read* restriction, close to the case DQ-36 set aside as unforced.
      **Pulls against DQ-28's visibility argument.**
    - 2026-07-03 DQ-44 — the client-realizable-floor test; appviews pass because a called method
      has an honest client-only floor. Also rejected an origin/method facet as "honest plumbing,
      dishonest map" because the app's core intent would map to nothing in the graph. That
      rejection bears on options 4 and 5 (the lens maps to prose or to a UI wire); the floor test
      bears on option 1 (a scope must be honorable client-side).
    - 2026-07-03 DQ-46 / DQ-47 — exactly one realizing component per requirement; every
      requirement bound, removed, or marked implicit before generation. Option 5's reading B
      realizes "see who I follow" seven times.
    - 2026-07-26 finding 13 — T6's read-serving follow-up: *gathered across everyone* vs *worked
      out by the app*. Option 3 would redraw that line so a caller-scoped read is "worked out".
    - 2026-08-17 DQ-62 — the wire arm pins a `do-ui` input as the edge's input end, recognized
      structurally. Option 5 names a `list` over a read as the input end instead.
    - #9's `getRecommendations` (DQ-26/28) — `computed` + `derivesFrom ["dt-follow","dt-rating"]`
      because collaborative filtering derives new values. The nearest fixture; it does not cover
      a filter that returns records unchanged.
  - *Per option:*
    1. **A caller-relative `scope` slot on aggregation methods.** `scope: {by:"author",
       in:{dataTypeId:"dt-follow", field:"person"}}` beside `input` and `returns`, asked as one
       more clause of the method question. *Cost:* a new slot with its own grammar (author or a
       field; which caller collection; which field), the first place the method vocabulary refers
       to the caller's own data, and a generator obligation. *Trial* (`option-1.md`): 111 source
       lines, 169 tests pass, emitted; all six methods carry the scope; the relation is stated in
       the slot itself. Two findings: no revisit door (a scope forgotten at authoring cannot be
       added later, unlike `input`), and the choice list grew from 10 to 48 because "the caller's
       own collections" was approximated by single-writer topology — see *does not settle*.
       *Consistent with* DQ-21/23/26/28 (an aggregation, unchanged records, static, no edge);
       *strains* DQ-36's derive-don't-declare posture and the closed-top growth line. *At the
       screen:* one added sentence and a guidance line that match how a builder already thinks
       ("only from people I follow"); the choice list is the weak spot.
    2. **Let `derivesFrom` ride on an `appview` method too**, read there as "the caller-owned
       collections this aggregation filters through". *Cost:* DQ-28's definition changes; the slot
       names the collection but not the relation (author-in-follows lives in prose). *Trial*
       (`option-2.md`): one guard removed, 17 lines, 168 tests, emitted; each method reads
       `served:"appview", derivesFrom:["dt-follow"]`. *Consistent with* DQ-21/26; *strains* DQ-28
       (the slot means two things by species). *At the screen:* one prompt sentence; the builder
       can name the collection but must write how it is used into the description and cannot tell
       whether that is enforced.
    3. **Call it a derivation** — `served:"computed"`, `derivesFrom ["dt-movie-rec","dt-follow"]`.
       *Cost:* the DQ-26 definition is false for this app; the defining read leaves the aggregation
       axis; every follows-filtered feed becomes a "derivation". *Trial* (`option-3.md`): zero
       source change, emitted; the first method whose corpus contains its own return type; the
       transcript's "gathered across everyone" (T6) and the method's `computed` disagree and the
       engine keeps only the latter. *Consistent with* DQ-28's pairing; *strains* DQ-21, DQ-26, and
       finding 13. *At the screen:* nothing changes; a builder would pick "aggregation" both times
       and never learn the flow wanted "derivation" — and nothing refuses the aggregation answer.
    4. **The description carries it.** Plain `appview` + `input`, with the rule in free text.
       *Cost:* no slot, edge, or id links any recommendation read to the Follow type; a graph
       reader sees six ordinary "all recommendations for X" aggregations — the exact shape of #6's
       `getReviewsForPlace`. *Trial* (`option-4.md`): zero source change, emitted; a JSON walk finds
       `dt-follow` only on the follows page's own nodes. *Consistent with* the meta-pattern read
       as "filters are logic"; *strains* DQ-28's visibility payoff and DQ-44's "dishonest map"
       rejection. **On the round-1 precedent this option cites:** in round 1 the driver classified
       "browse, filter, and search the catalog" as one `read` and never created a search input, so
       search was folded into the list — a driver's classification call, not a ruling; the engine
       asked nothing about it. The trials split because that fold matches DQ-20's "single-consumer
       input, internal tie" case, which is about *how a list is presented* to the same full set of
       records, whereas decision 10 says the follows lens changes *which records exist for the
       reader at all* and is not a control the reader operates. Whether that difference matters
       is the first user question below. *At the screen:* easy and misleading — the prompt says
       "across everyone", the opposite of the intent, and nothing says prose is the lens's only
       home.
    5. **Not the method's job: aggregate everything, filter on the client** via a
       `parameterizes` wire from the follow list to the recommendations list. *Cost:* the method
       declares an everyone's view, which decision 10 forbids "hidden or otherwise"; the wire was
       made for a user-facing input supplying one value, not an ambient collection. *Trial*
       (`option-5.md`): reading A (one existing follow list feeds six reads) walled — the edge is
       one string and nothing re-asks; reading B (a follow list on every detail page) emitted with
       34 components and "see who I follow" realized seven times. The engine accepted both only
       because it checks neither the wire's input kind nor the one-realizing-component rule.
       *Strains* DQ-23, DQ-46/47, DQ-62, and the co-spec. *At the screen:* the grouping question
       asks about "this input" when no input exists; the wire question shows drill-down choices
       only; reading A ships five pages with no lens and no warning.
  - *What the evidence settles / does not settle:*
    - Settles: the wall is vocabulary, not flow — every reading runs from the wall to emission
      with zero rejected payloads and no gate items. The engine enforces none of the
      aggregation/derivation line, so "no engine change" for 3, 4, 5 means unobserved, not agreed.
      Only options 1 and 2 put the Follow collection in a typed slot of the method; only option 1
      states the relation. Option 5's one-list reading cannot express six reads. Every option
      leaves the A7 axis unable to tell a scoped aggregation from a full one (option 3 by leaving
      the axis). Cost in lines is small everywhere (110, 20, 0, 0, 0).
    - Does not settle: whether a generator would honor any of the five (none exists). Where a
      scope grammar should stop (blocks, several scopes, time windows — none exercised). Whether
      decision 10 is a spec-level fact or a runtime fact. **A neighboring gap, from option 1's
      choice list:** in this vocabulary "everyone's records" are single-writer records that a
      method aggregates, so topology cannot tell a collection I keep for myself (Follow) from one
      everyone contributes to (Movie); 37 of 38 offered `scope in:` entries were wrong for that
      reason. Presentation on a placeholder UI, but structural underneath, and it would meet any
      option that names "the caller's own collections". Also common to all trials: nothing ties a
      method's `input` to the detail page's parameter except co-location (the #6 shape), and two
      co-spec gaps (does selecting a recommendation open its page; does a detail page show the
      thing's own fields) were answered by not inventing.
  - *The questions only the user can answer:*
    1. Is "which records the reader is served" — a restriction that depends on the reader's own
       records — part of the app's declared shape, or implementation beneath the spec like a
       search box inside a list? Put another way: is decision 10 something the AppSpec must be
       able to say, or something the generated app must merely do?
    2. If a query returns existing records unchanged but fewer of them, is it still an
       aggregation (the DQ-21/DQ-26 line holds), or does any dependence on the caller's own
       collections make it a derivation?
    3. If the spec gains a scope slot, is its grammar fixed now (author only, one scope,
       positive only) or grown per forcing example — and must a scope have a client-side floor
       under the DQ-44 test before it may enter the vocabulary?
    4. May one slot (`derivesFrom`) mean two things by species, with the relation left to prose?
    5. When no generator exists and nothing checks free text, is prose an acceptable home for
       the behavior an app exists for — or does DQ-44's "honest plumbing, dishonest map"
       rejection apply to prose as it did to a facet?
    6. May a `parameterizes` wire carry a whole caller-owned collection from a list rather than
       one value from an input control, and may one requirement be realized by several
       components?
    7. Neighboring: should the vocabulary be able to distinguish a collection the caller keeps for
       themself from one everyone contributes to, given that topology cannot?
  - *Propagation, per option:*
    1. `decisions.md` entry (a scoped feed is an aggregation; appview-only; edge-less; open
       edge cases); `open-questions.md` gains a scope-grammar question; `wizard-flow.md` § T16
       (draft: `../appspec-wizard-trials/dq67-opt1/docs/proposed-flow-DQ-67-option-1.md` —
       intro, a `scope` bullet, `served` clause, Queues, engine line, revisit paragraph);
       `schema/v0.md` `methods[].scope` (prose drafted in `option-1.md` § 7) plus the DQ-21 line
       and the T16 coverage row; `coverage-matrix.md` A7 note; engine: lift `trial/dq67-opt1`
       (`src/types/appspec.ts`, `src/templates/t16-method.ts`, `src/engine/engine.test.ts`,
       `docs/replay-authoring.md`); optionally a revisit-fill for `scope`; no replay moves;
       #22 resumes from the saved session at the same floor.
    2. `decisions.md` entry amending DQ-28; `wizard-flow.md` § T16 `derivesFrom` and `served`
       bullets (draft: `dq67-opt2/docs/proposed-flow-DQ-67-option-2.md`); `schema/v0.md`
       `derivesFrom` comment (delete "pairs with computed"); engine: lift `trial/dq67-opt2`
       (`t16-method.ts` guard, comments, `docs/replay-authoring.md`); no replay moves.
    3. `decisions.md` entry superseding DQ-26's definition and narrowing DQ-21; `wizard-flow.md`
       § T6 read-serving bullet and § T16 `served`/`derivesFrom` bullets (draft:
       `dq67-opt3/docs/proposed-flow-DQ-67-option-3.md`); `schema/v0.md` `served` and
       `derivesFrom` comments; `coverage-matrix.md` A7 NB; engine: comments only in
       `t16-method.ts` and `t6-attach-data.ts`; no code, no replay moves.
    4. `decisions.md` entry carrying the accepted cost; `wizard-flow.md` § T16 `description`
       and `served` bullets plus one prompt sentence (draft:
       `dq67-opt4/docs/proposed-flow-DQ-67-option-4.md`); `schema/v0.md` comment on
       `description?` and one clause on `served:"appview"`; engine: prompt string in
       `t16-method.ts` and one catalog clause; no code, no replay moves.
    5. `decisions.md` entry amending DQ-46/47's "exactly one" and DQ-62's wire; `wizard-flow.md`
       § T11 species B, § T15 wire and one-realizing-component line, § T16 one line (draft:
       `dq67-opt5/docs/proposed-flow-DQ-67-option-5.md`); `schema/v0.md` `parameterizes`
       comment and an explicit one-consumer line; engine: `t15-group.ts` / `t11-parameterizes.ts`
       if the input-end rule is to be checked rather than left permissive; reading A also needs a
       one-to-many edge (a schema change) — not drafted.
    Any option: the co-spec's two gaps and the `input`-to-page-parameter observation are
    separate items; #22's completion, C4 step 4's done-gate, and roadmap B wait on this ruling.

### DQ-68 — An aggregation's caller-relative scope can only match a *field's values*; "the asks aimed at my requests" needs to match the caller's own *records themselves*

- **Raised by:** example #24 (the "Demand" board, the first idea-list app) — 2026-08-29, driven
  session one. Session: `../appspec-wizard/sessions/24-demand-sites.json` (step 129,
  `no-legal-answer`). The co-spec named this in advance as pressure point 2 ("DQ-67's `in` scope,
  first exercise"). Run record and the floor verbatim: `examples/apps/24-demand-sites.md`
  § *Run record — driven session 2026-08-29*.
- **Status:** promoted → `decisions.md` 2026-08-30. **Resolution: option 1** — `in` may name a
  collection with no field, meaning the caller's records themselves (match by record
  identity); absence is the marker; the reference-typing refusal on `by` is in. The second
  wall (the parameter-relative supporters-across-a-merge count) queued separately as DQ-71.
- **Maps to:** **OQ9(a)** — the scope grammar's stopping point ("widenings wait for a forcing
  example"; this is one) — and **OQ9(b)**, the caller-kept vs communal presentation of the
  `scope in:` choices (the headers mislabeled the collection this read needed). Touches DQ-67
  (the `scope` slot: `by` author-or-field, `in` a caller-owned collection's *field*), DQ-21/DQ-26
  (collect vs derive), DQ-23 (`input`), DQ-60 (no forward references). No parked P-slot.
- **What the run hit — the story from scratch.** The Demand board is a public board where
  people post a **request** ("comedian X should come to Minneapolis", "someone should build this
  app") and others **join** it to show demand. Each request is a record in its poster's own repo.
  Two things can be *asked* of a request's owner: to **merge** a similar request into theirs, or
  to **hand over ownership**. The co-spec (decision 6) makes an ask a small `Ask` record in the
  *asker's* repo, pointing at the target request, and says the owner "sees asks aimed at any of
  their requests and acts by hand." That read — *the asks aimed at my requests* — is the only way
  an owner ever sees an ask; there is no everyone's-asks page.

  So the read is: gather every `Ask` record across everyone's repos, and keep only the ones whose
  `request` field points at **one of the caller's own Request records**. Rounds 1 and 2 of the
  interview (the board, joining, updates, ownership grants, my-requests) were expressed and placed
  cleanly. In round 3 the wizard reached the **method question** (T16) for this read — the step
  where the builder describes the server-side query: name, kind, how it is served (an aggregation
  across everyone, or a derivation), what it returns, its caller parameter, and — since DQ-67 —
  its **scope**: "gather from everyone, or only from records whose author (or one of their fields)
  is in one of YOUR OWN collections — and if so, which collection and which *field* of it holds the
  allowed values?"

  That last clause is the wall. DQ-67's scope grammar keeps records whose author or named field is
  one of the **values of a field** in a collection the caller owns. #22's follows lens fit it
  exactly: keep recommendations whose *author* is one of the values of my `Follow.person` field.
  Here the thing to match is not a field's value but the **request record itself** — the Ask's
  `request` reference points at a record, and no field of Request holds a record's own identity
  (there is no id or uri field; the reference is to the record, not to a field). Every `scope in:`
  choice the screen offered (`dt-request.title`, `.description`, `.kind`, `.status`,
  `.mergedInto`, …) would have declared a false match. The one collection the screen labeled
  *Your own* — `dt-ownership-grant.request` — is a different set (requests I was *granted*, not
  requests I posted). The driver declared the wall rather than pick a lie.

  The floor and the declared `need` are quoted verbatim in the run record. Round 4 (the remembered
  default kind) was never entered; a second scoped-looking read — the supporter count following
  `mergedInto` (pressure point 1) — was queued behind this one and has not reached its method
  question.
- **Options** (laid out, not recommended):
  1. **Let `in` name a collection with no field — "the records themselves."**
     `scope: { by: { field: "request" }, in: { dataTypeId: "dt-request" } }` (field absent) means:
     keep Ask records whose `request` reference points at one of the caller's own Request
     records — a match by record identity. A grammar widening of DQ-67's slot, exactly the kind
     OQ9(a) says waits for a forcing example. First exercise of `by:{field}` too. Costs: the
     schema entry (`in.field` becomes optional with a stated meaning), T16's clause and its choice
     list (a per-collection "the records themselves" entry under each caller-owned type), engine
     typing + refusal tests (the `by` side must then be a `reference` field to that same type — a
     DQ-60-style rule), the flow prose. Ripple: OQ9(b)'s header sort put `dt-request` under *Shared*
     because the board aggregates over it — the same type is both communal and caller-kept, the
     case OQ9(b)'s lean already accepted; the presentation stays over-inclusive and sorted.
  2. **Keep `in` field-only; serve the read as `computed` with `derivesFrom: [dt-ask, dt-request]`.**
     No grammar change. Costs: it declares a plain collect as a derivation — the exact reading
     DQ-67 rejected for #22 ("a query that returns existing records unchanged but fewer of them is
     still an aggregation"); a future developer reading `computed` would be misled; the read leaves
     the A7 aggregation axis. Ripple: reopens DQ-67's point 2.
  3. **Keep `in` field-only; the lens goes into the method's description prose** ("returns the asks
     aimed at the caller's own requests"), served `appview`, unscoped. No engine change; the run
     would likely reach emission. Costs: the read's defining lens lives outside the vocabulary —
     the reading DQ-67 declined for #22's follows lens (DQ-44's "honest plumbing, dishonest map").
     Whether *this* lens is the app's identity the way #22's was (co-spec decision 6 makes it the
     owner's only way to see asks) is the user's call. Ripple: a generator cannot build the read
     from the document.
  4. **Change the product, not the vocabulary: drop the Ask record** — co-spec decision 6's stated
     fallback ("people ask out of band and the owner just sets the link"). The read disappears.
     Costs: the merge/ownership *asking* feature; the user chose the ask record knowing this was
     the fallback. Ripple: none in the schema; #24's co-spec changes; pressure point 1 (counting
     across a merge) becomes the next method question on the floor. Not an engine option — a
     co-spec edit, the user's alone.
- **At stake.** Whether "the records the caller owns" is a first-class thing a scope can name.
  Any app where someone owns a thing others point at, and needs to see what points at theirs —
  replies to my posts, offers on my listing, RSVPs to my event, asks on my request — is this read.
  Choosing 2 or 3 leaves every such app expressing its central read dishonestly or in prose;
  choosing 1 widens a grammar that was deliberately kept minimal, on its first forcing example.
  #25–#27 (drafted 2026-08-29) do not contain this read as drafted; a comments-on-my-posts view
  would.
- **What would resolve it.** A ruling on options 1–4. For 1: the exact grammar (field absent vs
  an explicit marker), the `by`-side rule (must it be a `reference` to `in.dataTypeId`?), and the
  T16 choice wording. Trials of 1–3 are runnable now (`option-trialist`, worktrees of
  `../appspec-wizard`; re-drive from `sessions/24-demand-sites.json`); 4 is not trialable
  without the user's co-spec change.
- **Blocks:** #24 round 3 (asks, merge link, the merged-supporters count — pressure point 1 sits
  behind it), round 4 (the default kind), and session two (the value-list edit) — the whole rest
  of #24. Nothing else queued depends on it.
- **Prepared for ruling (2026-08-29):**
  - *The story, from scratch:* The Demand board (example #24) is a public notice board. Anyone
    posts a **request** for something they want to exist ("comedian X should come to Minneapolis",
    "someone should build this app"), and other people **join** it to show demand. Every request is
    a record kept in its poster's own data store (their repo). Two things can be asked of a
    request's owner: to **merge** a similar request into theirs, or to **hand over ownership**. The
    product decision (co-spec decision 6) makes such an ask a small `Ask` record kept in the
    *asker's* repo, pointing at the target request, and says the owner "sees asks aimed at any of
    their requests and acts by hand". There is no everyone's-asks page, so that read is the only way
    an owner ever sees an ask. The wizard had already expressed the board, joining, updates,
    ownership grants and a my-requests page (rounds 1 and 2) and placed them on pages. In round 3 it
    reached the **method question** (T16) for the read "see the asks aimed at my requests". That is
    the step where the builder describes the server-side query behind a read that gathers records
    from everyone's repos: its name; whether it is an **aggregation** (collect existing records
    across everyone, `served:"appview"`) or a **derivation** (work out values present in no record,
    `served:"computed"`); what it returns; its one caller parameter (`input`); and, since the ruling
    on app #22 (DQ-67), its **scope**, a way to say "keep only the gathered records whose author, or
    one named field, is one of the *values of a field* in a collection I own", as #22 kept
    recommendations whose author was in the caller's own Follow list. Here the thing to match is
    not a field's values but the caller's own Request **records themselves**: an Ask's `request`
    field points at a whole record, and a record has no field holding its own identity. Every
    "scope in:" choice on screen (Request.title, .kind, .status, .mergedInto, ...) would have
    declared a false match, and the one collection the screen labelled "your own"
    (OwnershipGrant.request) is a different set (requests granted to me, not posted by me). The
    driver declared the wall at step 129 rather than pick a lie. Three option trials replayed the
    128 accepted answers with the floor matching at every step and drove on from there.
  - *Precedents:*
    - 2026-06-08 DQ-21: the aggregation marker lives per query on the method (`served:"appview"`),
      and the A7 coverage axis ticks on its presence. Options 1 and 3 keep the asks read on that
      axis; option 2 takes it off.
    - 2026-06-08 DQ-23: `input` is the one per-call caller parameter; static signature and runtime
      data flow are separate things. All options leave this read's `input` absent (the subject is
      whoever is asking); nothing in the vocabulary lets a query say "follow a link from the
      parameter", which is the second wall below.
    - 2026-06-13 DQ-26: `computed` marks a derivation that "derives values present in no source
      record"; aggregation collects, computation derives. Option 2 contradicts the definition as
      written.
    - 2026-06-13 DQ-28: `derivesFrom` is a computed method's corpus, a static no-edge declaration
      paired with `computed`, adopted to make a dependency visible. Option 2 borrows it for a read
      that derives nothing; option 1 gives the widened scope the same static, no-edge properties
      DQ-67 already gave it.
    - 2026-07-03 DQ-44: the client-realizable-floor test, and the "honest plumbing, dishonest map"
      rejection of a shape that left the app's core intent mapped to nothing in the graph. Bears on
      option 1 (a record-identity match is checkable by a client that fetched the records; OQ9(a)
      says the floor is met by construction) and against option 3 (the lens maps to prose).
    - 2026-08-19 DQ-60: no forward references; `description` made authorable as content; the
      revisit fill sets only an empty `input`. Option 1's proposed typing rule (the matching field
      must be a reference to the named collection) is a DQ-60-style rule; under every option a scope
      forgotten at authoring has no late door.
    - 2026-08-28 DQ-67 point 1: which records the reader is served is declared shape, and prose was
      rejected for #22 *because* the follows lens was the product's identity ("no everyone's view
      exists"). Cuts against option 3 unless this lens is judged not the app's identity the way
      #22's was; the co-spec's decision 6 makes it the owner's only way to see asks.
    - 2026-08-28 DQ-67 point 2: records returned unchanged but fewer of them is still an
      aggregation; `computed` was rejected as misleading a future reader. Option 2 reverses this
      for the record-identity case.
    - 2026-08-28 DQ-67 property 6: "minimal grammar now, grown per forcing example", each widening
      passing the client-floor test. Pulls both ways on option 1: it is the widening the ruling
      anticipated, and it is a widening of a grammar deliberately kept minimal.
    - 2026-08-29 OQ9(a)/(b) leans (open, not ratified): widenings wait for a forcing example; the
      scope choice list stays over-inclusive and sorted, never filtered. Option 1 is the first
      forcing example; options 1 and 2 both show the sort mislabelling a collection (Request under
      *Shared*; Ask re-filed under *Your own* once its read is `computed`).
    - 2026-06-14 DQ-32 and 2026-08-17 DQ-62: a setting that drives a read uses the `parameterizes`
      edge; the wire's input end is a `do-ui` input. Not about DQ-68's options; bears on the
      incidental finding from option 2's trial (the engine accepted a `do-data` settings form as a
      wire's input end and wrote the edge).
    Two pulls in different directions: DQ-67's "minimal grammar" against its own "grown per
    forcing example" clause, on option 1; and DQ-67's points 1 and 2 together close options 2 and
    3 as they were framed for #22, so either depends on finding #24's read different from #22's.
  - *Per option:*
    1. **Widen the scope so `in` may name a collection with no field, meaning "the records
       themselves"** (keep Ask records whose `request` points at one of the caller's own Request
       records). Cost: `in.field` becomes optional with a stated meaning in the schema; a typing rule
       (the `by` field must be a reference to `in.dataTypeId`; an author match is refused); one
       "(the records themselves)" choice per caller-owned collection; flow prose; the first exercise
       of `by:{field}`. Trial (`notes/trials/dq-68/option-1.md`): about 105 source and doc lines;
       typecheck clean; 172 of 172 tests (two old header-sort expectations updated, one test
       added); the wall clears in one accepted answer that reads exactly as the entry's example;
       walled at the very next question (the second wall, below), so emission under option 1 was
       never observed. Consistent with DQ-21/23/26/28, DQ-67 points 1 and 2 and its
       grown-per-forcing-example clause; strains DQ-67's minimal-grammar line and the closed-top
       growth discipline. At the screen: one more entry per collection ("Request (the records
       themselves)") and a reworded clause; readable, but Request still sits under *Shared
       collections*, and the `by` half (which field of Ask does the pointing) has never been a
       choice on screen, only free text the builder must know to supply.
    2. **Keep the grammar; declare the read a derivation** (`served:"computed"`,
       `derivesFrom:["dt-ask","dt-request"]`, the rule in the description). Cost: a plain collect
       declared as a derivation, the reading DQ-67 rejected for #22; reopens DQ-67 point 2; the
       read leaves the A7 axis; `derivesFrom` is unvalidated (any strings accepted). Trial
       (`option-2.md`): three lines of guidance text, no engine behaviour change (the payload was
       always legal); 171 of 171; emitted at step 160 with 4 methods. Side effect: at the next
       question Ask's fields re-sorted from *Shared* to *Your own* (a mislabel; the OQ9(b) sort
       counts a type communal only when an `appview` method returns it). Consistent with DQ-28's
       pairing; strains DQ-21, DQ-26 and DQ-67 point 2. At the screen: the same question with one
       added sentence telling the builder to call it a derivation; the builder must hold two ideas
       that pull against each other ("fewer records is a scope" and "fewer records by identity is a
       derivation"); the relation is never captured as data.
    3. **Keep the grammar; an unscoped `appview` query returning Ask, the rule in the
       description.** Cost: the read's defining lens lives outside the vocabulary (DQ-67 point 1's
       rejection, unless this lens is judged not the app's identity); a generator cannot build the
       read from the document. Trial (`option-3.md`): zero source change; 171 of 171; emitted at
       step 159 with 5 methods. Finding: stripped of descriptions the asks query is shape-identical
       to the board query, so the shape alone reads as the everyone's-asks feed the co-spec says
       does not exist. Consistent with DQ-21/26/28 and the closed-top line; strains DQ-67 point 1
       and DQ-44's map test. At the screen: nothing changes; "gather from everyone" plus a sentence
       is the obvious move, and nothing downstream signals that the sentence is now the only place
       the rule lives. Legible at the moment of answering, illegible in its consequence.
    4. **Drop the Ask record** (co-spec decision 6's stated fallback: people ask out of band and
       the owner just sets the link). Cost: the in-app merge/ownership asking feature; the read
       disappears; the user chose the Ask record knowing this fallback. Not trialed (it needs the
       co-spec edit first). Touches no precedent; OQ9(a) keeps waiting for a forcing example. Round
       3 would be re-entered with different intent, and the next method question is the second wall.
    **The second wall, met under every option.** The supporter count that follows `mergedInto`
    (r12, the co-spec's pressure point 1: "supporters of this request, plus of any request merged
    into it") is relative to the **request on the page**, the query's parameter, not to the
    caller's own records. No scope, widened or not, applies to it, and the vocabulary has no slot
    for "follow a reference link from the parameter". Every trial reached this question next and
    the outcome was purely driver judgment: option 1 walled; option 2 bound the existing
    `getSupporters` (whose description still says "pointing at the given request", with no door to
    revise it); option 3 authored a second `appview` query with the link-following in prose (the
    supporters list then binds two methods and nothing asked which it renders). The entry's four
    options do not address it, and a ruling on DQ-68 alone does not settle it; whether it is
    folded into this ruling or queued on its own is the fifth question below.
  - *What the evidence settles / does not settle:*
    - Settles: option 1 is buildable at small size, typechecks, passes the suite, and clears this
      wall in one answer; options 2 and 3 take #24 to an emitted document with a clean generation
      gate (option 2 needs three lines of guidance for the route to be visible, option 3 nothing);
      no option reaches the second wall with anything to offer; option 3's emitted method is
      indistinguishable in shape from the board query; option 2 re-files Ask under *Your own*;
      the engine accepts a `do-data` form as a wire's input end (incidental, independent of DQ-68).
    - Does not settle: whether "the records the caller owns" belongs in the vocabulary; whether
      this lens is the app's identity the way #22's was; whether record-identity matching is a
      derivation; what a generator would build from any of the three documents (none was run);
      whether the second wall needs a slot or stays prose; whether a `do-data` form may be a wire's
      input end; the product question in option 4.
  - *The questions only the user can answer:*
    1. Is "the records I own in this collection" a thing an aggregation's scope may name, on the
       first forcing example of a grammar kept minimal on purpose, or does the grammar stay put? If
       it may: is a missing `field` the marker, and must the matching field be a reference to that
       collection?
    2. Is "the asks aimed at my requests" this app's identity the way "recommendations from people
       I follow" was #22's (the co-spec makes it the owner's only way to see asks), so that prose
       is the reading DQ-67 already declined, or is it a bounded read where a description sentence
       is acceptable?
    3. Does matching against records themselves differ from matching against a field's values
       enough to call it a derivation here, reversing DQ-67's point 2 for this case?
    4. Is losing the in-app asking feature (option 4) a product change you want?
    5. The second wall: should "follow a link from the request on the page" be ruled now alongside
       DQ-68 (link-following stays prose; or a parameter-relative slot is added; or binding the
       existing query with a stale description is acceptable), or queued as its own decision when
       #24 re-drives?
  - *Propagation, per option:*
    - **Option 1:** `notes/decisions.md` new entry (the DQ-68 ruling; OQ9(a)'s first widening with
      #24 as the forcing example; OQ9(b)'s over-inclusive sort confirmed by a case where the
      *Shared* entry was the right one); `notes/open-questions.md` OQ9(a) and (b) updated;
      `notes/wizard-flow.md` § T16 (heading tag, intro, the whole scope bullet; draft at
      `../appspec-wizard-trials/dq68-opt1/docs/proposed-flow-DQ-68-option-1.md`) plus an entry in
      `archive/wizard-flow-updates.md`; `schema/v0.md` `methods[].scope` (`in.field` optional, its
      meaning, the reference-typing rule); engine: lift `trial/dq68-opt1` commit `129f93b`
      (`src/types/appspec.ts`, `src/templates/t16-method.ts`, `src/engine/engine.test.ts`,
      `docs/replay-authoring.md`); all 18 fixture replays pass unchanged; re-drive #24 from step 129
      (the trial session is the expected path to step 130, where the second wall needs an answer).
    - **Option 2:** `notes/decisions.md` entry reopening DQ-67 point 2 (stating how record identity
      differs from #22's case, or that the cost is taken); `notes/open-questions.md` OQ9(a) (the
      grammar stays; the forcing example was routed around); `notes/wizard-flow.md` § T16
      (`served`, `derivesFrom`, `scope` and engine bullets; draft at
      `../appspec-wizard-trials/dq68-opt2/docs/proposed-flow-DQ-68-option-2.md`); `schema/v0.md`
      comments on `served`, `derivesFrom` and `scope`; engine: `src/templates/t16-method.ts`
      guidance from `trial/dq68-opt2` commit `88de1ce`, optionally `derivesFrom` validation and the
      OQ9(b) sort rule; no replay breaks; #24's emitted document exists in that worktree
      (`sessions/trial-24.appspec.json`) and would need a fixture and replay.
    - **Option 3:** `notes/decisions.md` entry as a bounded exception to DQ-67 point 1;
      `notes/open-questions.md` OQ9(a); `notes/wizard-flow.md` § T16 (the scope bullet's stopping
      point and the engine bullet; draft at
      `../appspec-wizard-trials/dq68-opt3/docs/proposed-flow-DQ-68-option-3.md`); `schema/v0.md`
      `scope` comment ("`in` is field-only; a record-identity lens is description prose, which a
      generator will not honor"); `docs/replay-authoring.md` T16 line; no engine, test or fixture
      change; #24's emitted document exists in that worktree and would need a fixture and replay.
    - **Option 4:** `examples/apps/24-demand-sites.md` co-spec (decision 6 flipped to its fallback;
      the data sketch drops `Ask`; view 3 drops "asks aimed at them"); no `decisions.md`,
      `open-questions.md`, flow, schema or engine change; DQ-68 marked dropped with the reason;
      re-drive #24 from the round-3 "new line of thought" event, not from step 129.
    - **Every option:** the second wall is the next question on the floor for #24 and needs either
      a ruling here or its own queue entry; the `do-data` wire finding (DQ-62 / T11 species B say
      `do-ui`; `src/templates/t15-group.ts` and `src/engine/engine.ts` accept `do-data`) is its own
      queue item; `examples/queue.md` and `README.md` rows for #24.

### DQ-71 — An aggregation cannot follow a reference link from its input parameter: "supporters of this request, plus of any request merged into it" is parameter-relative, and the scope slot is caller-relative by definition

- **Raised by:** example #24 (the "Demand" board) — 2026-08-30, the post-DQ-68 re-drive.
  Session: `../appspec-wizard/sessions/24-demand-sites.json` (step 130, `no-legal-answer`;
  the DQ-68 scope answer was accepted at step 129, one step earlier in the same session).
  Anticipated as the co-spec's pressure point 1; first seen in every DQ-68 option trial
  (each reached this question next), named in the DQ-68 prepared block as "the second
  wall", and ruled there (point 3) to be queued on its own rather than folded in.
- **Status:** promoted → decisions.md 2026-09-03 (§ 2026-09-03 DQ-71). Earlier: **ruled 2026-09-03** (see the dated notes below; the full ruling is collected in the 2026-09-03 question-5 note). Earlier: under-review — **partially ruled 2026-08-30, then paused for a co-spec amendment.**
  The user answered prepared question 1: the rule belongs in a form a machine can read, when
  that is what lets a generator build a working app unaided (a general principle, to be stated
  in the `decisions.md` entry when the full ruling lands). The user then amended the co-spec
  (decision 6): merges are now recorded in **both** records — the absorbed request's
  `mergedInto` plus a `mergedFrom` list on the absorbing request — so the count can follow the
  absorbing record's **own** links forward instead of searching everyone's records for claims
  pointing at it. That supersedes the shape all three trials built against (option 1's slot
  follows links backward); **a re-trial of the slot in forward form is the next step**, after
  the co-spec's two open points (chains; whether the count requires both sides to agree) are
  settled. The trial reports and comparison in `notes/trials/dq-71/` predate the amendment —
  their surviving findings (the two-supporter-methods problem, the missing
  revise-or-retire-a-method door, the DQ-70 reproduction, the screen-legibility readings) carry
  over; their built shapes do not. The dq71 trial worktrees/branches are removed (2026-08-30).
  Prepared questions 2, 4, 5, 6 remain open; question 3 is now the co-spec's open point (a).
  **2026-09-01: stays queued through the reads refactor** (ratified that day — `decisions.md`
  § 2026-09-01, `notes/reads-refactor.md`): the refactor's set grammar is required to support
  corpus expressions that start at the `input` record and follow declared fields — the shape
  option 1 needs — so the construct's future home moves, but nothing here is ruled; the user
  explicitly declined to resolve this entry as a side effect.
  **2026-09-02: the co-spec's two open points are settled and the slot direction ratified.**
  Co-spec decision 6 now reads: the count follows `mergedFrom` **through chains**; a link counts
  only when **both sides recorded it** (the handshake — each chain link is a mutual, signed,
  record-verifiable attestation); supporters **dedupe by identity**; computed **at read time**
  (a fold-at-merge snapshot was considered and rejected — not recomputable from live records,
  and it would need a new compute-and-write-on-action construct). The user also ratified the
  direction on questions 1–2: the counting rule gets a **machine-readable slot** (a generic
  construct in the schema; the app's own nouns — Support, Request, `mergedFrom` — stay in its
  AppSpec), because every fact the rule needs is already declared, so the slot is exactly what
  lets a generator build the working count unaided; prose behind a reference remains the honest
  form for reads an external service answers (roadmap G notes XRPC lexicon queries as the
  eventual reference machinery). Question 3 is settled (chains follow through) and question 6 is
  thereby moot (the count does not stop at the merge boundary). **Next: the forward-form
  re-trial** — the slot in forward, chained, handshake-checked, dedup-at-read form — with
  questions 4 (crossing count joins the list vs its own component; the revise-or-retire-a-method
  door) and 5 (the choice-group floor) to be ruled on its evidence.
  **2026-09-03: the forward-form re-trial reported (`notes/trials/dq-71/forward-form.md`, digest
  `forward-form-digest.md`; worktree `../appspec-wizard-trials/dq71-forward`, branch
  `trial/dq71-forward`, commit `48c7546`): the slot built as `inputFollows: { field, transitive,
  reciprocal?, dedupeBy? }`, 173/173 tests, #24 emitted (`sessions/trial-24-dq71-forward.json`).**
  One ruling from it: the field menu offers no list-of-reference kind, so the trial authored
  `mergedFrom` as an object-list with one reference sub-field and the slot's `field` took a
  `list.sub` path to reach it. **The user ruled the wrapper a reading, not the shape: a
  `list-of-reference` field kind is the honest fix** (the closed field-kind set grows, DQ-16's
  precedent), which also lets the slot's `field` name `mergedFrom` directly and lets the T9 menu
  offer a self-reference while a type is being edited. To propagate with the full ruling: `schema/v0.md`
  (field kinds), `wizard-flow.md` § T9 (the field menu), the engine's field catalog and T9, and a
  re-drive of #24 with the literal field before its emission is canonical.
  **2026-09-03, question 4 ruled:** (i) the crossing count **belongs to the existing supporters
  list** — the co-spec's request page shows one list that includes merged-in supporters, so
  attaching the later requirement to the existing component (the DQ-53 join) was right, and a
  separate component would put two counts on the page the product never asked for; (ii) **the
  existing query is revised, never twinned** — the honest document has one supporters query
  carrying the follow slot, so the DQ-60 "revisit a method" door **widens**: a revisit may set the
  `inputFollows` slot on an existing method (not only fill an empty `input`) and reword its
  `description` so it stays true ("pointing at the given request" becomes false once the slot is
  added). The crossing query on a request with nothing merged into it returns exactly what the plain
  query returns, so the plain query has no remaining purpose once revised. The user declined a
  separate queued decision for the door: this widening is DQ-71's own ruling, minimal — editing a
  method's other set slots (scope) and unbinding/retiring a method stay open slivers of OQ-flow-4
  (DQ-60 left them open; nothing here rules them). Under the reads refactor the same door is
  "revisit a read" and the ruling transfers unchanged. (iii) **#24's canonical re-drive does not
  accept the twin**: at the crossing requirement's method question the driver binds the existing
  `getSupporters`, then fires the revisit event to add the slot and reword the description; the
  re-drive therefore waits for both the widened door and the list-of-reference field kind to be
  applied to the engine.
  **2026-09-03, question 5 ruled — DQ-71 is now fully ruled; awaiting promotion.** The choice-group
  floor is acceptable: in forward form the typing rule bounds the list exactly (only links from the
  input's type back to itself can be followed, so chains continue), which left two entries here, both
  true — the over-inclusion the question worried about is zero, and OQ9(b)'s sort-never-filter lean
  is untouched. The remaining gap — the screen could not say which entry is the link to follow and
  which the back-pointer, so `mergedInto` as the followed link would typecheck and be wrong — is
  closed with **two role-labeled headers**: the same self-referencing links are offered once under
  *the link to follow* and once under *the link they must point back with* (headers as the flow's
  existing device, DQ-68: a sort, never a filter), plus one refusal — the followed link and the
  back-pointer must be different fields. Not taken: a single header (the trial's shape); two separate
  questions (an extra beat at a one-seat screen). The chains flag and the dedupe rule stay parts of
  the same answer, to be rendered as controls by the browser UI (build step 5); the raw-JSON driver
  carries them as keys. With the list-of-reference kind the entries read `dt-request.mergedFrom` and
  `dt-request.mergedInto`, no wrapper path.
  **The full ruling, for promotion:** (1) machine-readable slot, generic in the schema, app nouns in
  the AppSpec (2026-09-02); (2) prose-behind-a-reference stays right only for externally answered
  reads (2026-09-02; roadmap G); (3) chains follow through (2026-09-02, co-spec decision 6); (4)
  crossing count on the existing list; the existing query is revised via the widened revisit door,
  never twinned (2026-09-03); (5) two-entry group with role headers (2026-09-03); (6) moot. Plus the
  `list-of-reference` field kind (2026-09-03). Slot as trialed: `inputFollows: { field, transitive,
  reciprocal?, dedupeBy? }` on an appview query with `input`, the trial's refusals plus
  field ≠ reciprocal. **To apply:** engine (lift the `trial/dq71-forward` branch's slot; add the
  field kind to the catalog and T9; widen the revisit-method door; the two headers), `schema/v0.md`
  (`methods[].inputFollows`, the field kind, the revisit door's widened scope), `wizard-flow.md`
  §§ T9, T16 (from `docs/proposed-flow-DQ-71-forward.md`, amended for the headers and the door),
  `open-questions.md` (OQ9's DQ-71 note closes; OQ-flow-4 gains the door's widening and lists
  scope-edit and retire as still open), then re-drive #24 from step 130 with the literal field,
  binding and revising `getSupporters`. Under the reads refactor the slot re-homes onto the read
  declaration (report § 9): `field`/`transitive`/`input` are the corpus path; `reciprocal` and
  `dedupeBy` need named homes — a rider for the refactor's landing. **Landing target (ruled
  2026-09-03): the refactor is a go, and DQ-71 is applied on the refactor branch
  (`trial/reads-refactor`), not on v0 main** — the slot is built once, in its refactor home, and
  #24's re-drive runs on the new shape.
- **Maps to:** OQ9(a)'s boundary — this is *not* a scope widening: a scope is caller-relative
  ("one of YOUR OWN collections") and this lens is **parameter-relative** (relative to the
  record the query's `input` selected). Touches DQ-67 (points 1 and 2 — declared shape vs
  prose; fewer-or-more existing records is still an aggregation), DQ-23 (`input` is the one
  per-call parameter), DQ-60 (bind-existing writes edges only), DQ-44 (the honest-map test).
- **What the run hit — the story from scratch.** On the Demand board, similar requests can
  be **merged**: the smaller request's owner sets its `mergedInto` reference to point at the
  surviving request. The co-spec (pressure point 1) says a request's page then shows
  "supporters of this request, plus of any request merged into it" — demand does not vanish
  when duplicates consolidate. The query behind that count takes the page's request as its
  `input` and must gather Support records whose `request` is the given request OR is a
  request whose `mergedInto` points at the given request — existing records, collected as
  they are, MORE of them, found by following one reference link backwards from the
  parameter. The method question (T16) offers nothing that says this. Binding the existing
  `getSupporters` mis-declares (its description says "pointing at the given request", and
  the bind-existing arm writes edges only, so the merge-following would live nowhere). A new
  appview method is the same map as `getSupporters` with the difference living only in
  description prose. `computed` declares a derivation where nothing is derived. And the
  scope slot — including DQ-68's ratified records-themselves form — cannot say it: every
  `scope in:` entry would declare a false match, because the merged-in requests belong to
  *other people*, not the caller. The wall was declared rather than pick a lie; the verbatim
  need is in the session file and the run record.
- **Options** (laid out, not recommended):
  1. **A parameter-relative slot.** New vocabulary for "the corpus follows a reference link
     from the `input` parameter" (e.g. supports of X plus supports of any Request whose
     `mergedInto` is X). Nobody has designed the shape; it would need its own grammar
     (which link, which direction, how many hops), engine typing + refusals, T16 wording,
     and trials. The second growth of the method grammar in two days; DQ-67 property 6's
     per-forcing-example clause would apply, as would the DQ-44 client-floor test (a client
     that fetched the records can verify the join).
  2. **Link-following stays prose.** The merge-follow lives in the method's `description`;
     the query is an ordinary unscoped `appview` aggregation with `input: dt-request`. No
     engine change; the run proceeds. Costs: the map understates the query (DQ-44's
     "honest plumbing, dishonest map"); a generator cannot build the join from the
     document. Unlike #22's follows lens and #24's asks read, this lens is a *count on a
     page*, not the product's only way to see a record class — whether that difference
     licenses prose is the user's call.
  3. **Bind the existing `getSupporters` as-is.** No new method; the count silently means
     more than the method's description says. The quietest and the most misleading — a
     stale description with no door to revise it (T16's fill is `input`-only).
  4. **Change the product:** the count does not cross merges (a merged request's supporters
     stay on its own page, reachable through the merged-into link). A co-spec edit, the
     user's alone; the co-spec chose the crossing count knowing it was a pressure point.
- **At stake.** Whether the method vocabulary can say "follow a link from the selected
  record" — the read shape of any app where a page's number aggregates across a
  relationship: reply counts including quote-replies, an event's attendance including
  sub-events, a post's likes including reposts' likes. Option 2/3 leaves every such count
  prose-only or stale; option 1 grows the grammar again immediately after DQ-68.
- **What would resolve it.** A ruling on 1–4. For 1: the slot's shape first (trials can
  build candidates). Trials of 1–3 are runnable now (`option-trialist`, worktrees of
  `../appspec-wizard`; re-drive from `sessions/24-demand-sites.json`); 4 needs the co-spec
  edit first.
- **Blocks:** the rest of #24: round 3's remainder (the merge link and this count), round 4
  (the remembered default kind), and session two (the value-list edit). Nothing else queued
  depends on it. (#25's DQ-69 per-row helped-count is a *different* shape — a count on each
  row of a feed, not a link-following join from a parameter — but a DQ-69 ruling may want
  to know this entry exists.)
- **Prepared for ruling (2026-08-30):**
  - *The story, from scratch:* App #24 is a **demand board**: people post requests ("comedian X
    should come to Minneapolis"; "someone should build this app"), and others **join** a request to
    show demand — each join is a small Support record in the joiner's own data store, pointing at
    the request. Two similar requests can be **merged**: the smaller request's owner points a
    `mergedInto` link on their own record at the surviving one. The co-spec says the surviving
    request's page then counts the merged request's supporters too — demand does not vanish when
    duplicates consolidate. Because every record lives in its author's own repo, that count comes
    from a server-side query gathered across everyone, which the flow calls a **method** and asks
    about at the **method question** (T16): its name, how it is served, what it returns, its one
    caller parameter (`input` — here the request whose page is open), and, since DQ-67/68, an
    optional **scope** — a restriction relative to the *caller's own records* ("only from people I
    follow"; "only asks pointing at my own requests"). The merge-crossing count is relative to
    something else: the **parameter** — supports of the selected request, plus of any request whose
    merge link points at *that request*, whoever wrote it. No slot says "follow a reference link
    from the selected record"; binding the existing `getSupporters` contradicts that method's own
    description ("pointing at the given request"); a new method would carry the rule only in free
    text; and `computed` would declare a derivation where existing records are merely collected.
    The driven session — one step after the ratified DQ-68 answer cleared the asks read — declared
    a wall here (step 130) rather than pick a misleading answer. Three trials then re-drove the app
    from the saved session, one per engine-side option; **all three emitted — the first emissions
    #24 has ever produced** — completing the last two rounds (the ask and merge components; the
    remembered default kind) with no new wall anywhere.
  - *Precedents:*
    - 2026-06-08 DQ-21 — the aggregation marker lives per query on the method; collecting existing
      records is the aggregation axis. Every option keeps this count an aggregation; option 1's
      framing ("following is still collecting — more of them") leans on it.
    - 2026-06-08 DQ-23 — `input` is the one per-call caller parameter. Option 1 hangs its new slot
      off `input` (refused without one); under options 2 and 3 the `input` is the only structural
      hint that the query is about the page's request.
    - 2026-06-13 DQ-26 with 2026-08-28 DQ-67 point 2 — aggregation collects, computation derives;
      returning existing records unchanged (fewer *or more* of them) is never `computed`. All four
      options respect this; it is why the wall could not take the computed path.
    - 2026-06-13 DQ-28 — a new dependency got its own slot (`derivesFrom`) rather than overloading
      an existing one, because one slot may not mean two things and a dependency should be visible
      in the document. Supports option 1's separate slot (and its refusal to fold the follow into
      `scope`); cuts against leaving a defining dependency in prose (options 2 and 3).
    - 2026-07-03 DQ-44 — the client-realizable-floor test, and the "honest plumbing, dishonest map"
      rejection of intent that lives outside the graph. Option 1 passes the floor test (a client
      that fetched the records can verify the join); option 2 understates the map; option 3 makes
      the map *misstate* it. Whether a count on a page is inside the honest-map rule's reach is the
      open boundary.
    - 2026-08-19 DQ-60 — T16's bind-existing arm writes edges only, and the revisit door fills an
      empty `input` only. This is why option 3's stale description cannot be fixed and why no
      option can retire the superseded method — the residue every trial found traces here.
    - 2026-08-28 DQ-67 point 1 — which records the reader is served is declared shape, not
      implementation; prose was rejected for the caller-relative lens. Cuts against options 2 and
      3, *unless* the entry's own distinction (a count beside a plain list, versus the product's
      only door to a record class) draws a boundary DQ-67 never had to draw.
    - 2026-08-28 DQ-67 property 6 — the method grammar is minimal, grown per forcing example under
      the DQ-44 floor test. Supports option 1 as that mechanism working as designed; it is also the
      source of the "second growth in two days" hesitation the entry names.
    - 2026-08-30 DQ-68 — the scope grammar's first widening (the records-themselves form, absence
      as the marker, the reference-typing refusal); its point 3 deliberately queued this entry
      rather than fold it in, precisely because parameter-relative is *not* a scope. Option 1's
      typing rules copy DQ-68's model; DQ-68's rejection of prose for the asks read repeats DQ-67
      point 1's pull against options 2 and 3.
    - OQ9 (open) — anything parameter-relative is explicitly outside the scope grammar, so no
      option reverses OQ9; its part (b) lean — an over-inclusive choice list beats one that might
      hide the right entry — is what option 1's third choice group extends (six link entries
      offered, one true).
    - DQ-69 and DQ-70 (open queue items, not rulings) — DQ-69's helped-count is a different shape:
      a derived number on *each row* of a feed, following no link from a single selected record;
      this count is one number for the one record the page is about, made of ordinary existing
      Support records. DQ-70 (the engine accepts a stored-settings form as a `parameterizes` wire's
      input end, against DQ-62's prose) reproduced in all three trials' round 4; every emitted
      document embeds the engine's side of it.
    Pulls in different directions: DQ-67 point 1 and DQ-68 (defining lenses go in the vocabulary;
    prose rejected twice) against the entry's count-versus-only-door distinction and the pace
    caution in DQ-67 property 6. The precedents do not settle where the prose boundary sits — that
    is the heart of this ruling.
  - *Per option:*
    1. **A parameter-relative slot (`inputFollows`).** A method may declare one extra fact: records
       of a named type whose named reference field points at the selected `input` record count with
       it — one link, backward, one hop, appview-only, `input` required, six typed refusals (the
       DQ-68 model). *Cost:* the second grammar growth in two days; the shape was fixed by fiat of
       the minimal reading (direction, hop count, one link) with only this example behind it; a
       third over-inclusive choice group at the method question; no late-fill door. *Trial*
       (`notes/trials/dq-71/option-1.md`): 87 source-and-doc lines in 3 files, 172/172 tests, the
       wall cleared in one answer, **emitted** at step 160, ripple list empty; all six refusals
       exercised against the real document; `scope` and `inputFollows` together untested.
       *Consistent with* DQ-21/23/26, DQ-28's separate-slot pattern, DQ-44's floor test, DQ-67
       property 6, DQ-68's typing model; *strains* nothing ratified — the hesitation is pace, not
       precedent. *At the screen:* one added prompt sentence and a choice header worded in product
       terms ("records pointing at the selected one count with it"); a builder could plausibly pick
       `input follows: dt-request.mergedInto` from the wording alone, though all six offered links
       typecheck and only one is the product's truth; afterwards the supporters list still binds
       both supporter methods with no door to retire the plain one.
    2. **Link-following stays prose.** A fresh appview method with `input: dt-request` and no
       scope; the follow-the-link rule lives only in its `description`; one guidance sentence makes
       the license visible at the screen. *Cost:* the map understates the query — a generator could
       build the join only by reading English; the narrow `getSupporters`'s description becomes
       false at the product level with no revision door; every later bind-existing list offers two
       same-signature supporter methods forever. *Trial* (`notes/trials/dq-71/option-2.md`): 3
       lines in one file, 172/172, **emitted** at step 160; the two methods are of identical
       declared signature — appview, `input: dt-request`, returning a Support list — told apart
       only by prose (verified in the document). *Consistent with* keeping the grammar minimal and
       with DQ-21/23/26; *strains* DQ-44's honest-map rejection and the twice-repeated refusal of
       prose in DQ-67 point 1 and DQ-68 — unless the count-versus-only-door distinction is ruled to
       hold. *At the screen:* almost nothing changes; the builder finishes happy; the whole cost
       lands on whoever later reads or implements the document.
    3. **Bind the existing `getSupporters` as-is.** One click on the bind-existing arm; no new
       method; the count silently means more than the description says. *Cost:* the emitted
       document contains a method whose description ("pointing at the given request") contradicts
       its bound requirement ("include supporters of any request merged into it"), with nothing
       linking or flagging the tension; a generator building from the description would satisfy the
       requirement with nothing, silently. *Trial* (`notes/trials/dq-71/option-3.md`): zero source
       changes, 172/172, **emitted** at step 163 (the three extra steps are answer-packing, not
       behavior); the choice list shows method *names* only, so the sentence being contradicted is
       invisible at the moment of contradiction — the misleading answer is also the easiest one on
       the screen. *Consistent with* the engine exactly as it stands (the trial's finding: option 3
       is a description of what the system already permits — the wall was the driving discipline,
       not an engine stop); *strains* DQ-44 in its purest form. *At the screen:* one click, zero
       friction, no warning; the person best placed to catch the problem is shown nothing.
    4. **Change the product: the count does not cross merges.** A merged request's supporters stay
       on its own page, reachable through the merge link; the query becomes the plain
       `getSupporters`, whose description is then true. Not trialed (it needs the co-spec edit
       first); the co-spec chose the crossing count knowing it was pressure point 1, and this
       option gives up the "demand does not vanish" behavior. *Consistent with* every ratified
       rule (nothing new is said); the loss is entirely product-side.
  - *What the evidence settles / does not settle:*
    - Settles: all three engine-side options carry #24 from the wall to its first emission —
      rounds 3 and 4 complete, the generation gate clean, no new wall. The wall is a discipline
      artifact, not an engine stop: the engine accepts options 2 and 3 today. Option 1 is buildable
      small (87 lines, empty ripple, six working refusals). The three emitted documents are
      near-identical except at the option's spot: a declared join, a prose-only join on a
      shape-identical twin method, or a description contradicting its requirement. Joining the
      crossing count into the existing supporters list leaves a residue under *every* option —
      twin methods with nothing saying which one the list calls (options 1 and 2), or a false
      description (option 3) — and no door exists to revise or retire a method. DQ-70 reproduced
      identically in all three round-4 stretches. The co-spec nowhere says whether merge *chains*
      count (A merged into B, B merged into C).
    - Does not settle: whether the follow deserves vocabulary or prose (the product judgment);
      whether the count-versus-only-door boundary is real; whether option 3's failure is an
      honesty failure or a missing revision door (a separate decision no option provides); whether
      one-backward-hop survives the entry's other candidates (quote-replies, sub-events, reposts'
      likes) or transitive chains; whether the crossing count should join the supporters list or be
      its own component (the co-spec does not quite settle it, and the choice shaped each option's
      visible cost); what any generator would actually build (none ran).
  - *The questions only the user can answer:*
    1. Should the document be able to state, in a slot a machine can read, "this count also
       includes records that point at the selected one through a named link" — or may that rule
       live as a sentence in the method's description?
    2. Twice now (the follows lens, the asks read) prose was rejected because a read's defining
       lens must be in the vocabulary. This count sits beside a plain supporters list; it is not
       the product's only way to see supports. Does that difference license prose here, or does
       the no-prose rule cover every corpus rule?
    3. A product question before any grammar question: when request A was merged into B and B into
       C, should C's page count A's supporters (chains follow through), or only B's (one hop)? The
       co-spec does not say; option 1's slot as built says one hop.
    4. Under options 1 and 2 the supporters list ends up bound to both the plain method and the
       crossing one, with nothing saying which the list calls and no way to retire or reword the
       superseded one. Should the crossing count have joined the existing list at all (or be its
       own component) — and does the flow need a revise-or-retire-a-method door as its own queued
       decision?
    5. If the slot enters: is a third all-links choice group at the method question (six entries
       here, all type-legal, one true) acceptable under the standing over-inclusive lean?
    6. Or is option 4 right — the count stops at the merge boundary, and a merged request's
       supporters stay on its own page?
  - *Propagation, per option:*
    - **Option 1:** `decisions.md` entry (the slot's shape — one link, backward, one hop — named
      as fixed by this forcing example under DQ-67 property 6); `open-questions.md` — extend OQ9's
      note or open a new question for the follow grammar's stopping point (forward follows,
      several links, chains); `wizard-flow.md` § T16 (heading line, the "following is still
      collecting" intro, a new `inputFollows` bullet after scope, the scope bullet's closing, the
      Queues and declared-facts bullets) — drafted at
      `../appspec-wizard-trials/dq71-opt1/docs/proposed-flow-DQ-71-option-1.md` (branch
      `trial/dq71-opt1`, commits `c2d3dc8` + `22d2517`); `schema/v0.md` — `methods[].inputFollows`
      beside `scope`, with the typing rules; engine — lift `src/types/appspec.ts`,
      `src/templates/t16-method.ts`, and the `docs/replay-authoring.md` paragraph (de-TRIAL-ed)
      from the branch; re-drive #24 to emission (the trial session `trial-24-dq71-opt1.json` is
      the expected path), after which session two (the add-a-kind wall) becomes runnable.
    - **Option 2:** `decisions.md` entry that must state DQ-44's boundary (a count on a page
      versus a record class's only door — stated, or explicitly left per-case); no `schema/v0.md`
      change; `wizard-flow.md` § T16 (the `description` bullet as the declared home of
      parameter-relative rules; the scope bullet's closing) — drafted at
      `../appspec-wizard-trials/dq71-opt2/docs/proposed-flow-DQ-71-option-2.md` (branch
      `trial/dq71-opt2`, commit `55b8fb1`); engine — the one guidance sentence in
      `src/templates/t16-method.ts`; somewhere to record the twin-method and stale-description
      residue (a new open question or queued decision for the revision door); re-drive #24 (the
      trial's `trial-24.json` is the expected path).
    - **Option 3:** `decisions.md` entry citing DQ-44 as knowingly traded away for this whole read
      class; no schema or engine change (one optional catalog sentence in the wizard repo);
      `wizard-flow.md` § T16 (an intro naming the lens onto the bind-existing arm; the rewritten
      bind-existing paragraph) — drafted at
      `../appspec-wizard-trials/dq71-opt3/docs/proposed-flow-DQ-71-option-3.md` (branch
      `trial/dq71-opt3`, commit `da9a8b2`); re-drive #24 (`trial-24-opt3.json` is the expected
      path).
    - **Option 4:** no engine, flow, or schema change; `examples/apps/24-demand-sites.md` —
      decision 6's counting clause and pressure point 1 rewritten; re-drive from step 130 binding
      the plain `getSupporters` (its description then true); the merge link and the merged-marking
      control stay as they are.
    - **All options:** DQ-70 needs its own ruling before #24's round 4 is canonical (every emitted
      document embeds the engine's side of it); the transitive-chains question wants a co-spec
      sentence whichever way it goes; the unlabeled settings menu item is a small T10 wrinkle to
      file with the run findings; a DQ-69 ruling may want to see this one's outcome — the shapes
      differ, but both decide whether T16's vocabulary grows.

### DQ-69 — An aggregation returns exactly one record type: a page that lists two types in one stream, with a per-row count, filtered by a field value, has no method vocabulary

- **Raised by:** example #25 (the mental-health community, the second idea-list app) — 2026-08-29,
  its first driven session. Session: `../appspec-wizard/sessions/25-mental-health-community.json`
  (step 47, `no-legal-answer`). The co-spec named pressure points 2 and 4 in advance; both landed
  on this one floor. Run record and the floor verbatim: `examples/apps/25-mental-health-community.md`
  § *Run record — driven session 2026-08-29*.
- **Status:** promoted → `decisions.md` 2026-09-04 (§ 2026-09-04, ruled together with DQ-70 as **typed inputs** + multi-type return + per-row facet + declared sort). Earlier: under-review
- **Maps to:** a new question (no open OQ; no parked P-slot). Touches DQ-21/DQ-26 (aggregation
  collects, computation derives), DQ-23 (`input` = the one caller parameter, a record type), DQ-28
  (`derivesFrom`), **DQ-31** (the component-side `union` render — one list over several member
  types — which the schema restricts to the reader's own single-writer collections), DQ-46/47 (one
  realizing component per read), and #24's finding that a filter by field value has no slot.
- **What the run hit — the story from scratch.** The mental-health community is a public board
  divided into **divisions** (anxiety, grief, …). Its main page is one division's feed: **resources**
  (a book, an article, a therapist — with a link and why it helped) and **ideas** (a thought, a
  question) **interleaved newest first**, and beside each post **how many people marked it "this
  helped me" and who they were**. Every post and every mark is a record in its author's own repo, so
  the page is gathered across everyone — an appview query, which the flow models as a *method*.

  The interview modeled the three record types (Resource, Idea, Helped — the mark, with two optional
  references, one to each post type) exactly as agreed, then reached the **method question** (T16)
  for the feed — the step where the builder describes the server-side query behind a read that
  gathers from everyone: name, kind, how it is served, **what it returns**, and its one caller
  parameter. Three things the page needs have no slot there: **(a)** the return names *one* record
  type (`returns: {dataTypeId, list}`), and this page returns two — naming either misdescribes half
  the rows; **(b)** the count beside each post is a value no record holds ("how many Helped records
  point at this post"), and nothing says "each returned row also carries this"; **(c)** the page's
  parameter — *which division* — is a value of a field, and `input` takes a record type (the same gap
  #24's board reported). The flow's existing "one list over several types" idea (DQ-31's union
  render) is, by the schema's own words, a display-time union over the reader's *own* records, not a
  cross-repo gather. One method question fires per read, so "one method per type" was not reachable
  from that floor either. The driver declared the wall rather than leave the return blank (legal, but
  it carries the page's defining shape into free text).

  Nothing after round 1 was reached: no components, views, the my-posts page, or the default
  division (Settings singleton, the DQ-32 edge). Document at the wall: 1 answer, 4 requirements, 3
  types, 0 methods/components/views; 46 questions, 0 rejected payloads.
- **Options** (laid out, not recommended):
  1. **Extend the method vocabulary to say what the page is** — three small additions, the
     server-side counterparts of things the flow already has: **(a)** a union return
     (`returns: {dataTypeIds: [...], list: true}` — the server-side twin of DQ-31's client-side
     union); **(b)** a per-row aggregate facet (each returned row carries a count and/or the authors
     of a second type's records pointing at it — a derived facet on a collect, not a second read);
     **(c)** a field-value parameter (`input` may name a field of the returned type, not only a
     record type). Costs: three schema entries, T16 wording and choices, engine typing + refusal
     tests, the DQ-31 union's component render extended to an aggregated source (or a second union
     species). Ripple: (b) blurs DQ-21/DQ-26's collect-vs-derive line on one method (a collect whose
     rows carry a derived value); (c) also settles #24's board filter finding.
  2. **Rule that a mixed feed is one read per type, and a count is its own read** — no grammar
     change on the return. Round 1 re-entered with the alternative granularity: "resources in a
     division" and "ideas in a division" as two reads (two methods, two list components side by side
     on the division page), and "how many marked this helped" as a third read served `computed`
     over Helped. Costs: the co-spec's *one stream* is given up (the page shows two lists, not one
     interleaved feed); (c) the field-value parameter is still missing, so the division filter goes
     to prose or needs (c) alone; the count's `returns` is a value, not a type — whether a
     returns-less computed method binds to a per-row spot is itself unknown. Ripple: a ruling that
     "one stream over two types" is out of the vocabulary's scope for aggregated reads; every
     mixed-type feed (a timeline of posts and reposts, a notifications list) is two lists.
  3. **Keep single-type returns; move the mixing to the component** — two methods (one per type),
     and DQ-31's `union` render widened to accept aggregated members (a union component bound to
     two appview methods, interleaved by the render's `renderBy`). The count as in option 2 (its own
     computed read), the filter needing (c) or prose. Costs: the schema's restriction of `union` to
     single-writer own collections is lifted (that restriction was DQ-31's explicit choice); the
     engine's T12/T15 grouping must allow one component over two methods; one read per type as in
     option 2 (the co-spec's *one read* becomes two, but the page still shows one stream). Ripple:
     DQ-46/47 (one realizing component per read) — two reads, one component.
  4. **Change the product: one `Post` type with `kind: resource | idea`** (the #24 shape the user
     declined in decision 2), making the return single-typed; the count (b) and the filter (c)
     remain. Not an engine option — a co-spec edit, the user's alone; it also loses the deliberate
     "two types vs one type with a kind" comparison between #24 and #25.
- **At stake.** Whether the vocabulary can describe a page that shows more than one kind of thing
  in one list, gathered from everyone — the most ordinary shape on the network (a timeline, a
  notifications feed, a search result). Options 2 and 3 say "two reads, and the stream is a display
  matter"; option 1 says the server-side query itself is polymorphic. Separately, whether a collect
  may carry a per-row derived value (b) — every "N likes" beside a post is this.
- **What would resolve it.** A ruling on 1–4; for 1, the shapes of (a), (b), (c); for 2/3, where
  the count lives and whether the division filter gets (c) now. Trials of 1–3 are runnable
  (`option-trialist`; re-drive from `sessions/25-mental-health-community.json`, steps 1–46).
- **Blocks:** all of #25 (its main page is the wall); #24's board filter (c) shares the gap but is
  not blocked by it (expressed as prose there). #27's technology page (sites using it, with a
  count) will meet (b) and #26's community feed will meet (a).
- **Prepared for ruling (2026-08-29):**
  - *The story, from scratch:* App #25 is a public mental-health community board split into
    **divisions** (anxiety, grief, and so on). In a division people post **resources** (a book, an
    article, a therapist — with a link and a line on why it helped) and **ideas** (a thought, a
    question). Anyone can mark a post "this helped me"; each mark is a small `Helped` record pointing
    at one resource or one idea. Every post and every mark lives in its author's own data store (their
    "repo"), so the division page — one list mixing resources and ideas newest first, with "N people
    found this helpful, and who" beside each post — must be gathered across everyone's repos. The
    flow's word for such a gathered read is a **method**: a server-side query the builder describes at
    the **method question** (T16) by name, how it is served (an **aggregation**, which collects
    existing records, or a **derivation**, which works out new values), **what it returns** (one record
    type), and its one **caller parameter** (`input`, a record type). The interview modeled Resource,
    Idea and Helped exactly as agreed, then reached the method question for the division page and
    found three things it could not say: the return names one type and the page returns two; nothing
    says "each returned row also carries a count of the marks pointing at it and their authors"; and
    the page's parameter, which division, is one value of a field, not a record. The flow's existing
    "one list over several kinds" idea — the **union render** the calendar app uses (DQ-31), where one
    component merges several of the reader's *own* collections ordered by a shared field
    (`renderBy`) — is, by the schema's words, not for gathered data. The driver declared the wall rather
    than leave the return blank (legal, but it puts the page's whole shape into free text). Nothing
    after that question was reached: no components, no pages, no my-posts page, no default-division
    setting. Three trials (`notes/trials/dq-69/`) then re-drove the app from the saved session:
    option 1 emitted; option 2 walled one screen later, at the **placement question** (T20, the step
    that puts each component on a page); option 3 emitted with one refused probe. Both emitted runs
    also reproduced the finding queued as **DQ-70** (the engine accepted a stored-settings form as the
    input end of the wire that drives the feed) — referenced here, not prepared.
  - *Precedents:*
    - Inherited wizard (`../atproto-app-builder/src/types/wizard.ts`, `QueryMethod`) — a query has
      exactly one `returnsRecordType`; the single-type return is inherited, not a v0 invention.
      Option 1(a) departs from the inherited shape; options 2–4 keep it.
    - 2026-06-08 DQ-21 — the aggregation marker lives per query on the method; the A7 axis ticks
      on an appview-served method. Every option keeps the feed on that axis; options 2 and 3 add a
      `computed` count method beside it.
    - 2026-06-08 DQ-23 — the component binds the method and "the render derives from `returns`";
      `input` is the one per-call caller parameter, a record type. Option 1(a) makes `returns`
      plural; 1(c) widens `input` to a field value; options 2/3 leave a returns-less count whose
      render derives from nothing.
    - 2026-06-13 DQ-26 — "aggregation collects/merges, computation derives"; `computed` is for
      values present in no record. Option 1(b) puts a derived value on a collect (the entry's own
      ripple note); options 2/3 keep the line by making the count its own `computed` method.
    - 2026-06-13 DQ-28 — `derivesFrom` was added rather than broadening `input`, because one slot
      may not mean two things and a dependency should be visible. Cuts against 1(c) (`input` as a
      record *or* a field); supports naming the count's dependence on Helped somewhere visible.
    - 2026-06-14 DQ-31 — the union render is a display-time merge of the reader's own single-writer
      collections, "NOT a served:appview aggregation"; `renderBy` must exist on every member; one
      `DatedItem`-with-a-kind was rejected because the kinds' fields diverge, kept only "as the
      fallback if kinds prove structurally uniform". Option 3 reverses the own-collections clause;
      1(a) adds a server-side twin and leaves DQ-31 intact; option 4 is DQ-31's rejected (b). The
      option-3 trial found the engine had never enforced either DQ-31 clause.
    - 2026-06-14 DQ-32 — a stored setting that drives a read uses the existing `parameterizes`
      wire. Under option 2 that wire (a single string) can reach only one of two lists; under 1/3 it
      reaches the one feed. DQ-70 sits on top of this.
    - 2026-06-16 DQ-33 — a value derived over a component's *own bound data* (a streak) is
      component-internal rendering: no method, `served` unset; `computed` is for cross-repo
      derivations. A count over everyone's marks is cross-repo, so this does not plainly cover (b) —
      but it is the nearest ruling on "a number beside a display", and no trial used it.
    - 2026-07-03 DQ-44 — "honest plumbing, dishonest map": the app's defining intent must map to
      the graph, not prose; also the client-realizable-floor test. Bears on leaving the feed's
      shape, the count, or the filter in description text (every option leaves "newest first"
      there; options 2/3 also leave the filter there).
    - 2026-07-03 DQ-46 / DQ-47 — one realizing component per requirement; every requirement bound
      or disposed before generation. Option 3's one component over three reads is the reverse
      direction, already legal; option 2's separate count component has nowhere to land.
    - 2026-08-19 DQ-60 — no forward references; the revisit fill sets `input` only. Option 1's new
      slots have no late-fill door (the gap DQ-67 accepted for `scope`).
    - 2026-08-20 DQ-64 — one requirement may span several types, and "one component over all of
      them" is "exactly what a union read wants". Supports the original one-read-over-three-types
      break-down; options 2/3 instead split the read per kind at the break-down question (T3.5).
    - 2026-08-28 DQ-67 — which records the reader is served is declared shape; the `scope` slot
      entered at minimal grammar, grown "per forcing example"; its `by:{field}` check reads the
      returned type. Supports (c) as shape rather than prose, and names #24/#25 as the forcing
      examples a filter grammar was waiting for. Under 1(a) that check and the OQ9(b) header sort
      must read every returned type (the trial did so).
    - OQ9 (open) — where the scope grammar stops; the lean that an over-inclusive choice list beats
      one that might exclude the right entry. Bears on option 1's 27-entry screen.
    - #24 finding 7 (2026-08-29, not a ruling) — a filter on a plain field value has no slot. Need
      (c) is that finding's second sighting.
    Pulls: DQ-67 (declare what shapes the read) against DQ-23/DQ-28 (one slot, one meaning; `input`
    is a record). DQ-31 (a union is own-data, display-time) against DQ-64's "one component over all
    of them" applied to a gathered read.
  - *Per option:*
    1. **Extend the method vocabulary** — `returns` may list several types; a `rowFacet` says each
       row carries a count and/or the authors of a second type's records pointing at it; `input`
       may name a field. *Cost:* three schema entries and T16 wording; the collect-vs-derive line
       blurred on one method; `input` with two meanings (DQ-28's objection); a generator that must
       render a union return and a per-row facet with no `renderBy`. *Trial* (`option-1.md`):
       +367/−26 in 5 files, 172 tests, **emitted**, all three rounds expressed, no new wall; each
       addition holds a fact nothing else in the document holds; the DQ-67 field check and OQ9(b)
       sort went plural; procedures refuse a field input. *Consistent with* DQ-21, DQ-67, DQ-31
       untouched; *strains* DQ-23, DQ-26, DQ-28. *At the screen:* the same question with two more
       sentences and three more choice headers; the facet entry reads naturally ("Helped pointing at
       Resource / Idea (count / authors)"); the union return needs the builder to know a JSON key; the
       field-parameter list is long, unsorted by fitness, and includes fields that make no sense as a
       parameter (`dt-helped.resource`); the choice list grew from 13 to 27 entries.
    2. **No vocabulary change; one read per type, the count its own read** — the page becomes two
       side-by-side lists. *Cost:* the co-spec's "one stream" is given up (a co-spec edit); the
       division filter stays prose (or needs (c) alone); the settings wire drives one list of two.
       *Trial* (`option-2.md`): two guidance sentences only, 171 tests unchanged, **walled at the
       placement question, step 69**: the count was authorable (a `computed` method with no `returns`
       and no `input`, accepted without warning), bindable, realized only as `open` ("beside each
       post" in free text), then had **no place to land** — a page's component list is flat, nothing
       puts a component inside another list's rows, a composite takes whole components, and placing
       it as a sibling block describes a different product. *Consistent with* DQ-23, DQ-26, DQ-28,
       DQ-31 as ratified; *strains* DQ-44 (shape, filter and per-row spot all in prose) and DQ-32
       (one wire, two consumers). *At the screen:* the rule appears as guidance at the break-down
       question; the method question fires three times and is answerable each time; the `scope in:
       dt-resource.division` choice is a trap (it means "divisions I have posted in"); the cost shows
       only at placement — legibly, but with no warning before.
    3. **Single-type returns; mix at the component** — two methods, one feed component binding both
       (and the count method), the DQ-31 union widened so a member may be the type an appview method
       returns. *Cost:* DQ-31's own-collections clause reversed and its `renderBy` rule enforced for
       the first time; the count sits on the feed with nothing in the document saying it attaches to
       rows (option 2's wall, silent here); the filter in prose; two `parameterizes` edges land on a
       feed whose methods declare no `input`. *Trial* (`option-3.md`): a T12 validator, +284/−4 in 4
       files, 177 tests, **emitted**, one refused probe (`renderBy:"createdAt"` — no such field);
       the union's ordering field was `division`, identical on every row of a one-division page, so
       the interleaving was never really exercised. *Consistent with* DQ-23, DQ-26, DQ-46/47;
       *strains* DQ-31 and DQ-44. *At the screen:* nothing new is asked — the knowledge moves to the
       break-down question, which gives no hint; the union and its facet are invisible on the
       realization screen until a refusal names a field the types lack; a builder who breaks the
       intent down as the original driver did walls exactly as before.
    4. **Change the product: one `Post` type with `kind: resource | idea`** — reverses co-spec
       decision 2; the return becomes single-typed. Not trialed. *Cost:* Resource's fields (title,
       type, link, why) become optional-on-all — DQ-31's reason for rejecting this shape; (b) and
       (c) remain exactly as they are; the deliberate #24-versus-#25 comparison is lost. *Consistent
       with* DQ-23 and DQ-31's fallback clause. *At the screen:* "returns Post" is answerable; the
       count and the filter still have no slot.
  - *What the evidence settles / does not settle:*
    - Settles: option 1 clears the wall in one answer and emits with no new wall. Option 2 needs no
      engine change and its first half works, but its second half meets a gap the flow has nowhere:
      **no per-row spot exists** — not at realization (no building block), not at placement (flat
      list), not in a composite (whole components only). Option 3 carries the same gap silently.
      Every option leaves "newest first" in prose. The engine never enforced DQ-31's own-collections
      clause or its `renderBy` rule. DQ-70 reproduced in both emitted runs; under option 2 the
      settings wire can reach only one list (read from source, not driven). Option 1's screen grows
      from 13 to 27 choices.
    - Does not settle: whether a server-side query may return several kinds, or one stream is a
      display matter; whether a collect may carry a per-row derived value, and if not where "N people
      found this helpful" lives; whether a field-value parameter enters now (for #25 and #24's board)
      or stays prose; whether any generator could render the emitted shapes (none exists — a union
      return without `renderBy`, a facet, or two methods under one union are all untested renders);
      whether the co-spec gaps below are the user's to fill before any re-drive.
    - Co-spec gaps every trial met (recorded, not invented): (i) none of the three sentences stated
      to the wizard introduces "pick a division", though decision 7 names a Divisions page — option 3
      added a `do-ui` picker requirement, option 1 did not, so the two emitted documents differ;
      (ii) Resource and Idea share no time field, so "newest first" has no field to name (the union
      render needs one); (iii) the mark button sits "beside each post" but the mark-helped form is
      its own placed component — the count's per-row gap, one notch milder. Whether these are co-spec
      edits made before re-driving (a picker sentence; a `createdAt` on both post types; a decision
      on the button) or flow findings left standing is the user's call.
  - *The questions only the user can answer:*
    1. May the server-side query itself say "I return resources and ideas as one list", or is one
       stream over two kinds a display matter that two single-kind queries feed?
    2. Is "N people marked this, and who" part of the feed query's declared shape (a value each row
       carries), or its own read — and if its own read, does the flow need a way to say "render this
       inside another list's rows", or is that placement implementation?
    3. Should a query's parameter be allowed to be one value of a field (which division, which kind)
       now, for #25 and #24's board, or does that filter stay in description text until another
       example forces it?
    4. Is #25's "one stream" a requirement of the app, or may the division page be two lists?
    5. Do you want a `createdAt` on Resource and Idea so "newest first" has a field, or should the
       flow gain an implicit creation-order facet, or does ordering stay prose?
    6. Does #25 have a "pick a division" requirement? If so the co-spec needs the sentence; if not,
       the feed's only parameter supplier is the remembered default.
    7. Is a 27-entry choice list at the method question (nine of them field-value parameters, some
       nonsensical) acceptable as is, or must a field-value parameter come with a narrower offer —
       and does OQ9(b)'s "over-inclusive beats exclusive" lean extend to it?
    8. Is option 4 — one Post type with a kind — worth losing the #24-versus-#25 comparison and
       making Resource's fields optional-on-all?
  - *Propagation, per option:*
    - **Option 1:** `decisions.md` entry (the three shapes; DQ-21/26 restated as drawn at the row;
      DQ-23's `input` widened; DQ-31 confirmed with its server-side twin; #24 finding 7 closed by
      (c)); `open-questions.md` OQ9 or a new OQ for the field-parameter list size;
      `wizard-flow.md` § T16 (returns, input, new rowFacet bullet, Mutation / Queues /
      engine-is-implementation clauses) and § T12's union bullet, one sentence — drafted at
      `../appspec-wizard-trials/dq69-opt1/docs/proposed-flow-DQ-69-option-1.md` (branch
      `trial/dq69-opt1`, commit `3c65964`); `schema/v0.md` `methods[].returns`, `.input`, new
      `.rowFacet`, a sentence on `bindings.union`; engine `src/types/appspec.ts`,
      `src/templates/t16-method.ts`, `src/engine/engine.test.ts`, `docs/replay-authoring.md` (lift
      from the branch); all 18 fixture replays pass; re-drive #25 (the trial's `trial-25.json` is the
      expected path); #24's board filter may be re-expressed with (c).
    - **Option 2:** `decisions.md` entry (one read per kind; the count its own read; the per-row
      placement gap ruled or left open); `open-questions.md` new OQ for the per-row spot if open;
      `wizard-flow.md` § T3.5, T16, T6, T15, T12, T20 — drafted at
      `../appspec-wizard-trials/dq69-opt2/docs/proposed-flow-DQ-69-option-2.md` (branch
      `trial/dq69-opt2`, `e3f9b17`) with bracketed variants for the per-row ruling; `schema/v0.md`
      comments only; engine: two guidance sentences (`t16-method.ts`, `t3-5-granularity.ts`) plus
      whatever the per-row ruling adds (undrafted); co-spec edit to #25 decision 7 (two lists), and
      the same modeling for #26/#27; #25 cannot emit until the per-row question is answered.
    - **Option 3:** `decisions.md` entry (union membership widened; DQ-31's clause noted as never
      enforced; the count's home; (c) left open; edges onto input-less methods; the DQ-70 side
      taken); `open-questions.md` new OQs for the field-value parameter and the per-row spot;
      `wizard-flow.md` § T12 union bullet, new § T15 bullet, § T16 paragraph — drafted at
      `../appspec-wizard-trials/dq69-opt3/docs/proposed-flow-DQ-69-option-3.md` (branch
      `trial/dq69-opt3`, `8d94d9f`); `schema/v0.md` `bindings.union` comment replaces "NOT a
      served:appview aggregation"; engine `src/templates/t12-realization.ts` (`validateUnion`),
      `src/templates/t12-union.test.ts`, `src/types/appspec.ts`; fixture #8 passes; coverage
      `display:union` gains an aggregated-members sub-value; a co-spec ruling on a shared ordering
      field before re-drive.
    - **Option 4:** no engine or flow change; `examples/apps/25-mental-health-community.md`
      decision 2 and the data sketch rewritten around `Post`; `decisions.md` a note that (b) and
      (c) stay open (or a DQ each); re-drive #25 from step 1 (the type modeling changes), expecting
      (b) and (c) at the method question.
    - **All options:** DQ-70 needs its own ruling before #25's round 3 is re-driven; #26's
      community feed will meet (a) and #27's technology page (b), as the entry notes.

### DQ-70 — The engine accepts a `do-data` form as the input end of a `parameterizes` wire; the flow prose (DQ-62, T11 species B) says the input end is a `do-ui` input

- **Raised by:** the DQ-68 option-2 trial (`notes/trials/dq-68/option-2.md`) — 2026-08-29, while
  re-driving #24's round 4 (the remembered default kind). Incidental to DQ-68; queued on its own so
  it is not lost.
- **Status:** promoted → `decisions.md` 2026-09-04 (§ 2026-09-04, ruled together with DQ-69 — reframed: a typed input with a *live* source (the do-ui connection) and a *starting* source (a saved field); none of the three options as framed). Earlier: under-review
- **Maps to:** DQ-32 (a setting that drives a read uses the `parameterizes` edge), DQ-62 / T11
  species B (the wire's input end is a `do-ui` input). No open OQ.
- **What the run hit — the story from scratch.** The Demand board remembers which *kind* of request
  you want to see first, in a one-record-per-person `Settings` record, and the board opens on that
  kind. The flow's name for "a value the reader supplies drives what a page shows" is the
  `parameterizes` wire, and the prose says the value comes from a `do-ui` input — a control the
  reader operates that stores nothing (a picker, a search box). Here the value comes from a
  **stored setting** written through a `do-data` form. The option-2 trial's driver offered the
  settings form as the wire's input end at the grouping step and the engine **accepted it and wrote
  the edge**; the option-3 trial's driver, reading the prose, found no door and did not draw it. Same
  flow, two documents. #8's `defaultView` (the DQ-32 example) is the same shape — how it was drawn
  there is the precedent to check.
- **Options:** (1) the engine is right — a stored setting is a legitimate wire input, and DQ-62's
  prose widens to say so (the wire's input end is a `do-ui` input *or* a `do-data` singleton form);
  (2) the prose is right — the engine refuses `do-data` at the wire, and a setting drives a page some
  other way (a read of the setting feeding the view; the DQ-32 mechanism restated); (3) both stay,
  and the discrepancy is documented as a known gap. No trials needed; a reading of #8's fixture and
  `src/templates/t15-group.ts` / `src/engine/engine.ts` settles what each side currently does.
- **At stake.** Every "the app opens where I left it / on my preferred X" app (#8, #24, #25's
  default division) draws this wire; two drivers took two paths.
- **What would resolve it.** A ruling on 1–3 and the one-line propagation (prose or engine).
- **Blocks:** nothing directly; #24's and #25's round-4 equivalents will hit it when re-driven.
- **Prepared for ruling (2026-09-03):**
  - *The story, from scratch:* Example #24 is the Demand board: people post requests ("I want a
    performer / an app / a product like this") and others join them; the board shows open
    requests one kind at a time. The co-spec lets each person save a **default kind** so the
    board opens on the kind they care about. The flow's standing rule for a saved preference
    (the settings ruling, DQ-32) is that it is ordinary data: a one-record-per-person
    `Settings` record with one field, `defaultKind`, edited through a form. In the run's fourth
    round the builder said "the app remembers which kind I want to see first"; the wizard typed
    it as a **do-data** requirement (an action that writes a record), authored the `Settings`
    record, and reached the **grouping question** (the step that decides which requirements
    become which on-screen pieces, called components). That question always shows four
    choices; the fourth, "keep it separate, and wire it," was added by the late-arrival ruling
    (DQ-62) for one situation: an **input control** (a **do-ui** requirement, something the
    reader operates that stores nothing, like a search box) and the display it feeds arrived
    at different times, and the builder wants them connected. The connection is the
    **parameterizes wire**: "this piece's value drives that piece's read." The driver took the
    wire arm naming the settings form as the input end; the next question, "which read does it
    drive?", was answered with the board; the engine wrote `c-settings.parameterizes = c-board`
    (re-drive session `../appspec-wizard-trials/reads-refactor/sessions/24-demand-sites.refactor.json`,
    steps 156 and 158: answer `{"groups":[{"componentId":"c-settings",…,"requirementIds":["r14"]}],
    "wire":{"inputComponentId":"c-settings"}}`, then `{"species":"input-to-read","readComponentId":"c-board"}`).
    The flow prose says the wire's input end is a do-ui input; the settings form is a do-data
    form. A second driver (the DQ-68 option-3 trial), reading the prose, found no door and drew
    nothing; there the default lives only in the board read's description sentence. Same
    flow, two documents.
  - *What the code does today (engine main `84ed98a`):* the grouping step
    (`src/templates/t15-group.ts`) accepts `wire: { inputComponentId }` with **no check** on
    what that component binds, and queues the wire question whenever `wire` is present; its four
    choices are a static list, shown every time, so the prose's offer condition ("an unwired
    pure-do-ui component" exists) is not computed anywhere. The engine's route
    (`src/engine/engine.ts`, `T15→T11`) returns `wire.inputComponentId` as-is. The wire question
    (`src/templates/t11-parameterizes.ts`) writes `parameterizes` on whatever it was aimed at.
    No validator anywhere reads the edge's ends (`support.ts` uses it only for reachability).
    The **on-time** path, by contrast, does carry the restriction: without a `wire` answer the
    route derives its target from a group whose requirements are *all* do-ui. So the do-ui
    bound lives in one code path and the wire arm bypasses it. The emitted #24 document has
    `c-settings` (a `form` over `dt-settings`, requirement r14 do-data) with
    `parameterizes: "c-board"` (a `list`, requirement r1 read). The board's read
    (`m-get-board`) declares **no input parameter**; its description says "the viewer's chosen
    kind, starting from their remembered default … the by-kind filtering is done by the app over
    what this returns." So the wire says the setting drives the board while the read declares
    no slot to receive a value. **#8's fixture** (`fixtures/08-interests-calendar.appspec.json`)
    has `c-settings` as a `form` with **no** `parameterizes`; its comment says the drive is "left
    to app-level wiring here (no calendar filter modeled)," and `replay-08.test.ts` asks no wire
    question at the settings form. Note the shapes differ: #8's `defaultView` picks a display
    mode of the calendar (DQ-32's "configures a component, implementation"), while #24's
    `defaultKind` picks which records the board shows (DQ-32's "drives a read"). #8 is therefore
    a weaker precedent than the entry assumes: it never faced the drive-a-read case.
    **#25** (`examples/apps/25-mental-health-community.md`) expects "set the default division
    (do-data, singleton), which drives the division page (the DQ-32 `parameterizes` edge)," and
    lists the division page as a **view** "parameterized by the chosen division; opens on the
    default" — so its wire would run from a settings form to a page, not to a read component;
    pressure point 3 flags DQ-70. **The reads refactor** (branch `trial/reads-refactor` at
    `98ed803`) does not touch the wire: `t11-parameterizes.ts` is unchanged; the branch's edits
    to `t15-group.ts` and `engine.ts` are the `methodIds`→`readIds` rename and unrelated routes.
    Both of those files are modified by the refactor, so an engine change for this ruling made on
    main before the merge would conflict there; after the merge it lands on main. The inherited
    ground truth (`../atproto-app-builder/src/types/wizard.ts`, the declarative-framework plan)
    has no parameter edge and no settings concept; the wire is entirely this redesign's.
  - *Precedents:*
    - 2026-06-04, DQ-20(b): a picker's value reaching a read was "app-level wiring, no schema
      edge." Superseded for two separate components; option 2's "the setting drives the page
      some other way" is this disposition kept alive for settings.
    - 2026-06-07 (the T15 / parameter-edge generalization): a tie that crosses a component
      boundary is modeled structure, and drill-down and "supply a value" are one edge with two
      targets. Its reasoning (crossing a boundary is structure) reads for option 1; its wording
      ("a do-ui input feeds a sibling read") reads for option 2.
    - 2026-06-08, DQ-24: #6's place search is the only exercised input-to-read wire, and its
      input is a do-ui control. Every ratified instance of the wire's input end is do-ui.
    - 2026-06-08, DQ-23: a read's `input` slot is the static per-call parameter; the runtime
      value rides `parameterizes`. Bears on all options: #24's wired read declares no input.
    - 2026-06-13, DQ-28 and 2026-08-30, DQ-68: `parameterizes` stays the one-producer,
      one-consumer UI case; "one slot may not mean two things." Constrains option 1 if a stored
      record and an operated control count as two things at the wire's input end.
    - 2026-06-14, DQ-32: settings are ordinary singleton data, and "where a setting actually
      drives a read, the existing `parameterizes` edge covers it. No new edge." Supports option
      1's legitimacy of the edge; but it named no question that draws it, and #8 then left the
      drive to implementation. The same ruling also says a component reading a value and
      adjusting itself is implementation. DQ-32 and DQ-62 pull in different directions here.
    - 2026-07-03, DQ-44 (restated by DQ-68 for prose): a spec that cannot state what the app
      does is "honest plumbing, dishonest map." Bears on option 2 if the default-kind opening is
      part of what the app is rather than a convenience.
    - 2026-08-16, DQ-58(b): the wire question has no trigger of its own; the on-time route
      targets the pure-do-ui group's component. Option 1 leaves a same-intent setting with no
      door unless that route widens too.
    - 2026-08-17, DQ-62: the wire arm; the pair is recognized "structurally: the late
      requirement's classified kind + an unwired pure-do-ui component, no inference." Option 1
      widens this rule; option 2 makes the engine enforce it; today the engine applies none of it.
  - *Per option:*
    - **Option 1 (engine right; prose widens).** The wire's input end becomes "a do-ui input or a
      do-data singleton form." Costs: the input end means two things a generator handles
      differently (a control's submitted value versus a stored record's current value read at
      open), which strains the one-slot-one-meaning line (DQ-28, DQ-68) unless the user rules
      they are one thing ("a value the reader supplied"); the wire still points at a read with
      no declared parameter (DQ-23) unless the read's `input` is also set; the on-time route
      (DQ-58(b)) and the offer rule (DQ-62) each need a matching widening or stay do-ui-only.
      Consistent with DQ-32's "the edge covers it" and the 2026-06-07 boundary reasoning;
      strains DQ-62's recognition rule and DQ-24's exercised shape. At the screen: "keep it
      separate, and wire it" and "which read does it drive?" both read naturally for a setting;
      the document then shows a form driving a list whose read says it takes nothing.
    - **Option 2 (prose right; engine refuses).** The engine rejects a `wire.inputComponentId`
      whose component binds no do-ui requirement (and the wire question refuses a non-do-ui
      target); a setting's drive is stated some other way. Costs: the "other way" is not
      specified by DQ-32 (it says the edge covers it) and today is a description sentence,
      which DQ-68 rejected for app identity; #24's co-spec decision 10 and #25's requirements
      and views lines both name "the DQ-32 `parameterizes` edge" and would be revised; #24's
      round 4 re-driven. Consistent with DQ-62, DQ-58(b), DQ-24; strains DQ-32's "covers it."
      At the screen: no question ever mentions that the board opens on the default; the builder
      writes it into the read's description or nowhere.
    - **Option 3 (both stay; gap documented).** No engine or prose change; the discrepancy is
      recorded. Costs: two drivers keep producing two documents; #25 meets it at its round 3; the
      emitted edge has no ratified meaning for a generator. Consistent with nothing in
      particular; defers the DQ-32 versus DQ-62 tension.
  - *What the evidence settles / does not settle:* **Settles:** the engine checks nothing at the
    wire's input end on either path except the on-time all-do-ui derivation; the prose says
    do-ui in three places (T11 species B, T15's wire arm, DQ-62); #8 drew no edge and never
    faced the drive-a-read shape; the wired read in #24 declares no input; the refactor changes
    nothing here; no open OQ maps. **Does not settle:** whether a saved preference is "a value
    the reader supplies" in the sense the wire was built for; whether a form-to-read edge means
    one buildable thing to a generator; whether "opens on my default" is app identity or a
    convenience; whether #25's form-to-page variant is the same question.
  - *The questions only the user can answer:*
    1. Is a saved preference the same kind of thing as a control the reader operates, for the
       purpose of "this piece's value drives that read" — one wire with two possible sources, or
       two different things that should not share a slot?
    2. When the spec says the board opens on my default kind, is that part of what the app is
       and must be stated in the document, or a convenience the generated app may handle beneath
       the spec, in prose?
    3. If a setting drives a read, should the read declare the setting as its parameter (the
       `input` slot) so the wire points at something that can receive a value, or is the edge
       alone the statement?
    4. Should the "keep it separate, and wire it" choice be offered only when the flow's
       recognition rule holds (a do-ui half exists), as DQ-62 wrote, or offered always, as the
       engine does today?
    5. For #25, where the default drives a page rather than a read component, does the same
       ruling apply?
  - *Propagation, per option:*
    - **Option 1:** `decisions.md` entry widening DQ-62 sub-ruling 1 and T11 species B;
      `wizard-flow.md` § T11 species B (trigger, prompt wording, mutation), § T15 wire arm (the
      recognition rule), § T12's Settings note (name the question that draws the edge);
      `schema/v0.md` `parameterizes` comment ("a do-ui input (e.g. a handle-picker)"); engine
      `src/templates/t15-group.ts` (notes, guidance, and the two-linked `queues` rule if the
      on-time path widens), `src/engine/engine.ts` (`T15→T11` if the on-time path widens),
      `docs/replay-authoring.md`; no replay changes; #24 round 4 becomes canonical as emitted;
      #25 co-spec stands; whether `m-get-board` gains an `input` is a co-spec follow-up.
    - **Option 2:** `decisions.md` entry; `wizard-flow.md` § T15 wire arm (the refusal), § T12
      Settings note (what "covers it" means without a form-sourced edge); `schema/v0.md`
      `parameterizes` comment (state the do-ui bound); engine `t15-group.ts` (validate
      `wire.inputComponentId`), `t11-parameterizes.ts` (guard the input-to-read mutate), unit
      tests; re-drive #24 round 4 (step 156's answer changes; the edge leaves the document);
      `examples/apps/24-demand-sites.md` decision 10 and pressure point 3, and
      `examples/apps/25-mental-health-community.md` decision 8, requirements and views lines,
      pressure point 3.
    - **Option 3:** `decisions.md` entry recording the gap; a one-line note at
      `wizard-flow.md` § T11 species B; no engine change; #24 round 4 canonical as emitted;
      #25's round 3 proceeds under the note.
    - **All options:** engine edits land on `trial/reads-refactor` (`98ed803`) if made before
      the merge, on main after; `t15-group.ts` and `engine.ts` are refactor-touched files.

### DQ-72 — Do the rules `## Shape` states without a starting point hold for a document still being worked on, or only for the finished one?

- **Raised by:** task 08 (the worker's reservation) — 2026-11-24
- **Status:** promoted → `decisions.md` 2026-11-24 (fourth). Earlier: queued
- **Maps to:** a new question. Source: `archive/tasks/08-validity-and-name-rule-in-the-documents.md`; `schema/v0.md` § Validity, "The working document", rules 20 and 27 (lines 1200 and 1213 on branch `task/08`); `builder/ui-spec.md` § 3 item 8.
- **What the run hit:** task 08 collected the rules `## Shape` states into one numbered list that a document must pass while it is being worked on. Two of them are unmet for a stretch of every ordinary interview. A component "carries exactly one of the three" realizations (`componentType`, `inlayComponentRef`, `contentNodes`), yet a component is formed at T15 and gets its realization at T12, so it has none in between. A data type's `mergeIdentity` is "required iff" the app writes the type and a read draws it from beyond the person's own repo, yet it is set at T14, after that read is declared; `## Shape` itself says "Emission refuses a document whose written, client-merged type has none", and the engine reports the missing value as an unfinished item today. The worker left both in the working list, worded as `## Shape` words them.
- **Options:**
  - Keep both in the working list as written. Costs: the check of the whole document (the validator, task 09), run after every answer, would refuse the document between T15 and T12 and between the read's declaration and T14, unless the engine treats those rules specially.
  - Move both to "The finished AppSpec" (task 10 fills that subsection). Costs: the working list no longer matches `## Shape` line for line, and each becomes an unfinished item with a record and a sentence; task 10 already lists a missing `mergeIdentity` as one of its four.
  - Keep both in the working list with a "once set" condition (at most one realization while working; exactly one when finished). Costs: each rule is stated twice, in two strengths, and `## Shape` gives that wording for neither.
- **At stake:** whether the engine refuses ordinary answers part-way through an interview, and what the list of unfinished items contains. The same answer applies to any other rule in the list that the interview meets only later.
- **What would resolve it / what the run needs to proceed:** a ruling on which list each of the two rules belongs to, and whether that reading extends to the other conditional rules (rules 21 to 31).
- **Blocks:** task 09 (its validator holds every numbered rule of the working list) and task 10 (it writes the finished document's list).

### DQ-73 — Which conditions of `## Shape` outside § 3 item 8's six kinds does the check of the whole document hold?

- **Raised by:** task 08 (the reviewer, on reading the list against `## Shape`) — 2026-11-24
- **Status:** promoted → `decisions.md` 2026-11-24 (sixth). Earlier: queued
- **Maps to:** a new question. Source: `archive/tasks/08-validity-and-name-rule-in-the-documents.md`; `schema/v0.md` § Validity, "The working document" (line 1167 onward on branch `task/08`); `builder/ui-spec.md` § 3 item 8.
- **What the run hit:** § 3 item 8 names six kinds of rule, and task 08 asked for every rule of those kinds. `## Shape` also states conditions that fit none of the six. The worker listed some under the nearest kind (a navigation component's `componentType` equal to its `navControlType`; exactly one realization; `rowFacet` and `orderBy` never on a derived read; where `openDescription` is legal). Others appear in no rule: "Max one menu per app" (the comment on `nav` `items`, `schema/v0.md` line 847); a component's `inputs` allowed "on any realization but composed content" (line 974); a data type's `origin` "meaningful ONLY on owned types (source:"new")" (line 232). Task 08's checklist asked for none of the three, so the task passed without them.
- **Options:**
  - The six kinds are the whole list: conditions outside them are not checked on the whole document, and the ones the worker filed under a nearest kind come out. Costs: a document can break a condition `## Shape` states and still pass.
  - Every condition `## Shape` states on the document is in the list: a seventh kind is added and the three missing ones go in. Costs: § 3 item 8's sentence naming six kinds needs amending, and the list has to be read against `## Shape` again for others of the same sort.
  - Keep what the worker listed and leave the rest out until an example needs them. Costs: the line between listed and unlisted is where the checklist happened to fall.
- **At stake:** what the engine's check refuses, and whether `schema/v0.md` § Validity can be read as the full statement of what a valid document is.
- **What would resolve it / what the run needs to proceed:** a ruling on whether the list is bounded by the six kinds or by `## Shape`, and, if the latter, a task to complete it.
- **Blocks:** task 09 (it writes one check per numbered rule).

### DQ-74 — How does the path in one unfinished-item record pick out one particular item of a list?

- **Raised by:** task 10 (the worker's reservation) — 2026-11-25
- **Status:** promoted → `decisions.md` 2026-11-25 (tenth). Earlier: queued
- **Maps to:** a new question. Source: `tasks/10-holes-in-the-schema.md`; `schema/v0.md` on branch `task/10`, § Validity, "The finished AppSpec", lines 1498–1499 (the sentence above the list) and the paths in the fifteen lines below it; `builder/ui-spec.md` § 3 item 2 and § 3 item 8.
- **What the run hit:** task 10 wrote the fifteen things that make a document unfinished into the schema, each with a path, a condition and a sentence for a person. Twelve of the fifteen paths go through a list (`dataTypes[].cardinality`, `components[]`, `views[].componentIds`, `dataTypes[].fields[].values`), and each is written in the general form `## Shape` uses for a slot, with empty brackets. The subsection says the path is "written as `## Shape` writes the slot" and does not say what stands in the brackets when the engine reports one record about one data type, component, view, requirement or field. `builder/ui-spec.md` § 3 item 8 says a record is "a path in the document or the answer plus a sentence for the person" and that the UI places each record by its path; it does not give the form either. Task 11 (draft) tells the engine to return "the path the schema's line gives" for each record. Task 09 (draft) describes the record's `path` as "the keys and indexes from the root, as a list"; that is a draft task's wording, not a ruling.
- **Options:**
  - By position in the list (`dataTypes[2].cardinality`). Costs: a position changes when an item before it is deleted or the list is reordered, so a record is good only for the document it was made from; the UI finds the item by counting.
  - By the item's id (`dataTypes[<id>].cardinality`). Costs: the path is no longer plain keys and indexes, so it differs from the form task 09's draft gives for a refusal's path, and a nested field (`dataTypes[].fields[].values`) needs a rule for what names a field, which has a name and no id.
  - Leave the schema as written and let task 11's task file fix the form. Costs: the form of a path the UI reads is then stated in a task file and in the engine's code, and the schema, which § 5 item 10 point 2 rules is written first, does not hold it.
- **At stake:** how the UI finds the item to mark as unfinished and to lead the person to (§ 3 item 2), and whether a refusal's records (task 09) and an unfinished item's records (task 11) give their paths in one form or two.
- **What would resolve it / what the run needs to proceed:** a ruling on the form, and on where it is written down: the schema's subsection, or task 11's task file.
- **Blocks:** task 11 (its Work returns "the path the schema's line gives" and its tests check that a path "reaches" one item). Task 09's draft names a path form for refusals and may need the same answer.

### DQ-75 — Which characters count as "a letter or a digit" when a name is folded

- **Raised by:** task 09 (`tasks/09-engine-refusal-records-and-name-rule.md`) — 2026-11-26
- **Status:** promoted → `decisions.md` 2026-11-26. Earlier: queued
- **Maps to:** a new question, under `schema/v0.md` § Validity, "The name rule"
  (`builder/ui-spec.md` § 3 item 8).
- **What the run hit:** the name rule says two names are the same when they agree after
  folding: "trim, lowercase, then drop every character that is not a letter or a digit". It
  does not say which characters are letters and digits. Task 09 built the folding
  (`foldName` in `../appspec-wizard` `src/engine/names.ts`, line 14 and after) from the two
  case helpers carried from the old wizard, as § 3 item 8 rules ("the case helpers become the
  folding"), and those helpers count only a to z and 0 to 9. So, as built, "café" and "caf"
  are one name, and a name written wholly in another script (Greek, Japanese) folds to
  nothing, which the rule says is refused.
- **Options:**
  - **a to z and 0 to 9 only (as built).** The folding stays the carried helpers, so a
    comparison of names and an identifier later made from the same helpers agree. Costs: an
    accented letter is dropped, so names that differ only by one are the same name; a name
    with no a-to-z letter or digit cannot be given at all, for an app, a data type, a field,
    a view or a component.
  - **Every letter and digit of any script.** A name in any script is kept and compared as
    written. Costs: the folding is no longer the carried helpers alone, which § 3 item 8
    named as its source; an identifier made from a name (a lexicon name segment allows only
    a to z and digits) can then be empty or the same for two names the name rule tells
    apart, so that step needs its own rule; whether an accented letter and its plain form
    are one name ("café", "cafe") is a further choice inside this option.
- **At stake:** whether a person who does not write in English letters can name anything in
  the wizard; and whether "same name" in the wizard always means "same identifier" in what
  is generated. The choice reaches every check that uses the name rule: the whole-document
  check (task 17), each question's check of its answer (task 18), and the name-already-in-use
  and proposed-name sentences in `notes/wizard-flow.md` (T1, T6, T8, T9, T20).
- **What would resolve it / what the run needs to proceed:** a ruling on the set of
  characters, written into `schema/v0.md` § Validity, "The name rule"; if it is not the
  as-built set, a task to change `foldName` and its tests.
- **Blocks:** no example branch. Task 17 names task 09's two name functions in its Work, so
  by `notes/task-format.md` § "Running and finishing" it waits until this is promoted;
  task 18 comes after task 17.

### DQ-76 — Which words the "what else" question shows when a person starts a new line of thought while the wizard's own "anything else" question is already waiting

- **Raised by:** task 20 (`tasks/20-engine-first-three-questions-words.md`) — 2026-11-26
- **Status:** promoted → decisions.md 2026-11-26 (thirteenth)
- **Maps to:** a new question; `notes/wizard-flow.md` § T2, Prompt and Trigger.
- **What the run hit:** the third question (T2, "capture a free-text intent") has three sets
  of words in the flow: for its first asking ("The first thing"), for a person starting a
  new line of thought ("Another thing"), and for the wizard asking again on its own once an
  answer's questions are finished, the re-offer ("Anything else", with the exit "That's
  everything"). After any answered T2 a re-offer is waiting in the worklist. If the person
  starts a new line of thought then, the engine keeps the one waiting question and adds no
  second (the flow's no-double-fire rule), and the card it presents carries the re-offer's
  words and exit. The flow gives the words for each asking but does not say which apply to
  this case. In `../appspec-wizard`, branch `task/20`: `src/templates/t2-intent.ts` line 32
  (`t2Asking`).
- **Options:**
  - Leave it: the card shows the re-offer's words, "Anything else", with the exit. Costs
    nothing to build. The person who has just said they have another thing is asked whether
    there is anything else, and is offered "That's everything".
  - Show the new-line words, "Another thing", with no exit. The engine must then record on
    the waiting question that the person asked for it, which is a change outside what task
    20 built; and choosing the exit is no longer possible on that card, so the flow must say
    whether the wizard's own asking still follows.
  - Something else, for example the new-line words with the exit kept.
- **At stake:** what a person sees in the middle of a session after asking to add something;
  whether the exit, which closes the wizard's own asking, can be reached from a card the
  person opened themselves.
- **What would resolve it / what the run needs to proceed:** one sentence in the flow's T2
  saying which words this case takes, and whether the exit shows.
- **Blocks:** nothing running. Any later task whose Work names the third question's words
  when a new line of thought is started in the middle of a session waits for this.

### DQ-77 — What the "what else" question says when the kind of app is not yet set

- **Raised by:** task 20 (`tasks/20-engine-first-three-questions-words.md`) — 2026-11-26
- **Status:** promoted → decisions.md 2026-11-26 (fourteenth)
- **Maps to:** a new question; `notes/wizard-flow.md` § T2, Prompt, and § T1.
- **What the run hit:** the third question's wording goes by the kind of app (`do-led`,
  `know-led`, `mixed`), and the flow gives one wording for each. The engine accepts the
  "new line of thought" event at any time, so it can be sent before the second question,
  which sets the kind, is answered. The flow gives no wording for that. The code on branch
  `task/20` uses the `mixed` wording there, as a stand-in and not a decision: in
  `../appspec-wizard`, `src/templates/t2-intent.ts` line 79 (`doc.archetype ?? "mixed"`).
- **Options:**
  - Keep the `mixed` wording when no kind is set. Costs nothing; the question then reads
    "... to do, or to learn or look up ...", whatever kind the person goes on to pick.
  - Refuse the "new line of thought" event until the kind is set. The case then cannot
    arise; it needs a rule in the flow for the event, a refusal sentence, and a change to
    the engine's event outside what task 20 built.
  - Other words, written for the case.
- **At stake:** small while the UI offers the event only in the workspace, which opens after
  the second question; an agent driving the engine from the command line can reach it today.
- **What would resolve it / what the run needs to proceed:** one sentence in the flow saying
  either what the question says with no kind set, or that the event is refused until it is.
- **Blocks:** nothing running. Any later task whose Work names the "new line of thought"
  event before the second question is answered waits for this.

### DQ-78 — Whether a question checks an answer's value when the choices offered are not the values the answer carries

- **Raised by:** task 18 (`tasks/18-engine-answer-checks.md`) — 2026-11-26
- **Status:** promoted → decisions.md 2026-11-27 (first, second and third entries of that day)
- **Maps to:** a new question; `builder/ui-spec.md` § 3 item 8 ("a choice is one of the
  choices offered"), and the Options and answer of each question named below in
  `notes/wizard-flow.md`.
- **What the run hit:** in 16 of the 26 questions the engine offers one set of words and the
  answer carries another: T3, T6, T7, T9, T9-enum, T9-media, T10, T11, T12, T13, T14, T15,
  T16, T17, T19, T20. T7 offers `"yes"` and `"no"` and its answer carries a true-or-false
  `several`; T19 offers phrases such as "build it" and its answer carries `subject` and
  `action`. Task 18's Must not said to write no check for such a value, so on branch
  `task/18` those values are checked only for being there:
  `{"subject":"component","action":"zap"}` at T19 and `{"storage":"zzz"}` at T9-media are
  accepted by the answer check. Only T0, T1 and T3.5 check a choice against the choices
  offered. In `../appspec-wizard`: `src/templates/t19-generation-gate.ts` line 76, and the
  comment above `checks` in each of the 16. `docs/driving.md` on the branch says every
  question checks that "a choice is one of those offered", which reads wider than what the
  16 do.
- **Options:**
  - Offer the answer's values as the choices, as T0 does. The check of § 3 item 8 then
    applies as written; it changes the choices of 16 questions, which the flow words and
    which the UI shows as labels, so each needs its label kept somewhere else.
  - Check against the answer type's values and leave the offered words alone. No question's
    words change; the check is then against a list the question does not offer, which § 3
    item 8 does not describe.
  - Leave as is. A wrong value in these 16 is caught, if at all, by the question as it
    writes or by the check of the whole document, and its record may not be about the
    answer.
- **At stake:** whether a wrong value sent to one of these questions is refused with a
  record the UI can show under the box. The choice also sets what task 12 changes, since its
  Scope names task 18's answer checks, and what the sentence in `docs/driving.md` should say.
- **What would resolve it / what the run needs to proceed:** one ruling on which of the
  three holds, for all 16 or question by question.
- **Blocks:** nothing running. Task 12, and any later task whose Work names the choices or
  the answer values of one of the 16 questions, waits for this.

### DQ-79 — The sentences a person sees when an answer check fails

- **Raised by:** task 18 (`tasks/18-engine-answer-checks.md`) — 2026-11-26
- **Status:** promoted → decisions.md 2026-11-27 (fourth)
- **Maps to:** a new question; `builder/ui-spec.md` § 3 item 8, and `notes/wizard-flow.md`
  where it gives a refusal's sentence (T1 "Name already in use", T9 "Names the wizard
  keeps").
- **What the run hit:** each record of a refused answer carries one sentence for a person.
  The task gave the wording of one, T9's kept names. The rest were written by the worker and
  are ruled nowhere: "The answer is missing “name”.", "“fit” must be one of: core, ….",
  "“required” must be true or false.", "“name” must be text.", "“id” must not be empty.",
  "“maxSize” must be a number.", "“inputs” must be a list.", "“nav” must be a set of named
  values.", "Each entry of “values” must be text.", "There is no data type with the id
  “dt-x”.", "The answer must be a set of named values." An empty name uses the flow's T1
  sentence, "A name needs at least one letter or digit." In `../appspec-wizard`:
  `src/engine/answer-checks.ts` lines 55 to 187.
- **Options:**
  - The flow gives each kind of check its sentence, and the engine is brought to match.
  - These stand as draft sentences, marked as such, until the UI task that first shows one.
  - Other: some are ruled now (those a person can reach from the UI) and the rest stand.
- **At stake:** these sentences name the answer's keys (`fit`, `required`), which a person
  using the UI never sees; a person typing into a box can reach the empty-name sentence and,
  through a stale choice, the "There is no … with the id" one. An agent driving the engine
  from the command line reads all of them.
- **What would resolve it / what the run needs to proceed:** a ruling on which sentences the
  flow words, and their words, or that they stand as drafts.
- **Blocks:** nothing running. Any later UI task whose Work shows a refused answer's sentence
  under a box waits for this.

### DQ-80 — When the engine fails with an ordinary error, is the browser session's one record about the answer or about the document?

- **Raised by:** task 14 (the browser session, `../appspec-wizard/src/ui/session.ts` line 61) — 2026-11-27
- **Status:** promoted → decisions.md 2026-11-27 (sixth)
- **Maps to:** a new question; touches `builder/ui-spec.md` § 3 item 2 (the browser session's guard) and § 3 item 8 (Errors as records)
- **What the run hit:** the browser session hands each answer to the engine. When the engine refuses, its refusal already carries records, each marked as about the document or about the answer. When the engine instead fails with an ordinary error, a bug that carries no records, task 14 says the session turns the error's message into one record. Every record must say `where`, `"document"` or `"answer"` (`src/engine/problems.ts`), and neither the task nor the spec says which a bug's record gets. The worker set `"answer"` for now.
- **Options:**
  - `"answer"`: the step that failed was an answer being handed in. Costs: the record claims the answer is at fault when the fault is the engine's.
  - `"document"`: the record is placed as being about the working document. Costs: equally untrue; the document was put back as it was.
  - A third kind on the record (for example, about neither, the engine itself failed). Costs: an engine-side type change in `src/engine/problems.ts`, and every reader of `where` learns a new value; task 09's preparer note already found a refused event fits neither kind.
- **At stake:** where the UI shows the message (with an empty path it goes to the failure strip either way, § 3 item 8), and whether a reader of the record can tell a bug from a refusal; a later bug report or Retry wording may read it.
- **What would resolve it:** a ruling on the value, and if a third kind, a task to add it to the engine's record type.
- **Blocks:** nothing now; task 14 passed with `"answer"` in place, and task 15 does not build the failure strip.
