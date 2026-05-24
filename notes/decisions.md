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
