# Example #16 — Notes-to-flashcards generator (generation reads owned data)

**Status: `complete`** — co-specified 2026-06-26; first run 2026-06-26 blocked on one Red (**DQ-40**) at T17
(the #6/#8/#9 first-run posture, exactly as anticipated); **DQ-40 ratified + propagated 2026-06-26**, completion
run authored the corpus edge and emitted the AppSpec at `examples/apps/16-notes-to-flashcards.appspec.json`.
Post-slate forcing example for the
**deferred `derivesFrom`-on-origin question** (#14's "prompt-only" deferral): a `generated` origin whose
generation reads the user's **own PDS data** as its corpus, rather than only a runtime prompt. Isolation-clean
— it is **#14 (`origin:generated`) + exactly one new factor**: the generation input is an **owned data type**
(a graph node), not a runtime topic string.

**WILL block on Red — by design (the #6 / #8 / #9 first-run posture, NOT the #14 Green posture).** Unlike #14
and #15 — which ran Green because DQ-38 had **authored-ahead** their origin vocabulary — this example has **no
ratified construct** for the thing it forces. The schema's `origin` sub-object carries `kind` + `source:{name,
ref?}` and **no slot for a generation corpus** (`schema/v0.md`). When the run reaches a generated type whose
records are produced *from* an owned collection, there is nowhere to record that dependency — so the run is
**expected to stop and queue a Red** (prospective **DQ-40**), not invent the slot. The user ratifies, then a
completion run authors the graph and emits the AppSpec. This file is the co-spec the run is delegated over; it
deliberately does **not** pre-decide the shape.

## Definition (co-spec draft)

A **notes-to-flashcards study app**. The user keeps a collection of their **own study notes** — short passages
they write or paste in (a lecture takeaway, a definition, a paragraph from something they read). Then, instead
of typing a topic, they hit **"generate flashcards from my notes"**: an engine reads their **owned `Note`
records** and materializes a batch of `Flashcard` records **into their repo**, where they live as ordinary
owned records — the user can **edit a card's wording, delete the weak ones, and add their own by hand**, all in
one collection. Then they study the deck (front → reveal back).

The defining property carried over from #14 — **the cards are materialized and owned**, not recomputed on each
view. Tweak a generated card and the edit **sticks**; the card persists independent of ever re-running the
engine, and deleting a source note does **not** retroactively change cards already generated. That is what
keeps this `origin:generated` (a write-side, owned, editable origin) and **not** `served:"computed"`.

**The one new thing vs. #14.** #14's generation took a **runtime topic string** ("French Revolution") — a
runtime parameter, correctly kept out of the spec. #16's generation takes the user's **owned `Note`
collection** — which is a **data-type node in the graph**, not a runtime string. A structural dependency runs
from the generated type to the corpus type: *`dt-card` is generated from `dt-note`*. That dependency is exactly
the kind of thing the spec records (it is an edge between two declared nodes; delete `dt-note` and generation
breaks) — and exactly the kind of thing the read-side already records, as `methods[].derivesFrom` on a
`served:"computed"` method (DQ-28, #9). The forcing question is whether the **write-side origin** earns the
same corpus declaration.

## The forcing question (what this example exists to surface)

> When a `generated` (or, by extension, `seeded` / `community`) origin's records are produced **from one or
> more owned data types**, how does the spec declare that corpus dependency?

The natural candidate — **not to be assumed by the run** — is the **write-side analog of `derivesFrom`**: an
`origin.derivesFrom?: [dataTypeId]` slot listing the owned types the generation reads, mirroring the read-side
`methods[].derivesFrom` (DQ-28, 2026-06-13: "a static corpus declaration, distinct from the `input` parameter,
no edge"). Same corpus-declaration **shape**; a **different construct** (origin = materialize-once / owned /
editable vs. method = recompute-on-read / unowned). The elegance of that symmetry is the *argument* this
example makes — but the agent must **block and queue it**, because no decision has ratified it. Sub-questions
the Red should carry (context only, not pre-decided):

- **Slot placement** — on `origin` (`origin.derivesFrom`) vs. somewhere type-level. (Provisional: on `origin`,
  beside `source`, since the corpus is intrinsic to *that* non-manual origin — DQ-31 placement discipline.)
- **Generalization** — does it belong to `generated` only, or to all non-manual `origin.kind`s (a `seeded`
  pipeline could also read owned data)? (#16 isolates `generated`; the slot may be authored general.)
- **`input` vs. corpus** — like the read-side, the runtime prompt (if any) is the per-run `input`; the owned
  corpus is the static `derivesFrom`. #16 has **no runtime prompt at all** (the notes *are* the input), which
  sharpens the case: the only generation input is owned data, so if it is not in the spec it is nowhere.

## Target coverage

#16's one job is the deferred `derivesFrom`-on-origin construct:

- **`origin.derivesFrom` (write-side corpus on a generated origin) — first exercise** (prospective new axis,
  opened by the ratifying decision) — `dt-card.origin = { kind:"generated", source:{ name:"AI flashcard
  generator" }, derivesFrom:["dt-note"] }`. The write-side sibling of the read-side `derivesFrom` already
  ticked by #9.

**Cleanest isolation on the ladder.** #16 is **#14's generated-origin base + exactly one new factor** (the
generation reads an owned corpus instead of a runtime topic). It reuses #14's owned-collection, `do-data` CRUD,
`read`-display, and `origin:generated` machinery verbatim; the **only** genuinely new construct is the corpus
dependency from `dt-card` to `dt-note`. Deliberately **single-writer, two owned types, `view:single`** so the
corpus dependency is the *only* thing under test. The second type (`dt-note`) is **not** a new factor — it is
ordinary manual owned data (the #1 / #8 base); it exists solely to *be* the corpus.

**Not #16's job (already covered; fine if they fall out, do not contrive):** `req:do-data` (#1/#8), `req:read`
(#1/#8), `arch:do-led` (#1/#8), `data:new-lexicon` (#1/#8), `topology:single-writer` (#1/#8), `origin:manual`
on `dt-note` and on hand-added cards (the unmarked default — #8/#14), `origin:generated` itself (the *value* is
#14; #16 exercises its corpus-reading *form*). `view:multi` / nav is **not** exercised (single view by
construction). No `served:"computed"` method (the engine is the type's origin, not a read-side derivation — see
the honesty lines).

## The honesty guardrails — THREE lines to hold for #16

1. **Generated-with-corpus vs. computed method (the main line, sharper than #14's).** A generation that *reads
   owned data* looks superficially like a `served:"computed"` derivation — both consume a corpus. The
   difference is the **disposition of the output**: a generated origin **materializes records once into an
   owned, editable collection** (tweak them, they stick; delete a source note, existing cards are unchanged); a
   computed method **recomputes on read** and stores nothing the user edits. The honest test (the #14 test,
   restated): *after generation, is the record owned-and-editable, or recomputed-on-read?* #16's cards are
   unmistakably the former. If the run reaches for a `served:"computed"` method to "model the AI reading the
   notes," the framing has drifted — stop. The corpus dependency belongs on the **origin**, not on a method.

2. **The corpus is owned-data input — distinct from the runtime prompt (the reason this isn't just #14).** #14
   correctly kept the topic out of the spec because a topic is a **runtime string**. #16's corpus is an
   **owned data-type node** — a structural dependency between two declared nodes. *That* is why it earns a spec
   slot when the prompt did not. Do not conflate the two: a runtime prompt (if present) stays runtime; the
   owned corpus is the static declaration the Red is about.

3. **The generation logic stays implementation (meta-pattern).** The spec declares **only** *that* `dt-card`'s
   generated origin reads `dt-note` — never *how* notes become cards (chunking, prompting, the model, params).
   Do not add a schema construct for generation mechanics. And do **not** add a **per-record back-link** from a
   card to the note it came from — that is per-record provenance, **OQ7-deferred** (the corpus dependency is
   type-level; which note produced which card is not modeled in v0).

## Provisional model sketch — pre-interview, NOT decided

- **Archetype:** `do-led` (the primary value is keeping notes and owning a generated study deck — the #14 / #8
  shape).
- **Data types (two owned; the second is incidental corpus machinery, the first carries the new factor):**
  - `dt-note` — `Note { text:text, tag?:text }`, `source:"new"`, `topology:"single-writer"`,
    `cardinality:"collection"`, **manual origin** (no `origin` mark — the unmarked default; the user authors
    these). This is the corpus.
  - `dt-card` — `Flashcard { front:text, back:text }`, `source:"new"`, `topology:"single-writer"`,
    `cardinality:"collection"`. **`origin:{ kind:"generated", source:{ name:"AI flashcard generator" },
    derivesFrom:["dt-note"] }`** — the **`derivesFrom` corpus slot is the Red** (no schema slot exists; the run
    blocks here). `ref` on `source` absent ⇒ first-party built-in generator (DQ-26).
- **Answers:**
  - `a1` — intent: "an app where I save study notes, then generate flashcards *from those notes*, edit them and
    add my own, then study them."
- **Requirements:**
  - `r1` `do-data` — "save, edit, and delete my study notes" (manual corpus authoring; backed by manual
    `dt-note`).
  - `r2` `do-data` — "generate flashcards from my notes" (the generation affordance — **reads the owned
    `dt-note` corpus**, materializes `dt-card`; this is where the corpus dependency is declared).
  - `r3` `do-data` — "edit, delete, and hand-add cards" (the owned-editable / materialization proof — the #14
    `r2`; proves the generated cards are owned, not recomputed).
  - `r4` `read` — "study / review the deck" (display the cards, front→back).
- **Components (all `first-party`):**
  - `c-note-form` — `form`, manual add/edit of a note. Binds `r1`. (A `c-note-list` read is an optional fold,
    not required by the forcing question — leave it out unless T15 naturally produces it; it is incidental
    `read`, already covered.)
  - `c-generate` — the generation affordance (trigger the engine over the notes). Binds `r2`. Realization
    likely `componentType:"open"` (a no-data-form trigger — the #14 `c-generate` / #3 `c-timer` pattern);
    confirm at T15/T12. **The wrinkle vs. #14:** its input is the owned `dt-note` corpus, **not** a runtime
    topic — so the corpus must be declared on the type's origin (the Red), and the component carries no engine
    logic (it invokes `dt-card.origin`).
  - `c-card-form` — `form`, manual add/edit of a card. Binds `r3`. Editing a generated card here is the
    materialization proof.
  - `c-card-list` — `list`, displays the deck. Binds `r4`.
- **View:**
  - `v-study` (`view:single`) — holds `c-note-form`, `c-generate`, `c-card-list`, `c-card-form`. No
    view-to-view nav co-spec-required → no chrome (T10 not triggered), no `parameterizes` edge.

## Where a run will block (anticipated)

**Primary expectation: ONE Red at T17 (prospective DQ-40) — the corpus-on-origin slot.** The run lays down the
Green prefix unproblematically — `dt-note` (manual owned, the #1/#8 base), the `do-data`/`read` requirements,
the components, the single view — and reaches `dt-card`'s origin at T17. There it can set `kind:"generated"` +
`source` (authored-ahead by DQ-38), but the co-spec says the generation **reads `dt-note`**, and the `origin`
sub-object has **no slot to record a corpus** (`schema/v0.md`: `origin = {kind, source{name, ref?}}`). The run
**stops and queues the Red** with the full forcing question above (slot shape, placement, generality,
`input`-vs-corpus), **proposing nothing** — the #6/#8/#9 first-run posture.

Latent micro-Reds the co-spec steers clear of — do **not** open these unless genuinely and separately blocked:

- **Computed-method collapse (the main honesty risk).** Modeling the notes→cards generation as a
  `served:"computed"` method re-frames #16 as a derivation and loses the owned/editable disposition. Hold the
  materialization test (guardrail 1); this is **not** a vocabulary gap, so **no queue entry** — hold the line.
  The single legitimate Red is the *corpus slot on the origin*, not a method.
- **Per-record provenance** (which card came from which note). **OQ7-deferred** — the corpus dependency is
  type-level (`dt-card` ← `dt-note`); per-card back-links are not modeled in v0. Do not open it.
- **The generation prompt/params as a schema construct.** Implementation (meta-pattern). #16 has no runtime
  prompt at all (the notes are the input); do not add a prompt/model/params field.
- **`ref` (a referenced external generator).** Leave `source.ref` absent ⇒ first-party built-in generator
  (DQ-26 runnable default). A referenced engine DID is a legal elaboration but not needed here.

## Notes for running the interview

- **Expect to BLOCK — the #6 / #8 / #9 first-run posture.** This is the opposite of #14/#15: the construct it
  forces is **not** authored-ahead, so the honest outcome is a queued Red (prospective DQ-40), status
  `blocked`. Closest precedents for the posture: #6 (`examples/apps/06-reviews-board.md`) / #8
  (`examples/apps/08-interests-calendar.md`) first runs.
- **Build the full Green prefix first, then stop cleanly at the corpus slot.** Everything except the
  `dt-card.origin` corpus is settled machinery — author it (so the queued Red carries a concrete, mostly-built
  graph for context), then block at T17 on the missing corpus slot. Queue the Red with the forcing question;
  do **not** invent `origin.derivesFrom` or any alternative shape.
- **Hold ALL THREE honesty lines** (guardrails above) — most importantly that generation-reads-data is **still
  a generated origin** (materialized/owned/editable), **not** a `served:"computed"` method, and that the owned
  corpus (a graph node) is categorically distinct from #14's runtime prompt.
- **Keep it minimal and single-writer** — two owned types (one of them pure corpus), one view, no nav; the
  corpus dependency is the only thing under test.
- **On ratification:** if the Red resolves to a write-side `derivesFrom` (or whatever shape the user ratifies),
  a completion run authors the graph, emits `examples/apps/16-notes-to-flashcards.appspec.json`, and a new
  coverage axis (origin-corpus / write-side `derivesFrom`) is opened and ticked in `notes/coverage-matrix.md`.
  This also begins to close the `derivesFrom`-on-origin OQ7 sliver the README flagged for #14.

## Established (run output)

**First run 2026-06-26** (over ratified DQ-38, `origin:generated`) **blocked on one Red (DQ-40) at T17** — the
#6/#8/#9 first-run posture, exactly as anticipated. The full Green prefix was authored so the queued Red
carried a concrete, mostly-built graph; the single blocked thing was the corpus dependency `dt-card` ←
`dt-note` on `dt-card.origin` (no schema slot existed). **DQ-40 was ratified + propagated 2026-06-26**
(Option A: `origin.derivesFrom?: [dataTypeId]`, the write-side analog of `methods[].derivesFrom`, authored
general to all non-manual kinds, no `parameterizes` edge), and the **completion run** authored the one missing
edge and emitted the self-contained AppSpec at `examples/apps/16-notes-to-flashcards.appspec.json`.

Final graph (chain resolved end-to-end): **1 answer · 4 requirements · 2 data types · 0 methods · 4 components
· 1 view.** The genuinely new construct is `dt-card.origin.derivesFrom = ["dt-note"]`.

- **T0 / T1:** fit-framing pass (PDS data is the spine — keep notes + own/edit/study a generated deck;
  generation is one ingestion path into an owned collection; good fit, no mutation). `archetype = do-led`.
- **`a1`** (T2) — "An app where I save study notes, then generate flashcards *from those notes*, edit them and
  add my own, then study them." Broken down (T3.5, `card:answer-fanout`) into four requirements.
- **`r1` `do-data`** (T4→T6) — "save, edit, and delete my study notes" (manual corpus authoring; backed by
  manual `dt-note`).
- **`r2` `do-data`** (T4→T6) — "generate flashcards from my notes" (the generation affordance — a
  user-initiated write that materializes engine-produced cards into the owned `dt-card` collection, **reading
  the owned `dt-note` corpus**; backed by the `origin:generated` type, **no method**). This is the requirement
  whose data-modeling sub-flow reaches the Red at T17.
- **`r3` `do-data`** (T4→T6) — "edit, delete, and hand-add cards" (the owned-editable / materialization proof —
  a generated card edited here sticks; a hand-added card carries no origin mark).
- **`r4` `read`** (T5→T6) — "study / review the deck" (direct read of the owned card collection, front→back).

- **`dt-note` `Note`** — **complete Green** (the #1/#8 manual owned-corpus base). `cardinality:collection`
  (T7), `source:new`, `topology:single-writer` (T13), **manual origin** (T17 not fired — manual is the
  unmarked default; the user authors these). Fields (T9): `text:text!`, `tag:text?`. This type exists solely
  to *be* the corpus; it is ordinary manual owned data, not a new factor.
- **`dt-card` `Flashcard`** — `cardinality:collection` (T7), `source:new`, `topology:single-writer` (T13).
  Fields (T9): `front:text!`, `back:text!`. **T17 record origin:** `kind:"generated"` + `source:{ name:"AI
  flashcard generator" }` (authored-ahead by DQ-38; `ref` absent ⇒ first-party built-in generator, DQ-26)
  **+ the DQ-40 corpus follow-up: `derivesFrom:["dt-note"]`** — the genuinely new construct. The generation
  **reads the owned `dt-note` corpus**: a static, type-level corpus declaration (the write-side analog of
  `methods[].derivesFrom`, DQ-28), distinct from a per-call `input` (there is none) and with **no
  `parameterizes` edge** (the engine reads the corpus server-side; access is implementation). A structural edge
  between two declared nodes — delete `dt-note` and the generation breaks.

- **`c-note-form`** (T15→T12) — `form` over `dt-note`, binds `r1`, `origin:first-party` (manual add/edit of a
  note — corpus authoring). A `c-note-list` read is an optional fold, not built (incidental `read`, already
  covered; not required by the forcing question).
- **`c-generate`** (T15→T12) — binds `r2` + `dt-card`; `componentType:"open"`, accepted terminal (the #14
  `c-generate` / #3 `c-timer` pattern — closed set has no generate-trigger; **no runtime topic field at all**,
  the notes *are* the input). Carries no engine logic; invokes `dt-card.origin` over the declared corpus
  `dt-card.origin.derivesFrom = ["dt-note"]`. No `origin` set (open realization). Now well-defined — the
  component has a corpus to read.
- **`c-card-form`** (T12) — `form` over `dt-card`, binds `r3`, `origin:first-party` (the materialization proof).
- **`c-card-list`** (T12) — `list` over `dt-card`, binds `r4`, `origin:first-party` (direct read, no method).

- **`v-study`** (`view:single`) — holds `c-note-form`, `c-generate`, `c-card-list`, `c-card-form`. No 2nd view
  ⇒ no T10 chrome nav, no `parameterizes` edge.

**All three honesty lines held:**
1. **Generated-with-corpus ≠ `served:"computed"`.** `r2`'s "generate from my notes" was modeled as a
   `do-data` write whose target type carries `origin:generated` (materialized / owned / editable cards) — the
   run did **not** reach for a `methods[]` node, `served:"computed"`, or read-side `derivesFrom` to "model the
   AI reading the notes." The materialization test holds (a generated card edited in `c-card-form` sticks;
   deleting a source note does not retroactively change existing cards). The corpus dependency belongs on the
   **origin**, which is exactly why the gap is the legitimate Red — not a method.
2. **The owned corpus ≠ #14's runtime prompt.** `dt-note` is an owned **data-type node** (a graph node, a
   structural dependency between two declared nodes — delete `dt-note` and generation breaks), categorically
   distinct from #14's runtime topic string (correctly kept out of the spec). That distinction is *why* the
   corpus earns a spec slot when the prompt did not — and #16 has **no runtime prompt at all** (the notes are
   the input), sharpening the case.
3. **No per-record back-link.** The corpus dependency is **type-level** (`dt-card` ← `dt-note`); which note
   produced which card (per-record provenance) is **OQ7-deferred** and was not modeled.

**Coverage ticked:** the new **origin-corpus / write-side `derivesFrom`** value (A8-adjacent, opened by DQ-40)
— first exercise: `dt-card.origin.derivesFrom = ["dt-note"]`. Incidental (already covered): `arch:do-led`,
`req:do-data`, `req:read`, `data:new-lexicon`, `topology:single-writer`, `card:answer-fanout`,
`origin:generated` (the *value* — #14), open-`componentType` terminal.

## Resume here

**`complete`.** Self-contained AppSpec emitted at `examples/apps/16-notes-to-flashcards.appspec.json`; coverage
entered (origin-corpus / write-side `derivesFrom`). DQ-40 ratified Option A (`origin.derivesFrom?: [dataTypeId]`,
write-side analog of `methods[].derivesFrom`, general to all non-manual kinds) and is propagated across
`schema/v0.md` / `notes/wizard-flow.md` (T17 corpus follow-up) / `notes/decisions.md` / `notes/open-questions.md`
(the `derivesFrom`-on-origin OQ7 sliver resolved; refresh/re-sync and per-record provenance remain deferred).
**Next action:** none for #16 — it is done. Per `examples/queue.md`, no residual coverage debt remains; a future
example would run only if a further decision (re)opens an axis (e.g. lifting more of OQ7).
