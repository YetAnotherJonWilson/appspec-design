# Open Questions

Unresolved design questions for the AppSpec framework. Decisions land in `decisions.md`;
this file holds questions still in play. When one resolves, move the conclusion to
`decisions.md` and mark the question resolved here (keep the line for history).

Note: a few open questions are tracked inline where they are most relevant — the coverage
matrix's A3 axis asks, "does the schema describe templates, or only resolved instances?".
This file holds questions without a natural home elsewhere.

## OQ1 — Answer-column edge model: which columns can an Answer edge into?

**RESOLVED 2026-05-25 → `decisions.md` (the A′ decision): STRICT.** The chain is uniform — an
Answer's only out-edge is to the Requirement column; data shape and components are reached
*through* requirements, never edged into directly. The data-column case ("I need multiple lists")
**decomposes into requirements** that imply the data model; it does not edge to the data column.
The Component column is not a direct target. *Remaining sliver — RESOLVED 2026-05-27 (DQ-6):* the
View/navigate edge. `navigate` is **not** a requirement type; navigation is **view-level
structure** (drill-down + chrome). A navigation answer ("a menu to move between sections")
decomposes into the destination requirements that *imply* the nav structure — exactly as a
data-shape answer implies its data type — so there is **no** direct `Answer → View` edge; the
structure is reached *through* requirements. This makes the whole chain symmetric and closes OQ1
fully. Original framing kept below for history.

Update 2026-06-23 (DQ-37, `decisions.md`): the chrome side of that nav structure got its **internal
config** filled — the one sub-slot under P4 DQ-6 had deferred "until a chrome-nav example runs." #11 (the
personal site) ran it: chrome config is a per-subtype `bindings.nav` object (`navControlType` ∈
`menu | forward-back | direct`) on the nav component, with `direct` links kept distinct from `parameterizes`.
This does not touch the Answer-edge model (still no `Answer → View` edge); it only completes the realization
layer of the already-resolved nav structure. P4 now carries no deferred slot.

Raised 2026-05-18, from the "multiple lists" scenario.

The linkage chain is Answer → Requirement → (Data type | dataless) → Component → View.
Strict reading: an Answer's only outgoing edges are to the Requirement column, and
everything downstream (data, components, views) is reached through requirements. Does
that hold, or can an Answer edge directly into other columns?

Two cases turn out to be the same shape:

- **Data column.** A free-text answer like "I need multiple lists" is a statement about
  data *shape*. Can it edge straight to a Data type, or must it decompose into
  requirements ("create a list", "see a list") that imply the `List` type and `list`
  reference?
- **View column.** `navigate` is the squishiest requirement type — `declarative-
  framework.md` flags it as "really about how views connect ... arguably view-level
  structure, not requirement-level." If navigate isn't its own requirement type, a
  movement-between-views answer edges into the View column as view structure, not the
  Requirement column.

Unified question: **is the chain strict (Answer → Requirement only) or permissive
(Answer → any downstream column)?**

- **Strict.** T3 offers only requirement types: `do` / `know` (/ `navigate` if it
  survives on its own merits). Data shape and view structure are downstream consequences
  of requirements, never direct answer targets.
- **Permissive.** T3 offers a target per reachable column: `do` / `know` (requirements),
  `data-organization` (data column), and — if navigate collapses — `view-structure`
  (view column). `card:answer-fanout` then means fan-out across columns, not just within
  requirements.

The Component column is not a candidate target — components are reached through
requirements/data, never edged into directly from an Answer — but it stays in the chain.

What would resolve it: more examples where an answer is data-shaped (recipe structure,
items-belong-to-categories) or movement-shaped (`req:navigate` + `view:multi-nav`, the
test case the coverage matrix names), checking whether forced decomposition loses
information or feels contrived. Related: OQ2 (the know/do cut).

Tentative lean (2026-05-20) was permissive, modestly — **superseded**; strict adopted 2026-05-25
(see the resolution banner above).

## OQ2 — Is `know` / `do` data-bound-vs-dataless, or read-vs-write?

**RESOLVED 2026-05-31 → `decisions.md` (the four-category refactor).** Both dimensions are now
explicit and orthogonal: requirements are factored by **actor** (app vs. user) × **substrate**
(non-data vs. data), producing the closed-top set `show` / `do-ui` / `do-data` / `read`. The
old `know`/`do` cut (data-bound vs. dataless) is replaced; reads are `read` (app reads/displays
data), writes are `do-data` (user CRUDs data). The read-vs-write split that this question kept
open is settled by giving each its own type, with its own data binding semantics. Original
framing preserved below for history.

Raised 2026-05-18. Reframed 2026-05-18 after grounding the labels in the existing app
wizard (`../atproto-app-builder`) — the original framing asserted a read-vs-write
distinction the wizard does not implement.

The `know` / `do` / `navigate` types are inherited from the existing wizard, where the
cut is **data-bound vs. dataless**, not read-vs-write:

- `know` ("Information") — a dataless intent: a free-text description that renders as
  static content (heading, paragraph, info box). It carries no data type. The 2026-04-04
  `simplify-know-requirements` spec made this explicit — a `know` requirement "represents
  an intent ... not a specific UI element," holding only a description string.
- `do` ("Interaction") — backed by one or more data types (or a widget). It is the
  *only* type with a data-type binding; the "+ Data Type" affordance exists only on the
  `do` form. The wizard does not distinguish reading that data from writing it — "see my
  list" and "add to my list" are both `do`.
- `navigate` — movement between views; also dataless.

So a data-backed *read* (display a list) is necessarily a `do`, because `do` is the only
type a data type can attach to. That is the squishiness in the labels: "do" /
"Interaction" reads like *write* or *act*, yet it is also where every read-only data view
lands.

The open question — keep this, or change it?

- **Keep data-bound vs. dataless.** `know` stays purely static; every data-backed
  requirement, read or write, is a `do`. The work is teaching/relabelling so users don't
  expect `do` to mean "write" — a know-led directory app is mostly `do` requirements.
- **Introduce read-vs-write.** Split data-backed reads out of `do`, most naturally onto
  `know`, making it the "read and present data" type. This is *not* a relabel: it
  requires giving the read type its own data-type binding — the slot `know` has never
  had — so a user can associate, and define, the data type a read view consumes. A
  structural change to the requirement model and the wizard flow.

What would resolve it: working examples with read-only data views (a directory, a feed),
and seeing whether forcing them onto `do` loses information or misleads users. Related:
A1's open question on whether `navigate` is a real type, and OQ1 on whether answers
reach the data column directly.

Update 2026-05-25 (the A′ decision, `decisions.md`): the data-bound-vs-dataless cut is
reaffirmed and one prior confusion is cleared — a `know` requirement is a **dataless plan**, and
the rendered content it implies lives on the **component**, not on the requirement (so `know`
does not "carry content"; resolves DQ-3). This does **not** close OQ2: the read-vs-write
alternative — giving a data-backed *read* its own type/binding — is still open, and is tested by
#5 (feed viewer) and #6, not by #4.

Update 2026-05-27 (DQ-6, `decisions.md`): `navigate` is dropped as a requirement type (navigation
is view-level structure), so the dataless branch of the cut is now just `know` — the requirement
set is `know` / `do`. The read-vs-write question above is unaffected and stays open.

Update 2026-06-04: #5 (feed viewer) ran as the read-appview test case named above and confirmed
the resolved classification — a pure external-data display is `read` (external read → `read`, no
information lost). A positive datapoint for the four-category refactor; OQ2 stays resolved.

## OQ3 — Is a non-data UI interaction a `do`, or its own category?

**RESOLVED 2026-05-31 → `decisions.md` (the four-category refactor).** Its own category:
`do-ui` (user interacts with non-data UI state) is one of the four closed-top requirement
types. The old `do` is dissolved by the same move (data-bearing user actions become
`do-data`), so the "widget-only-`do`" awkwardness retires alongside `do` itself. The
canonical doc's A1 pruning question (are know/do/navigate the right three?) is resolved here:
no — the right factoring is four-by-axes for in-app intents, plus navigation-as-view-structure.
Original framing preserved below for history.

Raised 2026-05-24, from the meditation-timer example (set-and-start a timer "from scratch").

Grounded in the existing wizard (`../atproto-app-builder`): a `do` requirement can target a
**NonDataElement** (a "widget" — timer, canvas, calculator) instead of, or in addition to, a
data type. A widget-only `do` with no data is explicitly valid (`do-requirement-redesign.md`
Scenario 3; `non-data-elements.md`), and the UI labels it "Data Interaction" all the same.
So **in the current app a non-data UI interaction IS a `do`.**

The redesign question — keep that, or split it?

- **Keep (inherited).** `do` = any interaction; a widget is just a `do` whose target is a
  NonDataElement rather than a data type. Cost: the `do`/"Data Interaction" label covering
  data-less widget interactions, which reads oddly.
- **Split (lean, 2026-05-24).** Reserve `do` for *data* interaction; a non-data UI
  interaction becomes its own category, so *dataless* divides into static content (`know`)
  and non-data UI interaction (the widget case). Likely entails renaming `do`. **This
  diverges from inherited ground truth** — a deliberate redesign change, not a relabel.

Refines OQ2 (the know/do cut is really about how *dataless* subdivides). Test case: the
meditation timer. Tentative lean (2026-05-24): split. Not adopted.

## OQ4 — How does the framework represent embedding external media / third-party content?

**RESOLVED 2026-06-01 → `decisions.md` (DQ-17 + DQ-18): a two-case answer, by whether the media
source is static or owned.**

1. **Static / fixed embed** → a new closed content-node kind **`external-media`** (`src` literal URL
   + `mediaKind` `video`/`audio` + optional `title`), parallel to `image`, composed on a `show`
   component. The component declaratively names what to embed; the player's interactivity is the
   open-bottom embed's, not framework surface (DQ-5 reconciled). Classification `show` + `do-ui`.
   (Kept by decision; currently un-exercised by the slate — awaits a fixed-embed example.)
2. **Saved / data-bound media** → a **`text` url field** on a data type (the source, the DQ-16
   external-URL pattern) **+ a data-bound player component** realized by `componentType:"open"` /
   Inlay (the display). Classification `do-data` (save) + `read` (list/display). This is #3's a7
   (a saved video library); it reuses only existing constructs — no bespoke node.

The widget/Inlay-only and external-source-data-type candidates were not taken. Original framing
preserved below for history.

Raised 2026-05-24, from the meditation-timer example's bonus ("play external videos in-app").

Embedding external media (a YouTube/Vimeo video, an external audio stream, an iframe) is
neither owned ATProto data nor a public appview read (A7's `read-appview` is ATProto-native).
It may be popular with app builders, so it gets an official decision rather than silent
omission.

Candidate shapes:

- **A widget/component.** An "embed" component (`origin:first-party` or community) taking an
  external URL as config — closest to the NonDataElement/widget path (OQ3).
- **An external-content node.** A first-class content type holding a URL + media kind,
  parallel to the static content nodes the wizard already has (`heading`/`paragraph`/`image`).
- **Out of scope (stretch).** Declared explicitly out of v1, revisited later.

Deferred but officially tracked, not left implicit. Test case: the meditation app's video bonus.

## OQ5 — How does the AppSpec express computed/derived data and algorithms?

Raised 2026-05-24, from the media-ratings example (recommendations: "an algorithm to match my
interests with similar users among people I follow").

Computation is the hard case for a *declarative*, no-AI framework: you cannot author a
collaborative-filtering algorithm in a spec. Grounded primitive: the existing wizard has
**`QueryMethod` / `ProcedureMethod`** (XRPC method declarations — name, I/O record types,
returns-list). These declare that a computed endpoint *exists* and its I/O *shape*, not its
logic. (v0 dropped them; restored 2026-05-24 as `methods[]`.)

The question — is "declare the endpoint's shape, leave the logic as implementation" enough,
and where does the logic live?

- **Out of declarative scope (lean).** A method declares "getRecommendations → list of Media";
  the matching algorithm is implementation, exactly as a Timer widget's countdown is. The
  spec stays declarative; behavior is supplied below it. Parallels the widget case (OQ3).
- **An open-bottom computed component.** The recommendation engine is a first-party or
  community-contributed component (`origin:community-template`) with parameters — extensibility
  at the bottom layer, where the moats live. Would let the engine be shared/canonical.
- **Threading unresolved (v0 P7).** Either way, how a method's output reaches a component/view —
  the component binds the method, or binds the output dataType with the method as an upstream
  source — is unsettled.

Related: appview topology (A7 `appview` is where server-side computation lives) and external
entity identity (recommendations need canonical media IDs across users). Test case:
media-ratings recommendations. Tentative lean (2026-05-24): declare shape, algorithm is
implementation, engine likely an open-bottom component. Not adopted.

Update 2026-05-24: the out-of-scope core is now settled by the meta-pattern decision
(`decisions.md` 2026-05-24 "Behavior is declared by reference"). What remains open: where the
computed engine lives (first-party vs. community component) and how its output threads the
chain (v0 P7).

Update 2026-06-08 (#6 / DQ-23 — threading RESOLVED, P7 closed): the output-threading sub-question is
answered — a read component **binds the method** (`bindings.methodIds`), render derived from the
method's declared `returns` (chosen over binding the raw output dataType, which hides the query). The
surfaced **query-input gap** (the inherited `QueryMethod` had output only) is fixed by broadening
`input?:{dataTypeId}` to query methods; the runtime parameter rides the `parameterizes` edge. Owned
appview aggregation is marked per-query (`methods[].served:"appview"`, DQ-21), not as a data-type
topology. **Still open:** where the *computed* engine lives (first-party vs. community component) —
the engine-location sliver, test case #9 (recommendations). #6 exercised only an aggregation query
(no recommendation algorithm), so it did not force the engine-location call.

Update 2026-06-13 (#9 / DQ-26 — engine-location sliver RESOLVED → **OQ5 CLOSED**): the capstone forced
the call. A computed derivation is marked **`served:"computed"`** — distinct from `served:"appview"`
aggregation, and it does NOT tick `topology:appview` (aggregation collects/merges; computation derives
values present in no source record). The **engine location** lives on the *method* (not the display
component): `methods[].origin?:"first-party"|"community-template"` + `provenance` — the
origin/provenance vocabulary lifted from components-only (DQ-7) onto computed methods, because the
engine **is** the method's logic. #9's recommendation engine is authored as a **community computed
component** (`origin:"community-template"`), exercising the moat-#4 extensibility path; the display
component (`c-recommendations`) stays a normal first-party read binding the method. The **multi-corpus**
shape (a derivation reading over several data types) is a separate slot, `derivesFrom?:[dataTypeId]`
(DQ-28), distinct from the `input` parameter. The **algorithm itself stays implementation**
(meta-pattern) throughout. With shape + threading (DQ-23) + engine-location + marker all settled, OQ5
is fully closed; this engine-location ruling **feeds #7's overload-split (DQ-1)**.

Update 2026-06-21 (DQ-35 collapse — engine-location ⚠ REOPENED FOR SEPARATE REVIEW as DQ-26): the
**component** origin axis collapsed to `{first-party, inlay}` and dropped `community-template` + component
`provenance` (a phantom split — a "community template" *is* an Inlay component). DQ-26 had *lifted that
vocabulary onto the computed method*, so the collapse leaves the method's `origin:"community-template"` +
`provenance` **orphaned**: it now names a value the component axis no longer has. Methods are a genuinely
different resolution problem — there is **no Inlay open-register for server-side logic**, so "how does the
generator run a community-submitted *engine*?" is not answered by the component collapse. The method
slots are **left untouched but flagged DEFERRED**; reconciling/renaming them is the scope of a separate
DQ-26 review. So OQ5's engine-location half is **no longer settled** — it is the open item carried into
that review.

Update 2026-06-22 (DQ-26 re-resolved — engine-location RE-CLOSED, OQ5 fully closed again): the deferred
review reframed the engine from first principles. The old `origin:"community-template"` + `provenance`
model used the **wrong analogy** — Inlay (fetch an artifact and run it locally), which works for a
component (data the renderer executes) but not for an engine (running code; you can't fetch-and-run code,
and an NSID names only a contract). The right analogy is the **appview**: a `served` method is already
*called*, not executed in the document. So a computed engine is a **callable service**, and ATProto's
native pattern for third-party server-side logic is a **service addressed by DID** (feed generators,
labelers, appviews). Resolution: **drop `methods[].origin`/`provenance`; add `methods[].servedBy?:<DID>`**
(absent ⇒ the app's own appview/engine = first-party; present ⇒ a referenced external service — resolve
DID → endpoint → call `xrpc/{method-nsid}`). The **DID is the provenance**; `servedBy` is **DID-only** (a
bare URL is deploy config behind a first-party engine — portability/verifiability/lexicon-reuse are why a
DID earns in-spec status and a URL does not). Plus two generator stances: **every computed method ships a
runnable default** (generation always yields a working app) and **picking a published engine is the
foregrounded no-code path** (custom = a scaffolded stub + one config value). See `decisions.md`
2026-06-22.

## OQ6 — Data origin: where do a data type's records come from?

Raised 2026-05-24, from the IRL-interests calendar (events populated manually, by external
subscription, by AI, by a notification source, or by community).

The matrix says *which* lexicon (A4) and *how data is owned/merged across users* (A7), but not
*where records originate* for a single user's data. Candidate values: **manual** (user types
them), **external-sync** (ingested from a feed/API, possibly non-ATProto), **generated** (e.g.
AI-populated), **community** (others contribute). This is a candidate new matrix axis (**A8 —
data origin**); it also subsumes the media-ratings "seed from Bluesky follows" thread (external
seeding is the same family).

Distinct from A7: A7 is multi-*user* ownership/merge; A8 is the *source* of a user's records,
including non-user sources. Open: is data-origin a real axis, and does the spec mark it per
data type (a `source` facet) or per ingestion mechanism? The sync *logic* is out of scope per
the meta-pattern (decisions 2026-05-24) — A8 is about declaring the origin, not implementing
it. The "AI" origin is an *app* feature, not the wizard using AI — no conflict with the no-AI
constraint (decisions 2026-05-18). Test case: the calendar (#8).

Update 2026-06-04: #5 (feed viewer) set `topology:read-appview` (Green ratified value) without
reopening this question; whether read-appview is better modeled as an A8 data-origin facet than a
topology value **remains standing**. Test case stays #8 (calendar).

Update 2026-06-13 (#9 / DQ-27 — the seeding fork surfaced, then deferred): #9's follow list ("pre-seeded
from my Bluesky follows") forced the choice between a **live** `read-appview` read and a
**seed-into-owned editable collection** (the `external-sync`/seeding family). The user re-specified #9's
intent as **live use** — so #9 took the live `read-appview` branch (no owned `Person`, no seeding) and
**did not exercise** the seed-into-owned disposition. **OQ6 stays OPEN, unchanged in substance**: the
data-origin/A8 axis and the seed-into-owned construct (plus its OQ7 re-sync tail) are **deferred to #8**,
its purpose-built isolated test case — the slate keeps the data-origin facet a single isolated question
there rather than entangling it in the capstone. Should a later example need a curatable cohort, the
construct lands in #8 and #9 could be revisited to compose it (as #5 was after #6 generalized
`parameterizes`).

Update 2026-06-14 (#8 / DQ-30 — facet ESTABLISHED, OQ6 ADVANCED): #8's co-spec was **extended** (agreed,
the DQ-24/DQ-29 precedent) to add **one** non-manual origin — an external source that **seeds editable
`Event`s** into the owned calendar alongside manual entry — so the example finally forces the question.
The reframe that settled it: the spectrum's two **endpoints were already modeled** — **manual-owned** =
`source:"new"` + hand-authored (the **unmarked default**; no prior data app carries an origin mark) and
**live-external** = `source:"existing-lexicon"` + `topology:"read-appview"` (#5/#9, read-only). The open
**middle** (records materialized into an *owned editable* collection from a non-manual source) is now
modeled by a per-type **`origin` sub-object**: `dataTypes[].origin?: { kind:"seeded", source:{ name,
ref? } }` — **absent ⇒ manual**, `kind:"seeded"` = the seed-into-owned case (the materialized sibling of
`read-appview`). Placement chosen against the concrete **mixed-origin** `Event` (seeded + manual in one
collection): a structured per-type sub-object (it can name the source; mixed origin needs no per-record
mark), kept **off the top level** (DQ-31 discipline). **A8 (data origin) is now a real coverage axis**
(`manual` / `seeded`). **DQ-27 discharged** — the seed-into-owned construct #9 deferred here exists; #9
stays `complete` on its live branch and may optionally adopt it. **Residual (OQ6 not fully closed):** the
`generated` (AI) and `community` origin values stay **future open-bottom** (each awaits its own forcing
example), and the **refresh / re-sync / dedup-on-edit** tail is **OQ7-deferred** (v0 models a one-time
seed). The 2026-06-04 sub-question — whether `read-appview` should have been an origin facet rather than a
topology value — resolves **no**: live-external is read-only and not materialized, structurally distinct
from a seeded owned collection; the two are siblings, not the same slot.

Update 2026-06-26 (DQ-38 — OQ6 CLOSED at the schema level): the two residual open-bottom values are settled,
each a distinct `origin.kind` reusing the same `source:{name, ref?}` sub-object (no new structure). **`generated`**
= engine-as-source (`source.ref` = the engine's DID, the `servedBy`/DQ-26 addressing; absent ⇒ a first-party
built-in generator) — the materialized-into-owned sibling of `served:"computed"`. **`community`** = others'
public records forked into an owned editable collection (`source.ref` = the lexicon NSID peers publish), a
**distinct kind** (selective per-record fork from many peers ≠ a one-feed stream) and the data analog of the
`inlay` open-community component register — the materialized-into-owned sibling of `served:"appview"`, kept
distinct from it (forked copies are owned/editable; appview is live/unowned). **A8 is now closed-bottom**
(`manual` / `seeded` / `generated` / `community`). Coverage ticks are **example-gated**: #14 (AI flashcard
deck → `generated`) and #15 (community cookbook → `community`), both `pre-spec`/run-ready. **Still OQ7:**
refresh / re-sync / dedup-on-edit / **per-record provenance + fork attribution** (the `community`/`inlay`
parallel makes attribution a natural future question) — v0 models a one-time seed/generate/fork.

## OQ7 — Background behavior: subscriptions and notifications

Raised 2026-05-24, from the IRL-interests calendar ("subscribes to updates… via notifications
from the source").

The framework so far models UI + data + user-initiated interactions. A subscription runs *over
time without the user acting*, and a notification is an output channel *beyond the UI*. Per the
meta-pattern (decisions 2026-05-24) the polling/delivery *logic* is out of scope; the open
question is the **declared shape** — how the spec expresses "subscribe to source X; notify on
change": a dedicated construct, a flavor of the external-source origin (OQ6), or a
widget/method variant? An instance of the meta-pattern; may earn its own minimal isolating
example later. Test case: the calendar (#8).

Update 2026-06-26 (DQ-40 — the `derivesFrom`-on-origin sliver RESOLVED, the rest still deferred): #16
(notes-to-flashcards) forced one sliver that had been parked under OQ7 — a `generated` origin reading the
app's **own** data as its generation corpus (the write-side `derivesFrom` the README flagged at #14's
prompt-only deferral). **Resolved (DQ-40):** a non-manual origin declares its corpus with
**`origin.derivesFrom?: [dataTypeId]`** — the static, type-level write-side analog of `methods[].derivesFrom`
(DQ-28); see `decisions.md` 2026-06-26. The **remaining OQ7 slivers stay OPEN/deferred**: per-record
provenance + fork attribution (which record came from where — distinct from the type-level corpus), refresh /
re-sync / dedup-on-edit (v0 models a one-time seed/generate/fork), and the original subscriptions/notifications
question. Each still awaits its own forcing example.

Update 2026-06-27 (OQ7 REOPENED — three forcing examples co-specified, sliver-by-sliver): with the coverage
matrix otherwise at zero debt, the three remaining OQ7 slivers are now each driven by a `pre-spec` forcing
example, sequenced and run-ready (all expected to **block on Red by design** — the #16 first-run posture; none
of these constructs is authored-ahead). **(1) Per-record provenance / fork attribution → #17**
(`examples/apps/17-recipe-fork-attribution.md`): #15's community cookbook + each forked record carrying +
*displaying* its individual upstream source (AT-URI + author), distinct from the type-level `origin`;
prospective **DQ-41**. **(2) Refresh / re-sync / dedup-on-edit → #18** (`examples/apps/18-calendar-resync.md`):
#8's seeded calendar made *recurring* (recurrence marker + dedup key + edit-precedence), prereq #17 (the dedup
key reuses #17's per-record identity); prospective **DQ-42**. **(3) Subscriptions / notifications → #19**
(`examples/apps/19-event-watch-notify.md`): OQ7's original question — a standing background subscription + an
out-of-UI notification, the biggest move (may reach the closed-top requirement set); prospective **DQ-43**. #17
is the immediate next run. Resolving all three closes OQ7 in full.

Update 2026-06-27 (DQ-41 — the per-record-provenance / fork-attribution sliver RESOLVED, the rest still
deferred): #17 (forked recipe with attribution) forced it — a forked record that **displays** its individual
upstream source — and blocked at T9/T17 (the type-level `origin` names the source *class*, not the *instance*;
the author DID/handle has no field kind). **Resolved (DQ-41, Option A):** a non-manual origin marks
**`origin.provenance?: "per-record"`**, which auto-adds a **reserved** per-record source field (a dedicated
**`provenance` composite** `{ sourceUri: <at-uri>, author: <did> }`) — the **write-side identity analog of
`mergeIdentity:"system-id"`** (#2): a runtime-meaningful reconciliation identity (attribution now, #18 dedup
key later), reserved/auto-added (not T9-selectable), `required:false` (mixed-origin), general to all non-manual
kinds; see `decisions.md` 2026-06-27. It is a **stored snapshot** (not a live read — the #15 ownership line) and
**attributional** (distinct from DQ-22's functional `reference`). This supplies the per-record identity **#18's
re-sync dedup key reuses** (#18 unblocked). The **remaining OQ7 slivers stay OPEN/deferred**: refresh / re-sync
/ dedup-on-edit (→ #18, DQ-42) and the original subscriptions/notifications question (→ #19, DQ-43).

Update 2026-06-28 (DQ-43 — #18's conflict-review layer RESOLVED in co-spec review; the re-sync core +
subscriptions stay open): #18 was **re-scoped** (user decision) to fold in a field-level **conflict-review** flow,
after a clarification showed whole-record `keep-user-edit` silently drops a remote change to a locally-edited
record. Its two constructs — a **`record-snapshot`** field type (an embedded derived partial of another owned
type) and a **reconcile-`form`** resolver — were **ratified in co-spec review** (not run-surfaced), so #18's
re-run blocks on **one** Red, the re-sync core. See `decisions.md` 2026-06-28. **Still OQ7-open:** the **re-sync
core** (recurrence + dedup-via-provenance + the three-valued `onConflict` — **DQ-42**, #18's remaining Red) and
the original **subscriptions / notifications** question (→ #19). **Renumber:** #19's prospective DQ moves
**DQ-43 → DQ-44**, since DQ-43 is now the conflict-review construct (the 2026-06-27 line above predates it).

Update 2026-06-28 (DQ-42 — the re-sync-core sliver RESOLVED; only subscriptions/notifications remain): #18's
enriched re-run blocked at T17 on the re-sync core exactly as anticipated, and the user ratified **DQ-42**
(`decisions.md` 2026-06-28): recurrence = `origin.refresh?: "once" | "recurring"` (default `once`, so #8 and the
other one-time origins are unaffected); dedup **implicit** on the reserved `_source` provenance field DQ-41 added
(no `syncKey` slot — recurring + `provenance:"per-record"` ⇒ dedup on it); edit-precedence = three-valued
`origin.onConflict?: "keep-user-edit" | "prefer-source" | "ask-user"`, enforced **per-record** (auto-adds a
reserved `_userEdited` `yes-no` field so only user-edited records are protected; untouched ones update silently);
all three slots on `origin`, general across non-manual kinds (#18 exercises `seeded`). The `"ask-user"` value
bridges into DQ-43's conflict-review flow (T18). Schema + flow propagated. **Two of OQ7's three reopener slivers
are now closed** — per-record provenance / fork attribution (DQ-41, #17) and refresh / re-sync / dedup-on-edit
(DQ-42 + the DQ-43 conflict-review layer, #18). **Still OQ7-open:** only the original **subscriptions /
notifications** question (→ #19, prospective **DQ-44**). #18's completion run emits its AppSpec and ticks the new
`origin-resync:recurring` + `conflict-review` axes.

Update 2026-07-03 (DQ-44 — the subscriptions/notifications sliver RESOLVED BY BOUNDARY; **OQ7 FULLY
RESOLVED**): #19's first run (2026-07-01) built its full Green prefix and blocked at requirement typing (T3) —
the standing watch and the out-of-UI notification fit no cell of the closed-top four. **Resolved (DQ-44,
`decisions.md` 2026-07-03) as a boundary ruling, not a construct:** subscriptions/notifications are **out of the
framework's declarative scope** under the ratified **client-realizable-floor test** — a construct is in scope
only if some honest realization works with nothing but the generated app open in a browser (the generated
artifact is a static client-side app). A standing watch is *spontaneous* (nothing calls it; when no tab is open
nothing can run) and needs a push channel — no floor — unlike appview/computed methods, which are *called* by an
open client and pass the test. The requirement set stays closed at four, its in-session/on-screen scope now
stated; open-tab alerting is explicitly parked out; the on-open check is the in-scope maximum (plain `read`
freshness / `origin.refresh`). #19 retires **`out-of-scope`** and becomes T0's second canonical fit example. The
recorded door: a future `servedBy`-shaped watcher service by DID. **All three OQ7 slivers are now resolved**
(provenance DQ-41/#17; re-sync DQ-42+43/#18; subscriptions/notifications DQ-44 by boundary) — **OQ7 is closed.**

## OQ8 — Composite components: can a component combine other components (and supplied values) into one tree-structured unit?

**RESOLVED 2026-07-04 → `decisions.md` (DQ-49; see the closing update at the end of this section).
Raised 2026-07-03 (user-proposed, in the DQ-46 label discussion); forcing example #20 co-specified
2026-07-03 (`examples/apps/20-tabbed-home-hub.md`, `pre-spec`): a TABS composite — chosen over header+list
(boundary-risky: could be ruled pure layout and never exercise the contract) and over a behavioral+labeled-slot
hybrid (two factors, harder-to-attribute wall); one composite only (an accordion forces the identical contract
and would run Green post-ratification, the #12/#13 pattern). #20 also folds in the DQ-47
`realization:"implicit"` debt. RUN 2026-07-03: blocked at T15 (confirmed at T12) exactly as designed — **DQ-49
queued** (`notes/decisions-queue.md`), carrying the six sub-questions below; the Green prefix incl. r6's
`realization:"implicit"` gate pass is built; awaiting the user's ruling.** Today's component layer is
two-level and flat: a component realizes as ONE primitive
(`componentType`), one fetched Inlay component (`inlayComponentRef`), or a flat ordered list of
`contentNodes`; views group components flatly (ordered `componentIds`, T20). Nothing composes components
*into* components — no authored tree between the component and view layers (the DOM analogy: single
elements or flat groups exist; a `<div>`-like grouping of siblings into one unit does not).

**The proposal (three properties, user-stated).** A composite component would: (1) be **defined
elsewhere** — like Inlay components, possibly also surfaced as selectable items in-app; (2) carry a
**definition/spec declaring exactly what it requires to be bound** — a slot contract ("one list-shaped
component + one heading text"); (3) be **used by selection and supply** — the builder picks existing
components/data types for component-shaped slots and supplies plain values (e.g. header text) for
value-shaped slots. Explicitly NOT proposed: designing new components inside the App Wizard (that stays
with Inlay tools / outside tools — the wizard only selects and binds).

**What existing rulings already cover:** where composites live = DQ-7's two-register model (open
`inlayComponentRef` register + curated `componentType` register + promotion path — no third home);
definition resolution = the DQ-19/DQ-33 pattern (consult the definition live at authoring, store the thin
reference + the builder's choices). **The genuinely new move:** components (and plain values) as bindable
INPUTS to another component — a new edge kind in the graph.

**Sub-questions a forcing run should surface (Red by design):**
- Binding shape — something like `bindings.slots` (fills = component refs or supplied values; the
  supplied-value case brushes the restored-but-unexercised `widgets[]` hole).
- Tree bookkeeping — does a slotted child stay in `components[]` (traceability says yes) and leave the
  view's `componentIds` (the composite represents it there)?
- Requirement linkage — does the composite bind its own requirement, inherit the union of its children's,
  or both?
- **The honesty line (the big one):** a composite that is ONLY layout ("put these two in a div") is
  design — extruded from the model, the generator's job (and DQ-46 just ruled the label case exactly this
  way). A composite earns in-spec status only with integrated semantics/behavior of its own (tabbed
  container, accordion, stat card — the *combination* is the component). #20's co-spec must pick its side
  deliberately: the minimal header+list probes the line; a tabs/accordion composite is undeniably past it;
  a behavioral composite with a labeled slot tests both at once.

**Relation to DQ-46/DQ-47:** deliberately separate — DQ-46 resolved the *label* case without composites
(own `show` component) and stands regardless; DQ-47's un-exercised `realization:"implicit"` mark is a
candidate fold-in for #20's co-spec (the matrix's one open debt).

Update 2026-07-04 (DQ-49 — **OQ8 RESOLVED**): #20's run blocked at T15/T12 exactly as designed and the user
ratified **DQ-49** (`decisions.md` 2026-07-04), answering all six sub-questions. A composite realizes via the
existing **`inlayComponentRef`** (given a parameter surface — no third realization kind) and records the
builder's fills in a new **`bindings.slots`** object; the thin-reference pattern (DQ-19/DQ-33) is confirmed
(definition consulted live, never inlined). The **definition decides** slot arity (one vs. ordered list) and
optional fill constraints; enforcement = the three-rung ladder (direct in-document check on declared facts /
the fetched definition's self-declared shape / builder confirms) — constraints never range over rendered
output (design stays extruded). Slotted children stay **first-class in `components[]`**, leave the view's
`componentIds` (top level only), and count as **placed** at T19. The composite binds **only its own
requirement**. The honesty line held: a supplied slot value is a **contract fill**, distinct in kind from
DQ-46's freestanding content (test: could it stand alone and still make sense?); `widgets[]` stays unopened;
in-wizard authoring of definitions stays out of scope (Inlay tools); curated promotion stays DQ-7's pathway.
Schema + flow propagated 2026-07-04. **OQ8 is closed** — #20's completion run emits its AppSpec and opens +
ticks the composite / slot-contract axis (plus the `req:realization-implicit` tick, clearing the matrix's
last debt).
