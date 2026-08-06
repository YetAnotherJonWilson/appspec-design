# builder — C4: building the new wizard (plan + findings)

_Created 2026-07-05 as `impl/`. Status: **active** (roadmap item C4) as of 2026-07-08 —
steps 1 and 2 of the plan below are done (step 1: `src/types/appspec.ts` + smoke check,
its eight findings resolved 2026-07-17; step 2: the template catalog `src/templates/`
done 2026-07-18, findings 9–18 in `transcription-notes.md` awaiting review, the
worklist-ordering decision queued as DQ-50). Steps 3–5 (engine + replay harness, headless
driver, UI) are still proposed, not existing._

_**The code lives in the sibling repo `../appspec-wizard`** (moved 2026-07-11 — the product
repo, private/local-only, working title). This folder holds the build **process**: the plan
below and the findings log. The design docs here stay canonical; the code transcribes them
and never forks from them. Source paths below (`src/...`) are paths in `appspec-wizard`._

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

- **Worklist ordering** — RESOLVED (DQ-50, decisions.md 2026-07-31): **depth-first per
  answer**, via an answer-provenance tag on queued invocations, plus four ratified ordering
  invariants (stated in `notes/wizard-flow.md` *Two layers*). It was, as predicted, the
  first queued decision.
- **Trigger formalization.** Most triggers are cleanly computable; a few lean on judgment
  calls (e.g. T15's consumer-cardinality grouping criterion, T19's gate conditions are fine,
  but "an answer that combines reading with UI interaction fans out" in T3 is user-guided —
  need to confirm each judgment stays on the user's side of the interface).
- **Evolution events (OQ-flow-4).** Re-entering templates on existing nodes (split a
  requirement later, revise a view) is designed-for but under-specified; v1 can be
  forward-only with revision stubbed, but the stance should be explicit. **Partially
  explicit as of 2026-08-02 (DQ-52):** field addition is a ratified user event
  (revisit a type's fields → the normal T9 loop); everything else stays stubbed.
- **Composite enforcement ladder (DQ-49).** Rung 2 (the fetched definition's self-declared
  shape) implies fetching definitions; stub with fixture definitions in v1.
- **Two fixtures may be reconstructible only loosely** — #4 and #7 have no committed
  `.appspec.json` (worth checking why before counting them into the harness).

## Where it lives

The code: the sibling repo **`../appspec-wizard`** — the product repo (the eventual new App
Wizard), private/local-only until deliberately promoted. The process (this plan, the findings
log): here, in appspec-design, because findings feed rulings into the schema and flow docs,
which are ratified here. Fixtures the code needs (the emitted `.appspec.json` documents, for
the step-3 replay harness) are **copied** into `appspec-wizard` as frozen snapshots when
needed, not referenced across repos. The public repo's stack (vanilla TS, Vite, Vitest,
Playwright, no framework) is the natural default for the code so a later promotion is
low-friction; the engine layer has no dependencies either way.

## The plan — five steps, in order

Each step produces something usable on its own and feeds the next; a session can stop after
any of them. Findings at every step go to `transcription-notes.md` (mechanical seams) or, when
construct-level, to `notes/decisions-queue.md` under the standing block-on-Red discipline.

### Step 1 — Types: transcribe `schema/v0.md` into TypeScript — **done 2026-07-08**

*What:* the AppSpec document as types (`src/types/appspec.ts`), one interface per construct,
discriminated unions where the schema discriminates (field kinds, method kinds, nav branches,
content nodes, slot fills). Prose constraints the type system can't carry (exactly-one
realization, mergeIdentity-iff-topology, the DQ-45 must-match rule, …) are enumerated in the
file header as the future validator's checklist — deferred, not lost.
*Why first:* purely mechanical, zero design authority, and it surfaces schema ambiguities
immediately (it surfaced eight — see `transcription-notes.md`).
*Done when:* `npm run typecheck` passes with the schema's own inline Example #1 declared
against the types as a compile-time smoke check (`src/types/appspec.smoke.ts`). ✓

### Step 2 — Template catalog: transcribe T0–T20 into code — **done 2026-07-18**

*What:* one module per `wizard-flow.md` template, each carrying the doc's six declared parts:
`trigger` as a computable predicate over the document, `prompt` text, `responseMode` +
option set, `mutate` (answer in → document change), and `queues`. No engine yet — the catalog
is data.
*Why second:* this is the audit-by-implementation pass — every trigger that quietly assumes
judgment, every mutation without a schema target, becomes a concrete queued question. Expect
this step to surface the most decisions (the worklist-ordering gap lands here or in step 3).
*Done when:* all 22 templates compile against the step-1 types and each trigger predicate can
be evaluated against the emitted example AppSpecs without error. ✓ — 26 modules
(`src/templates/`, T0–T20 incl. T3.5 and the four T9 sub-templates) + shared infrastructure
(`support.ts`: `WorkingAppSpec`, `SessionState`); `npm test` (vitest) evaluates every trigger
over the 17 emitted AppSpecs (now frozen in `fixtures/` — pulled forward from step 3) with
gate-clean invariants asserted. Findings 9–18 logged; **the worklist-ordering decision landed
as predicted — queued as DQ-50** (blocks step 3, not the catalog).

### Step 3 — Engine + replay harness — **in progress (milestones 1–4 done 2026-08-02; milestone 5 underway)**

_Planned as five milestones (2026-08-01): (1) worklist + dispatcher — **done**
(`src/engine/worklist.ts` + 16 synthetic-session tests: provenance tags, depth-first per answer,
queued order within a chain per the DQ-50 addendum, the four invariants as overrides);
(2) engine shell — **done** (`src/engine/engine.ts` + 12 synthetic-session tests: the
ask/answer loop over the catalog; worklist sync after every mutation — declared queues in
declared order, then the trigger sweep, with stale-item removal and ledger filtering;
DQ-50 provenance by transitive descent; explicit routes for the queued-only templates and
loop continuations the sweep can't discover; session save/load as plain JSON; emission
under the document conventions. Surfaced **finding 19** — the literal within-chain order
interrupts the data-modeling sub-flow — **resolved same day** as DQ-50 addendum 2: a fifth
ordering invariant, the data-modeling floor, implemented in `worklist.ts` and asserted by
the engine's full-chain test; see `transcription-notes.md`);
(3) harness scaffolding — **done** (`src/engine/replay.ts` + 10 tests: answer scripts as
flat step lists — each `ask` step asserts the exact expected invocation and answers it,
`event` steps replay the two out-of-loop user events; a mismatch or unexpected quiescence
fails with the step number, both invocations, and the pending queue. Id injection needed no
machinery — no template generates ids, every node id arrives in an answer payload, so the
script supplies the fixture's hand-chosen ids. Structural compare = strip `"//"`-prefixed
annotation keys at every depth (they appear both bare and prefixed, e.g. `"//cardinality"`),
then deep-equal — key order ignored by object equality, array order kept; emission compared
authorless since no fixture carries `app.author`. No findings surfaced);
(4) replay #1 — **done 2026-08-02, GREEN** (`src/engine/replay-01.test.ts`: the reconstructed
63-step session replays start-to-finish and the emitted document structurally equals the
committed fixture in full. Forced and got two same-day rulings: **DQ-51** — top-level
node-array order is non-normative (the fixture's hand-arranged order vs the session's
creation order; r5-after-r4 was provably session-unreachable); comparison pairs nodes by id,
`answers` keeps capture order, nested arrays stay ordered — stated in the schema's
conventions, implemented as the harness's `sortNodeArrays`. **DQ-52** — adding a field to an
existing type is a third user event, **revisit a type's fields**, re-entering the normal T9
loop (the ratified field-addition sliver of OQ-flow-4; `engine.revisitFields` + a
`revisit-fields` script step): dt-item's `list` reference is authored honestly after dt-list
exists. Also surfaced + fixed **finding 20** (T7/T8's untargeted ledger keys collided across
drafts — the second new type's cardinality question never fired; hits now target the routing
requirement). Typecheck + all 100 tests clean);
(5) grow toward all 17 — **underway**: replay #2 done 2026-08-03, GREEN
(`src/engine/replay-02.test.ts`, 89 steps — #1's shape plus the sharing + lifecycle layers).
Reconstructing it forced two same-day rulings before any script ran: **DQ-53** — a later
requirement lands on an already-formed component via a **T15 join arm** that merges into the
component's bindings and clears its realization, so T12 re-fires (the component-layer sliver
of OQ-flow-4; split/un-join stays explicitly stubbed); engine-side, a `reopens` catalog
extension lets a ruling un-ledger a question (the catalog still never writes the ledger).
**DQ-54** — field-definition order is authoring order only; comparison pairs fields **by
name** at both levels (amends DQ-51's boundary clause — DQ-15's "positional" is about stored
sub-object instances, not definitions; harness `sortNodeArrays` extended, no fixture edited).
First exercises: T14 (system-id + auto-added `id`), T9-enum (values + tombstoneValue), join →
T12 re-ask ×2 over the DQ-52 revisit. One empirical correction: T17 dispatches before T14 in
the modeling chain. Replay #3 done 2026-08-05, GREEN (`src/engine/replay-03.test.ts`, 106
steps — meditation timer). Reconstructing it forced one same-day ruling: **DQ-55** —
id-reference-array order is non-normative (the fixture hand-arranges c-timer's
`bindings.requirementIds` in a session-unreachable order; a component's bindings arrays and
a requirement's edge arrays are SETS, comparison pairs members by id — amends DQ-51's
boundary clause again; harness `sortNodeArrays` extended, no fixture edited). First
exercises: T9-object (the `intervals` object-list), T9-media on both storage arms (blob
upload + external link), T12's open realization accepted as terminal ×2 (timer + data-bound
player), T3's answer-zero and fan-out escapes, T11's drill-down creating the detail view.
The timer accretes by the DQ-53 join shape (formed at a3, joined at a4); `intervals` rides
the DQ-52 revisit after `dt-sound` exists so its `sound` reference is authored honestly.
Typecheck + all 104 tests clean; 3 fixtures replay. Next: #5 (bluesky feed viewer — first
existing-lexicon type: T6's already-on-network arm, the DQ-19 projection at T12,
read-appview topology)._

*What:* the worklist engine (evaluate triggers after every mutation, queue implied questions,
one interface: next question out / one answer in) plus a replay harness: an example's session
reconstructed as a script of answers, run through the engine, output compared to the committed
`.appspec.json`. Comparison is **structural, not byte-equal** — emitted docs carry
hand-authored `"//"` annotation keys the engine can't reproduce (transcription note 3), so the
harness strips annotations and ignores key order. Node ids must be injectable (the committed
docs use hand-chosen ids like `dt-event`), so the script supplies them.
*Start with #1* (grocery list — the schema's own worked instance), then grow toward all 17
fixtures. This step forces the **worklist-ordering decision** (the flow says order is
"determined at runtime" and states no rule) — expect it queued early.
*Done when:* #1 replays to its committed AppSpec; stretch: all 17 fixtures replay.

### Step 4 — Headless driver for new apps

*What:* the same engine driven by a *new* app's session rather than a reconstruction — a
script, or the `wizard-interviewer` agent driving the real engine instead of acting the flow
out from the doc. Includes the **wall state**: when no template applies or no legal answer
exists, the driver reports it as a structured outcome (the Red analog), not a crash.
*Why:* this is the gate to roadmap **B** — the app-list field-testing phase runs through this
driver, engine-verified.
*Done when:* one never-before-run app goes intent → emitted AppSpec entirely through the
engine, with any wall hit reported cleanly.

### Step 5 — Browser UI

*What:* the visible column/trace map + dialog stream over the same engine — the actual
redesigned wizard. Grounded in the existing wizard's vanilla-TS panel/dialog machinery;
`mockups/` (still empty) is where its design work lives.
*Why last:* everything before it is testable without a UI, and UI design shouldn't gate the
engine or the B phase.
*Done when:* a user can author #1 end-to-end in a browser against the engine.
