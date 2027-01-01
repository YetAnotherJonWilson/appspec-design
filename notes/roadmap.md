# Roadmap — backlog & next directions

_Created 2026-07-05._

The standing surface for **work we might do next** — both for this design repo/process and for
the App Wizard product — so ideas survive between sessions without a handoff note. This file is
deliberately none of the existing surfaces: not run-state (`examples/queue.md`), not ratified
design (`decisions.md`), not an open schema question (`open-questions.md`). Everything here is
**unstarted and uncommitted unless its status says otherwise**; items describe possible futures,
not existing artifacts.

**How to use it:** add items freely, in plain prose, with enough context that a cold read
months later still makes sense. When an item becomes active work, it graduates — spin it into
its own note, co-spec, or open question, and update its status here with a pointer. Statuses:
`idea` (captured, not examined) · `exploring` (being thought through) · `active` (has its own
artifact; this entry is just a pointer) · `done` / `dropped`. This file is unordered: what to
do next, in order, is `notes/triage.md` alone; an item that becomes a triage row points there.

**Blocked on (added 2026-08-26).** Every item carries a **Blocked on:** line naming what must
happen before it can start — a queued decision (`DQ-N`), another item, or an input only the
user can supply. An item whose line says *nothing* is **runnable now**, whoever is idle. This is
the same rule `examples/queue.md` applies to examples ("prereqs complete, not gated →
runnable"), extended to the whole backlog, so that one open Red never stalls everything: a
session waiting on a ruling picks the next runnable item instead. Two kinds of work are
runnable *because* of a pending Red, not despite it: **option trials** (each option of the
open DQ tried in its own throwaway worktree of `../appspec-wizard`, reported as evidence —
`.claude/agents/option-trialist.md`) and **preparing the ruling** (`red-preparer.md`). Trial
output lives under `notes/trials/dq-N/`; nothing speculative lands on `main` or in the notes.

---

## A. Process: an agent pipeline for example runs — `active` (three agents built 2026-08-26)

**Blocked on:** nothing. **Parallel sessions (2026-08-29):** the app-list phase runs as two session roles —
intake (idea files + co-spec drafts, batched) and driving — under a one-writer rule for the shared
surfaces enforced at `/wrap-up` by `scripts/check-queue-status.sh`; see `examples/ideas/README.md`.
Built so far, in `.claude/agents/`: **`run-summarizer`** (role 5 —
digests one run into a fixed-format page, or merges several trial reports into one comparison
table), **`red-preparer`** (role 4 — appends a *Prepared for ruling* block to a queued DQ:
story, precedents, per-option costs, the user-only questions, propagation map), and a role the
list below did not have, **`option-trialist`** (tries one option of a queued DQ in a throwaway
worktree and reports evidence). Not built: the co-spec proposer / reviewer (roles 1–2) —
they pay off only once B's app list exists. First use: the DQ-66 pilot (`notes/trials/dq-66/`).
The original sketch follows.

Today an example run is: the user and the session co-specify by hand, the `wizard-interviewer`
subagent runs the flow under block-on-Red, and the user reads the raw run output plus the
decisions queue. The idea is to staff more of that pipeline with purpose-built agents, keeping
the user at the two points that genuinely need them (ratifying intent, ratifying Reds):

1. **Co-spec proposer** — drafts a co-spec proposal for a candidate app (intent, factors
   isolated, expected posture) for the user to react to, instead of building it up in
   conversation from scratch.
2. **Co-spec reviewer** — an independent agent that reviews a proposed co-spec before a run:
   is the isolation clean, is the expected Red actually forced, does it duplicate coverage.
3. **Wizard-interviewer** — kept as-is (the block-on-Red runner).
4. **Red-unblocking assistant** — when a run queues a Red, this agent prepares the decision
   for the user: gathers the context, lays out the options with honest trade-offs, checks
   precedents in `decisions.md`. It **prepares** the ratification; it never makes it — the
   block-on-Red guardrail stands.
5. **Run summarizer** — digests a completed run (what was authored, what was ticked, what
   blocked and why) into a short summary so the user can review the summary alone and only
   drop into the raw artifacts when something looks off.

Why: runs are becoming routine while the user's attention is the bottleneck. Where it lives:
`.claude/agents/` next to `wizard-interviewer.md`. A natural first slice would be the
summarizer (lowest risk — purely additive, reads only).

## B. The app-list phase: from gap-filling to field-testing — `idea` (leading candidate for the next major phase)

**Blocked on:** the first idea files landing in `examples/ideas/` (folder + `TEMPLATE.md` + process note created 2026-08-29; #22 completed 2026-08-28 — the driver gate is open).

The example slate so far was **coverage-driven**: each app was designed to force a known gap.
That method is essentially spent — the axes are covered and even the unexercised-schema tail
(procedure `output`) is small. The next phase inverts the direction: take the
user's **long-standing list of real app ideas** (accumulated over years, outside this repo) and
run them through the system as found, to:

1. **Test completeness** of the schema + templates against apps *not* designed to fit them —
   does the vocabulary hold when the input wasn't chosen to exercise it?
2. **Accumulate a missing-primitives list** — framework primitive components that real apps
   need and the framework doesn't have yet; a standing ledger, probably its own note once it
   starts filling.
3. **Test real-life fit** beyond completeness — how well the system serves actual user needs:
   where specs feel forced, where the flow asks the wrong questions, where the honest answer
   is "this app doesn't fit" (the T0 fit test getting real exercise).

Input needed before this can start: **the list itself** — bring it (or a first tranche of it)
into the repo. **Where and how (agreed 2026-08-29):** one file per idea in `examples/ideas/`, cleaned
up under `TEMPLATE.md`'s product-language headings with the raw note pasted verbatim at the bottom;
the session drafts a thin co-spec from it (proposal-with-alternative style, as #23), the user
corrects in one reply, and it runs — see `examples/ideas/README.md`. Expect a different rhythm from the slate: many apps, shallower per-app ceremony,
and the pipeline agents from item A are what would make the volume tractable — A and B fit
together.

## C. App Wizard product directions

### C1. CSS design frameworks for generated apps — `active` (see `notes/triage.md` F20)

**Blocked on:** nothing.

Part (a): today built apps use daisyUI's ready-made stylesheet, no Tailwind build (build log
entry 61). Ruled 2026-12-17 to replace it (triage F20): Basecoat, shadcn's look in plain HTML and
CSS (D1), with a design-token file as the master copy of an app's look (D7). Part (b), a theme
picker offering only themes that pass a contrast check, is part of triage F20.

Two-part question: **(a)** can the framework's primitive components adopt an existing CSS
design framework (Bootstrap; Material Design; whatever is currently strong) rather than
bespoke styling — and **(b)** if so, can the choice of design framework be a **user-facing
selection, possibly at generation time**, so a builder picks the look of their generated app
from supported options? The design framework is Basecoat for every app (D1), chosen at
generation; the AppSpec names an app's theme in an optional field (ruled 2026-12-17, triage
F20).

### C2. Architecture: separation of parts (microservices?) — `idea`

**Blocked on:** a first-principles exploration session with the user; no code prerequisite.

Motivating concern, in the user's words: as the App Wizard grows, it gets harder for a human
to parse what it's doing. The exploration is whether the answer is **clear internal
separation** (modules with hard boundaries) or genuinely **distributed pieces**
(microservices) — with an honest prior that separation may be enough and microservices may be
overkill. One concrete candidate where a service pattern might earn its keep: **search** —
looking up existing data types and components (the network-published lexicons and Inlay
components the schema already references). Status note: largely unexplored; the user flags
architecture of large projects as outside his expertise, so this item wants a
first-principles exploration session, not a quick answer.

### C3. A step-by-step App Wizard rebuild tool — `idea`

**Blocked on:** C4 reaching parity, so there is a working implementation to derive the rebuild steps from.

Can a tool be built **from these appspec-design docs** (schema + wizard-flow + decisions) that
rebuilds the App Wizard step by step? I.e. the docs stop being only design artifacts and
become the **source** the new wizard is constructed from — each flow template and schema
construct mapping to an implementation step. Related to C4 but distinct: C3 is about a
guided/incremental rebuild process; C4 is about getting a working implementation directly.

### C4. Implement the new wizard from the current schema + templates, and close the loop — `active` (see `builder/README.md`; step 1/5 — types — done 2026-07-08; code in the sibling `../appspec-wizard` repo as of 2026-07-11)

**Blocked on:** nothing — step 4 completed 2026-08-28 (#22 emitted through the driver); step 5
(the browser UI) is being specified with the user in `builder/ui-spec.md` (begun 2026-09-12);
tasks are drafted from its settled sections only.

**Tasks:** `archive/tasks/08-validity-and-name-rule-in-the-documents.md` (done), `archive/tasks/09-engine-refusal-records-and-name-rule.md` (done), `archive/tasks/17-engine-validator.md` (done), `archive/tasks/18-engine-answer-checks.md` (done), `archive/tasks/10-holes-in-the-schema.md` (done), `archive/tasks/11-engine-holes-as-records.md` (done), `archive/tasks/12-engine-gives-a-new-answer-its-id.md` (done), `archive/tasks/13-ui-setup.md` (done), `archive/tasks/14-browser-session-over-the-engine.md` (done), `archive/tasks/15-first-path-three-questions-to-an-answer-card.md` (done), `archive/tasks/19-first-three-questions-words-in-the-flow.md` (done), `archive/tasks/20-engine-first-three-questions-words.md` (done), `archive/tasks/22-engine-one-list-of-choices.md` (done), `archive/tasks/23-engine-refusals-say-where.md` (done), `archive/tasks/25-engine-failure-record-says-engine.md` (done)

**What the flow, the schema and the engine must gain from § 3's rulings** (opened 2026-11-07;
worked in the order § 5 item 10 rules: items 8 and 2 before the first path, each other item
ahead of the build step that first uses it, the documents before the engine each time):

- § 3 item 2 (2026-11-07): the engine's holes become records naming the item and what is
  missing, not prose strings.
- § 3 item 3 (2026-11-07): the engine gains one public door that takes the document as it now
  stands, validates it, drops in-flight session state naming a gone item, and runs the sweep;
  the sweep made public; the forgetting rule, an edit clears the ledger entries for the edited
  item, a deletion those of the items that pointed at it; the deletion as an engine operation
  with § 1 item 18's two cascade rules and a preview that returns the new holes; the incomplete
  list widened to the gate's three cases and § 1 item 18's dangling cases; the advanced panel's
  apply as a by-id diff into edits and deletions. `notes/wizard-flow.md`: the resync and the
  forgetting rule under *Two layers*; the dangling cases and the remove-or-fix-by-hand card at
  T19. `schema/v0.md`: a working document may carry a reference to a deleted item; the finished
  AppSpec may not.
- § 3 item 5 (2026-11-07): the saved record's shape, the document under one field and the
  engine's bookkeeping under another, with a schema version number from the first version; the
  engine's load upgrades an earlier version's document step by step, mapping what it can and
  leaving the rest for the incomplete list. `schema/v0.md`: the version number.
- § 3 item 6 (2026-11-07): T12's composite definition arrives inside the answer payload, handed
  in by the UI, in place of the fixture stub. `notes/wizard-flow.md`: the T12 note.
- § 3 item 7 (2026-11-07): emit takes the description with the author; the working record
  gains the last generated AppSpec, the deployed address and the time, written on a successful
  build.
- § 3 item 8 (2026-11-08): the engine gains one whole-document validator, hand-written against
  `schema/v0.md`, run after every answer and at the document door, accepting dangling
  references; per-template checks on an answer's values, run before the template writes;
  refusals as records with a path and a sentence; the name rule exported as one pure function,
  two names the same after folding (trim, lowercase, letters and digits only) within one kind,
  and a duplicate adoption refused; the carried collision functions reworked, renames dropped,
  the proposal kept, the case helpers as the folding. `notes/wizard-flow.md`: the duplicate
  sentence at T1, T8, T9 and T20; the proposed default at T6's already-on-network branch.
- § 3 item 8, the ids amendment (2026-11-24): the engine makes a new item's id when the answer
  carries none, the kind's letters and one more than the highest number in use, counting ids
  and references across the document and the session ledger; it refuses a supplied id that
  already appears as an id or a reference. The schema states the rule and the letters of each
  kind; the flow doc says once, under *Template structure*, that a new item's id may be left
  out. The documents are done (2026-11-24); task 12 drafts the engine half for every kind.
- § 3 item 8, the DQ-72 amendment (2026-11-24): the validator leaves out what is only missing;
  the engine reports three more holes, a component with no realization, an `enum` field with no
  values, and an `object-list` field with no fields (tasks 10 and 11, drafts). The documents
  are done (2026-11-24).
- Seven more holes (ruled 2026-11-25), fourteen in all: the engine reports a component of the
  open kind with no `acceptedAsTerminal`, a `do-data` or `read` requirement with no data
  attached and no implicit mark, a data type with no fields, an `"ask-user"` data type with
  no review set up, a `checklist` with no `componentConfig`, a view with no components, and
  an empty `answers` (tasks 10 and 11, drafts).
- A checklist's setting (ruled 2026-11-25): `labelField`, `checkedField`, and for an `enum`
  field `checkedValue` and `uncheckedValue`; § Validity rules 108 to 111. The engine's
  fixtures and tests: task 21, done 2026-11-26; the checks come with tasks 17 and 18. Owed: the card
  that asks for these picks is not drawn in `builder/ui-spec.md`; and which value means
  removed on a checklist whose field has no `tombstoneValue` (#20) is not ruled.
- No skip on three questions (ruled 2026-11-25): T13, T16 after the whose-records answer, and
  T11's input-to-read question. No task yet. Owed: scenario "Who answers" of
  `mockups/ui-09-question-cards.html` draws the shared Skip button.
- One skip for every card (ruled 2026-11-28): the engine takes a skip as a step of its own,
  writes nothing, marks the question asked, and queues what the template names after a skip;
  T6's `skip` choice is retired, T6 naming T15. T0 and T9-external-id go on accepting an empty
  answer. The engine refuses a skip on the three questions above when they follow the earlier
  answer (2026-11-28, third). No task yet: an engine task.
- Eight questions list phrases with no value (ruled 2026-11-27, DQ-78): T3, T8, T9-enum, T10,
  T11, T13, T15 and T16. Their answers are checked for their parts being there and no more.
  Owed with each one's card: its choices, each with the piece of the answer it settles, and
  the check that reads them. No task yet. T3's card and choices ruled as drawn (2026-11-27,
  tenth); owed: its words into `notes/wizard-flow.md`, then the engine's T3.
- § 3 item 8, the DQ-73 amendment (2026-11-24): `schema/v0.md` § Validity was read against
  `## Shape` again and every condition found is listed, under a new heading where it fits none
  of the six, each placed as wrong or only missing (DQ-72) (done 2026-11-25; the engine's
  validator holds the list, task 17). `## Shape`
  states the two conditions ruled with it (done 2026-11-24). A data type's `origin` may sit on
  a type adopted from a published lexicon, so the flow needs a rule for when T17's question,
  "Where do this type's records come from?", is asked of such a type; today it is asked only
  of a type the app defines, and of an adopted type the app only reads it makes no sense. T14
  and T17 offer no choice that adds a field to an adopted type. No task drafted yet.
- The wizard's own field names (ruled 2026-11-25): on a data type the app defines, a field
  the person names is refused when it folds to `id`, `importedFrom` or `userEdited`; the
  engine refuses it. The flow doc says so at T9 and the rename itself is done in both repos
  (2026-11-25). No task drafted yet for the engine's refusal.
- § 3 item 9 (2026-11-08): the environment switch loses its three production overrides, every
  value derived from the page's origin, and its carried test its override cases; the page
  routes the root, `/build`, `/build/<key>` and `/@handle`, the worker's fallback handing it
  every unknown path; a signed-in person's working record is written when the builder opens;
  `/build/<key>` with no record shows the not-found page, and with a record that cannot be
  read the page with its reason; for a person not signed in, the sign-in card, the address
  tried again after sign-in (2026-11-22).
  `schema/v0.md`: a validity section listing what the working bar holds, and the name rule.
- § 6 item 15 (2026-11-17, amended 2026-11-18): a new data type made by a person not signed
  in is named `place.starting.<random string>.unpublished.<name>`, the random part sixteen
  lowercase letters and digits, the first a letter, drawn once in the browser and kept in
  the document; such a type is not published at Generate; after sign-in
  it is renamed from the handle and published at the next Generate. The flow, the schema's
  name rule and the engine's naming of a new type hold none of this.
- § 1 item 18 and § 3 item 3 (2026-11-22): the engine's incomplete list gains an entry for an
  answer not yet made a requirement or left as a note, whether never asked about or left so
  by a deletion; an answer left as a note has none. The preview of a deletion returns it, so
  the confirm can name it. `notes/wizard-flow.md`: the same entry at T19.
- § 1 item 17 and § 3 item 3 (2026-11-23): the preview that returns the new holes takes a
  changed item as well as a deletion; the incomplete list gains an entry for a list sorted
  by, filtered by or started from a field that is gone; a field renamed in the data type's
  form is renamed in every read that names it. `notes/wizard-flow.md`: the same entry at T19.

**The second path step's cards** (reach ruled 2026-11-27, `builder/ui-spec.md` § 5 item 6
point 3). Each card is settled in turn, its words, its choices and its drawing in
`mockups/ui-09-question-cards.html`; then the three engine gaps below are ruled; then the tasks
are drafted, the words into the flow, the engine, the UI. In the order a person meets them,
with what each lacks (drawn: a scenario of `ui-09`; choices: owed under DQ-78):

1. Sort the answer (T3) — done 2026-11-27, scenario H.
2. Keep as one or break into pieces (T3.5) — done 2026-11-27, scenario I.
3. What the person does, the action and its object (T4) — done 2026-09-20, scenario D
   (accepted as drawn with C to F); its question reworded 2026-11-27, thirteenth.
4. What the app shows (T5) — done 2026-11-27, scenario J; neither card is asked of a piece.
5. Attach a data type, and "another thing?" when asked again (T6) — done 2026-11-28, scenario K.
   Owed to the engine: a type already attached is not offered again. Skip for now is the
   shared skip (2026-11-28, second). Next: several or one (T7).
6. Adopt a type already on the network (T6) — drawn, scenario C.
7. Several or one (T7) — not drawn.
8. Has a name, and its name (T8) — not drawn; choices owed.
9. Add a field, its name, kind, which type and whether required (T9) — drawn, scenario E.
10. A list of choices, its values and its removed value (T9-enum) — not drawn; choices owed.
11. A file, uploaded or a link (T9-media) — not drawn.
12. A list of items (T9-object) — not drawn.
13. An outside catalog (T9-external-id) — not drawn.
14. Where the type's records come from (T17) — not drawn.
15. The review of changed records (T18) — not drawn.
16. Whose records a read shows (T6's follow-up) — drawn, scenario A step 1.
17. A listed set of people (T13) — not drawn; choices owed.
18. A read of the network, or worked out (T16) — the network read drawn, scenario A; worked
    out not drawn; choices owed.
19. How two records are told to be the same thing (T14) — not drawn.

The engine gaps the path meets: a new type made by a person not signed in, named
`place.starting.<random>.unpublished.<name>` (§ 6 item 15, below), held by none of the flow,
schema and engine; the refusal of a field named `id`, `importedFrom` or `userEdited`, ruled
with no task; and when T17 is asked of an adopted type (the DQ-73 entry below).

Use `schema/v0.md` + `notes/wizard-flow.md` **as-is** to build a working implementation of the
redesigned App Wizard, then run **new** example apps through the real implementation and feed
what breaks or chafes back into the schema and templates. This would change the design method
itself: from hand-simulated runs (the wizard-interviewer acting out the flow) to a live
implementation generating real evidence. Natural sequencing question to settle when this is
picked up: does B (app-list field-testing) run before this, through the simulated flow — or
through this implementation once it exists?

### C5. A component interface description ("component contract") + pluggable component sources — `idea` (see `notes/triage.md` F20 and `notes/component-builder.md`)

**Blocked on:** nothing for further research; any construct change needs a forcing example (a Red), which needs a co-spec agreed with the user.

Today the builder adopts a component through exactly two registers (DQ-7; DQ-35 collapsed the
rest): the closed-top framework primitives (`componentType` — the wizard knows each one's derived
render and config needs innately) and the open community register (`inlayComponentRef`, an AT-URI
to a published Inlay component — opaque to the validator). The only adoption-time *checking* that
exists is DQ-49's slot-contract enforcement ladder: a fill is checked against the referenced
definition's **self-declared shape** when present, else the builder confirms the fit by hand.

The idea: generalize that into a **standard interface description every adoptable component
carries** (or is wrapped in), uniform across sources, stating (a) which rendering pattern(s) it
realizes; (b) what data shapes it accepts — its bindings contract; (c) what config/inputs it
needs (slots, field→role maps like `componentConfig`); (d) what the generator must hand it at
generation time (bound user data, parameters). With that, the builder can pull in a component
from *any* source, check pattern-fit and data-fit at adoption, and the generation step knows
mechanically what to feed it. For first-party primitives this makes today's implicit contract
explicit; for Inlay refs it extends DQ-49's self-declared-shape mechanism from slot fills to the
component's whole interface.

**Division of labor (agreed 2026-09-17): components render, the app fetches and acts.**

The question this answers: when a component shows a list of records, who calls the data layer to
get them? Today the answer differs by component kind. The inherited builder's checklist module
makes its own calls — its generated code lists the records, loops over them, and adds or deletes
through the app's API, with the collection name and store wiring baked in by the generator. An
Inlay component does not: its body is a template that reads fields off a record by path, and the
generator emits a per-component bind function that loads the records through the app's own
API and store and hands them to the template. The checklist is the odd one out.

The ruling makes the Inlay arrangement the rule for every component, from any source:

- **A component receives records; it never fetches them.** The app knows from the spec which
  read the component binds, runs that read, and hands over the loaded array. The component's job
  starts at "here are the records, render them." Looping over records to make one row each is
  rendering and stays inside the component; the call that obtained the records moves out.
- **A component receives actions; it never writes for itself.** A form needs something to call on
  submit; a list with delete buttons needs a delete. The component names the actions it needs
  (`remove` taking one record, `submit` taking a draft, `query` taking parameters) and the app
  supplies each as a function built from the spec (create a record of the bound type, delete
  one, run this read with these parameters). A declarative Inlay-style component exposes the same
  actions as named events, since a template cannot hold a function; the generator wires each to
  the same app function. Inlay components are read-only today, so this part is our addition.
- **Why: a component that makes its own calls can only come from this framework.** To fetch, its
  code must contain the actual call — which client, which collection, how the session is
  obtained, what the response looks like. Those details belong to the app, so a component written
  elsewhere cannot contain them. A component that only receives records and action functions can
  come from anywhere, and the wizard can check at adoption whether the app can supply what it
  asks for.
- **What the contract therefore declares:** beside data shape (b) and config (c), the actions the
  component needs. Fit is checked like data fit: an action must map to something the spec
  grants, so a `remove` on a type the app only reads is a mismatch. Inlay's `view.accepts`
  already covers the data-shape half at the record-type level, because both sides speak
  lexicon-typed records and no translation is needed.
- **Refused: a component that asks for a raw method such as `fetch`.** The app cannot know what
  it does with it, so it can neither check nor supply it honestly. The builder's only route is
  the open realization, accepted explicitly.
- **"The app fetches" does not mean every app gets the whole runtime.** The spec lists the reads,
  writes, and realizations, so the generator hands over only the matching pieces: a read-only
  app gets no write path, an app with no Inlay refs gets no hydration. Whether that is a
  tree-shaken package import or modules emitted per app is a generator packaging choice,
  deferred with the rest of the generator (out of C4's first version).

**Sub-part — pluggable component sources:** replaced by F20. People's components are our own
record type, `place.starting.component`, found through our own library; Inlay components are
not searched or offered (ruled 2026-12-17, decisions.md).

Boundaries and neighbors: **C1** is adjacent, not overlapping — C1 is the look layer, this is
the interface layer; both must hold the design-is-extruded line (a contract ranges over declared
facts, never rendered output — the DQ-49 posture). **C2**'s search-service candidate is the
infrastructure face of the sources sub-part. **D** is the data-side analog (bounding what can
honestly be consumed). **B**'s missing-primitives ledger would be a natural client of the
contract vocabulary.

**What real Inlay records contain (verified live 2026-08-14).** An Inlay component is an
`at.inlay.component` record in its author's repo; the public `atproto-app-builder` repo already
has a working discovery layer (`.specs/done/inlay-component-discovery.md`,
`src/inlay/discovery.ts`) that lists them from a **hardcoded two-author registry** — Inlay has no
public query API, so network-wide search would need a firehose-indexing service or a grown author
list. A live pull of all 20 records from both authors showed: a **`body`** (usually a declarative
template tree whose `at.inlay.Binding` nodes read record fields by path; some point at external
code, which the old wizard filters out); **`view.accepts`** — a declared list of the record
collections the component can display, present on nearly every record and already parsed by the
old wizard for compatibility filtering — i.e. **part (b) of the contract exists in the wild** at
the record-type level; **`imports`**; and a `description` (1 of 20). **Still unobserved** (our
addition if pursued): a rendering-pattern/role declaration (a), any config/slot declaration (c)
— no slot contract seen, so DQ-49's self-declared shape remains a posit — and a generation-time
hand-off list (d). Field-level acceptance could be *derived* by walking a template's binding
paths even where undeclared. Caveat: a 20-record sample, mostly one author's Bluesky widgets.

### C6. Private per-user data via atproto Spaces — first slice: a private light/dark preference — `idea` (captured 2026-08-23)

**Blocked on:** a co-spec agreed with the user for the forcing example (step 1); a draft to react to is runnable now. Steps 2–5 are engineering against the documented API and do not wait on DQ-66.

**Strategy ruling (2026-11-17).** The business strategy relies on Spaces for all private data: the
wizard builds no private storage of its own, and apps that need private records wait until Spaces
ships. Recorded in `~/.claude/plans/wizard-strategy/app-wizard-positioning.md`, "Private data waits
for Spaces."

**The feature.** A logged-in user of a generated app sets a preference (light or dark mode — the modes
themselves need not be implemented; the preference is the proof of concept) and that one value is
**kept secret** while everything else the app stores stays public and works as today. The secret lives
in an atproto **Space** — the new (alpha, Aug 2026) permissioned-data feature: an access-control fence
around records, kept as a separate small repo on the user's own PDS beside their public repo. Protocol
research, sources, API shapes, verified facts, and open risks are in **`notes/atproto-spaces.md`**;
read that first when picking this up or when a general Spaces question comes up.

**The question that gated this, answered.** Can one atproto login do CRUD in both the public PDS repo
and a private Space? **Yes, by design**: Spaces use the same DID, signing key, and PDS as the public
repo (spec: "tied to the same DID and signing key as its public atproto identity"). The separate
`*.spaces-alpha.bsky.network` account exists only because the alpha runs on a throwaway hosted PDS that
`bsky.social` doesn't match yet. Test with the throwaway account; never migrate a real one there.

**Where it lands in the design, not just the code.** This is the mechanism for the construct DQ-36
(2026-06-22) deliberately left unforced: DQ-36 ruled that a view's *audience* is emergent (owner-view vs
visitor-view falls out of topology + requirement actor) and reserved "a declared visibility construct
for the unforced private-*read* case, if an app ever needs it." A private preference is exactly that
case — owner-only *readable* data. So the honest route in this repo's method is to **force it with an
example**: co-spec a tiny app whose intent requires a secret per-user value, run it under block-on-Red,
and let the Red that surfaces decide the construct. Expected shape of the ruling (a lean, not a
decision): a per-data-type posture rather than per-field or per-view — a data type declared
`private`/owner-only, which the framework realizes as a personal Space (authority = the user's own DID,
`skey = self`) and which the generator writes and reads through `com.atproto.space.*` instead of
`com.atproto.repo.*`. Mixed public/private *fields* in one record type should be rejected or split
at the schema level, since a Space is a whole-record boundary. Whether `private` is a `know`/`do`
requirement attribute, a data-type attribute, or both is for the Red to settle.

**Implementation steps for the new wizard** (`../appspec-wizard`; sequenced so each is checkable alone):

1. **Force the construct.** Co-spec the example ("private theme preference": one public data type as
   control, one owner-only preference type), queue it in `examples/queue.md`, run it. Ratify the Red;
   apply to `schema/v0.md` (data-type posture + the lexicon it compiles to) and `notes/wizard-flow.md`
   (where the posture is elicited — likely at data-type classification, DQ-19's neighborhood — and the
   DQ-36 note that currently says "unforced" gets replaced).
2. **Compile target.** The generator must emit, for a private type: a **space type declaration**
   lexicon (`"type": "space"`, `key: literal:self`, `collections: [<the private collection>]`,
   `title` for the consent screen) alongside the record lexicon; and the app's OAuth scope gains
   `space:<spaceType>?manage=create` (authority defaults to the user's own DID). Lexicon publishing
   (`_lexicon` DNS TXT → DID, plus `com.atproto.lexicon.schema` records) is needed for sign-in
   itself: a server with Spaces refuses the whole sign-in when it cannot look the declaration up,
   a collection named or not (tested 2026-11-21). It is the same publishing the wizard's public
   lexicons already need. For a private type whose name carries the `unpublished` marker, which
   a person not signed in gets, the generator emits no declaration and no `space:` scope, and
   the app shows its private features as unavailable with a reason of their own
   (`builder/ui-spec.md` § 6 item 15, 2026-11-21). The publish step ends only when the
   declaration can be found: a server that looks before then remembers the miss for as long as
   the name's domain allows, 30 minutes on thelexfiles.com (§ 6 item 22, measured 2026-11-21).
3. **Runtime calls in generated apps.** First the app reads the list of permissions the server
   reports having given: a server without Spaces drops the `space:` scope without an error, so its
   absence from the list is how the app knows to show the private features as unavailable, and it
   sends no request to a Space route to find out (`builder/ui-spec.md` § 6 item 22, 2026-11-19).
   A sign-in that comes back from the server's window refused with `invalid_scope`, after the
   request itself was accepted, means the server could not find the declaration: the app asks
   again without the `space:` scope and goes on as with a server that dropped it (§ 6 item 22,
   2026-11-21).
   With the permission given, on first use `com.atproto.space.createSpace({ spaceType,
   skey: 'self', policy: com.atproto.personalspace.policy })`; then `com.atproto.space.putRecord` /
   `getRecord` with `space = at://<did>/space/<type>/self`, `repo = <did>`, `rkey = 'self'`. The
   user's own data needs only the OAuth token — no delegation-token / space-credential dance.
4. **SDK pin.** Use the `alpha` dist-tag snapshots of `@atproto/lex-client` (what Bulletin calls the
   Space routes with) and `@atproto/oauth-client-browser`, pinned to one timestamp.
5. **Prove secrecy.** Fetch the preference record unauthenticated and via public `com.atproto.repo.*`;
   both must miss, while the control type's public records still resolve as today.
6. **Then widen.** Only after the one-value case works: private types with many records, blobs in
   Spaces (`uploadBlob` + reference), and — a separate, bigger idea — shared Spaces (authority = a
   dedicated DID, member lists, the credential chain), which is where communities/groups would go.

**Prerequisites and blockers.** Runs only against the alpha PDS until `bsky.social` ships Spaces
(announcement: "goal of launching later this year"). Do the untested risks in
`notes/atproto-spaces.md` first: alpha SDK breakage, and the alpha PDS running a different cut of
the branch. The old wizard's silent
scope fallback to `transition:generic` is a trap to avoid reproducing. A server without Spaces does not
refuse a `space:` scope, it drops it, so the loud failure is the app's to make from the list it reads.

**Neighbors.** DQ-36 (the reserved construct); DQ-19 (existing-lexicon adoption — a private *existing*
type is a further question); D (the lexicon-coverage audit should gain a row for the `space` lexicon
type); C4 (the implementation this targets).

### C7. Identity annotations on fields — `idea` (direction agreed 2026-08-24; set aside for a future session)

**Blocked on:** a forcing example — the natural one is an additive iteration on #22 (complete
as of 2026-08-28), co-specified with the user when he opens this direction.

Background: shared catalogs built across many PDSs (app #22's movies/books/etc.) have a
deduplication problem with nowhere for consensus to live — no central place can rule that two
records mean the same real-world thing. The practical mitigation is ids from **public reference
databases** (TMDB, MusicBrainz, ISBN, Open Library, Wikidata): two records carrying the same
authority id are provably the same thing, so grouping becomes exact match instead of fuzzy text.
App #22 now carries such ids, but only as ordinary optional text fields — the schema cannot tell
`tmdbId` apart from any other string.

The idea (hypothetical — no such construct exists in `schema/v0.md`): a **field-level annotation
marking a field as an external identifier with a named authority** — e.g. a field is not just
`text` but "identifier, authority: wikidata / isbn / tmdb / musicbrainz / open-library-work".
That is purely a data-shape statement, at AppSpec's altitude. What it buys: records whose fields
are annotated stay forever linkable (any later reader, aggregator, or app iteration can group by
exact id); free-text-only records stay forever fuzzy. A useful sub-distinction the vocabulary
would want: **work-level vs edition-level** ids (an ISBN names one edition of a book; an Open
Library Work ID groups all its editions — the library world's FRBR distinction).

Neighbors and method: DQ-22 (canonical/external place id) and DQ-25 (external-catalog media id)
both surfaced exactly this identity-across-repos option during the slate; D's lexicon audit would
ask what the annotation compiles to in a lexicon. Per the repo's method this gets **forced by an
example** — a Red at field-typing — rather than designed in the abstract; a future additive
iteration on #22 is a natural forcing app. (A third companion idea from the same 2026-08-24
discussion — declaring external *service* dependencies in the spec — was considered and set
aside entirely: a higher-level app-building concept the current system handles as well as it
needs to.)

### C8. Capture-time lookup as a flow concept — `idea` (low priority, captured 2026-08-24)

**Blocked on:** C7 existing first.

"Search the external authority before creating a thing": when a data type carries an external
identifier (C7), the creation flow could offer a lookup against that authority's database —
find the book on Open Library, and the id (and maybe title/author) fills itself in. Same shape
as the search-the-catalog-first soft defense against duplicates (#22 decision 5), pointed at a
second, external catalog. The open question is altitude: is this an affordance the wizard flow
can elicit and the spec declare, or implementation detail beneath the spec (generation-layer
polish)? Depends on C7 existing first; #22's pressure point 3 (whether "searchable list" is
even expressible) is the in-catalog cousin of the same question.

### C9. View layout: a tree of rows and columns — `idea` (captured 2026-09-15, out of the wireframe round)

**Blocked on:** nothing for the AppSpec shape; the UI look is ruled (`builder/ui-spec.md` § 1 round
five, item 6; drawn in `mockups/ui-03-wireframes.html` layout D).

**Required before the first release** (`builder/ui-spec.md` § 4 item 2, 2026-11-09).

**When** (`builder/ui-spec.md` § 5 item 6, 2026-11-11): specified with the user and built into the
schema and engine while the builder's question path is built, before the step that draws the view.

Today a view is an ordered list of components (`views[].componentIds`), which the generator can
only stack top to bottom. The wireframes showed the gap at once: the drawn view needs rows and
columns. Ruled 2026-09-15: a view is a **tree** — a container holds rows, a row holds columns, a
column holds rows again — the model page builders (WordPress Columns, Notion, Elementor) use,
not a cell grid with spans. Each leaf slot holds at most one component; a component sits in at
most one slot per view. A column spanning several rows is expressed by wrapping those rows in a
two-column row, so spans never need recording. Ruled 2026-09-16: a view holds **three trees, one
per screen mode** (desktop, tablet, mobile), edited separately unless the UI's lock band ties
sizes together; whether the AppSpec stores three full trees or one tree plus per-mode differences
is open here, and the lock is UI state, not AppSpec.

What this needs, none of it in the mockups: (1) the AppSpec records the tree and which component
fills which leaf, in a form that stays neutral about CSS grid versus flexbox versus anything else,
so the generator may lay it out any legal way; (2) the manual workflow's editing — drag a
component tile into a slot, reorder inside a view, move across views, the "+ col" ghost-and-drag
and the "+ row" line (gestures ruled in the UI spec), and removing a slot (ruled 2026-09-16, drawn in
`mockups/ui-04-layout-d.html`: a hover ×, an inline confirm when the slot holds anything, rows
normalized afterwards); (3) whether the dialog workflow ever asks
about layout, or leaves every view stacked and layout to the manual workflow — ruled: the latter
for the first version; (4) the generator's translation of the tree into markup and CSS, which is
where C1 (CSS frameworks) meets it.

Ruled 2026-11-16 (`builder/ui-spec.md` § 7 item 3 point 5, item 4 point 5): the personal page's
dashboard and public page each lay out their panes with the same rows and columns, so this
item's specification also settles, for both: where a newly placed app lands, the order the
phone's one column takes, whether a page keeps a layout for each screen size, the arranging
gestures, and the form the arrangement record stores (C11's list).

### C10. Device modes when looking at a view — `idea` (captured 2026-09-15)

**Blocked on:** C9 for anything beyond a fixed-width preview.

**Required before the first release** (`builder/ui-spec.md` § 4 item 2, 2026-11-09).

**When** (`builder/ui-spec.md` § 5 item 6, 2026-11-11): with C9.

The view lane shows one view at a time (ruled 2026-09-15, see the UI spec). A three-way toggle
above it — desktop, tablet, mobile — shows the view at that width, with default breakpoints for
the first version. Tablet is the default. The components column keeps its full width in every
mode (ruled 2026-09-16; the earlier strip is dropped). Each view has its own layout per mode
(ruled 2026-09-16; the trees are C9's), so the toggle also picks which layout the manual workflow
edits. A lock icon beside the toggle draws a band around the three sizes and makes a layout edit
at one size apply to the others in the band; the band's edges drag in to two sizes (desktop and
tablet, or tablet and mobile) and back out, and the icon turns the lock off; the lock starts off
(ruled 2026-09-16). Left open here: what the default breakpoints are, and whether the generated app's
own breakpoints should follow the same defaults so the preview is honest. Ruled 2026-11-17 (UI
spec § 6 item 14): the three layouts of a new view start identical, the same stack in the same
order, so whichever form C9 stores, a new view's three trees are equal.
Ruled 2026-10-14 (UI spec § 7 item 14 point 2): an app on the personal page lays itself out by
its pane's width, never by the device, so the toggle's widths are also what a pane shows. The
wizard's own line is 1024px (§ 7 item 19, 2026-10-30) and is not the apps'; with three panes
side by side every pane is phone-width at any window width, about 380, 220 and 280px at 1024 and
460, 265 and 335 at 1280, which is the basis for the default breakpoints left open here.

### C11. The personal page: the home of a signed-in person, where their apps run — `active` (planned as the deploy experiment's stage 5; see `notes/triage.md` F7) (captured 2026-09-23; reshaped 2026-09-27; folds in the combine-apps direction captured 2026-09-17 out of the landing-page ruling)

**Blocked on:** C4 step 5 (the browser UI), which the page ships with, in the same version as the
builder (the user, 2026-09-28); C9 for the layout of the
panes on both pages; the read-side runtime (`big-picture.md` § 4.9) and the hosting offering (§ 4.10) for
anything past static apps; C6 for private data on the page.

After signing in a person lands on their personal page, and the builder is a tool opened from it
for one app at a time (the user's ruling, 2026-09-27; the screens are `builder/ui-spec.md` § 7).
The page has two arrangements of working apps, composed by the person from one pool, their own
built apps and apps collected from the library: a *dashboard*, seen only by them, signed in, where
every app runs in full and writes their repo; and a *public page*, at an address of its own, seen
by anyone, where every app runs in viewer mode, no session, reads only, the owner as subject,
showing the owner's public records live from the PDS. One app can sit on both, editable on the
dashboard and read-only in public. Two or three apps side by side in panes, the desktop-shaped
page the landing page's ring already pictures (`mockups/ui-06-landing.html`), is what an
arrangement is; there is no separate combined page. The gallery (`ui-spec.md` § 1 item 3) is the
interim home and becomes the page's arrange mode, where a person picks apps from the pool and
places them, once the page is built.

The library (strategy: the hybrid library ruled 2026-05-09; `big-picture.md` § 4.9) already lets
people adopt components and AppSpec documents to build from. The page adds one more step: a
person can *collect* an app from the library and use it as is, without building or deploying
anything.

How it runs, as far as settled. The page is the runtime. Each app on it is the same static bundle
a deployed app is, served from a path under the wizard's origin, and told by the page who it runs
for: a session on the dashboard, a supplied subject on the public page. So one bundle serves three
cases, deployed under its author, on a collector's dashboard under their session, and on a public
page for whichever owner the page names, and a bundle never carries a DID of its own (2026-09-27;
the mechanism by which the page hands the subject to the app is open, § 7 item 5). Apps hosted
elsewhere cannot join the page: an atproto OAuth token is bound to one client id and the session
lives in that origin's storage, so a page cannot sign a person into an app on another domain, and
an iframe would sign in separately under partitioned storage. CORS is not the obstacle; every
browser app already calls the PDS cross-origin. Hosting cost is storage and bandwidth for static
bundles, near zero; the data lives on the person's PDS, and a public page reads it without any
server of the wizard's. The costly parts are the ones § 4.9 and § 4.10 already hold open:
appview-style reads and private hosting. Ruled 2026-09-23: both kinds of app, those that need
only the person's own and public records and those that need a gathering service behind them,
are free on the personal page, unless a large cost accrues (the cost-economics reassess triggers
in the strategy doc apply).

Private data on the page means, today, only "not placed on the public page": every record in a
public repo is readable by anyone. The direction is C6's, a data type declared private living in
a Space; whether the page is built as if Spaces will be adopted, behind a disclaimer, how a PDS
that serves Spaces is told from one that does not, and what a private type does on a PDS without
them, are the user's open questions of 2026-09-27 (§ 7 item 12).

This splits one AppSpec into three runtimes. A *deployed* app runs as its author's entity, at its
own address with its own invisible handle (strategy: identity model ruled 2026-05-13). A
*collected* app runs as the collector, inside their dashboard, with no handle of its own. An app
in *viewer mode* runs for a named owner with no session at all.

Sign-in, checked 2026-09-23 against the reference PDS (`@atproto/oauth-provider`,
`@atproto/oauth-scopes`): every scope a client requests must appear verbatim in its client
metadata; the metadata check enforces no length limit; `repo:*` grants every collection; and
an `include:<nsid>` scope pulls in a permission set published as a lexicon. So the choices are:
one client whose metadata grows one `include:` entry per collectable app, with a fresh consent
when a person adds one; one client-metadata document per app under the wizard's origin, so a
person consents to exactly that app's permissions when collecting it and the page holds one
session per app; or `repo:*`, which the login precedent rejects (a refused scope fails loudly,
never falls back to a generic grant; § 4.9 *Login*).

Open: what a collected app may write to the collector's repo and how the collector sees that;
the private-data questions above. Ruled 2026-10-12 (`ui-spec.md` § 7 item 9): one client-metadata
document per app under the wizard's origin, own apps included; consent at collecting, in a popup;
a refusal leaves the app out of the pool. Ruled 2026-10-08 (item 5): the subject is handed as a
query parameter and each component's viewer-mode behavior is set there; 2026-10-26, the
parameter is `subject`, a handle or a DID, the page passing the DID, and deployed apps live at
`/apps/{handle}/{app}` under the wizard's origin, which is the generator's to honor (C12): the
bundle reads `subject` from its query, resolves a handle first, and keeps its asset links
relative so the folder runs wherever it is copied. Ruled 2026-10-10 (item
7): an arrangement is a record under a lexicon of the wizard's, never an AppSpec, and is not
deployable in this version.

Backgrounds, ruled 2026-10-04 (`decisions.md`). A person chooses the background of their
page, and an app carries the background its maker gave it. A page then matches its apps only
when the person built every app to match, or restyles each collected app to match. So most
pages show apps as panels whose backgrounds differ from the page's. Ruled 2026-10-10
(`ui-spec.md` § 7 item 7 point 6): each arrangement stores its own background, so the dashboard
and the public page may differ; ruled 2026-10-30 that the first version asks for one background
and writes it to both, the fields kept for a later version; ruled 2026-11-23 that a
background is a color or a picture. Open: whether a collector can change a collected app's
background without making their own copy. Four drawings of the tour's example page under this idea:
`mockups/looks/look-a-backgrounds.html`; the fourth, a picture, chosen and carried through the
whole landing tour in `mockups/ui-14-landing-picture-background.html` and from it into
`mockups/ui-17-tour-owner-header.html`, the landing.

Ruled 2026-09-23, versions: a collected app follows its author's later versions by default. A
per-app switch on the personal page pins it to the version the person has, flippable either way at
any time; it changes only which version the page loads, never the person's records. When an
update asks for a permission the person has not given, the app runs on with the grant it has
and its pane shows "needs a new permission" with a button that asks (§ 7 item 9 point 5, ruled
2026-10-12); that note doubles as the notice that the author changed the app. Taking
ownership is a separate path, the fork: the person takes the author's AppSpec into their builder
and from then on their page runs their own app, which follows nobody. Both live next to the
collected app on the page: "stay on this version" and "make my own copy in the builder".

**What the schema and the wizard's lexicons must gain from § 7's rulings** (list opened
2026-10-13 so that a UI ruling with a data side is not forgotten; a ruling that adds one is
added here the same day, and an entry leaves when `schema/v0.md` or the lexicon holds it):

- A field in the AppSpec document naming a copy's origin: the author, the source document's
  address and the version copied (§ 7 item 11, 2026-10-13). `schema/v0.md` has none.
- The arrangement record's lexicon: per pane, which app and where it sits, plus the page's
  background, a color or a picture, the picture a file in the person's repo that the
  record points at, and whether the text over it is light or dark (§ 7 item 7 point 6,
  2026-11-23); the public page's on/off field on its own record (§ 7 item 7, 2026-10-10). On
  both pages "where it sits" is a slot in C9's rows and columns (§ 7 item 3 point 5 and
  item 4 point 5, 2026-11-16), in the form C9's specification gives the tree.
- The pool entry of a collected app: the reference to the author's document, the version the
  page runs (always present: written at collecting, moved by follow, frozen by pin; § 7 item 15
  case 2, 2026-10-15), the pin switch's setting, and the consent state (§ 7 items 7, 9 and 10).
- The private mark on a data type, and its Space, once C6 is adopted (§ 7 item 12). The schema
  carries only the unforced "owner-only readable fields" note today.
- The library's listing of an app: whether it is listed and which picture, chosen at each
  Generate (none, the wizard's empty render, or one with the author's data, 2026-10-27; or
  the current one kept, 2026-11-13); the listing's removal when its author unticks it at a
  Generate (2026-11-13) or presses "Remove listing" on the app's tile, a removal made with no
  Generate running, or deletes the app (2026-11-18); whether an app is listed, read to draw its tile; the
  picture itself and when it was made, the wizard's remade at each Generate, the author's taken
  at the Generate that chose it; the listing date, which orders the list; and the search index
  over the name, the author's name and handle, the AppSpec's `app.description` and the
  permission sentences (§ 7 item 17, 2026-10-16). No collection count: a collection is a reference in the collector's own
  repo, so a count would mean gathering, held in `ui-spec.md` § 6.
- An id unique to each app, from which the address of its permission file and of the files the
  dashboard loads for it is made (§ 6 item 23, 2026-11-19). Its form and where it is kept are
  not ruled; a collected app's pool entry must lead to it.
- Not ruled: whether a pool entry records that a pinned app connects under its version's own
  permission file (§ 6 item 24, 2026-11-20). Without it the page learns this on each new
  device from the server's refusal, and shows item 15 case 4's note again.
- The "already shown" flag of the builder's tour, beside the three first-time notices' flags on
  the pool record, and the same flag kept in the browser for a person not signed in, moved to the
  repo on sign-in (§ 7 item 18, 2026-10-17).

### C12. The generator and its deploy service: AppSpec → running app — `exploring` (spec begun 2026-11-24 in `builder/generator-spec.md`; captured 2026-09-25, out of the item 11 ruling)

**Blocked on:** C4 step 5 (the browser UI) far enough along to have a Generate button to put it
behind; nothing for research or for reading what the old builder's generator does.

**Required before the first release** (`builder/ui-spec.md` § 4 item 2, 2026-11-09).

**When** (`builder/ui-spec.md` § 5 item 6, 2026-11-11): specified with the user starting when § 5 of
the UI spec settles, and built alongside the builder's first three stages; the Generate screens and
the personal page do not start without it.

The piece of software that turns a finished AppSpec into an app. Until now it had no home: the
builder README scoped it out of the engine's first version, and C1, C5, C6 and C9 each say what
the generator must do without any item owning it. What a person sees of it is ruled in
`builder/ui-spec.md` § 1 item 11 (`decisions.md` § 2026-09-25), and § 7's personal page assumes
its output; this item is the work behind those.

What item 11 and § 7 require of it: (1) build an app from an AppSpec, as source files; (2) hand
those back as a ZIP download; (3) deploy the same build as a static bundle at an address under
the wizard's origin, running as its author's entity with the invisible handle the identity model
gives it (strategy: ruled 2026-05-13), and replace that build on Update; (4) publish the app's
new lexicons as experimental versions on the way, as the old builder does; (5) compare the
AppSpec against the last generated one and name the changes that would break records already
written, for the warning in the generate dialog; (6) report progress step by step to the UI. The
personal page (C11) adds: the deployed bundle is also what a collector's page loads, so the
bundle must run under a session the page gives it.

Starting points: the old builder's `src/generator/` and `src/app/export/` in
`../atproto-app-builder` (the file list it emits, the ZIP and GitHub exporters) and, since
2026-11-01, its Inlay renderer (`src/inlay/` apart from `discovery.ts`), which § 2 of the UI spec
excludes from carry-over so this item can decide fresh what to keep (the exporters confirmed as
this item's, not § 2's, 2026-10-31; the dialog around them stays § 2 item 3's; the lexicon
publisher is carried as code by § 2 item 4, 2026-11-01, so this item calls it rather than
re-deciding it; the two libraries only that excluded code used, `jszip` and `@inlay/render`,
are not in the builder's dependencies, § 2 item 7, 2026-11-02, and this item decides whether the
source download or the generated app brings either back; ruled 2026-11-26
(`builder/generator-spec.md` § 1 point 1), the builder gains Sucrase, which strips the types
from an app's source at Generate, and its own build must make the packed atproto library
files every deployed app loads; the 22 generator and renderer tests
under the old `tests/generator/` and `tests/inlay/` with their two fixtures, § 2 item 10,
2026-11-04, and the generator's scope builder in `src/shared/scopes.ts`, § 2 item 12, the same
day, come here with that code). Found 2026-10-31: the old GitHub export is unreachable in the shipped
builder, since the Generate panel forces the output method to zip at both places it builds and
no screen collects the token or repository name the exporter reads, so its question below starts
from no working code; its pattern, a personal access token pasted into a text box, is one not to
bring back. The UI's side of the boundary is ruled (`builder/ui-spec.md` § 3 item 7,
2026-11-07): the generator receives the finished AppSpec and nothing else; it exposes four calls,
publish, build, deploy and listing, each safe to repeat, taking the AppSpec plus what earlier
calls returned, with the build returning a reference to its output; it holds no run state, the
UI sequencing the steps and keeping their results; the breaking-records comparison is a pure
function over two AppSpecs that the UI runs in the browser, its rules this item's. This item owns
where the bundle is hosted so the dashboard loads it. Ruled for the hosting (`builder/ui-spec.md` § 6 item 19, 2026-11-18): each app's files
carry the date the app was last opened and stop being served 12 months after it, the next Generate serving them again; an app its author
deleted stops at its own address at once, while its bundle and its permission file go on being served to the pages that collected it, under the same 12 months, its design kept beside them for that time so a copy can still be made. Ruled for the apps' permission files (`builder/ui-spec.md` § 6 item 21, 2026-11-19): each
names the public half of a key whose private half the wizard's server holds, and the server gains a route that signs the short proof an app
needs each time it connects or renews, and when its connection is revoked (§ 6 item 23, 2026-11-19); confirmed against real servers 2026-11-21. Ruled with item 23: the sign-in request a collection sends carries `prompt=consent`, a reconnection's does not; and the address of an app's permission file and of the files the dashboard loads for it is made from an id unique to the app, never from its name, the form of the id open; and (§ 6 item 24, 2026-11-20) each Generate also writes a permission file for that version alone, at an address of its own, never rewritten, naming the same key and that version's permissions, kept as long as the version's bundle is, the signing route signing under its address as under the app's; and the signing route checks its caller as the publish route does, by a short-lived token from the person's own server, signs only for use at that person's server, and the wizard's own sign-in gains the permission that token needs, which names the wizard's server by its id and a service name (found 2026-11-21). A deployed app's address is `/apps/{handle}/{app}` under the wizard's origin (`builder/ui-spec.md`
§ 7 item 5 point 1; the strategy agrees since 2026-11-15). Open here, not in the UI spec: where the generator runs (in the browser as the old one
did, or a service); what the deploy service is and what it costs (strategy `big-picture.md`
§ 4.10 hosting); what "breaks existing records" means precisely; whether the GitHub export
survives; and C1's question of a design framework chosen at generation time.

### C13. Where the tests live in `../appspec-wizard`, and what they are called — `idea` (captured 2026-11-26, out of task 13's review)

**Blocked on:** the user's rulings on the three questions below. The task that applies them
then runs only while no other task on `../appspec-wizard` is open, because it moves files
those tasks add to.

Every test file sits beside the code it checks. In `src/engine/` that is 26 test files among
6 source files, so the code is hard to find; `src/driver/` has 2 tests and `src/templates/`
has 1. Task 13 added the first test of the whole project, `src/13-ui-setup.test.ts`, which
has no file to sit beside and went to the top of `src/`. The user's lean, not ruled: a
`tests/` folder inside each folder that has tests.

Three questions for the user:

1. Where a folder's tests go: beside the code, as now, or in a `tests/` folder inside that
   folder.
2. Where a test of the whole project goes.
3. Whether a test file keeps a task-number name
   (`09-engine-refusal-records-and-name-rule.test.ts`) or is named for what it checks.

One task then applies the rulings: it moves and renames the files and corrects every written
path. What that reaches: the imports and fixture paths inside each moved test; the six task
files in `tasks/` that name a test path such as `src/engine/replay-NN.test.ts`;
`notes/task-format.md` and the agents' definitions where they say where a test goes or what
it is named; the engine repo's `README.md` and `docs/`. The test runner already reads every
`*.test.ts` under `src/`, so its setting needs no change unless question 2's answer is
outside `src/`.

Sooner is cheaper: every engine task adds test files and every draft names paths.

---

## D. Lexicon-coverage audit — `standing ledger` (agreed 2026-07-12; built 2026-09-08..11, tasks 01–07)

**Blocked on:** nothing. The ledger (`notes/lexicon-ledger.md`, three sections, three check scripts) is built and every candidate is ruled (`decisions.md` § 2026-09-11); it now grows only when a forcing example adds a kind or a ruling reopens a construct.

**Tasks:** `archive/tasks/01-lexicon-ledger-first-pass.md` (done), `archive/tasks/02-appspec-to-lexicon-soundness.md` (done), `archive/tasks/03-published-lexicons-sample.md` (done), `archive/tasks/04-rule-on-out-of-scope-candidates.md` (done), `archive/tasks/05-split-ledger-rows-by-qualifier.md` (done), `archive/tasks/06-mapping-comment-named-definitions.md` (done), `archive/tasks/07-apply-date-ruling-and-union-reclass.md` (done)

Walk the official atproto Lexicon specification's **record-schema constructs** and classify each
as **covered / not yet forced / deliberately out of scope**, kept as a standing ledger like
`notes/coverage-matrix.md`. Why: the example-driven method guarantees everything the schema *has*
is needed and authorable, but says nothing about what's *missing* — today the gap between "what
Lexicon allows" and "what AppSpec covers" is unknown, and unknown is worse than deliberate. Known
instances the audit would formalize: a plain list of scalars (a `tags` field — lexicon's array of
strings; AppSpec's only array is `object-list`), and the deferred `datetime`. Two pressures the
ledger serves: (a) **authoring** — future field kinds get added by example-need, but against a
map, so gaps are chosen rather than accidental; (b) **adoption** — for `existing-lexicon` types
(DQ-19) the vocabulary must describe whatever is already published in the wild, so the ledger
bounds which existing lexicons the wizard can honestly consume (and may eventually force a
representable-vs-authorable split in the field-kind set). Grounding rule the audit checks, both
directions: everything AppSpec expresses must compile to a valid lexicon (soundness); not
everything lexicon allows belongs at the wizard's altitude (open unions, `unknown`, `bytes`,
`cid-link` are candidates for *deliberately out of scope* — the DQ-44 boundary posture applied to
data).

## E. Small known gaps — pointer

The residual one-off items are already tracked in `examples/queue.md` (*Next up*: the optional
accordion tick, procedure `output`, the DQ-7 curated-promotion pathway).
They stay tracked there; listed here only so this file's picture of "what's left" is complete.
One more, noted 2026-09-05 at the typed-inputs propagation: a **free-text value cannot be a typed
input** (DQ-69 point 8), so a search term that must change what a read *fetches* (a server-side
search across the network) has no expression; a search that narrows what a component already holds
is rendering and keeps the bare `parameterizes` edge. Unforced — waits for an app that needs it.
Another, noted 2026-11-24: **one definition, several
components**. A component can already sit on several views, which is one component shown in
several places. What has no expression is two separate `open` components sharing one
description, each with its own requirements and data, say two timers; today each carries its
own copy of the words. A way to do it: an optional pointer on an `open` component to another
whose description it takes. It belongs with the save-for-reuse library the schema's
Terminology note names, and changes what the generator does for open components. Unforced —
waits for an app that needs it.
Another, noted 2026-11-26 after task 13's install: **`npm audit` in `../appspec-wizard` flags
six issues**, all in development packages. Three sit under Vite (`nanoid`, `postcss`,
`source-map-js`) and `npm audit fix` updates them; two sit under Vitest (`tinypool`,
`@vitest/mocker`) and need Vitest moved from version 3 to 4, a breaking change. A small task
of its own, since it changes `package.json`.

## F. The reads refactor — implementation trial — `active` (ratified 2026-09-01; trial reported 2026-09-02; **GO ruled 2026-09-03**, DQ-71 landed on the branch)

**Blocked on:** nothing for the engine — **merged to main 2026-09-04** (fast-forward to `98ed803`, 178/178). Remaining: the pair propagation (`schema/v0.md`, `wizard-flow.md`, fixtures, coverage vocabulary) from the now-merged `docs/proposed-flow-reads-refactor.md`, sequenced **after the typed-inputs landing** (DQ-69/70, `decisions.md` § 2026-09-04) so one pass covers both. Riders in `notes/reads-refactor.md` § "Trial review"; landing report `notes/trials/reads-refactor/dq71-landing.md`.

The ratified schema direction (`decisions.md` § 2026-09-01; target shape, old→new map, and
ripple checklist in **`notes/reads-refactor.md`**): `topology` leaves the data type and every
read declares what it returns, whose repos it draws from, and who answers it. Ratify-then-
trial was the user's explicit sequencing — the direction is decided, but nothing lands on
main (schema, wizard-flow, fixtures, replays, engine) until an option-trial-style worktree of
`../appspec-wizard` builds it, mechanically re-expresses the fixtures per the note's map, and
drives one fresh probe app (the Bluesky composer — the one shape v0 cannot express at all).
The trial's report is evidence for a final go/no-go on landing, per the standing
nothing-speculative-on-main rule. Neighbors: DQ-71 (queued; its future home is this
refactor's set grammar, its ruling its own — ruled and landed with the refactor, merged 2026-09-04), DQ-69
(ruled 2026-09-04 with DQ-70 as typed inputs; lands on post-refactor main), the #2 successor example (invite-based membership; two candidate models named
in the note, its co-spec decides).

## G. Methods fulfilled by XRPC lexicon queries — `idea` (noted 2026-09-02, out of the DQ-71 discussion)

**Blocked on:** the reads refactor landing (its `answeredBy` contract is where a reference
would sit).

A read the spec does not author could eventually be *referenced* as an XRPC lexicon query —
atproto's native "endpoint id + params + response schema" contract — the way a view
references an Inlay component. The reads refactor's external contract already records a
service and method name for someone-else's-API reads (the Bluesky composer probe recorded
`app.bsky.feed.getTimeline`); the further step this item names is using lexicon queries as
the general reference form for methods, including hypothetical published/library methods
that don't exist yet (the placeholder posture components already have). A lexicon query is
contract-only — the implementing service may compute anything (aggregation, ranking,
chain-walking) so long as the response matches the declared shape — so this is the natural
home for reads whose internal rule the schema chooses not to describe. Nothing here is
designed; no method library exists.

## H. A project dashboard — `active` (begun 2026-12-23; stages 1 to 4 of 5 built)

**Blocked on:** the daily totals reaching `staging`, for the usage page, and its Cloudflare token being
allowed to read D1 databases (the user). For counting on the live website: the privacy page and
the user's go-ahead (build-log entry 82). The scheduled check needs the Cloudflare
token added to the website repo's GitHub settings by the user, and runs only from `main`.

One page on the user's machine that shows where the work stands, how the website is built,
how a scenario plays out from screen to screen, and the visitor and Cloudflare numbers. It is
read from the notes, the mockups and the two repos each time it opens, so nothing on it is
typed by hand twice. The code is in `dashboard/`; `dashboard/README.md` says how to run it.
The accepted plan, each stage in full with the choices behind it and how to check it, is on the
user's machine: `~/.claude/plans/synthetic-tinkering-noodle-of-2ff6dde2-9e63-4863-a170-0ec7a3618a3a.md`.

Built:

1. **Where things stand** (2026-12-23). The README's current status, the "In flight" list,
   the triage list, this roadmap, the build log, and what is waiting to go live on the website.
2. **Mockups and scenarios** (2026-12-24). Every mockup with its standing, read from
   `builder/ui-spec.md` Appendix B, and each scenario of `notes/scenarios.md` stepped
   through back and forward, the mockup shown at each step's screen.
   `scripts/check-scenarios.sh` holds the scenarios to the catalog. The user went
   over all eight scenarios (finished 2026-12-25). What the user ruled a scenario is and the ones
   still to write head `notes/scenarios.md`.
3. **Pictures of the real site** (2026-12-27; build-log entry 79). `npm run shots` in the website
   repo takes them, wide and narrow. A scenario step that names one shows it beside the mockup and
   counts as built as long as the picture can be taken.
4. **How the site is built** (2026-12-29; build-log entry 80). A write-up with diagrams in the
   website repo (`docs/architecture.md`), checked against the code by `npm run check:docs` and drawn
   on the dashboard, with the parts that work in flight touches marked.

Under way:

5. **Visitors, users and Cloudflare usage.** The website's worker keeps daily totals of page
   loads and of publish, deploy and undeploy calls, and nothing about a visit (2026-12-31;
   build-log entry 82). Not yet on the live site. Not begun: the dashboard's page that shows the counts, and a scheduled
   check on GitHub that emails the user when usage spikes.
