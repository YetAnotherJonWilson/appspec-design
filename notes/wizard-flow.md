# Wizard Flow

The dialog-side counterpart to the AppSpec schema. The schema describes what an
AppSpec document *can be*; this doc describes how a user's dialog session *produces*
one. Every step here must correspond to a legal schema mutation, and every schema
construct must be reachable by some step (or composition of steps) — that mutual
constraint is the point.

**Status:** first cut, backfilled from existing decisions (chiefly `decisions.md`
2026-05-18 "Wizard interaction model" and the `arch:*` axis of `coverage-matrix.md`).
The templates below mix entries that are *directly grounded* in those decisions with
entries that are *reasonable extrapolations* required to make the flow runnable. Each
template marks which. (The "does it relate to something you already have?" phrasing
from `decisions.md` survives as in-line framing inside T9's field-type slot — see
T9 — rather than as its own template.)

**Change history:** this file's dated update log (37 entries, 2026-05-25 through
2026-08-16) lives in `archive/wizard-flow-updates.md`, moved 2026-08-16; **new update
entries are appended there**, never here. The sections below are always current — every
ratified decision is edited into them directly (the wrap-up sync rule); the ratified
record itself is `notes/decisions.md`. The small inline "Update" notes under the open
questions at the bottom stay: they are each question's current status, not history.

**Method:** templates accrete from worked examples. This file is the *flow* artifact
that grows alongside the schema as examples are built. When a new example introduces
a wizard step not yet captured, add or refine a template here.

## Principles (cross-reference, not restatement)

The interaction model lives in `decisions.md` 2026-05-18. The load-bearing parts for
this doc:

- **No AI parsing.** The wizard never reads free-text content; it only stores and
  redisplays it. Every domain word the wizard uses is re-supplied by the user.
- **User-driven classification.** The wizard provides closed structured choices and
  the user supplies the judgment.
- **Structural guidance only.** Domain-independent questions (cardinality, type,
  optionality) — never domain-specific suggestions.
- **Wizard always leads.** The map's implication structure keeps the next question
  queued; users may not know which answer is best but always know what question they
  are answering.
- **Iterative, not one-pass.** Evolution uses the same machinery as initial authoring
  (`decisions.md` 2026-05-18 "The AppSpec is evolved, not authored once").

## Two layers: templates and the worklist

The flow has two pieces:

1. **Question templates.** A finite, framework-owned catalog of question shapes
   (below). Each is reusable — one template can fire many times in one session.
2. **The worklist.** A queue of pending template invocations driven by the current
   state of the spec graph. When the user creates a node, edges *implied* by the
   schema but not yet filled in get queued as questions. The wizard always pulls the
   next item from the worklist; the user never picks "what to do next" from a menu.

**Dispatch rule (DQ-50, decisions.md 2026-07-31): depth-first per answer.** Every queued
invocation carries a provenance tag naming the answer it descends from (transitively — a
T9 queued by a T8 queued by a T4 belongs to that T4's answer). The engine finishes one
answer's chain — classify, break down, define, attach, model data — before dispatching
another answer's pending items, so the user's train of thought is followed, not
interleaved. Seven ordering invariants bind dispatch *within* a chain (at intake, and — the
sixth and seventh — across chains), whatever else is pending:

- **T0 before T1** — both trigger on the empty document; T0 fires first.
- **T7 then T8, sequential** — the draft type's cardinality precedes node creation.
- **T15 after its requirements' T6 attachments** — component formation materializes the
  requirement→dataType edges into `bindings` (finding 9); a sibling requirement's pending
  T6 defers T15.
- **The data-modeling sub-flow holds the floor within its chain** (addendum 2, decisions.md
  2026-08-01 — finding 19): while any invocation from the data-modeling family — T7, T8,
  T9 (+ its four sub-templates), T14, T17, T18 — is pending in a chain, every
  non-family invocation of that same chain defers (T13 is a read question, T16's peer, not
  family — the reads refactor moved the sharing question from the type to the read). The
  family's interior keeps queued order (with invariant 2 as its override); chainless items
  and other chains are untouched. This is the
  "sequential enough to draw as a flowchart" line below made into dispatch law, and it
  makes a sibling T6 unable to overwrite the one-at-a-time draft slot.
- **T15 waits while any T2 is pending** (DQ-58(a), decisions.md 2026-08-16 — the mirror of
  the T6 invariant): the builder defers component grouping simply by opening the next line
  of thought before the chain reaches T15, so one T15 ask can group requirements from
  several intents (#21's two-component formation). Single-intent sessions are unchanged.
  Alongside it, **answering T2 hands the dispatch floor to the chain it begins** (T2 is
  the chain source — DQ-50's own definition), so the no-longer-deferred T15 cannot
  dispatch ahead of the new intent's first follow-up. The DQ-61 chain-drain re-offer
  (2026-08-17) is a pending T2 for this invariant's purposes — wizard-led intake holds
  grouping back through the same rule, no new machinery. Closing intake (the "that's everything" exit, or a
  skipped T2) leaves no chain on the floor, so the grouping questions held back here, and
  what each brings, are asked oldest answer first: questions about things come in the order
  the things were entered (ruled by the user, `notes/build-log.md` entry 28).
- **T10 waits while any T20 is pending** (DQ-66, decisions.md 2026-08-27 — placement before
  navigation): the wizard never proposes a menu before the pages it would link exist. The
  placement pass mints top-level pages one answer at a time, so mid-pass the "two or more
  top-level views" trigger is met while pages are still to come; and placement items are
  chainless while a T11-queued T10 carries its intent's chain tag, so without this rule the
  in-chain preference hands navigation the floor ahead of six earlier-queued placements
  (#22's wall). The first invariant that reaches *across* the chain preference rather than
  ordering within a chain. Deadlock-free: only T10 waits on a T20.
- **T20's order question waits while anything but T10 and other order questions is pending**
  (ruled by the user, `notes/build-log.md` entry 32): a page's order is asked once every
  part is made and placed, so it is asked over the whole page, and T10 then waits on it under
  the invariant above. Order questions are asked in the pages' order.

Otherwise, within a chain, invocations dispatch **in the order they were queued** — first
queued, first asked; the invariants above are overrides of that order, not instances of it
(DQ-50 addendum, decisions.md 2026-08-01).

The worklist makes the iterative core non-linear: there is no global flowchart of the
session, because the path depends on what the spec graph looks like at each step.
Only certain *sub-flows* (the onboarding fork; the data-modeling sub-flow once
entered) are sequential enough to draw as flowcharts.

Not all interview state is document state (finding 10, decisions.md 2026-07-23).
Outcomes that legally change nothing in the document — a
confirmed pre-fill (T4/T5), an "anything else?" answered *nothing* (T11), an intake
re-offer answered "that's everything" (T2, DQ-61), the manual
origin default (T17), an answer classified to no requirement (T3) — live in a
session-owned **asked/answered ledger**, keyed by template invocation, that keeps
their triggers from re-firing. The engine owns the ledger's lifecycle and **persists
it alongside the working document**; it is never a slot in the document, working or
emitted. A document opened without its session is read for what it settles (*Opening a
document alone*, below). T10 is keyed differently (DQ-66, 2026-08-27): the session
remembers the **top-level view set** T10 last fired over rather than a once-ever invocation,
so a declined navigation offer holds only until that set grows — same home, different key.
(The accepted-as-terminal open realization is the
deliberate contrast: there the completion judgment depends on the state, so it is a
**document** mark — `acceptedAsTerminal`, finding 11, 2026-07-25.)

**The door** (`builder/ui-spec.md` § 3 item 3, 2026-11-07). Every change made outside a card
(an inline form, the diagram, the data type's form, Edit as text's Apply) comes in as the
whole document as it now stands. The engine checks it against the working-document rules
(`schema/v0.md` § Validity) and, if any fails, refuses it whole and changes nothing.
Otherwise it pairs the items with its own document by id, kind by kind: a changed item is an
edit and forgets the questions in the table below; a missing item is a deletion; a new item
is left for the sweep, a requirement written by hand counting as worded (T4, T5) and a data
type with no origin as added by hand (T17). A field the data type's form renamed is carried
into every slot that names it. An edit never counts as an answer.

**Deletion.** Only the item goes, with two cascade rules: an answer leaves every requirement
it pointed at, and a requirement goes with its last answer. Whatever pointed at the item
keeps its reference, for the incomplete list and T19 to report, except where the item was
placed or attached: a deleted component leaves every view's list (a layout keeps its column
as an empty slot), and a deleted data type or read leaves the requirements it was attached
to, so a requirement left with no data is asked for it again (T6). The questions asked about
each item that pointed at the deleted one are forgotten. The first answer is changed, never
deleted, except through Edit as text; with no answer left, T2 comes back.

**The resync.** After a hand-in or a deletion the engine swaps the document in, drops the
session state that names a gone item (its ledger keys and marks, the data-modeling draft, a
field mid-routing), drops each pending question whose item is gone or whose trigger no
longer fires, and runs the sweep. The rest of the ledger stays, so a declined default stays
declined.

**What an edit forgets.** The questions asked about the edited item only, by what changed:

| Item | What changed | Forgotten |
|---|---|---|
| answer | its text | T3, T3.5, the classified-to-nothing mark |
| requirement | its kind | T4, T5, T6 |
| requirement | its data or reads | T6, T13, T16 |
| requirement | its `realization` | T19 |
| requirement | its wording or its answers | nothing |
| data type | anything | every question about it and its fields (T9 and its sub-templates, T14, T18, T19) but T17 |
| data type | its `origin` | T17 as well |
| read | anything | T16, T19 |
| component | anything but its name | T11, T12, T20, T19 |
| view | anything but its name | T19 |
| method, the app's name or kind | anything | nothing |

**Opening a document alone** (`notes/build-log.md` entries 16 and 17). A file holding a
saved record opens with its own ledger. A file holding only a document, an export, is
checked as a hand-in is, and the questions whose answer leaves no further trace are taken as
answered by the document as it stands: T3 (an answer with no requirement was left as a
note), T4 and T5 (a requirement is worded as it stands), T10 (navigation covers the pages
there now), T11 (a list with no detail page declined one), T17 (a data type with no origin
was added by hand). Every other question fills a hole the document shows and is asked: T6
still asks for the data of a requirement that has none. A finished document opens with no
questions.

## Template structure

Each template specifies:

- **Trigger** — what state of the spec graph causes this question to be queued.
- **Prompt** — the question text shown to the user. Plain language, no
  domain-specific content.
- **Guidance** *(optional; added 2026-08-14)* — a short structural hint shown with the
  prompt, helping the user pick well **without feedback on their content** (the no-AI
  line: guidance states a framework rule of thumb or an honest cost, never a
  domain-specific suggestion). Guidance accretes from examples like everything else —
  one hint per demonstrated builder trap, no speculative enumeration. First occupants:
  T15's one-vs-two hint (consumer-cardinality) and T12's open-cost note.
- **Response mode** — how the user answers. One of:
  - `closed-choice` — pick one (or more) from a framework-defined enum.
  - `free-text` — open user vocabulary, typed.
  - `select-from-prior-text` — user highlights words from their own earlier free
    text to populate a structured slot.
  - `sub-flow` — routes into another set of templates (e.g. data-modeling).
- **Option set** — for `closed-choice`, the enumerated choices.
- **Spec mutation** — what gets added/changed in the spec graph as a result.
- **What it queues next** — templates this invocation pushes onto the worklist.

**Ids (2026-11-24).** Wherever a template's spec mutation adds an item, the answer may leave
that item's id out and the engine makes it; an id the answer does carry is used, and refused
if it already appears as an id or a reference. The form and the rule: `schema/v0.md`
§ Validity, *Ids*.

**A question's words (2026-11-26).** A question on a card has these words, each given by its
template and none by the UI (`builder/ui-spec.md` § 1 item 15, § 3 item 2):

- a short **title**;
- the **question**;
- an **explanation** shown under the question, when it has one;
- for each choice, a **label** and, when it has one, a **second line**, held in one list
  with the choice's value, which is the piece of the answer the choice settles (ruled
  2026-11-27); a question whose choices wait for its card lists labels only;
- a **label for each part** of an answer that has more than one part;
- the **label of the card's button**, when it is not Next;
- the **label of an exit**, when the question offers one apart from its choices (T2's
  re-offer). An exit is not a choice: it stores nothing in the document.

**Skip for now (2026-11-28).** A skip is not an answer and no question lists it among its
choices. The UI sends the engine one skip, the same from every card; the engine writes nothing
to the document, marks the question asked in the session ledger as it does for an answer, and
queues what the question's template names to follow a skip, nothing unless it names
something. T6 names T15. A question that accepts an empty answer (T0, T9-external-id) goes on
accepting it; that is an answer, and a skip is a different step. The engine refuses a skip on
the three questions whose cards offer none (T13 and T16 after the whose-records answer, T11's
input-to-read question after T15's two linked components), writing nothing; T16 reached from
the revisit-read event takes a skip.

## Templates

Numbered for reference, not for order. Order is determined by the worklist's
depth-first-per-answer dispatch rule (*Two layers* above; DQ-50, decisions.md 2026-07-31).

### T0 — Fit framing & scope-setting  *(grounded — decisions.md 2026-06-26 / DQ-39; the app-level statement of the meta-pattern)*

- **Trigger:** new empty spec — fires **before T1**, the first thing a session shows. Queued once, at intake.
- **Purpose:** set expectations and let a creator self-select *before* the interview invests in modeling.
  Frames the whole session: the Wizard builds the **PDS-data layer** of an app — *what* data the app needs,
  and *how* that data is viewed and interacted with (including appview / other public PDS data). It does
  **not** build the non-data bulk of an app (rendering engines, game loops, real-time, client business
  logic) — that is the developer's, the same boundary the **meta-pattern** draws per-feature ("the
  sync/generate logic is implementation"), stated here once for the whole app.
- **Prompt (framing, then a soft self-check):** the words of scenario F's first card
  (`mockups/ui-09-question-cards.html`):
  - Title: "Before your first app"
  - Question: "Is keeping and showing data in people’s repos the heart of this app, or a smaller part
    of it?"
  - Explanation: "This wizard builds the part of an app that keeps data in AT Protocol repos and lets
    people see and act on it. The closer that is to the heart of your app, the more it builds for you;
    the rest is yours to write. Your answer here is only for you; nothing is recorded."
- **Response mode:** `closed-choice`, the choices under Options, and no typed answer (ruled
  2026-11-26) — **advisory only**. Not recorded in the spec.
- **Options:** each stored value, then the label of its choice. No choice has a second line.
  - `core`: "The heart of it".
  - `one-of-several-parts`: "One of several parts".
  - `a-small-feature`: "A small feature on the side".
  - `no-data`: "It keeps no data" (added 2026-11-26: the wizard builds apps that keep none).
- **Mutation:** **none.** T0 produces no node and sets no field — it is pure framing/onboarding, never a
  schema construct (so it imposes nothing on `schema/v0.md`). This is deliberate: the fit judgment is the
  user's, the Wizard only informs it.
- **Soft gate, not a hard one.** The Wizard cannot measure "what fraction of the app is PDS interaction," and
  a hard reject would be brittle and presumptuous. T0 **informs and lets the user decide** — it never blocks
  entry. Two failure modes it guards against, both by framing: (i) **wrong tool** — the app's value is not
  PDS data at all (e.g. a graphics-heavy game that uses a PDS only to store high scores: the Wizard would
  build the leaderboard lexicon and *nothing of the game*); (ii) **right tool, manage expectations** — the
  app *is* PDS-data-centric but has substantial non-data parts; the Wizard builds the data spine, the
  developer builds the rest.
- **The discriminator it hands the creator — spine vs. side-organ.** A good fit is one where the PDS data is
  the app's **spine** (the do-led / know-led / mixed archetypes all assume this); a poor fit is one where
  data is a **side-organ** bolted onto a non-PDS product. *Origin does not change which side you are on* — an
  AI-`generated` or `community`-forked collection is a good fit exactly when that collection is the spine
  (e.g. #14's flashcard deck — own / edit / study a card collection, generation merely one ingestion path
  into it), and a poor fit when the generation/ingestion *is* the product and the PDS write is incidental.
- **The second discriminator — the client-realizable floor (DQ-44, 2026-07-03).** The generated app is a
  static client-side app: it exists only while open in a browser tab. So a need is buildable only if some
  honest realization works **with nothing but the open app** — *work that can happen on-open is in scope; work
  that must happen while no tab is open is not.* Canonical example: **#19's event watcher** — the watch
  criteria and alert history are ordinary owned data (perfect fit), but "notify me when the app is closed"
  needs standing compute + a push channel, which no generated artifact has. Subtler than the game example:
  there the data is a side-organ; here the data fits and the app's *reason for existing* has no floor. The
  in-scope reframe to offer such a creator: "show me what's new when I open the app" (plain `read` freshness /
  `origin.refresh`).
- **Queues:** T1 (pick an archetype) — unconditionally; T0 only frames, it never diverts the flow.

### T1 — Onboarding: pick an archetype  *(directly grounded — `arch:*` axis)*

- **Trigger:** new empty spec, **after T0's framing.**
- **Prompt:** the words of scenario F's second card (`mockups/ui-09-question-cards.html`):
  - Title: "Name and kind"
  - Question: "What is the app called, and what kind of app is it?"
  - Explanation: "The name is yours to change later. The kind sets how the wizard asks its
    questions: about things people do, things they look up, or both. Neither can be skipped."
  - Part labels: "Name" for the app's name; "One line about it (optional)" for the one-line
    description; "Kind" for the kind of app.
  - Button: "Open the workspace"
- **Response mode:** `closed-choice`.
- **Options:** each stored value, then the label of its choice and the second line, when it
  has one.
  - `do-led`: "Mainly something people do", second line "add, tick off, post, book".
  - `know-led`: "Mainly something people learn or look up", second line "read, browse, find".
  - `mixed`: "Both matter", no second line.
- **Mutation:** sets the spec's top-level `archetype` field.
- **App metadata (DQ-48, 2026-07-03):** T1 also collects the app's **name** (`free-text`, required —
  the inherited wizard asks it up front) and an optional one-line description, setting `app.name` /
  `app.description?`; `app.author` is derived from the signed-in identity, never asked. Closes the
  audit gap (no step authored the `app{}` object).
- **Name already in use** (`builder/ui-spec.md` § 3 item 8, 2026-11-08): under the schema's name
  rule (`schema/v0.md` § Validity, "The name rule") the app name is a kind of its own, and § 3
  item 8 names nothing an app's name is compared with, so this step compares it with nothing.
  It refuses only a name that folds to nothing, and the sentence shows under the box: "A name
  needs at least one letter or digit." *(draft sentence)*
- **Queues:** T2 with archetype-tuned prompt phrasing.

### T2 — Capture a free-text intent  *(extrapolated; required to produce Answer nodes)*

- **Trigger:** spec needs a new Answer node — initial intake (queued by T1), the
  **chain-drain re-offer** (DQ-61, decisions.md 2026-08-17: answering a T2 with intent
  text queues the next T2 at its chain's tail, so it dispatches once the chain drains),
  or the user explicitly starting a new line of thought. That is not offered while a
  re-offer is waiting: the browser UI withholds the control, and the engine does not
  refuse the event. It is the way back in after the "that's everything" exit
  (decisions.md 2026-11-26, thirteenth).
- **Prompt:** archetype-tuned; with no kind of app set, the wording for `mixed`
  (decisions.md 2026-11-26, fourteenth). The first time it is asked, on a card in the workspace, the
  question has a wording for each kind of app (`builder/ui-spec.md` § 5 item 5 point 2). No
  card is drawn for it; the words were accepted by the user 2026-11-26:
  - Title: "The first thing"
  - Question for `do-led`: "What is one thing a person should be able to do in this app?"
  - Question for `know-led`: "What is one thing a person should be able to learn or look up in
    this app?"
  - Question for `mixed`: "What is one thing a person should be able to do, or to learn or look
    up, in this app?"
  - Explanation: "Write it in your own words; a sentence is enough. Give one thing for now. The
    wizard asks for the next when it has finished with this one."

  When the person starts a new line of thought, the words (accepted by the user 2026-11-26):
  - Title: "Another thing"
  - Question for `do-led`: "What is another thing a person should be able to do in this app?"
  - Question for `know-led`: "What is another thing a person should be able to learn or look up
    in this app?"
  - Question for `mixed`: "What is another thing a person should be able to do, or to learn or
    look up, in this app?"
  - Explanation: "Write it in your own words; a sentence is enough."

  Re-offers carry the continuation framing instead; the words (accepted by the user
  2026-11-26):
  - Title: "Anything else"
  - Question for `do-led`: "Is there anything else a person should be able to do in this app?"
  - Question for `know-led`: "Is there anything else a person should be able to learn or look up
    in this app?"
  - Question for `mixed`: "Is there anything else a person should be able to do, or to learn or
    look up, in this app?"
  - Explanation: "Write it in your own words; a sentence is enough. If there is nothing more,
    choose "That's everything". You can add more later."
  - The exit's label: "That's everything"
- **Response mode:** `free-text`, plus — on re-offers only — a **"that's everything"**
  exit (`closed-choice` escape). The exit **closes wizard-led intake**: no further
  re-offer is queued, and a later thought requires the explicit "new line of thought"
  event again (DQ-61 sub-ruling 2). The re-offer is *intake, not interruption* — the
  DQ-52 no-wizard-led-interruption posture governs proactive offers of evolution events
  and is untouched.
- **Mutation:** intent text creates an Answer node carrying it verbatim; "that's
  everything" mutates **nothing** — a session asked/answered-ledger outcome
  (finding 10).
- **Queues:** T3 (for a created Answer, whose chain takes the floor — the DQ-58
  hand-off); the next re-offer T2 rides the created Answer's chain tail. Nothing on the
  exit.

### T3 — Classify the answer, by structural questions (never by naming the type)  *(grounded — decisions.md 2026-05-21, four-category refactor 2026-05-31)*

- **Trigger:** an unclassified Answer node exists.
- **Elicitation:** the user is never asked to pick the type by name; the type is *derived* from
  two closed-choice questions in sequence (decisions 2026-05-31, the four-category refactor):
  - **Q1 — Substrate: "Does this involve data — something stored in the user's PDS that can be
    created, read, updated, or deleted?"** → yes / no.
  - **Q2 — Actor: "Is this something *you* do in the app, or something *the app* does on its
    own (display, present)?"** → user / app.
  - The combination produces one of four cells (user-facing labels in parentheses):

    | | no (non-data) | yes (data) |
    |---|---|---|
    | **app** | `show` (Display UI) | `read` (Get Data) |
    | **user** | `do-ui` (Interact with UI) | `do-data` (Interact with Data) |

  - Two **stated escapes** are offered alongside the questions (finding 16, 2026-07-28), for the
    intents the four cells can't hold: **"neither — record it and move on"** (the answer-zero
    exit) and **"both — this reads data *and* has me act on it"** (the fan-out — the answer
    classifies into the `read` and `do-ui` cells, in that order). The user picks; nothing is
    inferred from the answer text.
  - There is **no** "movement" option: `navigate` is not a requirement type (DQ-6, 2026-05-27) —
    movement is view-level structure, authored later by the navigation sub-flow (T10/T11). A
    movement-shaped answer ("a menu between sections") decomposes into its *destination*
    requirements (each of the four cells); the nav structure is implied over those views.
- **Fan-out for read + UI intents (decisions 2026-05-31):** an answer that combines reading data
  with a UI interaction (Example #3's a3 "start a preset" — read the Preset, drive the Timer)
  fans out via T3.5 into **two** requirements — a `read` and a `do-ui` — rather than collapsing
  into one `do-data`. Reached by the stated **both** escape (finding 16): the two cells differ on
  both axes, so no single answer to one question produces them. The fan-out path is the right
  path; users may omit the `do-ui` half, and the `read` requirement's component realization will
  incidentally capture the interaction (graceful failure).
- **Answer-zero:** an answer may classify to *nothing* (#4's "make it look nice"). Reached by the
  stated **neither** escape (finding 16); the answer stays a
  recorded node in `answers[]` with no requirement edge (decisions 2026-05-25 / 2026-05-17). The
  four-category refactor shrinks this class — most intents that previously felt like answer-zero
  candidates now fit a cell — so answer-zero is reserved for genuinely orphan / aesthetic
  intents.
- **Open component-declaration (decisions 2026-05-31):** an answer that names a desired
  component the framework's closed `componentType` set does not yet cover (Example #3's a1 "show
  me a timer") may be left **open** at T12 (component-realization) rather than forced to a
  resolved leaf. The Answer and its Requirement(s) are recorded; the component's realization
  carries an `open` marker; the spec stays incomplete (blocks `complete`) until either the
  closed set grows (via the community→closed-top promotion pathway, DQ-7) or the user picks a
  different realization.
- **Mutation / queues:** a requirement-bearing classification queues **T3.5** (set granularity) —
  *not* T4/T5 directly. OQ1 resolved strict: a data-shape answer decomposes into requirements
  via T3.5 (which imply the data model); a movement answer decomposes into destination
  requirements (which imply the nav structure). No answer edges to the data, component, or view
  columns directly.

### T3.5 — Set requirement granularity: keep-as-one (pre-filled) or break down; revisable  *(grounded — decisions.md 2026-05-25, the A′ decision)*

- **Trigger:** an Answer has a requirement-bearing classification from T3 and no requirement
  node(s) yet.
- **Prompt:** "Want to keep this as one thing your app does, or break it into the specific
  pieces?" *(phrasing TBD — OQ-flow-3)*
- **Response mode:** `closed-choice` (keep-as-one / break-down), then, for break-down, a
  `free-text` / `select-from-prior-text` slot per piece for its `description`, with its kind.
- **Keep-as-one (identity default):** creates **one** requirement, its `description` **the
  answer verbatim**. The wizard derives no structure from the text (blind-to-free-text,
  2026-05-18). No step here edits it; T4 or T5, next, words it (ruled 2026-11-27, eleventh).
- **Break-down:** the user names several specific, purpose-level requirements from the answer
  (each a `description` and a type). This **is** `card:answer-fanout` made first-class and
  user-controlled. Each piece's type is picked from two: after a single classification, the
  person does it or the app shows it, read with T3's substrate; after the fan-out, `read` or
  `do-ui`, the first piece starting on `read` and every later one on `do-ui`. A break-down with
  fewer than two pieces, attach pieces counted, or with no new piece is refused, and nothing is
  written (ruled 2026-11-27, twelfth).
- **Attach arm (DQ-59, 2026-08-16):** a break-down piece may instead name an **existing**
  requirement — "this part of my answer is that requirement, already on the books". The answer
  joins that requirement's `answerIds` (append-only; set semantics per DQ-55); no node is
  created and no chain is queued for it — the requirement's structure stands, only provenance
  accretes. Rides break-down only; the wholly-covered-answer case stays open (OQ-flow-4). A
  piece that names a requirement that does not exist is refused, and nothing is written
  (ruled 2026-11-26).
- **Revisable:** a requirement can be split into more later — the same template re-entered on an
  existing answer (an evolution event, OQ-flow-4).
- **Mutation:** creates one or more Requirement nodes, each linked to the Answer; each takes its
  own type, defaulting to T3's classification cells in order — one cell for a single
  classification, `read` then `do-ui` for a fan-out (finding 16, 2026-07-28). Attach pieces
  mutate only the named requirement's `answerIds`.
- **Queues:** keep-as-one — per created requirement, T4 (if `do-ui`/`do-data`) or T5 (if
  `show`/`read`). Break-down — a new piece is already worded and skips T4 and T5, going straight
  to what they would queue: T6 (if `do-data`/`read`) or T15 (if `do-ui`/`show`) (ruled
  2026-11-27, thirteenth). Nothing for attach pieces.

### T4 — Define a user-action requirement (verb/object) and attach data if data-bound  *(generalized 2026-05-31; covers `do-ui` and `do-data`)*

- **Trigger:** a `do-ui` or `do-data` Requirement created by T3.5's keep-as-one needs its
  specifics confirmed (and data attached if `do-data`). A break-down piece is not asked (ruled
  2026-11-27, thirteenth).
- **Prompt:** "Trim this down to the action and what it acts on." — pre-filled from the answer
  (ruled 2026-11-27, thirteenth; the card, `builder/ui-spec.md` § 1 item 15).
- **Response mode:** `select-from-prior-text` preferred (highlight words from the
  Answer); `free-text` fallback if the words aren't already there.
- **Mutation:** sets the requirement's `description` (verb/object), linked to the Answer.
- **Queues:** if `do-data`, **T6** (attach a data type — the requirement is data-backed by
  definition of the cell). If `do-ui`, **T15** (component formation), then T12 — no data attach
  step; any accompanying data flow rides a peer `read` requirement fanned out at T3.5.

### T5 — Define a passive/display requirement (its plan) and attach data if data-bound  *(generalized 2026-05-31; covers `show` and `read`)*

- **Trigger:** a `show` or `read` Requirement created by T3.5's keep-as-one needs its plan
  `description` set. A break-down piece is not asked (ruled 2026-11-27, thirteenth).
- **Prompt:** "What does the app show? Keep just those words." — pre-filled from the answer
  (ruled 2026-11-27, thirteenth; the card and its two explanations, `builder/ui-spec.md` § 1
  item 15). *(This elicits the **plan**, not the rendered text or
  data binding — actual content is composed on the component; data binding is the next step for
  `read`.)*
- **Response mode:** `free-text` / `select-from-prior-text`.
- **Mutation:** sets the requirement's `description` (the plan). Dataless for `show`; data
  binding lives on the component for `read`.
- **Queues:** if `read`, **T6** (attach a data type — the requirement is data-backed). If `show`,
  **T15** (component formation), then the component-realization step (T12) — composing content
  blocks (heading / paragraph / infoBox / …) as `contentNodes` on the fulfilling component
  (DQ-5 / DQ-7). Under A′, content lives on the component, **not** on this requirement.

### T6 — Attach a data type to a data-bound requirement (`do-data` or `read`)  *(extrapolated; generalized 2026-05-31; already-on-network branch DQ-48, 2026-07-03; attach loop DQ-64, 2026-08-20; whose-records follow-up — reads refactor 2026-09-01 / GO 2026-09-03; its silence note — DQ-69 + DQ-70, 2026-09-04)*

- **Trigger:** a `do-data` or `read` Requirement exists with no data type bound. **And the
  attach loop (DQ-64, 2026-08-20):** after any attaching arm finishes — an existing-in-spec
  edge write, the new-type sub-flow's return, or the already-on-network capture — T6
  **re-offers on the same requirement**, so one requirement may accumulate several data
  types (#8's r3/r4 fan-out and union read). Each further attach re-queues the re-offer;
  a repeat `new` runs the full modeling sub-flow again for a fresh type (DQ-65, the DQ-64
  addendum); the decline ends the loop (ledger-only, like DQ-61's exit). Every data-bound
  requirement pays the one extra beat — the accepted cost.
- **Prompt:** "What saved information does “<requirement>” involve?" On a re-offer: "Does
  “<requirement>” involve any other saved information?" (`builder/ui-spec.md` § 1 item 15,
  2026-11-28)
- **Response mode:** `closed-choice`.
- **Options:** *(existing data types in this spec — enumerated)* / `new` / **`already out on the
  network`** (DQ-48, 2026-07-03). A re-offer leads with **`nothing else`**
  (the decline) ahead of the same menu.
- **Mutation:** if existing-in-spec, writes the requirement's **own edge** —
  `requirements[].dataTypeIds` (finding 9, 2026-07-22: the attachment's document home from the
  moment it is made; T15 later copies it onto the formed component's bindings). If `new`, routes
  into the data-modeling sub-flow (T7+); T8 writes the edge on return. If **already-on-network**
  (the #5 situation — audit gap: T9/T12 *consumed* `source:"existing-lexicon"` but nothing
  elicited it): capture/pick the published lexicon's **NSID**, create the type node with
  `source:"existing-lexicon"` + `lexicon.nsid` and **empty `fields[]`**, and write the same
  requirement edge — the data-modeling sub-flow (T7/T8/T9) does **not** run; the field projection
  accretes at T12 (DQ-19), `cardinality` is likewise **not asked** — T12 snapshots it from the
  consulted lexicon's record-key scheme (finding 15, 2026-07-27) — and where the records come
  from is the read's own declaration at the loop's end (the whose-records follow-up below); no
  type-level question follows. A skip writes nothing and queues T15 (Skip for now, above).
- **Proposed name** (`builder/ui-spec.md` § 3 item 8, 2026-11-08): when the adopted lexicon's
  last name segment is the same as an existing data type's name (the name rule,
  `schema/v0.md` § Validity), the card's pre-filled name is the second-to-last segment and the
  last, as words ("feed post"), which the person may change. If that name is in use too, T8's
  name-already-in-use sentence shows under the box. No other type is renamed. Adopting a
  lexicon the app has already adopted is refused, with a sentence naming the data type that
  has it: "This app already uses that data type, as “<type name>”." *(draft sentence)*
- **Whose-records follow-up (reads refactor, 2026-09-01 — re-shapes finding 13's read-serving
  follow-up):** asked for EVERY read, once, on the answer that concludes the attach loop (the
  `nothing else` decline — once per read, not per attach, DQ-64; a `skip for now` defers this
  too): *whose records does this show — just this user's own, a set of people you can list,
  everyone on the network, or something worked out from other data?* `closed-choice`:
  - **self** — the signed-in user's own repo. The unmarked default: nothing is written, no
    further question; a plain read stays exactly as light as before. **Silence has a defined
    meaning** (trial-review rider 4, 2026-09-03): a read with no `reads[]` entry shows the
    **whole collection** of the user's own records of the type, answered by the client. A
    drill-down or search selection narrows it through the component's `parameterizes` edge
    (DQ-24), never through an entry; an entry appears the moment a read declares anything
    beyond that — beyond-self repos, a typed input, a scope, a sort. A filter by a field value
    is a **typed input** of the read (DQ-69 + DQ-70, 2026-09-04): one value of a fixed-value
    field, declared at the read question with its starting source, and filled live by a do-ui
    piece's `parameterizes` edge. It is never silence and never prose.
  - **a set** — a listable set of people. Routes **T13** (the set question).
  - **the network** — repos that cannot be enumerated. Routes **T16** (who answers it).
  - **worked out (derived)** — values present in no source record. Routes **T16** (the
    derivation declaration).

  The follow-up composes with (never replaces) the type question: a declared read keeps its
  `dataTypeIds` edge, and T13/T16 add the `readIds` edge (the #6/#9 shape — both fixtures carry
  both). An external publisher's own gathering (#5's Bluesky feed) answers **network** — T16
  then records the external contract. Records the user writes to their own repo in someone
  else's lexicon (#9's follows) answer **self** — someone else's format is not the same thing as
  someone else's service. The `already-on-network` arm queues no type-level question: where the
  records come from is the read's own declaration at the loop's end. *(phrasing TBD)*

### T7 — Is this a thing you keep several of?  *(directly grounded — verbatim in decisions.md)*

- **Trigger:** entering the data-modeling sub-flow for a new type.
- **Prompt:** "Is this a thing you keep several of?"
- **Response mode:** `closed-choice`.
- **Options:** `yes` / `no`.
- **Mutation:** sets cardinality on the prospective type (collection vs. singleton).
- **Queues:** T8 (name) regardless.

### T8 — Does it have a name?  *(directly grounded — verbatim)*

- **Trigger:** a new data type is being defined.
- **Prompt:** "Does it have a name?" (followed, if yes, by "What should we call it?")
- **Response mode:** `closed-choice` (yes/no) → `select-from-prior-text` or
  `free-text` for the name itself.
- **Mutation:** sets the type's name. Creates the DataType node and writes the routing
  requirement's `dataTypeIds` edge (finding 9, 2026-07-22). The new type starts with one
  field the wizard keeps, `createdAt` (kind `created`): the time a record is first saved,
  filled in by the app (triage F5, ruled 2026-12-04). It shows in the type's field list from
  the start and counts in its field total, but cannot be changed or removed. T18's type gets
  it too; an adopted type does not.
- **Name already in use** (`builder/ui-spec.md` § 3 item 8, 2026-11-08): the name is compared,
  under the schema's name rule (`schema/v0.md` § Validity, "The name rule"), with the names of
  the app's data types, new and adopted together. A name already in use is refused, and the
  sentence shows under the box: "Another data type is already called “<name>”. Choose a
  different name." *(draft sentence)*
- **Queues:** T9.

### T9 — Add a field  *(extrapolated for the slot; field-type list and the reference framing are grounded — verbatim in decisions.md; enum branch grounded — decisions.md 2026-05-30 / DQ-10; `list-of-reference` and the self-reference entries — DQ-71, 2026-09-03)*

- **Trigger:** a DataType node exists but has no fields of the person's own (the fields
  the wizard keeps do not count), or the user opts to add
  another, or the user **revisits an existing type's fields** (the DQ-52 evolution
  event, 2026-08-02 — a user event, like "new line of thought").
- **Prompt:** "What's something you'd record about a *<type name>*?" → field name →
  field type → required or optional.
- **Response mode:**
  - Field name: `select-from-prior-text` or `free-text`.
  - Required flag: `closed-choice` — "Must every *<type name>* have this, or is it
    optional?" (the third beat, per field; finding 17, 2026-07-21).
  - Field type: `closed-choice` over `text` / `number` / `yes-no` / `date` / `enum` /
    **`file / media`** (a *router*, DQ-16) / **`a list of …`** (the `object-list` router, DQ-15) /
    **`a reference to an external catalog`** (the `external-id` router, DQ-25),
    plus `reference to <type>` and **`a list of references to <type>`** for **every modeled
    type — the one being edited included** (DQ-71, 2026-09-03: shown as *reference to Request
    (another one of these)* while Request is on the floor, so a record may link to others of
    its own kind — #24's `mergedInto` and `mergedFrom`). `list-of-reference` is `reference`'s
    list-valued sibling on the menu, not a sub-flow: an array of references, each possibly to
    a record in another user's repo, authored in one beat (typed like `reference`, with
    `refTarget`). It is **not** an object-list wrapping one reference sub-field — that reading
    was ruled a reading, not the shape. (See OQ-flow-2 for the field-type list.) The
    decisions.md prompt "does it relate to something you already have?" is shown as in-line
    help / section header above the reference options, not as a separate question. *Browser UI
    ruling 2026-09-19 (`builder/ui-spec.md` § 1 item 15): the card shows the two reference
    entries type-free and asks which type on a second card; the option set is unchanged.*
- **Mutation:** adds a field to the type. If a reference option is chosen, adds a
  typed edge to that DataType. If `enum` is chosen, sub-flows into T9-enum; if
  `file / media`, into **T9-media**; if `a list of …`, into **T9-object**; if
  `a reference to an external catalog`, into **T9-external-id**.
- **Name already in use** (`builder/ui-spec.md` § 3 item 8, 2026-11-08): the field name is
  compared, under the schema's name rule (`schema/v0.md` § Validity, "The name rule"), with the
  names of the other fields of the one data type. A name already in use is refused, and the
  sentence shows under the box: "This data type already has a field called “<name>”." Enum
  values keep exact match: two values are the same only when spelled the same. *(draft
  sentence)*
- **Names the wizard keeps** (ruled 2026-11-25 and 2026-12-04): a field name
  that agrees, under the same name rule, with `createdAt`, `id`, `importedFrom` or
  `userEdited` is refused, and the sentence shows under the
  box: "The app builder uses the name “<name>” for a field of its own. Choose another."
  *(draft sentence)*
- **Queues:** T9 again (offer another field), T9-enum / T9-media / T9-object / T9-external-id
  (per the chosen branch), or exit sub-flow.
- **Existing-lexicon (DQ-19, 2026-06-04):** T9 is **skipped/deferred** when the data type's
  `source: "existing-lexicon"` — the user authors no fields, because the shape is owned by the
  published lexicon. The field set is instead **accreted at T12**: each component that binds this
  type picks its fields from the live-consulted lexicon, and those picks are snapshotted into
  `fields[]` (a *declared projection*; only the bound subset persists, the binding NSID-only, drift
  bounded by the NSID contract, so the doc stays self-contained). See T12.

#### T9-enum — Author an enum field's values and (when applicable) its tombstoneValue  *(grounded — decisions.md 2026-05-30 / DQ-10 + DQ-11)*

- **Trigger:** an enum field was just added by T9 and its `values: [string]` is empty.
- **Step 1 — values (`free-text`, repeated):**
  - **Prompt:** "What are the possible states? Add as many as you need."
  - **Response mode:** `free-text`, one entry at a time; user can keep adding until done.
  - **Mutation:** appends each entry to `fields[].values[]`.
- **Step 2 — tombstoneValue (`closed-choice`, only when the type merges — written by the app
  and read beyond self under no external contract, the structural condition read at ANSWER
  time; the reads refactor, 2026-09-01, and trial-review rider 1, 2026-09-03):**
  - **Prompt:** "Does one of these values mean 'this record is removed' under merge? Removing in
    a shared app needs to survive merge so it can't be silently un-removed by another user."
  - **Options:** each value from step 1 + "none."
  - **Mutation:** if a value is picked, sets `fields[].tombstoneValue: <value>`. If "none," the
    field stays a non-tombstoning enum. Only one tombstoneValue per field; a type may have
    multiple enum fields but typically only one (the lifecycle) carries a tombstoneValue.
- **Transparency note:** when a tombstoneValue is set, the wizard surfaces the merge consequence
  ("a record with `<fieldName> = <tombstoneValue>` will win over any other write in its identity
  group across users — by design"). Disclosure, not gated.
- **Skipped on self-only and `per-record` types** for now — `per-record` could carry a
  tombstoneValue but the merge is trivial (each repo owns its rkey); deferred until an example
  demands a uniform lifecycle treatment across read postures. **Known gap (trial-review rider
  2, 2026-09-03):** the flow learns a type merges only when its first beyond-self read is
  declared, so an enum authored before that moment is never offered the value at authoring,
  and no late door exists yet — one more value on an existing enum, the same door as #24's
  session two (OQ-flow-4's field-edit sliver). #2's status enum happens to arrive after the
  shared reads.

#### T9-media — Choose how a media/file field is stored: upload (blob) or external link (URL)  *(grounded — decisions.md 2026-06-01 / DQ-16)*

- **Trigger:** the user picked `file / media` as the field type in T9.
- **Prompt:** "How is this <file/media> stored — uploaded into the app, or linked from somewhere
  else by URL?" *(phrasing TBD — OQ-flow-3)*
- **Response mode:** `closed-choice` over two options:
  - **Upload into the app** → the field becomes type **`blob`**. Optional follow-ups:
    *what kinds of file?* → `accept` (a MIME-glob list, e.g. `audio/*`; offered, skippable);
    *a size limit?* → `maxSize` (optional, user-settable).
  - **Link externally (URL)** → the field becomes a plain **`text`** field holding the URL. No
    structural media mark is stored (accepted tradeoff, DQ-16) — the routing is authoring-time only.
- **Mutation:** sets `type: "blob"` (+ optional `accept`/`maxSize`) or `type: "text"` accordingly.
- **Queues:** back to T9 (offer another field) or exit sub-flow.

#### T9-object — Author an embedded ordered sub-record (`object-list`)  *(grounded — decisions.md 2026-06-01 / DQ-15)*

- **Trigger:** the user picked `a list of …` (the object-list router) as the field type in T9.
- **Framing:** use this for sub-data that is **interior** to this type and edited *with* it (no
  independent identity, ordering intrinsic) — e.g. a preset's intervals. For sub-data with its
  own lifecycle (added/removed on its own), use a `reference` to a separate collection instead
  (the #1 grocery-item rule); the prompt names both so the user routes correctly.
- **Prompt:** "Each <field name> is a small repeating thing with its own details. What do you
  record about each one?" → then author the sub-object's fields by a **one-level T9 recursion**.
- **Response mode:** the sub-object's field-set is authored by re-entering T9 (field name → field
  type) over **T9's own menu minus `a list of …`** (2026-07-12 ruling): text / number / yes-no /
  date / `enum` / `file / media` / `reference to <type>` / `a list of references to <type>` /
  `a reference to an external catalog` — the recursion offers whatever T9 offers, so a future
  user-selectable kind joins automatically (`list-of-reference` joined this way, DQ-71).
  **`a list of …` is NOT offered inside the recursion** — v0 caps nesting at one level. (The
  reserved/derived kinds — `id` / `provenance` / `record-snapshot` — are not T9-selectable
  anywhere, so they are excluded here by construction; they are record-level machinery.)
- **Mutation:** sets `type: "object-list"` with a nested `fields[]`. Ordering is **positional**
  (array order) — no `order` field is added.
- **Queues:** back to T9 (offer another field on the parent) or exit sub-flow.

#### T9-external-id — Author a canonical external-catalog reference (`external-id`)  *(grounded — decisions.md 2026-06-13 / DQ-25)*

- **Trigger:** the user picked `a reference to an external catalog` (the external-id router) as the
  field type in T9.
- **Framing:** use this when records must agree on the identity of a **shared external entity** so two
  users referring to "the same thing" converge — a movie, a book, an album — by citing a canonical id
  from an existing catalog. This is the **convergence key** an appview groups by (the
  canonical-aggregator-moat key); unlike a plain `text` id it is *structurally* marked as a canonical
  external reference. (For an internal entity you own, use a `reference to <type>` instead; for a bare
  link with no identity role, a plain `text`/URL field.)
- **Prompt:** "Which external catalogs can identify this? Name each authority (e.g. `tmdb`, `isbn`,
  `musicbrainz`)." → optional authority list.
- **Response mode:** `free-text`, repeated (one authority namespace at a time); may be left empty
  ("any authority").
- **Mutation:** sets `type: "external-id"`; if any authorities were named, sets
  `fields[].authorities: [string]` (open-bottom, domain-supplied — the framework names none,
  authority-agnostic, DQ-25(b)). The stored value is an `{authority, value}` pair; convergence is by
  equal pairs. Which authority is valid for a given record (e.g. movie→tmdb, routed by a sibling enum)
  is **app-level validation** (meta-pattern), not authored here; the catalog **lookup mechanism** is
  implementation.
- **Queues:** back to T9 (offer another field) or exit sub-flow.

### T13 — Declare whose records a shared read shows (the set question)  *(reads refactor, ratified 2026-09-01 / GO 2026-09-03 — replaces the DQ-8/DQ-12 per-type topology question; typed inputs — DQ-69 + DQ-70, 2026-09-04)*

- **Trigger:** queued-only — reached from T6's whose-records follow-up when the builder answers
  *a set of people you can list*. Target = the read requirement. A read of the user's own records
  never costs this question; the network and derived cases are T16's.
- **Prompt:** "Which set of people does this read draw from? Specific people you name now (their
  identities go into the spec) — decided at setup (whoever deploys the app configures the
  members) — or the app manages membership itself (the members are derived from the app's own
  records, starting from the record this read is given and following one of its fields)?"
  *(phrasing polishable — OQ-flow-3)*
- **Guidance:** all three are legitimate: naming people hardcodes the set into the spec (fine for
  a personal or family app); deciding at setup keeps the spec portable and leaves the roster to
  deployment; app-managed membership makes the roster data the app writes (invites, a members
  field) — the read's corpus follows it, so removing a member drops their records on the next
  merge.
- **Response mode:** `closed-choice` + the form's own follow-through (`free-text` /
  `select-from-prior`).
- **Options — the three ratified set forms (point 8, none prohibited):**
  - **specific people I'll name** → `set: ["did:…", …]` — a literal, non-empty list of
    identities, DID-only (the `servedBy` reasoning: portable, verifiable). An instance-specific
    spec is the builder's legitimate choice (a hardcoded family app).
  - **decided at setup** → `set: "configured"` — whoever deploys the app configures the roster
    (#2's shared lists; the sibling of the bare-URL-behind-`servedBy` pattern).
  - **the app manages membership itself** → `set: { of: "input", input?, field }` — the members
    are derived from the app's own records: start at the read's **record-typed** input
    (`set.input` names which when several are declared; the input's type must already be
    modeled — the DQ-60 no-forward-reference mirror) and follow the named declared field. Only
    the single-field follow is admitted. Removal falls out free: the corpus is the membership as
    it stands, so a removed member's records drop out of scope on the next merge.
- **Mutation:** creates the `reads[]` node — `{ id, returns, inputs?, from: { set } }` —
  `returns` and `inputs` exactly as T16's (a multi-type return is legal; the same input typing
  and starting-source checks apply; a per-row facet and a declared sort are not offered on a
  set read — no example has needed them) — and writes both edges (the requirement's own
  `readIds` always; the consuming component's `bindings.readIds` when already formed — T15's
  copy rule lands it pre-formation). No `answeredBy` is authored: a set is enumerable (after at
  most one extra read for the data-derived form), so the client answers — the DQ-44 floor holds.
- **Queues:** T11 when `inputs` is non-empty (an input's live value comes from a selection
  affordance, as for T16). Nothing else — but note the sweep: the moment this node lands, a
  written returned type meets T14's structural condition and the identity question dispatches
  next (it is family).
- **No skip** (ruled 2026-11-25): this question finishes the whose-records answer, which lives
  in the session ledger, so a skip would leave a plain read of the person's own records and
  nothing in the document to say otherwise. `skip for now` is not offered; going back reopens
  the whose-records answer.
- **Not exercised end-to-end:** no session has chosen the literal or data-derived form, or
  declared a typed input or a multi-type return on a set read (#2 carries `configured`).

### T14 — Set the data type's merge identity  *(grounded — decisions.md 2026-05-28 / DQ-9; collapsed to one step per the subtractive identity ratification, 2026-05-30, which supersedes DQ-13; trigger made structural by the reads refactor, 2026-09-01 point 5, with the external-contract exemption ruled 2026-09-03)*

- **Trigger:** structural, no longer an enum value — a type the app WRITES (some `do-data`
  requirement carries it) that some read draws from BEYOND the user's own repo (a `reads[]` node
  with `from` set or network returning it, or a derivation's corpus entry naming it beyond self)
  under no external contract, with `mergeIdentity` still unset. Fires the moment both halves
  first hold — typically right after the T13/T16 that declares the beyond-self read, which may
  be rounds after the type was modeled (the deliberate re-seating: the sharing question follows
  the READ that shares the type, not the type's creation). It is data-modeling family, so it
  defers pending T6 re-offers in its chain. On a multi-type return, every returned type is
  checked.
- **One-step closed template** (no step 2, no live consequence rendering, no field selection —
  the subtractive identity ratification eliminated the content-keyed shape).

  **Prompt:** "If two users each have a *<Type Name>*, should they be able to **collaborate on
  the same** *<Type Name>* — see each other's via merge, update each other's, mark each
  other's done/removed?"

  **Response mode:** `closed-choice` (yes/no shape).

  **Options:**
  - **"Yes — they can each see and update each other's via merge"** → sets
    `mergeIdentity: "system-id"`; **side-effect:** the framework auto-adds the field
    `{ name: "id", type: "id", required: true }` to this type's `fields[]` if not already
    present. The user sees the new field appear; values are framework-supplied (the writer's
    rkey on creation; copied forward by collaborators).
  - **"No — each user's *<Type Name>* stays separate"** → sets `mergeIdentity: "per-record"`;
    no field auto-added.

- **Reach under the structural trigger:** every written type some read gathers from other
  people's repos answers it — #6's reviews and places and #9's ratings answer *no* ("each record
  distinct"), #2's grocery items and lists answer *yes* ("same logical thing"). Emission
  enforces the answer as a hole: a written type read beyond self under no external contract
  with no `mergeIdentity` blocks generation (required & explicit — the DQ-9 posture under the
  structural condition).
- **Not asked** for unwritten types (someone else's network data has someone else's identity
  semantics), for self-only types (nothing merges), or — ruled 2026-09-03 (trial-review rider
  1) — for a written type whose only beyond-self reads are answered by an **external contract**
  (`answeredBy.contract:"external"`): the client fetches no copies to reconcile, so merge
  identity has nothing to say; a hypothetical Bluesky composer's `app.bsky.feed.post` (written
  to the user's repo, read back from Bluesky's own service) is never asked and carries no
  `mergeIdentity`. The same exemption governs emission's hole and T9-enum's tombstone gate (a
  tombstone means nothing where nothing merges). A **derived** read's `returns` does not count
  either (rider 6) — its corpus entries do; nor does a per-row facet's type (no copies reach the
  client).
- **Transparency note (wizard helper, system-id case):** the wizard surfaces the collaboration
  semantic plainly ("two users can update the same *<Type Name>* — when one marks it done or
  removes it, that's what both see"). Plus a note about same-name distinctness ("two users
  independently creating a *<Type Name>* with the same name will produce two *<Type Name>*s —
  the app surfaces existing matches when adding"). Disclosure, not gated.
- **Why no composite shape:** the framework no longer offers content-keyed merging
  (`{ sharedKey: [field, ...] }` from the now-superseded DQ-13). The "same-name = same thing"
  semantic is moved to app-level UX (component behavior — first-party or community Inlay), per the
  meta-pattern — framework provides identity + lifecycle, app provides duplicate-detection UX.
- **Cross-repo identity (DQ-22, 2026-06-08):** #6 surfaced it and it needed **no** new merge
  mechanism — a gathered entity is owned data (a `Place` type) referenced **cross-repo** by
  AT-URI; the gathering service groups reviews by that reference. Place still answers this
  question (*no*, per-record) because the app writes it and a network read returns it; the
  reference itself adds nothing to merge.

### T17 — Declare a data type's record origin (non-manual: seeded / generated / community) + its corpus + per-record provenance  *(grounded — decisions.md 2026-06-14 / DQ-30 + 2026-06-26 / DQ-38 + 2026-06-26 / DQ-40 + 2026-06-27 / DQ-41; resolves OQ6, discharges DQ-27)*

- **Trigger:** an **owned** DataType node (`source:"new"`) with no origin, asked once for **every**
  owned type after its field loop (finding 14, 2026-07-27 — the trigger was previously
  co-spec-driven, a signal a product run doesn't have); a peer of T14 in the data-modeling
  sub-flow, whose sequence is T7 → T8 → T9 → T17. The common case (groceries, reviews, ratings)
  answers the manual default **"I add them myself"** and moves on — one question, no `origin` written,
  the outcome held in the session ledger (finding 10). A non-manual answer means the records are
  **materialized into this editable collection** from somewhere. **Not fired for live-external reads** —
  those are network reads under an external contract (T16), read-only and not materialized, a
  different thing.
- **Prompt:** "Where do this type's records come from?" → default **"I add them myself"** (manual; leave
  `origin` absent) vs three non-manual origins (DQ-38):
  - **"seeded from an external source"** — one external feed/source streams records in (#8). (DQ-30)
  - **"generated by an engine"** — an AI/generating engine produces records into the collection (#14). (DQ-38a)
  - **"forked from the community"** — the user browses peers' public records and forks chosen ones in (#15).
    (DQ-38b)
- **Response mode:** `closed-choice` (manual / seeded / generated / community), then `free-text` for the
  source label + (kind-dependent) reference.
- **Mutation (non-manual cases):** sets `dataTypes[].origin = { kind, source:{ name, ref? } }`. The type
  stays `source:"new"` — records are **owned and editable**, written only by their owner; the origin
  only *populates* them, and manual additions remain allowed (mixed origin needs no per-record mark). `name` =
  the human label; **`ref` is read per kind** (DQ-38):
  - `seeded` → `ref` = a feed/URI/NSID (opaque pointer; may be absent if the co-spec names no concrete
    service, as #8).
  - `generated` → `ref` = the generating engine's **DID** (the `servedBy` callable-service addressing of
    DQ-26); **absent ⇒ a first-party built-in generator** (DQ-26's runnable default — the foregrounded no-code
    path). The engine **is** the source.
  - `community` → `ref` = the **lexicon NSID** peers publish (browsed and forked).
- **Corpus follow-up (any non-manual kind — DQ-40, 2026-06-26):** then ask **"does this ingestion read any of
  the app's own data types to produce its records?"** If yes, set **`origin.derivesFrom = [dataTypeId, …]`**
  (the owned dataType ids the ingestion reads). #16's `dt-card.origin.derivesFrom = ["dt-note"]` — flashcards
  generated **from** the user's own notes. This is the **write-side analog of `reads[].derivesFrom`** (DQ-28):
  a **static corpus** declaration, **not** a per-call `input`, with **no `parameterizes` edge** (the engine
  reads the corpus server-side; access is implementation). It is **type-level** (the collection derives from
  the collection), **not** a per-record back-link. Default **absent** (most origins read no app data — #14's
  generator took only a runtime topic, #8's feed seeds from outside). General to all non-manual kinds, though
  only `generated` has exercised it (#16).
- **Provenance follow-up (any non-manual kind — DQ-41, 2026-06-27):** then ask **"should each record record
  *which individual upstream record* it came from (an author credit / attribution)?"** If yes, set
  **`origin.provenance = "per-record"`** — which **auto-adds a reserved `provenance`-kind field** to the type's
  `fields[]` (a framework composite `{ sourceUri: <at-uri>, author: <did> }`; **not** authored at T9, the
  `id`/system-id parallel). #17's `dt-recipe.origin.provenance = "per-record"` — each forked recipe credits the
  peer recipe + author it was forked from. This is the **write-side identity analog of mergeIdentity:"system-id"**
  (#2): a reserved reconciliation identity the runtime reads (render **attribution** now; the **#18 re-sync dedup
  key** later — DQ-42 reuses it). The reserved field is **`required:false`** (MIXED ORIGIN — present on
  forked/seeded/generated records, absent on manually-added ones in the same collection; DQ-30's "no per-record
  mark for the origin *kind*" still holds — attribution is the different thing that needs the mark). It is a
  **stored snapshot** (captured at fork/seed/generate; may dangle if the source changes while the owned copy
  stands — #15 ownership), **attributional** (where the copy came from), **distinct from DQ-22's functional
  `reference`** (the pointer a record *is about*). Type-level facet, per-record field. General to all non-manual
  kinds (seeded = which upstream record, generated = which engine run, community = which peer record); #17
  exercises `community`. Default **absent** (#8/#14/#15/#16 carried no per-record attribution).
- **Re-sync follow-up (any non-manual kind — DQ-42, 2026-06-28, #18):** then ask **"does this source re-check
  over time — re-pulling to add new records and refresh existing ones — or is it a one-time import?"** If
  recurring, set **`origin.refresh = "recurring"`** (default/absent ⇒ `"once"`, the one-time import — #8/#14/#15/
  #16/#17 unaffected). A recurring origin **dedups implicitly** on the reserved `importedFrom` provenance field (set
  `provenance:"per-record"` alongside — DQ-41): match ⇒ update/skip, no match ⇒ insert. **No separate `syncKey`
  slot** (DQ-42 ruling — recurring + provenance ⇒ dedup on it). Then ask the **three-way edit-precedence
  question**: **"when the source changes a record you've edited by hand, what should happen — keep yours, take
  the source's, or ask you each time?"** → set **`origin.onConflict`** to `"keep-user-edit"` (default),
  `"prefer-source"`, or **`"ask-user"`** (which **fires T18**, the conflict-review flow). Precedence is
  **enforced per-record** (DQ-42 ruling — per-record over per-origin): it **auto-adds a reserved `userEdited`
  `yes-no` field** (framework-owned, not T9-selectable, `required:false` — the id/importedFrom pattern) so only
  records the user has edited are protected; untouched records take source updates silently. **Honesty lines
  hold:** the **cadence** (interval/schedule/fetch) is never asked (implementation, line 1); the type still
  has **one writer, its owner** — the "other writer" is the source over time, not a concurrent peer, so
  **no merge identity** is involved (line 2); the **which-fields-differ** diff is implementation (line 3). General to all
  non-manual kinds; #18 exercises `seeded`. Default **absent/`once`** (every prior origin was one-time).
- **Scope (guardrail):** T17 declares the **origin** (kind, source, the static `derivesFrom` corpus — DQ-40,
  and the `provenance` facet — DQ-41) **only**. The fetch/parse/match/**generate** logic is **implementation**
  (meta-pattern); the generation **input** (a topic/prompt) and the community **browse** surface are runtime (a
  prompt is a runtime parameter, **distinct from the `derivesFrom` corpus** — the prompt is a runtime string,
  the corpus is a structural edge between declared nodes; the browse is the fork picker, consulted at adoption
  time — *not* a standing external read). **Refresh / re-sync / dedup-on-edit is now resolved
  (DQ-42, #18)** — set `origin.refresh`/`onConflict` per the re-sync follow-up above; **per-record provenance /
  attribution is resolved (DQ-41)** — set `origin.provenance` when attribution is wanted. **Subscriptions /
  notifications are resolved OUT OF DECLARATIVE SCOPE (DQ-44, 2026-07-03** — the client-realizable-floor
  boundary; no origin facet, no construct; see T0). Do **not** add a schema field for the prompt, the
  model, the engine params, a per-record corpus back-link (the corpus is type-level `derivesFrom`, not a
  per-record `reference`), the **sync cadence** (interval/schedule/fetch — implementation), or the **field-diff**
  computation (implementation).
- **Honesty lines (keep each origin distinct from its read-side sibling — DQ-38):**
  - `generated` ≠ a **derived read** (`derived:true`) — generated records are **owned/editable,
    materialized**; a derived read **derives on read** and stores nothing the user edits. Test: *after it
    lands, is the record owned-and-editable or recomputed-on-read?* No `reads[]` node for a generated origin.
  - `community` ≠ a **network read** under a declared contract — forked records are **owned editable copies
    in the user's repo**; a network read **live-gathers** peers' records, owning nothing. No `reads[]` node
    for a community origin.
  - `community` ≠ `seeded` — `community` is **selective per-record fork from many peers**; `seeded` is a
    **stream from one source**. Distinct `kind`, not a `seeded` flavor.
- **Relationship:** each non-manual origin is the **materialized-into-owned sibling** of a read-side
  construct — `seeded`: a network read under an external contract, `generated`: a derived read,
  `community`: a network read under a declared contract (the last being the data analog of the `inlay`
  open-community component register, DQ-7). Discharges **DQ-27**
  (#9's deferred seed-into-owned); #9 stays `complete` on its live branch and may optionally adopt `seeded`.
  With #14/#15 run, A8's open bottom is **closed** (DQ-38 closed it at the schema level).

### T18 — Conflict-review flow: set up the proposed-update inbox + per-field resolver  *(authored-ahead — decisions.md 2026-06-28 / DQ-43; trigger `origin.onConflict:"ask-user"` is gated on the re-sync core DQ-42)*

- **Trigger:** an owned data type's `origin.onConflict` is set to **`"ask-user"`** — the three-valued
  edit-precedence value where, on a recurring re-pull, a source change to a *user-edited* record is **set aside
  for review** rather than silently kept (`keep-user-edit`) or overwritten (`prefer-source`). **Now live:**
  `origin.refresh`/`onConflict` (the re-sync core, **DQ-42**) were ratified 2026-06-28, so this trigger fires
  when T17 sets `onConflict:"ask-user"`. The constructs were authored-ahead (the #11/#12/#13 pattern); #18's
  completion run is the first to reach them.
- **Purpose:** model the **machine-proposes / user-reviews** loop as **data + UI + action** — never the field-diff
  computation (implementation, meta-pattern, like the merge engine and the sync cadence).
- **Derives three things:**
  1. **A proposed-update data type** — an ordinary owned collection, written only by its owner and read
     only from the user's own repo, so it needs no `reads[]` entry (the #8 settings precedent: persisted
     app state is ordinary data). Fields: a **`reference`** to the edited target record + a
     **`record-snapshot`** field (`snapshotOf` = the target type) holding the source's incoming differing values.
     The user confirms/names it (or it is framework-derived, like #2's auto-added `id`). A single re-pull can
     surface many conflicts, resolved one at a time, so they persist as records between the re-pull and resolution.
  2. **An inbox read component** — a `list` over the pending proposed-updates (binds a `read` requirement). An
     inbox→resolver drill-down re-uses the **`parameterizes`** edge (view-target species, T11) — already covered;
     folding the resolver inline is an acceptable alternative.
  3. **The resolver component** — realized at **T12** as a **reconcile-`form`** (see T12): binds the
     proposed-update only, edits the referenced target via the proposal's `reference`, renders each field as a
     two-candidate (current vs. incoming) choice.
- **The two requirements are T18-derived, user-confirmed (finding 18, 2026-07-30):** nothing upstream authors
  them — a product run's user declares the review intent by picking **ask-user from T17's closed menu**, not by
  an answer sentence T3.5 could break down (fixture #18's scripted answer happened to contain one; a real run's
  won't). T18 presents both pre-filled and editable: a `read` — "see the source changes waiting on **[type]
  records** you've edited" — and a `do-data` — "resolve a proposed update to a **[type] record**: keep your value
  or take the source's, field by field." The attributive type-name pattern avoids guessed plurals; every domain
  word in the pre-fill is the user's own type name re-displayed (no-AI-parsing; the keep-as-one confirm-or-edit
  posture). Their `answerIds` point at the answers behind the re-syncing type (#18: a1) — the ask-user choice is
  the intent declaration — and their `dataTypeIds` at the proposed-update type (the finding-9 edge).
- **Response mode:** `closed-choice`/`free-text` to confirm/name the proposed-update type and to confirm/edit the
  two pre-filled requirement descriptions; the inbox and resolver are realized by T12.
- **Mutation:** adds the proposed-update `dataTypes[]` entry (with its `reference` + `record-snapshot` fields), the
  two derived requirements, the inbox `read` component, and the resolver component (realized by T12).
- **Scope (guardrail):** T18 declares the **record + screen + choice** only. It does **not** model *how* the app
  detected which fields differ, *how* the chosen values are applied to the target, or *how* the proposal is cleared
  on submit (all implementation, meta-pattern). The incoming values are a **stored snapshot** captured at re-pull
  time — **never a live re-fetch** (the #17 line). Resolution is **manual per-field**, distinct from
  the automatic tombstone rule of a client-merged shared type (#2 — one writer here; the "other writer" is
  the *source over time*, temporal, not a concurrent peer).

### T20 — Form views: name views and place components on them  *(grounded — decisions.md 2026-07-03 / DQ-48; the inherited ViewsPanel: "+ New View" + name input + component chips + the unassigned tracker; a view's own inputs — DQ-69 + DQ-70, 2026-09-04)*

The step that **forms view nodes from realized components** — the view-layer parallel of T15 (which
forms components from requirements). Previously implicit: every example's `views[]` was authored
silently (the audit gap — T10 *requires* ≥2 top-level views but nothing created them; T11 creates only
drill-down detail views, as a side effect).

- **Trigger:** realized components exist that are placed on no view. The inherited "Unassigned
  Components — *N* remaining" tracker is the worklist form of this trigger.
- **Default (wizard leads):** **one view holding all components**, in authoring order — the
  `view:single` outcome, the slate's commonest shape. The user keeps it, renames it, or splits.
- **Elective split:** create a view (`free-text` name — "Home", "Settings", …), place components on
  it (`select-from-prior` over components; array order = render order), repeat. A component may sit
  on **several** views (`card:component-reuse` — #7's `c-header`, #10's `c-profile-display`). A view
  entry may carry **`inputs: [{ name, type, startsFrom? }]`** — the view's own typed inputs, with the
  same checks as a read's (DQ-69 + DQ-70, 2026-09-04); no example declares one yet.
- **Name already in use** (`builder/ui-spec.md` § 3 item 8, 2026-11-08): a view's name is
  compared, under the schema's name rule (`schema/v0.md` § Validity, "The name rule"), with the
  names of the app's other views. A name already in use is refused, and the sentence shows
  under the box: "Another view is already called “<name>”. Choose a different name." *(draft
  sentence)*
- **The order question** (ruled by the user, `notes/build-log.md` entry 32): for each page
  with two or more top-level components, once every part is made and placed (invariant 7), the
  card "Here's the order the parts sit in on <page>. Move any up or down." with a move-up-and-
  down list and the line "You can also drag them around on the map later." Its answer writes
  the page's `componentIds` in the new order (and refills a `layout`'s slots in that order,
  rows, columns and widths kept); keep and skip leave the page as it was. Asked again, over the
  whole list, for a page that gains a part after its order was asked; a part leaving asks
  nothing. Opening a document, or a hand edit on the map to a page's parts or layout, settles
  that page's order question. A detail page with two or more parts is asked too.
- **Response mode:** `closed-choice` (keep the one-view default / split) → `free-text` (view name) +
  `select-from-prior` (placement).
- **Mutation:** creates/updates `views[]` (`id`, `name`, ordered `componentIds`).
- **Interplay:** T11 (species A) may still create a detail view directly — it lands in `views[]` and
  is renameable here. T10 (chrome nav) unlocks at ≥2 top-level views and dispatches only once every
  pending placement here has drained (invariant 6, DQ-66) — and a placement that mints a new top-level
  view after a menu exists re-fires T10 over the current menu plus that page. T19's gate (the DQ-48
  clause) catches any component left unplaced at generation — place it / remove it. **Composites (DQ-49, 2026-07-04):** a
  view's `componentIds` is the page's **top level** only — when T12's slot-filling puts a component
  into a composite's slot, it leaves this list (the composite represents it) while staying first-class
  in `components[]`; a slotted child needs no placement here. The same holds for a `group`'s children
  (DQ-57, 2026-08-15): the combine event swaps the group into the earlier child's position and both
  children leave the list.
- **Revisable:** re-enterable to move components between views, rename, merge, or split (an
  evolution event).

### T10 — Navigation sub-flow: chrome navigation over the views  *(grounded — decisions.md 2026-05-27 / DQ-6; inherited navigation-subtypes; waits for placement and re-asks on growth 2026-08-27 / DQ-66)*

- **Trigger:** the spec graph has **≥2 top-level views** (the inherited gating — nav forms are
  disabled until views exist — narrowed by DQ-66, decisions.md 2026-08-27: a view reached only by a
  `parameterizes` edge, a drill-down's detail view, is **not top-level**). Worklist-queued, not
  user-initiated, and **dispatched only after placement** — a queued T10 is ineligible while any T20
  is pending (invariant 6), so the menu is always proposed over pages that exist. **Re-fires on
  growth:** whenever the top-level view set has grown since T10 last fired (a later round's page,
  minted by its placement pass), T10 is queued again and dispatches after that placement drains.
  There is no once-ever ledger key: the session remembers the top-level view set T10 last fired
  over (session state, never a document slot); an unchanged set never re-fires.
- **Auto-default (wizard leads):** on the **first** firing, a **menu** linking the top-level views
  (inherited: "every view gets a navigation menu linking to all other views"; detail views are left
  out of the proposal — the builder may add one by hand at customize). On a **re-firing**, the
  **current menu plus the newly added top-level view(s)** — never the default menu over all views,
  so a plain "keep" cannot overwrite a customized menu. Either way the builder **keeps, customizes,
  or removes** — they do not author it from scratch. **Declinable (DQ-34, 2026-06-21):** nav is an
  *optional overlay* — ≥2 views with no nav is a legal terminal state (`view:multi`). Removing the
  menu is a valid, complete outcome; do not treat the auto-default as mandatory. **Declining a
  re-offer changes nothing:** the existing menu stays exactly as it is — `remove` is an explicit
  choice, never the meaning of a decline, and the menu never changes without an answer. A declined
  re-offer that leaves a page unreachable is reported by T19's unreachable-view gate item, which
  re-opens T10; there is no separate "revisit navigation" user event (DQ-66 rejected one — the
  re-ask plus the gate cover every case).
- **NB — view audience is NOT elicited here (DQ-36, 2026-06-22):** an **audience-split** `view:multi`
  (an owner-view vs a visitor-view of the same data, e.g. #10's profile) is **not** chrome nav and needs
  **no** audience/visibility field. Which view a viewer gets is **implied** by the write affordance +
  requirement-actor (a view holding an owner-only `do-data` write affordance over the user's own data is the owner-view; a
  read-only view is public) and routed by the runtime (meta-pattern). Do **not** queue a Red asking how to
  mark a view's audience — there is no such construct, by ruling. (Owner-only *readable* private fields are
  a separate, still-open question, unforced by the slate.)
- **Prompt / options:** `closed-choice` over the chrome kinds — the `navControlType` set (the repurposed
  `navType`, closed-top): pick **menu**, **forward-back**, or **direct**, then that kind's sub-choices
  (DQ-37, 2026-06-23 — the config is *discriminated by navControlType*, so the walk-through branches):
  - **menu** (max 1) — ordered `nav.items: [{viewId, label?}]` (label optional → derived from the view's
    `name`) · `landingViewId?` (default first item) · `menuVisibleOn?` (which views show it; default all).
  - **forward-back** (max 1) — `nav.pageOrder: [viewId, …]` (the sequence) · `prevLabel?`/`nextLabel?` ·
    landing = `pageOrder[0]` unless `landingViewId`.
  - **direct** (multiple) — `nav.links: [{fromViewId, toViewId, label?}]` — fixed view→view links. NB
    distinct from the T11 `parameterizes` edge: a direct link carries **no** parameter (chrome / fixed); a
    `parameterizes` view-target edge carries a selected item (drill-down / data-determined). Do **not** model
    a direct link as a no-parameter `parameterizes` edge (DQ-37 issue 1, option ii — boundary kept crisp).
- **Response mode:** `closed-choice` (kind) + view references (`select-from-prior` over existing
  views). Every domain value is a *view reference*, never free text — and **never a forward
  reference** (DQ-66): an answer names only views that exist when it is given.
- **Mutation:** creates — or, at a re-firing, **supersedes whole under the same component id** —
  a **nav component** whose bindings target the **view graph**
  (`bindings.viewIds`, the canonical edge) plus the per-subtype **`bindings.nav`** config (DQ-37); realized
  by the **matching** framework `componentType` (`menu`/`forward-back`/`direct`) via T12 — must-match rule
  (DQ-45, 2026-07-03): the nav component's `componentType` equals its `navControlType`. Validation: views in
  items/pageOrder/links ⊆ `viewIds`. Navigation is **view-level structure**, not a requirement.
- **Status (DQ-37 ratified 2026-06-23; enum completed by DQ-45, 2026-07-03):** the chrome-config shape is
  **settled** — the per-subtype `bindings.nav` object above (`navControlType` discriminator +
  menu/forward-back/direct field sets), on the nav component. All three branches are exercised: **#11** menu,
  **#12** forward-back, **#13** direct. **Dispatch and re-ask (DQ-66, decisions.md 2026-08-27):**
  forced by the first driven session (#22 — six drill-down detail views tripped the old trigger
  ahead of six pending placements, and a once-ever question could only be declined); the
  placement-first invariant, the growth re-ask with its current-menu-plus-new-page proposal, the
  decline-changes-nothing rule and the T19 backstop are exercised by no replay fixture yet.
- **Future (caveat, DQ-6):** "control the look and feel of a nav component" = pointing its T12
  realization at an authored component — a future UI feature, **no schema change**.

### T11 — Parameter edge: a component's output parameterizes a read  *(grounded — decisions.md 2026-05-27 / DQ-6; GENERALIZED 2026-06-07 from drill-down to the parameter edge; species B typed — DQ-69 + DQ-70, 2026-09-04)*

Draws the **`parameterizes`** edge — a component's output supplies a parameter to a read. It has
**two species**, by two triggers; drill-down is the first, the do-ui-input-to-read the second.

- **Species A — drill-down (collection item selection → detail view).**
  - **Trigger:** a **collection component** exists (`componentType: "list"`, bound to a collection
    data type) in some view.
  - **Prompt:** "When someone selects an item in *<this list>*, what happens?" *(phrasing TBD)*
  - **Response mode:** `closed-choice` — **open a detail view** / **nothing**.
  - **Mutation:** if "open a detail view," sets the collection component's **`parameterizes`** to the
    **`detail` view** of that data type (linking to it, or creating it) — the view-target species.
    Data-determined; the master-detail edge, **view-level structure** on the component. A detail view
    minted here is reached by the `parameterizes` edge, so it is **not top-level** for T10's purposes
    (DQ-66): it neither counts toward the navigation trigger nor enters the default menu proposal.
    The edge to a view is always the bare id, whatever inputs the view declares (2026-11-24): it
    carries the selected record and names no input.
- **Species B — do-ui input → read component (in-place).**
  - **Trigger:** a `do-ui` input component and the **read it drives** were realized as **separate**
    components (T15 chose two, not one integrated component — the consumer-cardinality criterion).
    Queue-driven, not doc-computed: T15's two-linked answer queues the invocation **targeted at the
    input component** (DQ-58(b)) — as does T15's late-arrival **wire arm** (DQ-62, 2026-08-17),
    which pins the input end when one half of the pair formed before the other arrived — and the
    queued item outlives trigger sweeps on that answer's authority.
  - **Prompt:** "When someone supplies a value in *<this input>*, which read does it drive?"
    *(phrasing TBD)*
  - **Response mode:** `select-from-prior` — pick the consuming read component. **No skip**
    (ruled 2026-11-25): the question finishes T15's two-linked or wire answer, which lives in
    the session ledger, so a skip would leave a control wired to nothing with no mark in the
    document. `skip for now` is not offered; going back reopens T15's answer.
  - **Mutation — the live source of a typed input (DQ-69 + DQ-70, 2026-09-04):** the answer
    `{ species:"input-to-read", readComponentId, input? }` sets the input component's
    **`parameterizes`**. Where the target component declares typed inputs (its own, or those of the
    reads it binds), the answer **must name the input it fills** and the edge is `{ target, input }`;
    where the target declares none, `input` is left out and the edge is the bare component id — the
    control's value narrows what the component shows over records it has already fetched (a search box
    over a list: #6, #9, #21). That narrowing is the component's own rendering (DQ-33; DQ-24), not a
    change to the read, so the spec says no more about it. A value that must change what the read
    *fetches* is a typed input; a free-text value cannot be one under DQ-69 point 8, so a server-side
    search term has no expression yet (a known door, unforced). The consumer stays on screen; nothing
    navigates. **The
    source must be a do-ui piece** (DQ-62, DQ-58(b), DQ-24 stand): a component realizing a `do-data`
    requirement — a form that stores something — is refused by name (the engine's unchecked
    acceptance of the settings form there was the bug DQ-70 reported, not a widening to keep; a
    generator reads the saved record's field, which is the input's *starting* source, not the
    form). A source that declares its own typed inputs must hold one of the same type as the input
    it fills (#25's picker: one value of `Resource.division`, filling the feed's `division`).
- **Asked again when the target gains an input (2026-11-24).** A bare edge may come to point at a
  component that declares an input: the read's question was revisited and added one (T16), or the
  component's own inputs were declared after the edge was drawn (T12). The answer that adds the
  input is accepted. Species B's question is then asked again for that edge's source, and its
  answer must name the input the edge fills. Until it is answered the bare edge is a hole of the
  finished AppSpec (`schema/v0.md` § Validity).
- **Both species:** the target id resolves by namespace (a view vs. a component), and that determines
  whether the edge navigates — not stored separately. The edge is **not a requirement, not chrome**.
  Species B replaces the former "app-level wiring, no schema edge" disposition (DQ-20b), now superseded
  (`decisions.md` 2026-06-07): the input-to-read tie that crosses a component boundary is modeled
  structure, not implementation.

### T15 — Group requirements into components  *(grounded — decisions.md 2026-06-07; fills the long-missing component-formation step; the wire arm's do-ui rule — DQ-70, 2026-09-04)*

The step that **forms component nodes from requirements** — previously implicit (the flow silently
defaulted to one component per requirement, which is what gave #5 two components without ever asking).
It runs after a view's requirements are defined and before T12 realizes each component.

- **Trigger:** a view's requirements exist with no components formed yet (or a `do-ui` input requirement
  and a `read` requirement coexist and have not been grouped).
- **Default:** **one component per requirement.** Most requirements map to their own component; T15 is
  silent and just creates them, except in the cases below that ask.
- **The interesting case — a `do-ui` input that feeds a `read`:** T15 surfaces the **one-vs-two**
  choice, with a default set by the **consumer-cardinality criterion**:
  - **One integrated component (the default when** the input's value has a **single consumer** and the
    input has **no independent purpose**): the input is the parameter-entry affordance of its consumer.
    One component binds **both** requirements (`requirementIds: [input, read]`). The input-to-read tie is
    **internal** to that component — no edge (the timer-countdown analogy genuinely holds here).
  - **Two separate components (the default when** the value feeds **several** consumers, or the input has
    an **independent purpose**, or the user wants to **reuse** the input): one component per requirement,
    and T11 (species B) draws the **`parameterizes`** edge from input to read.
- **Prompt (the interesting case):** "Is *<this input>* part of *<the thing it drives>*, or its own
  reusable piece used elsewhere?" *(phrasing TBD)* — pre-answered by the criterion; the user confirms or
  overrides.
- **Guidance (ratified 2026-08-14; final phrasing polishable under OQ-flow-3):** shown with the
  one-vs-two ask — *"If this input exists only to drive this one display, they usually work best as a
  single piece. If it might drive other things, stands on its own, or you'd reuse it elsewhere, keep
  them separate — separate pieces can use the framework's ready-made displays and can be rewired
  later."* The consumer-cardinality criterion said to the builder, structurally — no domain content,
  so the no-AI line holds.
- **Response mode:** `closed-choice` — **one integrated component** / **two linked components**.
- **Mutation:** creates the component node(s) and their `bindings.requirementIds`, copying the grouped
  requirements' own `dataTypeIds`/`readIds` edges (T6/T8/T13/T16, finding 9) onto the component's
  `bindings` — the realized landing spot. **A group may narrow the copy (DQ-64, 2026-08-20):**
  an optional per-group `dataTypeIds` subsets what the copy rule would produce — the
  validator's bound is **subset-only, non-empty** (a component's `bindings.dataTypeIds` must
  sit inside the union of its requirements' own type edges; the override removes, never
  adds — bindings stay requirement-honest). If two, queues T11 (species B) **targeted at the input** —
  the pure-`do-ui` group's component, derived from this answer (DQ-58(b), decisions.md 2026-08-16):
  T11's own trigger computes species-A (list) targets only, and its mutation writes on its target,
  so the queued item must carry the component the edge lands on. Either way, queues T12 to
  realize each component.
- **Name already in use** (`builder/ui-spec.md` § 3 item 8; sentence ruled 2026-11-26): a
  component's name is compared, under the schema's name rule (`schema/v0.md` § Validity, "The
  name rule"), with the names of the app's other components. A name already in use is refused,
  and the sentence shows under the box: "Another component is already called “<name>”. Choose a
  different name."
- **Requirements on the same data type (ruled by the user, 2026-11-29):** when components are
  formed and two or more of the requirements being formed use the same data type, one question
  asks whether they share one component or get one each. It is asked once, at the first of
  them in the order the answers were entered, and names them all: "Should “add an item” and
  “check an item” share one component?" (three or more: "“a”, “b” and “c”"); title "Forming
  components", counter "One or two" ("One or three", …); "Both use Item, so they can be one
  piece or two." The choices: **"One each"** (the default, listed first) / "each gets its own
  piece; they can sit on the same page", and "One component for both" ("for all three") /
  "they show as one piece, and you choose its look once". One component: one group binding all
  of them (the copy rule unions their type and read edges), named from a read's words when one
  of them is a read, otherwise from the shared data type's name; the others' T15s go stale, and
  T12 asks once, its full menu open (a checklist among them when the type has a text field and
  a yes-or-no or choice field). One each: the first is formed alone, as in the common case; a
  data type a component already binds is not asked about again, so the rest are formed
  silently. Recognized from the document's shape: the requirements not yet in a component that
  use one of this requirement's data types no component binds yet. Left out, keeping their own
  cards: the halves of an input-and-read pair, and a change to saved records with a read of its
  type from an earlier answer (the late-arrival card's lifecycle join asks about it).
- **Fan-out (DQ-64, 2026-08-20):** a requirement may appear in **more than one** group when
  the groups carry distinct type subsets — one intent, several per-type components (#8's
  r3: five add-forms, one per dated type). A fanned-out requirement's subsets must
  **partition** its type set: together they cover every attached type (nothing silently
  unrealized — the DQ-47 honesty) and they do not overlap (an overlapping fan-out waits
  for a forcing example). Elicitation: when a multi-type requirement reaches formation,
  one question — **one component over all of them** (the default; the plain copy rule,
  exactly what a union read wants) or **one per kind** (the fan-out; each formed component
  confirmed with its one type). *(phrasing TBD, OQ-flow-3)* Fan-out is this composition —
  the attach loop plus subset groups — not a first-class construct (DQ-64 rejected arm).
- **Composite formation (DQ-49, 2026-07-04):** a composite component (#20's tabbed unit) binds **only its own
  requirement** in `bindings.requirementIds` (r7, the tab-switching `do-ui`); the components that will fill
  its slots keep their own requirement bindings and are **not** merged into it — containment is recorded by
  T12's `bindings.slots`, not by requirement grouping. Every requirement keeps exactly one realizing
  component (the DQ-46/DQ-47 honesty).
- **Join (DQ-53, 2026-08-03):** instead of forming a new component, the answer may name an **existing**
  one — the requirement joins its `bindings.requirementIds`, the requirement's data-type/read edges
  union into the bindings (the formation copy rule), and the component's chosen realization is
  **cleared** (every T12-authored slot), so T12's standing trigger re-fires and the user re-chooses how
  the enlarged component renders. Placement stands (T20 triggers only for unplaced components). Whether
  the existing realization can absorb the new job is the user's judgment at the re-ask — the full T12
  menu is open, with `open` as the honest bottom if nothing fits.
- **Wire (DQ-62, 2026-08-17):** when the late requirement is one half of an input/read pair whose
  other half is already a formed component (recognized structurally: the late requirement's
  classified kind + an unwired pure-`do-ui` component — no inference), the question offers a third
  arm beside new-component and join: **"keep it separate, and wire it"** *(phrasing TBD,
  OQ-flow-3)* — form the late requirement's own component **and** queue T11 (species B) targeted
  at the input, the DQ-58(b) route reused. The answer pins the *input* end (the new component when
  the input arrived late; a named existing component when the read did); T11's select-from-prior
  picks the read, and `parameterizes` lands on the input either way. No realization churn: unlike
  the join, the counterpart component is untouched. **Fork guidance** *(phrasing TBD, OQ-flow-3)*:
  the join's cost is stated where the choice is made — the combined piece falls outside the closed
  `componentType` set in practice (the T12 open-realization placeholder, #5's accepted shape) —
  against the wire's payoff (both halves stay ready-made building blocks; the connection is
  modeled). A wire offered and *declined* is not re-offered — that repair, like un-joining, waits
  for OQ-flow-4's editing machinery. **The wire's input end must be a do-ui piece** (DQ-70,
  2026-09-04): a component realizing a `do-data` requirement is refused here by name, before
  anything lands. The grouping step's connection choice keeps its do-ui recognition rule and **is
  not where a setting is attached** (ruling point 3): a saved value a display should start from is
  the read input's `startsFrom`, declared at the read question or through the revisit door; the
  settings form is a plain group. DQ-32's "where a setting drives a read the existing edge covers
  it" is restated — the starting source covers it; the edge is the live half only. DQ-20(b)'s
  "app-level wiring" disposition is superseded for settings.
- **Revisable:** joining a later requirement is ratified (DQ-53, above). **Merging two formed
  components is NOT a T15 move** — it is the "combine components" user event (DQ-57, 2026-08-15),
  which wraps them in a `group` component without touching their realizations; T15's trigger cannot
  fire on two already-grouped requirements. Splitting/un-joining — pulling a requirement back out
  into its own component — stays an unspecified evolution event (OQ-flow-4).

### T12 — Choose a component's realization  *(grounded — decisions.md 2026-05-27 / DQ-7; fills the #4 component-content gap; open option added 2026-05-31; union render added 2026-06-14 / DQ-31; a component's own inputs — DQ-69 + DQ-70, 2026-09-04)*

- **Trigger:** a component exists with bindings but no realization.
- **Elicitation:** the realization is **chosen**, not authored as raw markup — exactly one of
  (**exactly-one AFFIRMED 2026-07-03, DQ-46:** a data component carries no decorative `contentNodes`;
  a label/heading over a data component is its own small `show` content component, its requirement
  fanning from the same answer — do not mix realizations):
  - a framework **`componentType`** (closed-top set `list`/`detail`/`form`/`table`/`card`/`image`/
    `gallery`/`menu`/`text`/`checklist`/`search`/`filter`/`calendar`/`forward-back`/`direct` — the last two added by DQ-45,
    2026-07-03, the chrome nav siblings of `menu`, must-match `navControlType`) — render **derived**
    from the type + the bound data type's fields; some primitives need a small field→role config
    (`componentConfig`). An **`image`** or **`gallery`** (ruled 2026-12-04, build-log entry 64) is
    offered only when a bound type has a file field that can hold a picture; its card asks which
    field is the picture (`imageField`, only when there are several; otherwise filled in) and an
    optional caption (`captionField`, a `text` field), and is skipped when there is nothing to ask.
    A **`search`** box (ruled 2026-12-05, build-log entry 66) is offered only for a piece bound to
    no data type; it has no card, and T11 then asks which list, table, gallery, checklist or
    calendar it narrows (its `parameterizes`).
    A **`filter`** (ruled 2026-12-06, build-log entry 67) is offered only for a piece bound to no
    data type, when some data type has an `enum` field; its card asks which (only when there are
    several) and declares the filter's own typed input, one value of that field (DQ-69 + DQ-70).
    T11 then offers the lists, tables, galleries, checklists and calendars showing that field's type; one
    with no input of that type gets one, named as the filter's, and the edge fills it
    (`{ target, input }`).
    A **`calendar`** (ruled 2026-12-07, build-log entry 68) is offered only when a bound type has a
    `date` or `created` field; its card asks which puts each record on a day (`dateField`, only
    when there are several, the created date listed last; otherwise filled in) and which `text`
    field labels each entry (`labelField`, only when there are several; otherwise the record's
    name), and is skipped when there is nothing to ask.
    A **`checklist`** asks for it in the same answer (ruled 2026-11-25): which `text` field is
    each row's label (`labelField`), and which field the checkbox reads and writes
    (`checkedField`), a `yes-no` field or an `enum` field; for an `enum` field, which of its
    values is checked and which unchecked (`checkedValue`, `uncheckedValue`), two different
    values, neither the `tombstoneValue`. The rules: `schema/v0.md` § Validity, "A checklist's
    setting". NB **`group`** (DQ-57, 2026-08-15) is in the closed set but
    **event-minted only** — created by the "combine components" user event, never offered on this
    menu;
  - an **`inlayComponentRef`** (open-bottom AT-URI of a chosen/authored Inlay component) — when the
    referenced definition declares a **slot contract**, the component is a **composite** and T12 continues
    into the slot-filling sub-flow (DQ-49, below);
  - **`contentNodes`** (for a `show` component) — the ordered content blocks (heading / paragraph /
    infoBox / `external-media` / …), composed here, not on the requirement (DQ-5 / A′). The
    **`external-media`** block (DQ-17, 2026-06-01) embeds a **static / fixed-literal** third-party
    video/audio: it carries a literal `src` URL + `mediaKind` (`video`/`audio`); the player's
    playback controls are the open-bottom embed's, not framework surface (a static external embed is
    a `show` realization + an optional `do-ui` peer, not a `read`). **Saved / data-bound external
    media** (e.g. a user's video library, #3's a7) is *not* this block — it is a normal data-bound
    component (T6 attaches the data type whose `text` url field holds the link; T12 picks the
    realization, `componentType:"open"` for a player not yet in the closed set), classified
    `do-data` + `read` (DQ-18, 2026-06-01);
  - **open** (decisions 2026-05-31; refined 2026-06-01; document slots finding 11, 2026-07-25) — the
    user describes a kind of component the framework's closed `componentType` set does not yet cover.
    The wizard records the description in **`openDescription`** (required with `componentType:"open"`
    — the realization's entire *render* content; `name` stays a short label; when the component binds
    an existing-lexicon type the answer also carries the DQ-19 field-pick payload — see the projection
    bullet below, DQ-56). By default this is a **blocking
    hole** — the spec is incomplete until the closed set grows (community→closed-top pathway, DQ-7) or
    another realization is chosen. **But the user may explicitly accept the open realization as
    TERMINAL** (DQ-15/16/17 session, 2026-06-01), recorded as **`acceptedAsTerminal: true`** on the
    component (absent = still blocking): the completion predicate then permits the open-realization
    component (the realization-layer parallel to DQ-2 orphan answers / DQ-47 implicit requirements),
    at the cost of a not-fully-derivable render — and the judgment is computable from the document
    alone. Common case: a `do-ui` requirement whose realization is an interactive element
    (timer, calculator, video-player) not yet in the closed set — e.g. #3's `c-timer`, accepted open.
  - a **reconcile-`form`** (DQ-43, 2026-06-28 — the #18 conflict resolver) — `componentType:"form"` with
    `componentConfig:{ mode:"reconcile", snapshotField:"<the record-snapshot field>" }`. Binds the
    **proposed-update record only**; reaches the **edit target** through that record's `reference`; renders **each
    field as a two-candidate choice** (the target's current value vs. the `record-snapshot`'s incoming value), the
    user picking per field. The one new capability over a plain `form` is editing the record the bound type
    **references** (not the bound type directly) — the same under any realization, so extending `form` is chosen
    over a new `review` componentType (DQ-7 promote-on-evidence; the pathway stays open if a second reconciliation
    example justifies a primitive later). Submit-apply/clear + the field-diff are implementation (meta-pattern).
    **Authored-ahead; DQ-42 ratified 2026-06-28** — exercised by #18 via its `onConflict:"ask-user"` trigger (T18).
- **Response mode:** `closed-choice` (componentType) / `select-from-prior` (Inlay component) /
  content-block authoring (contentNodes, incl. external-media) / free-text + open marker, then a
  *block-or-accept* confirm for the open case (open).
- **Guidance (ratified 2026-08-14; final phrasing polishable under OQ-flow-3):** shown when the
  builder heads toward the open option — *"Picking 'something not covered yet' means describing the
  component in your words — the framework then can't derive its display the way it can for a
  building block. That's a fair trade for a custom shape; accept it to finish with it, or choose a
  building block if one fits."* The honest cost the #5 re-authoring accepted knowingly, stated to
  every builder; structural only, so the no-AI line holds.
- **Mutation:** sets the chosen realization; **`origin` is derived** for resolved realizations
  (componentType ⇒ first-party; inlayComponentRef ⇒ inlay). The render is not stored. An open
  realization sets `componentType: "open"` + **`openDescription`** (the user's description) and, on
  an accept at the block-or-accept confirm, **`acceptedAsTerminal: true`** (finding 11, 2026-07-25);
  it does not set `origin`. Whatever the realization, if the component binds an existing-lexicon
  type the same answer applies the DQ-19 projection + cardinality snapshot (DQ-56, 2026-08-14).
- **Two component registers (DQ-7); origin is `{first-party, inlay}` (DQ-35, 2026-06-21).** Community
  members create/use components through exactly two registers, both surfaced here: (1) the **open
  community register** — author an Inlay component, select it by `inlayComponentRef` (permissionless,
  immediately usable; derived `origin: "inlay"`); (2) the **curated framework register** — a closed-top
  `componentType` (derived `origin: "first-party"`), which a broadly-useful community Inlay component can
  graduate into (promotion pathway). There is **no third "community-template" realization or origin** and
  **no component `provenance`** — the 2026-06-21 collapse removed both as phantom (a community template
  *is* an Inlay component; the open register is just an AT-URI). T12 records only the chosen realization.
- **Composite slot contract (DQ-49, 2026-07-04 — resolves OQ8; surfaced by #20's tabbed unit):** when the
  chosen Inlay definition declares a **slot contract**, T12 runs the **slot-filling sub-flow**: the wizard
  consults the definition live (thin-reference, DQ-19/DQ-33 — the contract drives the dialog; the definition
  is never inlined) and walks the declared slots. For a **component-shaped** slot the builder picks from
  `components[]` (`select-from-prior`); the **definition decides arity** — exactly one component or an ordered
  list (the same flat ordering views use; no wrapper components — a do-nothing grouping wrapper is exactly
  what DQ-46 extruded) — and may **constrain** what fills the slot. For a **value-shaped** slot the builder
  supplies a typed plain value (`free-text`). Fills land in **`bindings.slots`**. **Enforcement ladder:** a
  constraint ranges over **declared facts** (component kind, data bindings) — never rendered output (design
  stays extruded); (a) a closed-`componentType` fill is checked directly in-document; (b) an inlay fill is
  checked against its fetched definition's **self-declared shape** when present (the author's word); (c) with
  no declaration (or an `open` fill) the wizard surfaces the slot's stated requirement and the **builder
  confirms the fit**. Value-shaped fills are always rung (a); constraints are optional and often rightly
  absent (a tab panel takes anything — that is its purpose). **Bookkeeping:** a newly slotted child leaves its
  view's `componentIds` (the composite represents it — T20 note) but stays first-class in `components[]`;
  sitting in a slot counts as placement for T19's gate. **Linkage:** the composite binds only its own
  requirement (T15 note). A supplied slot value is a **contract fill** — distinct in kind from DQ-46's
  freestanding content.
- **inputs (DQ-69 + DQ-70, 2026-09-04):** a component may declare its own typed inputs here, with its
  realization — `inputs: [{ name, type, startsFrom? }]`, the same three types and the same starting-source
  checks as a read's (T16), on any realization but composed content. A **control's own input** may take
  the same saved field as its starting value (#25's division picker: one value of `Resource.division`,
  starting from `Settings.defaultDivision` — so setting → picker's start → feed's live value is what
  "opens on my default division, switchable" literally says); a display's parameter (a profile picture's
  `size`, a fixed list). A name may not collide with an input of a read the component binds — the
  parameter edge resolves names across both. No later door edits a component's inputs (an honest limit:
  a control modeled before its singleton cannot take the saved field later).
- **NB — a local display derivation needs no read (DQ-33's surviving half):** a `read`
  component that derives a value over its **own bound data** (e.g. a streak-calendar deriving a streak count
  over the user's `CheckIn`s) computes it **internally for display** — no data type, no `reads[]` node
  (component-internal rendering = implementation, meta-pattern 2026-05-24). This is the
  display-side complement of T16's derived read (`derived:true`, DQ-26), which is reserved for **server-side /
  cross-repo** derivations: *a network read collects across repos, a derived read derives server-side and is
  declared; a local read deriving from its own bound data is just rendering.*
- **Existing-lexicon field projection (DQ-19, 2026-06-04):** when the component binds a data type
  whose `source: "existing-lexicon"`, T12 **also populates that type's `fields[]`**. The wizard
  consults the published lexicon (`lexicon.nsid`) live and offers its fields as
  a `select-from-prior`-style picker; the user picks which fields this component shows; each pick is
  snapshotted to the type's `fields[]` as a v0 closed-set field type (the union over all binding
  components). The pick payload rides **any data-binding realization** — componentType, inlay, or
  open (DQ-56, 2026-08-14: the projection is a fact about the bound type, not the render, so an
  open-realized compound over external data still authors it; contentNodes never binds a type). The same consultation **snapshots the type's `cardinality`** (finding 15,
  2026-07-27): the lexicon's record-key scheme decides — `literal:self` ⇒ singleton, else
  collection — written once, on the first binding (T7 never runs for these types; the published
  lexicon owns the shape, so the wizard reads the fact rather than asking the user to state it).
  Only the projection persists — the lexicon is neither embedded nor re-resolved
  downstream. A picked field whose lexicon construct the closed field-type set cannot express
  (union/facet/blob-embed) is what would force a field-type extension — deferred until a real
  binding needs it.
- **No-data `do-ui` input (DQ-20, 2026-06-04; wiring revised 2026-06-07):** a component realizing a
  `do-ui` that binds **no** data type (the handle-picker) has no projection step. When realized as its
  own component it takes **`componentType: "open"`, accepted as terminal** (`acceptedAsTerminal:
  true` + `openDescription`, finding 11 — the `c-timer` instance);
  `form` is rejected (no bound type to derive fields from), `inlay` is rejected (no co-spec-named
  component to reference). **But whether it is its own component at all is now T15's call** (the
  consumer-cardinality criterion): a single-consumer input with no purpose of its own folds into the
  read it drives as **one integrated component** (no separate picker, no edge — the tie is internal).
  Only when T15 keeps them **separate** does the input's value reach the read via the **`parameterizes`
  edge** (T11 species B) — superseding the former "app-level wiring, no schema edge" (DQ-20b), now
  revised (`decisions.md` 2026-06-07).
- **Heterogeneous-union render (DQ-31, 2026-06-14):** when a single `read` component surfaces SEVERAL
  owned data types as one shared-facet surface (a calendar over Event / Deadline / TicketRelease / Todo /
  …), T6 attaches the member types and T12 realizes it as a **union render** — setting
  `bindings.union: { memberTypeIds, renderBy }`: the **closed member set** (the enumerated types merged)
  and the **shared facet** every member exposes (e.g. `date`) that the merged list is ordered/keyed on
  (validation: `renderBy` must be present on every member). T12 also offers a **generic catch-all member**
  (a `Note`/`CustomItem` with only the shared fields) as the open-ended relief valve — closure is the
  price of typed per-kind fields, so open-endedness lives in the tag taxonomy + the catch-all, not in
  unbounded typed kinds. The render is a **display-time** merge of the user's own collections — distinct
  from a network read gathered across repos and from a derived read. Its server-side twin is a read's
  **multi-type return** (`returns.dataTypeIds`, DQ-69 point 4 — interleaved where the records are
  gathered; that component carries no union). The field-level `union` type (wizard.ts)
  stays parked; a reusable top-level `unions[]` is deferred (block-on-Red).
- **Settings / customizable UI (DQ-32, 2026-06-14):** a "customizable" or preferences requirement needs
  **no special construct.** Two readings: *ephemeral* view state (collapse/expand, week-vs-month that
  resets) is **out of declarative scope** — app-level UI behavior (meta-pattern), nothing authored;
  *persisted* preferences (a remembered default view, which interests to show) are **ordinary
  SINGLETON data** authored through the normal flow (T7 `cardinality:"singleton"` + a `form`
  realization here). A setting that *configures* another component is meta-pattern
  (behavior-by-reference); a setting a display *opens on* is the read input's **starting source**
  (`startsFrom`, declared at T16 or through the revisit door — DQ-69 + DQ-70, 2026-09-04, restating
  DQ-32); the **`parameterizes`** edge (T11) is only the live half, from a control the reader operates.
  #8's `Settings` is the slate's first `singleton`.

### T19 — Generation gate: resolve unbound requirements + unplaced components + unreachable views + what a deletion left dangling + answers not yet requirements + fields that are gone  *(grounded — decisions.md 2026-07-03 / DQ-47; extended same day / DQ-48; extended 2026-08-27 / DQ-66; the four dangling cases — Browser UI item 18, 2026-09-24; the answer and gone-field entries — Browser UI § 3 item 3, 2026-11-22 and 2026-11-23)*

The completeness check that runs when the user asks to **generate the app** (or marks the spec done).
Authoring order is free — requirements routinely precede their components — so an unbound requirement
is legal *working* state and this gate never interrupts mid-flow. Only generation demands the ledger
be clean: otherwise a user ships an app silently missing something they asked for (#1/#2's r2 was
exactly this — "keep multiple named lists" bound by nothing, no component wrote a `List`, so the
generated picker could never show one).

- **Trigger:** generation requested and ≥1 requirement is named in no component's
  `bindings.requirementIds`, **or** ≥1 component is named in no view's `componentIds` **and in no
  composite's or group's `bindings.slots`** (the DQ-48 clause, below; slot placement per DQ-49,
  extended to `group` by DQ-57 — sitting in a slot counts as placed), **or** ≥1 view is
  **unreachable** (the DQ-66 clause, below), **or** ≥1 item is left **dangling** by a deletion
  (the item-18 clause, below), **or** ≥1 answer is neither made a requirement nor left as a note,
  **or** ≥1 slot names a field that is gone (the two later entries, below).
- **Prompt (per unbound requirement):** "Nothing in the app is built yet to *<description>*. What
  should happen?" *(phrasing TBD)*
- **Response mode:** `closed-choice` —
  - **build it** — queues T15/T12 over the requirement (form a component, realize it);
  - **remove it** — deletes the requirement (its answer stays; answer-zero is legal, DQ-2);
  - **it's already covered** — the app as a whole meets it without a dedicated component; sets
    `realization: "implicit"` (the recorded sign-off).
- **Mutation:** per choice; only the third writes the `requirements[].realization` slot.
- **Guardrail:** the mark is a *deliberate claim*, not an escape hatch — if the intent names a
  capability nothing realizes (r2's create-a-list), the honest choice is **build it**. The mark is
  for genuinely emergent coverage (e.g. a "see X" requirement fully subsumed by a broader view).
- **Unplaced components (DQ-48, 2026-07-03 — the matching clause; one gate, not one per layer):** the same gate
  also checks for a component named in **no view's `componentIds` and no composite's or group's
  `bindings.slots`** (DQ-49/DQ-57 — a slotted child is placed; its parent represents it in the
  view). Per unplaced component:
  **place it** (queues T20) / **remove it**. Deliberately **no implicit option** — an unplaced
  component simply never renders, so there is no honest "already covered" claim; the asymmetry with
  requirements is the point.
- **Unreachable views (DQ-66, 2026-08-27 — the third item):** a view that no menu item, page-order
  entry, direct link, or `parameterizes` edge reaches, and which is not the landing view or the
  app's sole view. Legal working state (DQ-34: pages with no nav are a legal app) and the expected
  residue of a declined navigation re-offer — but at generation it is a page nobody can reach, so
  the gate reports it. Per unreachable view: **link it** (re-opens T10 — the re-proposal is the
  current menu plus this page) / **remove it**. This is the backstop for a declined re-ask.
- **Dangling items (Browser UI item 18, 2026-09-24 — the fourth clause):** deleting an item in the
  UI removes only that item (a requirement also goes with its last answer); whatever pointed at it
  stays, marked incomplete, and this gate reports it. Four cases, remove always last:
  - **a data type nothing uses** — named in no requirement's `dataTypeIds`, no component's
    `bindings.dataTypeIds`, and no read: **fix it by hand** / **remove it**;
  - **a component whose data type, read or requirement is gone** — a `bindings.dataTypeIds`,
    `bindings.readIds` or `bindings.requirementIds` entry names no existing node: **fix it by
    hand** / **remove it** (the component, whatever else it lost);
  - **a composite or group whose child is gone** — a `bindings.slots` fill names no existing
    component: **fix it by hand** / **remove what is gone** (the fill, not the composite);
  - **a menu item pointing at a gone view** — an `items[].viewId`, `pageOrder[]` or
    `landingViewId` names no existing view: **fix it by hand** / **remove what is gone** (the
    item; a navigation component left with no pages is removed whole, whatever its kind, and
    the app is then `view:multi` with no nav, legal per DQ-34).
  A view whose slot's component is gone is not a gate case: the empty slot is legal working state
  and shows its dashed note (Browser UI item 4).
- **Answers not yet requirements (the fifth entry):** an answer neither made a requirement nor
  left as a note: **decide now** (re-opens T3 over it) / **leave it as a note** (the
  classified-to-nothing mark) / **remove it** (not offered for the first answer).
- **Fields that are gone (the sixth entry):** a list, component or page whose slot names a
  field its data type no longer has (a sort, a filter, a starting value, an input's choices, a
  read's people, a follow or its reverse link, a repeat check, a checklist's two fields): **fix
  it by hand** / **stop using that field**, offered only when every gone field on the item is a
  sort, a filter, a starting value or a repeat check, and which drops those settings.
- **Fix it by hand** writes nothing: the builder opens the item in the manual workflow (a data
  type opens its form). Every choice of the later entries re-opens the entry, so an item still
  incomplete afterward is reported again.
- **Status:** authored-ahead 2026-07-03; the `realization:"implicit"` slot is **un-exercised** by any
  example (small coverage debt until a forcing example legitimately claims it).

### T16 — Declare a network or derived read and bind it  *(reads refactor, ratified 2026-09-01 / GO 2026-09-03 — absorbs the old query-method template; mechanics inherited from DQ-21/23/26/28/60 and DQ-67/68; the parameter-relative follow, its two role headers and the widened revisit door — DQ-71, 2026-09-03; typed inputs with two sources, the multi-type return, the per-row facet, the declared sort and the fixed-value candidate rule — DQ-69 + DQ-70, ruled together 2026-09-04)*

Fires when a read's records come from the whole **network** — repos that cannot be listed, the
point where a standing service becomes physically unavoidable (#6: "all reviews of a given place,
gathered across everyone") — or are **derived** — values present in no source record (#9: "match
my interests with similar users"; DQ-26's collect-versus-derive line, surviving as the read's
`derived:true`). The template that authors a `reads[]` node for these two cases; a read of the
user's own records never reaches it, and a read over a listable set of people is T13's.
Queued-only: reached from T6's whose-records follow-up (`network` / `derived`), or from the
**revisit-read** user event (target = the read; its widened door is described below). A network
read may be narrowed in two separate ways, both declarations rather than filters the builder
writes: a **scope** relative to the *caller's* own records (#22: "recommendations written by
people I follow"; #24: "the asks aimed at my requests"), and a **follow** relative to the
*parameter* the read was given (#24: "supporters of this request, plus of every request merged
into it"). Both are still collecting — existing records, more or fewer of them — so the read
stays a collect, not a derivation.

A read, like a UI component, takes **inputs** — the values it needs beyond its data — and the
spec's job is to say where each input's value comes from: not how the code fetches it, but
enough that a generator can build the fetch from the document alone. For any one input there
are two separate questions: what supplies its **live** value while the app runs (a control the
reader operates), and what its **starting** value is before the reader does anything (a saved
field, or a constant). An input must be **typed** for either source to be checkable. The Demand
board's read declares a *kind* input; #25's division page a *division* input; a profile
picture's component a *size* input.

- **Trigger:** a `read` requirement whose whose-records answer was `network` or `derived` (T6's
  follow-up). A read the client answers from the user's own repo does not fire T16 — it binds
  the data type as usual and needs no `reads[]` entry.
- **Bind-existing arm (DQ-60, 2026-08-19):** when prior `reads[]` exist, the question offers
  them (enumerated, mirroring T6's existing-type choices) alongside **new**. Picking a prior read
  writes only the edges (step 2) — no node is created. Forced by #6: the browse list and the
  in-place search results are both served by `m-get-places`. When a later requirement's read is
  an existing read whose meaning must grow (#24's crossing count), the honest path is **bind it
  here, then revise it through the revisit door** — never author a twin (DQ-71).
- **Step 1 — declare the read** (the `new` arm): `{ readId, name?, description?, returns?,
  inputs?, rowFacet?, orderBy?, derived?, derivesFrom?, answeredBy, scope?, inputFollows? }`,
  creating the `reads[]` node:
  - **name** (`free-text`, optional, re-supplied — `getReviewsForPlace`) and **description**
    (`free-text`, optional — DQ-60): re-supplied prose, like T4/T5 descriptions.
  - **returns** (`select-from-prior` over data types + a list yes/no — DQ-23): the output shape
    the component's render derives from — one record type `{ dataTypeId, list }`, or, on a
    gathered read, **several record types as one list** `{ dataTypeIds: [...], list: true }`
    (DQ-69 point 4): at least two distinct modeled types, always a list. The interleaving is
    done where the records are gathered; every timeline, notifications feed and search result
    has this shape (#25's division feed: Resource and Idea, newest first). DQ-31's client-side
    union over the reader's *own* collections is the display-time sibling — a multi-type
    return's component, of any realization, carries **no** `bindings.union`. Every rule below that
    says "the returned type" applies to *every* returned type: `scope.by`, the follow's
    `dedupeBy`, `orderBy`, the facet's pointing rule, T14's trigger and the scope headers' sort.
  - **inputs** (DQ-69 + DQ-70): the read's typed inputs, `[{ name, type, startsFrom? }]`.
    DQ-23's single record-typed `input` is now one case of this list and the old slot is gone
    (a landing reading: one fact, one spelling). `type` is one of: a **record** of a modeled
    type `{ dataTypeId }` ("a place"); **one value of a fixed-value field**
    `{ field: { dataTypeId, field } }` — an enum, a reference, or a list of references ("which
    kind", "which division"; free text is refused — "which *why*" is not a parameter anyone
    asks for); or a **fixed list** declared in place `{ enum: [...] }` ("sm | md | lg"). Names
    are unique on the read; several inputs are legal. **The question that declares an input
    also asks its starting source** (ruling point 3 — a declared fact, not prose: "the board
    opens on my default kind" is part of what the app is, DQ-44's honest-map test):
    `startsFrom` is `{ dataTypeId, field }` — a field of a **singleton** type, the reader's one
    saved record (`Settings.defaultKind`), whose kind and value set fit the input's type — or
    `{ constant }`, a legal value of a closed-list input (a record is never a constant). The
    singleton rule was the landing's reading of "a saved record's field": a collection would
    leave a generator asking which record. The **live** source is not declared here: it is the
    existing "keep it separate, and wire it" connection — a do-ui piece's `parameterizes`
    edge, drawn at T11/T15 and now naming the input it fills. Both sources are optional and
    both are allowed at once: with only a starting source the input is a filter the reader
    cannot change on the page; with both, the page opens on the saved default and changes when
    the reader uses the control. An input may not forward-reference an unmodeled type, and a
    starting source may not name a singleton that does not exist yet (DQ-60): the revisit door
    adds them later.
  - **rowFacet** — a **per-row derived facet** on a gathered collect (DQ-69 point 5):
    `{ dataTypeId, count?, authors? }` — each returned row also carries the count and/or the
    authors of the records of that type that point at it ("N people marked this helped me, and
    who"). Part of the same read, not a second one — the server gathering the rows has the
    pointing records in hand. DQ-21/DQ-26's collect-versus-derive line is redrawn at the row: a
    collect may carry a per-row derived value; a read that *returns* derived values is still
    `derived`. **Refused:** on a derived read; without a `returns`; on a singleton; on a type
    with no reference (or list of references) at *every* returned type; carrying neither count
    nor authors. The facet's type is not itself "read beyond self" — no copies reach the client
    — so it does not trigger T14 (a landing reading). Known softness: a type with two reference
    fields at the same target gives the facet no way to say which one counts.
  - **orderBy** — the **declared sort** (DQ-69 point 6): `{ field, direction: "asc" | "desc" }`
    rather than "newest first" in prose; the field must exist on every returned type; refused
    on a derived read. atproto records carry no guaranteed creation time of their own — the
    record key's timestamp is a convention and `indexedAt` is the gatherer's clock — so a sort
    by time needs an author-stated field (#25's `createdAt`). An implicit "creation order"
    facet was rejected as dishonest.
  - **from** — written by the template, never asked: `"network"` for a non-derived
    declaration; a derived read carries **no** `from` — its corpus locations ride the
    `derivesFrom` entries.
  - **derived / derivesFrom** (`select-from-prior`, multi, only when `derived:true` — DQ-28):
    the corpus the derivation reads **over**, as `[{ dataTypeId, from: "self" | "network" |
    {set} }]` — each entry carrying its own `from`, since types no longer say where their
    records live (point 6). #9: `getRecommendations.derivesFrom = [{ dt-follow, self },
    { dt-rating, network }]`. A **pure static declaration** — the corpus is read server-side by
    the engine, so it needs **no** `parameterizes` edge. Distinct from `inputs`.
  - **answeredBy** — REQUIRED here (point 4); the template's central question, *who answers
    this read?*:
    - `{ contract: "declared", servedBy? }` — the contract is authored in THIS spec. `servedBy`
      absent = the app's own deployment, with the **runnable-default guarantee** (DQ-26):
      generation always ships a working default (a framework engine or a marked stub); a custom
      engine is swapped in later, never a prerequisite. `servedBy: <DID>` names a published
      external fulfiller — the foregrounded no-code path, like picking an Inlay component (T12):
      the app resolves the DID to its endpoint and calls `{endpoint}/xrpc/{method}`.
      **DID-only** — a bare URL endpoint (yours, or a third-party SaaS) is deploy config behind
      the declared contract, because a DID is portable, verifiable and discoverable and a URL is
      none of these.
    - `{ contract: "external", servedBy?, method? }` — someone else's **existing** API (#5's
      Bluesky feed): the spec records the service DID and the callable method name (both
      optional) and generates only the call; **nothing is authored** — the external service's
      gathering is its business (the DQ-19/#5 posture). A derived read refuses an external
      contract (an external API's derivation is likewise its own business — record it as a
      plain external network read instead). Not yet ruled: a `scope` on an external-contract
      read is permitted by the engine but semantically dubious (someone else's API will not
      honor this spec's scope); a forcing example decides.
  - **scope** (`select-from-prior`, optional, network reads only — DQ-67, widened 2026-08-30 /
    DQ-68; transplanted unchanged by the refactor, point 7): the read's **caller-relative
    corpus scope** — "keep only the gathered records whose *\<by\>* is in the *caller's own*
    *\<in\>*". Two parts: **by** — which property of each gathered record is matched:
    `"author"` (the repo that wrote it — the record's owner DID) or `{ field }` (a named field
    of the returned type); **in** — which of the caller's own collections holds the allowed
    set, in one of two forms: `{ dataTypeId, field }` — the allowed set is that **field's
    values** across the caller's records of that type — or `{ dataTypeId }` alone — the allowed
    set is the caller's **records themselves**, matched by record identity. #22's follows lens
    is the field form: `getMovieRecommendations.scope = { by: "author", in: { dataTypeId:
    dt-follow, field: person } }`. #24's asks-aimed-at-my-requests lens is the records form:
    `getAsksForMyRequests.scope = { by: { field: request }, in: { dataTypeId: dt-request } }` —
    keep Ask records whose `request` reference points at one of the caller's own Request
    records. The records form has a typing rule (the DQ-60 mirror for references): `by` must be
    `{ field }`, and that field of the returned type must be a `reference` whose `refTarget` is
    `in.dataTypeId` — an author is a DID and can never be one of the caller's records. Leaving
    the scope unset means "from everyone" (#6). Like `derivesFrom`, a **pure static
    declaration**: the caller's collection is read server-side for whoever is asking, so it
    needs **no** `parameterizes` edge and is distinct from `inputs`. The **caller-owned check is
    structural** (rider 8): `in` may not name a type that is someone else's network data —
    never written by the app **and** returned by a network read (both conditions, so #22's
    follows lens over the user's own Bluesky follow records — records this app does not write
    but the user owns — stays legal). Also refused: on a derived read; when `in` names a type
    not yet modeled (DQ-60 — model the collection first, or author the read later); when a
    named `in.field` or `by.field` is one the type does not carry; or — records form — when
    `by` is `"author"` or names a field that is not a `reference` to `in.dataTypeId`. Anything
    relative to the parameter is **not** a scope — it is the next slot.
  - **inputFollows** (DQ-71, ruled 2026-09-03) — the **parameter-relative follow**, its own
    slot beside `scope` (DQ-28's separate-slot precedent: one slot never means two things; and
    the follow yields *records to join on*, not *repos to fetch*, so it is not a form of the
    `from` set grammar either): `{ input?, field, transitive, reciprocal?, dedupeBy? }`. Legal
    only on a `from:"network"` read with `answeredBy.contract:"declared"` that declares a
    **record-typed** input (`input` names which, when several are declared). The corpus starts
    at the selected input record and follows its own `field` — a `reference` or
    `list-of-reference` from the input's type back to that **same** type, so chains are
    well-defined — to other records of that type, repeating when `transitive`; a link counts
    only where the reached record's `reciprocal` field (a reference or list of references of
    the same type, **different from `field`**) points back at the record it was reached from —
    both signed records say so; the gathered records dedupe by `dedupeBy` (`"author"`, one per
    writer identity, or a field every returned type carries). Computed at read time by
    construction — the slot rides a read whose gathering is evaluated per call over live
    records. Static like `scope`: no extra `parameterizes` edge. #24: supporters of this
    request plus of every request it absorbed — `{ field:"mergedFrom", transitive:true,
    reciprocal:"mergedInto", dedupeBy:"author" }` on the `request` record input. **Refused,
    naming the fix:** on a derived read; on an external contract (someone else's API will not
    follow this spec's links — prose behind a reference stays the honest form there, DQ-71
    point 2); on a set read; without a record-typed input; on an unmodeled input type; on a
    field the input's type lacks; on a followed or reciprocal field that is not a (list of)
    reference back to the input's own type; when the followed link and the back-pointer are
    the same field; on a dedupe field some returned type lacks.
  - **Presentation — the choice lists, as labeled headers, each a sort and never a filter (the
    OQ9(b) lean; DQ-68's device).** Before the scope's headers the screen offers four (DQ-69/70,
    with one typing rule applied to the candidate list itself — ruling point 8): *Returns*
    (every modeled type, plus "several types as one list"); *Per-row facets* (every collection
    with a reference at some modeled type, as `row facet: <type> pointing at <T1> / <T2> (count
    / authors)`); *Caller parameters — typed inputs* (`input record: <type>` for each type, and
    `input field: <type>.<field>` for **fixed-value fields only** — enum, reference, list of
    references; never free text — which cuts #25's nine field-value entries to five); *Starting
    sources* (`starts from: <singleton>.<field>` for every fixed-value field of every singleton
    type). A fixed list, a constant, the chains flag, the dedupe rule and the sort ride the
    answer as keys (a form UI would carry them as controls). This is a *typing* rule, not the
    communal-versus-caller-kept test OQ9(b) declined. Then the scope's two headers — *Your own
    collections* and *Shared collections* (a network read returns the type, or a read over it
    was declared network/derived and its declaration is on the floor or pending) — offering,
    per caller-owned collection, one *the records themselves* entry followed by that
    collection's fields; every entry stays offered (#24's Request sorts under *Shared* while
    being the right answer). Then the follow's two **role-labeled headers** (DQ-71 question 5):
    every self-referencing link of every modeled type is offered under **The link to follow**
    and again under **The link they must point back with** — the same links under each header,
    so the screen says which role a pick fills. The typing rule bounds the list exactly (only
    links from a type back to itself), so nothing acceptable is hidden and nothing unacceptable
    is shown; #24 sees `mergedInto` and `mergedFrom` under each header, both true — one per
    role.
- **No skip when reached from the whose-records answer** (ruled 2026-11-25): as at T13,
  `skip for now` is not offered and going back reopens that answer. Reached from the
  revisit-read event, the question may be left: the read stands as it was.
- **Step 2 — bind it, both edges (DQ-60 2b, 2026-08-19):** the component binds the **read**
  (DQ-23 / P7 — render derived from `returns`), rather than the raw output data type. T16
  maintains the two-sided symmetry itself, order-independently: it writes the target
  requirement's **own `readIds` edge always** (finding 9, 2026-07-22), *and* the consuming
  component's `bindings.readIds` **when that component is already formed** (derived from
  `bindings.requirementIds`, never answered). Pre-formation, T15's copy rule lands the
  component side as before.
- **Name already in use** (`builder/ui-spec.md` § 3 item 8; sentence ruled 2026-11-26): a
  read's name, when it carries one, is compared, under the schema's name rule (`schema/v0.md`
  § Validity, "The name rule"), with the names of the app's other reads. A name already in use
  is refused, and the sentence shows under the box: "Another read is already called “<name>”.
  Choose a different name."
- **Mutation:** `new` arm — creates the `reads[]` node and writes both edges. `existing` arm —
  writes both edges only. `fill` arm (revisit, below) — the four set-when-absent changes,
  nothing else.
- **Revisit a read — the fifth user event (DQ-60, 2026-08-19, the DQ-52 mirror; widened by
  DQ-71 on 2026-09-03 and by the typed-inputs ruling on 2026-09-04):** re-enqueues T16 targeted
  at the *read* (elsewhere the target is the read requirement). Its screen says what it can do
  instead of re-asking the whole declaration. The fill answer `{ arm:"fill", inputs?, starts?,
  inputFollows?, description? }` does exactly **four** things, each **set-when-absent**, never
  an edit: `inputs` **adds** inputs the read does not yet declare, each with its starting
  source (the original door, per named input — #6 authors `getReviewsForPlace` inputless
  during a2's chain and adds `place` after `dt-place` is modeled; an input already declared is
  refused, never overwritten); `starts: [{ input, startsFrom }]` **sets** a starting source on
  a declared input that has none (#24's default kind: the board read's `kind` input exists
  from round 1, its Settings singleton from round 4 — the forcing case, since DQ-60's
  no-forward-reference rule means the starting source can only arrive through the door; #25's
  `division` the same way); `inputFollows` **sets** an absent follow (the existing read is
  revised, never twinned — a follow already set is not edited); `description` **rewords** the
  prose so it stays true once the follow is added ("pointing at the given request" becomes
  false the moment the corpus crosses merges). `scope`, `returns`, `rowFacet` and `orderBy`
  keys are refused; unbinding or retiring a read has no shape — those stay OQ-flow-4's open
  slivers. A follow-only or starts-only fill queues nothing; a fill supplying `inputs` queues
  T11 as before (it materializes only where a list/input seat exists).
- **Queues:** T11 (parameter edge) when an input's value comes from a selection affordance —
  its live source (a drill-down detail, or a search input — DQ-24) — whether declared at
  authoring or added by the revisit fill. **Not** queued for `derivesFrom` corpora, a scope's
  caller collection, a follow's links, or a starting source (a saved field draws no edge).
- **Engine is implementation (OQ5 CLOSED 2026-06-13; engine-location re-closed 2026-06-22):**
  T16 declares the I/O **shape**, the **corpus** (`derivesFrom`), the **caller scope** (`scope`),
  the **parameter follow** (`inputFollows`) and **who answers** (`answeredBy`) — but the
  gathering, the scope's matching, the follow's traversal, and a derivation's **algorithm**
  stay out of declarative scope (meta-pattern).

## Onboarding sub-flow (sequential — Mermaid)

The archetype fork and first-intent capture are genuinely sequential and worth a
diagram. Everything after T3 returns to worklist-driven dispatch.

```mermaid
flowchart TD
  Start([new spec]) --> T0["T0: fit framing (no node, advisory)"]
  T0 --> T1[T1: pick archetype]
  T1 -->|do-led| T2d[T2: ask for a do-intent]
  T1 -->|know-led| T2k[T2: ask for a know-intent]
  T1 -->|mixed| T2m[T2: ask for either]
  T2d --> T3[T3: classify — substrate, then actor]
  T2k --> T3
  T2m --> T3
  T3 -->|"show / do-ui / do-data / read"| G["T3.5: set granularity — keep-as-one / break down (fan-out for read+do-ui)"]
  T3 -->|nothing| Z((answer-zero: recorded node))
  G -->|"keep-as-one: do-ui or do-data"| T4[T4: define user-action requirement]
  G -->|"keep-as-one: show or read"| T5["T5: define passive/display requirement"]
  G -->|"break-down piece: do-data or read"| T6
  G -->|"break-down piece: do-ui or show"| T15
  T4 -->|do-data| T6[T6: attach a data type]
  T4 -->|do-ui| T15
  T5 -->|read| T6
  T5 -->|show| T15
  T6 -->|new| Sub[data-modeling sub-flow]
  T6 --> T15["T15: group requirements into components"]
  T15 --> R["T12: choose component realization"]
  R -->|"closed componentType / Inlay / contentNodes"| Worklist((back to worklist))
  R -->|open| OpenC((open realization — blocks complete unless marked acceptedAsTerminal))
  Sub --> Worklist
  Worklist -. "≥2 top-level views, after placement" .-> T10["T10: navigation sub-flow (chrome)"]
  Worklist -. list component .-> T11["T11: parameter edge — drill-down / input→read"]
  Worklist -. input + separate read .-> T11
  T6 -.->|"whose records: a set"| T13["T13: declare the set + bind"]
  T6 -.->|"whose records: the network / derived"| T16["T16: declare the read + bind"]
  T10 --> Worklist
  T11 --> Worklist
  T13 --> Worklist
  T16 --> Worklist
```

Navigation and parameter wiring (T10/T11) are worklist-driven off graph state (≥2 top-level views,
once placement has drained, and again whenever that set grows; a collection component; a `do-ui` input realized separately from the read it drives) — not part of the
answer→requirement onboarding path, since they are view-level / cross-component structure. The read
declaration (T13 for a listable set, T16 for the network or a derivation) is queued from **T6's
whose-records follow-up** (finding 13, 2026-07-26, re-shaped by the reads refactor) — its routing is an
elicited answer, not graph state; a read of the user's own records queues nothing.

## Open questions specific to the flow

These supplement (do not replace) the broader OQs in `open-questions.md`.

### OQ-flow-1 — What is T3's full option set?  *(RESOLVED 2026-05-27, re-resolved 2026-05-31)*

OQ1 resolved strict (2026-05-25): no data-organization or view-structure route bypasses
requirements. DQ-6 (2026-05-27) then dropped `navigate` as a requirement type. The original
binary `do`/`know` resolution was superseded on 2026-05-31 by the four-category refactor:
**T3 = `show` / `do-ui` / `do-data` / `read`**, derived from two structural questions (substrate,
then actor). Movement is still view-level structure (T10/T11), not a T3 option. This flow-OQ
remains closed.

### OQ-flow-2 — What's the full list of field types?

`decisions.md` quotes "text / number / yes-no / date." T9 also needs *reference-to-
another-type* (to express the `list → List` edge in Example #1). Other plausible
additions: enum (closed set), file/blob, datetime-vs-date. Defer until examples
demand them.

**Update 2026-05-30 (DQ-10 / DQ-11 ratification):** `enum` added — the closed field-type
set is now `text` / `number` / `yes-no` / `date` / `reference` / `enum`. Enum fields carry a
user-supplied `values: [string]` (closed-top kind, open-bottom values), and may carry a
`tombstoneValue` on `multi-writer-merge` data types (the value that wins the merge for the
identity group — DQ-10 / DQ-11). `file/blob` and `datetime` still deferred; the
accrete-from-examples rule holds.

**Update 2026-05-30 (subtractive identity, supersedes DQ-13):** `id` added — the closed
field-type set is now `text` / `number` / `yes-no` / `date` / `reference` / `enum` / `id`.
An `id` field is framework-supplied (value = the writer's rkey on the originating write;
copied forward by collaborators); it is **not** a T9 option (the wizard never offers it as a
user-pick), it is **only** auto-added by T14 when `mergeIdentity: "system-id"` is set. A
hand-author may write `{ type: "id" }` directly.

**Update 2026-06-01 (DQ-16 / DQ-15):** `blob` and `object-list` added — the closed field-type
set is now `text` / `number` / `yes-no` / `date` / `reference` / `enum` / `id` / `blob` /
`object-list`. `blob` is framework-owned binary content (optional `accept` MIME-glob + optional
`maxSize`), reached via the **T9-media** chooser (which also routes the *external-URL* case to a
plain `text` field — no blob). `object-list` is an embedded ordered sub-record array with a
one-level nested field-set, reached via **T9-object**. `datetime` is the remaining deferred
candidate; the accrete-from-examples rule holds.

**Update 2026-06-04 (DQ-19 — touched, not extended):** adopting an *existing* lexicon does **not**
grow this list. The existing-lexicon `fields[]` is a declared projection of only the fields a
component binds (T12), each mapped to a v0 closed-set type — so lexicon constructs beyond the set
(unions, facets, blob embeds) are never projected unless a component actually binds one. The
field-type set therefore stays as-is; a real binding of an un-expressible construct, in a future
example, is what would force a deliberate extension. The accrete-from-examples rule holds.

**Update 2026-06-28 (DQ-43):** `record-snapshot` added — the closed field-type set is now `text` / `number` /
`yes-no` / `date` / `reference` / `enum` / `id` / `blob` / `object-list` / `external-id` / `provenance` /
`record-snapshot`. It is a framework-owned **embedded derived partial** of another owned type (a subset of
`snapshotOf`'s editable fields, each optional), holding *"the incoming version of another record"* for the #18
conflict-review resolver. Introduced by **T18** (the proposed-update's incoming field), **not** a general T9
user-pick — a hand-author may use it directly. `datetime` stays the remaining deferred candidate; the
accrete-from-examples rule holds.

**Update 2026-09-03 (DQ-71):** `list-of-reference` added — the closed field-type set is now `text` /
`number` / `yes-no` / `date` / `reference` / `list-of-reference` / `enum` / `id` / `blob` / `object-list` /
`external-id` / `provenance` / `record-snapshot`. It is `reference`'s list-valued sibling (an array of
strong references to `refTarget`, each possibly in another user's repo), a T9 menu entry authored in one
beat, and the menu now offers a reference (single or list) to the type being edited. Forced by #24's
`Request.mergedFrom`. `datetime` stays the remaining deferred candidate; the accrete-from-examples rule holds.

**Update 2026-09-11 (lexicon audit, task 04):** the separate `datetime` candidate is moot — the `date` kind stores a full timestamp (`string` + `format: datetime`); a calendar date with no time is a plain `string` with no format, and gets no kind of its own until an example forces one. OQ-flow-2 has no deferred candidate left; the accrete-from-examples rule holds (`decisions.md` § 2026-09-11).

### OQ-flow-3 — Phrasing.

All prompts above (and the guidance texts, whose *content* is ratified — 2026-08-14) are
placeholders. Real phrasing should be co-designed with the column UI mockups, not
finalized here.

### OQ-flow-4 — How do evolution events fit?

`decisions.md` 2026-05-18 "The AppSpec is evolved, not authored once" says revision
uses the same machinery. Mechanically: a new free-text answer late in the session
that mutates the data model (e.g. "I need multiple lists") goes through the same T2
→ T3 → (sub-flow) path, but its mutations add fields to *existing* types instead of
creating new ones. The same templates fire; the worklist supplies different context.
Worth explicit examples once Example #1 reaches the point where A2's data-model
consequence is wizard-modeled (not just retroactively recorded).

**Update 2026-08-02 (DQ-52):** that point arrived — the C4 replay of #1. The
**field-addition sliver is ratified**: adding a field to an existing type is a user
event ("revisit a type's fields") that re-enters the normal T9 loop (see T9 and the
update log). Everything else here — splitting/merging requirements later, revising
views, editing or removing fields — remains open.

**Update 2026-08-03 (DQ-53):** the **join sliver is ratified** — a later answer's
requirement lands on an already-formed component through T15's join arm, which re-opens
the component's realization (see T15 and the update log). **Still open, each awaiting a
forcing example:** **splitting / un-joining** (pulling a requirement back out of a
component when no single realization serves the combined set — added explicitly by the
DQ-53 session), splitting/merging requirements later, revising views, editing or removing
fields.

**Update 2026-08-15 (DQ-57):** the **merge sliver is ratified** — combining two formed
components is the fourth user event ("combine components"), which wraps them in a
first-party `group` component; composition, never fusion — children keep their
realizations and traces (see the update log). The split/un-join counterpart stays open;
the wrap-don't-destroy shape here is the pattern a split ruling may mirror by unwrapping.

**Update 2026-08-16 (DQ-59):** the **provenance-attach sliver is ratified** — a later
answer attaches to an already-materialized requirement through T3.5's attach arm: a
break-down piece names the existing requirement, whose `answerIds` gains the answer;
nothing else re-runs (see T3.5 and the update log). **Still open:** editing/removing a
requirement's provenance, splitting/merging requirements later, the wholly-covered answer
(an answer all of whose pieces attach), splitting/un-joining components, revising views,
editing or removing fields.

**Update 2026-08-19 (DQ-60):** the **method-input-fill sliver is ratified** — a method
authored before its input's data type exists is completed by the fifth user event
("revisit a method"), which re-enqueues T16 targeted at the method; the fill sets only
the empty `input` slot (see T16 and the update log). Editing a method's set slots, and
every other sliver listed above, stays open.

**Update 2026-08-27 (DQ-66):** the **navigation-revision sliver is ratified** — no user event
this time: T10 re-fires whenever the top-level view set grows, proposing the current menu plus
the new page, and a re-answer supersedes the nav component whole (see T10, T19, invariant 6,
and the update log). Replacing a whole menu is ordinary forward motion under "evolved, not
authored once," not a revision door. Revising views themselves — moving components, renaming,
merging, splitting — and every other sliver listed above stay open.

**Update 2026-09-03 (the reads refactor's GO and DQ-71):** the method-input-fill door is now the
**revisit-read** door, and it is **widened**: besides adding a late input, a revisit may set an
absent `inputFollows` (the follow from the parameter record's own links) and reword the read's
`description` so it stays true (see T16). The existing read is revised, never twinned. Two new
named slivers, each still open: **editing a read's other slots** (`scope`, `returns`), **unbinding
or retiring** a read (DQ-60 left them open; DQ-71 ruled only this widening), and the **tombstone
late door** — an enum authored before its type's first shared read is never offered the
merge-wins removal value (trial-review rider 2; the same field-edit door as #24's session two,
the forcing run — a queued decision when that run walls).

**Update 2026-09-04 (DQ-69 + DQ-70, typed inputs):** the revisit-read door does **four**
set-when-absent things — add an input (with its starting source), set a starting source on a
declared input that has none, set an absent follow, reword the description (see T16). The
starting-source arm is the forcing case: in both #24 and #25 the read is declared rounds before
the Settings singleton exists, so the saved default can only arrive through the door. A
**component's own inputs have no door** (a control modeled before its singleton cannot take the
saved field later — an honest limit of the landing). `scope`, `returns`, `rowFacet` and `orderBy`
stay uneditable after authoring; unbinding and retiring a read stay open.
