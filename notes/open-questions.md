# Open Questions

Unresolved design questions for the AppSpec framework. Decisions land in `decisions.md`;
this file holds questions still in play. When one resolves, promote the conclusion to
`decisions.md`, move the question's full body to `archive/open-questions-resolved.md`, and
keep a one-line entry in the resolved index below.

Note: a few open questions are tracked inline where they are most relevant — the coverage
matrix's A3 axis asks, "does the schema describe templates, or only resolved instances?".
This file holds questions without a natural home elsewhere.

## Open

- **OQ9 — Where does the aggregation-scope grammar stop, and can the vocabulary tell a
  caller-kept collection from a communal one?** (opened 2026-08-28 by the DQ-67 ruling.)
  DQ-67 added `methods[].scope` — a caller-relative corpus scope on an appview aggregation
  ("only records whose author is in my own Follow list") — at its minimal grammar: one
  scope, positive form, `by` author-or-field with only `author` exercised. Two slivers
  stay open. **(a) Grammar widenings:** negation / block lists ("not from people I
  block"), several scopes AND-ed, time windows, non-author `by` in practice — each waits
  for a forcing example. **First widening ruled in 2026-08-30 (DQ-68, forced by #24's
  "asks aimed at my requests"):** `in` may name a collection with no field, meaning the
  caller's *records themselves*, matched by record identity; `by:{field}` is now exercised,
  with a reference-typing refusal. The remaining widenings (negation, AND-ed scopes, time
  windows — and anything *parameter*-relative, which is not a scope at all: DQ-71) still
  wait. **Note (2026-09-01):** the ratified reads refactor (`decisions.md` § 2026-09-01,
  `notes/reads-refactor.md`) gives parameter-relative corpus expressions a future home — its
  set grammar must be able to start at a read's `input` record and follow declared fields.
  **Ruled 2026-09-03 (DQ-71):** parameter-relative following is its **own slot**, `inputFollows`
  beside `scope` (forward, chained, handshake-checked, dedup-at-read), on the refactor branch —
  not a scope widening; OQ9(a)'s list is unchanged by it. (A scope is a request-time restriction over records the client
  fetches anyway, so the DQ-44 client-realizable-floor test is met by construction; it is
  not a gate here.)
  **(b) The caller-kept vs communal distinction:** in this framework "everyone's records"
  are single-writer records a method aggregates, so topology cannot distinguish a
  collection the caller keeps for themself (Follow) from one everyone contributes to
  (Movie) — which made 37 of the option-1 trial's 38 offered `scope in:` choices wrong.
  Any construct that names "the caller's own collections" (a scope picker, a future
  block-list slot) hits this; presentation on today's placeholder UI, structural
  underneath. No slot is proposed; a forcing example decides whether it needs one.
  **Lean (2026-08-29):** leave the choice list over-inclusive — do not filter it by a
  derived communal-vs-caller-kept test (e.g. "no appview method returns this type"), since
  a public-block-list app makes one type both; a long list containing the right entry beats
  a short one that might exclude it. **Confirmed 2026-08-30 (DQ-68):** #24's Request is the
  board's communal pool *and* the collection whose records-themselves the asks read scopes
  to — it sorts under *Shared* while being the right answer; a filter would have hidden it.
  **Note (2026-09-04, DQ-69/70):** the read question's *field-value input* candidates are narrowed to
  fixed-value fields (enum, reference, list-of-reference) — a typing rule, not a communal-vs-caller
  test; the scope candidate list and this lean are untouched by it.

- **OQ10 — Procedure methods: a dormant authoring door.** (opened 2026-09-03 by the reads-refactor
  review.) A procedure is a server-side method that *does* something rather than returns records.
  The old T16 could author one on faith; no app in the 22 complete examples ever needed it, and the
  refactor's read question authors reads only, so `kind:"procedure"` survives in the types
  unauthored. Not a decision: the door reopens when an idea-list app needs a procedure (the #26/#27
  intake walkthroughs are the first place to look); its shape — and whether it lives beside
  `reads[]` — is decided on that forcing example. The user declined to craft an app for it.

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
