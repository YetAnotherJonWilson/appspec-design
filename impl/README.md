# impl — C4 exploration: a working implementation of the new wizard

_Created 2026-07-05. Status: **exploring** (roadmap item C4). Nothing in this folder is built
yet; this document is the exploration. Everything below describing an engine, a replay
harness, or a UI is proposed, not existing._

## The question

Can `schema/v0.md` + `notes/wizard-flow.md` be used **as-is** to build a working
implementation of the redesigned App Wizard — and if so, how? The payoff is double: a real
wizard to hand to users eventually, and (sooner) a real instrument for the app-list
field-testing phase (roadmap B) — new example apps run through an actual engine instead of a
hand-simulated `wizard-interviewer` session, with what breaks feeding back into the schema
and templates.

## The verdict so far: yes — the flow was designed to be implementable

The strongest evidence is in `wizard-flow.md` itself. Its interaction principles rule out the
one thing that would make implementation hard:

- **No AI parsing** — the wizard never interprets free text; it stores and redisplays it.
- **User-driven classification** — closed structured choices; the user supplies all judgment.
- Response modes are a closed set: `closed-choice`, `free-text` (stored verbatim),
  `select-from-prior-text`, `sub-flow`.

So the runtime needs **no LLM and no heuristics** — it is a deterministic engine. And the
flow doc's own template structure is already an engine spec: every template declares a
**trigger** (a condition on the spec graph — e.g. T3's "an unclassified Answer node
exists"), a **prompt**, a **response mode**, an **option set**, a **spec mutation**, and
**what it queues next**. The runtime architecture is stated outright in the "Two layers"
section: a finite template catalog plus a **worklist** — a queue of pending template
invocations driven by the current state of the spec graph. Implementing the wizard is
largely *transcribing* the 22 templates (T0–T20 incl. T3.5 and the T9 sub-templates) into
code and building the small worklist engine around them.

## Scope cut: what "working implementation" means (v1)

**In:** the interview engine — AppSpec document state, the template catalog, the worklist,
and emission of a self-contained AppSpec JSON (the `absent = empty` convention), matching
what the 17 emitted `examples/apps/*.appspec.json` files look like.

**Out (deliberately, for v1):** the generator (AppSpec → running app), ATProto
auth/publishing, export (zip/GitHub), and live network resolution (Inlay component lookup,
published-lexicon search, composite-definition fetching — all stubbed with fixtures). The
existing wizard has machinery for several of these; wiring it up is a later phase. For B's
purposes, producing the *document* is the whole job.

## Proposed architecture

Three layers, the first deliberately headless:

1. **Core engine — pure TypeScript, no DOM, no network.**
   - **Document state:** TypeScript types for the AppSpec document, transcribed from
     `schema/v0.md` (the parallel of the existing repo's `src/types/wizard.ts`, for the new
     model).
   - **Template catalog:** one module per template — trigger as a computable predicate over
     the document, prompt text, response mode + option set, mutation function, queue list.
   - **Worklist:** the queue; after every mutation, triggers are re-evaluated and implied
     questions enqueued.
   - The engine exposes one interface: *next question out, one answer in, document evolves.*
2. **Drivers — two, same engine.**
   - **Headless driver:** a scripted session (a list of answers) run straight through the
     engine. This is what makes the app-list phase engine-verified — and the
     `wizard-interviewer` agent could drive the real engine instead of acting the flow out
     from the doc.
   - **Browser UI:** thin layer over the engine — the column/trace map with the dialog
     stream. Grounded precedent: the existing wizard's vanilla-TS + Vite panel/dialog
     machinery (no framework). Comes after the engine works headlessly.
3. **Emission + replay harness.** The 17 emitted AppSpecs are a validation asset we already
   own: for each completed example, reconstruct its session as a script of answers, replay it
   through the engine, and require the output to equal the committed `.appspec.json`. A
   17-fixture conformance suite, essentially free.

## The feedback loop is the point (and it starts before any app runs)

Transcribing prose templates into predicates and mutation functions **is itself the deepest
consistency audit the flow has had** — every ambiguity (a trigger that quietly assumes user
judgment, an unstated ordering, a mutation the schema has no slot for) becomes a concrete,
queueable question. The block-on-Red discipline carries over unchanged: an implementation
gap is queued to `notes/decisions-queue.md` like any run-surfaced Red, ratified, and
propagated back into schema/flow. The docs stay canonical; the code follows them, never
forks from them.

The engine also needs one honest state the design process has but products usually hide:
**the wall** — "no template applies / no legal answer exists here." Surfacing that instead
of improvising is exactly the instrument the app-list testing needs (it's how a real app
reports a genuine gap).

## Known hard spots (found in this first pass)

- **Worklist ordering is unspecified.** The flow says order is "determined by the worklist
  at runtime" but states no priority rule (FIFO? depth-first per answer? data sub-flow
  before component formation?). The completed examples' session shapes imply an ordering;
  first real design question for the engine — likely the first queued decision.
- **Trigger formalization.** Most triggers are cleanly computable; a few lean on judgment
  calls (e.g. T15's consumer-cardinality grouping criterion, T19's gate conditions are fine,
  but "an answer that combines reading with UI interaction fans out" in T3 is user-guided —
  need to confirm each judgment stays on the user's side of the interface).
- **Evolution events (OQ-flow-4).** Re-entering templates on existing nodes (split a
  requirement later, revise a view) is designed-for but under-specified; v1 can be
  forward-only with revision stubbed, but the stance should be explicit.
- **Composite enforcement ladder (DQ-49).** Rung 2 (the fetched definition's self-declared
  shape) implies fetching definitions; stub with fixture definitions in v1.
- **Two fixtures may be reconstructible only loosely** — #4 and #7 have no committed
  `.appspec.json` (worth checking why before counting them into the harness).

## Where it lives

Here, in this private repo (`impl/`), until deliberately promoted — same rule as everything
else in appspec-design. The public repo's stack (vanilla TS, Vite, Vitest, Playwright, no
framework) is the natural default for the code so a later promotion is low-friction; the
engine layer has no dependencies either way.

## Proposed first steps (when this goes active)

1. **Types first:** transcribe `schema/v0.md` into `impl/src/types/appspec.ts` (or similar).
   Purely mechanical; surfaces schema ambiguities immediately.
2. **Catalog second:** transcribe T0–T20 into the template-catalog shape, triggers as
   predicates. This is the audit-by-implementation pass; expect queued decisions.
3. **Engine + replay harness third:** the worklist engine, then reconstruct one simple
   example's session (#1 grocery list) and replay it to its committed AppSpec. Grow to all
   fixtures.
4. **Headless driver for new apps fourth** — at which point roadmap B can start running
   through it.
5. **Browser UI last** — the column/trace map (the `mockups/` folder is still empty; UI
   design is its own track and shouldn't gate the engine).
