# Coverage Matrix

The discipline behind the example-driven schema design. It does two jobs:

1. **Up front — a spec of the design space.** The axes below enumerate every dimension
   along which AppSpecs vary, and which the schema therefore must handle. This list *is*
   the requirements on the schema, written down.
2. **As you go — a coverage tracker.** Each worked example is tagged with the axis-values
   it exercises. When every value has ≥1 example behind it, the schema is *demonstrated*
   to span the space — not hoped to.

**Target is coverage of the axes, not the cartesian product.** Don't write one example
per combination. Write enough examples that (a) every axis-value is hit by ≥1 example,
and (b) each committed "interesting combination" (below) has an example.

**To pick the next example:** find an uncovered value, choose an app that hits it.

---

## Axes

### A1 — Requirement type (`req:*`)

What kind of help a requirement expresses. Framework-defined closed set, inherited from
the existing wizard.

| Value | Meaning |
|---|---|
| `req:know` | A dataless informational requirement — static content (heading, paragraph, info box). Carries no data type. |
| `req:do` | A requirement backed by a data type (or widget); the only type with a data-type binding. Covers both reading and writing that data. |
| `req:navigate` | Helps a user move between parts of the app. Dataless. |

**Open question (`navigate`):** whether `navigate` is a real requirement type or
collapses into view-level structure is part of OQ1 (answer-column edge model) in
`open-questions.md`. Test case: an example pairing `req:navigate` with `view:multi-nav`.

**Open question (`know` / `do`):** the cut above is data-bound vs. dataless, not
read-vs-write — a data-backed read (display a list) is a `do`, not a `know`. Whether that
is the right axis is OQ2 in `open-questions.md`.

### A2 — App archetype (`arch:*`)

The app's dominant mode — which drives the onboarding first-question fork.

| Value | Meaning |
|---|---|
| `arch:do-led` | Transactional; primary value is an action (save recipes, log workouts). |
| `arch:know-led` | Directory/info; primary value is reading (a guide, a directory). |
| `arch:mixed` | Both modes carry real weight. |

Correlated with the requirement-type mix but distinct: archetype is the *dominant mode /
entry path*, requirement type is *per-requirement*. A do-led app still has know
requirements (e.g. "view my saved recipes").

### A3 — Component origin (`origin:*`)

Where a component comes from. The open/extensible vocabulary layer.

| Value | Meaning |
|---|---|
| `origin:inlay` | A component from the Inlay system (existing community JSON). |
| `origin:first-party` | A component we author. |
| `origin:community-template` | A component instantiated from a community-contributed template. |

**Open question:** does the schema describe the *template definition* itself, or only the
resolved instance plus provenance (template NSID + version + params)? Deferred to the
example work.

### A4 — Data binding (`data:*`)

How (and whether) a requirement/component is backed by a data type.

| Value | Meaning |
|---|---|
| `data:existing-lexicon` | Binds an existing published lexicon. |
| `data:new-lexicon` | Binds a new lexicon authored within the wizard. |
| `data:dataless` | No data type at all — static content, pure navigation. |

### A5 — View structure (`view:*`)

How many views the app has and whether navigation between them is modeled.

| Value | Meaning |
|---|---|
| `view:single` | The app is one view. |
| `view:multi` | Multiple views, no explicit navigation modeled between them. |
| `view:multi-nav` | Multiple views with navigation between them. |

Tied to the `req:navigate` open question — if navigation is view-level structure, this
axis is where it lives.

### A6 — Linkage cardinality (`card:*`)

The multiplicity shapes across the column links. Structural — it *emerges* from how an
app decomposes, rather than being a label you attach. `declarative-framework.md` calls
multiplicity "the central design problem."

| Value | Meaning |
|---|---|
| `card:one-to-one` | Baseline — each requirement → one component, each component → one view. |
| `card:answer-fanout` | One free-text answer producing multiple requirements. |
| `card:answer-zero` | A free-text answer producing no requirement (not a requirement, or a stopping point). |
| `card:req-fanout` | One requirement served by multiple components. |
| `card:req-fanin` | Multiple requirements fulfilled by one component. |
| `card:component-reuse` | One component appearing in multiple views. |
| `card:multi-datatype` | One requirement bound to multiple data types. |
| `card:zero-datatype` | A requirement with zero data types. |

### A7 — Data topology (`topology:*`)

How an app's data is owned and merged across users. Distinct from A4: A4 is *what* the
data is (which lexicon), A7 is *how it is distributed*. ATProto repos are single-writer,
so "shared" data is always reconstructed by merging repos.

| Value | Meaning |
|---|---|
| `topology:single-writer` | Each user reads and writes only their own repo. |
| `topology:multi-writer-merge` | Fixed, known set of participants; each writes their own repo; clients merge the events (no appview). |
| `topology:appview` | Open or large membership; repos merged via an appview. |
| `topology:read-appview` | The app reads an existing public appview (e.g. displays Bluesky posts) rather than owning the data. |

---

## Cross-cutting concern — provenance

Not an axis, but the schema must carry it and some examples should exercise it:

- **Component provenance** — which template/version/params a `community-template`
  component was instantiated from.

---

## Interesting combinations (committed stress targets)

Cells where two axes interact in a way that stresses the schema. Each needs an example.

- [ ] `origin:community-template` + `card:req-fanin` — provenance and multiplicity together.
- [ ] `req:navigate` + `view:multi-nav` — the navigate-vs-view-structure test case.
- [x] `arch:know-led` + `data:dataless` + `card:zero-datatype` — the static-content
      know-led app; tests the "first question commits to a paradigm" tension and the zero case.
      _(#4 Static info page.)_
- [ ] `data:new-lexicon`, hand-authored — confirm a spec defining a new lexicon is
      self-contained (the true-document test).

---

## Examples ledger

Row per worked example; cells list the axis-values it exercises. Empty until the first
example lands in `examples/`.

| Example | req | arch | origin | data | view | card |
|---|---|---|---|---|---|---|
| #4 Static info page | `know` | `know-led` | `first-party` | `dataless` | `single` | `zero-datatype`, `answer-zero`, `one-to-one` |

---

## Coverage checklist

Check a value when ≥1 example in the ledger exercises it.

**A1 — Requirement type**
- [x] `req:know` _(#4)_
- [ ] `req:do`
- [ ] `req:navigate`

**A2 — App archetype**
- [ ] `arch:do-led`
- [x] `arch:know-led` _(#4)_
- [ ] `arch:mixed`

**A3 — Component origin**
- [ ] `origin:inlay`
- [x] `origin:first-party` _(#4)_
- [ ] `origin:community-template`

**A4 — Data binding**
- [ ] `data:existing-lexicon`
- [ ] `data:new-lexicon`
- [x] `data:dataless` _(#4)_

**A5 — View structure**
- [x] `view:single` _(#4)_
- [ ] `view:multi`
- [ ] `view:multi-nav`

**A6 — Linkage cardinality**
- [x] `card:one-to-one` _(#4)_
- [ ] `card:answer-fanout`
- [x] `card:answer-zero` _(#4)_
- [ ] `card:req-fanout`
- [ ] `card:req-fanin`
- [ ] `card:component-reuse`
- [ ] `card:multi-datatype`
- [x] `card:zero-datatype` _(#4)_

**A7 — Data topology**
- [ ] `topology:single-writer`
- [ ] `topology:multi-writer-merge`
- [ ] `topology:appview`
- [ ] `topology:read-appview`
