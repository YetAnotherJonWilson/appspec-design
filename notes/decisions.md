# Decisions Log

Running log of design decisions for the AppSpec framework. Newest at the bottom.

## 2026-05-16 — Artifact store: separate private repo

All design artifacts (notes, schema drafts, mockups, example components) live in this
standalone local git repo, sibling to the public `atproto-app-builder` repo.

Rejected: an in-repo branch (drift vs. `main`, splits artifacts across repo + strategy
docs, risks leaking into the public repo) and gitignored in-repo files (forget-risk,
can't push to a private remote). Local-only for now; a private remote stays an open
option.

## 2026-05-16 — AppSpec is a true document

An AppSpec is a first-class, hand-authorable, self-contained JSON document — a language
artifact like a lexicon or an HTML file — not a one-way export of wizard state. The
wizard is one editor of it, not its source of truth.

Properties: **hand-authorable** (writable in a text editor and loads correctly without
ever using the wizard), **self-contained** (everything needed to reconstruct the app's
meaning is in the JSON; defaults are schema-defined, not buried in wizard code),
**tool-agnostic** (a validator or aggregator can consume it without the wizard).

Implied by moat #4 — a canonical aggregator over a public commons of app specs only
works if specs are true documents. Method consequence: every worked example is
hand-written, and no example may rely on implicit wizard behavior.

## 2026-05-17 — Free-text answers are their own node

The user's free-text answer to a dialog and the structured requirement(s) derived from
it are **separate nodes**, not one node with the answer as a provenance field.

Reason: the answer→requirement link is one-to-many. One sentence ("let users save and
rate recipes") can produce multiple requirements, and an answer can also produce zero (a
sentence that isn't a requirement, or a half-formed stopping point). A provenance field
on the requirement can't represent one-to-many without duplicating the answer string and
losing the shared-origin link. A separate node represents the origin once.

The no-AI constraint reinforces this: parsing happens through user-driven dialog
interactions, so answer→requirement is a genuine user-performed build step, and a fan-out
(splitting one sentence into two requirements) is a recorded user decision — exactly the
kind of thing the framework makes first-class and traceable.

**Node, not necessarily a column.** Whether free-text answers get a peer column in the
trace UI, or are rendered attached to their requirement(s) (an "originally you said…"
annotation plus sibling-highlight on selection), is a UX call deferred to the interactive
column mock. Current lean: attached rendering, not a permanent peer column.

**Generalization held open:** other dialog inputs (defining a data type's fields,
configuring a component) have provenance and may fan out too. There may be a general
"dialog response" node, of which "answer" is the first instance. Don't shape "answer" so
narrowly that the generalization is blocked.

## 2026-05-17 — First examples: single-user then shared grocery list; topology axis

Example #1 is a **single-user grocery list** (one user, own repo, plain CRUD). Example #2
is the **same app shared between two users**. Sequenced this way so #1 establishes the
baseline AppSpec shape and the first cut at the JSON, and #2 minus #1 isolates the
sharing machinery.

Architecture note: ATProto repos are single-writer, so a shared list cannot live in one
place — each user's adds/removes live in their own repo and "the list" is reconstructed
by merging both repos' events (a removal is a tombstone record, not a delete). For a
fixed, known set of users that merge can run client-side, with no appview; an appview is
needed only for open/large membership or server-side queryability.

This surfaced a matrix gap — no axis for how data is owned and merged across users — so
**A7, Data topology**, was added (`single-writer` / `multi-writer-merge` / `appview` /
`read-appview`).

## 2026-05-18 — Wizard interaction model: no-AI, user-driven, structural guidance

The wizard does no AI parsing of user input. This is positioning-driven (keeps the free
offering cheap; some users would balk at AI) and it shapes the whole intake flow.

**User-driven classification.** After a free-text answer, the user classifies it
themselves — is this something users *do*, something they *know*, or a statement about
how the *data is organized*? The wizard supplies the structured choice and explains the
distinctions where helpful; the user supplies the judgment. (A data-organization answer
is not a requirement — it routes to a data-modeling sub-flow.)

**Blind to free text.** The wizard never reads the free-text answer's content —
extracting a salient word from a sentence is itself a parse. The free text is stored as
the answer node (provenance, a human memory-aid, the substrate for the "your words →
your structure" reward) but is not machine input. Every domain word the wizard uses — an
entity's name, a requirement's verb, a field name — is re-supplied by the user into a
structured slot, by typing it or selecting it from their own text. The actionable model
is built entirely from the closed Q&A; the free text rides alongside it.

**Guidance, not recommendations.** When defining data types and fields, the wizard gives
only **domain-independent structural** guidance — "is this a thing you keep several of?",
"does it relate to something you already have?", "one or many?", "does it have a name?",
"is this field text / number / yes-no / date?". It never makes domain-specific content
suggestions (it won't propose "quantity" for a grocery item or "store address" for a
list); that would require knowing the domain, which without AI it cannot. The structural
questions are closed and framework-owned; the answers are open user vocabulary — the same
closed-top / open-bottom split as the rest of the framework.

**Opt-in help.** Deeper guidance on thinking through data types is available on demand
(tooltips or similar), not forced.

The wizard always *leads*: the map's implication structure keeps the next question
queued, so the user may not know which answer is best but always knows what question they
are answering. Wrong guesses are expected and absorbed by the wizard's iterative nature.

Concretizes the 2026-05-17 free-text-answer-node decision ("parsing through user-driven
dialog interactions").

## 2026-05-18 — The AppSpec is evolved, not authored once

A spec is not produced in a single pass — later requirements reshape earlier parts of the
map. In the worked example, a "multiple lists" requirement raised after the data model
was settled forced a new `List` data type and a new `list` field on the existing
grocery-item type.

The framework treats evolution as a first-class operation, not an edge case:

- Reshaping an existing data type should be **additive** wherever possible — the `list`
  field is added optional, so existing records stay valid. Matches the additive-only
  lexicon versioning principle already adopted for the wider project.
- Evolution implies migration: existing data may need fitting to the new shape (existing
  items gathered into one named List). The wizard's iterative nature is where this
  happens — early wrong guesses are expected and corrected later.

Pairs with the 2026-05-18 interaction-model decision: the wizard leads the user through
revision the same way it leads initial authoring.

## 2026-05-21 — Requirement type is elicited by a concrete question, never named

The user is never asked to classify their answer as a `know`, `do`, or `navigate` —
those are framework-internal type names. Instead the wizard asks a concrete, decidable
question whose answer *determines* the type:

- **"Is there data behind this?"** → yes makes it a `do` (the data-bound type).
- If no, a follow-up separates dataless content (`know`) from movement (`navigate`).
  That branch is subject to OQ1 (the navigate question).

Reason: for many answers the requirement maps obviously to a single component (e.g. "I
see my lists" → a header + a list of one data type), so asking the user to first sort it
into an abstract category is a detour to a foregone conclusion — and the labels mislead
(`do` = "Interaction", yet a data-backed *read* is a `do`). The concrete question matches
how users actually think (their app reads/writes data, or it's just text), is decidable
without domain knowledge, and fits the existing structural-guidance, closed-top/open-
bottom model: the closed taxonomy stays as internal structure but is *derived* from a
concrete user answer rather than named by the user.

Consequence for OQ2: "is there data?" cannot distinguish a read from a write — both have
data — so read-vs-write, if ever needed, is a finer cut *below* the requirement type
(component/affordance level), not a new requirement type. A mild lean toward keeping the
data-bound-vs-dataless cut. Refines how the 2026-05-18 user-driven classification is
posed.

## 2026-05-21 — Views are logical, not physical routing

An AppSpec view is a *logical* unit of what the user sees, not a page or a route. Whether
two views are realized as separately routed pages (each loading its own data) or as
states of a single-page app is an implementation choice below the spec's abstraction and
invisible to the user — the spec does not encode it.

Surfaced building Example #1: selecting a list replaces the picker with a single-list
view (new header, the list's items, the picker gone) and offers a way back. "Same screen
vs. new screen" is purely a routing/SPA distinction, irrelevant to the spec. At the spec
level this is simply two logical views with navigation between them.

Consequence: the view column models view *identity* and *transitions* (navigation), not
rendering/routing mechanics. A `navigate` need ("return to the picker") is a transition
between logical views — exactly the territory of the open navigate-vs-view-structure
question (OQ1).

## 2026-05-24 — Example slate finalized; sequencing by isolation ladder

The example set is nine apps. Sequencing follows an **isolation ladder**, generalizing the
2026-05-17 #1→#2 reasoning ("#2 minus #1 isolates the sharing machinery"): each example
isolates one hard factor, so that when a run hits a wall the cause is attributable and
block-on-Red review batches stay focused rather than tangled.

**Principle.** Consolidate by default (the coverage matrix's "axes, not the cartesian
product"); *ladder* — keep simpler isolating examples ahead of a combined one — only when the
combined example would be intractable and isolation aids attribution. Building the autonomous
harness lowers the per-example cost, which shifts the optimum toward more, more-isolated
examples.

**The slate** (tier; → = depends on):

| # | App | Tier | Headline coverage |
|---|---|---|---|
| 1 | Grocery list (single user) | baseline | single-writer CRUD; new-lexicon; the JSON baseline |
| 2 | Grocery list (shared) | isolation | multi-writer-merge |
| 3 | Meditation timer | isolation | widget / file-blob / nested-ordered records |
| 4 | Static info page | baseline | know / know-led / dataless / view:single / zero cases |
| 5 | Bluesky feed viewer | isolation | read-appview; existing-lexicon |
| 6 | Public reviews board | isolation | appview aggregation; mixed; multi-datatype; req-fanin |
| 7 | Community-template tracker | isolation | community-template + provenance; req-fanin/fanout; component-reuse |
| 8 | IRL-interests calendar | isolation | data origin/ingestion (candidate axis A8); + union display, taxonomy (scoped; rest parked) |
| 9 | Media ratings + recommendations | capstone → 5, 6 | read-appview + appview + computed data (OQ5); the combined social app |

The slate may grow if a run leaves a matrix axis uncovered (per the matrix's "find an
uncovered value"), but this is the committed starting set. Numbering: #1–#3 keep their
committed IDs (the meditation pre-spec is `examples/apps/03-…`); the capstone (#9) follows its
prerequisites (#5, #6); the earlier conversational labels (media-ratings "#4", calendar "#5",
slate letters C–F) are superseded by this numbering. Only #1 (in progress) and #3 (pre-spec)
have files; #2 and #4–#9 still need pre-specs. Per-example axis tags enter `coverage-matrix.md`
only when an example completes.

## 2026-05-24 — Behavior is declared by reference; its logic is implementation

Across three examples the same shape recurred: the app needs a *behavior* the declarative,
no-AI spec cannot author. The resolution, adopted as a framework principle:

> The AppSpec declares a behavior's **presence and I/O shape, by reference to a named
> construct**; the behavior's **logic lives below the spec, as implementation.**

Three escape hatches, one principle:

- **Widget** (`NonDataElement`) — a timer's countdown is implementation; the spec names the
  widget (OQ3 / meditation #3).
- **Computed method** (`QueryMethod`/`ProcedureMethod`) — a recommendation algorithm is
  implementation; the spec declares the method's I/O shape (OQ5 / media ratings #9).
- **External source / subscription** — a feed's sync and a notification's delivery are
  implementation; the spec declares the source and the notify-on-change intent (OQ7 /
  calendar #8).

This is what keeps a *declarative* framework declarative while still supporting timers,
algorithms, and feeds — and it fits closed-top/open-bottom: the named hooks are framework
vocabulary, their implementations are the open, possibly community-supplied bottom.

**Scope.** Settles the *behavior-logic-out-of-scope* question those OQs each raised. It does
**not** settle: whether a widget interaction is a `do` (OQ3's classification); where a computed
engine lives — first-party vs. community component — and how its output threads the chain
(OQ5 / v0 P7); or how a subscription is modeled (OQ7). Those stay open.

## 2026-05-25 — A requirement is the *plan* (A′); the chain is uniform; content lives on the component

Resolves what a `Requirement` is *for* now that the redesign adds an `Answer` node the existing
wizard never had — and with it DQ-3 (content granularity) and the Answer-out-edge question
(OQ1). Decided on the stated primary criterion — **best user experience** — not prior wizard
decisions or these notes (the wizard is overrulable precedent, not canon).

**The roles.** The **Answer** is what the user *said they want* (verbatim intent). The
**Requirement** is the user's **plan** for delivering a piece of it — the planning unit between
intent and the built component. Intent lives on the Answer; the plan on the Requirement. This
dissolves the redundancy that appeared once Answer existed: a requirement is not a restatement
of intent, it is the structured, specific plan. (Grounding insight, from the user's building
experience: planning content *before* building components makes the component step go
materially smoother — so the requirements column is not friction, it *is* the content plan, the
payoff.)

**The chain is uniform (A′).** Always `Answer → Requirement(s) → Component → View`. An Answer's
only out-edge is to the Requirement column; data shape, components, and views are reached
*through* requirements, never edged into directly. (The **strict** reading of OQ1 — adopted.)
Granularity is **user-chosen and revisable**:

- One step lets the user **keep the answer as a single requirement** or **break it into several
  specific, purpose-level requirements**, and **split further later** — one template across the
  whole range; coarse (one req ≈ the answer) and fine (many) are the same mechanism at different
  settings.
- That beat **is** `card:answer-fanout` (2026-05-17) made first-class and user-controlled;
  "split later" **is** "evolved, not authored once" (2026-05-18) on the requirement column.
- Offered **every time** (a no-AI wizard can't detect a compound sentence); trivially passed
  when the answer is already one need.

**Keep-as-one is pre-filled (identity default).** Keeping the answer as one requirement
pre-fills the requirement's plan text **verbatim from the answer**, editable — confirm/edit, not
retype. Consistent with blind-to-free-text (2026-05-18): the wizard echoes the raw answer as an
editable default and derives **no** structure from it; any narrowing is the user's edit. The
default decomposition is the *identity*; refinement is where the user supplies new structure.

**Content lives on the component, not the requirement (resolves DQ-3).** A requirement is a
*plan/need* ("the reader needs the schedule"); the rendered **content** (heading, paragraph,
schedule text, info box) lives on the **component** that fulfills it. v0's `know` slot conflated
the two (`content`, annotated "the description string IS the requirement") — corrected: every
requirement carries one `description` (the plan, in the user's words); `know` adds only
datalessness. (Borrows the *reasoning* of the wizard's `simplify-know-requirements` /
`block-content-editor` specs — "intent ≠ UI element" — not their verdict.)

**Not settled here.** Whether `navigate` is a real requirement type or view-level structure
(P3/P4 / A1) stays open — A′ only forecloses an `Answer → View` shortcut. Read-vs-write (OQ2)
stays open: `know` stays dataless, a data-backed read stays a `do`; tested by #5/#6, not #4. And
**where on the component** content structure lives — explicit `contentNodes[]` vs. only the
Inlay `render` — is a separate open question, untouched.

**To apply:** `wizard-flow.md` gains the granularity template (keep-as-one [pre-filled] vs.
break-down, revisable) between T3 and T4/T5, and T5's "know queues nothing / is its own content"
note is superseded (content composes on the component). #4 resumes once DQ-2/DQ-4 are ratified.

## 2026-05-25 — Two true-document shape calls from #4: zero-yield answers are kept; topology is data-gated

Two smaller decisions surfaced by the #4 run (DQ-2, DQ-4), both about what a *complete*
self-contained true-document (decisions 2026-05-16) may contain.

**DQ-2 — a zero-yield answer is kept as a recorded node.** An answer that produces no
requirement (#4's "make it look nice" — neither know/do/navigate) stays in `answers[]` with no
requirement edge, rather than being dropped. This is what the answer-node decision already
implied (2026-05-17: "an answer can also produce zero… a separate node represents the origin
once") and it makes a stopping point a recorded, revisitable thing (canonical doc: "stopping
points should feel like wins"; fits A′'s revisability). **Consequence:** the completion predicate
**permits orphan answers** — an answer need not produce a requirement. (A zero-yield answer that
is really a theming/styling wish is just a recorded non-requirement for now; whether the schema
ever models theming is a separate question this does not open.)

**DQ-4 — `topology` is data-gated (optional; present iff the app has data types).** `topology`
(A7) describes how *data* is owned and merged, so its presence tracks the presence of data. A
fully dataless app (#4: no data types) **omits** `topology` — forcing a value would invent a
distribution claim the app doesn't make (against self-contained / no-invention, 2026-05-16), and
a `"none"` value would smuggle an absence into an axis of four real distribution modes. **Rule:**
`topology` is required iff `dataTypes` is non-empty — and "has data types" includes *external-read*
ones, so #5's Bluesky read still carries `read-appview`; only the fully dataless app omits it.
Makes `topology` optional in the schema (v0 updated).

Together these clear #4's last two Reds; with DQ-3 (A′) that unblocks #4's full build.

## 2026-05-25 — DQ-5: content is an explicit framework `contentNodes[]` on the component; render is derived (option 1)

Closes the content-encoding sub-fork the A′ decision deferred (and the canonical doc's standing
"content nodes: framework type or Inlay components?" question). Decided on the framework's core
bet — the visible, traceable map that teaches — and on UX grounds.

**Decision.** A component's static/text content lives in an explicit, framework-owned, ordered
`contentNodes[]` — the stored source of truth — with a closed kind set inherited from the
wizard's `ContentNode`: `heading` / `paragraph` / `caption` / `infoBox` / `banner` / `image`.
The realized Inlay **`render` is derived** from `contentNodes[]` (the wizard compiles it live for
preview; the generator emits it at build) and is **not stored** in the document. This is option 1
of DQ-5; option 2 (content only inside an opaque `render`) and option 3 (store both) were rejected.

**Why.** Keeping content first-class on the spec graph is what lets the trace UI show and teach a
page's structure, and lets a validator/aggregator read it without parsing Inlay — for the whole
know-led archetype, where content *is* the app. The closed-top cost (the framework owns the
content-kind set) is small and stable, and the open-bottom is preserved by *realizing* those kinds
as Inlay primitives at generation. The wizard's own live preview needs no stored render — it
recompiles from `contentNodes[]` on each edit, exactly as the existing block preview does — so
option 3's cached render buys nothing in-wizard and only helps an external consumer that has an
Inlay renderer but not the compiler. Since `contentNodes[]` is canonical under both 1 and 3, a
cached `render` can be **added later, additively** (matching additive lexicon versioning) if such
a consumer ever materializes — so option 1 forecloses nothing.

**Scope / still open.** Settles *static content* only. How a **data-bound** component's render is
represented in the stored doc (an Inlay component reference / `componentType` + the data binding,
vs. an authored Inlay element) is a separate open question — v0's earlier `render: "<InlayElement>"`
placeholder is parked for it. The content-composition flow templates (how `contentNodes[]` are
authored onto a component) remain the next `wizard-flow.md` gap. **Unblocks #4** to its first
self-contained true-document and `complete` status.

## 2026-05-27 — Navigation is view-level structure; `navigate` is not a requirement type (DQ-6)

Resolves DQ-6 — P3 (`navigate` status), P4 (where view navigation is encoded), the OQ1 navigate
sliver, and the canonical "are `know`/`do`/`navigate` the right three?" question. Decided on A′'s
primary criterion (best UX for the *builder*) and corroborated by the inherited wizard's own
behavior.

**The requirement set is `know` / `do` — `navigate` is dropped.** Movement between views is never
*intent* on the requirement column. This diverges deliberately from the inherited wizard (which
files navigation as a `navigate` requirement with `direct`/`menu`/`forward-back` subtypes), and is
grounded in what that requirement actually *is* (`wizard.ts` + `.specs/done/navigation-subtypes`):
it (a) cannot be authored until ≥2 views exist, (b) is auto-derived by default ("every view gets a
navigation menu linking to all other views"), (c) carries no data and no content — only view
references (`fromView`/`toView`/`menuItems`/`pageOrder`), and (d) is an app-shell singleton (max
one menu, one forward-back). Every property is structural; it was *filed* as a requirement but
*behaves* as view-level structure.

**The symmetry that fixes it (completes A′).** Navigation is to the View column what data-shape is
to the Data column. Just as A′ makes a data-shape answer ("I need multiple lists") decompose into
requirements that *imply* the data type (never an `Answer → Data` edge), a navigation answer ("a
menu to move between sections" / "move back and forth among pages") decomposes into the
**destination requirements** (each section's `know`/`do` content), and the navigation structure is
*implied* over the resulting views. Navigation, like data shape, is reached *through* requirements,
never edged directly — which closes the `Answer → View` sliver A′ left open (OQ1).

**Two structural sub-kinds.**
- **Drill-down (master-detail):** data-determined destination — selecting a record in a data-bound
  collection opens *that record's* detail. An affordance of the collection component (`list`) → a
  detail view (`detail`); lives on the component, not an app-shell singleton.
- **Chrome:** fixed destinations not tied to a data selection (menu / forward-back / direct link) —
  the repurposed `navType` set, now a *view-structure* subtype, app-shell-level, gated behind ≥2
  views and auto-defaulted exactly as inherited.

**Structure vs. realization (the caveat split).** The *structure* — which views connect, ordering,
which views show the menu, the `navType` kind — is closed-top and not a requirement; settled here,
permanent. `navType` stays a **closed** set (look-and-feel is rendering, not new navigation
*kinds*). The *component that realizes* the structure (the menu's look and feel) is a separate
layer: a framework primitive today, **user-authorable later**. Creating/updating a nav component's
look-and-feel is a realization-layer feature that never reopens "is navigation a requirement."

**Forward-compatibility (ratified constraint on the encoding).** Nav is encoded as a *component
with a realization slot* (the DQ-7 model), **not** a bare `navigation` block — so future "control
the look and feel of nav components" becomes a UI feature that points the realization slot at an
authored component with **zero schema change**. A bare structural block is rejected for forbidding
exactly that.

**For #1:** the picker→list movement is **pure drill-down** with an implicit back — no chrome. The
old navigate sibling of r3 is not laid down; the v1↔v2 link is a drill-down edge on the collection
component. (Completing #1 also needs one *co-spec extension* — an "open a list → see its items"
intent for v2 — which is product intent, not part of this decision.)

**To apply:** `wizard-flow.md` — `T3` drops the navigate branch (dataless → `know` or
answer-zero); add a navigation sub-flow (queued at ≥2 views: auto-default menu, customize/delete,
forward-back, direct-link) and a drill-down step on collection components. `schema/v0.md` —
`RequirementType` → `know`/`do`; resolve P3/P4. `coverage-matrix.md` — retire `req:navigate`;
`view:multi-nav` subdivides into drill-down (#1 covers) and chrome (needs an example). Pairs with
the DQ-7 realization decision (next).

## 2026-05-27 — A component's realization is `componentType` | `inlayComponentRef`; render is derived (DQ-7)

Resolves DQ-7 — how a *data-bound* component's render is encoded (the leaf DQ-5 explicitly scoped
out) — and replaces v0's parked `render: "<InlayElement>"` placeholder. Generalizes the
nav-encoding fold-in (DQ-6) to every component.

**The model (the inherited `Component` shape, adopted).** A component carries **bindings** + a
**realization**, where the realization is exactly one of:
- **`componentType`** — a framework rendering primitive from a **closed-top set**
  (`list`/`detail`/`form`/`table`/`card`/`menu`/`text`/`checklist`, inherited from `wizard.ts`
  `ComponentType`). Render is **derived** (from the type + the bound data type's fields) and **not
  stored** — directly parallel to DQ-5 option 1 (render derived from `contentNodes[]`). Some
  primitives need a small field→role binding (the inherited `checklistConfig`: which field is the
  label, which the checkbox), so `componentType` may carry a per-type binding config.
- **`inlayComponentRef`** — an **open-bottom** reference (AT-URI) to a chosen/authored Inlay
  component. Unbounded, permissionless, collision-free; opaque to the trace UI/validator, not
  derived.
- **`contentNodes`** — the static-content realization (DQ-5), for text components.

**`origin` is derived from the realization**, not authored separately: a `componentType` primitive
⇒ `first-party`; an `inlayComponentRef` ⇒ `inlay`/`community-template`. (Dissolves the run's
"origin not co-spec-determined" worry.)

**Closed-top, but not frozen, and fed by the open-bottom.** The `componentType` set is closed-top
(framework-owned; the no-AI wizard offers it by name, the trace UI/validator understand it). It is
**not** a ceiling on expressiveness — the open-bottom `inlayComponentRef` is the true floor (Inlay
composes anything HTML can). It is **not bounded by HTML** either: `componentType` is a vocabulary
of *semantic data-rendering patterns* (a layer above HTML elements), which is open-ended — so
committing to it is a *curation* cost (ergonomics/traceability), not an expressiveness limit. The
set grows **additively** (like field types / content kinds, per additive lexicon versioning), and
there is a **promotion pathway**: a broadly-useful community Inlay component (open-bottom) can
graduate into the curated closed-top set — the commons/aggregator moat in action. Two registers:
`componentType` = curated/growable framework register; `inlayComponentRef` = open community
register.

**Nav folds in identically** (DQ-6): a nav component is a component whose realization is a framework
primitive (`componentType: "menu"`/forward-back) today or an authored ref later, binding the
**view graph** rather than a data type — so `bindings` is generalized to admit a view-graph target.
This is what makes DQ-6's forward-compat caveat free.

**For #1:** `c1` = `componentType: "list"` bound to `List`; `c2` = `componentType: "form"` bound to
`grocery-item`; the picker→detail drill-down a `list`→`detail` edge. All framework primitives,
render derived, no stored render, `origin: "first-party"` derived. Unblocks #1's self-contained
`.appspec.json`.

**Scope / still open.** Settles the *realization encoding*. The detailed **chrome-nav config**
fields (`menuItems`/`menuVisibleOn`/`pageOrder`/`navControlType`/button text) are **not** pinned
here — no current example exercises chrome navigation (#1 is pure drill-down), so per the
accrete-from-examples discipline they are deferred until a chrome-nav example runs. The closed
`componentType` set is v0-provisional and additively extensible.

**To apply:** `schema/v0.md` — replace the `render` placeholder with `componentType?` (closed set),
keep `inlayComponentRef?`, render derived, `origin` derived; generalize `bindings` for the
view-graph (nav) target; add the drill-down edge. `wizard-flow.md` — a component-realization step
(choose a framework primitive / attach an Inlay ref), superseding the T5 "content step not
templated" gap. `coverage-matrix.md` — `origin` values now track the realization register.

## 2026-05-28 — Topology is a property of the data type, not the app (DQ-8, DQ-12)

Resolves **DQ-8** (how the sharing/topology layer enters A′) and **DQ-12** (topology placement:
app-level vs. per-data-type) in one move — they are the same question framed at two levels.

**The choice.** `topology` is a **closed structural attribute of each data type**, parallel to
`cardinality` and `source`. The top-level `topology` field is **dropped**. The app's distribution
mode is whatever its data types add up to.

**A′-symmetric without a new implication kind.** Each data type is reached through a requirement,
so topology is reached through the data type, which is reached through requirements: the same
closed-top symmetry DQ-6 chose for nav. The discarded Option 2-as-written ("a sharing answer
*implies* a topology") would have needed a new kind of edge ("requirement R implies topology T");
this resolution does not — topology rides existing edges as another structural attribute on the
data type, set by a closed template in the data-type sub-flow.

**Required and explicit per data type — no silent defaults.** Every data type carries an explicit
topology value (one of `single-writer` / `multi-writer-merge` / `appview` / `read-appview`). The
wizard always asks. The trace graph shows the choice — no `single-writer` default that hides the
fact from the document.

**No co-spec extension needed for #2.** The data-type sub-flow's closed topology template
("Who writes this data?", four-value closed set) takes its answer by re-supplying the co-spec text —
"shared between two known users" → `multi-writer-merge` — exactly like cardinality re-supplies
"I need multiple lists" → `collection`. No new user-voice Answer node is needed; the no-invention
rule holds because the closed-template answer is a structural choice, not a domain-specific
question.

**Mixed apps are the normal case.** The canonical illustration is the *user-settings-on-shared-
grocery* case: `grocery-item` and `List` carry `multi-writer-merge`, while a future `UserSettings`
data type would carry `single-writer`. #9 also mixes (e.g. Rating shared, Person single-writer).
Topology mixes freely across data types; the framework imposes no inter-type compatibility rule.

**Dataless apps still omit topology automatically.** No data types → nothing for topology to attach
to → the field is absent app-wide. The DQ-4 ratification ("a fully dataless app omits topology")
holds, now as a structural consequence rather than a top-level special-case rule.

**Implications for the example slate.** #1's emitted `.appspec.json` is re-emitted under the new
shape (topology on each data type, top-level field gone). #2 is *partly* unblocked: topology values
on `grocery-item` and `List` are now settable from the existing co-spec; the three sharing-machinery
walls (DQ-9 identity, DQ-10 tombstones, DQ-11 merge rule) remain Red. #5/#6/#9, when their runs
reach data-typing, will set their respective topology values on each data type.

**To apply:** `schema/v0.md` — drop the top-level `topology` field; add a required
`topology: "single-writer" | "multi-writer-merge" | "appview" | "read-appview"` slot to each
`dataTypes[]` entry; update the DQ-4 reference text (the dataless-omits rule now follows
structurally). `wizard-flow.md` — add a closed topology template to the data-type sub-flow
(T7-T9 region). `examples/apps/01-grocery-list-single-user.appspec.json` — re-emit with topology
on each data type. `examples/queue.md` and `examples/apps/02-grocery-list-shared.md` — reflect
#2's partial unblock (still blocked on DQ-9/10/11). `decisions-queue.md` — mark DQ-8 and DQ-12
promoted. `coverage-matrix.md` — the topology axis values (`single-writer`,
`multi-writer-merge`, `appview`, `read-appview`) are unchanged; only their location in the
document moves.

## 2026-05-28 — Cross-repo record identity is a per-data-type choice on multi-writer-merge types (DQ-9)

Resolves **DQ-9** (how two writers' records denote "the same thing" across repos). The framework
provides a small closed-set primitive on each `multi-writer-merge` data type — not an invite UI,
not a grant record type, not silent name-matching.

**The choice.** Each data type with `topology: "multi-writer-merge"` carries a required
**`mergeIdentity`** slot, with exactly two shapes:

- **`"per-record"`** — each write across repos is a distinct entity in the merged view. The
  default for items, events, posts, audit-log entries. ATProto's native single-writer-per-repo
  identity (the rkey/AT-URI) is the identity; merged views just show all writes alongside.
- **`{ "sharedKey": "<fieldName>" }`** — records with the same value in the named field are
  treated as the same entity across repos. The user picks which existing field of the type is
  the key. Suitable for shared containers (lists, settings, profile-like records).

**No new field type, no new record type, no invite ceremony.** Honors no-invention: the user
nominates an existing field, or accepts the per-record default. Honors closed-top: two values;
the wizard always knows what to offer.

**Per-data-type, not per-app.** Same shape as topology (DQ-8/DQ-12): an app's data types can
mix freely. #2's `dt-list` carries `mergeIdentity: { sharedKey: "name" }` (two users' "Target"
lists merge into one); `dt-item` carries `mergeIdentity: "per-record"` (both users adding "milk"
produces two items, since that matches typical shared-shopping UX). A future setting type would
likely be `{ sharedKey: "key" }` or similar.

**Scope: required iff `topology: "multi-writer-merge"`.** For `single-writer` there is no merge;
for `appview`/`read-appview` identity questions exist but no current example exercises them, so
the slot is **deferred** there (accrete-from-examples — extend additively when #6/#9 land). A
data type with non-merge topology omits `mergeIdentity`.

**Wizard authoring — T14 (two-step closed template).** Fires when a new data type's topology is
set to `multi-writer-merge` (T13). No co-spec extension required.

  *Step 1 (closed-choice):*
  > "If two users each have a [Type Name], when should they count as the SAME [Type Name] across
  > both of them?"
  > — *When a field of theirs matches* → Step 2
  > — *Never — each user's [Type Name] stays separate* → set `mergeIdentity: "per-record"`

  *Step 2 (closed list of the type's fields):*
  > "Which field decides they're the same?"
  > — pick one of the type's existing `fields[]` → set
  >   `mergeIdentity: { sharedKey: "<fieldName>" }`

**User-coordination edge case (known, accepted).** Two users may independently pick the same
sharedKey value for unrelated records (one's "Personal" to-do list and the other's "Personal"
grocery list both happen to be named "Personal"). The framework can't prevent this; the wizard
should surface it as an explicit consequence when sharedKey is chosen ("lists with the same name
will merge across users — by design"). The brittleness is real but proportionate to the
simplicity gain over the heavier alternatives (mutual-grant or invite records).

**Sets up DQ-10 and DQ-11.** Identity is the foundation; tombstones (DQ-10) reference an
identity, and merge rules (DQ-11) operate on records grouped by it. With DQ-9 ratified those two
become smaller, more concrete decisions — DQ-10 picks whether a tombstone is a per-rkey marker
(under `per-record`) or a sharedKey-value marker (under `sharedKey`); DQ-11 picks the conflict
resolution within identity-groups.

**To apply:** `schema/v0.md` — add a `mergeIdentity: "per-record" | { sharedKey: string }` slot
to each `dataTypes[]` entry, required when `topology: "multi-writer-merge"`, omitted otherwise.
`wizard-flow.md` — add T14 (two-step) in the data-modeling sub-flow, queued by T13 when
multi-writer-merge is chosen. `examples/apps/02-grocery-list-shared.md` — `dt-list:
{ sharedKey: "name" }`, `dt-item: "per-record"`; #2 partly further unblocked, still on DQ-10/11.
`decisions-queue.md` — mark DQ-9 promoted.
