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
