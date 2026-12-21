# The big picture — what the App Wizard is and how its parts fit

_Drafted 2026-09-06 from the three repos (this one, `../appspec-wizard`, `../atproto-app-builder`)
and the strategy notes in `~/.claude/plans/wizard-strategy/`. A draft for the user to correct.
Purpose: every roadmap item and every task should be traceable to one part named here; a task that
serves no part is a warning sign. Each part says what the current public builder already does
(the precedent), what this repo has decided, what exists in the new engine today, and what is
open. Open items are collected at the end._

## 1. What the wizard is

The App Wizard is a tool where a person describes an app in plain answers and ends up with a
working AT Protocol app: data that lives in users' own personal data servers (PDS), screens that
show and change that data, and a published description of the data's shape (lexicons). It is
**declarative**: the person states what the app must do, and the description assembles itself in
front of them as they answer. No AI sits between the person and the description (a strategic
choice, not a cost one). Answering questions is the main way in, not the only one: once the
dialogs are done, the person can change the description by hand (add or edit a requirement, a
data type, a view, with controls like the current builder's), and a person who knows what they
want can build the description by hand from the start, as in the current builder but on the
new surface. The wizard is permanently free; paid services, chiefly hosting and custom domains,
sit beside it and never gate it.

The redesign this repo holds replaces the current builder's five free-form panels with one
surface: a **map** of the app, drawn in columns (what the person wants, the data, the parts of
the screen, the screens), where answering a question adds a node and the map's own logic says
what to ask next. The description behind the map is a single JSON document, the **AppSpec**.

## 2. What a person experiences, start to finish

1. **Fit and framing.** The wizard first checks whether the idea fits what it can build (a
   client-side app over PDS data) and asks for the app's name and its leading character:
   mostly things people _do_, mostly things people _see_, or mixed.
2. **One thing at a time.** "What is one thing you want your app to do?" The answer becomes the
   first node. The wizard classifies it by two structural questions, may offer to break it into
   pieces, and turns each piece into a **requirement**: something a person does, or something
   they look at.
3. **Data follows.** For a requirement that touches data, the wizard asks whether there are
   several of the thing, what it is called, and what fields it has, or lets the person adopt a
   data shape already published on the network. It asks whose records a shared list shows and
   how duplicates are told apart.
4. **Screens follow.** Requirements group into **components** (a list, a form, a detail
   page, a menu, or a community-published widget), components are placed on **views**, and
   navigation between views is declared.
5. **The map is visible and editable throughout.** Clicking any node highlights what it
   depends on and what depends on it, in both directions. Each column also has controls to add,
   change, or remove its items directly, so a person can correct what an answer produced, add a
   requirement or data type without being asked, or skip the questions and build the map by
   hand from the start.
6. **Generation.** A gate checks the map is complete (every requirement served, every component
   placed, no unreachable screen). Then the wizard produces the AppSpec, publishes the app's
   lexicons, and generates the app's code. The person downloads it, or has it hosted.
7. **Later.** The person can come back and change the app, by answering further questions or
   by editing the map directly; the wizard re-opens the document and the map, and the changes
   flow through to a regenerated app.

Steps 1 through 6 up to "produces the AppSpec" are designed in detail and built in the engine.
The visible map (step 5), the direct-editing controls, and everything after the AppSpec exist
only as sketches: mockups, notes, and roadmap items, with no detailed design and no code yet.

## 3. What it outputs

- **The AppSpec**, one self-contained JSON document. Ratified as a language artifact in its own
  right, like a lexicon file or an HTML page, not an export of wizard state: it can be written
  by hand, read by other tools, and the wizard is one editor of it. Its parts are in § 4.1.
- **Lexicons**, the published schemas for the app's data types, at the wizard's own domain
  (`starting.place`, with the legacy `thelexfiles.com` kept alive forever). Precedent: the
  current builder publishes `.temp` lexicons through a worker that writes schema records to a
  wizard-controlled PDS account and creates DNS records.
- **The app's code**, a runnable client app plus its tests, generated from the AppSpec.
  Precedent: the current builder emits a Vite/TypeScript project as a ZIP.
- **A hosted app**, optionally: one free live app per person under the wizard's address, or any
  number under the person's own domain on the paid tier. Nothing here exists yet. The free/paid
  principle, the deploy offering, and the cost decisions (May 2026) are in
  `~/.claude/plans/wizard-strategy/app-wizard-positioning.md`.
- **A library entry.** Lexicons the wizard publishes are hosted by the wizard regardless, and a
  public, wizard-curated library indexes them. A component or an AppSpec document is listed in
  that library only if the person allows it; declining is free. Being unlisted is not the same as
  being private: anything in a public PDS is readable by anyone. Keeping an artifact truly private
  means storing it in an atproto Space (C6) on the person's own PDS, free. Wizard-hosted private
  storage is not planned on its own; if the paid hosted-PDS service ships, it comes with Spaces
  support. Decided in strategy; nothing built.

## 4. The parts

Each part below has four short labels. **Precedent** is what `../atproto-app-builder` does today.
**Decided** is what this repo has ratified. **Built** is what `../appspec-wizard` has. **Open** is
what nobody has settled.

### 4.1 The AppSpec document (the schema)

The description of the app. Node arrays: answers (the person's own sentences), requirements,
data types, reads (what a screen fetches and from whose records), methods (a dormant door for
procedures), components, views. The chain runs Answer → Requirement → Data or Read →
Component → View; a component is the join node that binds requirements to data and carries
exactly one way of being drawn. Reads declare what they return, whose repos they draw from, and
who answers them, never their logic. Reads, components, and views can declare **typed inputs**,
named parameters like props, each with an optional starting value and an optional live source.

- **Precedent:** the current builder's state object has the same bones (requirements, record
  types, components, views) but is private wizard state, with a long chain of in-place
  migrations; no document, no reads, no inputs.
- **Decided:** `schema/v0.md`; 71 rulings in `notes/decisions.md`; the coverage ledger
  `notes/coverage-matrix.md` at zero open debt across 25 worked example apps.
- **Built:** `src/types/appspec.ts` transcribes the schema; 18 frozen example documents as
  fixtures.
- **Open:** the validator (the schema's prose constraints are a checklist in a file header,
  not code). Dormant doors: procedures (OQ10), scope-grammar widenings (OQ9), a
  free-text value as an input (roadmap E). Editing doors not yet shaped: splitting a group,
  revising a view, editing or removing a field, changing or retiring a read.

### 4.2 The dialog flow (the templates)

The questions. Twenty-one templates, T0 through T20, each a legal edit to the document with a
trigger that says when it applies. Every schema construct must be reachable by some template
and every template must produce a legal document; that pairing is the repo's central
discipline, and the flow document lags the decisions until a propagation pass catches it up.

- **Precedent:** none as a flow; the current builder's questions are hand-coded panels the
  person visits in any order.
- **Decided:** `notes/wizard-flow.md` (the templates, their prompts, their answer shapes);
  dispatch is depth-first per answer with seven ordering rules.
- **Built:** 26 template modules as pure data (trigger, prompt, answer mode, mutate, queues).
- **Open:** the stubbed editing doors above; how the flow re-enters for a returning person
  (evolution: partly ratified, partly stubbed).

### 4.3 The engine

The machine that holds the working document, decides which question comes next, applies an
answer, and emits the finished AppSpec. State is three things: the working document, a
session ledger of what has been asked and answered (never stored in the document), and the
worklist of pending questions. Out-of-loop events (start a new line of thought, ask for
generation, revisit fields, combine components) sit beside the questions. Emission first checks
for holes, then writes the document with the absent-means-empty convention. A wall (no template
applies, or no legal answer exists) is an honest outcome, reported as such.

- **Precedent:** none; the current builder has no question engine.
- **Decided:** `builder/README.md`, the five-step plan; steps 1 to 4 done.
- **Built:** `src/engine/` (worklist, engine, replay harness), a headless driver and CLI that
  round-trip the whole session through JSON one step per process, a replay suite of 18 scripts,
  187 tests, typecheck clean.
- **Open:** the driver accepts wrong-shaped answers silently, which once corrupted a session;
  the fix is a payload validator. No test asserts payload shapes.

### 4.4 The wizard's user interface (the map and the dialogs)

The visible surface: the column map with traces, the dialog stream that asks the current
question, controls for the out-of-loop events, and the generate button that stays disabled
until the gate passes. The columns are also where the manual path lives (§ 1): controls on each
column to add, edit, or remove its items directly, usable after the dialogs finish or instead of
them. The hard rendering problem is multiplicity: one component serving several
requirements, one view holding several components.

- **Precedent:** the current builder's vanilla-TypeScript panels and dialogs, its accordion
  layout under 768px, its welcome and confirm dialogs; and ten HTML mockups from March 2026 in
  `../atproto-app-builder/mockups/` (flexible-width columns, equal columns with a slide-out
  drawer, a sidebar summary beside a main workspace with progress and next-step prompts, the
  narrow accordion, the landing-to-wizard transition, and the blocks, views, generate, and
  PDS-projects panels). They lay out the current builder's five panels as columns; they predate
  the AppSpec redesign, so none draws the trace map. The strategy note names them as the base
  the trace overlay is to be designed on.
- **Decided:** the shape in the strategy note (columns replace panels; generate is a button, not
  a destination; right column later becomes a wireframe preview, later still a phone render).
  **The user's working picture (2026-09-06):** the flexible-width columns mockup is the base
  (four columns, one expanded to full detail at a time while the others show a compact summary,
  chosen for the ability to look closely at one column's items). The dialog stream sits on top of
  it, and the columns fill in as the document grows. Two features to add: selecting an item in
  one column draws lines to the items it corresponds to in the other columns; and an overview
  mode with every column closed. Later, a diagram of the app in progress with all its views and
  their components laid out. The drawer mockup is the second reference. Columns, left to
  right: answers, requirements, data (reads fold into this column), components, views.
- **Built:** nothing for the new wizard. This repo's `mockups/` directory, named in its README
  and in `builder/README.md` step 5, does not exist yet.
- **Open:** everything concrete: framework choice, how traces are drawn on the column layout,
  how a read is shown inside the data column, how each template's answer mode maps to a
  control, where the ledger's pre-fills show, and how a hand-made change feeds back into the
  dialog flow (does the engine treat it as an answer, and what does it ask next). This is the browser UI, C4 step 5, and it needs breaking down before any of it is a
  task.

### 4.5 Saving, restoring, and staying in sync

Where a person's in-progress app lives and how it survives a closed tab, a second device, or a
handle change.

- **Precedent:** the current builder keeps the state in the browser's local storage, and also
  saves it as a project record on the person's PDS with a debounced auto-save, dirty detection
  by content fingerprint, and a project list to load from. Projects are keyed by DID, so a
  handle change does not lose them.
- **Decided:** the engine snapshot (document plus ledger plus worklist) serializes to plain
  JSON and reloads. The strategy note decides projects belong to the DID and that legacy
  project records migrate on load with a read-both fallback.
- **Built:** save and load of the engine snapshot, used by the CLI.
- **Open:** whether the AppSpec itself is the saved record (it is a document, so it can be), or
  the snapshot with its ledger is; the record's lexicon; conflict handling between two open
  sessions; what "auto-save" means when the document is the artifact.

### 4.6 The generator

Turns an AppSpec into a running app: a client that logs in, reads and writes records on PDSs,
renders the components on the views, and follows the declared navigation.

- **Precedent:** the current builder's generator emits a whole project (package files, router,
  store, auth, session, views, components, tests, lexicon JSON, README) from templates that are
  string-emitting TypeScript modules. Only three component kinds render for real; the rest are
  placeholders. It compiles attached Inlay components into HTML plus a hydration function.
- **Decided:** out of the C4 build's first version by charter. The AppSpec names an app's theme
  in an optional field (triage F20, 2026-12-17); the design framework, Basecoat for every app
  (C1), lives at generation, not in the document. For private data (C6) the generator would emit a space-type lexicon and use the
  Spaces API calls.
- **Built:** nothing against the new document.
- **Open:** the whole mapping from the new constructs to code: reads (gathering across repos,
  derived reads, sorting, facets), typed inputs, the component realizations, navigation, the
  generation gate's meaning at runtime. Which parts are library code shared by all generated
  apps versus emitted per app (the current builder emits everything per app).

### 4.7 Components

The parts of a screen. Vocabulary is closed at the top and open at the bottom: the framework
defines a fixed set of component types (list, detail, form, table, card, menu, text, checklist,
navigation kinds, group, open), and people supply the rest as their own components, saved as
data in their own accounts (`place.starting.component`), with composites filling declared
slots. Static text is content
nodes. A component's rendering is derived from its realization, never stored.

- **Precedent:** the current builder's eight component types, its content-node editor with live
  Inlay preview, its Inlay picker, and its discovery layer over a hardcoded two-author list.
- **Decided:** exactly two registers (DQ-7, DQ-35); slot-contract checking against a
  component's self-declared shape (DQ-49); no third register. For triage F20 (2026-12-17): the
  primitives use Basecoat and design tokens; people's components are data in our own record
  type, with no Inlay; the builder lives in the wizard; the library's index on HappyView. A built app
  gets a copy of each component at Generate, and a component is made of 23 fixed building blocks
  (2026-12-18, List and Form added 2026-12-20, Slot and Toggle 2026-12-21). An app stays on the
  version of a component its owner chose until they take a newer one (2026-12-21).
- **Built:** the realization template (T12); composite-definition fetching is stubbed.
- **Open:** a uniform component interface description so any source's component can be checked
  for pattern fit and data fit at adoption and fed mechanically at generation (C5); a
  missing-primitives ledger from real apps (B).

### 4.8 Data types and lexicons

The app's data shapes and their published form. A person defines a new type field by field or
adopts a type already published on the network. Every AppSpec type must compile to a valid
lexicon; not everything a lexicon allows belongs at the wizard's altitude.

- **Precedent:** define-new versus use-existing in the current builder's data panel; lexicon
  publishing through the worker; flat `com.thelexfiles.<user>.temp.<name>` names that two apps
  can silently overwrite.
- **Decided:** the field-kind set in the schema; existing-lexicon adoption (DQ-19); merge
  identity (T14); origin and provenance of records (T17); the domain and naming scheme
  (`place.starting.<name>.<thing>`, additive-only evolution, versioned names as the escape
  hatch).
- **Built:** the data-modeling templates (T6 to T9, T13, T14, T17).
- **Open:** the lexicon-coverage audit, which would make the gap between what lexicons allow
  and what AppSpec covers deliberate rather than unknown (D); external-identity annotations on
  fields (C7) and capture-time lookup (C8); the overwrite problem; how an adopted lexicon's
  field projection stays honest as the published lexicon evolves; whether a person may publish
  lexicons at their own domain instead of the wizard's (the May strategy note said no, revisit on
  request; its reason restated 2026-11-01: the name must keep resolving for as long as any record
  uses it, which the wizard promises and a person's domain cannot); whether a fully private app can avoid publishing its lexicons at all, given that a
  Space's type declaration must resolve for sign-in to succeed on a server with Spaces, though the collections it lists need not (tested 2026-11-21).

### 4.9 External tools and services

What the wizard and the generated apps call outside themselves.

- **Lexicon search.** Precedent: Lexicon Garden for name autocomplete and resolution, LexiStats
  for usage rankings, both proxied by the worker. Decided: the wizard's own library indexes
  wizard-created lexicons in addition to, not instead of, that search. Open: whether search
  becomes its own service (C2's one concrete candidate).
- **Component discovery.** Precedent: the hardcoded Inlay author list resolved through the PLC
  directory. Decided: targeted pull from an allow-list for the library. Open: everything past
  the allow-list.
- **The canonical library.** Decided in strategy: wizard-published lexicons always indexed;
  components and AppSpec documents listed only with the person's consent; provenance labeled.
  Ruled 2026-11-13 for apps: listing starts off, and an app already listed stays listed unless
  its author unticks it (`builder/ui-spec.md` § 7 item 17 point 1). Open: the same for
  components. Built: nothing.
- **Login.** Precedent: browser OAuth with a granular scope and a silent fallback to a generic
  transition scope. Decided: a refused scope must fail loudly, never fall back silently. One
  login covers the public repo and Spaces.
- **PDS reads and writes.** Precedent: the standard agent library for project records and, in
  generated apps, for the app's own records. Open: the read-side runtime for the new read
  constructs (gathering across a set of repos, network reads answered by a contract or an
  external API, XRPC lexicon queries as the reference form, roadmap G).
- **Private data (Spaces).** Decided as a direction: a data type declared private lives in a
  personal Space on the person's own PDS, whole-record boundary. Runs only on the alpha PDS
  until the main servers ship it. Open: the forcing example and the construct it forces (C6).

### 4.10 Identity, hosting, and deploy

Who the person is to the wizard, where their app runs, and how it gets there.

- **Precedent:** none beyond login; the current builder downloads a ZIP and has an unexposed
  GitHub export.
- **Decided (strategy):** a wizard namespace claim, first-claim wins, bound to the DID; the
  personal handle is untouched; an optional handle upgrade. One free live app at
  `starting.place/apps/{handle}/{app}`; the paid bundle adds custom domain, handle on that domain,
  automated TLS, auto-redeploy, unlimited apps. Every deployed app gets its own invisible
  ATProto handle. Lexicons stay at the wizard's domain on both tiers.
- **Built:** nothing.
- **Open:** private app hosting (a hosted app that opens only for the owner or people they
  list; protects the screens, not the data), pricing shape, auto-redeploy trigger, free-tier
  uptime framing, eager versus lazy app
  handles. All of this waits on the generator existing.

### 4.11 Validation and completeness

Two checks. The **generation gate** says whether the map is complete: every requirement bound,
removed, or marked implicit; every component placed; no unreachable view. The **validator** says
whether a document is legal at all, including constraints the type system cannot carry.

- **Precedent:** none; the current builder generates from any state.
- **Decided:** the gate (T19); the constraint list in the schema.
- **Built:** the gate and the holes check at emission. No validator.
- **Open:** the validator, and whether the gate's conditions should themselves be expressed in
  the schema rather than hard-coded (a question the strategy note raised and nobody answered).

### 4.12 The design method and the process (this repo)

How the design itself grows and how work gets done. Worked example apps force every construct;
a run stops at any decision that would resolve or create an open question and queues it for the
user (block-on-Red); rulings propagate into the schema and flow, then into the engine. Since
2026-09-06 the process is being rebuilt around ready-marked tasks, a task pipeline of agents, a
workflow script, and a run ledger (`notes/process-efficiency.md`).

- **Precedent:** the current builder's `.specs/` folder of active and done specs.
- **Decided:** block-on-Red; runnable-when-unblocked; the task and agent design in the
  process note.
- **Built:** five agents in `.claude/agents/`; the accretion and queue-status check scripts.
- **Open:** the task-preparer, the four pipeline agents, the workflow script, the ledger.

## 5. How the parts fit together (one pass through the system)

```
person answers ──▶ engine (4.3) applies a template (4.2) ──▶ AppSpec document (4.1)
      ▲                                                          │
      │ next question, drawn from the document's own state       │ saved to the PDS (4.5)
      │                                                          ▼
   the map UI (4.4) shows the document and asks the question    gate + validator (4.11)
                                                                 │ passes
                                                                 ▼
                    library (4.9) ◀── lexicons published (4.8) ◀── generator (4.6)
                                                                 │ emits code that uses
                                                                 │ components (4.7)
                                                                 ▼
                    hosted at the person's namespace (4.10) ──▶ the running app reads and
                                                                 writes PDSs and Spaces (4.9)
```

The engine never reads the person's intent directly; it sees only answers. The document is the
single hand-off between the wizard and everything downstream. That is why the AppSpec is a
language artifact: the generator, the validator, the library, and any third-party tool consume
the same file.

## 6. How the wizard can fail, and what prevents it

| Failure                                               | Where    | Prevention in place                                                            | Prevention still needed                                                   |
| ----------------------------------------------------- | -------- | ------------------------------------------------------------------------------ | ------------------------------------------------------------------------- |
| The flow cannot ask a question the app needs (a wall) | 4.2, 4.3 | walls are honest outcomes; block-on-Red queues the construct                   | the stubbed editing doors                                                 |
| The flow and the schema drift apart                   | 4.1, 4.2 | every template is a legal mutation; propagation passes; coverage ledger        | a mechanical check that the flow doc matches the rulings                  |
| A wrong-shaped answer corrupts a session              | 4.3      | discipline: check the floor before answering                                   | a payload validator                                                       |
| Design and code drift                                 | 4.1–4.3  | code transcribes the docs, every rule cites its ruling; walls feed back as DQs | the docs sometimes trail a landed branch; keep the propagation pass short |
| Two apps overwrite each other's lexicon               | 4.8      | none                                                                           | swap-record checks and a warning; the new naming scheme                   |
| A generated app silently gets a weaker login scope    | 4.9      | decided: fail loudly                                                           | build it that way                                                         |
| A published lexicon changes under an adopted type     | 4.8      | atproto's compatible-only evolution                                            | nothing stronger exists                                                   |
| The component library does not scale                  | 4.7, 4.9 | none                                                                           | the library and the component contract                                    |
| The map cannot show fan-in and fan-out clearly        | 4.4      | the column mockups as a base                                                   | the trace overlay design                                                  |
| The person loses in-progress work                     | 4.5      | precedent: local storage plus PDS auto-save                                    | the new save model                                                        |
| The person is the bottleneck of the design process    | 4.12     | runnable-when-unblocked                                                        | the task pipeline and ledger                                              |
| Scope creep beyond a client-side app over PDS data    | all      | T0's fit test; DQ-44's boundary                                                | keep applying it                                                          |

## 7. Where each roadmap item lands

| Item                      | Serves                                    | Note                                                                |
| ------------------------- | ----------------------------------------- | ------------------------------------------------------------------- |
| A. agent pipeline         | 4.12                                      | being redesigned; see the process note                              |
| B. app-list phase         | 4.1, 4.2, 4.7                             | tests completeness; feeds the missing-primitives ledger             |
| C1. CSS frameworks        | 4.6, 4.7                                  | generation layer; no consumer until the generator exists            |
| C2. separation of parts   | 4.9, and the module boundaries of 4.3–4.6 | wants a first-principles session; this document is its starting map |
| C3. rebuild tool          | 4.12                                      | after parity                                                        |
| C4. the new wizard        | 4.3 done; 4.4 next                        | the browser UI needs breaking down                                  |
| C5. component contract    | 4.7                                       | the interface layer                                                 |
| C6. Spaces                | 4.8, 4.9, 4.6                             | needs a forcing example, then engineering                           |
| C7. identity annotations  | 4.8                                       | needs a forcing example                                             |
| C8. capture-time lookup   | 4.2, 4.6                                  | after C7                                                            |
| D. lexicon-coverage audit | 4.8                                       | needs breaking down                                                 |
| E. small gaps             | 4.1, 4.2                                  | tracked in the queue                                                |
| F. reads refactor         | 4.1                                       | landed and propagated                                               |
| G. XRPC lexicon queries   | 4.9                                       | reference form for reads                                            |

Not on the roadmap but named above: the validator (4.11), the save model (4.5), the generator
for the new document (4.6), the library (4.9), hosting and deploy (4.10). These are the largest
unstarted parts of the product and none has an item.

## 8. Open items (collected)

- 4.1: validator; procedures; scope-grammar widenings; free-text inputs; the editing
  doors.
- 4.2: the returning-person flow.
- 4.3: payload validation in the driver.
- 4.4: all of the UI.
- 4.5: what the saved record is; its lexicon; two-session conflicts.
- 4.6: the entire mapping from the new constructs to code; shared library versus per-app code.
- 4.7: the component contract; the missing-primitives ledger.
- 4.8: the coverage audit; identity annotations; lexicon overwrite; adopted-lexicon drift.
- 4.9: search as a service; discovery past an allow-list; the library; read-side runtime;
  Spaces.
- 4.10: pricing, redeploy trigger, uptime framing, handle timing.
- 4.11: the validator; gate conditions in the schema or in code.
- 4.12: the task pipeline.
- Strategy-level, still open in the strategy note: whether know/do/navigate are the right
  three requirement kinds; whether content nodes stay framework-defined; the know-led entry
  path.
