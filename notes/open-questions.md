# Open Questions

Unresolved design questions for the AppSpec framework. Decisions land in `decisions.md`;
this file holds questions still in play. When one resolves, move the conclusion to
`decisions.md` and mark the question resolved here (keep the line for history).

Note: a few open questions are tracked inline where they are most relevant — the coverage
matrix axes carry "is `navigate` a real requirement type?" (A1) and "does the schema
describe templates, or only resolved instances?" (A3). This file holds questions without
a natural home elsewhere.

## OQ1 — Do data-structural answers connect directly to the data column?

Raised 2026-05-18, from the "multiple lists" scenario.

The declarative-framework chain is Answer → Requirement → (Data type / Component) → View
— data types hang off requirements. But a free-text answer like "I need multiple lists"
is primarily a statement about data *shape*, not a `do` or `know` requirement.

Two ways to model it:

- **Decompose into requirements.** The answer yields requirements ("create a list",
  "choose which list I'm adding to", "see a list"); the `List` data type and `list`
  reference are implied by those requirements. The chain stays intact — answers only ever
  touch the requirements column.
- **Answer touches the data column directly.** The answer wires straight to a data type,
  bypassing requirements. This means an answer's outgoing edges are not limited to
  requirements, and `card:answer-fanout` would need to mean "fan-out across columns," not
  just "across requirements."

What would resolve it: working more examples where an answer is data-shaped, and seeing
whether forcing decomposition-into-requirements ever loses information or feels
contrived.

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
