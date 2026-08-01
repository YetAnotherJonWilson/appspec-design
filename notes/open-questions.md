# Open Questions

Unresolved design questions for the AppSpec framework. Decisions land in `decisions.md`;
this file holds questions still in play. When one resolves, promote the conclusion to
`decisions.md`, move the question's full body to `archive/open-questions-resolved.md`, and
keep a one-line entry in the resolved index below.

Note: a few open questions are tracked inline where they are most relevant — the coverage
matrix's A3 axis asks, "does the schema describe templates, or only resolved instances?".
This file holds questions without a natural home elsewhere.

## Open

*(None — OQ1–OQ8 are all resolved. OQ8, composite components, was the last; resolved by
DQ-49, 2026-07-04.)*

## Resolved (index)

Full bodies — resolution summaries and the dated updates that closed each remaining sliver —
live verbatim in `archive/open-questions-resolved.md`.

- OQ1 — Answer-column edge model: which columns can an Answer edge into? — RESOLVED
  2026-05-25 (the A′ decision: strict uniform chain); nav sliver closed 2026-05-27 (DQ-6);
  chrome config completed 2026-06-23 (DQ-37).
- OQ2 — Is `know` / `do` data-bound-vs-dataless, or read-vs-write? — RESOLVED 2026-05-31
  (the four-category refactor: `show` / `do-ui` / `do-data` / `read`).
- OQ3 — Is a non-data UI interaction a `do`, or its own category? — RESOLVED 2026-05-31
  (the four-category refactor: `do-ui`).
- OQ4 — Embedding external media / third-party content — RESOLVED 2026-06-01 (DQ-17 +
  DQ-18: a two-case answer — saved data field vs. static `external-media` embed).
- OQ5 — Computed/derived data and algorithms — CLOSED 2026-06-13 (DQ-26:
  `served:"computed"` marker); engine location re-closed 2026-06-22 (a callable service by
  DID, `servedBy`).
- OQ6 — Data origin: where do a data type's records come from? — CLOSED at the schema level
  2026-06-26 (DQ-30: per-type `origin` sub-object; DQ-38: `kind` opened to
  `seeded | generated | community`).
- OQ7 — Background behavior: subscriptions and notifications — FULLY RESOLVED 2026-07-03
  (DQ-41 per-record provenance; DQ-42/43 re-sync + conflict review; DQ-44 boundary ruling —
  standing watches are out of declarative scope).
- OQ8 — Composite components — RESOLVED 2026-07-04 (DQ-49: the slot contract —
  `bindings.slots` fills over an `inlayComponentRef` definition).
