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
