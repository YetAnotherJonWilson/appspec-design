# Open Questions

Unresolved design questions for the AppSpec framework. Decisions land in `decisions.md`;
this file holds questions still in play. When one resolves, move the conclusion to
`decisions.md` and mark the question resolved here (keep the line for history).

Note: a few open questions are tracked inline where they are most relevant — the coverage
matrix's A3 axis asks, "does the schema describe templates, or only resolved instances?".
This file holds questions without a natural home elsewhere.

## OQ1 — Answer-column edge model: which columns can an Answer edge into?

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

Tentative lean (2026-05-20): permissive, modestly. Not adopted.

## OQ2 — Is `know` / `do` data-bound-vs-dataless, or read-vs-write?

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
