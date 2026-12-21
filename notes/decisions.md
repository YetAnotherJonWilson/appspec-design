# Decisions Log

Running log of design decisions for the AppSpec framework. Newest at the bottom. Entries
are append-only history — use the index to jump to a heading rather than reading through.

**Using an entry as a precedent (ruled 2026-11-01).** An entry forbids only what it named. When a
proposal or a preparer's write-up leans on one, quote the entry's own words and say what question
it was answering, then tag it either *applies as written*, the entry named this very case, or
*would need extending*, it did not. An extension is a fresh question for the user, offered with a
lean at most; it is never applied on the writer's own, and no option is rejected on it.

**What a ruling binds (ruled 2026-12-14).** A ruling settles, for agents working on their own,
which decisions they may and may not make. For the user it is a record of what was considered,
researched, found possible or not, or chosen as the current direction: guidance, never a limit.
The user may change any ruling at any time, with no justification needed.

## Index

- 2026-05-16 — Artifact store: separate private repo
- 2026-05-16 — AppSpec is a first-class, self-contained, hand-authorable document
- 2026-05-17 — Free-text answers are their own node
- 2026-05-17 — First examples: single-user then shared grocery list; topology axis
- 2026-05-18 — Wizard interaction model: no-AI, user-driven, structural guidance
- 2026-05-18 — The AppSpec is evolved, not authored once
- 2026-05-21 — Requirement type is elicited by a concrete question, never named
- 2026-05-21 — Views are logical, not physical routing
- 2026-05-24 — Example slate finalized; sequencing by isolation ladder
- 2026-05-24 — Behavior is declared by reference; its logic is implementation
- 2026-05-25 — A requirement is the *plan* (A′); the chain is uniform; content lives on the component
- 2026-05-25 — Two AppSpec shape calls from #4: zero-yield answers are kept; topology is data-gated
- 2026-05-25 — DQ-5: content is an explicit framework `contentNodes[]` on the component; render is derived (option 1)
- 2026-05-27 — Navigation is view-level structure; `navigate` is not a requirement type (DQ-6)
- 2026-05-27 — A component's realization is `componentType` | `inlayComponentRef`; render is derived (DQ-7)
- 2026-05-28 — Topology is a property of the data type, not the app (DQ-8, DQ-12)
- 2026-05-28 — Cross-repo record identity is a per-data-type choice on multi-writer-merge types (DQ-9)
- 2026-05-30 — Composite sharedKey: mergeIdentity.sharedKey generalizes to a list of fields (DQ-13)
- 2026-05-30 — Status enum unifies lifecycle and tombstone; enum field type added (DQ-10, DQ-11, OQ-flow-2)
- 2026-05-30 — Subtractive identity model: per-record | system-id with explicit `id` field; supersedes DQ-13's composite sharedKey
- 2026-05-31 — Requirement-type set refactored: `show` / `do-ui` / `do-data` / `read` (supersedes `know`/`do`)
- 2026-06-01 — #3's four remaining Reds ratified: embedded sub-records; media field (blob | URL) with a chooser; external-media content-node; open componentType as terminal
- 2026-06-01 (later) — #3's a7 clarified to a saved-video library: DQ-18 resolved, DQ-17 scoped to static embeds, OQ4 gets a two-case answer
- 2026-06-04 — #5's existing-lexicon binding (DQ-19) and the no-data `do-ui` input (DQ-20) resolved
- 2026-06-07 — #5 revisited: component grouping (T15) and the parameter edge (revises DQ-20b)
- 2026-06-08 — #6 appview cluster: aggregation marker, place identity, method threading, parameterizes species (DQ-21..24)
- 2026-06-13 — #9 media identity (DQ-25): hybrid owned `Media` + an `external-id` field kind, authority-agnostic
- 2026-06-13 — #9 computed recommendations (DQ-26, OQ5 CLOSED): `served:"computed"` marker + engine location on the method
- 2026-06-13 — #9 follow list (DQ-27): LIVE read-appview; OQ6 seed-into-owned deferred to #8
- 2026-06-13 — #9 multi-input computed method (DQ-28): a `derivesFrom?: [dataTypeId]` corpus slot, distinct from `input`
- 2026-06-14 — #8 heterogeneous calendar display (DQ-31): a component-level union render over a closed member set, not a flattened discriminator (B) or a type interface (C)
- 2026-06-14 — #8 data origin / seed-into-owned (DQ-30, OQ6 / A8): a per-type `origin` sub-object naming an external seed source; manual is the unmarked default
- 2026-06-14 — #8 customizable UI / settings (DQ-32): settings are ordinary single-writer singleton data — no construct; #8 authors a small `Settings` singleton
- 2026-06-16 — #7 overload split (DQ-1): NARROW #7 — drop the now-covered cardinality cramming; keep only the genuinely-uncovered axes plus its community-template provenance job
- 2026-06-16 — Community-template DISPLAY component (DQ-33): NSID-thin resolved-instance + provenance (no inlined definition); a local display derivation (streak) is component-internal, no method — closes the A3 open question
- 2026-06-21 — `view:multi` is a legal terminal state (DQ-34); origin collapses to `{first-party, inlay}` (DQ-35) — `community-template` + component `provenance` dropped; DQ-33 superseded; DQ-26 deferred
- 2026-06-22 — DQ-26 re-resolved: a computed engine is a **callable service**, referenced by DID (`servedBy`), not a fetched "community template"; method `origin`/`provenance` dropped; generation always yields a runnable app
- 2026-06-22 — DQ-36: view *audience* (owner vs visitor) is implied by topology + the meta-pattern, not a declared construct
- 2026-06-23 — Chrome nav config is a per-subtype discriminated shape on the nav component (DQ-37)
- 2026-06-26 — A8 open bottom opened: `origin.kind` gains `generated` (engine-as-source) + `community` (forked-into-owned); distinct kinds, one shared sub-object (DQ-38)
- 2026-06-26 — T0 fit framing: a front-of-flow scope-setting preamble; the app-level statement of the meta-pattern (DQ-39)
- 2026-06-26 — Corpus-on-origin: a non-manual origin declares its source data with `origin.derivesFrom?: [dataTypeId]` — the write-side analog of `methods[].derivesFrom` (DQ-40)
- 2026-06-27 — Per-record provenance: a non-manual origin marks `provenance:"per-record"` to auto-add a reserved source field (AT-URI + author DID) — the write-side identity analog of system-id (DQ-41)
- 2026-06-28 — Conflict-review construct: a `record-snapshot` field type + a reconcile-`form` realization, for a machine-proposes / user-reviews loop over owned data (DQ-43)
- 2026-06-28 — Re-syncing origin: `origin.refresh` (recurrence) + `origin.onConflict` (three-valued, per-record edit-precedence); dedup is implicit on the `_source` provenance field (DQ-42)
- 2026-07-03 — DQ-44: subscriptions / notifications are OUT OF DECLARATIVE SCOPE (the client-realizable-floor boundary); the requirement set stays closed at four; #19 retires as the canonical near-miss fit example; OQ7 fully resolved
- 2026-07-03 — DQ-45: `componentType` gains `forward-back` + `direct` — the chrome nav siblings of `menu`; must-match `navControlType`
- 2026-07-03 — DQ-46: the exactly-one realization rule is AFFIRMED — a label/heading over a data component is its own small `show` content component, never decoration on the data component
- 2026-07-03 — DQ-47: the generation gate — every requirement must be BOUND, REMOVED, or explicitly MARKED implicitly-realized before generation; new `requirements[].realization?: "implicit"` slot; new flow step T19
- 2026-07-03 — Audit mechanical batch: three stale sentences fixed; origin-derivation wording aligned to practice; absent-equals-empty emission convention ratified
- 2026-07-03 — DQ-48: the flow-completion batch — T20 view formation; T6's already-on-network branch; T1 app metadata; T19 extended to unplaced components
- 2026-07-04 — DQ-49: the composite slot contract — a composite realizes via `inlayComponentRef` + a new `bindings.slots` fill surface; slotted children stay first-class and leave the view's top level; the composite binds only its own requirement; a supplied slot value is a contract fill, distinct from DQ-46 content
- 2026-07-11 — Step-1 transcription batch: binding arrays optional; absent-=-empty extended (emit-omit / read-lenient); the `//` annotation convention documented
- 2026-07-12 — Sub-object field kinds are T9's menu minus `a list of …` (transcription finding 5; supersedes DQ-15's frozen kind list)
- 2026-07-17 — Step-1 findings triage complete: branch/kind-scoped `?` marks are required within their branch or kind (findings 6+7); findings 4 and 8 closed
- 2026-07-21 — T9 gains a third elicitation beat: required or optional, asked per field (transcription finding 17)
- 2026-07-22 — A data-bound requirement records its own data/method edge: `requirements[].dataTypeIds` / `methodIds` (transcription finding 9; methods ruled symmetrically)
- 2026-07-23 — The asked/answered ledger is session state, owned and persisted by the engine — never a document slot (transcription finding 10)
- 2026-07-25 — An open realization records its acceptance and its description in the document: `acceptedAsTerminal` + `openDescription` (transcription finding 11)
- 2026-07-26 — T4/T5's non-data branches route through T15 before T12 (transcription finding 12; stale prose corrected)
- 2026-07-26 — T6 gains a read-serving follow-up, asked for every read: T16's elicited routing (transcription finding 13)
- 2026-07-27 — T17 queued for every owned type: the trigger loses its co-spec dependence (transcription finding 14)
- 2026-07-27 — Existing-lexicon cardinality is snapshotted from the published lexicon at T12 (transcription finding 15)
- 2026-07-28 — T3's answer-zero and fan-out become stated escape choices (transcription finding 16)
- 2026-07-30 — T18 derives its two requirements itself, user-confirmed, hung off the re-syncing type's answers (transcription finding 18)
- 2026-07-31 — DQ-50: worklist dispatch is depth-first per answer — one thought finished before the next begins; four ordering invariants ratified (unblocks C4 step 3)
- 2026-08-01 — DQ-50 addendum: within a chain, dispatch order is queued order; replay scripts assert the expected question at each step
- 2026-08-01 — DQ-50 addendum 2 (finding 19): the data-modeling sub-flow holds the floor within its chain
- 2026-08-02 — DQ-51: top-level node-array order is non-normative — structural comparison pairs nodes by id; `answers` keeps capture order
- 2026-08-02 — DQ-52: adding a field to an existing type is a user event re-entering T9 (the revisit event — the ratified field-addition sliver of OQ-flow-4)
- 2026-08-03 — DQ-53: a later requirement joins an already-formed component via a T15 join arm that re-opens the component's realization (the join sliver of OQ-flow-4)
- 2026-08-03 — DQ-54: field-definition order is non-normative — comparison pairs fields by name at both levels; DQ-15's "positional" belongs to stored sub-object instances (amends DQ-51's boundary clause)
- 2026-08-05 — DQ-55: id-reference-array order is non-normative — a component's `bindings` arrays and a requirement's edge arrays are sets; comparison pairs members by id (amends DQ-51's boundary clause)
- 2026-08-14 — DQ-56: the DQ-19 projection rides any data-binding realization — T12's open arm gains the field-pick payload (caveats finding 11: `openDescription` stays the render content)
- 2026-08-15 — DQ-57: merging two components COMPOSES, never fuses — a fourth user event ("combine components") wraps them in a first-party `group` componentType via `bindings.slots`; children keep their realizations, bindings, and traces; the group binds no requirement (the merge sliver of OQ-flow-4)
- 2026-08-14 — Structural guidance part on templates: T15 voices the consumer-cardinality criterion, T12 states the open-realization render cost (no-AI line holds; guidance accretes from examples)
- 2026-08-16 — DQ-59: a later answer attaches to an already-materialized requirement via T3.5's attach arm — a break-down piece may name an existing requirement, whose `answerIds` gains the answer (the provenance-attach sliver of OQ-flow-4)
- 2026-08-16 — DQ-58: (a) sixth ordering invariant — T15 waits while any T2 is pending (+ the answered-T2 chain hand-off), so one grouping ask can form several intents' components; (b) T15's two-linked answer queues T11 species B targeted at the input component (unparks replay #21)
- 2026-08-17 — DQ-61: intent intake is wizard-led — after each answer's chain drains, T2 re-offers itself ("anything else this app should do?") with a "that's everything" exit (ledger-only); intake, not interruption (DQ-52 posture untouched); after the exit, later thoughts require the explicit "new line of thought" event, which survives as a mid-chain interrupt
- 2026-08-17 — DQ-62: the late-arrival grouping question gains a WIRE arm — "keep it separate, and wire it" forms the late half of an input/read pair as its own component and queues T11 species B at the input (the T15→T11 route reused; guidance states the join's placeholder cost at the fork)
- 2026-08-17 — DQ-63: every replay declares its out-of-loop user events — a REQUIRED header block naming each scripted event, its builder motivation, and any precondition or TIMING-sensitivity; part of a replay's done bar (option (a))
- 2026-08-19 — DQ-60: the methods layer is forward-authorable — T16 gains a bind-existing arm (1a) and a `description?` slot (3a); its mutation writes BOTH method edges — the requirement's `methodIds` always, the formed component's `bindings.methodIds` when present (2b, order-independent; `readComponentId` retired); a method's `input` may not forward-reference an unmodeled type — the fifth user event ("revisit a method") fills the empty input slot later (the DQ-52 mirror; unparks replays #6 and #9)
- 2026-08-20 — DQ-64: one requirement may span several data types — T6 gains an attach loop ("does this involve another thing?", declined to exit; the read-serving follow-up fires once, after the loop), and a T15 group may narrow its copied types (subset-only, non-empty); fan-out is the composition — a requirement may appear in several groups whose subsets partition its type set (options 1+2; no first-class fan-out construct; unblocks replay #8)
- 2026-08-20 — DQ-65 (DQ-64 addendum): a repeat `new` on the same requirement re-runs the full modeling sub-flow — T6's `new` arm re-opens T7/T8 past their per-requirement ledger keys (the DQ-53 reopens mechanism, option 2); the ledger keys themselves keep finding 20's target-=-requirement shape
- 2026-08-27 — DQ-66: navigation waits for placement and re-asks on growth — seventh ordering invariant (a queued T10 waits while any T20 is pending); T10 loses its once-ever key and re-fires when the set of top-level views grows, proposing the current menu plus the new page (a re-answer supersedes the menu whole; declining leaves it untouched; drill-down detail views excluded from the default proposal and the growth trigger); no forward references; T19 gains an unreachable-view gate item; no separate revisit event
- 2026-08-28 — DQ-67: a scoped feed is an aggregation, and the scope is declared shape — `methods[]` gains an optional caller-relative `scope` slot (`by` author-or-field, `in` a caller-owned collection's field), legal only with `served:"appview"`, edge-less and static like `derivesFrom`; minimal grammar now (one scope, positive, exercised for `by:"author"` only), grown per forcing example under the DQ-44 client-floor test; DQ-21/DQ-26's collect-vs-derive line reaffirmed against accepted industry usage (option 1)
- 2026-08-30 — DQ-68: a scope may name the caller's records themselves — `scope.in.field` becomes optional, `{ dataTypeId }` alone meaning a match by record identity (absence is the marker), with a reference-typing refusal (`by` must be `{field}`, a `reference` targeting `in.dataTypeId`; `by:"author"` refused); OQ9(a)'s first widening (forced by #24's asks read), OQ9(b)'s over-inclusive sort confirmed; the parameter-relative second wall deliberately queued as its own decision (DQ-71) rather than folded in (option 1)
- 2026-09-01 — The reads refactor ratified: `topology` leaves the data type; every read declares what it returns, whose repos it draws from (`from`: self / set / network), and who answers it (`answeredBy`: client, a declared contract, or an external one); writes need no construct; `multi-writer-merge` decomposes into `from:{set}` + `mergeIdentity`; the set grammar admits literal / configured / data-derived members (the last able to follow fields from the `input` record); implementation to be trialed before anything lands; DQ-71 stays queued — full target shape and evidence in `notes/reads-refactor.md`
- 2026-09-03 — DQ-71: a parameter-relative follow slot — `inputFollows: { field, transitive, reciprocal?, dedupeBy? }` on a read that takes an `input`: the corpus starts at the selected record and follows its own reference (or list-of-reference) field forward to records of its kind, through chains, a link counting only where the reached record points back, gathered records deduplicated at read time; the slot is machine-readable and generic (app nouns stay in the AppSpec), prose behind a reference is right only for externally answered reads; a `list-of-reference` field kind enters; the DQ-60 revisit door widens to set the slot and reword the description (the existing query is revised, never twinned); the choice list shows self-links under two role headers; lands on the reads-refactor branch, not v0 main
- 2026-09-03 — The reads refactor: implementation trial reviewed and ruled a GO — the identity question and the tombstone gate exempt reads answered by an external contract; a read with no `reads[]` entry means the whole own collection, client-answered; derived output does not trigger the identity question; `servedBy`/`method` optional on an external contract; slot names `reads[]` / `readIds` / revisit-read; the caller-owned scope check is structural (never written AND network-returned = someone else's data); the tombstone late door and procedures recorded as open, not fixed; DQ-71 applied on the refactor branch so both land on engine main together
- 2026-09-04 — DQ-69 + DQ-70 ruled together: **typed inputs** — a read, component, or view declares named, typed inputs (a record type, one value of a fixed-value field, or a fixed list), each with an optional **live source** (the existing `parameterizes` connection, do-ui only, now naming the input it fills) and an optional **starting source** (a saved record's field, or a constant); a gathered read may **return several types as one list**, carry a **per-row facet** (count/authors of a second type pointing at the row), and **declare its sort** (field + direction); #25 gains `createdAt` on both post types and a division picker; field-value input candidates narrowed to enum/reference fields; DQ-70's three options moot as framed; lands on engine main (post-refactor) via a worktree, then one propagation pass with the refactor pair
- 2026-09-11 — Lexicon audit rulings (task 04): `bytes` (with its size limits), `cid-link`, and `unknown` ruled **out of scope** (the DQ-44 boundary posture applied to data); `union open` ruled **not yet forced**, with the emit-vs-consume split noted for the example that forces it; `date` keeps `string`+`format: datetime` (a full timestamp), a calendar date with no time is a plain `string` with no format, and whether that deserves its own kind waits for an example; to apply: the `date` sample and ledger row, one clause in the mapping comment, the seven published-field class cells and their counts
- 2026-09-13 — Browser UI (C4 step 5): free-text answers get their own column, the first of five (closes the 2026-05-17 deferral); paused and manual modes as mocked in `mockups/ui-01-dialog-columns.html`, the manual add/edit form inline under the column's items
- 2026-09-13 (later) — Browser UI round four: the disabled Generate button opens a modal listing what is incomplete (close / continue in dialog / continue in manual); going back is pause, edit the item, resume; a final card offers change / save and close / generate; a fast slide-in before the next card; the AppSpec text read-only; desktop first, the old builder's accordion later; every appearance value a design token so themes swap without code; login and project picker as their own screens first; marks-vs-counts and the empty column await `mockups/ui-02-incomplete.html`
- 2026-09-15 — Browser UI: incomplete items get a dot and a warning border; the dashed empty-column note and the Generate modal stand
- 2026-09-15 (later) — Browser UI round five: the split design — text for answers and requirements, a drawing for data, components and views; one view at a time with tabs; a device toggle; views as a tree of rows and columns with ghost-column and "+ row" gestures
- 2026-09-16 — Browser UI round six, on the detailed layout-D mockup: arrows point the way the record moves (writes at the data, reads at the component, labeled by what is fed); the components column never collapses; one layout per screen mode with a lock band that shares edits across sizes; removing a slot by a hover × with an inline confirm
- 2026-09-16 (later) — Browser UI round seven: the lock starts off; the button wording stands; the answers-and-requirements box narrows only in desktop mode; a default view stays open; landing and sign-in wireframes drawn, unruled
- 2026-09-17 — Browser UI round eight: the landing page ruled — wireframes A and D combined: the opening question centered in a ring of example-app pictures with a rotating placeholder that lights the matching picture; sign-in as step 2 with the answer held, or at once for a returning person; the gallery after sign-in and as the home of a signed-in visitor; combining apps into a larger app captured as roadmap C11; § 1 settled
- 2026-09-18 — Browser UI: topic 1 of the spec reopened; it had been closed without an agreed list of what it contains; topics need a scope list before they can close; § 1 rewritten as current-state statements against its list, history left here
- 2026-09-19 — Browser UI: the landing page is a half-minute tour of the muted workspace ending on the opening question over it; replaces round eight's ring of example apps; a signed-in visitor still skips straight to the gallery
- 2026-09-19 (later) — Browser UI: the manual workflow builds too; round six's "the dialog workflow stays the only way to build" was an over-reading of the rejected hand-drawn arrow
- 2026-09-19 (third) — Browser UI: a question is a run of small cards with a step counter and a Back; a card widens for a list or a form; never points at the inline form; the old builder's lexicon search is a card control; T0 and T1 are asked on the return from sign-in; the field-type menu asks the reference's type on a second card; Inlay components come through search.
- 2026-09-20 — Browser UI: the last four controls of item 15 drawn and accepted as scenarios C to F of mockup 09, their card words included; item 15 waits only on the New tile question, item 2 on the sign-in screen and its failures
- 2026-09-21 — Browser UI: the gallery's New tile opens the same two cards as the return from sign-in (scenario F unchanged, no held answer); item 15 ruled
- 2026-09-21 (later) — Browser UI: the sign-in card adapted from the old builder's dialog; heading "Sign in to save your app in your own repo."; handle only; "Continue without signing in" kept as the card's escape with local browser storage; three failure cases as one sentence under the box; drawn as scenes 9 to 11 of mockup 08 and accepted
- 2026-09-22 — Browser UI: a person who continued without signing in gets no gallery; the menu's project picker and save to PDS are disabled with a hover text, export works; a later sign-in moves the browser app to the repo by itself; item 2 ruled
- 2026-09-22 (later) — Browser UI: the gallery ruled (order, delete, no empty gallery, one app still gets it, the picker is the gallery); a returning unsigned visitor with a browser app meets the sign-in card first; item 3 ruled
- 2026-09-23 — The personal page: a second space beside the builder where a person collects and uses apps from the library; roadmap C11 widened to hold it (folding in the combine-apps direction); both kinds of app free unless a large cost accrues; a collected app follows its author by default with a per-app pin switch; "make my own copy in the builder" offered beside a collected app and on the library entry; spec § 7 drafted with eleven items and its scope accepted; work order § 1, § 7, then §§ 2 to 5
- 2026-09-23 (later) — Browser UI: the advanced panel reopened; the AppSpec text is editable with apply-and-validate (supersedes the 2026-09-13 read-only view); never showing it rejected; where it opens and what it shows beyond the document stay open
- 2026-09-23 (evening) — Browser UI: the advanced panel opens from the menu as "Edit as text" over the workspace, pauses the dialog, shows the document alone with no selection mark, Apply and Cancel, errors listed with paths; item 8 ruled; item 16 becomes two workflows
- 2026-09-23 (night) — Browser UI: export is the AppSpec as a JSON download from the menu, no dialog, at any time, the document alone; the generated app stays Generate's output (item 11); "Open a file" reads an export back in, from the menu, the gallery's tile, or a link on the opening question card that skips the first cards; item 9 ruled
- 2026-09-24 — Browser UI: saving to the PDS is automatic, with "Save to PDS" kept in the menu; a standing mark beside the app name from a fixed vocabulary ("Saving…", "Saved", "Unable to save", "Changed elsewhere", "Saved in this browser"), a button opening a popover with the full reason and the actions; a version check on save with Reload or Overwrite; first save after the name card; opened files and moved-in browser apps saved at once; the 500 KB cap kept; item 10 ruled
- 2026-09-24 (later) — Browser UI: changing an earlier item is pause, click, edit, resume; answers and requirements in the box's form, components and views in the diagram, data types in a form opened from the diagram; the first answer changes like any other; item 17 ruled
- 2026-09-24 (evening) — Browser UI: deleting an item is a hover × where the item is edited, never inside a card, always with an inline confirm; only the item goes, except that a requirement goes with its last answer; leftovers carry the incomplete mark and four new gate cases reach the flow; the first answer is never deleted; item 18 ruled
- 2026-09-24 (night) — Browser UI: no undo in v1; the ways back are the card's Back, changing an item and deleting it; a delete-only undo and a full undo held in § 6 for later; item 8's one-undo-step assumption dropped; item 19 ruled
- 2026-09-25 — Browser UI: Generate opens a generate dialog that asks description, author and what to produce (deploy, download or both), lists the lexicons it will publish, shows deploy progress and the app's address; the button reads Update once deployed, replacing the old version, with a warning for changes that break records; item 11 ruled
- 2026-09-25 (later) — Browser UI: on a phone the workspace is a three-panel accordion (answers, requirements, the diagram) and the diagram stays one drawing, stacked, arrows redrawn to run up and down; the device toggle stays; opening a card opens its panel with the card at the top; item 12 ruled
- 2026-09-26 — Browser UI: seven notice elements, two new (the card in place, the banner), and every error case assigned to one; no toasts; Retry after a partial deploy resumes from the failed step; items 13 and 21 ruled
- 2026-09-26 (later) — Browser UI: § 1 settled with all twenty-one items ruled; the two header and gallery points the personal page raised now belong to § 7 item 1
- 2026-09-27 — The personal page is the home: two arrangements of working apps (public page in viewer mode, private dashboard in full), one bundle told its subject by the page, the gallery becomes arrange mode; private data ruled in three parts (per data type, PDS checked per person at sign-in, loud refusal); § 7 reshaped to fifteen items
- 2026-09-28 — The personal page ships in the same version as the builder; the landing reopened under § 7 item 1 with a page-first mockup (12) beside the tour (08); mockup 12 replaces 08's tour as the landing; the dashboard is shown before sign-in; the question stays, "What would you like to build?"; the footer is the stranger's door for now; the example page's look is A, editorial, of three drawn; the opening question widened to the whole page and sign-in-required raised as open points
- 2026-09-28 (later) — Look A folded into mockup 12 in every scene, the dashboard side drawn in the look; the tour moves by arrows, ruled, the self-playing version dropped; scene 5 redrawn as the workspace; a muted opening with a pulsing arrow; the dashboard swap animated and adding a band made its own scene
- 2026-09-28 (third) — The opening card is a choice of two doors, the page (sign-in required, then the dashboard with the library open) or an app (sign-in optional, then the builder); "What would you like to build?" moves to the next card on the app door; a returning person signs in from the header or the fine print and finds their apps on the dashboard; § 7 item 1 points 1, 2 and 4 ruled
- 2026-09-29 — The way back from the builder sits at the header's left and always leads to the dashboard; no confirm on leaving; the project picker dropped; the label waits on item 2's name; § 7 item 1 point 3 ruled
- 2026-09-30 — Arranging the dashboard is done in place, with a shelf of what is not on the page (mockup 13, form A); a person with one finished app lands on the dashboard, and one whose only app is unfinished gets the dashboard already arranging; § 7 item 1 point 5 ruled
- 2026-10-01 — The landing tour's captions gone over: scenes 3, 5 and 6 reworded, scene 7's panel title cut short, the Dashboard and Public page switch shown in every scene; § 7 item 1 point 6 ruled
- 2026-10-02 — The tour's example apps: three, all reading only the owner's own repo; no gathering-service app shown; § 7 item 1 point 7 ruled
- 2026-10-02 (later) — The tour's dashboard drawing holds: handles darkened, habits get an add line, the ring on the switch removed; § 7 item 1 point 8 ruled, the public-to-dashboard emphasis reopened
- 2026-10-02 (later still) — The dashboard keeps the reading log; the habit tracker comes in beneath it, not in its place; scene 4's caption reworded
- 2026-10-03 — The tour shows the move to the dashboard by a pointer pressing the switch in scene 4; the dashboard is held to the end; scene 6's caption reworded; § 7 item 1 point 8's open point closed
- 2026-10-03 (later) — The doors card carries no "Question 1" label; the cards' words ruled; an empty-of-running-apps dashboard opens arranging; § 7 item 1 ruled
- 2026-10-04 — A person chooses their page's background and each app carries its maker's; the landing tour's example page gets a picture background with the apps as panels (mockup 14 replaces 12); the dashboard sharing the picture is drawn, not ruled; four points stay open in roadmap C11
- 2026-10-06 — § 7 item 2 ruled: "Dashboard" and "Public page" are the names the person sees, "personal page" the design-side name for the whole; the switch sits in the masthead, the status line is the link to the public address; the way back reads "Dashboard"; a person may have no public page, turned off and on from the status line
- 2026-10-07 — § 7 item 3, the dashboard: the panes' order is the person's, kept as placed; the dashboard always opens on the panes; an app opened alone keeps the page's chrome; one-view panes held for a later version; item 3 ruled
- 2026-10-07 (later) — § 7 item 4, the public page: the address is the handle under the wizard's origin with an @; no page at an address is one plain not-found; a signed-in visitor sees what a stranger sees; an app that cannot load is a quiet note in its pane; item 4 ruled
- 2026-10-08 — § 7 item 5, viewer mode: the page hands the subject to the app as a DID in the frame's address; one bundle everywhere; write controls are left out, not disabled; the page derives which apps qualify; a deployed app's visitor view comes free, unsurfaced; item 5 ruled
- 2026-10-09 — § 7 item 6, arrange mode: one mode for both pages, working on whichever the switch shows; own and collected tiles told apart by their controls; most recently changed first; an app that cannot run in viewer mode is dimmed on the public page's shelf with the reason; changes held until Done, leaving mid-arrange asks save, discard or cancel; Generate always puts the app on the dashboard, deploy and download are extras; item 6 ruled
- 2026-10-09 (later) — § 7 item 16 applied: § 1 reworded to the page's shape in one pass (landing, sign-in, the gallery as arrange mode, Generate, the header menu, the strategy doc's identity sentence); the framing and name cards over the muted workspace on every path, ruled; item 16 ruled
- 2026-10-10 — § 7 item 7 points 1 and 2: an arrangement is a record of its own kind under a wizard lexicon, holding placement only, never an AppSpec; the dashboard arrangement is readable by anyone until Spaces; the first-time notice is the eighth notice element, with three cases: the builder's welcome notice (carried, § 2 item 11), the first arrange, the first collection (§ 7 item 8); the user's rule: notify at every first save of something a person might think private, erring toward too many
- 2026-10-10 (later) — § 7 item 7 points 3 to 6: not deployable in this version; the on/off choice is a field on the public page's arrangement record; a pool record lists collected apps with their pin settings and holds the first-time-notice flags; each arrangement stores its own background; item 7 ruled
- 2026-10-10 (later still) — § 7 item 8: the library is browsed from the arrange mode only; a library entry shows the author, a picture, the permissions and whether it runs in viewer mode; no collecting from a link in the first version, held in § 6; item 8 ruled
- 2026-10-11 — § 7 item 8: the library drawing ruled, form B (a list with the chosen entry beside it); the way in a tile, the deck above the shelf's row, the picture as on the author's page, permissions worded by the wizard, the first-time notice's heading names the act, search and no categories yet, "Make my own copy" on every entry; new § 7 item 17 for the library's contents (picture source, order, categories, search scope, author's description)
- 2026-10-11 (later) — all three first-time notices' headings name the act; an app that cannot run in viewer mode can still be collected, and its shelf tile dims while the public page is arranged
- 2026-10-12 — § 7 item 9: one client-metadata document per app under the wizard's origin, own apps as well as collected; one connection per app; consent at collecting (at Generate for own apps), in a popup; a refusal leaves the app out of the pool; a permission added by the author after consent is asked for again from the pane; item 9 ruled
- 2026-10-13 — § 7 item 11: the copy records its origin, shown as a header mark; the builder opens on the workspace at rest, not the finished card; the collected app stays in the pool beside the copy; item 11 ruled; item 18 added for a first-time tour of the builder
- 2026-10-14 — § 7 item 13: the page × only unplaces, the shelf × removes from the pool and so from every page, with an inline confirm; records are never deleted and come back on re-collecting; the permission is revoked, forgotten anyway if revocation fails; deleting an own app unticks deploy; item 13 ruled
- 2026-10-14 (later) — § 7 item 14: the page on a phone is one column of panes in placed order, each app laid out by its pane's width, never by the device; the masthead stacks with the switch below the handle; an app opened alone fills the screen under a thin masthead; arranging works on a phone with reorder by handle and the shelf as a sheet; ships in the first version; drawn in `ui-16`; item 14 ruled
- 2026-10-15 — § 7 item 15: one shape for a pane that cannot run, the page's look, one sentence, one action, "couldn't load" alone on the public side; a pin is a collected app and ends when the author removes it; the pool entry always records a version, so an unreachable author's server costs nothing; an own app cannot be deleted while placed (struck); a pinned version left without its permission gets a note and Follow the latest, a copy from the tile takes the pool entry's version; lost connections reconnect by banner or per pane; an owner's server down gives a "can't be reached" page; the Spaces disclaimer is a standing line under the private switch; item 15 ruled
- 2026-10-16 — § 7 item 17: the wizard takes the entry's picture at listing and after each Generate, an empty render for a dashboard-only app, the name on the panel background when there is none; newest first, no sort control; no categories; search over name, author, description and the permission sentences; the author's description is the AppSpec's own; the library on a phone follows item 14's one column; item 17 ruled
- 2026-10-17 — § 7 item 18: the builder gets a tour, once on first opening whatever the way in, before the welcome notice; the old tour's lit-region form over the person's own workspace, stepped by arrows, Skip always, PDS and AppView sentences kept; once per repo, per browser when not signed in, a skip counts; replayed from a new "?" help control in the header; item 18 ruled, § 7 has no unruled item
- 2026-10-18 — § 7 item 2 reshaped: the owner's controls, the Dashboard / Public page switch and its status line, move from the page's masthead to the wizard's header, and nothing under the header differs between the owner and a visitor; the owner's public side renders in viewer mode; "Only you see this" ruled for the dashboard side; item 19, tablet widths, added as not discussed
- 2026-10-19 — `ui-13`'s header ruled as drawn at desktop width: the switch right of the wizard's name behind a thin rule, the status line after it, the underline in the wizard's accent; the Arrange / Done button and the wizard's dark style for arranging; the shelf titled for the side being arranged
- 2026-10-20 — § 7 item 2: the status line is one control opening a panel with the Public page switch, "Open my public page" and "Copy link" (a popover on desktop, a sheet on a phone), replacing the inline link and the dim "turn off"; item 14 point 4: the phone header is a segmented control in place of the wizard's name, the second-row form rejected
- 2026-10-23 — § 7 item 2: the landing tour shows Maya's header in every scene, the tour's controls in a strip at the foot of the page (`ui-17`, replacing `ui-14` as the landing); the strip's placement left open as item 1 point 10
- 2026-10-24 — § 7 item 1 point 10: the tour's strip sits in the bottom right corner, inset like the arrows, and is light, a near-white pill with dark text; the caption band and the repo card keep left of it; centered, footer-aligned and dark rejected
- 2026-10-24 (later) — § 7 item 1 point 6: scene 2 of the landing tour has no caption; it repeated scene 1's sentence, and the page shows with its panes lit alone
- 2026-10-25 — Appendix B's third table is the mockups' single ledger; no folders by standing, no renames or moves without discussion; the ledger gate added
- 2026-10-26 — § 7 item 13 point 5: the delete confirm's sentence reworded, a typed name for own apps only, Delete disabled until it matches, the confirm in the error color
- 2026-10-26 — every popover closes on a click anywhere outside it (§ 1 item 21's header mark; applied to `ui-04`, `ui-11`, `ui-13`)
- 2026-10-26 — the 2026-10-25 drawings (`ui-15` scene 6, `ui-04`'s Opened-from knob, `ui-13` situations 6 and 7) and § 7 item 15's `ui-19` ruled as drawn, the assumptions with them
- 2026-10-26 (later) — § 7 item 4 ruled as drawn in `ui-20`: the signed-in visitor's header and the way home in their menu, the not-found sentence and the address under it, the address bar a drawing device
- 2026-10-26 — § 7 item 5 point 1: the subject parameter is `subject`, takes a handle or a DID, the page passing the DID and a hand-written link the handle; no slash before the `?`; deployed apps at `/apps/{handle}/{app}`; a path segment, a hash fragment and a message from the page rejected
- 2026-10-26 (later) — § 7 item 5 ruled as drawn in `ui-21`, every scene: a deployed app on its own is its panel on the wizard's dark ground; the mixed view's list lays out as drawn with its writes gone; the strips and the reckoning are drawing devices
- 2026-10-27 — § 7 item 17 point 1 reshaped: nothing of the author's data in the library unless the author chooses it; listing and its picture chosen in the generate dialog as a third extra, asked again at every Generate; the picture none, the wizard's empty render or one with the author's data taken at that Generate; an author's own image held in § 6; § 1 item 11 gains the listing extra
- 2026-10-27 (later) — § 7 item 17 ruled as drawn in `ui-22`, every scene: the listing date on each row, the line under the picture, the name in the app's serif without one, the generate dialog's shape with the picture choice under the listing tick, the header kept above the library on a phone; § 7's one undrawn item is 18
- 2026-10-28 — § 7 item 18: the tour's ground is the example grocery app, not the person's own workspace, which may be near empty; a welcome scene before the header; mockup 08's three moving pieces back as scenes, the dotted lines, the lit arrows and the components flying into the phone; the drawing's four-ways-in knob gone
- 2026-10-29 — § 7 item 18 and § 2 item 11 at the user's look at `ui-23`: one tile flies into the phone with Components and the App Preview lit together, its caption reworded; "Skip tour" a dark pill at the top right, off the last scene; the welcome notice's two paragraph headings, its first paragraph reworded, a line on the "?" menu and "‹ Back to tour"
- 2026-10-29 (later) — § 7 item 18 ruled as drawn in `ui-23`, every scene, the assumptions with it: the "?" button's place, the tour's furniture, the scene order and sentences, the veil; Appendix B's wanted list for § 7 is empty
- 2026-10-30 — § 7 item 19 ruled as drawn in `ui-24` and `ui-25`: one line at 1024px for every screen, the phone layout below it and the desktop layout above, no tablet layout; the builder's preview scaled whole to its lane and its text column folded to a rail when the lane would be narrower than the tablet frame; § 7 settled
- 2026-10-30 (later) — item 19's two open points: the first version asks for one background and applies it to both the dashboard and the public page, every person choosing their own, the mockups' looks examples only; on a screen without hover, whatever hover reveals is shown by default
- 2026-10-30 (third) — the builder's accordion (§ 1 item 12) ships in the first version, since with the line at 1024px it is also what a portrait tablet gets
- 2026-10-31 — § 2 item 1: the old builder's OAuth client carried as code, its login dialog and header sign-in state as ideas only; Sign out is the last entry of the handle's menu, the same menu everywhere
- 2026-10-31 (later) — § 2 item 2: the old record service carried as code, reworked for the AppSpec record and § 1 item 10's version check; auto-save and the local-storage copy as ideas only; dirty detection and the project picker left
- 2026-10-31 (third) — § 2 item 3 narrowed to the generate dialog, the zip and GitHub exporters going to roadmap C12 with the generator; the dialog carried as an idea only, already in § 1 item 11; the old GitHub export found unreachable
- 2026-11-01 — A precedent forbids only what it named: quote it, tag it applies-as-written or would-need-extending, never apply an extension unasked; in § 2, extracting a useful function from the old code is preferred to rewriting it
- 2026-11-01 (later) — § 2 item 4 parts 1 to 3: lexicon discovery, statistics and publishing all carried as code; the two-source search merge lifted out of the old panel; the publish route gains a caller check and the current domain; names stay at the wizard's domain because they must keep resolving, not for the moat
- 2026-11-01 (third) — § 2 item 4 part 4: the Inlay picker carried as an idea, compatible first behind a toggle; its lookup added to the item and carried as code; the Inlay renderer excluded to roadmap C12; a vanished Inlay component added to § 1 item 18's gate cases
- 2026-11-02 — § 2 item 5: the small dialogs left, code and idea, each superseded by a § 1 or § 7 ruling; the prompt dialog's name-in-use pattern carried as an idea into § 1's forms list, its data side on § 3 item 8
- 2026-11-02 — § 2 item 6: the old shell and five panels left, the accordion as an idea already in § 1 item 12, the data panel's name-collision functions lifted to § 3 item 8
- 2026-11-02 — § 2 item 7: the whole stack carries, vanilla TypeScript, Vite, Vitest, Playwright and the worker; the engine's stricter compiler setting adopted; § 4 item 1 answered; jszip and @inlay/render left to roadmap C12
- 2026-11-03 — § 2 item 8: the stylesheet carried as an idea, the theme file written fresh from the reference mockup's tokens; the reset and layer order lifted; fonts to § 4 item 3
- 2026-11-03 (later) — § 2 item 9: the old state model, operations, navigation and bootstrap left, replaced by the engine's snapshot; the reference finder's idea carried into § 1 item 18's confirm; older documents to § 3 item 5, the builder's address to § 3 item 9; item 12 added for the unlisted folders
- 2026-11-04 — § 2 item 10: the old tests gathered; five carry with their code (sign-in callback, record service, LexiStats, Inlay lookup, name collision), fourteen leave with theirs; of the 26 on no item, four follow item 12 and 22 plus the two fixtures go to roadmap C12 with the generator and renderer
- 2026-11-04 (later) — § 2 item 12: the case helpers carried with the lifted name-collision functions, the environment switch and scope constants with the sign-in client; the id maker and HTML escaper left, the engine owning ids and the builder having no HTML strings; the generator's scope builder to roadmap C12; § 2 settled
- 2026-11-06 — § 3 item 1: the engine runs in the browser; the worker keeps its three routes and no engine route; lookups are the UI's calls
- 2026-11-07 — § 3 item 2: the UI wraps the engine with its own browser session, the driver's guard copied and nothing else shared; the exposed surface settled, holes to become records; no ending; Back is a stack of snapshots through the current run, no retract event
- 2026-11-07 (later) — § 3 item 3: every outside change reaches the engine as the whole document through one door; nothing below a changed item is touched, the engine re-asks about the changed item only; the engine performs deletions with a preview; one incomplete list, dangling references legal in the working document; the advanced panel is a by-id diff
- 2026-11-07 (third) — § 3 item 4: the engine's snapshot is the only source; the UI redraws the map from it after every step and keeps no copy of the document, only selection, open-form draft, drag, device toggle, scroll and the Back stack
- 2026-11-07 (fourth) — § 3 item 5: the whole snapshot is saved, document and bookkeeping under separate fields; repo only when signed in, local storage only otherwise, no expiry; the put request's content-hash check; earlier versions upgraded on open by schema version; old-builder records not read, the old builder stays up
- 2026-11-07 (fifth) — § 3 item 6: every network call is the UI's, results enter the engine inside an answer; lookups as carried; the publish route verified by service auth, the handle's labels reversed as the name's segments
- 2026-11-07 (sixth) — § 3 item 7: the generator receives the finished AppSpec only; the UI sequences the steps, one safe-to-repeat call per generator step, and keeps the results for Retry; the comparison is a pure function the UI runs against the last generated AppSpec kept in the app's record
- 2026-11-08 — § 3 item 8: one hand-written whole-document validator at every answer and at the door; per-template value checks on an answer; refusals as path-and-sentence records; names the same after folding within one kind, duplicate adoption refused; the carried collision functions keep their proposal and lose their renames
- 2026-11-08 (later) — § 3 item 9: one worker, one origin, everything under it; the builder at `/build/<key>`, the record written at open; back returns to where the builder was opened from, nothing inside it touches history, no guard; the environment switch keeps two modes and loses its three overrides; § 3 settled
- 2026-11-09 — § 4 opened, scope list amended; item 2: the first version is the first public release and has the whole settled design; the generator (C12) and the view tree with device sizes (C9, C10) required before release, Spaces not
- 2026-11-09 (second) — § 4 item 3 point 1: system fonts on the wizard's dark screens; Newsreader, Inter Tight and IBM Plex Mono on the personal page and landing, served by the wizard itself; the old builder's fonts do not return
- 2026-11-09 (third) — § 4 item 3 point 2: symbols on controls are Lucide icons copied in as SVG, colored by the theme, each with a spoken label; the mockups' text characters are drawing devices
- 2026-11-09 (fourth) — § 4 item 3 point 3: motion has three uses, a quick fade, a slide or resize after the person's act, and the tours' scenes; two timing tokens, values as drawn; no loops but the spinner and the tours' arrow; no transition between whole screens
- 2026-11-09 (fifth) — § 4 item 3 point 4: dark only in the first version, no chooser; a light theme held in § 6; item 3 ruled in all four points
- 2026-11-09 (sixth) — § 4 item 4 point 1: everything is reachable by keyboard, the five drags included, each with pick up, move by arrow keys, drop and put back; a visible focus outline; no shortcuts of the wizard's own
- 2026-11-09 (seventh) — § 4 item 4 point 2: native controls with labels, headings and regions, focus taken and returned, hover text on focus, changes spoken; the diagram reads itself, each item speaking its name, kind and connections, arrows and lines hidden; a generated app's own speech is the generator's
- 2026-11-09 (eighth) — § 4 item 4 point 3: WCAG 2.2 AA throughout the dark theme; three tokens changed to meet it, the faintest gray, the stronger border and the arrows' resting opacity, the mockups updated; muted regions count as disabled
- 2026-11-09 (ninth) — § 4 item 4 point 4: reduced motion honored throughout, no switch of the wizard's own; fades stay, slides become fades, the tours' moving scenes fade to their end state, the arrow stops pulsing, the spinner keeps turning; item 4 ruled in all four points
- 2026-11-10 — § 4 item 5: the current and previous major version of Chrome, Edge, Firefox and Safari, phones included; no feature newer than the Vite default target; 360px the narrowest width tested
- 2026-11-10 (later) — § 4 item 6: a UI worker decides alone what a person cannot see, stops for anything the spec lacks or a ruled bar missed, and fills small visible gaps from the nearest ruled example, listing each for the user at merge; § 4 settled
- 2026-11-10 (third) — § 5 opened, scope list amended to eleven items: what a build step is, the network in tests, engine and document catch-up and how carried code comes in added; "slice" replaced by "build step"
- 2026-11-11 — § 5 item 1: the UI's code lives in `../appspec-wizard` in the engine's package, in its own folder; the engine never imports from it, checked mechanically; the task scripts apply as they are; carried code sits beside its users
- 2026-11-11 (later) — § 5 item 2: UI tasks tested by Playwright tests written before the worker starts; the page checked by role and label, no compared screenshots; Chromium for the worker, all three engines for `done`; keys-only tests, the axe scanner, spoken sentences and a reduced-motion run; 360px and 1440px
- 2026-11-11 (third) — § 5 item 3: a build step is a path first, then a screen: a few routes build the builder's spine end to end, then each step adds one screen, region or kind of control to a UI that already runs
- 2026-11-11 (fourth) — § 5 item 4: a UI task passes one command running its browser tests in three browsers, every earlier UI test, the engine's checks and the import check; a build step is done when its tasks are and the user has looked, the next step waiting only after a path step; one command runs the UI locally
- 2026-11-11 (fifth) — § 5 item 12 added to the scope list: the pipeline's rules for UI tasks, the changes items 2 and 4 owe to the task format and the three agents' instructions
- 2026-11-11 (sixth) — § 5 item 5: the first build step is setup, then one path: the workspace and dialog card on the real engine, its first three questions answered, ending on the answer card; done when a keys-only browser test passes and the document equals the headless driver's
- 2026-11-11 (seventh) — § 5 item 6: six stages after the first step: the question path, the builder's other parts, sign-in and saving, Generate, the personal page, the tours and landing; the view tree specified and built during the first, the generator specified when § 5 settles and built alongside the first three
- 2026-11-11 (eighth) — § 5 item 7: a worker writes a screen's markup fresh and takes sizes, spacing and layout from the current mockup's CSS, raw values as theme tokens, the script never; the user's look is the check of the match; a new look is still drawn and ruled in a mockup first
- 2026-11-11 (ninth) — § 5 item 8: every browser test runs the real engine; path tests answer from the start, every other test loads a saved state made by running answers through the engine; only an engine-failure test makes the engine throw
- 2026-11-11 (tenth) — § 5 item 9: no test reaches a real service: lookups and publishing answered with stored responses at the browser's edge, sign-in and saving a stand-in connection with a repo in memory, failures made by the test; everything real during the user's look
- 2026-11-11 (eleventh) — § 5 item 10: the engine's catch-up with § 3 is split: the validator, answer checks and holes as records before the first path, every other piece a task ahead of the build step that first uses it; the flow document and schema updated before the engine each time; the ledger-clearing table drafted in its task, one unit test per template
- 2026-11-11 (twelfth) — § 5 item 11: each piece of code carried from the old builder comes in as a task of its own, done when its carried tests pass, just ahead of the build step that first uses it; the tooling with the setup task and the name-collision functions inside the engine's name-rule task
- 2026-11-11 (thirteenth) — § 5 item 12: the task format and the four pipeline agents' instructions gain the UI rules of § 5 items 2, 4, 7, 8 and 9; the test-writer makes saved states and records stored responses, and picks an unruled label as a visible choice; the reviewer's lines go in a "To look at" section that holds the next step after a path step; no new task field; the task-preparer added to the item
- 2026-11-11 (fourteenth) — § 5 settled: all twelve items ruled and the user says it is closed; item 12's edits to the process files follow on a branch
- 2026-11-12 — § 6 scope list accepted, twenty-five items: nothing in the spec stays unruled; every point held in § 6 or called assumed, unruled or unverified elsewhere gets a ruling, "not in the first version" being one
- 2026-11-13 — § 6 item 1 ruled: a new project starts with no default view
- 2026-11-13 (second) — § 6 item 2 ruled: undo is not in the first version; no later shape chosen
- 2026-11-13 (third) — § 6 item 3 ruled: no history of a session in the first version
- 2026-11-13 (fourth) — § 6 item 4 confirmed: a pane as one view of an app, yes but not in the first version
- 2026-11-13 (fifth) — § 6 item 5 confirmed: no collecting an app from a link in the first version
- 2026-11-13 (sixth) — § 6 item 6 confirmed: the library is newest first only in the first version
- 2026-11-13 (seventh) — § 6 item 7 confirmed: no categories in the library in the first version
- 2026-11-13 (eighth) — § 6 item 8 confirmed: no uploaded image for a library listing in the first version
- 2026-11-13 (ninth) — The generate dialog's ticks: deploy starts on, download and listing off; a listed app generated again reads "Keep listed", starts on, and can keep its current picture
- 2026-11-13 (tenth) — § 6 item 9 confirmed: the wizard's screens are dark only in the first version
- 2026-11-14 — § 6 item 10 ruled: a person's page also answers at their DID, redirecting to the handle's address; nothing in the wizard offers it
- 2026-11-15 — A deployed app's address is `/apps/{handle}/{app}` in the strategy too; the subdomain per free app is dropped
- 2026-11-15 (second) — § 6 item 10 amended for a handle change: the page's address stays the handle's; nothing is done about a link with the old handle; a deployed app's address follows the handle
- 2026-11-16 — § 6 item 11 ruled: the dashboard and the public page lay out their panes with roadmap C9's rows and columns, each with its own layout; the details wait for C9's specification
- 2026-11-17 — § 6 item 12 ruled: the landing tour's remaining words stand as drawn; "Build with Collective Intelligence" goes with the wizard itself, not the tour
- 2026-11-17 — § 6 item 13 ruled: the landing tour plays from scene 1 on every visit by a person not signed in with no app in the browser; nothing is stored to say it was seen
- 2026-11-17 — § 6 item 14 ruled: a new view's three layouts start identical, the same stack at desktop, tablet and mobile
- 2026-11-17 — § 6 item 15 ruled: at Generate the author starts as the signed-in handle; a person not signed in gets a working download, their new data types unpublished under a placeholder name made up in the browser
- 2026-11-18 — § 6 item 15 amended: the made-up part of an unpublished type's name is a sixteen-character random string, not words; no check for a match
- 2026-11-18 — § 6 item 16 ruled: on a phone the size switch starts at mobile; the manual workflow's drags work by touch, moving a tile also by taps; a slot's hover-only buttons show on tap
- 2026-11-18 — § 6 item 17 ruled: a notice's sentences are written by the worker building it and listed at the merge; § 4 item 6 point 3 extended to cover them
- 2026-11-18 — § 6 item 18 ruled: the personal page on a phone, five points as drawn; an app opened alone has no wizard's header at any width and is opened alone from the dashboard only, reversing "the switch always shows" for that screen
- 2026-11-18 — § 6 item 19 ruled: listing an app and choosing its picture happen only at a Generate; a listing can also be removed from the app's tile on the shelf; a deleted app keeps running for the people who collected it, reversing § 7 item 15 case 1; the wizard stops serving any app unopened for 12 months
- 2026-11-19 — § 6 item 20 ruled: publishing a lexicon a second time is harmless as long as the publish route uses `putRecord` and adds the DNS text record only when none is there; both made requirements on the route
- 2026-11-19 — § 6 item 21 ruled: the dashboard's apps prove themselves to the server with a key, the wizard's server signing and the browser keeping the connection; an approved app is then not asked again and its connection lasts up to two years; a test against a real server is owed before tasks are drafted
- 2026-11-19 (third) — § 6 item 22 ruled: an app tells whether a server has Spaces from the list of permissions it was given, not from a request to a Space route; one reason shown when the permission is missing; `notes/atproto-spaces.md` re-read against today's code
- 2026-11-19 (fourth) — § 6 item 23 ruled: the server takes a revocation from the browser, signed for by the wizard's server like a renewal; revoking does not erase the person's earlier approval, so a collection asks for the consent screen with `prompt=consent`; an app's permission file and dashboard files sit at an address made from an id unique to the app, never from its name; the signing route checks its caller as the publish route does and signs only for use at that person's own server
- 2026-11-20 — § 6 item 24 ruled: a person's server refuses a whole request that asks for a permission the app's file does not list, and never checks a connection already made against the file again; each version gets a permission file of its own, used only when a pinned version must connect afresh for a dropped permission; the note's three sentences and two buttons; and for the 10 minutes a person's server may refuse a newly added permission, the pane waits and the page asks again quietly
- 2026-11-20 (second) — § 6 item 25 ruled: the eight things ruled out in their own sections each get an entry in § 6's list, restating the ruling and deciding nothing new; § 6 settled, the user's word, all twenty-five items ruled
- 2026-11-21 — the test against real servers that § 6 items 21 to 24 owed was run: every assumption held on a server with Spaces and on bsky.social; three facts corrected (access outlives a revocation on bsky.social for up to an hour, bsky.social keeps several copies of a permission file, the token permission needs a service name); tasks no longer wait on it
- 2026-11-21 (second) — § 6 item 15 extended: a person not signed in gets a download that does not ask for private storage, its private features shown as unavailable; a line under the private switch tells them when they mark a type private
- 2026-11-21 (third) — § 6 item 22 extended: Generate's publish step waits until a private type's storage description can be found; an app still refused for a description the server cannot find asks again without private storage
- 2026-11-21 (fourth) — Appendix A of the UI spec opened and settled: its five-item checklist accepted; item 1 ruled, all ten old mockups count; items 2 to 5 ruled: the ten summaries, nine mockups replaced and the accordion carried as an idea, four leftovers left out
- 2026-11-21 (fifth) — Appendix B of the UI spec: its seven-item checklist accepted; no item ruled yet
- 2026-11-21 (sixth) — Appendix B item 1 ruled: of the § 1 table's twenty-two rows fourteen stand and eight are changed (the header's, items 9, 10, 11, 12, 15, 17 and 21); § 1 items 1, 9 and 10 corrected to match
- 2026-11-21 (seventh) — Appendix B item 2 ruled: of the § 7 table's nineteen rows eight stand and eleven are changed (items 1, 3, 5, 6, 7, 10, 12, 14, 15, 17 and 18); case 4 of `ui-19` ruled as drawn; a wrong pointer in `ui-21`'s note fixed
- 2026-11-22 — Appendix B item 3 ruled: of twenty-eight things not drawn, six are drawn before they are built and twenty-two are built from the spec's words; three more have nothing to draw; three table entries corrected
- 2026-11-22 (later) — Appendix B item 4, the first of four: the returning visitor's sign-in card and the builder Continue opens ruled as drawn in `ui-08`, the ← taken off the card but kept after opening a file; the builder behind `ui-08`'s cards is built as `ui-04` draws it; behind a failed sign-in is whatever was behind the card before; the sign-in card's look is `ui-17`'s everywhere
- 2026-11-22 (third) — Appendix B item 4, the second of four: deleting an item ruled as drawn in `ui-04`, with three changes: a deleted data type's field list goes with its card; a data type has its × on its card and in its form; an answer left with no requirement carries the incomplete mark, and the engine's incomplete list gains an entry for an answer not yet made a requirement or left as a note; an item's × without hover is built from the words, a twenty-ninth thing not drawn
- 2026-11-22 (fourth) — Appendix B item 4, the third of four: the component whose data type was deleted ruled as drawn in `ui-02`; the builder under everything `ui-02` is current for is built as `ui-04` draws it, and `ui-02`'s picture of the builder is not built from
- 2026-11-22 (fifth) — Appendix B item 4, the last of four: the generate dialog's Update wording and breaking-change warning ruled as drawn in `ui-02`, placed in `ui-22` scene 4's dialog; `ui-02`'s dialog not built from; the deployed-address line by the button dropped; the dialog for a person not signed in an earlier form, drawn again
- 2026-11-22 (sixth) — § 1 item 10 corrected to § 3 item 9: a new app is first saved when the builder opens, not after the name card
- 2026-11-22 (seventh) — Appendix B item 5, checked: eight things §§ 2 to 6 rule are on no row; three ruled: the generate dialog's failed step drawn with three more states; the keyboard's picked-up look drawn with the tap move and the pages' rows and columns; a builder address with no record gets the not-found page, an unreadable record a page with its reason
- 2026-11-22 (eighth) — Appendix B item 5 ruled: one line, no rows for §§ 2 to 6; the other gaps built from the words: the focus outline 2px with a 2px gap, one spinner after `ui-02`'s, "Untitled app" for an app with no name, the cannot-be-opened tile and page, the header while signing in; a person not signed in at an app's address meets the sign-in card
- 2026-11-22 (ninth) — Appendix B item 5, one more gap: the reason a file will not open, shown where it was opened from, is built from the words
- 2026-11-22 (tenth) — Appendix B item 6 ruled: no mockup's verdict is wrong; eleven rows of the mockups table reworded; `ui-02`'s older colors said in its row, the file left; notes in six mockups that called ruled things unruled corrected
- 2026-11-22 (eleventh) — Appendix B item 7 ruled: dates and the account of how a drawing changed come out of the three tables and the paragraphs around them; verdict words, pointers and what replaced what stay, undated; item 6's row count corrected to twenty-eight
- 2026-11-22 (twelfth) — the mockups-table check: a changed mockup's row is either changed or marked checked in the status log; the check no longer fails for want of a row change
- 2026-11-22 (thirteenth) — Appendix B settled, the user's word, all seven items ruled; the undated phrases of history left in its rows stay; a slip in its opening paragraph fixed
- 2026-11-22 (fourteenth) — the generate dialog drawn in `ui-27` and ruled as drawn, gone through in fifteen things: the permission stays at Generate, its step waiting for a press of a button; "Stop generating" and a time limit on every step; the button reads Update once the app is on the dashboard; seven sentences say "your PDS" for the person's server
- 2026-11-22 (fifteenth) — the finished card drawn in `ui-28` and ruled as drawn 2026-11-23, gone through in eight things: the card centered with everything behind it dimmed; Back, "Change something" and Generate as buttons and Close as a link; once built, "Open the dashboard" as the main button, and Update only when the app has changed since the build
- 2026-11-23 — moving a component by taps and by keyboard drawn in `ui-29` and ruled as drawn: Place and Move buttons, the picked-up look, every landing place a strip, the arrow keys running on into the next view; the buttons on a finger or pen tap at any width, never on a mouse click
- 2026-11-23 (second) — the data type's form drawn in `ui-30` and ruled as drawn, gone through in ten things: a panel beside the card with Save and Cancel; the corner × closes and Delete is a button; a check at Save for a removed field that a list names; the engine's trial run extended to a changed item
- 2026-11-23 (third) — where a person chooses the page's background drawn in `ui-31` and ruled as drawn, gone through in six things: a Background button in the header while arranging; previewed at once, saved at Done; a color or a picture; light or dark text, the wizard's pick, the person's to switch; a picture saved in the person's repo with a standing line saying so; a new page starts on cream; two sentences for a picture that cannot be read or saved, nothing saved at Done when it fails
- 2026-11-23 (fourth) — a Done that cannot save while arranging, drawn in `ui-31` scenes 5 to 8 and ruled as drawn: nothing saved and arranging stays open whatever the cause; a banner with the reason and one button, "Stop without saving"; the same banner for the network gone and for a picture not saved; no retry by itself; no rule for a page rearranged elsewhere
- 2026-11-23 (fifth) — the spec's "Where we are" paragraph rewritten to an eight-item checklist the user accepted as drafted: all sections settled, one drawing owed, tasks next, no day-to-day status
- 2026-11-24 — the generator spec opened in `builder/generator-spec.md` with a twelve-item scope list, accepted as drafted
- 2026-11-24 (second) — the engine makes every new item's id: the kind's letters and one more than the highest number in use, counting ids and references; a supplied id already in use is refused; the combined group numbered like the rest
- 2026-11-24 (third) — the unused widgets list removed from the schema; one definition shared by several components noted on roadmap E
- 2026-11-24 (fourth) — DQ-72: the check after each answer refuses what is wrong, what is missing waits as a hole; four more holes; the edge question asked again when its target gains an input
- 2026-11-24 (fifth) — a list's edge to a page is always the bare id and names no input; a page with two inputs of the list's record type is a noted gap
- 2026-11-24 (sixth) — DQ-73: the document check holds every condition the schema states, the six kinds are headings only; `origin` may sit on any data type; the wizard adds no field to an adopted format
- 2026-11-25 — The wizard's own three fields are named `id`, `importedFrom` and `userEdited`, no underscore, and the names are reserved
- 2026-11-25 (second) — the readings made in completing the validity list (DQ-73), confirmed one at a time
- 2026-11-25 (third) — the task drafts' eight questions answered: task 09 split into a chain of three; the first path waits on the first three questions' finished words; four points of the first path ruled
- 2026-11-25 (fourth) — an open component the person has not accepted is a ninth hole of the finished AppSpec
- 2026-11-25 (fifth) — a data requirement with no data attached is a tenth hole, unless marked implicit
- 2026-11-25 (sixth) — a data type with no fields, new or adopted, is an eleventh hole
- 2026-11-25 (seventh) — the flow read question by question for what a skip leaves: four more holes, fifteen in all; a repeating import without source tracking not added; skips that leave no trace in the document ruled the same day (ninth)
- 2026-11-25 (eighth) — a checklist's setting: `labelField`, `checkedField`, and for an `enum` field `checkedValue` and `uncheckedValue`; `lifecycleField` renamed
- 2026-11-25 (ninth) — no "skip for now" on the questions that finish an answer held only in the session: the set and who-answers questions, and which list a control drives
- 2026-11-25 (tenth) — a record's path is the keys and positions from the top of the document, for both a refusal and an unfinished item (DQ-74); sentence 5 of the fifteen reworded
- 2026-11-26 — when a name is folded, only a to z and 0 to 9 count as letters and digits (DQ-75)
- 2026-11-26 (second) — when a name is folded, an accented letter becomes its plain form first; ø, ß, æ and ł are dropped
- 2026-11-26 (third) — the words of the third question's card, on its first asking, accepted as drafted
- 2026-11-26 (fourth) — the first card is answered only by picking one of its choices; no typed answer; a fourth choice, "It keeps no data"
- 2026-11-26 (fifth) — the third question's words when the person starts a new line of thought: "Another thing"
- 2026-11-26 (sixth) — the third question's words when the wizard asks again: "Anything else", and the way out "That's everything"
- 2026-11-26 (seventh) — what the check of the whole document found on its first run: two old saved documents archived, three tests corrected, sentences for a component's and a read's name in use, a lexicon adopted twice refused
- 2026-11-26 (eighth) — a generated app is ready-to-run files, plain JavaScript, HTML and CSS, with no install and no build; the ZIP holds the same files that are deployed
- 2026-11-26 (ninth) — a generated app is written in TypeScript: the ZIP holds the source as a normal project, the deployed copy is the same source with its types stripped in the browser; replaces the eighth's plain JavaScript
- 2026-11-26 (tenth) — a generated app's files: the source project keeps every kind of file the old generator writes and gains `appspec.json`; the deployed copy has only what a browser loads
- 2026-11-26 (eleventh) — what is carried from the old generator's code: the files that read nothing of the design as code, the files that read data types in structure, the component and view files not at all
- 2026-11-26 (twelfth) — a question's exit ("That's everything") is a label in its own slot, not a choice; the card carries the label only
- 2026-11-26 (thirteenth) — adding another thing is not offered while the wizard's own "Anything else" card is waiting: the browser UI withholds the control, the engine does not refuse; it is the way back in after "That's everything", no longer a way to interrupt (DQ-76)
- 2026-11-26 (fourteenth) — with no kind of app set, the third question takes the wording for `mixed`; the engine does not refuse the request (DQ-77)
- 2026-11-26 (fifteenth) — the two questions with no required part, the first card and the external-catalog question, go on accepting an empty answer; how a skip reaches the engine is still to rule
- 2026-11-26 (sixteenth) — at the keep-as-one-or-break-down question, a piece that names a requirement that does not exist is refused, no longer ignored
- 2026-11-27 — a question's choices are one list, each choice with its value and its label; a question whose values are known gets them now, with today's phrase as a draft label (DQ-78, in part)
- 2026-11-27 (second) — a choice's value is the piece of the answer it settles, an object of the answer's own keys, for every question
- 2026-11-27 (third) — the eight questions whose choices wait for their cards keep task 18's checks until then; no stopgap list of values (DQ-78 closed)
- 2026-11-27 (fourth) — the sentences of the engine's answer checks stand as written; those a person can reach, about names, were already ruled (DQ-79)
- 2026-11-27 (fifth) — the engine's own refusal of a bad event (a data type, read or component that does not exist) is a refusal, not a bug; task 23
- 2026-11-27 (sixth) — a record of an engine failure says `where: "engine"`, a third kind beside the document and the answer (DQ-80)
- 2026-11-27 (seventh) — the second path step reaches through the first data type: the first answer sorted, kept as one, worded as a requirement and given a new data type, ending when that type shows in the diagram; its branches not yet ruled
- 2026-11-27 (eighth) — the second path step takes every branch on the way to the first data type: breaking an answer into pieces, neither and both, a type on the network or already in the app, the four field kinds with questions of their own, and where a type's records come from with its review setup
- 2026-11-27 (ninth) — the second path step also takes the whose-records question asked of every read and every question behind its answers: a listed set of people, the network, worked out, and the merge question
- 2026-11-27 (tenth) — sorting an answer, ruled as drawn: two cards, saved information or not, then the person or the app; Both and None of these on the first card, dashed; each choice's value the piece of the answer it settles
- 2026-11-27 (eleventh) — keep as one or break into pieces, three points ruled: no step to edit the kept sentence; each new piece takes a kind from a dropdown; no promise of splitting later
- 2026-11-27 (twelfth) — keep as one or break into pieces, ruled as drawn: one card, One or Several (Keep it as the two after Both), then for Several a pieces card, cut from the sentence or picked from Requirements, two at least, one new
- 2026-11-27 (thirteenth) — wording a requirement kept as one, four points ruled, the card not yet ruled as drawn: "What does the app show? Keep just those words." with two explanations, saved information or nothing saved; the action card reworded to "Trim this down…"; a piece from the pieces card meets neither card
- 2026-11-27 (fourteenth) — what the app shows, ruled as drawn: scenario J, one small card, the answer quoted over the pre-filled box, its two explanations
- 2026-11-28 — attaching saved information, ruled as drawn: scenario K, "What saved information does … involve?", asked again with Nothing else first and an attached type greyed; Skip for now sends T6's own skip value
- 2026-11-28 (second) — one skip for every card: the engine takes it as a step of its own, writes nothing, marks the question asked and queues what the template names; T6's skip choice retired; T0 and T9-external-id keep accepting an empty answer
- 2026-11-28 (third) — the engine refuses a skip on the three questions whose cards offer none, when they follow the earlier answer; T16 from the revisit-read event keeps its skip
- 2026-12-11 — a bare `parameterizes` edge to a component is complete whatever inputs the component declares; the edge question is not asked again when the target gains an input (triage B7)
- 2026-12-14 — rulings bind agents and only guide the user, who may change any of them at any time without justification
- 2026-12-17 — components: our own record type, `place.starting.component`, and our own library; we don't host Inlay or use its code, the wizard stops offering Inlay components, and an Inlay component holding other Inlay components is not drawn (triage F20, D3 and D6)
- 2026-12-17 (second) — components: built apps switch from daisyUI to Basecoat and design tokens (D1); people's components are data, never code (D2); the builder lives in the wizard, its preview in a frame (D4); the library's index is planned on the HappyView service set up for F6 (D5); apps already built with an Inlay component keep working where practicable; F20 is priority 1; D7 left open for discussion
- 2026-12-17 (third) — a built app's look comes from design tokens: a DTCG JSON file is the master copy, the generator writes the app's CSS variables from it at Generate, and only the token names the building blocks read are taken (triage F20, D7)
- 2026-12-17 (fourth) — triage F10 (a theme picker with a contrast check) and F18 (explore theming) fold into F20; their rows go, and their open parts become F20's (triage F20)
- 2026-12-17 (fifth) — the AppSpec names an app's theme in an optional field; where a theme comes from and where it is saved are answered by trials, as part of F20's work (triage F20)
- 2026-12-17 (sixth) — F20's building order: Basecoat and tokens (B12 first), the record type, a starter set of our own components, the swap that replaces Inlay in the wizard, then themes, the builder and the library; Inlay is replaced before it is removed (triage F20)
- 2026-12-17 (seventh) — the default theme: Basecoat's Vega style with Slate grays turned toward navy (our own mix of Tailwind's blues, not a shadcn theme); built apps stay light for now, not following the device's dark mode (triage F20)
- 2026-12-18 — the default theme's quieter text is slate-600, not slate-500, so it is readable on the pale blue surfaces (triage F20)
- 2026-12-18 (second) — the default theme's outlines of text fields, dropdowns and checkboxes are slate-500; box borders and row lines stay blue-100 (triage F20)
- 2026-12-18 (third) — a built app gets a copy of each component, built into its code at Generate; it never reads the component's record while it runs (triage F20)
- 2026-12-18 (fourth) — the 19 building blocks a person's component is made of, their options and how they nest; tabs, tables, pop-ups and menus left out for now (triage F20)
- 2026-12-20 — a person's component lists the inputs it needs, each with a name and a kind, never field names; adding it links each input to a field of one record type, filled in by the wizard where only one field fits; it may list the types it was made for (triage F20)
- 2026-12-20 (second) — each value a building block shows comes from words typed into the component or from one of its inputs, and words can mix the two; number joins the kinds of input; a text field can fill a web-address input (triage F20)
- 2026-12-20 (third) — a building block with an empty value is hidden, except an Avatar, which shows a gray circle; any building block can have one condition, "show only when" an input has a value, is empty, is yes or is no (triage F20)
- 2026-12-20 (fourth) — List is the 20th building block: it draws its contents once per record, or once per entry of a list inside a record; list joins the kinds of input; a component with no List of records is drawn whole once per record where the app shows several (triage F20)
- 2026-12-20 (fifth) — a component asks the app to add, change or delete a record or open a page, and never does it itself; Form is the 21st building block; a component's delete always asks first, in the app's own words; file joins the kinds of input (triage F20)

## 2026-09-20 — Browser UI: the last four controls drawn and accepted

The third 2026-09-19 ruling left item 15 of `builder/ui-spec.md` § 1 at _outline_ until four
controls were drawn: the lexicon search card, the pre-filled sentence box, the field-type
menu's second card, and the two questions asked on the return from sign-in. All four were drawn
as scenarios C to F of `mockups/ui-09-question-cards.html` and the user accepted them as drawn,
each card's words included.

Accepted: the lexicon search as a wide card with the old builder's two tabs (search by name or
address with results as you type; browse popular by category and sort), a typed address with
Look up below, then a preview of the type's fields whose button reads "Adopt this type". The
pre-filled sentence box with the answer quoted above it. The field-type menu as ten fixed rows
in a small card, then "Which type does it point to?" with the type being edited shown as
"another one of these", then required or optional. The two opening questions as a centered card
over the muted gallery with the held answer shown on both, no workflow chip and no pause or
exit links; the framing question skippable, the name-and-kind card not, its button "Open the
workspace".

Accepted at that width only. Item 15 stays _outline_ on one point: where a signed-in person
starting from the gallery's New tile meets the framing and name questions. Item 2 stays
_outline_ on the sign-in screen's own look and its failure cases.

### To apply

- `builder/ui-spec.md` § 1 items 2 and 15 — done 2026-09-20.
- Nothing in `schema/v0.md` or `notes/wizard-flow.md`.

## 2026-05-16 — Artifact store: separate private repo

All design artifacts (notes, schema drafts, mockups, example components) live in this
standalone local git repo, sibling to the public `atproto-app-builder` repo.

Rejected: an in-repo branch (drift vs. `main`, splits artifacts across repo + strategy
docs, risks leaking into the public repo) and gitignored in-repo files (forget-risk,
can't push to a private remote). Local-only for now; a private remote stays an open
option.

## 2026-05-16 — AppSpec is a first-class, self-contained, hand-authorable document

An AppSpec is a first-class, hand-authorable, self-contained JSON document — a language
artifact like a lexicon or an HTML file — not a one-way export of wizard state. The
wizard is one editor of it, not its source of truth.

Properties: **hand-authorable** (writable in a text editor and loads correctly without
ever using the wizard), **self-contained** (everything needed to reconstruct the app's
meaning is in the JSON; defaults are schema-defined, not buried in wizard code),
**tool-agnostic** (a validator or aggregator can consume it without the wizard).

Implied by moat #4 — a canonical aggregator over a public commons of app specs only
works if specs are valid AppSpecs. Method consequence: every worked example is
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

## 2026-05-17 — First examples: single-user then shared grocery list; topology axis

Example #1 is a **single-user grocery list** (one user, own repo, plain CRUD). Example #2
is the **same app shared between two users**. Sequenced this way so #1 establishes the
baseline AppSpec shape and the first cut at the JSON, and #2 minus #1 isolates the
sharing machinery.

Architecture note: ATProto repos are single-writer, so a shared list cannot live in one
place — each user's adds/removes live in their own repo and "the list" is reconstructed
by merging both repos' events (a removal is a tombstone record, not a delete). For a
fixed, known set of users that merge can run client-side, with no appview; an appview is
needed only for open/large membership or server-side queryability.

This surfaced a matrix gap — no axis for how data is owned and merged across users — so
**A7, Data topology**, was added (`single-writer` / `multi-writer-merge` / `appview` /
`read-appview`).

## 2026-05-18 — Wizard interaction model: no-AI, user-driven, structural guidance

The wizard does no AI parsing of user input. This is positioning-driven (keeps the free
offering cheap; some users would balk at AI) and it shapes the whole intake flow.

**User-driven classification.** After a free-text answer, the user classifies it
themselves — is this something users *do*, something they *know*, or a statement about
how the *data is organized*? The wizard supplies the structured choice and explains the
distinctions where helpful; the user supplies the judgment. (A data-organization answer
is not a requirement — it routes to a data-modeling sub-flow.)

**Blind to free text.** The wizard never reads the free-text answer's content —
extracting a salient word from a sentence is itself a parse. The free text is stored as
the answer node (provenance, a human memory-aid, the substrate for the "your words →
your structure" reward) but is not machine input. Every domain word the wizard uses — an
entity's name, a requirement's verb, a field name — is re-supplied by the user into a
structured slot, by typing it or selecting it from their own text. The actionable model
is built entirely from the closed Q&A; the free text rides alongside it.

**Guidance, not recommendations.** When defining data types and fields, the wizard gives
only **domain-independent structural** guidance — "is this a thing you keep several of?",
"does it relate to something you already have?", "one or many?", "does it have a name?",
"is this field text / number / yes-no / date?". It never makes domain-specific content
suggestions (it won't propose "quantity" for a grocery item or "store address" for a
list); that would require knowing the domain, which without AI it cannot. The structural
questions are closed and framework-owned; the answers are open user vocabulary — the same
closed-top / open-bottom split as the rest of the framework.

**Opt-in help.** Deeper guidance on thinking through data types is available on demand
(tooltips or similar), not forced.

The wizard always *leads*: the map's implication structure keeps the next question
queued, so the user may not know which answer is best but always knows what question they
are answering. Wrong guesses are expected and absorbed by the wizard's iterative nature.

Concretizes the 2026-05-17 free-text-answer-node decision ("parsing through user-driven
dialog interactions").

## 2026-05-18 — The AppSpec is evolved, not authored once

A spec is not produced in a single pass — later requirements reshape earlier parts of the
map. In the worked example, a "multiple lists" requirement raised after the data model
was settled forced a new `List` data type and a new `list` field on the existing
grocery-item type.

The framework treats evolution as a first-class operation, not an edge case:

- Reshaping an existing data type should be **additive** wherever possible — the `list`
  field is added optional, so existing records stay valid. Matches the additive-only
  lexicon versioning principle already adopted for the wider project.
- Evolution implies migration: existing data may need fitting to the new shape (existing
  items gathered into one named List). The wizard's iterative nature is where this
  happens — early wrong guesses are expected and corrected later.

Pairs with the 2026-05-18 interaction-model decision: the wizard leads the user through
revision the same way it leads initial authoring.

## 2026-05-21 — Requirement type is elicited by a concrete question, never named

The user is never asked to classify their answer as a `know`, `do`, or `navigate` —
those are framework-internal type names. Instead the wizard asks a concrete, decidable
question whose answer *determines* the type:

- **"Is there data behind this?"** → yes makes it a `do` (the data-bound type).
- If no, a follow-up separates dataless content (`know`) from movement (`navigate`).
  That branch is subject to OQ1 (the navigate question).

Reason: for many answers the requirement maps obviously to a single component (e.g. "I
see my lists" → a header + a list of one data type), so asking the user to first sort it
into an abstract category is a detour to a foregone conclusion — and the labels mislead
(`do` = "Interaction", yet a data-backed *read* is a `do`). The concrete question matches
how users actually think (their app reads/writes data, or it's just text), is decidable
without domain knowledge, and fits the existing structural-guidance, closed-top/open-
bottom model: the closed taxonomy stays as internal structure but is *derived* from a
concrete user answer rather than named by the user.

Consequence for OQ2: "is there data?" cannot distinguish a read from a write — both have
data — so read-vs-write, if ever needed, is a finer cut *below* the requirement type
(component/affordance level), not a new requirement type. A mild lean toward keeping the
data-bound-vs-dataless cut. Refines how the 2026-05-18 user-driven classification is
posed.

## 2026-05-21 — Views are logical, not physical routing

An AppSpec view is a *logical* unit of what the user sees, not a page or a route. Whether
two views are realized as separately routed pages (each loading its own data) or as
states of a single-page app is an implementation choice below the spec's abstraction and
invisible to the user — the spec does not encode it.

Surfaced building Example #1: selecting a list replaces the picker with a single-list
view (new header, the list's items, the picker gone) and offers a way back. "Same screen
vs. new screen" is purely a routing/SPA distinction, irrelevant to the spec. At the spec
level this is simply two logical views with navigation between them.

Consequence: the view column models view *identity* and *transitions* (navigation), not
rendering/routing mechanics. A `navigate` need ("return to the picker") is a transition
between logical views — exactly the territory of the open navigate-vs-view-structure
question (OQ1).

## 2026-05-24 — Example slate finalized; sequencing by isolation ladder

The example set is nine apps. Sequencing follows an **isolation ladder**, generalizing the
2026-05-17 #1→#2 reasoning ("#2 minus #1 isolates the sharing machinery"): each example
isolates one hard factor, so that when a run hits a wall the cause is attributable and
block-on-Red review batches stay focused rather than tangled.

**Principle.** Consolidate by default (the coverage matrix's "axes, not the cartesian
product"); *ladder* — keep simpler isolating examples ahead of a combined one — only when the
combined example would be intractable and isolation aids attribution. Building the autonomous
harness lowers the per-example cost, which shifts the optimum toward more, more-isolated
examples.

**The slate** (tier; → = depends on):

| # | App | Tier | Headline coverage |
|---|---|---|---|
| 1 | Grocery list (single user) | baseline | single-writer CRUD; new-lexicon; the JSON baseline |
| 2 | Grocery list (shared) | isolation | multi-writer-merge |
| 3 | Meditation timer | isolation | widget / file-blob / nested-ordered records |
| 4 | Static info page | baseline | know / know-led / dataless / view:single / zero cases |
| 5 | Bluesky feed viewer | isolation | read-appview; existing-lexicon |
| 6 | Public reviews board | isolation | appview aggregation; mixed; multi-datatype; req-fanin |
| 7 | Community-template tracker | isolation | community-template + provenance; req-fanin/fanout; component-reuse |
| 8 | IRL-interests calendar | isolation | data origin/ingestion (candidate axis A8); + union display, taxonomy (scoped; rest parked) |
| 9 | Media ratings + recommendations | capstone → 5, 6 | read-appview + appview + computed data (OQ5); the combined social app |

The slate may grow if a run leaves a matrix axis uncovered (per the matrix's "find an
uncovered value"), but this is the committed starting set. Numbering: #1–#3 keep their
committed IDs (the meditation pre-spec is `examples/apps/03-…`); the capstone (#9) follows its
prerequisites (#5, #6); the earlier conversational labels (media-ratings "#4", calendar "#5",
slate letters C–F) are superseded by this numbering. Only #1 (in progress) and #3 (pre-spec)
have files; #2 and #4–#9 still need pre-specs. Per-example axis tags enter `coverage-matrix.md`
only when an example completes.

## 2026-05-24 — Behavior is declared by reference; its logic is implementation

Across three examples the same shape recurred: the app needs a *behavior* the declarative,
no-AI spec cannot author. The resolution, adopted as a framework principle:

> The AppSpec declares a behavior's **presence and I/O shape, by reference to a named
> construct**; the behavior's **logic lives below the spec, as implementation.**

Three escape hatches, one principle:

- **Widget** (`NonDataElement`) — a timer's countdown is implementation; the spec names the
  widget (OQ3 / meditation #3).
- **Computed method** (`QueryMethod`/`ProcedureMethod`) — a recommendation algorithm is
  implementation; the spec declares the method's I/O shape (OQ5 / media ratings #9).
- **External source / subscription** — a feed's sync and a notification's delivery are
  implementation; the spec declares the source and the notify-on-change intent (OQ7 /
  calendar #8).

This is what keeps a *declarative* framework declarative while still supporting timers,
algorithms, and feeds — and it fits closed-top/open-bottom: the named hooks are framework
vocabulary, their implementations are the open, possibly community-supplied bottom.

**Scope.** Settles the *behavior-logic-out-of-scope* question those OQs each raised. It does
**not** settle: whether a widget interaction is a `do` (OQ3's classification); where a computed
engine lives — first-party vs. community component — and how its output threads the chain
(OQ5 / v0 P7); or how a subscription is modeled (OQ7). Those stay open.

## 2026-05-25 — A requirement is the *plan* (A′); the chain is uniform; content lives on the component

Resolves what a `Requirement` is *for* now that the redesign adds an `Answer` node the existing
wizard never had — and with it DQ-3 (content granularity) and the Answer-out-edge question
(OQ1). Decided on the stated primary criterion — **best user experience** — not prior wizard
decisions or these notes (the wizard is overrulable precedent, not canon).

**The roles.** The **Answer** is what the user *said they want* (verbatim intent). The
**Requirement** is the user's **plan** for delivering a piece of it — the planning unit between
intent and the built component. Intent lives on the Answer; the plan on the Requirement. This
dissolves the redundancy that appeared once Answer existed: a requirement is not a restatement
of intent, it is the structured, specific plan. (Grounding insight, from the user's building
experience: planning content *before* building components makes the component step go
materially smoother — so the requirements column is not friction, it *is* the content plan, the
payoff.)

**The chain is uniform (A′).** Always `Answer → Requirement(s) → Component → View`. An Answer's
only out-edge is to the Requirement column; data shape, components, and views are reached
*through* requirements, never edged into directly. (The **strict** reading of OQ1 — adopted.)
Granularity is **user-chosen and revisable**:

- One step lets the user **keep the answer as a single requirement** or **break it into several
  specific, purpose-level requirements**, and **split further later** — one template across the
  whole range; coarse (one req ≈ the answer) and fine (many) are the same mechanism at different
  settings.
- That beat **is** `card:answer-fanout` (2026-05-17) made first-class and user-controlled;
  "split later" **is** "evolved, not authored once" (2026-05-18) on the requirement column.
- Offered **every time** (a no-AI wizard can't detect a compound sentence); trivially passed
  when the answer is already one need.

**Keep-as-one is pre-filled (identity default).** Keeping the answer as one requirement
pre-fills the requirement's plan text **verbatim from the answer**, editable — confirm/edit, not
retype. Consistent with blind-to-free-text (2026-05-18): the wizard echoes the raw answer as an
editable default and derives **no** structure from it; any narrowing is the user's edit. The
default decomposition is the *identity*; refinement is where the user supplies new structure.

**Content lives on the component, not the requirement (resolves DQ-3).** A requirement is a
*plan/need* ("the reader needs the schedule"); the rendered **content** (heading, paragraph,
schedule text, info box) lives on the **component** that fulfills it. v0's `know` slot conflated
the two (`content`, annotated "the description string IS the requirement") — corrected: every
requirement carries one `description` (the plan, in the user's words); `know` adds only
datalessness. (Borrows the *reasoning* of the wizard's `simplify-know-requirements` /
`block-content-editor` specs — "intent ≠ UI element" — not their verdict.)

**Not settled here.** Whether `navigate` is a real requirement type or view-level structure
(P3/P4 / A1) stays open — A′ only forecloses an `Answer → View` shortcut. Read-vs-write (OQ2)
stays open: `know` stays dataless, a data-backed read stays a `do`; tested by #5/#6, not #4. And
**where on the component** content structure lives — explicit `contentNodes[]` vs. only the
Inlay `render` — is a separate open question, untouched.

**To apply:** `wizard-flow.md` gains the granularity template (keep-as-one [pre-filled] vs.
break-down, revisable) between T3 and T4/T5, and T5's "know queues nothing / is its own content"
note is superseded (content composes on the component). #4 resumes once DQ-2/DQ-4 are ratified.

## 2026-05-25 — Two AppSpec shape calls from #4: zero-yield answers are kept; topology is data-gated

Two smaller decisions surfaced by the #4 run (DQ-2, DQ-4), both about what a *complete*
self-contained AppSpec (decisions 2026-05-16) may contain.

**DQ-2 — a zero-yield answer is kept as a recorded node.** An answer that produces no
requirement (#4's "make it look nice" — neither know/do/navigate) stays in `answers[]` with no
requirement edge, rather than being dropped. This is what the answer-node decision already
implied (2026-05-17: "an answer can also produce zero… a separate node represents the origin
once") and it makes a stopping point a recorded, revisitable thing (canonical doc: "stopping
points should feel like wins"; fits A′'s revisability). **Consequence:** the completion predicate
**permits orphan answers** — an answer need not produce a requirement. (A zero-yield answer that
is really a theming/styling wish is just a recorded non-requirement for now; whether the schema
ever models theming is a separate question this does not open.)

**DQ-4 — `topology` is data-gated (optional; present iff the app has data types).** `topology`
(A7) describes how *data* is owned and merged, so its presence tracks the presence of data. A
fully dataless app (#4: no data types) **omits** `topology` — forcing a value would invent a
distribution claim the app doesn't make (against self-contained / no-invention, 2026-05-16), and
a `"none"` value would smuggle an absence into an axis of four real distribution modes. **Rule:**
`topology` is required iff `dataTypes` is non-empty — and "has data types" includes *external-read*
ones, so #5's Bluesky read still carries `read-appview`; only the fully dataless app omits it.
Makes `topology` optional in the schema (v0 updated).

Together these clear #4's last two Reds; with DQ-3 (A′) that unblocks #4's full build.

## 2026-05-25 — DQ-5: content is an explicit framework `contentNodes[]` on the component; render is derived (option 1)

Closes the content-encoding sub-fork the A′ decision deferred (and the canonical doc's standing
"content nodes: framework type or Inlay components?" question). Decided on the framework's core
bet — the visible, traceable map that teaches — and on UX grounds.

**Decision.** A component's static/text content lives in an explicit, framework-owned, ordered
`contentNodes[]` — the stored source of truth — with a closed kind set inherited from the
wizard's `ContentNode`: `heading` / `paragraph` / `caption` / `infoBox` / `banner` / `image`.
The realized Inlay **`render` is derived** from `contentNodes[]` (the wizard compiles it live for
preview; the generator emits it at build) and is **not stored** in the document. This is option 1
of DQ-5; option 2 (content only inside an opaque `render`) and option 3 (store both) were rejected.

**Why.** Keeping content first-class on the spec graph is what lets the trace UI show and teach a
page's structure, and lets a validator/aggregator read it without parsing Inlay — for the whole
know-led archetype, where content *is* the app. The closed-top cost (the framework owns the
content-kind set) is small and stable, and the open-bottom is preserved by *realizing* those kinds
as Inlay primitives at generation. The wizard's own live preview needs no stored render — it
recompiles from `contentNodes[]` on each edit, exactly as the existing block preview does — so
option 3's cached render buys nothing in-wizard and only helps an external consumer that has an
Inlay renderer but not the compiler. Since `contentNodes[]` is canonical under both 1 and 3, a
cached `render` can be **added later, additively** (matching additive lexicon versioning) if such
a consumer ever materializes — so option 1 forecloses nothing.

**Scope / still open.** Settles *static content* only. How a **data-bound** component's render is
represented in the stored doc (an Inlay component reference / `componentType` + the data binding,
vs. an authored Inlay element) is a separate open question — v0's earlier `render: "<InlayElement>"`
placeholder is parked for it. The content-composition flow templates (how `contentNodes[]` are
authored onto a component) remain the next `wizard-flow.md` gap. **Unblocks #4** to its first
self-contained AppSpec and `complete` status.

## 2026-05-27 — Navigation is view-level structure; `navigate` is not a requirement type (DQ-6)

Resolves DQ-6 — P3 (`navigate` status), P4 (where view navigation is encoded), the OQ1 navigate
sliver, and the canonical "are `know`/`do`/`navigate` the right three?" question. Decided on A′'s
primary criterion (best UX for the *builder*) and corroborated by the inherited wizard's own
behavior.

**The requirement set is `know` / `do` — `navigate` is dropped.** Movement between views is never
*intent* on the requirement column. This diverges deliberately from the inherited wizard (which
files navigation as a `navigate` requirement with `direct`/`menu`/`forward-back` subtypes), and is
grounded in what that requirement actually *is* (`wizard.ts` + `.specs/done/navigation-subtypes`):
it (a) cannot be authored until ≥2 views exist, (b) is auto-derived by default ("every view gets a
navigation menu linking to all other views"), (c) carries no data and no content — only view
references (`fromView`/`toView`/`menuItems`/`pageOrder`), and (d) is an app-shell singleton (max
one menu, one forward-back). Every property is structural; it was *filed* as a requirement but
*behaves* as view-level structure.

**The symmetry that fixes it (completes A′).** Navigation is to the View column what data-shape is
to the Data column. Just as A′ makes a data-shape answer ("I need multiple lists") decompose into
requirements that *imply* the data type (never an `Answer → Data` edge), a navigation answer ("a
menu to move between sections" / "move back and forth among pages") decomposes into the
**destination requirements** (each section's `know`/`do` content), and the navigation structure is
*implied* over the resulting views. Navigation, like data shape, is reached *through* requirements,
never edged directly — which closes the `Answer → View` sliver A′ left open (OQ1).

**Two structural sub-kinds.**
- **Drill-down (master-detail):** data-determined destination — selecting a record in a data-bound
  collection opens *that record's* detail. An affordance of the collection component (`list`) → a
  detail view (`detail`); lives on the component, not an app-shell singleton.
- **Chrome:** fixed destinations not tied to a data selection (menu / forward-back / direct link) —
  the repurposed `navType` set, now a *view-structure* subtype, app-shell-level, gated behind ≥2
  views and auto-defaulted exactly as inherited.

**Structure vs. realization (the caveat split).** The *structure* — which views connect, ordering,
which views show the menu, the `navType` kind — is closed-top and not a requirement; settled here,
permanent. `navType` stays a **closed** set (look-and-feel is rendering, not new navigation
*kinds*). The *component that realizes* the structure (the menu's look and feel) is a separate
layer: a framework primitive today, **user-authorable later**. Creating/updating a nav component's
look-and-feel is a realization-layer feature that never reopens "is navigation a requirement."

**Forward-compatibility (ratified constraint on the encoding).** Nav is encoded as a *component
with a realization slot* (the DQ-7 model), **not** a bare `navigation` block — so future "control
the look and feel of nav components" becomes a UI feature that points the realization slot at an
authored component with **zero schema change**. A bare structural block is rejected for forbidding
exactly that.

**For #1:** the picker→list movement is **pure drill-down** with an implicit back — no chrome. The
old navigate sibling of r3 is not laid down; the v1↔v2 link is a drill-down edge on the collection
component. (Completing #1 also needs one *co-spec extension* — an "open a list → see its items"
intent for v2 — which is product intent, not part of this decision.)

**To apply:** `wizard-flow.md` — `T3` drops the navigate branch (dataless → `know` or
answer-zero); add a navigation sub-flow (queued at ≥2 views: auto-default menu, customize/delete,
forward-back, direct-link) and a drill-down step on collection components. `schema/v0.md` —
`RequirementType` → `know`/`do`; resolve P3/P4. `coverage-matrix.md` — retire `req:navigate`;
`view:multi-nav` subdivides into drill-down (#1 covers) and chrome (needs an example). Pairs with
the DQ-7 realization decision (next).

## 2026-05-27 — A component's realization is `componentType` | `inlayComponentRef`; render is derived (DQ-7)

Resolves DQ-7 — how a *data-bound* component's render is encoded (the leaf DQ-5 explicitly scoped
out) — and replaces v0's parked `render: "<InlayElement>"` placeholder. Generalizes the
nav-encoding fold-in (DQ-6) to every component.

**The model (the inherited `Component` shape, adopted).** A component carries **bindings** + a
**realization**, where the realization is exactly one of:
- **`componentType`** — a framework rendering primitive from a **closed-top set**
  (`list`/`detail`/`form`/`table`/`card`/`menu`/`text`/`checklist`, inherited from `wizard.ts`
  `ComponentType`). Render is **derived** (from the type + the bound data type's fields) and **not
  stored** — directly parallel to DQ-5 option 1 (render derived from `contentNodes[]`). Some
  primitives need a small field→role binding (the inherited `checklistConfig`: which field is the
  label, which the checkbox), so `componentType` may carry a per-type binding config.
- **`inlayComponentRef`** — an **open-bottom** reference (AT-URI) to a chosen/authored Inlay
  component. Unbounded, permissionless, collision-free; opaque to the trace UI/validator, not
  derived.
- **`contentNodes`** — the static-content realization (DQ-5), for text components.

**`origin` is derived from the realization**, not authored separately: a `componentType` primitive
⇒ `first-party`; an `inlayComponentRef` ⇒ `inlay`/`community-template`. (Dissolves the run's
"origin not co-spec-determined" worry.)

**Closed-top, but not frozen, and fed by the open-bottom.** The `componentType` set is closed-top
(framework-owned; the no-AI wizard offers it by name, the trace UI/validator understand it). It is
**not** a ceiling on expressiveness — the open-bottom `inlayComponentRef` is the true floor (Inlay
composes anything HTML can). It is **not bounded by HTML** either: `componentType` is a vocabulary
of *semantic data-rendering patterns* (a layer above HTML elements), which is open-ended — so
committing to it is a *curation* cost (ergonomics/traceability), not an expressiveness limit. The
set grows **additively** (like field types / content kinds, per additive lexicon versioning), and
there is a **promotion pathway**: a broadly-useful community Inlay component (open-bottom) can
graduate into the curated closed-top set — the commons/aggregator moat in action. Two registers:
`componentType` = curated/growable framework register; `inlayComponentRef` = open community
register.

**Nav folds in identically** (DQ-6): a nav component is a component whose realization is a framework
primitive (`componentType: "menu"`/forward-back) today or an authored ref later, binding the
**view graph** rather than a data type — so `bindings` is generalized to admit a view-graph target.
This is what makes DQ-6's forward-compat caveat free.

**For #1:** `c1` = `componentType: "list"` bound to `List`; `c2` = `componentType: "form"` bound to
`grocery-item`; the picker→detail drill-down a `list`→`detail` edge. All framework primitives,
render derived, no stored render, `origin: "first-party"` derived. Unblocks #1's self-contained
`.appspec.json`.

**Scope / still open.** Settles the *realization encoding*. The detailed **chrome-nav config**
fields (`menuItems`/`menuVisibleOn`/`pageOrder`/`navControlType`/button text) are **not** pinned
here — no current example exercises chrome navigation (#1 is pure drill-down), so per the
accrete-from-examples discipline they are deferred until a chrome-nav example runs. The closed
`componentType` set is v0-provisional and additively extensible.

**To apply:** `schema/v0.md` — replace the `render` placeholder with `componentType?` (closed set),
keep `inlayComponentRef?`, render derived, `origin` derived; generalize `bindings` for the
view-graph (nav) target; add the drill-down edge. `wizard-flow.md` — a component-realization step
(choose a framework primitive / attach an Inlay ref), superseding the T5 "content step not
templated" gap. `coverage-matrix.md` — `origin` values now track the realization register.

## 2026-05-28 — Topology is a property of the data type, not the app (DQ-8, DQ-12)

Resolves **DQ-8** (how the sharing/topology layer enters A′) and **DQ-12** (topology placement:
app-level vs. per-data-type) in one move — they are the same question framed at two levels.

**The choice.** `topology` is a **closed structural attribute of each data type**, parallel to
`cardinality` and `source`. The top-level `topology` field is **dropped**. The app's distribution
mode is whatever its data types add up to.

**A′-symmetric without a new implication kind.** Each data type is reached through a requirement,
so topology is reached through the data type, which is reached through requirements: the same
closed-top symmetry DQ-6 chose for nav. The discarded Option 2-as-written ("a sharing answer
*implies* a topology") would have needed a new kind of edge ("requirement R implies topology T");
this resolution does not — topology rides existing edges as another structural attribute on the
data type, set by a closed template in the data-type sub-flow.

**Required and explicit per data type — no silent defaults.** Every data type carries an explicit
topology value (one of `single-writer` / `multi-writer-merge` / `appview` / `read-appview`). The
wizard always asks. The trace graph shows the choice — no `single-writer` default that hides the
fact from the document.

**No co-spec extension needed for #2.** The data-type sub-flow's closed topology template
("Who writes this data?", four-value closed set) takes its answer by re-supplying the co-spec text —
"shared between two known users" → `multi-writer-merge` — exactly like cardinality re-supplies
"I need multiple lists" → `collection`. No new user-voice Answer node is needed; the no-invention
rule holds because the closed-template answer is a structural choice, not a domain-specific
question.

**Mixed apps are the normal case.** The canonical illustration is the *user-settings-on-shared-
grocery* case: `grocery-item` and `List` carry `multi-writer-merge`, while a future `UserSettings`
data type would carry `single-writer`. #9 also mixes (e.g. Rating shared, Person single-writer).
Topology mixes freely across data types; the framework imposes no inter-type compatibility rule.

**Dataless apps still omit topology automatically.** No data types → nothing for topology to attach
to → the field is absent app-wide. The DQ-4 ratification ("a fully dataless app omits topology")
holds, now as a structural consequence rather than a top-level special-case rule.

**Implications for the example slate.** #1's emitted `.appspec.json` is re-emitted under the new
shape (topology on each data type, top-level field gone). #2 is *partly* unblocked: topology values
on `grocery-item` and `List` are now settable from the existing co-spec; the three sharing-machinery
walls (DQ-9 identity, DQ-10 tombstones, DQ-11 merge rule) remain Red. #5/#6/#9, when their runs
reach data-typing, will set their respective topology values on each data type.

**To apply:** `schema/v0.md` — drop the top-level `topology` field; add a required
`topology: "single-writer" | "multi-writer-merge" | "appview" | "read-appview"` slot to each
`dataTypes[]` entry; update the DQ-4 reference text (the dataless-omits rule now follows
structurally). `wizard-flow.md` — add a closed topology template to the data-type sub-flow
(T7-T9 region). `examples/apps/01-grocery-list-single-user.appspec.json` — re-emit with topology
on each data type. `examples/queue.md` and `examples/apps/02-grocery-list-shared.md` — reflect
#2's partial unblock (still blocked on DQ-9/10/11). `decisions-queue.md` — mark DQ-8 and DQ-12
promoted. `coverage-matrix.md` — the topology axis values (`single-writer`,
`multi-writer-merge`, `appview`, `read-appview`) are unchanged; only their location in the
document moves.

## 2026-05-28 — Cross-repo record identity is a per-data-type choice on multi-writer-merge types (DQ-9)

Resolves **DQ-9** (how two writers' records denote "the same thing" across repos). The framework
provides a small closed-set primitive on each `multi-writer-merge` data type — not an invite UI,
not a grant record type, not silent name-matching.

**The choice.** Each data type with `topology: "multi-writer-merge"` carries a required
**`mergeIdentity`** slot, with exactly two shapes:

- **`"per-record"`** — each write across repos is a distinct entity in the merged view. The
  default for items, events, posts, audit-log entries. ATProto's native single-writer-per-repo
  identity (the rkey/AT-URI) is the identity; merged views just show all writes alongside.
- **`{ "sharedKey": "<fieldName>" }`** — records with the same value in the named field are
  treated as the same entity across repos. The user picks which existing field of the type is
  the key. Suitable for shared containers (lists, settings, profile-like records).

**No new field type, no new record type, no invite ceremony.** Honors no-invention: the user
nominates an existing field, or accepts the per-record default. Honors closed-top: two values;
the wizard always knows what to offer.

**Per-data-type, not per-app.** Same shape as topology (DQ-8/DQ-12): an app's data types can
mix freely. #2's `dt-list` carries `mergeIdentity: { sharedKey: "name" }` (two users' "Target"
lists merge into one); `dt-item` carries `mergeIdentity: "per-record"` (both users adding "milk"
produces two items, since that matches typical shared-shopping UX). A future setting type would
likely be `{ sharedKey: "key" }` or similar.

**Scope: required iff `topology: "multi-writer-merge"`.** For `single-writer` there is no merge;
for `appview`/`read-appview` identity questions exist but no current example exercises them, so
the slot is **deferred** there (accrete-from-examples — extend additively when #6/#9 land). A
data type with non-merge topology omits `mergeIdentity`.

**Wizard authoring — T14 (two-step closed template).** Fires when a new data type's topology is
set to `multi-writer-merge` (T13). No co-spec extension required.

  *Step 1 (closed-choice):*
  > "If two users each have a [Type Name], when should they count as the SAME [Type Name] across
  > both of them?"
  > — *When a field of theirs matches* → Step 2
  > — *Never — each user's [Type Name] stays separate* → set `mergeIdentity: "per-record"`

  *Step 2 (closed list of the type's fields):*
  > "Which field decides they're the same?"
  > — pick one of the type's existing `fields[]` → set
  >   `mergeIdentity: { sharedKey: "<fieldName>" }`

**User-coordination edge case (known, accepted).** Two users may independently pick the same
sharedKey value for unrelated records (one's "Personal" to-do list and the other's "Personal"
grocery list both happen to be named "Personal"). The framework can't prevent this; the wizard
should surface it as an explicit consequence when sharedKey is chosen ("lists with the same name
will merge across users — by design"). The brittleness is real but proportionate to the
simplicity gain over the heavier alternatives (mutual-grant or invite records).

**Sets up DQ-10 and DQ-11.** Identity is the foundation; tombstones (DQ-10) reference an
identity, and merge rules (DQ-11) operate on records grouped by it. With DQ-9 ratified those two
become smaller, more concrete decisions — DQ-10 picks whether a tombstone is a per-rkey marker
(under `per-record`) or a sharedKey-value marker (under `sharedKey`); DQ-11 picks the conflict
resolution within identity-groups.

**To apply:** `schema/v0.md` — add a `mergeIdentity: "per-record" | { sharedKey: string }` slot
to each `dataTypes[]` entry, required when `topology: "multi-writer-merge"`, omitted otherwise.
`wizard-flow.md` — add T14 (two-step) in the data-modeling sub-flow, queued by T13 when
multi-writer-merge is chosen. `examples/apps/02-grocery-list-shared.md` — `dt-list:
{ sharedKey: "name" }`, `dt-item: "per-record"`; #2 partly further unblocked, still on DQ-10/11.
`decisions-queue.md` — mark DQ-9 promoted.

## 2026-05-30 — Composite sharedKey: mergeIdentity.sharedKey generalizes to a list of fields (DQ-13)

Resolves **DQ-13** (composite or scoped sharedKey identity). Surfaced during DQ-10/DQ-11
ratification, when #2's `dt-item` was re-typed from `per-record` to sharedKey identity — the
shopping intent wants both users' "milk" on the *Target* list to merge into one item either can
update, but **not** "milk on Target" and "milk on Trader Joe's." DQ-9's single-field sharedKey
can't express the scoping.

**The choice.** `mergeIdentity.sharedKey` from DQ-9 (a single field name) **generalizes to an
ordered list of field names**: `{ sharedKey: [string, ...] }`. All listed fields must match for
two records across repos to be the same entity. The single-field shape from DQ-9 is now a
length-1 list (`{ sharedKey: ["name"] }`); existing post-DQ-9 specs are migrated by wrapping
the single name in a list. This generalizes — composite, parent-scoped, and pair-keyed cases
all express via the same shape.

**Rejected: a reference-scoped variant** (`{ sharedKey: "name", scopedBy: "list" }`). Identical
match logic to composite, but presumes a parent-child semantic where there often isn't one
(e.g. a public review keyed by `["place", "author"]` — neither field "scopes" the other), and
forks the wizard template into "scoped vs. not" for no semantic gain. Composite treats fields
uniformly.

**Wizard authoring — T14 step 2 becomes multi-select with live consequence rendering.** Step 1
is unchanged (yes/no shape: matching field vs. per-record). Step 2 picks one-or-more fields from
the type's `fields[]` and **renders the consequence live as the user picks** — closed-top
structural guidance under the 2026-05-18 "Guidance, not recommendations" rule. The wizard
phrases each composite combination's merge consequence without recommending one
("*items matching `name` AND `list` will merge across users*"; "*items matching `list` only will
merge regardless of name — every item on the same list will merge into one*"). The framework
never declares a pick is wrong — the user owns the judgment.

**Per-record stays in the schema and the flow.** #2 no longer exercises `per-record` (both
data types are now sharedKey). The schema and T14 keep both shapes; we trust #6 / #9 to cover
`per-record` when their runs reach data-typing — per the 2026-05-24 "the slate may grow if a
run leaves a matrix axis uncovered" rule. If neither covers it, the slate grows.

**For #2:** `dt-list` → `mergeIdentity: { sharedKey: ["name"] }` (no behavior change from DQ-9);
`dt-item` → `mergeIdentity: { sharedKey: ["name", "list"] }` (was `"per-record"`). The `list`
field becomes required on `dt-item` because identity depends on it being set — a structural
consequence of the sharedKey choice, surfaced as transparency at T14 step 2, not a separate
ratification.

**To apply:** `schema/v0.md` — change `mergeIdentity` to
`"per-record" | { sharedKey: [string, ...] }`. `wizard-flow.md` — T14 step 2: multi-select +
live consequence rendering. `examples/apps/02-grocery-list-shared.md` — update co-spec with the
new `dt-item` identity and the consequent `list` field becoming required.
`decisions-queue.md` — add DQ-13, mark promoted.

## 2026-05-30 — Status enum unifies lifecycle and tombstone; enum field type added (DQ-10, DQ-11, OQ-flow-2)

Resolves **DQ-10** (tombstone modeling) and **DQ-11** (merge rule), and extends **OQ-flow-2**
(field-type list). One ratification — they collapse into a single primitive once the
narrowing from DQ-9 (identity per data type) plus #2's actual UX (three lifecycle states:
unchecked / checked-strikethrough / removed) is on the table. A Boolean `deleted` flag is the
wrong primitive; an enumerable lifecycle is.

**The choice.** A data type expresses lifecycle states via a **field of new closed-top type
`enum`** with **user-supplied values**:

```jsonc
{ "name": "status", "type": "enum",
  "values": ["pending", "done", "removed"],
  "tombstoneValue": "removed",
  "required": true }
```

`enum` joins the closed field-type set (`text` / `number` / `yes-no` / `date` / `reference` /
`enum`). The kind is framework-owned (closed-top); the `values: [string]` list is user-supplied
(open-bottom) — matching the closed-top / open-bottom principle and the "blind to free text"
rule (2026-05-18). Multiple enum fields per type are allowed.

**Tombstone semantics via `tombstoneValue`.** An enum field on a `multi-writer-merge` data type
**may** declare a `tombstoneValue` — the single enum value that, when present on a record, wins
the merge for that identity group. The slot is **per-field**, not per-type — a type without
any enum-with-tombstoneValue field has no tombstone semantic (it's not removable). This
unifies DQ-10 (where tombstones live) and DQ-11 (what the merge rule is):

- **DQ-10 — tombstones are not a separate record kind.** They are a value on an existing enum
  field. No paired tombstone record type; no soft-delete Boolean; no event-fold model. The
  three rejected options (separate-record-kind, soft-delete-Boolean, out-of-scope) are
  superseded by the enum primitive, which subsumes the soft-delete case (a 2-value enum with
  one as tombstoneValue) while also expressing richer lifecycles.
- **DQ-11 — the merge rule is implicit from the field's shape.** Records are grouped by
  `mergeIdentity` (DQ-9 / DQ-13); within each group, **any record whose enum field equals
  `tombstoneValue` wins**. Non-tombstone resolutions (two writers both set status to a
  non-tombstone value; conflicting writes on other fields) fall back to topology defaults —
  the meta-pattern stance (2026-05-24, "behavior is declared by reference; its logic is
  implementation"): the spec declares the user-visible guarantee (the tombstone semantic);
  other field-level conflict resolution is implementation behind the topology. No separate
  `mergeRule` slot today; future merge rules (`last-writer-wins`, `union`, …) can be added
  additively when an example demands them.

**Status field is just a field, not a framework-blessed name.** The framework does not reserve
the name "status." Any field of type `enum` with a `tombstoneValue` participates in merge
resolution. The grocery example happens to call it `status`; another app might call it
`state` or `lifecycle`.

**Removability is per-data-type, opted in.** A `multi-writer-merge` data type without any
enum-with-tombstoneValue field has no tombstone semantic. `dt-list` in #2 has no
tombstoneValue (the co-spec doesn't author list removal) and stays append-only / additive.
`dt-item` has `status` with `tombstoneValue: "removed"`. The framework does not require every
multi-writer-merge type to have a tombstone — it's authorized intent, not a structural
default.

**Per-record types use the same enum mechanism for lifecycle, with trivial merge.** A
`per-record` type can carry a `status` enum and a `tombstoneValue`; the "merge" is trivial
(each repo owns its rkey; a removal is a local repo operation). The same field shape works
without a special-case; nothing in the schema forks per-record vs. sharedKey for the enum.

**Wizard authoring — T9 extension and a follow-up.** T9's field-type `closed-choice` adds
`enum` to the option set. When `enum` is chosen, T9 sub-flows:

1. **Values prompt (`free-text`, repeated):** "What are the possible states? Add as many as you
   need." Each value typed becomes one entry in `values: [string]`.
2. **Tombstone prompt (`closed-choice`, only on `multi-writer-merge` types):** "Does one of
   these values mean 'this record is removed' under merge? (Removing in a shared app needs to
   survive merge so it can't be silently un-removed by another user.)" — `closed-choice` over
   the values just authored + "none." If a value is picked, sets `tombstoneValue: <value>`. If
   none, the field stays a non-tombstoning enum.

**For #2:** `dt-item` gains `{ name: "status", type: "enum", values: ["pending", "done",
"removed"], tombstoneValue: "removed", required: true }`. The co-spec extends with two new
answers (check-off and remove) that the wizard authors as `do` requirements binding to this
field. `dt-list` does not gain a status field (the co-spec doesn't author list removal).
The completion run can now emit #2's self-contained `.appspec.json`.

**Scope / still open.** Settles tombstoning, merge rule for the tombstone case, and the
enum field-type extension. **Does not settle:** non-tombstone merge resolution (last-writer-wins
on a name field, union vs. winner-takes-all for conflicting non-tombstone enum values),
left to meta-pattern implementation and additive merge-rule slots if/when needed. **Does not
settle:** other OQ-flow-2 candidates (`file/blob`, `datetime`) — those still accrete on demand.
The 2026-05-18 closed-top field-type set is extended additively, matching additive lexicon
versioning.

**To apply:** `schema/v0.md` — add `enum` to the closed field-type set, with `values: [string]`
required for `type: "enum"`; add `tombstoneValue?: string` (must be one of `values`) on enum
fields; document the per-type implicit merge rule for tombstoneValue-bearing fields.
`wizard-flow.md` — extend T9's field-type options with `enum`, and add the two-step enum
sub-flow (values, then tombstoneValue if `multi-writer-merge`). `examples/apps/02-grocery-list-
shared.md` — extend co-spec with check-off + remove answers; add the `status` field on
`dt-item`. `notes/open-questions.md` — note OQ-flow-2 partially extended (enum added; `file/blob`,
`datetime` still deferred). `decisions-queue.md` — mark DQ-10, DQ-11 promoted.

## 2026-05-30 — Subtractive identity model: per-record | system-id with explicit `id` field; supersedes DQ-13's composite sharedKey

**Supersedes** the same-day DQ-13 promotion (composite sharedKey). On reconsideration the
composite mechanism — content-keyed merge with multi-field shareKey and live consequence
rendering in T14 step 2 — was traded for a substantially simpler model that lets app-level UX
handle convergence instead of the framework. DQ-9's option set is reshaped at the same time.

**The choice.**

- **`mergeIdentity` is now `"per-record" | "system-id"`** — the `{ sharedKey: [...] }` shape is
  dropped from the schema. Both DQ-9's single-field sharedKey (2026-05-28) and DQ-13's composite
  generalization (2026-05-30, earlier today) are subtracted in favor of system-id as the default
  cross-repo identity. The `card:identity-composite` line of coverage retires; system-id is the
  one collaboration-enabling shape.
- **`system-id` = framework-supplied opaque identifier**, sourced from the writer's rkey on the
  originating write and copied forward by subsequent writers updating the same logical record (B
  reads A's record in the merged view, writes a new record in B's repo with `id` = A's rkey, so
  the two records group as one identity under merge).
- **Explicit `id` field** — added to the closed field-type set as a new kind: `type: "id"`. Every
  data type with `mergeIdentity: "system-id"` carries `{ name: "id", type: "id", required: true }`
  in its `fields[]`, auto-added by the wizard when T14 picks system-id. Not user-authored
  (values are framework-supplied) but visible in the spec document — the hand-author sees the
  field and understands the identity from the JSON alone. Parallels the closed-top/visible-graph
  bet the framework has made at every prior fork (DQ-5 option 1, DQ-7 option 1).
- **App-level duplicate detection replaces framework-level convergence.** Under the old composite
  `sharedKey: ["name"]` shape, two users typing "Target" silently merged. Under system-id they
  don't — they're distinct records with distinct ids. The app (or an Inlay component / community
  template) surfaces "an item named 'X' already exists — view it, or add another?" at write
  time, and the user decides. This is open-bottom UX, not closed-top framework structure; it
  matches the meta-pattern (the framework declares identity + lifecycle; specific UX surfaces
  are below the spec).

**Why subtract composite (instead of keeping both).**

- The composite mechanic and the user-coordination edge case ("two unrelated 'Personal' lists
  will merge — by design") are real cognitive surface the no-AI wizard has to teach. The user
  has to think through "what combination of values makes two records the same?" — a non-obvious
  modeling question, especially for content-keyed cases that look natural in isolation but
  collide in practice.
- System-id removes the question. The wizard asks one yes/no ("can two users collaborate on the
  same *<Type Name>*?"); the framework supplies an id; downstream identity questions evaporate.
- The composite case's typical motivation (same-name convergence in shared apps) is better
  served by app-level "duplicate detected" UX than framework-level silent merging — honest about
  the trade-off, recoverable, no foot-gun for unrelated same-name records.
- For genuinely content-keyed cases (a settings record keyed by `"key"`), the user-coordination
  problem is symmetric, and an explicit id keeps the schema uniform rather than forking into
  composite-vs-system-id. None of the slate's nine examples require composite; if a future
  example does, the shape can be re-added additively.

**T14 collapses.** Now one closed-choice step (no step 2), no live consequence rendering:

> **T14 — Set the data type's identity (only for multi-writer-merge).** "If two users each have
> a *<Type Name>*, should they be able to **collaborate on the same** *<Type Name>* — see each
> other's via merge, update each other's, mark each other's done/removed?"
> - **Yes** → `mergeIdentity: "system-id"` (framework auto-adds an `id` field to this type).
> - **No, each user's stays separate** → `mergeIdentity: "per-record"`.

**Wire-level shape.** For a `system-id` type:

```
A's repo (originator):
  at://A/grocery-item/rkey-A
    { id: "rkey-A", name: "milk", list: "rkey-list", status: "pending" }

B's repo (collaborator, marking done):
  at://B/grocery-item/rkey-B            // B's own fresh rkey in B's repo
    { id: "rkey-A", name: "milk", list: "rkey-list", status: "done" }
```

Both records group by `id` value; merge resolves `status: "removed"` tombstones first (DQ-10),
then non-tombstone conflicts per topology defaults (DQ-11 / meta-pattern).

**For #2:** both `dt-list` and `dt-item` are re-pegged to `mergeIdentity: "system-id"`. Each
gains `{ name: "id", type: "id", required: true }` in `fields[]`. The composite scoping concern
that opened DQ-13 (cross-list `milk`/`milk` collision) evaporates: items are identified by id,
not by `["name", "list"]`. The required-bumping of `dt-item.list` driven by the previous
composite identity is no longer needed; the `list` reference goes back to whatever the co-spec
requires for the data model (still required for the picker UX, but not for identity).

**Per-record coverage** still needs an example. None of the slate's `multi-writer-merge`
co-specs as currently drafted require per-record (#2 wants collaboration; #6/#9 will go through
appview or read-appview rather than the merge layer). Per the 2026-05-24 slate-may-grow rule,
either a future example picks up `mergeIdentity: "per-record"`, or the slate grows when an
appropriate axis-needing app surfaces.

**Wizard authoring — T9 does not offer `id` as a field-type option.** `type: "id"` is a
framework-supplied field kind; the wizard adds it only via T14 (when system-id is chosen),
never as a user-selectable T9 option. A hand-author can still write `{ type: "id" }` directly,
and a future evolution event can add it to an existing type if it transitions to system-id.

**To apply:** `schema/v0.md` — change `mergeIdentity` to `"per-record" | "system-id"` (drop the
composite shape); add `id` to the closed field-type set; document the auto-add behavior when
`mergeIdentity: "system-id"` is set. `wizard-flow.md` — collapse T14 to one step (no
multi-select, no live consequence rendering); update T14 update banner; document the T13/T14
hook for auto-adding the id field; T9's option set stays unchanged (`id` is not a T9 option).
`examples/apps/02-grocery-list-shared.md` — re-peg both data types to system-id; add explicit
`id` fields; drop the composite-identity / cross-list-scoping passages; refresh Definition /
Where a run will block / Established / Resume / Target coverage.
`notes/decisions-queue.md` — mark DQ-13 superseded with a pointer to this entry.
`examples/queue.md` — Slate row + Next up. `README.md` — re-date.

## 2026-05-31 — Requirement-type set refactored: `show` / `do-ui` / `do-data` / `read` (supersedes `know`/`do`)

**Supersedes** the inherited `know`/`do` requirement-type set. The new closed-top set is the
four-way factoring of **actor × substrate**, with navigation extruded to view-level structure
(DQ-6) and design extruded outside the model entirely:

| | Non-data | Data |
|---|---|---|
| **App** | `show` (app displays non-data UI) | `read` (app reads and displays data) |
| **User** | `do-ui` (user interacts with non-data UI state) | `do-data` (user CRUDs data) |

The schema field name `requirements[].type` and its closed-top discipline are unchanged; only
the value set is replaced. The factoring is complete (every non-navigation, non-design intent
fits a single cell) and mutually exclusive (the cells don't overlap).

**Two-tier naming.** Schema values are the short forms above; the wizard UI surfaces longer
human labels:

| Schema value | User-facing label |
|---|---|
| `show` | "Display UI" |
| `do-ui` | "Interact with UI" |
| `do-data` | "Interact with Data" |
| `read` | "Get Data" |

The user-facing labels are settled enough to commit; finer wording (button text, helper
phrasing) stays under OQ-flow-3.

**What "data" means.** *Data* in this framework is **ATProto PDS data** — records that can be
created, read, updated, deleted. Anything static or hardcoded (a fixed image source baked into
the app, the literal text of a heading) is **not data** and does not need a data type. The
litmus is CRUD-ability over a PDS: if the source can change without an app update, it's data
(`read` or `do-data`); if it requires editing the app to change, it's not data (`show` or
`do-ui`). This sharpens a class of "is this a field?" ambiguities that have lingered through
several runs.

**Design lives in components, not in requirements.** Aesthetic preferences ("make it look
nice") do not produce a requirement; the design of an app is the composition of its
components, and a component's look-and-feel lives in the component (framework primitive's
rendering, an Inlay component's authoring, future themes if introduced). If themes are added
later, they enter the graph through their own slot; today there is no theme construct and
"make it look nice" remains the recorded answer-zero example.

**Navigation stays view-level structure** (DQ-6, 2026-05-27). The new requirement-type set
does not re-open navigation; it remains realized through drill-down (`opensView`) and chrome
(nav components binding the view graph), not as a requirement.

**Fan-out rule for read + UI intents.** An answer that combines reading data with a UI
interaction (Example #3's a3 "start a preset" — read the Preset, drive the Timer) fans out
into **two** requirements: a `read` (the data side) and a `do-ui` (the UI side). It does **not**
collapse into one `do-data` — `do-data` is reserved for CUD on owned data, and a read is not
CUD. The pragmatic side benefit: if the user omits the `do-ui` requirement, the data side's
`read` requirement still drives a component whose realization (a Timer `componentType`)
incidentally captures the interaction, so omission is forgiving.

**Open / unresolved component-declarative answer.** An answer that names a desired component
the framework's closed `componentType` set does not yet cover sits as an **open**
component-declaration — recorded, not resolved, no fake placeholder picked. Open answers
block `complete` the same way an open Red does, and feed the community → closed-top promotion
pathway (DQ-7). This is general; it applies to any componentType-shaped gap.

**What this resolves.**

- **OQ2** (read-vs-write split inside `do`) — **closed**. Reads are `read`; writes are
  `do-data`. The data-bound-vs-dataless framing is replaced by the actor × substrate
  factoring; both dimensions now have explicit values.
- **OQ3** (non-data UI interaction as `do`?) — **closed**. `do-ui` is its own type; widget
  interactions classify there, not under `do`. The widget-only-`do` shape is retired (there
  is no longer a `do` to be widget-only).
- **A1** (canonical doc: are `know`/`do`/`navigate` the right three?) — **resolved**. No;
  the right factoring is four-by-axes for in-app intents, plus navigation-as-view-structure.
- **DQ-14** — **promoted**. The timer's classification follows mechanically: a1 is
  answer-zero (or fans out into `show` + `do-ui`, depending on how it decomposes), a3 is
  `read` (Preset) + `do-ui` (Timer), a4 is `do-ui` (no data).
- **DQ-17** (external video) — **classification side resolved** (external video is `read` of
  external media + `do-ui` for playback controls). The binding-shape side (how the video's
  source URL enters the spec, whether `componentType: "video-player"` is the right
  realization) remains the open Red.

**Implications, propagated.**

- The completed examples re-classify mechanically (no graph structure changes): #1's r1/r2
  → `do-data`, r3/r4 → `read`; #2's identical-shape requirements follow; #4's `know` content
  becomes `show`. The OQ2 datapoint footnote on #1's r3/r4 retires (`read` is the cell, no
  longer a `do` defaulted from OQ2).
- T3 (`wizard-flow.md`) rewrites: instead of a single binary "is there data behind this?",
  it asks **two** structural questions — *actor* (you the user, or the app on your behalf)
  and *substrate* (interacts with data, or with UI only) — producing the four-cell
  classification.
- The coverage-matrix A1 axis values are replaced (`req:know`/`req:do` → `req:show`/
  `req:do-ui`/`req:do-data`/`req:read`); committed-combos that named the old values are
  re-stamped.
- The schema's `requirements[].type` enum changes; P2 (the `know`/`do` cut) is now closed
  by this entry, and P5 (widget-as-`do`) is closed by the disappearance of `do`.

**Why this works (and why now).** The accumulated pressure from #3's run was, fundamentally,
the same pressure that's been surfacing across every Red since OQ2/OQ3 were raised: the
`know`/`do` line was *almost* right but kept producing edge cases — widget-only `do`s,
read-vs-write conflations, answer-zero gymnastics for UI-shaped intents. The four-category
factoring is the smallest restatement that absorbs all of them. It's subtractive in spirit
(no new column kinds, no parallel edge types — every value still produces a normal
Requirement node feeding the existing chain), additive only in the closed-top value set
(two new values where there were two before).

**To apply:** `schema/v0.md` — `requirements[].type` enum (`show`/`do-ui`/`do-data`/`read`);
update inline comments; mark P2 and P5 RESOLVED; refresh the Coverage-vs-templates paragraph
for T3; re-classify the #1 illustrative instance. `wizard-flow.md` — rewrite T3 as the
two-axis structural question; update/split T4/T5 to cover the four requirement types;
recognize the open-component-declaration disposition. `notes/open-questions.md` — close OQ2,
OQ3; note A1 resolved here. `notes/decisions-queue.md` — mark DQ-14 promoted; DQ-17
classification side resolved with binding-shape side still open.
`notes/coverage-matrix.md` — replace A1 values; re-stamp #1/#2/#4 ledger rows; refresh
checklist; update committed combos that named the old values. `examples/apps/01-*.md`,
`02-*.md`, `04-*.md` (and the two `.appspec.json` files) — re-classify their requirements.
`examples/apps/03-*.md` — re-classify the partial graph (a1 disposition; a3 fan-out; a4 type;
a2/a6 retyped); the example remains blocked on DQ-15/DQ-16/DQ-17 (binding-shape side).
`examples/queue.md` — #3 status text; *Next up*. `README.md` — re-date and refresh status.

## 2026-06-01 — #3's four remaining Reds ratified: embedded sub-records; media field (blob | URL) with a chooser; external-media content-node; open componentType as terminal

The four items that kept #3 (meditation timer) `blocked` after the four-category refactor are
ruled, together, in one ratification session. Each is a schema-shape call the
`wizard-interviewer` surfaced and queued; the user (ratifier) decided. Net effect: #3 has **no
open Red** — a completion run can author the remaining graph (Preset intervals, Sound audio,
the video bonus, the timer realization) and emit a self-contained AppSpec.

### DQ-15 — Ordered sub-records are an embedded `object-list` field (RESOLVED, closes P6)

A data type field may be of a new closed-top kind **`object-list`**: an **ordered array of
embedded sub-objects**, each conforming to a nested closed field-set authored by a one-level
T9 recursion. Ordering is **positional** (array order); no explicit `order` field. Maps to a
lexicon `array of object`. The deciding rule, generalizable across the slate:

> **Embed** sub-data that is *interior* to its parent and co-edited with it (no independent
> identity, never queried across parents, ordering intrinsic). **Reference** sub-data with an
> *independent lifecycle* (added/removed/edited on its own — e.g. #1's grocery-items).

This is why intervals embed but grocery-items reference: the #1 grocery-item↔List precedent is
a *false friend* (items are first-class primary data; intervals are the shape of a preset). The
multi-writer-merge complication that embedding raises does not bite here (#3 is single-user, and
that complication is itself the signal to use a reference instead).

**Scope guard:** nesting is capped at **one level** in v0 — an embedded sub-object's fields are
scalar / `reference` / `enum` / `blob`, **not** a further `object-list`. Revisit only if an
example forces deeper nesting.

For #3: `Preset.intervals: object-list` of `{ duration: number, sound: reference→Sound }`.

### DQ-16 — Media is a `blob` field *or* an external URL, chosen by a template (RESOLVED, closes the file/blob part of OQ-flow-2)

Two media-storage paths, both supported, with an authoring-time chooser:

- **`blob`** — a new closed-top field kind for framework-owned binary content; maps to ATProto's
  native blob (`{ $type: "blob", mimeType, ref, size }`). Optional **`accept`** (a MIME-glob
  constraint list, e.g. `["audio/*"]`) and optional **`maxSize`** (user-settable size limit). Both
  optional. One `blob` kind with an `accept` constraint — *not* MIME-specific kinds
  (`audio`/`image`/`video`) — mirroring how `enum` is one framework-owned kind with a user-supplied
  `values` set (right axis to grow: constraint, not kind).
- **External URL** — media that lives off-spec, stored as a plain **`text`** field holding the URL.

A new **media-choice template (T9-media)** asks the author *upload into the app (blob) or link to
an external file (URL)?* when they add a file/media field, and routes accordingly.

**Accepted tradeoff:** the external-URL case is an ordinary `text` field, so "this text is a media
URL" is **not** a stored structural distinction — the choice is authoring-time routing, not a
typed mark. Honest cost the user accepted; if a future example needs media-URLs marked
structurally, a `text` `format` annotation is the additive follow-on (deferred — avoids opening
"what other formats?" now). Size-limit *semantics* (enforcement, defaults) stay app-level for now.

For #3: `Sound.audio` uses **blob** with `accept: ["audio/*"]` (the co-spec answers "upload," not
"link").

### DQ-17 — External media is an `external-media` content-node (RESOLVED, closes OQ4)

The DQ-5 closed content-node set gains a new kind **`external-media`**: `{ type:
"external-media", src: <external URL>, mediaKind: "video" | "audio", title?: string }`, parallel
to the existing `image` node. The component declaratively names *what external media to embed*;
the **player's interactivity (play/pause/fullscreen) is the embedded third-party thing's, not
framework surface** — this is how the choice reconciles with "content nodes are inert" (DQ-5):
the node is inert *from the framework's view* (it just says "embed URL X"), and the live player
is open-bottom. Settles OQ4 by adopting its "external-content node" candidate over the
widget/Inlay and external-source-data-type candidates.

**Classification refinement (flagged — reverses the 2026-05-31 `read` label for this case):** the
2026-05-31 four-category entry recorded external video as `read` + `do-ui`. But that entry's own
*"what data means"* litmus reserves `read` for **PDS data**, and external media is explicitly
*not* PDS data. Under the litmus, the coherent classification is **`show`** (app displays non-data
UI — the embed) **+ `do-ui`** (user controls playback), with the `external-media` content-node as
the `show` component's realization. `read` stays reserved for PDS-data reads. (Surfaced for
objection; adopted as the consistent reading.)

For #3's a7 (the bonus): `show` ("play external videos in-app") + `do-ui` (playback), realized by
a component carrying an `external-media` node. The bonus is now *modeled*, not deferred.

### Open `componentType` is a legal **terminal** realization (refines the 2026-05-31 open-component-declaration)

A component whose realization the closed `componentType` set does not yet cover may be **accepted
as terminal** with `componentType: "open"` (plus the recorded user description of the desired
kind) — *not only* held as a blocking hole. The user makes the call per component.

This **refines** the 2026-05-31 stance that an open realization "blocks `complete` the same way an
open Red does": an open realization is a blocking hole *until resolved or explicitly accepted*. On
acceptance it is terminal, and the **completion predicate permits open-realization components** —
the realization-layer parallel to DQ-2's orphan answers (a `complete` AppSpec may contain a
recorded node with no derivable downstream artifact).

**Accepted tradeoff:** such a document's render is **not fully derivable** (a generator hitting
`componentType: "open"` has the description, not a concrete realization) — a real softening of the
self-contained property, accepted deliberately. An open realization continues to **feed the
community → closed-top promotion pathway** (DQ-7): it is a recorded demand for a future primitive.

For #3: `c-timer` is finalized as `componentType: "open"` (timer is the first instance) — no
`timer` primitive minted on first sighting (promotion wants demonstrated reuse), no Inlay ref
forced.

**Grounding (existing-wizard placeholders) + the waypoint property.** This mirrors how the
existing app wizard uses **placeholders**: sometimes a realization isn't yet possible because the
user must first find or build a suitable component (possibly one they plug in themselves later),
and that must not block speccing the rest of the app. So `componentType: "open"` is *not* a novel
softening — it is that inherited deferred-realization pattern, and it is the open-bottom
philosophy applied at the component layer (the user/community supplies the realization below the
framework). The "render not fully derivable" cost is the *point*, not a defect: an open slot is an
explicit **hand-off** ("here is a component you'll need to supply"). Crucially, `"open"` is a
**resolvable waypoint, not a dead end** — it can later become an `inlayComponentRef` or a promoted
closed `componentType` with **no schema change and no re-spec**; the user just fills the slot. So
specification and realization are cleanly separable: the spec is complete *as a spec* even when the
app is not yet fully buildable. The only practical requirement is that an open realization carry
enough description to be an actionable hand-off — which the recorded component description provides.

### What this resolves

- **P6** (nested/ordered sub-records, `schema/v0.md`) — **closed** by `object-list` (DQ-15).
- **OQ4** (embedding external media) — **closed** by the `external-media` content-node (DQ-17).
- **OQ-flow-2** (field-type list) — **`file/blob` part closed** (DQ-16); `datetime` still deferred.
- **DQ-15 / DQ-16 / DQ-17** — promoted from `decisions-queue.md`.
- The open `componentType` finalization rule — settled (open is terminal-on-acceptance).
- #3 has **no open Red**; it can run to `complete`.

### To apply

`schema/v0.md` — add `object-list` field kind + nested sub-field shape; add `blob` kind (+
`accept`, `maxSize`) and note the `text`-URL alternative + chooser; add `external-media` to the
content-node closed set; document `componentType: "open"` as a terminal realization and extend the
completion-predicate note; mark **P6 RESOLVED**; refresh the Coverage-vs-templates paragraph
(T9-media, T9-object recursion, open-as-terminal). `wizard-flow.md` — extend T9's field-type
choice with a "file / media" router and an `object-list` option; add **T9-media** (upload-vs-link)
and **T9-object** (one-level embedded-object field recursion) sub-flows; update **T12** so `open`
may be *accepted as terminal* (not only blocking) and so `external-media` is a `show`
content-block; update OQ-flow-2 (field-type list `+ blob`, `+ object-list`; file/blob resolved).
`notes/open-questions.md` — mark **OQ4 RESOLVED**. `notes/decisions-queue.md` — mark DQ-15 /
DQ-16 / DQ-17 promoted. `examples/apps/03-*.md` — record the four rulings; status → ready for the
completion run. `examples/queue.md` — #3 row + *Next up* (Reds ratified; completion run is next).
`README.md` — re-date, refresh status. `notes/coverage-matrix.md` — entered when #3 reaches
`complete` after the run.

## 2026-06-01 (later) — #3's a7 clarified to a saved-video library: DQ-18 resolved, DQ-17 scoped to static embeds, OQ4 gets a two-case answer

The completion run surfaced **DQ-18** (where does the a7 external-video `src` come from?) and
blocked rather than invent one. The user clarified the a7 intent (now an **agreed co-spec
extension**, recorded in `examples/apps/03-*.md`): "play external videos in-app" means a **saved
video library** — the user enters a video embed URL, saves it, titles it, lists the saved videos,
picks one, and the selected embed displays/plays. This is owned PDS data, not a fixed embed.

### DQ-18 — RESOLVED: the video `src` is a saved data field, not a literal

a7 is **structurally #1's pattern** — save → list → drill-down → display — with the detail
rendering an embed instead of text:

- A **`Video` data type** (collection, `single-writer`, new) with `{ title: text, url: text }` —
  `url` holds the embed link, using the **external-URL-in-`text`** path ratified in DQ-16 (not a
  `blob`: the video lives on its third-party host, only the link is owned).
- **a7 fans out** into `do-data` (save a video: title + url), `read` (list/pick saved videos), and
  the **display of the selected video** — `read` (the app reads the saved `url` and renders it),
  realized by a **data-bound player component**. The embed's own playback controls are the
  open-bottom player's, not framework surface (the DQ-17 reconciliation carries over).
- The player component's realization is **`componentType: "open"`** (terminal) — no video-player
  primitive exists in the closed set, so it takes the same open-realization disposition as
  `c-timer`, binding the `Video` data type. (An Inlay ref is the alternative; promotion to a closed
  `video-player` primitive awaits demonstrated reuse, per DQ-7.)

So a7's classification is **`do-data` + `read`** (saved data), superseding the earlier-today
`show` + `do-ui` reading, which assumed a fixed literal embed.

### DQ-17 — SCOPED (kept, not reverted): `external-media` is the *static-embed* carrier

The `external-media` content-node added under DQ-17 is **retained by user decision**, but its role
is now precise: it is the carrier for a **static / fixed-literal** external embed (e.g. a baked-in
about-page intro video) — `src` is an inert literal. **#3's a7 does *not* use it** (a7 is
data-bound). The construct is therefore **currently un-exercised by the slate** — a deliberate
exception to accrete-from-examples, kept because the fixed-embed case is plausible and the node is
cheap; the first static-embed example will exercise it.

### OQ4 — two-case resolution

Embedding external media resolves into **two** shapes, by whether the source is static or owned:

1. **Static / fixed embed** → an **`external-media` content-node** (literal `src` + `mediaKind`),
   composed on a `show` component. (DQ-17's construct; awaits a demonstrating example.)
2. **Saved / data-bound media** → a **`text` url field** on a data type (the source, DQ-16
   pattern) **+ a data-bound player component** realized by `componentType: "open"` / Inlay (the
   display). This is #3's a7.

No new closed-top surface beyond what DQ-16/DQ-17 already added; the data-bound case is entirely
existing constructs (data type + `text` field + open realization + drill-down).

### To apply

`schema/v0.md` — annotate the `external-media` content-node as the *static-literal* carrier and
note the data-bound external-media path (url field + open-realization player component); no shape
change (external-media stays). `notes/open-questions.md` — rewrite the OQ4 resolution as the
two-case answer. `notes/decisions-queue.md` — mark **DQ-18 promoted**; add a scoping note to DQ-17
(kept, static-only, #3 uses the data-bound path). `notes/wizard-flow.md` — brief note that
data-bound external media is a normal data-bound component (T6 + T12-open), distinct from the
`external-media` content-block (static). `examples/apps/03-*.md` — co-spec extension recorded;
status → a7 authorable, round-2 completion run next. `examples/queue.md` — #3 row + *Next up*.
`notes/coverage-matrix.md` — entered when #3 reaches `complete` after the a7 run.

## 2026-06-04 — #5's existing-lexicon binding (DQ-19) and the no-data `do-ui` input (DQ-20) resolved

Example #5 (Bluesky feed viewer) blocked its first run on two Reds — how a `source:
"existing-lexicon"` data type carries its fields and stays a self-contained AppSpec
(**DQ-19**, load-bearing), and how the no-data handle-picker `do-ui` is realized plus how its
value reaches the read it drives (**DQ-20**). Both ratified here; #5 is unblocked.

### DQ-19 — RESOLVED: existing-lexicon fields are a **declared projection, accreted by component binding**

An existing-lexicon data type stays a self-contained AppSpec by **separating what is
consulted from what is persisted**:

- **At adopt time** (the data-modeling sub-flow for an existing-lexicon `read`): the type carries
  `source: "existing-lexicon"` and `lexicon: { nsid }` (NSID-only; see the drift note). The published lexicon is
  **consulted live** from the registry — purely as an **authoring-time field-picker source**. **No
  `fields[]` is authored up front** (T9's "author fields" is deferred for the existing-lexicon
  case — the user owns none of the shape, so there is nothing to author).
- **At component realization** (T12): when a component binds the existing-lexicon type, the user
  picks *which* fields it shows, from a picker populated by that consulted lexicon. Each picked
  field is **snapshotted into the data type's `fields[]`** at that moment, as a v0 closed-set
  field type. `fields[]` is therefore the **union of fields the app's components actually bind** —
  assembled as a byproduct of authoring, requiring no foreknowledge of "the subset the app uses."
- **The emitted AppSpec persists only the projected snapshot** (the bound subset; the
  binding is NSID-only — see the drift note), never the whole external schema and never a live NSID reference. Consumers /
  validators / the trace UI need no network — **self-containedness holds for everyone
  downstream**. The registry lookup is an authoring-time dependency only (unavoidable, and fine,
  when adopting external data).

This is queue-option 3 (thin projection) refined with option 2's version handle and a mechanism that
answers "how does anyone know the subset before components exist?" — they don't; it falls out of
authoring. It rejects option 1 (NSID-reference-only — breaks self-containedness, the property the
aggregator moat is bet on, `decisions.md` 2026-05-16) and option 4 (defer — would defeat #5, the
isolating example chosen to *force* this).

**Field-type-expressiveness deferred by construction.** A real lexicon (`app.bsky.feed.post`)
carries unions, facets, blob embeds beyond v0's closed field-type set. The projection sidesteps
this: you can only bind fields you can express (the picker offers lexicon fields, the snapshot is
v0-typed), so constructs no component touches are simply never projected. The closed field-type
set therefore does **not** grow speculatively here. If a future component genuinely needs to bind
an un-expressible construct, *that real binding* — in a later example — is what forces the
field-type-set question, not #5.

**Drift** is bounded by ATProto's own contract, not an invented pin (verified against
`atproto.com/specs/lexicon`, 2026-06-04): a lexicon has **no content version** — only `lexicon: 1`,
the *language* version (`lexicon: 1`, identical across all lexicons and uninformative, so **not
carried** — the binding is **NSID-only**). The **NSID is the shape contract** — evolution
within it must be backwards-compatible (new fields optional; non-optional never removed; types never
change; fields never renamed), and a breaking change requires a **new NSID** (V2/V3 convention). So
the projected required fields (`text`/`createdAt`) cannot break under `app.bsky.feed.post`. A content
**CID** (integrity) is the right *future* additive handle once the lexicon-resolution RFC (#3074)
ships — but ATProto has not itself finalized version pinning (the RFC says so explicitly), so none is
invented here. (Corrects an earlier in-session date-stamp `version`, which implied a precision
ATProto does not provide.)

### DQ-20 — RESOLVED: the handle-picker is `open`-terminal; the parameter→read wiring is app-level

**(a) Realization.** The no-data `do-ui` handle-picker is realized as **`componentType: "open"`,
accepted as terminal** — the ratified open-as-terminal disposition (the #3 `c-timer` pattern,
2026-06-01). No fake primitive is minted for a handle input on first sighting; it feeds the
community→closed-top promotion pathway. `form`-with-no-data was rejected (every other `form`
derives its fields from a bound data type; a no-data form has no field-derivation source and would
stretch `form`'s meaning); an `inlay` ref was rejected (the co-spec names no Inlay picker
component, so the AT-URI would be invented — against no-invention). The accept-as-terminal call is
the user's per component, made here for `c-handle-picker`.

**(b) Parameter→read wiring.** How the picker's submitted handle reaches the feed `read` it
parameterizes stays **app-level wiring, per the meta-pattern** (`decisions.md` 2026-05-24,
"behavior is declared by reference; its logic is implementation"). **No new schema edge** for
"this `do-ui` input parameterizes that `read`." The two requirements (`r1` `do-ui`, `r2` `read`)
and their components are recorded; the dependency that the read is driven by the picker's value is
implementation behind the spec, like a timer's countdown. This keeps the schema from growing an
input→read edge on the first sighting; if search/filter inputs recur in #6/#9 and the invisibility
of the dependency proves costly, a modeled edge can be added additively then.

### What this resolves

- **DQ-19 / DQ-20** — promoted from `decisions-queue.md`.
- **#5's data layer** — `dt-post.fields[]` is now authorable (a projection accreted by `c-feed`'s
  binding); `c-feed` and `c-handle-picker` realizations and the feed view are unblocked. #5 can
  run to a self-contained `.appspec.json` and `complete`.
- **No new OQ** — DQ-19 was a new schema-shape question (not an existing OQ); DQ-20 a flow-step +
  meta-pattern application. OQ-flow-2 (field-type list) is *touched but not extended*: lexicon
  constructs may force growth in a future example, not now.
- **Generalizes** to **#6** (appview aggregation over published lexicons) and **#9** (read-appview
  + appview compose) — the read/social half of the slate now has its existing-lexicon binding
  model.

### To apply

`schema/v0.md` — keep `dataTypes[].lexicon` as `{ nsid }` (NSID-only — no version field); document
`fields[]` for `source: "existing-lexicon"` as a **declared projection accreted by component binding**
(consulted live at authoring, snapshot persisted, drift bounded by the NSID contract);
note the self-containedness reconciliation
and the by-construction field-type deferral; refresh the Coverage-vs-templates paragraph (T9
deferred for existing-lexicon; T12 grows `fields[]`). `notes/wizard-flow.md` — add a 2026-06-04
update banner; note T9's field-authoring is deferred for existing-lexicon; extend **T12** so a
component binding an existing-lexicon type picks its fields from the consulted lexicon and
snapshots them to the type's `fields[]`; record the handle-picker as an `open`-terminal instance
and the parameter→read wiring as app-level; touch OQ-flow-2 (field-type growth deferred, not
forced). `notes/open-questions.md` — no resolution to record (no existing OQ maps); leave as-is.
`notes/decisions-queue.md` — mark **DQ-19 / DQ-20 promoted**. `examples/apps/05-*.md` — record the
two rulings + the agreed `c-feed` field projection; status → ready for the completion run.
`examples/queue.md` — #5 row + *Next up* (Reds ratified; completion run next). `README.md` —
re-date, refresh status. `notes/coverage-matrix.md` — entered when #5 reaches `complete` after the
run.

## 2026-06-07 — #5 revisited: component grouping (T15) and the parameter edge (revises DQ-20b)

Re-opened #5's `r1`/`r2` relationship (the handle-picker `do-ui` and the feed `read`). Two coupled
defects surfaced, both traceable to one missing piece of the model: **the flow had no
component-formation step.** T12 realizes a component that already exists; T3.5 sets requirement
granularity — but nothing decided how requirements **group into components**. #5's two components
(`c-handle-picker`, `c-feed`) were therefore not derived from any principle; they fell out of a silent
default of **one component per requirement**. That silent default is the root cause.

### Issue 1 — RESOLVED: the consumer-cardinality criterion, made explicit as step **T15**

Whether a `do-ui` input and the `read` it drives are **one component or two** is now decided by a named
criterion, surfaced to the user (no longer silent):

- **Single consumer + no independent purpose → one integrated component (default).** When the input's
  value has exactly one consumer and the input has no purpose of its own, the input **is the
  parameter-entry affordance of its consumer** — the way you enter a parameter for that read, like a
  form's submit field is part of the form. One component binds both requirements
  (`bindings.requirementIds: [input, read]`).
- **Multiple consumers, or independent purpose, or reuse → two separate components.** The boundary is
  real; the input is its own component, and its value reaches the read via the parameter edge (Issue 2).

The user may **override** either default (e.g. choose two for reuse even at single-consumer). This is
made first-class as new flow step **T15 — group requirements into components**, run after a view's
requirements are defined and before T12 realizes them. The default is one-component-per-requirement;
the interesting case (a `do-ui` input feeding a `read`) surfaces the one-vs-two choice with the
criterion as the pre-set default.

### Issue 2 — RESOLVED: generalize drill-down (`opensView`) into the parameter edge (`parameterizes`)

DQ-20(b) had left the input-to-read tie as **"app-level wiring, no schema edge"** — justified by analogy
to #3's timer (internal logic the app just displays). That analogy **fails for the two-component case**:
the timer's countdown is *internal* to one component, whereas a picker feeding a *separate* read makes
the app actively route one component's output into another's input — a tie that **crosses a component
boundary** and is genuine app structure, not implementation.

Crucially, the model **already** edges a structurally identical act: **drill-down** (`opensView`) — a
collection's item-selection **opens + parameterizes** a detail view. Drill-down is just the special case
where the UI act is "select an item" and the parameter is the item's identity; the handle-picker is the
general case where the UI act is "supply a value" and the parameter is that value. The model was being
inconsistent with itself — edging item-selection but declaring the identical input-selection invisible.

**Resolution:** generalize `opensView` into a **parameter edge, `parameterizes`** — a component's output
parameterizes the read named on it. Two species, discriminated by the target id's namespace:

- **View target = drill-down** (the original `opensView` semantics): a collection's item-selection opens
  and parameterizes that detail view. Navigation happens.
- **Read-component target = in-place parameterized read** (new): a `do-ui` input feeds a sibling read
  that stays on screen. No navigation.

Navigation is **derived** from the target's kind (view navigates; component stays in place), not stored —
consistent with the model's derive-don't-store habit (`origin`, render). No `targetKind` discriminator;
additive if the trace UI later wants one. The field is **renamed `opensView` → `parameterizes`**
throughout (schema, flow, and the three existing drill-downs in #1/#2/#3 migrate mechanically). This
**supersedes DQ-20(b)** for the two-component case; DQ-20(a) (the `open`-terminal realization of a
standalone no-data `do-ui` input) stands.

The two issues are one lever: **consumer cardinality decides both** the grouping (T15) and whether the
tie is internal (one component, no edge) or modeled structure (two components, a `parameterizes` edge).

### #5 itself — re-authored to ONE integrated component (option (a))

Under the ratified default, #5's picker has a single consumer and no independent purpose, so #5
**collapses to one integrated component** binding both `r1` and `r2` (`componentType: "open"`, since an
input-atop-a-list is a compound the closed set has no primitive for — `c-feed`'s derived `list` render
is given up as the cost of integration). The `parameterizes` edge is therefore **not exercised by #5** —
it ships documented-but-unexercised (like `external-media`), tracked as coverage debt for **#6** (whose
search/filter inputs are the expected first genuine multi-consumer / separate-component case). Chosen
over keeping #5 two-component-for-coverage because one component is the faithful model for *this* app.

### What this resolves / opens

- **Issue 1 / Issue 2** — resolved here; no new Red.
- **DQ-20(b)** — revised (superseded for the two-component case); DQ-20(a) stands.
- **No new OQ.** The compound-render question (should an input-atop-list eventually become a `search-list`
  closed primitive?) is a future *coverage* question, not an open decision — flagged, not opened.
- **Coverage debt:** the `parameterizes` component-target species (in-place input→read) is unexercised
  until #6.

### To apply

`schema/v0.md` — rename `opensView` → `parameterizes` (generalized: view or read-component target,
navigation derived); note the consumer-cardinality grouping on `bindings.requirementIds`; T15 in the
linkage check; update the #1 illustrative instance. **Done.** `notes/wizard-flow.md` — add **T15**
(component grouping); **generalize T11** into the parameter edge (two species); revise the T12 no-data
`do-ui` note and the 2026-06-04 banner clause (c); update the mermaid. **Done.**
`notes/open-questions.md` — no existing OQ maps; leave as-is. `examples/apps/05-*.appspec.json` +
`05-*.md` — re-author to one integrated component; update completion-run notes. `examples/apps/0{1,2,3}-*`
— mechanical `opensView` → `parameterizes` rename (JSON + narrative). `examples/queue.md` — #5 row + a
coverage-debt note for the parameter edge. `README.md` — re-date, refresh status.
`notes/coverage-matrix.md` — update #5's entry (1 component; `componentType:"list"` no longer #5's;
parameter-edge species un-exercised).

## 2026-06-08 — #6 appview cluster: aggregation marker, place identity, method threading, parameterizes species (DQ-21..24)

First run of #6 (public reviews board) blocked on four entangled Reds — the **appview cluster**.
All four ratified together (in session). #6 is the slate's isolating example for
**owned-and-aggregated (appview) data over open membership** — contrast #2 (client-side merge,
fixed set) and #5 (read-appview of *someone else's* appview, owning nothing).

### DQ-21 — The appview aggregation marker is PER-QUERY (on the method), not per-data-type

An appview is **read-side infrastructure** — a server-side service that indexes records from many
repos and answers aggregate queries. It is **orthogonal to write/ownership topology**
(`single-writer` / `multi-writer-merge`), which describes who can write a *logical record*. The
per-data-type `topology` field was conflating the two.

Resolution: **owned appview aggregation lives on the method.** A `methods[]` entry gains
`served: "appview"` (the query is answered by a server-side cross-repo aggregation). **`Review.topology
= "single-writer"`** — each author owns their review in their own repo; nobody co-edits it. The A7
`appview` axis is ticked by the **presence of an appview-served method**, not a type's topology value.

Consequence: **`"appview"` is removed from the `dataTypes[].topology` enum** (→ `single-writer |
multi-writer-merge | read-appview`). `read-appview` **stays** — it is a distinct *external-read
provenance* value (#5: a data type read from someone else's appview), not owned aggregation; the two
do not share a home.

Rejected: per-data-type `topology:"appview"` (conflates ownership with aggregation; names no query;
leaves identity homeless); app-level marker (re-introduces the app-level topology field DQ-8/DQ-12
deliberately dropped; two mechanisms for one axis).

Payoff: shrinks DQ-22 (no review-*record* merge identity — reviews are single-writer / per-record)
and gives DQ-23 a home (the marker sits where the query's I/O is declared).

### DQ-22 — A place is OWNED data (`Place`), referenced cross-repo; no system-id

`Review.place` needs a shared identity so two users' reviews of the same café group under one place.
Resolution: **an owned `Place` data type** (`single-writer`, `source: new`); `Review.place` is a
**`reference → Place`** that may point at a `Place` record in **another user's repo** — an ordinary
ATProto AT-URI strong reference. This is the slate's **first cross-repo reference**; no schema change
is needed (ATProto refs are repo-agnostic), but the `reference` note now records that a target may
live in another repo.

**No system-id.** system-id exists for *merge* topology (collaborators co-editing one logical record).
A `Place` is created once and *referenced*, never co-edited — so a plain cross-repo reference
suffices. (This corrects the queue's option-1 framing, which assumed system-id.)

The **duplicate-place problem** (A and B independently create "Blue Bottle" → two `Place` records,
reviews split) is handled by **search-before-create** app-UX — realized, not hand-waved, as the DQ-24
**component-target** `parameterizes` (place-search → in-place results). This matches how every real
review site canonicalizes, and is the same family as #9's media-identity question.

Chosen over an external canonical id (option 2): owned `Place` hits the intended `card:multi-datatype`
(a place view binds Place + Review) and `card:req-fanin`, is natural ATProto, and sets up DQ-24's
drill-down — whereas an external id needs an identity authority the co-spec doesn't name and forfeits
`card:multi-datatype`. Content-keyed identity (option 3) stays rejected (subtractive-identity
ratification, 2026-05-30). Out-of-scope (option 4) under-describes user-visible data shape (the DQ-10
objection).

### DQ-23 — Method threading (P7 RESOLVED): component binds the method; query input declared + parameterizes

P7 (how a declared method's output threads the chain) resolves on its first concrete exercise:

**(a) Output threading — the component binds the METHOD.** A `read` of aggregated/derived data binds
the method (`bindings.methodIds`), not just the output data type; the render derives from the method's
declared `returns` (`list of Review`). This keeps the appview thread visible/traceable — a
`Review`-only binding can't say *which* reviews or *how aggregated* (the same `Review` type also backs
"my reviews"). Binding the method subsumes the output type. Chosen over component-binds-output-type
(threading goes implicit). New binding target **`methodIds`** on `components[].bindings`.

**(b) Query input — BOTH a method input slot AND the `parameterizes` edge** (they answer different
questions). The inherited `QueryMethod` had no query-input slot (output only — a real shape gap). Fix:
**`input?: {dataTypeId}` now applies to queries too** (it already existed for procedures). So
`getReviewsForPlace` self-describes: `kind: query`, `input: {dataTypeId: dt-place}`, `returns:
{dataTypeId: dt-review, list: true}`. The **runtime value** (which place) rides the **`parameterizes`
edge** (DQ-24). Static signature vs. data flow — not competing.

**P7 / OQ5 alignment:** a method declares I/O **shape**; the aggregation **engine** (the cross-repo
merge) stays out-of-scope implementation (meta-pattern, 2026-05-24). OQ5's threading sub-question is
now answered (component-binds-method); the engine-location sub-question (first-party vs. community
computed component) stays open for #9's recommendation case.

### DQ-24 — Both `parameterizes` species, via a co-spec extension for the place-selection affordance

The Definition establishes the reviews read is *parameterized by a place* but under-specifies the
**selection affordance** — product intent the agent may not invent. Resolution: a **co-spec extension**
(authored by the user, recorded in `06-reviews-board.md`) names it, and #6 exercises **both**
`parameterizes` species:

- **Read path = drill-down (view-target):** a browsable place list (`getPlaces`, appview-served) →
  place-detail view; selecting a place `parameterizes` the detail view holding the reviews read.
- **Write path = search-before-create (component-target):** a place-search `do-ui` input
  `parameterizes` an in-place place-results read — the #5 debt species, now first genuinely exercised.
  **This is required, not optional:** owned-`Place` identity (DQ-22) only works with dedup, and dedup
  *is* search-before-create.

Coverage correction: owned-`Place` makes the *read* path a drill-down, which is **already covered**
(#1/#2) — so the genuinely-unexercised **component-target** species is cleared by the *write* path's
search input, not the read path. #6 thus exercises both species without contrivance (both fall out of
owned-`Place`). A "my reviews" view + review-card reuse (`view:multi`, `card:component-reuse`) are
**not** folded in — left as separate coverage debt rather than crammed.

### To apply

- `schema/v0.md` — **DONE:** `methods[].served?:"appview"`; `input` applies to queries;
  `bindings.methodIds?`; remove `"appview"` from `dataTypes[].topology`; cross-repo `reference` note;
  P7 marked resolved; flow-template appendix updated.
- `notes/wizard-flow.md` — **DONE:** T13 drops the `appview` option; new **T16** authors an appview
  query method (input + returns + `served:"appview"`) and the method binding; T11/T15 already carry
  both `parameterizes` species (#6 exercises both); mermaid updated.
- `notes/open-questions.md` — **DONE:** OQ5 threading sub-question resolved (component-binds-method;
  engine still open for #9).
- `examples/apps/06-reviews-board.md` — **DONE:** co-spec extension authored into the Definition;
  status updated (cluster ratified; completion run runnable).
- `notes/decisions-queue.md` — DQ-21..24 marked `promoted → 2026-06-08`.
- `examples/queue.md` + `README.md` — #6 row + *Next up* (completion run runnable); re-date.

## 2026-06-13 — #9 media identity (DQ-25): hybrid owned `Media` + an `external-id` field kind, authority-agnostic

**Context.** #9 (media ratings + recommendations, the capstone) needs a shared identity for "the same
movie/album/book" so two users' ratings converge — recommendations are only as good as that
convergence. The co-spec left media identity parked (DQ-25): owned `Media` records (the #6 `Place`
cousin) vs. an external-catalog id vs. system-id vs. defer. Owned-only fragments on popular titles
(degrading the capstone's headline feature); pure-external loses queryable display metadata and forces
one strained authority across three kinds (movie/music/book); system-id was already rejected for the
*referenced-not-co-edited* case (DQ-22); defer fails the "user-visible data shape" bar (DQ-10/DQ-22).

**Resolution — RESOLVED, two parts.**

### Part 1 — an agreed co-spec extension grounds the direction (the DQ-24 precedent)

Rather than the run inventing intent, the user + session co-specified the **rate flow** (in
`examples/apps/09-media-ratings.md`): it opens with a **media-kind picker** (movie / music / book),
then a **per-kind external-catalog lookup** (movie → **TMDB**, book → **ISBN**, music →
**MusicBrainz**); the selected work yields `(kind, title, externalId)`. The app **creates-or-finds** an
owned `Media { kind, title, externalId }` keyed by `externalId`; `Rating.media` references it. Making
`kind` explicit up front **dissolves the "one authority across three kinds" objection** — the hardest
part of DQ-25 — and the catalog **lookup is implementation** (meta-pattern); only the id *shape* is
data. This also **resolves DQ-29** (the media-selection affordance: rate-flow = kind-picker → catalog
search; read-flow = search over owned `Media` → media-detail **drill-down**, `parameterizes`
view-target) and **fixes DQ-28's output type** (`getRecommendations` returns `list of Media`, owned).

### Part 2 — the identity model: **hybrid**, with a new `external-id` field kind, authority-agnostic

- **Hybrid (not owned-only, not external-only).** `Media` is **owned** (carries `kind`, `title` for
  display and is queryable) **and** carries an **`externalId`** that is the convergence key. Records
  citing the same catalog id reconcile; media without one degrades to owned-record identity. This is
  the deliberate, conscious crossing of the **canonical-aggregator moat** (moat #4) — identity is
  **federated to existing authorities**, not minted by a first-party registry.
- **`externalId` is a new closed-set field kind `external-id`** (not plain `text`). It marks a
  canonical external reference **structurally** — unlike the DQ-16 text-URL case, which carried no such
  mark (that tradeoff is resolved the *other* way here, because identity convergence is load-bearing
  for recommendations, where a URL was merely a display link). The stored value is an
  `{authority, value}` pair; an appview groups by equal pairs.
- **Authority-agnostic framework (DQ-25(b)).** The schema names **no** specific catalog. The field
  carries an optional open-bottom **`authorities?: [string]`** constraint list (like enum `values` /
  blob `accept`); #9's co-spec supplies `["tmdb","isbn","musicbrainz"]`. Which authority is valid for a
  given record (movie→tmdb, etc., routed by the sibling `kind` enum) is **app-level validation**
  (meta-pattern), not a schema constraint.

**Closed out:** the **system-id** option (DQ-22's referenced-vs-co-edited reasoning) and the
**pure-defer** option (user-visible data shape) are rejected, recorded for completeness.

**What this sets.** The cross-repo entity-identity model for **"rate/annotate a shared external
cultural entity"** apps: an owned record federating identity to an external catalog via a structural
`external-id`, the framework staying authority-agnostic. Generalizes beyond #9's three kinds.

### To apply

- `schema/v0.md` — **DONE:** `external-id` added to the `fields[].type` closed set + lexicon mapping
  (`→ object {authority, value}`); new optional `authorities?: [string]` (open-bottom, framework names
  none); the structural-mark vs. plain-`text` note (DQ-16 tradeoff resolved the other way).
- `examples/apps/09-media-ratings.md` — **DONE:** *Agreed co-spec extension* authored; status note +
  Resume bullets reflect DQ-25 direction, DQ-29 resolved, DQ-28 output fixed.
- `notes/decisions-queue.md` — DQ-25 marked `promoted → 2026-06-13`; DQ-29 `RESOLVED`; DQ-28 narrowed
  to multi-input signature; DQ-26/DQ-27 still open.
- `notes/wizard-flow.md` — **TODO (next):** T9 offers `external-id` (with the `authorities` sub-flow);
  T9-media/identity routing note. *(Pending — propagate before wrap-up so flow does not lag schema.)*
- `notes/open-questions.md` — the canonical-aggregator-moat note: media-identity sliver resolved
  (federated + authority-agnostic); broader moat stance unchanged. *(Update at wrap-up.)*
- `examples/queue.md` + `README.md` — #9 row reflects DQ-25/29 settled, DQ-26/27/28 open; re-date at
  wrap-up.

## 2026-06-13 — #9 computed recommendations (DQ-26, OQ5 CLOSED): `served:"computed"` marker + engine location on the method

**Context.** #9's r4 ("see recommendations") is realized by a computed method `getRecommendations` —
the slate's first **computed derivation** (collaborative filtering over aggregated ratings + the
follow graph), as opposed to #6's **aggregation** (`getReviewsForPlace`, which only collects existing
records). Threading was already settled (DQ-23: the component binds the method), but two
computed-specific questions blocked authoring, and this is **OQ5's named test case** — its
engine-location answer feeds #7's overload-split (DQ-1).

**Resolution — RESOLVED, two parts. Closes OQ5.**

### (a) A new `served:"computed"` marker — derivation, distinct from aggregation

`served` now admits **`"appview" | "computed"`**. `appview` (DQ-21) marks a server-side cross-repo
**aggregation** (collect/merge existing records); `computed` (new) marks a server-side **derivation**
(values present in no source record — recommendations, rankings, digests). The methods construct
exists to make exactly this distinction visible; `computed` is the **computed parallel to DQ-21's
aggregation marker**. **Only `served:"appview"` ticks the `topology:appview` coverage axis** — a
`computed` method does not, so #9's recommendation method does not mis-tick or conflate the two
server-side kinds. The line is clean: *aggregation collects/merges, computation derives*. Cost: one
closed-top `served` growth, on first sighting of a computed derivation.

### (b) Engine location modeled on the *method*, not the display component — community-capable

The recommendation engine may be **first-party** (default) or a **community computed component**
(`origin:"community-template"` + `provenance`). The structural wrinkle — `origin`/`provenance` had
lived on **components** (UI realizations, DQ-7), but the engine is a **method's logic** — is resolved
by **lifting `origin`/`provenance` onto computed `methods[]`** (optional; omitted ⇒ first-party; same
`provenance` shape `{templateNsid, version, params}` as components). The engine **is** the method's
logic, so provenance's honest home is the method; the display component (`c-recommendations`) stays a
normal first-party UI read that binds the method. This mirrors how DQ-23 broadened methods to carry an
input. The **algorithm itself stays implementation** (meta-pattern) — provenance records *where the
engine came from*, not *what it does*.

#9 is authored with the **community computed component** path (the moat-#4 extensibility story the
capstone exists to demonstrate; the canonical "match my interests with similar users" engine is a
naturally shareable artifact), exercising `origin:"community-template"` on the computed method. This is
the engine-location data point #7's DQ-1 was waiting on.

**Tensions noted at ratification (accepted):** (1) introducing community-template machinery in the
capstone slightly softens #7's isolation of it — accepted because the queue explicitly sequences #9's
engine-location resolution to *feed* DQ-1, so deciding it here is intended; (2) lifting
`origin`/`provenance` to methods is a real (small) schema move on first sighting — accepted as the
honest structural home.

**What this sets.** The model for every **computed-derivation** app (recommendations, rankings,
digests): a `served:"computed"` method whose engine is first-party or a sourced community computed
component, provenance on the method. Closes OQ5 (where computed logic lives + how the spec marks it).

### To apply

- `schema/v0.md` — **DONE:** `served?: "appview" | "computed"` (+ the aggregation-vs-derivation line and
  the axis-tick rule); `methods[].origin?` + `methods[].provenance?` added (engine location; provenance
  on the method); KEY/OQ5 note marked CLOSED.
- `notes/decisions-queue.md` — DQ-26 marked `promoted → 2026-06-13`.
- `notes/wizard-flow.md` — **TODO (next):** T16 authors `served:"computed"` for a derivation and the
  `origin`/`provenance` engine-location sub-flow (first-party vs. community computed component).
  *(Pending — propagate before wrap-up so flow does not lag schema.)*
- `notes/open-questions.md` — **TODO (wrap-up):** **OQ5 CLOSED** (engine location resolved: first-party
  default | community computed component, provenance on the method); keep the line for history.
- `examples/apps/09-media-ratings.md` — **TODO (wrap-up):** Resume bullets — DQ-26 resolved; the
  recommendation method authored as `served:"computed"`, community engine.
- `examples/queue.md` + `README.md` — #9 row reflects DQ-26 settled (DQ-27 + DQ-28 multi-input still
  open); re-date at wrap-up.

## 2026-06-13 — #9 follow list (DQ-27): LIVE read-appview; OQ6 seed-into-owned deferred to #8

**Context.** #9's r3 reads "the list of people I follow," and a2 says it is "pre-seeded from my Bluesky
follows" — ambiguous between a **live read** of `app.bsky.graph.follow` (#5's model, owns nothing) and
a **seed-into-owned editable collection** (a new ingestion/data-origin disposition #5 never covered,
OQ6's `external-sync` family). The disposition changes `dt-follow`'s `source`/`topology` and whether a
second owned type exists.

**Resolution — LIVE read.** The user re-specified the intent as **live use of the current follows**
(setting aside the "editable copy" reading). `dt-follow` is therefore `source: existing-lexicon`
(`app.bsky.graph.follow`), `topology: read-appview`, projection `subject` (DID, `text`, required) — the
exact #5/DQ-19 model, **now fully Green**, no new machinery. "Pre-seeded" is read as "the app uses your
follows as the recommendation cohort," a live default.

**OQ6 stays deferred to #8.** The seed-into-owned / data-origin (A8) facet — and its OQ7 re-sync-timing
tail — is **not** modeled here; #8 (IRL-interests calendar) is the purpose-built isolated test case for
it (slate isolation-ladder discipline; the opposite sequencing from DQ-26, where the queue explicitly
routed #9's answer to feed #7). #9 thus reaches a self-contained AppSpec without waiting on #8.
Should a future example need a curatable cohort, the seed-into-owned construct lands in #8 and #9 could
be revisited to compose it (as #5 was re-authored after #6 generalized `parameterizes`) — so the
live-read call forfeits nothing permanently.

**What this sets.** Confirms `read-appview` (live, owns-nothing) composes unchanged into the capstone's
mixed-topology setting; keeps the data-origin facet a single isolated question for #8.

### To apply

- `schema/v0.md` — **no change** (reuses #5's ratified `read-appview` + existing-lexicon projection).
- `notes/decisions-queue.md` — DQ-27 marked `promoted → 2026-06-13` (resolved LIVE; OQ6 → #8).
- `notes/open-questions.md` — **TODO (wrap-up):** OQ6 stays OPEN, narrowed to #8; note #9 took the
  live-read branch (did not exercise seeding).
- `examples/apps/09-media-ratings.md` — **TODO (wrap-up):** Resume — `dt-follow` Green (live read);
  DQ-27 resolved; no owned `Person` type.
- `examples/queue.md` + `README.md` — #9 row: DQ-25/26/27/29 settled; **only DQ-28 (multi-input
  signature) remains**; re-date at wrap-up.

## 2026-06-13 — #9 multi-input computed method (DQ-28): a `derivesFrom?: [dataTypeId]` corpus slot, distinct from `input`

**Context.** `getRecommendations` is computed from **two** data dependencies — the follow list
(`dt-follow`) and the followed users' aggregated ratings (`dt-rating`). But `methods[].input?` is a
**single** `{dataTypeId}` (DQ-23 added exactly one, for #6's single-place query). The first computed
method with more than one data dependency had no signature shape; it sets the model for every
join/cross-reference/digest endpoint.

**Resolution — a new `derivesFrom?: [dataTypeId]` slot on computed methods.** The reframing that
settles it: DQ-23 gave `input` a precise meaning — the **per-call parameter the caller supplies**
(runtime value rides a `parameterizes` edge). `getRecommendations` is "for me": the follow list and
ratings are **not user-selected per-call parameters** — they are the **data corpus the engine derives
over**, both derived from the ambient current user. So `getRecommendations` has **no `input`** and a
multi-type corpus. Cramming the corpus into a broadened `inputs?: []` would mislabel it as caller
parameters and overload DQ-23's distinction. Instead, computed methods gain a sibling:

- **`derivesFrom?: [dataTypeId]`** — the dataType ids a `served:"computed"` derivation reads over.
  `getRecommendations.derivesFrom = ["dt-follow","dt-rating"]`; its `input` is absent.

Properties: **(1)** `input?` keeps DQ-23's parameter meaning intact (absent here, correctly). **(2)**
The dependency is **visible** — the spec shows #9's read-appview + appview → computed architecture (the
capstone's headline structure), defeating the "hide it as ambient engine context" option's invisibility
cost. **(3)** It is a **pure static declaration** — the corpus is read server-side by the engine (access
is implementation, meta-pattern), so it needs **no `parameterizes` edge**, which stays the
one-producer→one-consumer UI case (avoiding the edge option's multiplicity overload). **(4)** Pairs
semantically with `served:"computed"` (a derivation *derives from* its sources).

**Rejected:** broadening `input` to a list (conflates parameter and corpus — the lighter option,
declined in favor of the honest factoring, since `getRecommendations` exposes that they are different
things); the implicit-engine-context option (loses dependency visibility); the per-input
`parameterizes` edges option (overloads the edge with a multiplicity it was not designed for, and
pushes static signature onto edges — against DQ-23).

**What this sets.** The model for multi-dependency computed/derived endpoints: a static
`derivesFrom` corpus declaration, orthogonal to the `input` parameter, server-side access as
implementation. With DQ-28 settled, #9's computation layer is fully authorable.

### To apply

- `schema/v0.md` — **DONE:** `methods[].derivesFrom?: [string]` added (corpus, distinct from `input`;
  static declaration, no edge; pairs with `served:"computed"`).
- `notes/decisions-queue.md` — DQ-28 marked `promoted → 2026-06-13` (DQ-25..29 all now resolved).
- `notes/wizard-flow.md` — **DONE (this session):** T16 authors `derivesFrom` for a multi-corpus
  computed method (alongside `served:"computed"` + `origin`/`provenance`); T9 offers `external-id`.
- `examples/apps/09-media-ratings.md` + `examples/queue.md` + `README.md` — updated by the completion
  run + wrap-up.

## 2026-06-14 — #8 heterogeneous calendar display (DQ-31): a component-level union render over a closed member set, not a flattened discriminator (B) or a type interface (C)

**Context.** #8's calendar must show several *different kinds* of dated item — Event, Deadline,
TicketRelease, Todo, … — as **one date-sorted surface**. The kinds genuinely **diverge** (a Todo has a
done-state, a TicketRelease a purchase link, an Event a venue), so a single flattened type loses
per-kind structure; but the developer **cannot enumerate every kind upfront** ("any other thing you'd
put on a calendar… etc."), so the set is **open-ended in spirit**. This is the divergent-shapes-and-
open-ended quadrant. It also reframes the example: #8 is not "a calendar for interest X" but **a general
calendar, organized by user-defined interests** — the dated items are generic calendar primitives.

**The forcing principle.** In a declarative, lexicon-grounded framework you **cannot have both**
richly-typed per-kind fields **and** an unbounded set of kinds the developer never declared — not
without runtime user-authored schemas (end-users minting lexicons), which is off-philosophy and far out
of v0 scope. ATProto itself is built the other way: a lexicon enumerates its fields, a union enumerates
its members — **closed and developer-defined**. So **closure is the deliberate price of typed fields.**
Open-endedness is real but belongs to a *different layer*: it is satisfied by the **interest taxonomy**
(an open-ended, untyped tag set — already an enum-with-`other`) plus a **generic catch-all member**, not
by unbounded typed kinds.

**Resolution — option (a), a display-time heterogeneous union, scoped to a component-level render.** The
dated-item kinds are modeled as **distinct data types** (each richly typed), and the calendar is a
component that renders a **closed union of those member types as one list, keyed on a shared facet**
(`date`). An optional union binding on the component:

- **`components[].bindings.union?: { memberTypeIds: [string], renderBy: string }`** — `memberTypeIds`
  is the **closed member set** (the data types merged into the surface; enumerated, includes the
  catch-all); `renderBy` is the **shared facet** every member exposes (e.g. `date`) that the merged list
  is ordered/keyed on (validation: `renderBy` must name a compatibly-typed field present on *every*
  member).

Properties: **(1)** Distinct from `bindings.dataTypeIds` ("several types as separate inputs") — the
`union` sub-object unmistakably means "merge these into one shared-facet list." **(2)** The closed member
set is `memberTypeIds`; each kind keeps its own typed fields. **(3)** Open-endedness has two homes,
neither needing unbounded typed kinds: the **open interest tags**, and a **generic catch-all member** (a
`Note`/`CustomItem` carrying only the shared fields) that absorbs the unforeseen — the same `other`
relief valve the interest enum already has, lifted to the kind level. **(4)** This is a **display-time**
union over several of the user's *own* single-writer collections — **neither `served:"appview"`
aggregation (no cross-repo) nor `served:"computed"` derivation (no new values)**; it is the third,
distinct heterogeneous-display capability. The closest ATProto analog is a *list whose element type is a
union* (a heterogeneous feed), composed client-side since every member collection is the same repo's.

**Rejected.** **(b) one `DatedItem` + `kind` enum** — declined because the kinds genuinely diverge in
fields; collapsing them forces every per-kind field to be optional-on-all or to not exist (lossy
flattening). Stays the fallback only if a future calendar's kinds prove structurally uniform. **(c) a
shared base / type interface** — declined on two grounds: it has **no ATProto counterpart** (lexicons
have no inheritance/interfaces — it would be the model's first construct with nothing to compile down
to), and it is **strictly heavier than (a)** since the calendar still binds several types and merges
them — (c) sits *on top of* the same union render it claims to replace, adding an *intensional* contract
where ATProto is *extensional* and closed.

**What this sets.** The model for every "one surface over several kinds of thing, unified by a common
field" app (calendars, activity feeds, mixed timelines): a closed, developer-declared union of
richly-typed members rendered by a shared facet, with open-endedness pushed to the tag layer + a
catch-all member. This lands the long-parked `union` concept — but as a **component-level render**, not
by promoting the inherited field-level `union` type into the field-type set (the field-level union stays
parked; #8 does not force it). A **named, reusable top-level `unions[]` construct is deferred** until a
reuse example forces it (block-on-Red): #8 needs only one calendar's union, so it lives on the component.

### To apply

- `schema/v0.md` — **DONE:** `components[].bindings.union?: { memberTypeIds: [string], renderBy: string }`
  added (heterogeneous-union render; `renderBy`-on-every-member validation; explicitly *not* an
  appview/computed method, and *not* the field-level `union` type; catch-all-member pattern + deferred
  top-level `unions[]` noted).
- `notes/wizard-flow.md` — **DONE:** T12 gains the **heterogeneous-union render** path (T6 attaches the
  member types; T12 sets `bindings.union {memberTypeIds, renderBy}` and offers the catch-all member).
- `notes/decisions-queue.md` — DQ-31 marked `promoted → 2026-06-14`.
- `notes/coverage-matrix.md` — a new `display:union` (heterogeneous render) axis-value, **entered when
  #8 reaches `complete`** (not yet — see below).
- `examples/apps/08-interests-calendar.md` + `examples/queue.md` + `README.md` — updated by #8's resumed
  run + wrap-up. **#8 stays `blocked`:** DQ-31 fixed the dated-item type shape (unblocking the member
  types + the calendar component), but **DQ-30** (data-origin facet on those types — the headline driver,
  absorbing #9's DQ-27) and **DQ-32** (customizable UI) still need rulings before `complete`. DQ-30 next.

## 2026-06-14 — #8 data origin / seed-into-owned (DQ-30, OQ6 / A8): a per-type `origin` sub-object naming an external seed source; manual is the unmarked default

**Co-spec extension (agreed, the DQ-24/DQ-29 precedent).** #8 was manual-only as first co-specified —
and manual data forces no new construct. To let #8 actually exercise its headline axis, the co-spec is
extended with **one non-manual origin**: a user can **subscribe an interest to an external source** that
**seeds upcoming events into their owned `Event` collection as editable items**, sitting **alongside
manually-added events** (mixed origin, one collection) and editable/deletable like any owned record. In
scope: the **origin declaration** only. Out of scope (guardrail): the fetch/parse/match logic
(implementation, meta-pattern); refresh / re-sync / dedup-on-edit / notifications (**OQ7** — modeled as a
one-time seed); the **AI-generated** and **community** origins (still parked — one new origin, not all).

**The reframe.** OQ6's spectrum is manual / external-sync / generated / community — but its two *endpoints
are already modeled*: **manual-owned** = `source:"new"` + hand-authored records (every prior data app —
no origin mark; the **unmarked default**), and **live-external** = `source:"existing-lexicon"` +
`topology:"read-appview"` (#5/#9, read-only, not owned). What OQ6 actually left open is the **middle** —
origins materialized into an *owned, editable* collection from a non-manual source: **seeded** (this
ruling), and future **generated** / **community**.

**Resolution — a per-type structured `origin` sub-object.** A new optional facet on the data type:

- **`dataTypes[].origin?: { kind: "seeded", source: { name: string, ref?: string } }`** — **absent ⇒
  manual/authored** (the unmarked default). Present ⇒ a non-manual origin materialized into this owned,
  editable collection. `kind:"seeded"` is the one non-manual value v0 models; `source.name` is the
  declared external source, `source.ref` an opaque pointer (URI/feed/NSID — ATProto or not). Meaningful
  **only on owned types** (`source:"new"`); the type keeps its T13 topology (single-writer for #8).

**Placement — why a structured per-type sub-object, not the raw options.** Decided against the concrete
mixed-origin `Event` case: **(per-type bare enum)** breaks twice — it can't be true of a *mixed* (seeded
+ manual) collection without absurdly splitting into two identical types, and a bare enum **can't name
the source** a seed fundamentally needs. **(per-record field)** handles mixed origin but is incomplete
alone (a record mark doesn't declare *which source* the type subscribes to) and pays per-record surface
for a need — re-sync dedup — we've scoped to **OQ7**; deferred. **(top-level ingestion construct)** had
the right instinct (only it can carry the source *reference*), but a whole new top-level construct is
heavier than #8 forces. The **synthesis**: take the per-type option's placement but upgrade it from a
bare enum to a **structured sub-object** so it carries the source reference — and keep it **off the top
level**, exactly the DQ-31 discipline (we scoped the union to a component sub-object and deferred the
top-level `unions[]` until reuse forces it; #8 has one source seeding one type, no reuse).

Properties: **(1)** Mixed origin works with **no per-record mark** — the sub-object declares "this owned
editable type is *also* seeded from S"; manual adds are always allowed on an owned type; per-record
provenance is deferred to OQ7 (only re-sync dedup would need it). **(2)** **Manual = absent** matches the
unmarked-default reframe — the "manual is the absence of a construct, asymmetric" objection *dissolves*
because manual genuinely *is* the default. **(3)** Clean **symmetry with `read-appview`**: same external
source, differing only in *materialized-and-editable* (`origin:seeded`) vs *live-and-read-only*
(`read-appview`). **(4)** Future origins (`"generated"`, `"community"`) are **open-bottom** — each awaits
its own forcing example, not added speculatively.

**Rejected.** Per-type bare enum (breaks on mixed origin; can't name the source); a per-record origin
field *now* (incomplete alone; its only real need — re-sync dedup — is OQ7-deferred); a top-level
source/ingestion construct *now* (heavier than #8 forces; deferred until a reuse example, per DQ-31).

**What this sets.** The model for any app whose owned records come from a non-manual source materialized
into an editable collection: a declared per-type `origin` naming the source, sync logic as implementation,
re-sync as OQ7. **A8 (data origin) becomes a real coverage axis** (values: `manual` default, `seeded`).
**OQ6 advanced** — the facet now exists with `manual` + `seeded`; `generated`/`community` remain future
open-bottom values, the re-sync tail stays OQ7. **DQ-27 discharged** — the seed-into-owned construct #9
deferred here now exists; #9 stays `complete` on its live-read branch and may optionally adopt it later.

### To apply

- `schema/v0.md` — **DONE:** `dataTypes[].origin?: { kind:"seeded", source:{ name, ref? } }` added
  (absent ⇒ manual default; owned-types only; distinct from `source`/`topology`; mixed-origin needs no
  per-record mark; future values + top-level construct + per-record provenance all deferred/noted).
- `notes/wizard-flow.md` — **DONE:** new step **T17** declares an owned type's record origin (manual
  default vs. seeded-from-source); T13 queues it when the co-spec names a non-manual source.
- `notes/decisions-queue.md` — DQ-30 marked `promoted → 2026-06-14`.
- `notes/open-questions.md` — **DONE:** OQ6 advanced (facet established; `manual`+`seeded`;
  `generated`/`community` future; re-sync → OQ7; DQ-27 discharged).
- `notes/coverage-matrix.md` — **A8 (data origin)** becomes a real axis (`manual` / `seeded`),
  **entered when #8 reaches `complete`** (not yet — DQ-32 remains).
- `examples/apps/08-interests-calendar.md` — **DONE:** the agreed co-spec extension recorded.
- `examples/queue.md` + `README.md` — #8 now gated **only on DQ-32**; updated by #8's resumed run +
  wrap-up.

## 2026-06-14 — #8 customizable UI / settings (DQ-32): settings are ordinary single-writer singleton data — no construct; #8 authors a small `Settings` singleton

**Context.** #8's co-spec says "a calendar that can be **customized**." DQ-32 asked whether that forces a
model construct. The word is ambiguous — ephemeral view state (collapse a section, week-vs-month, gone on
reload) vs. persisted preferences (a remembered default view) — and the user could not recall the
original intent. So the question was re-posed as the framework question: *should* the framework have a
settings/preferences construct, or does the existing workflow already cover it?

**Resolution — no settings construct; settings = ordinary single-writer SINGLETON owned data.** A
preferences record is fully expressible today, with no new primitive: `cardinality:"singleton"` (already
in the schema), `topology:"single-writer"` (per-user, own repo), scalar/enum/boolean fields, edited by a
`form` and read by other components. The existing flow authors it end-to-end: requirement → data type →
component. Adding a bespoke "Settings" primitive would over-model — the same don't-add-until-forced
discipline applied to DQ-31's top-level union and DQ-30's ingestion construct; here *nothing* forces a
construct because settings are already expressible.

**The config-consumption boundary.** The one thing that *feels* special about settings — they configure
OTHER components rather than being displayed — sits on the **meta-pattern boundary** the framework
already holds: a component reading a value and adjusting its own behavior is *implementation*
(behavior-by-reference, out of declarative scope), and where a setting actually *drives* a read (e.g.
"show only events for these interests"), the existing **`parameterizes`** edge covers it. No new edge.

**#8 takes the persisted reading.** Two readings of "customizable," neither needing a construct: ephemeral
(out of declarative scope, app-level UI) vs. persisted (a singleton `Settings` type). #8 authors a small
single-writer singleton `Settings` type (e.g. `{ defaultView: enum, visibleInterests: … }`) through the
ordinary flow — giving "customizable" a concrete, honest home and **landing the first
`cardinality:"singleton"` exercise in the slate** (all 13 emitted data types to date are `collection`;
singleton was in the schema but unexercised). Coverage value, not scope creep — and it *confirms* the
ruling by showing settings need no special handling.

**What this sets.** Settings/preferences are ordinary singleton single-writer data everywhere — themes,
default views, notification prefs — never a bespoke construct. Confirms the meta-pattern boundary for
config-consumption (a setting configuring a component = implementation / existing `parameterizes`).
Exercises `cardinality:"singleton"` for the first time. **With DQ-30, DQ-31, DQ-32 all ratified, #8 has no
open Red** — ready to resume the interview to `complete`.

### To apply

- `schema/v0.md` — **no structural change** (settings already expressible); **DONE:** light annotation on
  `cardinality:"singleton"` noting the canonical settings/preferences case (DQ-32).
- `notes/wizard-flow.md` — **DONE:** NB at T12 — a persisted-customization requirement routes through the
  ordinary do-data flow (singleton + single-writer + form); config-consumption is meta-pattern /
  `parameterizes`, not a new construct.
- `notes/decisions-queue.md` — DQ-32 marked `promoted → 2026-06-14`.
- `notes/coverage-matrix.md` — **`cardinality:"singleton"`** entered (first exercise) **when #8 reaches
  `complete`**; add a data-cardinality value if the matrix does not yet track it.
- `examples/apps/08-interests-calendar.md` — **DONE:** DQ-32 resolution + the `Settings` singleton
  recorded; Resume — **no Reds remain**, #8 ready to resume the run.
- `examples/queue.md` + `README.md` — #8 unblocked (all three Reds ratified); resume the interview;
  updated by the run + wrap-up.

## 2026-06-16 — #7 overload split (DQ-1): NARROW #7 — drop the now-covered cardinality cramming; keep only the genuinely-uncovered axes plus its community-template provenance job

**Context.** DQ-1 (the one decision known-pending before any run) asked whether #7 (habit tracker) should
stay one rich app, split in two, or narrow — the question deliberately parked until #9 ran, to settle it
against *real* coverage rather than a guess. #7 as drafted stacked four cardinality values
(`card:req-fanin`, `card:req-fanout`, `card:component-reuse`) **plus** community-template provenance on one
app — the contrived-cramming the isolation ladder exists to prevent. Its own resolution criterion: confirm
#9's actual cardinality coverage first; if #9 (and the slate) already cover req-fanin/req-fanout/
component-reuse, #7 narrows to its committed-combo job; if not, it keeps them.

**The coverage now in hand (the criterion, evaluated).**
- `origin:community-template + card:req-fanin` — the **committed combo** #7 was meant to drive — is
  **already covered by #9** (`m-get-recommendations` carries `origin:"community-template"` + `provenance`;
  `c-media-detail` fans in). The coverage matrix marks the combo `[x]` against #9.
- `card:req-fanout` — **covered by #8** (r3 → five per-kind add-forms).
- `card:component-reuse` — **still uncovered.** The matrix is explicit: #9 *considered but does not*
  exercise it (its two drill-downs are multi-edge-to-one-view, not one component in multiple views).
- `view:multi` — **still uncovered** (distinct from the drill-down `view:multi-nav` #1/#3/#6 cover).

**Resolution — NARROW #7 (the user's call, 2026-06-16).** Because #8/#9 already cover req-fanin,
req-fanout, *and* the committed combo, the cramming worry dissolves: #7 no longer needs to manufacture
those cardinalities. It is re-scoped to **only what is genuinely uncovered and which nobody else hits** —
`card:component-reuse` + `view:multi` (a header/nav component reused across a habits-overview view and a
per-habit view) — **plus its core job**: community-template **provenance on a *display component*** (the
streak-calendar template, distinct from #9's provenance on a *method/engine*) and the **A3 question**
(does the schema capture the template *definition*, or only the resolved instance + provenance — NSID +
version + params?). Split was rejected as overkill (it would add a tenth app for cardinalities now
covered); keep-as-one was rejected as the cramming the ladder warns against.

**Scope of this ruling.** DQ-1 settles only #7's **scope** — *which* axes it carries. It does **not**
resolve the **A3 modeling question** (template-definition vs. resolved-instance + provenance), which stays
an open BLOCK the narrowed run is expected to surface as a Red and queue. Block-on-Red on A3 is the
anticipated, valid outcome of the #7 run; the engine-location half of A3 was already resolved by #9/DQ-26
(origin/provenance on the method), but the *display-component template* half — captured definition vs.
instance — is still open.

### To apply

- `notes/decisions-queue.md` — DQ-1 marked `promoted → 2026-06-16`.
- `examples/apps/07-habit-tracker.md` — **DONE here:** target coverage narrowed (drop req-fanin/
  req-fanout cramming; keep `card:component-reuse` + `view:multi` + community-template provenance + the A3
  question); overload flag resolved to *narrowed* with the rationale; the agreed (narrowed) co-spec is now
  the brief for the run.
- `examples/queue.md` + `README.md` — #7 **ungated** (DQ-1 ratified); *Next up* set to "run #7 (narrowed),
  expect a Red on A3"; updated by the run + wrap-up.
- `notes/coverage-matrix.md` — no change now; #7's narrowed axes (`card:component-reuse`, `view:multi`,
  component provenance) enter the ledger when #7 reaches `complete`.
- Schema/flow — **no change**: DQ-1 is a coverage-discipline/scope decision, not a schema or flow change.

## 2026-06-16 — Community-template DISPLAY component (DQ-33): NSID-thin resolved-instance + provenance (no inlined definition); a local display derivation (streak) is component-internal, no method — closes the A3 open question

**Context.** #7's `c-streak-calendar` is a community-contributed display template the app instantiates with
params (the moat-#4 commons of shareable app components). DQ-33 — the last open half of the **A3 axis open
question** (`coverage-matrix.md`: "does the schema describe the *template definition* itself, or only the
resolved instance plus provenance?") — asked what the AppSpec stores about such a component. The
*engine-location* half (for a computed **method**) was already settled by #9/DQ-26 (origin/provenance on
the method); this is the **display-component** half #9 never exercised. An entangled sub-question rode
along: a "streak" is a derived count over the user's own `CheckIn`s — where does that computation live?

**Resolution (1/2) — component provenance is NSID-thin resolved-instance + provenance; the template
definition is NOT inlined.** A `community-template` display component stores its **template ref +
`origin:"community-template"` + `provenance:{templateNsid, version, params}`** (the slots already in v0,
lines ~444-447) and **nothing more** — the template's *definition* (its parameter schema / structure) is
resolved from the NSID at authoring/build, never embedded in the document. This is the **DQ-19 parallel**
made general: existing-lexicon bindings are NSID-only (store the NSID, snapshot only the bound projection,
resolve live at authoring; drift bounded by the NSID's compatible-only-evolution contract), and DQ-7 holds
an `inlayComponentRef` opaque with render-not-derived. A community display template gets the same stance.
Rejected: **inlining the template definition** (bloats every instance with a foreign artifact the app
doesn't own, duplicates/drifts from the published original — the exact problem DQ-19 avoided, and needs a
template-definition sub-schema v0 lacks) and the **pinned-snapshot hybrid** (a new snapshot shape, only
partial self-containment — not worth the construct when the NSID contract already bounds drift). **Honest
cost accepted:** the document is not *render*-self-contained — a consumer resolves the NSID to know what
the streak-calendar shows — exactly the bounded tension DQ-5/DQ-7/DQ-19 already accepted; "self-contained"
means the app's own meaning is complete, not that every referenced commons artifact is inlined.

**Resolution (2/2) — a local display derivation is component-internal; no method, `served` unset.** A
streak is a value derived over the user's **own single-writer `CheckIn`s**, present in no source record.
It is **not** modeled as stored data, **not** a declared `methods[]` node, and gets **no `served`
marker**. The streak-calendar is an ordinary `read` component that **binds `dt-checkin`** (+ `dt-habit`)
and derives the streak **internally for display** — and that derivation is **implementation, declared by
reference** (the meta-pattern, `decisions.md` 2026-05-24: a component's internal behavior — a timer's
countdown, a calculator's math — is out of declarative scope). This is consistent with **DQ-26**, which
reserved `served:"computed"` for *server-side, cross-repo* derivations with a declared engine and noted "a
purely local computed field leaves `served` unset"; a single-user count over one's own repo is exactly
that local case. Rejected: a `served:"computed"` method bound by the component (invents a method the
co-spec never names and stretches the `computed` marker — forged for cross-repo/aggregation — onto a local
count). **This decouples the two halves:** the derivation is *not* special-because-it's-a-template — **any**
read component may derive a display value from its bound data; the streak-calendar merely also happens to
be a community template. So DQ-33's two questions resolve as **one move**, not a method node plus a
provenance shape.

**What this sets.** The model for **every community-template DISPLAY component** across the commons:
NSID-thin (ref + provenance), definition resolved not inlined — the same NSID-only stance as lexicons
(DQ-19) and Inlay components (DQ-7). And the general rule that a **local, single-user display derivation
over bound data is component-internal implementation** (no data type, no method, `served` unset) — the
display-side complement to DQ-26's server-side `served:"computed"`. The line: *aggregation collects across
repos, computation derives server-side and is declared; a local read deriving from its own bound data is
just rendering.* Closes the **A3 open question** in full (engine half #9/DQ-26 + display half here).

### To apply

- `schema/v0.md` — **DONE:** annotate the `components[].provenance`/`origin` slots (lines ~444-447) that
  the community-template **display** shape is **resolved-instance + provenance, NSID-thin (definition
  resolved not inlined; DQ-33)** — the DQ-19 parallel; no new structure (slots already present). Add an NB
  that a local display derivation over bound data carries **no method / `served` unset** (component-internal,
  meta-pattern) — distinct from the method-side `served:"computed"` (DQ-26).
- `notes/wizard-flow.md` — **DONE:** at **T12**, a `community-template` realization (an `inlayComponentRef`
  to a community template) records ref + `provenance` only (NSID-thin, DQ-19 parallel — definition resolved
  at authoring, not stored); and an NB that a `read` component deriving a local display value over its bound
  data (a streak) needs no method node (component-internal, `served` unset; meta-pattern), distinct from
  T16's `served:"computed"`.
- `notes/coverage-matrix.md` — **DONE:** the **A3 open question** note marked **RESOLVED 2026-06-16
  (DQ-33)** — schema stores resolved instance + provenance, not the template definition (both halves now
  closed). `origin:community-template` on a **display** component enters #7's row when it reaches `complete`.
- `notes/decisions-queue.md` — DQ-33 marked `promoted → 2026-06-16`.
- `examples/apps/07-habit-tracker.md` + `examples/queue.md` — #7 unblocked; resume the run to lay
  `c-streak-calendar` (ref + provenance, binds `dt-checkin`/`dt-habit`, streak derived internally), fill
  `v-per-habit`, drive to `complete`, enter coverage.

**Completion outcome (2026-06-16).** #7 reached `complete` with the blocked branch laid down as ruled —
two `community-template` display instances (`c-streak-calendar` all-habits + `c-streak-calendar-one`
per-habit), NSID-thin provenance, streak component-internal. **Coverage correction (user-ratified
same day):** the per-habit view was first modeled with *no navigation* (to claim `view:multi`) and a
static `scope:"single-habit"` param — but a per-habit view must identify *which* habit, and the only
coherent mechanism is the **`parameterizes` view-target** selection (`c-habit-list` → `v-per-habit`),
which is **`view:multi-nav` (drill-down)**, already covered. So #7's genuine new coverage is
**`card:component-reuse`** (the reused `c-header`) + **`origin:community-template` on a display
component** (this DQ-33 ruling); **`view:multi` was NOT exercised** and returns to debt (alongside
chrome `view:multi-nav` and `origin:inlay`). The lesson: a "two views, no nav" claim is only honest
when the second view is genuinely self-identifying — a parameterized detail view is a drill-down, not
`view:multi`.

## 2026-06-21 — `view:multi` is a legal terminal state (DQ-34); origin collapses to `{first-party, inlay}` (DQ-35) — `community-template` + component `provenance` dropped; DQ-33 superseded; DQ-26 deferred

**Context.** Co-speccing a coverage-debt app (#10, an audience-split profile) to cover the two still-open
display axes `view:multi` (multiple views, no nav) and `origin:inlay` surfaced two framework questions
the run would block on. They were settled up-front (rather than mid-run) so #10 runs Green:
- **DQ-34** — is `view:multi` (≥2 views with no navigation modeled between them) a legal *terminal* spec
  state, or must every multi-view app carry a nav species?
- **DQ-35** — what actually distinguishes `origin:inlay` from `origin:community-template`? Both are
  realized by the **same** `inlayComponentRef` slot (DQ-7), and the investigation found no real
  discriminator between them.

**Resolution — DQ-34: `view:multi` is a legal terminal state; no new construct.** An app may declare
two-or-more views with no edge between them and be a complete, self-contained AppSpec. Navigation is an
*optional* overlay (drill-down via `parameterizes`, or chrome — DQ-24/DQ-6/DQ-7), not a completeness
requirement. The honesty guardrail from #7 stands and is the only catch: a second view that must
identify *which* entity it is about is **not** no-nav — it is a parameterized drill-down (`view:multi-nav`).
So `view:multi` is honest only when each view is self-standing (e.g. an audience split — owner-view vs.
visitor-view of the same profile — selected by *viewer identity*, not by an in-app selection edge).

**Resolution — DQ-35: collapse origin to `{first-party, inlay}` (+ static `contentNodes`); drop
`community-template` and component `provenance` entirely.** The `inlay` vs `community-template` split was
a phantom: DQ-7 hung **two** origin values on the **one** open-register realization (`inlayComponentRef`)
with no basis for splitting them, and DQ-33 (2026-06-16) then invented `provenance{templateNsid, version,
params}` to prop up the second value. A "community template" *is* an Inlay component referenced by AT-URI;
there was never a third category. Grounding the check in the existing wizard confirmed there is no
`origin` enum and no template-params concept to inherit — and even if there were, the wizard's scoping is
not a constraint on this redesign (see [[ground-concepts-in-existing-wizard]]). So:
- `components[].origin ∈ { "first-party", "inlay" }`, **derived** from the realization
  (`componentType ⇒ first-party`; `inlayComponentRef ⇒ inlay`). Still stored for the A3 axis.
- `components[].provenance` is **removed**. The open register is just an AT-URI; nothing to track.

**The real answer to "how do community members create and use components" (DQ-7 already settled it).**
There are exactly **two registers**, which is option (c) — both — from the question that prompted this:
(1) an **open community register** — author an Inlay component, reference it by `inlayComponentRef`
(permissionless, immediately usable; the generator fetches + deserializes + binds); and (2) a **curated
framework register** — `componentType`, closed-top, render derived — with a **promotion pathway** (a
broadly-useful community Inlay component graduates into a closed-top primitive). No third "component
template" shape is needed (option (d) rejected) — keeping the generator tractable: it resolves exactly
`componentType` and `inlayComponentRef`. The two-register model and promotion pathway stand unchanged;
only the spurious second *origin value* and the *provenance* slot are removed.

**DQ-33 superseded.** Its provenance half (NSID-thin resolved-instance + `provenance`) is **retracted** —
#7's streak-calendars become plain `origin:inlay`, no provenance. Its **other half stands**, orthogonal
to the collapse: a **local, single-user display derivation over a component's own bound data** (a streak
count over the user's `CheckIn`s) is **component-internal** — not stored data, not a `methods[]` node,
`served` unset (implementation, meta-pattern; the display-side complement to DQ-26's server-side
`served:"computed"`). #7 re-ticks `origin:inlay` (on a display component) instead of
`origin:community-template`; `card:component-reuse` and the streak-internal rule are unaffected.

**DQ-26 deferred for separate review (NOT folded into this collapse).** DQ-26 (2026-06-13) lifted the
`origin`/`provenance` vocabulary onto a *computed method* (#9's recommendation engine,
`origin:"community-template"` + `provenance` on the method). Methods are a **different resolution
problem**: there is no Inlay open-register for server-side logic, so "how does the generator run a
community-submitted engine?" is genuinely open and cannot be answered by the component collapse. The
method's `origin`/`provenance` are **left untouched but flagged DEFERRED** pending that review — note the
naming tension this collapse creates (the method still references a `community-template` origin value the
*component* axis no longer has; DQ-26's review must reconcile or rename it).

### To apply

- `schema/v0.md` — component `origin` enum → `"inlay" | "first-party"`; **remove** `components[].provenance`
  (keep the NB that a local display derivation is component-internal, `served` unset). Add a
  DEFERRED-FOR-REVIEW note on the *method* `origin`/`provenance` (DQ-26).
- `notes/wizard-flow.md` — T12 records only the two registers (drop the community-template/provenance
  recording branch; keep the local-derivation NB). Flag T16's method engine-location as DEFERRED (DQ-26).
- `notes/coverage-matrix.md` — A3 drops `origin:community-template`; #7 re-ticks `origin:inlay`; the #9
  method-origin tick + the `community-template + req-fanin` committed combo are flagged PENDING DQ-26;
  cross-cutting "component provenance" removed.
- `notes/open-questions.md` — A3/OQ5 references updated: display half resolved by the collapse
  (`origin:inlay`, no provenance); the method-engine half is DQ-26, deferred.
- `examples/apps/07-habit-tracker.md` — reframe `c-streak-calendar`/`c-streak-calendar-one` to plain
  `origin:inlay` (no provenance); coverage re-recorded as `origin:inlay`; streak stays component-internal.
- `examples/queue.md` — #7 row updated (covers `origin:inlay`); coverage debt now `view:multi` + chrome
  `view:multi-nav`; add #10 (`view:multi`).
- `notes/decisions-queue.md` — DQ-33 marked `superseded → 2026-06-21`; DQ-34 + DQ-35 recorded as ratified.

## 2026-06-22 — DQ-26 re-resolved: a computed engine is a **callable service**, referenced by DID (`servedBy`), not a fetched "community template"; method `origin`/`provenance` dropped; generation always yields a runnable app

**Context.** The DQ-35 collapse (2026-06-21) deferred DQ-26's part (b) — the method engine-location. The
re-review reframed it from first principles. The original `origin:"community-template"` + `provenance`
model was a **wrong analogy**: it copied the **Inlay model** (fetch an artifact and run it locally), which
works for a component (a component record is just data the renderer executes) but **cannot** work for an
engine (an engine is running code; you can't fetch-and-run arbitrary code, and an NSID identifies only a
*contract*, not a runnable artifact). The right analogy is the **appview**: a `served` method is already
not executed in the document — the app *calls out to a service* to satisfy it. So a community engine is the
same situation, and ATProto already has the native pattern for third-party server-side logic — **a service
addressed by DID** (feed generators, labelers, appviews): resolve the DID → service endpoint, call a
declared XRPC method against it.

**Resolution — a computed (or aggregation) method is *served by a service*; the reference is a DID.**
- **Drop `methods[].origin` and `methods[].provenance` entirely.** `origin` on a method was pure
  redundancy (a boolean restatement of "is the engine external?"), and `provenance{templateNsid, version,
  params}` was the same phantom machinery DQ-35 deleted on components (`params` = the rejected template-
  params idea; `version` = redundant given NSID compatible-only evolution, DQ-19).
- **Add `methods[].servedBy?: <DID>`** — the DID of an external ATProto service that serves this method.
  Absent ⇒ the app's **own appview/engine** (first-party; the algorithm is implementation, meta-pattern).
  Present ⇒ a **referenced** external service: the generated app resolves the DID to its service endpoint
  and calls `{endpoint}/xrpc/{method-nsid}` with the declared `input`, getting the declared `returns`. The
  **DID is the provenance** — it resolves live (drift bounded by DID resolution + the NSID contract, the
  DQ-19 stance). No separate provenance object; no stored `origin` field (its old value is derivable from
  `servedBy` presence and isn't worth a denormalized slot — unlike components, kept for the A3 axis).
- **`served` stays the orthogonal kind-marker** (`appview` aggregation vs `computed` derivation).
  `servedBy` is *where* it runs; `served` is *what kind* it is. The location axis applies to any served
  method (third-party appviews exist); the slate exercises only the computed case (#9).

**`servedBy` is DID-only — a plain URL is NOT a `servedBy` value.** A bare URL endpoint/microservice is
**deployment config behind a `first-party` engine**, not declarative content:
- If it's **your own** endpoint/microservice → the app *supplies* the engine; that it runs as a separate
  service at some URL is implementation/deploy (meta-pattern). Declare `served` + the I/O shape, set no
  `servedBy`, wire the URL at deploy. A URL in the document would hard-code an environment-specific host
  (dev/prod), unverifiable and non-portable — the opposite of declared meaning.
- If it's a **third party's non-ATProto SaaS API** → from the spec's view it's still your integration
  (you chose it, hold the key, wrote the glue; the user sees first-party behavior) = `first-party`.
- A **DID** earns first-class in-spec status precisely because it is **portable** (survives host moves),
  **verifiable** (cryptographically anchored identity, not "whoever answers at this hostname"), and backed
  by a **published lexicon contract** others can discover and reuse (the moat-#4 sharing story). A URL has
  none of these. (Deferred, separate axis if ever needed: declaring third-party *data egress* for a
  privacy/trace UI — that would be its own facet, NOT a loosening of `servedBy` into `DID | URL`, which
  would void the DID guarantees.)

**Builder-experience stances (ratified, to bind the generator + flow).** A declarative, no-AI framework
cannot invent a novel algorithm — but everything *around* it must be free, and the builder must never be
handed a non-working app:
1. **Generation always yields a runnable app.** Every computed method gets a **runnable default** — a
   framework-supplied engine, or a clearly-marked stub returning empty/sample data — so the generated app
   runs immediately. A custom engine is an *enhancement swapped in later*, **never a prerequisite** to a
   working app.
2. **The referenced-engine pick is the foregrounded path.** Choosing an existing published engine
   (`servedBy:<DID>`) is a no-code selection, exactly like picking an Inlay component — this and the
   framework-supplied engines cover the common cases with **zero post-generation steps**.
3. **Custom = one value + only-the-algorithm.** When a builder wants their own logic (the only path with an
   inherent step), the framework **scaffolds the service stub** with the declared `input`/`returns`
   contract pre-wired (server + routing + deploy target generated), leaving a single TODO for the algorithm
   body; the app exposes **one** endpoint config value to point at it. Deployed as a **DID** service it
   becomes `servedBy:<DID>` — portable and even publishable for others (the promotion pathway, now for
   engines); deployed as a plain URL it stays first-party deploy config.

**What this sets.** The model for **every** server-side engine across the framework: a *callable service*
(the appview/feed-generator pattern), referenced by **DID** when external, first-party (own appview/engine,
location = deploy) otherwise — never a fetched template. OQ5's engine-location half is **re-closed** on this
basis. Supersedes DQ-26's 2026-06-13 part (b) (`origin`/`provenance` on the method); part (a)
(`served:"computed"` as the derivation marker, distinct from `appview`, does not tick `topology:appview`)
**stands unchanged**.

### To apply

- `schema/v0.md` — method block: **remove** `origin` + `provenance`; **add** `servedBy?:<DID>`; keep
  `served`; NB that `servedBy` is DID-only (URLs are first-party deploy config) and that every computed
  method must have a runnable default.
- `notes/wizard-flow.md` — **T16** engine-location step: replace the community-template/provenance branch
  with the `servedBy`/referenced model + the foregrounded-pick + runnable-default stances.
- `notes/coverage-matrix.md` — resolve the PENDING-DQ-26 flags: A3 drops the method `community-template`
  line (methods aren't components); #9 ledger row + the committed combo reframed to **referenced engine
  (`servedBy`)**; the `served:"computed"` note updated.
- `notes/open-questions.md` — OQ5: 2026-06-22 RESOLVED update (callable-service/`servedBy` model; OQ5
  re-closed).
- `notes/decisions-queue.md` — DQ-26 part (b) status → **re-resolved 2026-06-22** (the `servedBy` model).
- `examples/apps/09-media-ratings.md` + `examples/queue.md` — reframe #9's `m-get-recommendations` to
  `served:"computed"` + `servedBy:<engine service DID>`; clear the PENDING-DQ-26 flags.
- `README.md` — resume surface: DQ-26 no longer deferred (re-resolved 2026-06-22); add changelog entry.

## 2026-06-22 — DQ-36: view *audience* (owner vs visitor) is implied by topology + the meta-pattern, not a declared construct

**Context.** #10 (audience-split profile) renders an owner-view (editable) and a visitor-view (read-only)
of one profile, selected by *viewer identity* — the case that forces `view:multi` (DQ-34). Drafting its
co-spec surfaced a question that would otherwise block its run: **how does the spec express that `v-owner`
is for the owner and `v-public` is for everyone else?** Settled up-front (the #10 pre-clear) so the run is
fully Green.

**Resolution — no new construct; audience is derived.** A view's audience is **not** a declared field. It
falls out of what the model already carries:
- `dt-profile` is **single-writer** — by definition only the owner can write to their own repo, so a
  `do-data` write component (`c-profile-edit`) is **inherently owner-only**; a visitor cannot write to
  someone else's profile. The framework already knows this from topology.
- Therefore a view that contains an owner-only **write affordance** *is* the owner's view; a **read-only**
  view is the public one. The split is implied by the components a view holds + their requirement actor /
  the data's topology — not authored.
- The runtime actually routing the right view to the right viewer (showing the edit view to the
  authenticated owner) is render/UX — the **meta-pattern** ("behavior is declared by reference; the
  runtime supplies it"), exactly like a widget's internal behavior.

So `view:multi` audience-split apps need **zero** new schema: two views, no nav edge (DQ-34), the owner-vs-
public distinction implied by topology. Rejected: a per-view `audience`/`visibility` marker — redundant
with what single-writer topology + requirement-actor already imply, and a top-level field the model
doesn't need (DQ-31 discipline).

**Scope boundary (honest).** This holds when the views differ only by **write affordances** over shared,
publicly-readable data — exactly #10. It does **not** cover owner-only *readable* private fields
(field-level read visibility); that is a separate, still-open question no current app forces. #10
deliberately avoids it (both views show the same public profile data).

**What this sets.** The general rule: **view audience is emergent, not declared** — read/write capability
already lives in topology + requirement classification, and which audience sees which view is runtime UX.
A declared visibility construct is reserved for the unforced private-read case, if an app ever needs it.

### To apply

- `schema/v0.md` — NB on `views[]`: audience (owner vs visitor) is implied by topology + meta-pattern, not
  a field; ≥2 views may carry no nav (`view:multi`, DQ-34).
- `notes/wizard-flow.md` — T10 NB: the ≥2-views nav auto-default (menu) is **declinable** (nav is optional,
  DQ-34); an audience-split `view:multi` app draws no chrome and declares no audience marker (DQ-36).
- `examples/apps/10-audience-split-profile.md` — drop the anticipated-Red flag; record DQ-36 as resolved;
  #10 now runs fully Green.

## 2026-06-23 — Chrome nav config is a per-subtype discriminated shape on the nav component (DQ-37)

Fills the **deferred chrome-config slot under P4** — the one hole DQ-6 (2026-05-27) left open when it
settled *where* chrome nav lives ("a nav component binding the view graph via `bindings.viewIds`,
realized by `componentType "menu"`/… via T12") but punted the *internal config* "until a chrome-nav
example runs." Example **#11** (multi-page personal site) is that example: its Green prefix built (three
`show` pages → three `contentNodes[]` components → three views + a `c-nav` with Green `bindings.viewIds`),
then blocked at `c-nav`'s realization because the menu's labels / order / landing view / `navControlType`
vocabulary had no settled shape. DQ-37 ratifies that shape. It does **not** reopen DQ-6/P4 — it completes it.

**The shape: per-subtype, discriminated by `navControlType`, on the nav component (Option D).** A single
*uniform* record (the rejected Option B) fits a **menu** but forces forward-back and direct through the
menu's shape — and they don't fit: forward-back is a *sequence* (needs page order + next/prev button text,
not a labeled destination list), and direct links are *edges* (from→to, plural — a flat destination list
has no source). So `navControlType` is the **discriminator** and the remaining fields **branch** on it.
This maps one-to-one onto T10's walk-through (ask the kind first, then that kind's sub-choices), and the
`menu` branch *is* Option B — so D loses nothing B offered for menus.

- **`navControlType`** — closed set **`menu | forward-back | direct`** (the inherited `navType`, carried
  over **unchanged**; stays closed-top per DQ-6 — look-and-feel is realization, not new nav *kinds*).
- **menu** — `items: [{ viewId, label? }]` (array order = render order; `label` optional → **derived from
  the view's `name`** when omitted) · `landingViewId?` (default: first item) · `menuVisibleOn?` (which views
  show the menu; default: all).
- **forward-back** — `pageOrder: [viewId, …]` (the sequence; landing = `pageOrder[0]` unless `landingViewId`
  overrides) · `prevLabel?` / `nextLabel?` (button text).
- **direct** — `links: [{ fromViewId, toViewId, label? }]` (a set of *fixed* view→view links; plural) ·
  `landingViewId?`.

**Where it lives — on the nav component (Option C rejected).** The config is a `bindings.nav` sub-object on
the nav component, consistent with DQ-6/DQ-7's "nav is a component" and DQ-7's realization-slot model. An
**app-shell singleton** (C) was rejected: it would walk back the nav-is-a-component symmetry and move chrome
off the component realization layer DQ-7 unified everything onto. (DQ-6's "app-shell singleton — max one
menu" aside survives only as a *cardinality* note — max one menu / one forward-back per app — not as a
separate top-level construct.) `bindings.viewIds` stays the canonical **view-graph edge** (what the nav
connects, the Green part #11 laid down); the `nav` config adds *how* it presents (order / labels / landing /
subtype specifics). Validation: the views referenced by `items`/`pageOrder`/`links` must be drawn from
`viewIds`.

**Issue 1 — `direct` is its own construct, distinct from `parameterizes` (option ii, ratified).** A chrome
`direct` link (fixed from→to between views) is structurally close to a drill-down `parameterizes`
view-target edge — the only difference is the `parameterizes` edge carries a **selected data item**
(data-determined) and a `direct` link carries **none** (fixed). They are **deliberately kept separate**:
`direct` lives in `bindings.nav.links` (chrome, no parameter); `parameterizes` stays the drill-down edge
(data-determined). Folding `direct` into a no-parameter `parameterizes` (option i) was rejected to keep the
**chrome ↔ drill-down boundary crisp** — the same honesty line #7/#10/#11 turn on (chrome = fixed
destinations; drill-down = data selection). The mild duplication ("a view→view edge in two places") is the
accepted price of that clarity.

**Issue 2 — the whole three-branch vocabulary is ratified now (option a).** Though #11 exercises only the
**menu** branch, all three subtypes (menu / forward-back / direct) are authored into the schema + T10 now —
because the builder walk-through is a single closed-choice over the three kinds, so the vocabulary must be
settled as a whole for T10 to be designable. forward-back and direct are **authored-ahead**: they get
worked AppSpecs + coverage ticks when a future example forces them; #11 only ticks chrome `view:multi-nav`
via the menu branch. (The strict block-on-Red read — settle only what #11 forces — was set aside
deliberately by the ratifier, since the complete walk-through is the product intent.)

**Secondary, NOT decided here.** A dedicated `link` / `linkList` **contentNode kind** (flagged inside DQ-37
because #11's Links page renders link entries with existing `caption`/`paragraph` kinds) stays a **separate,
unforced** closed-set-extension question — not opened, not decided. #11 needs no such kind.

**What this closes.** P4 is now **fully** resolved (no deferred sub-slot remains). #11's `c-nav` can be
realized (menu branch), its landing view declared, its AppSpec emitted, and chrome `view:multi-nav` entered
— the **last open display axis** on the slate.

### To apply

- `schema/v0.md` — `components[].bindings`: replace the "detailed chrome config … deferred" note on
  `viewIds` with the ratified `bindings.nav` sub-object (the per-subtype shape above); update the `views[]`
  block NB and **P4** to mark the config ratified (DQ-37), no longer deferred.
- `notes/wizard-flow.md` — T10: replace the *Status* "not yet pinned / accrete later" bullet with the
  ratified field set; align the prompt/options + mutation bullets with the `bindings.nav` shape.
- `notes/decisions-queue.md` — mark DQ-37 `promoted → decisions.md 2026-06-23`.
- `examples/apps/11-personal-site.md` — completion run: realize `c-nav` (`navControlType:"menu"`, `nav.items`
  for the three pages, `landingViewId:"v-home"`), emit `11-personal-site.appspec.json`, status → `complete`.
- `notes/coverage-matrix.md` — tick chrome `view:multi-nav` (#11, menu branch); note forward-back / direct
  authored-ahead, awaiting a forcing example.
- `examples/queue.md` + `README.md` — #11 row → `complete`; *Next up* + Current-status: the slate's last
  display axis is closed (only forward-back/direct chrome subtypes remain as authored-ahead, example-gated).

## 2026-06-26 — A8 open bottom opened: `origin.kind` gains `generated` (engine-as-source) + `community` (forked-into-owned); distinct kinds, one shared sub-object (DQ-38)

Closes the **A8 data-origin open bottom** that DQ-30 (2026-06-14) left parked. DQ-30 shipped the `origin`
sub-object with one non-manual value (`seeded`) and named **`generated` (AI) / `community`** as future
open-bottom `kind`s, each "awaiting its own forcing example." Co-speccing the two forcing examples — **#14
(AI flashcard deck)** and **#15 (community cookbook)** — settled both values. They do **not** add new
structure: each is a new value of the existing `origin.kind` enum, reusing the existing
`source:{ name, ref? }` sub-object unchanged. The enum opens from the fixed `"seeded"` to
**`"seeded" | "generated" | "community"`** (exactly the values the schema comment already anticipated).

**The unifying frame — A8 marks *materialization into an owned, editable collection*.** Every A8 origin
describes records that are **owned, single-writer, and editable** once they land — the user can edit and
delete them, and manual additions are always allowed alongside (mixed origin, no per-record mark, DQ-30).
What varies is **where the records came from before they were materialized**. This gives a clean parallel
across the read-side / write-side line:

| Records come from… | LIVE, unowned (read-side) | MATERIALIZED, owned & editable (A8 origin) |
|---|---|---|
| one external feed/source | — | **`seeded`** (#8) |
| an external public appview | `read-appview` (#5/#9) | — *(materialized sibling = `seeded`)* |
| an **engine / generator** | `served:"computed"` (#9 recommender) | **`generated`** (#14) |
| the **open peer network** | `served:"appview"` aggregation (#6) | **`community`** (#15) |

So `generated : served:"computed"` and `community : served:"appview"` are each a **materialized-into-owned
sibling** of an existing read-side construct, exactly as `seeded` is the materialized sibling of
`read-appview`. The discriminating test is the same in all three rows: **after it lands, is the record
owned-and-editable (A8 origin) or recomputed/aggregated-on-read (a method)?**

**Part (a) — `generated` = engine-as-source.** Records are produced by a generating **engine** into the
owned collection. The engine **is** the source: `origin:{ kind:"generated", source:{ name, ref? } }` where
`source.ref` = the engine's **DID** (the `servedBy` callable-service addressing of DQ-26 re-resolved
2026-06-22), and **`ref` absent ⇒ a first-party built-in generator** (DQ-26's "every computed method ships a
runnable default" — the foregrounded no-code path). The earlier "AI has no external source, the sub-object
misfits" worry is dissolved: the engine is the source, addressed by DID like every other ATProto third-party
service. **Boundary vs. `served:"computed"`:** a computed method *derives values on read* and stores nothing
the user edits (recompute → different output); `generated` *materializes records once* into an editable
collection the user then curates. The generation **input** (topic/prompt) is a **runtime parameter** and the
generate logic is **implementation** (the meta-pattern) — the spec declares the origin only, never a
prompt/model/params field.

**Part (b) — `community` = others' public records forked into an owned editable collection.** The user
**browses the open peer network, selects records, and forks them into their own collection**, where each is
an ordinary owned editable copy (adjust it, delete it, write your own alongside). The **data analog of the
`inlay` open-community *component* register** (DQ-7's two-register model) — the same open-bottom philosophy
applied to records. `origin:{ kind:"community", source:{ name, ref } }` where `source.ref` = the **lexicon
NSID peers publish**. **Two boundaries make `community` honest and distinct:**

- **vs. `topology:appview` (#6) — closes the topology-collapse worry.** An appview *live-aggregates*
  everyone's records server-side; the user **owns nothing** and the merge recomputes as repos change.
  `community` **materializes a copy into the user's repo** — owned, editable, surviving the source. So
  community origin is **not** a topology value and draws **no `served:"appview"` method**.
- **vs. `seeded` (#8) — why a distinct `kind`, not a `seeded` flavor.** `seeded` subscribes to **one**
  external source as a **stream**; `community` is **selective per-record fork from many peers** (curation is
  the point). A distinct enum value is how the model signals "different ingestion *operation* → handle its
  own way" (different T17 branch, different runtime). Routing the distinction through a new `source` sub-field
  instead was **rejected**: it would split origin-discrimination across two places (`kind` *and* a source
  flag), break the `seeded`/`generated`/`community` symmetry, and invite illegal combos to forbid. One
  discriminator (`kind`), one uniform `source` shape.

**Per-record provenance stays OQ7-parked for both.** "Which cards are AI vs hand-added" (#14) and "who did I
fork this recipe from" (#15) are real future questions — the `community`/`inlay` parallel makes **attribution**
especially natural — but neither is forced to tick its A8 value (mixed origin needs no per-record mark,
DQ-30). v0 models a one-time generation/fork; refresh / re-sync / dedup / attribution remain **OQ7**.

**What this closes.** A8 is now a **closed-bottom** axis at the schema level (`manual` default + `seeded` +
`generated` + `community`); **OQ6 fully closes** once #14 + #15 run and enter coverage (the schema question is
settled here; the coverage ticks are example-gated). No new construct, no top-level field — one enum opened,
one sub-object reused. The finer **engine-interface mechanics** for `generated` (how a developer wires an
external model component, how inputs/outputs thread the existing bindings) sit in the **implementation /
meta-pattern** layer T17 already scopes out — being worked through alongside #14, but **not** schema the spec
captures beyond the origin declaration + existing data-type/component binding edges.

### To apply

- `schema/v0.md` — `dataTypes[].origin`: open `kind` from the fixed `"seeded"` to
  `"seeded" | "generated" | "community"`; document `source.ref` per kind (feed / engine DID / lexicon NSID),
  `ref` absent on `generated` ⇒ first-party engine; keep the one-time-seed + OQ7 notes.
- `notes/wizard-flow.md` — T17: generalize the prompt to the full origin choice (manual / seeded / generated /
  community), add the `generated` and `community` mutation branches, keep the implementation + OQ7 guardrails.
- `notes/coverage-matrix.md` — A8: note `generated` (#14) + `community` (#15) as the open-bottom values now
  *resolved at the schema level*, coverage ticks **pending the #14/#15 runs**.
- `notes/decisions-queue.md` — record DQ-38 as ratified/promoted (2026-06-26).
- `notes/open-questions.md` — OQ6: schema question closed by DQ-38; mark coverage-pending on #14/#15.
- `examples/apps/14-ai-flashcard-deck.md` + `examples/apps/15-community-cookbook.md` — drop the
  "ratified-but-not-yet-propagated" prerequisite note; both are now run-ready (expect Green, the #13 posture).
- `README.md` + `examples/queue.md` — *Next up*: #14/#15 `pre-spec`, run-ready; A8 schema bottom closed.

## 2026-06-26 — T0 fit framing: a front-of-flow scope-setting preamble; the app-level statement of the meta-pattern (DQ-39)

Adds the first **cross-cutting, non-example-specific** flow element — a framing step that sits above the
whole interview rather than serving any one axis. Surfaced while co-speccing #14 (the AI app), which raised
*which apps are legitimately good candidates for the Wizard*. The flow today dives straight into T1
(archetype), silently assuming the app is data/content-centric; nothing states **what the Wizard is for** or
lets a creator self-select out before modeling is invested.

**The ruling.** The Wizard builds the **PDS-data layer** of an app — *what* data the app needs, and *how*
that data is viewed and interacted with (including appview / other public PDS data). It does **not** build the
non-data bulk of an app (rendering engines, game loops, real-time, client business logic). That is the
**app-level statement of the meta-pattern**: we already say, per feature, "the sync/generate logic is
implementation, out of scope"; T0 says the same once, up front, for the whole app — the Wizard models the
PDS-data contract, everything else is the developer's.

**Shape — a new front-of-flow step `T0`, before T1.**
- **No schema.** T0 produces no node and sets no field — pure framing/onboarding, never a spec construct. It
  imposes nothing on `schema/v0.md`; it lives only in `wizard-flow.md`.
- **Soft gate, not hard.** The Wizard cannot measure "what fraction of the app is PDS interaction," and a hard
  reject would be brittle/presumptuous. T0 **informs and lets the user decide** — it never blocks entry. It
  guards two failure modes by framing: **(i) wrong tool** — the app's value is not PDS data at all (the
  canonical case: a graphics-heavy game using a PDS only for high scores — the Wizard would build the
  leaderboard lexicon and *nothing of the game*); **(ii) right tool, manage expectations** — the app *is*
  PDS-data-centric but has substantial non-data parts; the Wizard builds the data spine, the developer builds
  the rest.
- **The discriminator it hands the creator — spine vs. side-organ.** A good fit is one where PDS data is the
  app's **spine** (the A2 archetypes do-led / know-led / mixed all assume this); a poor fit is one where data
  is a **side-organ** on a non-PDS product. This is the principled "what belongs here" answer A2 only implied.
  **Origin does not change which side you are on** — an AI-`generated` or `community`-forked collection is a
  good fit exactly when that collection is the spine (#14's flashcard deck: own / edit / study the cards,
  generation merely one ingestion path into them), and a poor fit when the generation/ingestion *is* the
  product and the PDS write is incidental. So T0 and DQ-38's origins reinforce each other: the new origins
  widen *how* a collection gets populated without changing *whether* the app is a good Wizard fit.

**Boundary / what T0 is not.** Not a hard qualifier, not a scoring rubric, not recorded in the spec, not a
branch (it always queues T1). It is advisory framing only. A creator who self-assesses "small side feature"
may still proceed — they have simply been told, honestly, how much of their app the Wizard will and won't
build.

### To apply

- `notes/wizard-flow.md` — new **T0** template before T1 (done); onboarding Mermaid starts `Start → T0 → T1`;
  Update note added.
- `schema/v0.md` — **no change** (T0 is flow-only, by construction).
- `notes/decisions-queue.md` — record DQ-39 as ratified/promoted (2026-06-26).
- (Optional, future) `~/.claude/plans/wizard-strategy/declarative-framework.md` / `README.md` — the
  PDS-data-layer framing is a candidate mission-statement line for the canonical strategy doc, not just T0.
- `examples/queue.md` + `README.md` — #10 row + *Next up*: no anticipated Red; #10 runs Green.

## 2026-06-26 — Corpus-on-origin: a non-manual origin declares its source data with `origin.derivesFrom?: [dataTypeId]` — the write-side analog of `methods[].derivesFrom` (DQ-40)

The first **run-surfaced** decision since DQ-29 (DQ-38/39 were design-discussion-surfaced). Example **#16
(notes-to-flashcards)** — a `generated` origin whose records are produced **from the user's own `Note`
collection** rather than from a runtime topic — ran the #6/#8/#9 first-run posture and blocked at T17 on a
single Red: the `origin` sub-object (`{ kind, source:{ name, ref? } }`) had **no slot to record that the
generation reads an owned data type**. #16 has **no runtime prompt at all** (the notes *are* the generation
input), so without such a slot the only generation input would be **nowhere** in the spec.

**The frame — a write-side corpus is the mirror of the read-side corpus.** DQ-28 (2026-06-13) already gave a
`served:"computed"` method a **`derivesFrom?: [dataTypeId]`** corpus declaration — the data types a *read-side*
derivation reads over (#9's `getRecommendations.derivesFrom = ["dt-follow","dt-rating"]`), a **static corpus
declaration distinct from the per-call `input` parameter, with no drawn edge**. A `generated` origin poses the
**same question on the write side**: which owned data types does the materialization read? Under the DQ-38
read-side/write-side parallel (`generated : served:"computed"`), the answer is the **same shape on a different
construct**.

**Resolution — add `origin.derivesFrom?: [dataTypeId]`, beside `source`.** A non-manual origin may declare a
**corpus**: the owned data-type ids its records are produced from. `#16`'s `dt-card.origin =
{ kind:"generated", source:{ name:"AI flashcard generator" }, derivesFrom:["dt-note"] }`.

- **Placement — on `origin`, not type-level (Option A over B).** The corpus is **intrinsic to *that*
  non-manual origin** (it is *that origin's* input), so it sits where the origin sits (the DQ-31 placement
  discipline). A type-level `dataTypes[].derivesFrom` (Option B) would detach the corpus from the origin that
  consumes it and leave a meaningless slot on manual types. Rejected.
- **Generality — all non-manual `origin.kind`s, not `generated`-only.** The slot is authored **general**: a
  `seeded` pipeline or a `community` fork could equally read owned data to drive ingestion. #16 exercises only
  `generated`; the slot is shaped once for all non-manual kinds rather than re-opened per kind later. (A manual
  type — no `origin` — cannot carry it: the slot lives *on* `origin`.)
- **`input` vs. corpus (mirrors the read side).** `derivesFrom` is the **static** corpus (which owned types
  the generation reads — a structural declaration). A runtime prompt/topic, **if any**, stays the **runtime
  `input`** and is **not** modeled (the meta-pattern; DQ-38 part (a)). #16 has no runtime prompt, which is why
  the corpus is its *only* input and must be declared.

**Why it earns a spec slot when the runtime prompt does not (the honesty line #16 forced).** A prompt is a
**runtime string** — correctly out of scope (meta-pattern). The corpus is an **edge between two declared
nodes**: delete `dt-note` and the generation breaks. That structural dependency is exactly what a
self-contained spec records — the read-side already records it for computed methods — so omitting the
write-side analog (Option D) would be an inconsistency, not a simplification. Rejected.

**Boundaries.** (1) **Not per-record provenance.** `derivesFrom` is **type-level** (the *collection* `dt-card`
derives from the *collection* `dt-note`) — **not** a per-record back-link from a card to the note it came
from. Modeling the corpus as a per-record `reference` field (Option C) was rejected as wrong semantics; which
record produced which stays **OQ7-deferred**. (2) **Pure static declaration, no edge.** Like the read-side
`derivesFrom`, it draws **no `parameterizes` edge** — the engine reads the corpus server-side (access is
implementation). (3) **The generate logic stays implementation** — the spec declares only *that* the origin
reads the corpus, never *how* (chunking, model, params). (4) **Still `generated`, not `served:"computed"`** —
the cards are materialized/owned/editable and survive without the engine (the materialization test holds); the
corpus dependency lives on the **origin**, never as a method.

**What this opens.** A new coverage value — **origin-corpus / write-side `derivesFrom`** (A8-adjacent) —
ticked by #16's completion run. Closes the **`derivesFrom`-on-origin sliver of OQ7** the README flagged at
#14's prompt-only deferral; the *other* OQ7 slivers (per-record provenance / attribution / refresh / re-sync)
stay deferred.

### To apply

- `schema/v0.md` — `dataTypes[].origin`: add `derivesFrom?: [string]` (owned dataType ids the origin's records
  are produced from; static corpus, no edge; type-level not per-record; all non-manual kinds), cross-referencing
  the read-side `methods[].derivesFrom` (DQ-28) as the mirror.
- `notes/wizard-flow.md` — T17: after the origin `kind`/`source` choice, ask whether the ingestion reads any
  **owned data types** and, if so, set `origin.derivesFrom`; keep the implementation + `input`-is-runtime +
  per-record-provenance-is-OQ7 guardrails.
- `notes/coverage-matrix.md` — open the **origin-corpus / write-side `derivesFrom`** value; coverage tick
  **pending the #16 completion run**.
- `notes/decisions-queue.md` — mark DQ-40 promoted (2026-06-26).
- `notes/open-questions.md` — OQ7: the `derivesFrom`-on-origin sliver is resolved by DQ-40; the remaining
  slivers (per-record provenance / attribution / refresh / re-sync) stay deferred.
- `examples/apps/16-notes-to-flashcards.md` + `examples/queue.md` + `README.md` — #16 unblocked; completion run
  authors the corpus edge, emits the AppSpec, enters coverage.

## 2026-06-27 — Per-record provenance: a non-manual origin marks `provenance:"per-record"` to auto-add a reserved source field (AT-URI + author DID) — the write-side identity analog of system-id (DQ-41)

The first of the three **OQ7-reopener** forcing examples (#17 provenance → #18 re-sync → #19 subscriptions),
run with the matrix otherwise at zero debt. Example **#17 (forked recipe with attribution)** — #15's community
cookbook plus a **visible credit** on each forked recipe ("forked from @alice's *Lemon Risotto*") — ran the #16
first-run posture and blocked at **T9** (confirmed at **T17**) on a single Red: a forked record must carry, and
the app **displays**, *which individual upstream record* it came from, and there was **no slot** for it. The
**display** is what makes the per-record source load-bearing — you cannot render a credit that is not in the
spec.

**The gap the type-level `origin` cannot fill.** `dt-recipe.origin = { kind:"community", source:{ name } }`
already says *this collection forks from the community* (#15) — that is the source **class**, not the
**instance**. Per-record provenance is *which specific upstream recipe, by which author* each copy came from.
This is the **separate OQ7 sliver DQ-40 explicitly left deferred** (DQ-40's `derivesFrom` is *type-level*: the
collection derives from the collection; "which record produced which" is per-record provenance — parked then,
forced now by attribution display).

**The frame — provenance is a runtime-meaningful identity, like system-id.** The run surfaced one fact that
decides the shape: the **author DID/handle has no existing field kind**, and `reference.refTarget` points at an
*app* dataType, not a peer's same-lexicon record. So an ordinary user field (Option B) forces a new kind
*anyway* (to carry the DID) **and** gives the runtime no hook to use the provenance for attribution rendering or
as #18's dedup key. The deciding insight: provenance is **not arbitrary user data** — it is a reconciliation
identity, exactly like #2's system-id. system-id is **reserved** because the runtime needs it for *cross-user*
reconciliation (merge); provenance is the *source-temporal* reconciliation identity (attribution now, #18 dedup
later). Same justification → **same shape: a reserved field, triggered by a marker.**

**Resolution — add `origin.provenance?: "per-record"`; presence auto-adds a reserved per-record source field.**
A non-manual origin may mark `provenance:"per-record"`, which — like `mergeIdentity:"system-id"` auto-adding the
reserved `{ name:"id", type:"id" }` field (#2 subtractive identity) — **auto-adds a reserved per-record source
field** the user does **not** author at T9. #17's `dt-recipe.origin = { kind:"community", source:{ name:
"community recipes" }, provenance:"per-record" }`.

- **Shape of the reserved field — a dedicated composite (resolves the author-DID gap).** The reserved field
  carries the upstream **AT-URI + author DID** as a framework-owned composite (the `external-id`/DQ-25
  `{ authority, value }` precedent for a dedicated composite kind), e.g. `{ name:"_source", type:"provenance",
  required:false }` where the `provenance` kind = `{ sourceUri: <at-uri>, author: <did> }`. A bare `reference`
  (Option B) does not fit (`refTarget` is an app dataType id; the author DID is uncarried), so a dedicated
  composite — not a stretched `reference` — is the kind.
- **Reserved, not T9-selectable (the #2 system-id parallel).** The field is auto-injected by the facet, exactly
  as the system-id `id` field is — it is framework vocabulary the runtime reads (render attribution; serve as
  the #18 dedup key), not a field the user picks. A hand-author may write its value on the originating
  fork/seed/generate, as with `id`.
- **Per-record optional / mixed-origin.** The reserved field is `required:false`: a forked record carries it, a
  from-scratch record in the same collection carries none (the #8/DQ-30 mixed-origin shape — except here the
  per-record mark is exactly what is added; DQ-30 said the origin *kind* needs no per-record mark, and that
  still holds — attribution is the different thing that does).
- **Generality — all non-manual `origin.kind`s, not `community`-only.** Authored **general** (the DQ-40
  pattern): `seeded` (#8 — which upstream record), `generated` (#16 — which engine run), `community` (#17 — which
  peer record), and `inlay` attribution could each carry per-record provenance. #17 exercises `community`; the
  facet is shaped once for all non-manual kinds. (A manual type — no `origin` — cannot carry it: the facet lives
  *on* `origin`.)

**Two honesty lines held (boundaries, not options).** (1) **A stored snapshot, not a live link.** The reserved
field is captured at fork/seed/generate time; the copy stays **owned/editable** (the #15 ownership line) and the
provenance may **dangle** if the source is later edited/deleted while the fork stands — it is **not** a live
`read-appview` re-fetch of the source. The *content* shown is the owned copy; only the *attribution* names the
origin. (2) **Attributional, not functional.** Provenance (where my copy came from; may dangle, app still works)
is categorically distinct from **DQ-22's functional `reference`** (the `Place` pointer the review *is about*,
which the app resolves to *show* place data). Distinct construct, distinct semantics — not a relabelled DQ-22
reference.

**Rejected.** **(B) ordinary user field** — `reference.refTarget` mis-fits a peer record, the author DID has no
kind (forces a new kind anyway), and no runtime marking ⇒ #18 cannot reuse it; a half-measure. **(C) marked
hybrid** — its only advantage (user-owned field shape) is moot, since the provenance shape (source URI + author)
is universal, not domain-specific; needless surface (a field shape *plus* a mark). **Omitting it** — loses the
displayed credit and #18's dedup identity.

**What this opens.** A new coverage axis — **per-record provenance / fork attribution** — ticked by #17's
completion run. Closes the **per-record-provenance sliver of OQ7**; supplies the per-record identity **#18's
re-sync dedup key reuses** (so #18 is unblocked). The remaining OQ7 slivers (refresh / re-sync → #18;
subscriptions / notifications → #19) stay deferred to their examples.

### To apply

- `schema/v0.md` — `dataTypes[].origin`: add `provenance?: "per-record"` (presence auto-adds a reserved
  per-record source field; all non-manual kinds; the system-id parallel). Add the **`provenance` field kind** to
  the `fields[].type` set as a **framework-owned composite** `{ sourceUri: <at-uri>, author: <did> }` (the
  `external-id`/DQ-25 dedicated-composite precedent; reserved/auto-added, not T9-selectable — the system-id `id`
  parallel). Cross-reference `mergeIdentity:"system-id"` (#2) as the identity mirror and note the distinction
  from DQ-22's functional `reference`.
- `notes/wizard-flow.md` — T17: after the origin `kind`/`source`/`derivesFrom` choices, ask whether each record
  should record its **individual upstream source** (attribution) and, if so, set `origin.provenance:"per-record"`
  (auto-adds the reserved field); keep the snapshot-not-live + attributional-not-functional + dedup-key-feeds-#18
  guardrails. T9: the reserved provenance field is auto-added, not user-authored.
- `notes/coverage-matrix.md` — open the **per-record provenance / fork attribution** value; coverage tick
  **pending the #17 completion run**.
- `notes/decisions-queue.md` — mark DQ-41 promoted (2026-06-27).
- `notes/open-questions.md` — OQ7: the per-record-provenance sliver is resolved by DQ-41; the remaining slivers
  (refresh / re-sync; subscriptions / notifications) stay deferred.
- `examples/apps/17-recipe-fork-attribution.md` + `examples/queue.md` + `README.md` — #17 unblocked; completion
  run authors the provenance facet + reserved field, emits the AppSpec, enters coverage; #18 ungated.

## 2026-06-28 — Conflict-review construct: a `record-snapshot` field type + a reconcile-`form` realization, for a machine-proposes / user-reviews loop over owned data (DQ-43)

The second of the three **OQ7-reopener** forcing examples (#17 → #18 → #19). Example **#18 (re-syncing seeded
calendar)** was **re-scoped 2026-06-28** (user decision): its first minimal run blocked on the re-sync-core
**DQ-42**, and a clarification — a locally-edited event also changed at the source, where whole-record
`keep-user-edit` silently drops the remote change — led the user to **enrich the requirement with a field-level
conflict-review flow**. Unlike #16/#17, this construct was **resolved in co-spec review** rather than surfaced by
a run: the option space was laid out and ratified up front (extend-`form` + typed partial snapshot), so #18's
re-run blocks on **one** Red (Layer-1 DQ-42), not two. **Authored-ahead** — the constructs are general framework
vocabulary now; #18 exercises them once its trigger (`origin.onConflict:"ask-user"`, part of DQ-42) is also
ratified.

**The conflict becomes data.** A recurring re-pull that finds the source changed a user-edited record sets the
change aside as a persisted **proposed-update** record — *which record, and what the source now says* — that a
review screen reads and the user resolves per field. A single refresh can surface many conflicts, resolved one at
a time, so they must persist; persisted app state is ordinary owned data (the #8 settings precedent), an ordinary
**single-writer collection** type. What is modeled is the **record (data) + screen (component) + choice
(interaction)** — never the field-diff computation (implementation, meta-pattern, like the merge engine and the
sync cadence).

The construct has two parts.

**Part A — a `record-snapshot` field type (the typed partial snapshot).** The proposed-update must hold "the
incoming version of another record" — a subset of the target's fields, with their values. No existing kind
carries this: `reference` is a *pointer* (resolved to show target data), not an inline value copy. **Add
`record-snapshot` to the closed field-type set** — a framework-owned **embedded** object carrying any subset of
another owned type's *editable* fields, each **optional**, same types; a `snapshotOf:<dataTypeId>` slot (parallel
to `reference`'s `refTarget`) names the mirrored type. **Derived** — the shape follows `snapshotOf`'s editable
fields and tracks its evolution (rejecting a hand-mirrored copy that would drift). **Embedded, not referenced** —
the snapshot is interior to and co-edited with the proposed-update, the right side of the existing **DQ-15
embed-vs-reference rule** (embed interior co-edited; reference independent-lifecycle). It stores the **result** of
the diff (which fields, what values), never the diff algorithm. General: usable wherever a record holds a
proposed/alternate version of another.

**Part B — a reconcile-`form` realization (the resolver).** The per-field "your value / source value / pick one"
screen has no closed `componentType` as-is. Three candidates were weighed; **extend `form`** wins: a form already
realizes an edit over a record with render derived from fields, so the resolver reuses that skeleton and adds only
the deltas — which a new `review` componentType would need *too*, plus a new vocabulary word, making it the
heavier hook. Settled shape:
- **Binds the proposed-update only (B1).** `bindings.dataTypeIds:["<proposed-update>"]`; it reaches the target
  record through the proposal's existing `reference`, and reads the incoming candidates from its `record-snapshot`
  field — the "two sources" both hang off the one bound record (no invented two-source binding).
- **Declares the reconcile render mode (B2).** `componentConfig:{ mode:"reconcile", snapshotField:"<the
  record-snapshot field>" }` — putting the **per-field two-candidate choice on the graph** (the point of the
  requirement; stronger than an `open` component, which would hide it).
- **New capability:** a `form` that edits the record its bound type **references**, rather than its bound type
  directly. (Intrinsic to conflict-resolution — the same under any realization.)
- **Implementation (meta-pattern):** *how* the chosen values are applied to the target and the proposal cleared
  on submit, and *how* which-fields-differ was computed.

**Honesty lines (boundaries).** (1) **A real per-field affordance, on the graph** — the reconcile mode surfaces an
actual choice the user makes; resolution never silently auto-merges. (2) **Record + screen + choice, not a merge
engine** — the diff computation stays implementation. (3) **A stored snapshot, not a live re-fetch** — the
incoming values are captured at re-pull time and persisted (the #17 line: source data is a stored snapshot, not a
live read), so the resolver reads owned data and never re-pulls. (4) **Not multi-writer-merge (#2)** —
single-writer; the "other writer" is the source over time (temporal), not a concurrent peer (cross-user), and
resolution is **manual per-field**, not an automatic tombstone rule. The dedup *shape* rhymes (a key field —
#17's provenance) but does not reuse `topology:multi-writer-merge`.

**Rejected.** **`open`-terminal resolver** — meets the requirement in the running app but hides the per-field
structure off-graph; acceptable for the timer/generate/import (internals genuinely implementation) but not here,
where the per-field structure *is* the user-facing requirement. **A new `review` componentType** — needs all of
extend-`form`'s deltas plus a new closed-top word; DQ-7's promote-on-evidence says don't mint a primitive on one
example (the pathway stays open if a second reconciliation example justifies it later). **A generic change-set for
the incoming values** — stringly-typed, the field↔type tie off-graph, no typed candidates for the form to render.
**Live re-fetch of the incoming values** — contradicts persistence + the #17 stored-snapshot line.

**What this opens.** A new coverage axis — **`conflict-review`** (a machine-proposes / user-reviews loop over
owned data) — ticked **pending #18's completion run**. #18's re-run now blocks only on **Layer-1 DQ-42** (re-sync
core: recurrence + dedup-via-provenance + the three-valued `onConflict`); on its ratification the completion run
uses these (pre-ratified) constructs to finish Green. **#19's prospective DQ renumbers to DQ-44.**

### To apply

- `schema/v0.md` — (A) add **`record-snapshot`** to `fields[].type` as a framework-owned **embedded derived
  partial** with a `snapshotOf:<dataTypeId>` slot (a subset of the target's editable fields, each optional; the
  DQ-15 embed rule; distinct from `reference`/`provenance`/`object-list`) + its lexicon mapping (object of
  optional mirrored fields). (B) document the **reconcile `form`** realization — `componentConfig:{
  mode:"reconcile", snapshotField }`, binds the proposed-update, edits the referenced record, declares the
  per-field two-candidate render; submit-apply/clear + diff are implementation. Leave Layer-1
  `origin.refresh`/`onConflict` **un-authored** (DQ-42, still the Red).
- `notes/wizard-flow.md` — new **T18** (conflict-review flow, authored-ahead, triggered by `onConflict:"ask-user"`
  — gated on DQ-42): derives the proposed-update type (with the `record-snapshot` incoming field), an inbox read,
  and the resolver. Extend **T12** with the reconcile-`form` realization. OQ-flow-2: add `record-snapshot`.
- `notes/coverage-matrix.md` — open the **`conflict-review`** axis; tick **pending the #18 completion run**.
- `notes/decisions-queue.md` — record **DQ-43** as ratified **in co-spec review** (2026-06-28); **DQ-42 stays
  `queued`** (the re-run's one Red); renumber #19's prospective DQ to **DQ-44**.
- `notes/open-questions.md` — OQ7: #18's conflict-review layer is resolved by DQ-43 (the re-sync core / DQ-42
  stays the open Red); renumber #19 → DQ-44.
- `examples/apps/18-calendar-resync.md` + `examples/queue.md` + `README.md` — Layer 2 reads as settled design (not
  a Red); #18's re-run blocks only on DQ-42.

## 2026-06-28 — Re-syncing origin: `origin.refresh` (recurrence) + `origin.onConflict` (three-valued, per-record edit-precedence); dedup is implicit on the `_source` provenance field (DQ-42)

The re-sync **core** of example **#18** — the Layer-1 Red its enriched re-run blocked on (T17), confirmed by the
run 2026-06-28 exactly as the co-spec anticipated (the #16 first-run posture). The second of the three
**OQ7-reopener** forcing examples (#17 provenance → **#18 re-sync** → #19 subscriptions). Builds directly on
**DQ-41** (per-record provenance, #17) — the dedup key **reuses** #17's reserved `_source` identity rather than
opening a parallel one — and bridges into the **DQ-43** conflict-review constructs (its `onConflict:"ask-user"`
value fires T18). With DQ-42 ratified, the whole #18 graph is Green: a completion run emits the AppSpec.

**The question.** When a non-manual `origin` (here `seeded`) **re-pulls over time**, how does the spec declare
(a) that it is **recurring** (vs. the one-time default), (b) the **dedup identity** that reconciles a re-pull
against already-imported records, and (c) the **edit-precedence policy** — now **three-valued** (keep the user's
edit / prefer the source / ask the user) — **without** specifying the sync logic (cadence/fetch/diff, which is
implementation)? The `origin` sub-object modeled only a one-time seed/generate/fork.

**The resolution — three slots, all on `origin`** (the DQ-31/DQ-40/DQ-41 placement discipline: a re-pull behavior
is intrinsic to *that* non-manual origin, not a separate top-level node; whether #19's subscriptions later
graduate to their own node is left open):

- **(a) Recurrence — `origin.refresh?: "once" | "recurring"`.** Default/absent ⇒ `"once"` (the one-time import —
  #8/#14/#15/#16/#17 unaffected, so opt-in only). `"recurring"` ⇒ the origin re-pulls: each pull adds
  newly-published upstream records and reconciles against already-imported ones. The **cadence**
  (interval/schedule/fetch) is never declared — implementation (honesty line 1); `refresh` declares only *that* it
  recurs.
- **(b) Dedup — IMPLICIT on `_source`, no new slot** (the ruling: dedup *implicit* over an explicit `syncKey`).
  When `refresh:"recurring"` **and** `provenance:"per-record"` (DQ-41), a re-pull dedups on the reserved `_source`
  field — match ⇒ update/skip, no match ⇒ insert. **No separate `syncKey` slot**: the key referent already exists,
  so "recurring + provenance ⇒ dedup on it" follows. This is **source-temporal** dedup (one writer, the source
  over time) — **not** #2's multi-writer-merge (concurrent cross-user peers); the type stays `single-writer`
  (honesty line 2). The dedup *shape* rhymes with merge (a key field) but does not reuse
  `topology:multi-writer-merge`.
- **(c) Edit-precedence — `origin.onConflict?: "keep-user-edit" | "prefer-source" | "ask-user"`, ENFORCED
  PER-RECORD** (the ruling: per-record dirty-tracking over a per-origin policy). Default/absent ⇒
  `"keep-user-edit"`. When a re-pull finds the source changed a record the user **edited by hand**:
  `keep-user-edit` (the user's version wins, the source change is dropped), `prefer-source` (the source
  overwrites), or `ask-user` (set the change aside as a persisted **proposed-update** the user reviews per field —
  the bridge into DQ-43's Layer-2 flow at T18). **Per-record** granularity ⇒ the policy applies **only** to
  records the user has edited; untouched records take source updates **silently**. This **auto-adds a reserved
  `_userEdited` field** (a reserved `yes-no`, framework-owned, not T9-selectable, `required:false` — the
  id/`_source` reserved-field pattern; a boolean does not force a dedicated kind): false ⇒ a re-pull updates
  silently, true ⇒ the policy applies. The runtime sets it on a user edit (implementation, like `_source` captured
  at import); the spec declares only *that* per-record edit-state is tracked. The **which-fields-differ** diff is
  implementation (honesty line 3).

**Generality.** All three slots are general to any non-manual kind that re-pulls (a `seeded` feed re-pulls #18; a
`generated` engine could re-run; a `community` source could re-fork) — the DQ-40/DQ-41 generality pattern; #18
exercises `seeded`.

**Honesty lines (boundaries, not options).** (1) **Declare the shape, never the sync logic** — no
`pollEvery`/cron/fetch-config field; `c-event-sync` is an `open` trigger that *invokes* the recurring origin. (2)
**Re-sync dedup ≠ multi-writer-merge** — single-writer; the "other writer" is the source over time (temporal),
not a concurrent peer (spatial/cross-user). (3) **User edits survive a re-pull** — a seeded record the user edited
is not silently overwritten (the #15 ownership line under refresh); the per-record `_userEdited` mark is what makes
this declarable, and the field-diff that detects an edit stays implementation.

**Rejected.** **An explicit `syncKey` slot** — redundant with the reserved `_source` the provenance facet already
adds; recurring + provenance implies the key (the minimal shape). **A per-origin (whole-collection) precedence
policy** — simpler, but the re-scope's whole point is that an *untouched* seeded record should take source updates
while an *edited* one is protected/reviewed; per-origin cannot distinguish them, so it would either freeze the
whole collection or trample edits. **A separate top-level sync/subscription node** — heavier; the DQ-40 precedent
keeps origin-intrinsic facets on `origin` (re-sync graduating to its own node is left open for #19, not pre-built).
**A full field-level three-way merge engine / a declared cadence** — implementation, the honesty lines.

**What this opens.** A new coverage axis — **`origin-resync:recurring`** (recurring origin + dedup + three-valued
precedence) — ticked **pending #18's completion run** (alongside DQ-43's `conflict-review`). Closes the
**refresh/re-sync sliver** of OQ7; only the subscriptions/notifications sliver (#19, prospective DQ-44) remains.

### To apply

- `schema/v0.md` — add **`refresh`** + **`onConflict`** to the `origin` sub-object (placement beside
  `source`/`derivesFrom`/`provenance`); document dedup as **implicit** on `_source` (no `syncKey`); add the
  reserved **`_userEdited`** (`yes-no`) field note (auto-added when `onConflict` is set; the id/`_source` pattern);
  update the `origin.source` comment that called refresh/re-sync OQ7-deferred. **[done 2026-06-28]**
- `notes/wizard-flow.md` — extend **T17** with the re-sync follow-up (recurrence question → `refresh`; dedup
  implicit; the three-way edit-precedence question → `onConflict`; per-record `_userEdited`); update the T17 scope
  guardrail + the T18 trigger note (DQ-42 now live, not the open Red). **[done 2026-06-28]**
- `notes/coverage-matrix.md` — open the **`origin-resync:recurring`** axis; tick **at the #18 completion run**.
- `notes/decisions-queue.md` — mark **DQ-42** `promoted` (2026-06-28).
- `notes/open-questions.md` — OQ7: the refresh/re-sync sliver is now resolved by DQ-42 (with DQ-41 + DQ-43); only
  subscriptions/notifications (#19, DQ-44) remain open.
- `examples/apps/18-calendar-resync.md` + `examples/queue.md` + `README.md` — #18 → completion run → `complete`;
  emit `18-calendar-resync.appspec.json`; enter coverage.

## 2026-07-03 — DQ-44: subscriptions / notifications are OUT OF DECLARATIVE SCOPE (the client-realizable-floor boundary); the requirement set stays closed at four; #19 retires as the canonical near-miss fit example; OQ7 fully resolved

The last of the three **OQ7-reopener** Reds (#17 provenance → #18 re-sync → **#19 subscriptions/notifications**)
— OQ7's **original** question, raised 2026-05-24 from #8's calendar. #19's first run (2026-07-01) built its full
Green prefix and blocked at requirement typing (T3): the **standing background watch** (fires on a source change,
over time, no user action) and the **out-of-UI notification** (output that reaches the user when the app is
closed) fit no cell of the closed-top `show`/`do-ui`/`do-data`/`read` set, and views are the model's only output
sink.

**The resolution — a boundary ruling, not a construct.** None of the queued candidate shapes (origin/method
facet, notification output target, fifth requirement type) is adopted. The subscription/notification pair is
ruled **outside the framework's declarative scope**, on a newly ratified boundary test:

- **The client-realizable-floor test.** A construct is in scope only if it has at least one honest realization
  that works with nothing but the generated app open in a browser. The generated artifact is a **static
  client-side app** (verified against the sibling `atproto-app-builder`: its only server piece is the wizard's
  own lexicon-publish worker, not part of any generated app). A construct with no client-realizable floor cannot
  ship the **runnable default** DQ-26 committed to ("generation always yields a working app") — so it may not
  enter the spec vocabulary.
- **Why appviews and computed engines pass but watchers fail: request-time vs. spontaneous.** A
  `served:"appview"` / `served:"computed"` / `servedBy` method is **called** — it runs when an open client makes
  a request (DQ-26's own framing) — and has degraded-but-honest client-only floors (in-client crawl/aggregation
  at small scale; a scaffolded default engine). A standing watch is **spontaneous**: nothing calls it, and when
  no tab is open nothing anywhere can run; its delivery additionally needs a push channel to reach a closed
  device. A default engine is *code the generator scaffolds*; a default watcher is *infrastructure someone must
  operate, per app, indefinitely*. No floor exists — categorically different, so the boundary does **not**
  retroactively condemn #6/#9.
- **The line falls exactly between #18 and #19.** #18's `refresh:"recurring"` is in scope because the re-pull
  can honestly run on app-open (cadence is implementation; the user never observes the difference). #19's need
  is *by definition* the thing that cannot ride on app-opens — its whole point is reaching the user while the
  app is closed. Crisp form: **work that can happen on-open is in scope; work that must happen while no tab is
  open has no floor.**

**The rung ladder (dispositions ratified with the boundary):**

1. **On-open check** ("show me what's new since my last visit") — in scope **today**, zero new vocabulary
   (`read` freshness, or `origin.refresh` where results materialize). The honest client-only maximum of the
   underlying need.
2. **Open-tab alerting** (an open background tab polls and fires an OS toast via the browser Notification API) —
   client-only and technically shippable, but the toast is still an out-of-UI output, so it would reopen a slice
   of the vocabulary question. **Explicitly parked out with this ruling** — not adopted, no forcing example
   queued; it may not be used as a back door into the construct.
3. **Closed-app push** (#19 as co-specced) — out of scope; no floor.

**The door (recorded, not built).** The capability lives where ATProto puts it: in **standing services addressed
by DID** (feed generators, labelers, appviews — Bluesky's own push notifications come from its hosted appview
infrastructure). If a watcher-service genre emerges, or the product grows a hosting story, the declaration shape
is the **`servedBy` pattern extended to watchers** (a watch declared in the spec, realized by a DID-addressed
service the builder picks). #19's Green prefix shows the data half is already right — `Watch` criteria as owned
PDS records are exactly what such a service would consume. Revisiting requires reopening this decision; nothing
is authored-ahead.

**Rejected.** **(a) Origin/method facet** — honest plumbing, dishonest map: the app's core intents ("watch…,"
"notify me") would map to no requirement, thinning the trace chain at exactly the app's value; an `origin` facet
also presumes materialization the co-spec disclaims. **(b) Notification output target** — names the new sink but
not the requirement typing; half a ruling. **(c) Fifth requirement type** — the analytic groundwork is recorded
for any future revisit: the four types share two hidden constants (in-session trigger; view sink), the pair
varies exactly those constants, so a fifth type would open a *new region*, not break the 2×2 — but with no
client floor, an expressible-yet-unrealizable construct breaks the working-app promise, so the set stays closed
**with its scope now stated**: the four types are complete *for in-session, on-screen needs*. **(d) In-scope via
a required service** — preserves expressiveness but trades away the runnable default; wrong trade for a no-code
tool.

**Ripples.** #19 retires as-specced — terminal status **`out-of-scope`** (new queue status), no completion run,
no AppSpec, no coverage axis; its Green prefix stands in the example file as the boundary's evidence (everything
about the app fits *except its reason for existing* — which is exactly the discrimination T0 teaches). The **T0
fit framing (DQ-39) gains the client-floor discriminator and #19 as its second canonical example** (subtler than
the graphics-heavy game: there the data is a side-organ; here the data fits and the *behavior* has no floor).
**OQ7 is fully resolved** — provenance (#17/DQ-41), refresh/re-sync (#18/DQ-42+43), subscriptions/notifications
(resolved by boundary, this ruling). The coverage matrix opens no axis and stays at zero debt.

### To apply

- `notes/decisions-queue.md` — mark **DQ-44** `promoted` (2026-07-03). **[done 2026-07-03]**
- `notes/open-questions.md` — OQ7: third sliver resolved by boundary; **OQ7 fully resolved**. **[done 2026-07-03]**
- `schema/v0.md` — **no shape change** (the ruling adds no construct); the requirement-set comment gains the
  scope qualifier. **[done 2026-07-03]**
- `notes/wizard-flow.md` — T0 gains the client-floor discriminator + #19 as second canonical example; T17's
  scope guardrail updated (subscriptions/notifications resolved out-of-scope, not deferred). **[done 2026-07-03]**
- `examples/apps/19-event-watch-notify.md` + `examples/queue.md` + `README.md` — #19 → `out-of-scope`
  (terminal); queue legend gains the status; pointers updated. **[done 2026-07-03]**
- `notes/coverage-matrix.md` — note the boundary at the A8/OQ7 mention; no axis opened. **[done 2026-07-03]**
## 2026-07-03 — DQ-45: `componentType` gains `forward-back` + `direct` — the chrome nav siblings of `menu`; must-match `navControlType`

**Surfaced by the first full end-to-end consistency audit** (2026-07-03; three parallel read-only passes —
schema⇄decisions, flow⇄schema, emitted AppSpecs⇄schema), not by a run. The audit found #12 and #13 emitting
`componentType:"forward-back"` / `componentType:"direct"` — values outside the closed-top set. DQ-37 (2026-06-23)
ratified the three-subtype `navControlType` vocabulary on `bindings.nav` but never extended the `componentType`
register; #11's `"menu"` validated only because `menu` was already in the inherited `wizard.ts` set. So the three
sibling chrome-nav examples realized the same construct three ways, two of them illegal.

**Resolution — grow the set additively (its designed growth mode).** `componentType` gains **`forward-back`**
and **`direct`**. Each is a genuinely distinct render primitive (a pager, a contextual fixed-link set — not menu
variants), so distinct values fit the "pattern layer above HTML elements" framing, and #12/#13 become legal **as
emitted** (no document change). One redundancy accepted knowingly: on a chrome nav component `componentType`
always equals `bindings.nav.navControlType` — stated as a **must-match validation line**. The config object keeps
its own discriminator so `bindings.nav` stays self-describing and DQ-37's ratified shape is untouched.

**Rejected.** (a) *Drop `navControlType`, let `componentType` alone discriminate* — no redundancy, but reopens
DQ-37 and makes the nav config's branch depend on a field outside `bindings`; re-authors three documents for no
expressive gain. (b) *A single generic `nav` componentType* — render would not be derivable without consulting
the config (breaks the DQ-7 render-derivation rule), and `menu` already sits in the inherited set.

### To apply

- `schema/v0.md` — enum + must-match validation note; stale "#12 … direct authored-ahead" view-note refreshed. **[done 2026-07-03]**
- `notes/wizard-flow.md` — T10 mutation/status + T12 componentType list; update log. **[done 2026-07-03]**
- `notes/coverage-matrix.md` — no change (all three branches already ticked). **[n/a]**

## 2026-07-03 — DQ-46: the exactly-one realization rule is AFFIRMED — a label/heading over a data component is its own small `show` content component, never decoration on the data component

**Audit-surfaced.** c1 in #1/#2 (and the schema's own inline Example #1, where they inherited it) carried **both**
`componentType:"list"` and a heading contentNode ("Select a grocery list"), contradicting DQ-7's exactly-one
realization rule. Ground truth backs the rule: the existing wizard scopes `contentNodes` to **text components
only** ("ordered content for text components", `wizard.ts:127`) — a heading garnishing a data component was an
early authoring improvisation with no inherited precedent.

**Resolution — keep exactly-one; the label is its own component.** A data component carries **no** decorative
`contentNodes`. A label/heading is authored content, so it takes the same chain as all authored content: its own
small **`show` requirement + content component**, the requirement fanning from the answer where the intent
already lives (#1's a3 names the header verbatim — a3 → r3 + r5 is ordinary answer fan-out). Why: (1) render
derivation stays unambiguous (one realization, one derived render — no placement convention for mixed nodes);
(2) requirement classification stays crisp (`show` ⇒ content component, data reqs ⇒ data primitives); (3)
`contentNodes` cannot drift into an in-component layout language — arrangement is the generator's job (design
stays extruded from the model); (4) one way to say each thing — two legal spellings for a label is drift fuel.
Substantial authored content near a data component was already legal as its own content component in the view;
this ruling makes the small-label case take the same honest shape.

**Rejected.** (a) *Allow both* (relax the rule) — needs a placement convention, blurs show-vs-data realization,
opens the layout-language slope; and a relaxed rule cannot be re-tightened without breaking emitted documents,
while the strict rule can always be relaxed later by a forcing example (promote-on-evidence). (b) *A
`componentConfig.title` presentation slot* — considered and declined by the user: a label someone asked for is
authored content and belongs in the same answer→requirement→component chain as all other authored content, not
in a config side-channel. **Related, deliberately separate:** the composite/slotted-component idea (a component
that combines other components — e.g. header + list as one unit) is a **prospective new construct**, discussion
opened 2026-07-03, to be forced by a future example (#20 candidate); it is NOT resolved by this ruling.

### To apply

- `schema/v0.md` — DQ-46 note on the realization rule; inline Example #1 re-authored (c4 heading component +
  r5). **[done 2026-07-03]**
- `notes/wizard-flow.md` — T12 elicitation gains the guardrail; update log. **[done 2026-07-03]**
- `examples/apps/01-*.appspec.json` + `02-*.appspec.json` + both `.md` files — c1 drops contentNodes; new
  heading component (c4) + show requirement (r5/#1, r7/#2) fanning from a3; v1 reordered. **[done 2026-07-03]**
- `notes/coverage-matrix.md` — no new axis (`req:show`, answer-fanout already covered). **[n/a]**

## 2026-07-03 — DQ-47: the generation gate — every requirement must be BOUND, REMOVED, or explicitly MARKED implicitly-realized before generation; new `requirements[].realization?: "implicit"` slot; new flow step T19

**Audit-surfaced.** r2 ("keep multiple named lists") in #1/#2 was bound by **no** component — and materially
unrealizable: nothing wrote a `List`, so the generated picker could never show one (#1's own run notes had
recorded the gap honestly: "no create-list UI is described; noted and stopped rather than invented"). The framework
question: is an unbound requirement a legal terminal state?

**Resolution — legal while authoring; gated at generation.** Authoring order is free (requirements routinely
precede their components), so an unbound requirement is legal *working* state and the wizard never interrupts
mid-flow. But **generation requires a clean ledger**: for each unbound requirement the user must choose —
**build it** (queues T15/T12), **remove it** (its answer stays; answer-zero is legal, DQ-2), or **mark it
implicitly realized** (the app as a whole meets it without a dedicated component). The mark is recorded
declaratively as **`requirements[].realization: "implicit"`** — without a slot the gate could not be satisfied
in the document and the sign-off would live nowhere. The completion predicate gains the clause (the
requirement-layer parallel to DQ-2 orphan answers and the open-terminal component). New flow step **T19**
(generation gate). Guardrail: the mark is a deliberate claim, not an escape hatch — where the intent names a
capability nothing realizes (r2's create-a-list), the honest choice is *build it*.

**Applied to #1/#2 by binding, not marking:** new **c5 "add-list form"** (`form` over `dt-list`) binds r2 in
both (in #2 over the `multi-writer-merge` type, so a created List carries the framework `id`). The implicit
mark would have been false there.

**Rejected.** (a) *Unbound-is-fine silently* — users generate apps missing things they asked for; the trace
chain's whole point is that expressed intent is realized or knowingly disposed. (b) *Require binding always* —
forces artificial components where a requirement is genuinely met by the combination of others.

**Coverage note:** the `realization:"implicit"` slot is **authored-ahead and un-exercised** — the matrix gains
a small open debt (`req:realization-implicit`) until a forcing example claims it honestly (possible #20 fold-in).
This knowingly reopens the zero-debt state.

### To apply

- `schema/v0.md` — `requirements[].realization?: "implicit"` + gate comment; inline Example #1 gains c5. **[done 2026-07-03]**
- `notes/wizard-flow.md` — new **T19** (generation gate); update log. **[done 2026-07-03]**
- `examples/apps/01-*.appspec.json` + `02-*.appspec.json` + both `.md` files — c5 add-list form binds r2. **[done 2026-07-03]**
- `notes/coverage-matrix.md` — `req:realization-implicit` added unchecked (authored-ahead debt). **[done 2026-07-03]**
- `examples/queue.md` + `README.md` — #1/#2 rows note the re-authoring; pointers refreshed. **[pending — wrap-up]**

## 2026-07-03 — Audit mechanical batch: three stale sentences fixed; origin-derivation wording aligned to practice; absent-equals-empty emission convention ratified

The non-decision residue of the 2026-07-03 consistency audit, applied on user say-so in one batch. Three
**stale sentences** (narrative lagging later rulings, no shape impact): T3.5's queue line still routed by the
retired `know`/`do` labels (→ four-category); the schema's P7 note still called the engine-location question
"still open" (closed by DQ-26 re-resolved, 2026-06-22); the schema's coverage paragraph still called the
chrome-config fields "deferred" (filled by DQ-37; componentType values by DQ-45) — that paragraph also gains
T19's mapping. Two **mini-ratifications** (user-confirmed, recommendation accepted): (1) the **origin
derivation rule's wording now matches uniform emitted practice** — a closed `componentType` *or*
`contentNodes` ⇒ `first-party`; `inlayComponentRef` ⇒ `inlay`; `componentType:"open"` ⇒ origin **unset** (the
rule as written had covered only the componentType case; all sixteen documents already behaved this way);
(2) **absent = empty** for optional top-level arrays (`methods`, `widgets`) — a document never emits `[]`;
the six 2026-06 documents that spelled out empties (#8, #14–#18) were normalized and re-validated. (The
audit's remaining cosmetic notes — #3's orphan answer (legal by DQ-2), early-vs-late ID naming styles — are
accepted as-is, no action.)

## 2026-07-03 — DQ-48: the flow-completion batch — T20 view formation; T6's already-on-network branch; T1 app metadata; T19 extended to unplaced components

**Audit-surfaced, resolved as one batch (user-directed).** The consistency audit's flow⇄schema pass found three
schema constructs **no template produces** — the flow's mutations all had legal targets, but three targets had
no producing step. All three are **flow-only** fixes (the constructs already exist; only elicitation was
missing), so no schema shape changes and no document re-authoring.

**(1) T20 — view formation (the big one).** Nothing created a view, named it, or assigned `componentIds` — T10
*requires* ≥2 views before chrome nav can run, and T11 creates only drill-down detail views as a side effect;
every example's `views[]` was authored silently. The T15 story repeated at the view layer (a silent default
hiding a missing step). **Grounded in the inherited ViewsPanel** (`atproto-app-builder`): "+ New View" button,
name input, component-chip placement, and an "Unassigned Components — *N* remaining" tracker. New template
**T20**: trigger = realized components placed on no view; **default = one view holding everything** (the
`view:single` outcome, the slate's commonest shape), elective split (name a view, place components,
order = render order), cross-view reuse allowed (`card:component-reuse`); revisable (evolution event).

**(2) T6 — the already-on-network branch.** T9 and T12 *consumed* `source:"existing-lexicon"` (deferred
field-authoring; the DQ-19 projection picker), but no step elicited the adoption of a published lexicon or its
NSID — T6's "existing" meant existing-in-spec. T6 gains a third option (**already out on the network**, the #5
situation): capture/pick the NSID, create the type with `source:"existing-lexicon"` + `lexicon.nsid` + empty
`fields[]`, skip T7–T9; the projection accretes at T12 (DQ-19), topology follows the read (T13).

**(3) T1 — app metadata.** No step set `app.name`/`description`/`author`. T1 now collects the **name**
(required; the inherited wizard asks it up front) and an optional description; **`app.author` is derived from
the signed-in identity, never asked.**

**(4) T19 extended — the matching clause (user-ratified: one gate, not two).** An unplaced component (named in
no view's `componentIds`) is the same defect class as DQ-47's unbound requirement — expressed intent that
silently ships missing. The generation gate now also checks placement: per unplaced component, **place it**
(queues T20) / **remove it**. Deliberately **no implicit option**: an unplaced component never renders, so
there is no honest "already covered" claim — the asymmetry with requirements is the point.

**Left open deliberately:** `widgets[]` (awaits a NonDataElement-only forcing example — the schema's own note)
and procedure `output` (awaits block-on-Red). **No coverage change:** flow steps open no axes; T20/T6/T1 are
exercised implicitly by every existing example's graph.

### To apply

- `notes/wizard-flow.md` — new **T20**; T6 third branch; T1 metadata; T19 heading + trigger + clause; update
  log. **[done 2026-07-03]**
- `schema/v0.md` — coverage-vs-templates mappings (T1/T6/T19/T20); pointer notes on `app{}`,
  `dataTypes[].source`, `views[]`. **[done 2026-07-03]**
- `notes/coverage-matrix.md` — no change. **[n/a]**
- `README.md` + `examples/queue.md` pointers — at wrap-up. **[pending — wrap-up]**

## 2026-07-04 — DQ-49: the composite slot contract — a composite realizes via `inlayComponentRef` + a new `bindings.slots` fill surface; slotted children stay first-class and leave the view's top level; the composite binds only its own requirement; a supplied slot value is a contract fill, distinct from DQ-46 content

**Run-surfaced (#20, 2026-07-03 — the OQ8 forcing example, first-run posture).** The tabbed home hub built its
full Green prefix (1 answer · 7 reqs · 2 data types · 5 components · 1 view, incl. r6's
`realization:"implicit"` gate pass), then blocked at T15 (confirmed at T12): nothing in the schema could record
a component that takes **other components (and plain values) as bindable inputs** — the closed `componentType`
set has no tabs, `inlayComponentRef` was an opaque AT-URI with no parameter surface, `contentNodes` is static,
`open` would discard the structure the co-spec supplies. Ratified 2026-07-04, the six sub-questions ruled one
by one in conversation.

**Resolution — six rulings:**

1. **Binding shape.** The builder's fills live in a new **`bindings.slots`** object on the composite's
   component entry, alongside the existing binding surfaces. Keys are the slot names the definition declares;
   each value is either a **component reference** (an id from `components[]`; a list where arity allows) or a
   **supplied plain value** (e.g. tab label text).
2. **Definition resolution.** The **DQ-19/DQ-33 thin-reference pattern is CONFIRMED** for composites: the
   wizard consults the published definition live at authoring — the contract drives the slot-filling dialog —
   but the document stores only the pointer plus the fills, never a copy. The pointer is the **existing
   `inlayComponentRef`**: this ruling gives that realization a parameter surface rather than inventing a third
   realization kind. A future *curated* composite would use the same `bindings.slots` under a closed
   `componentType`; promotion stays DQ-7's pathway (not this ruling's call).
3. **Slot arity + enforcement.** **The definition decides** each slot's capacity — exactly one component or an
   ordered list — and may also constrain what fills a slot. Enforcement runs a **three-rung ladder**: (a) a
   fill declared in our own document (a closed `componentType`) is checked directly against its declared kind
   and data bindings; (b) an outside (inlay) fill is checked against the fetched definition's **self-declared
   shape**, when one is present — the author's word, a declaration not a verification; (c) with no declaration
   anywhere (or an `open` fill), the wizard surfaces the slot's stated requirement and the **builder confirms
   the fit**. Value-shaped slots are always rung (a). Constraints range over **declared facts** (component
   kind, data bindings) — never rendered output, which is design, extruded from the model. An ordered-list
   slot introduces no new layout language: it is the same flat ordering views already use. Constraints are
   optional and often rightly absent (a tab panel takes *anything* — that is its purpose); they earn their
   keep where the composite reads from or drives its fill (a stat card's single-number source).
4. **Tree bookkeeping.** Slotted children **stay first-class in `components[]`** with all their own bindings —
   every trace line survives — and **leave the view's `componentIds`**: the composite alone sits there and
   represents them. Sitting in a slot **counts as placed** at T19's gate. The meaning shift is deliberate and
   explicit: `components[]` = every part that exists; a view's `componentIds` = the *top level* of that page.
5. **Requirement linkage.** The composite binds **only its own requirement** (#20: r7, the tab-switching
   `do-ui`); children keep theirs. Every requirement keeps exactly one realizing component (the DQ-46/DQ-47
   one-realization honesty); "what does the composite contain?" is answered by its slots, not its
   `requirementIds`.
6. **Value-shaped slots vs. DQ-46.** A supplied slot value is a **contract fill** — an input the definition
   demands, meaningless standing alone (a tab label, a button caption) — genuinely different in kind from
   DQ-46's **freestanding content**, which stands on the page in its own right. Both rulings coexist; the
   working test: *could this text stand alone on the page and still make sense?* This ruling explicitly does
   **NOT** open the dormant `widgets[]` question — adjacency noted only.

**Rejected.** *Arity:* exactly-one-per-slot (forces a do-nothing wrapper — exactly the semantics-free grouping
DQ-46 extruded) and always-a-list (a definition could never say "exactly one goes here"). *Bookkeeping:*
double-listing in both view and composite (names the child twice; the generator can't tell whether to also
render it standalone) and nesting children inside the composite's node (buries their bindings; breaks
first-class traceability). *Linkage:* union-of-children (two components claim one requirement; the gate loses
its crisp answer) and children-only (r7 is genuinely the composite's behavior — leaving it unbound would force
a false implicit mark). *Labels:* labels-as-components (a full catalog entry per two-word label; erases
value-shaped slots, which the OQ8 proposal explicitly included).

**Boundaries.** In-wizard **authoring** of composite definitions stays out of scope (the wizard selects and
binds; authoring belongs to Inlay tools — the OQ8 proposal's own boundary). The **definition format** itself
(including its per-slot arity/constraint declarations and self-declared shape) is future, outside-this-repo
work: the ruling records what the wizard *consumes*, not a format spec. **Resolves OQ8.**

### To apply

- `schema/v0.md` — `bindings.slots` shape + composite notes on `inlayComponentRef`, `views[].componentIds`.
  **[done 2026-07-04]**
- `notes/wizard-flow.md` — T12 composite branch (slot-filling sub-flow + enforcement ladder); T15 linkage NB;
  T19 placed-in-slot clause; T20 top-level note; update log. **[done 2026-07-04]**
- `notes/open-questions.md` — OQ8 marked resolved. **[done 2026-07-04]**
- `notes/decisions-queue.md` — DQ-49 marked promoted. **[done 2026-07-04]**
- Completion run → #20 (form/realize `c-tabs`, emit the AppSpec, coverage: new composite/slot-contract axis +
  the `req:realization-implicit` tick, clearing the matrix's last debt). **[delegated 2026-07-04]**
- `README.md` + `examples/queue.md` pointers — at wrap-up. **[pending — wrap-up]**

## 2026-07-11 — Step-1 transcription batch: binding arrays optional; absent-=-empty extended (emit-omit / read-lenient); the `//` annotation convention documented

The first three findings of `builder/transcription-notes.md` (the C4 step-1 types pass), ratified in
conversation and applied as one mechanical batch. No construct changes — emission-convention seams only.

**(1) `bindings.requirementIds` and `bindings.dataTypeIds` are optional** (finding 1). The schema block wrote
both unmarked (reading as required) while the schema's own inline Example #1 omitted `dataTypeIds` on its
content component and emitted #11 wrote `[]`. Ruled optional — a component only binds what its job involves:
content components bind no data, chrome nav binds `viewIds` not data (and realizes no requirement —
navigation is view structure, DQ-6), and a method-bound read's `methodIds` subsumes its output type.

**(2) Absent = empty, extended and two-sided** (findings 1+2). The 2026-07-03 convention (naming `methods`/
`widgets`) now covers the top-level collections (**`dataTypes`** joins) **and the binding arrays**, with the
user's two-sided rule: an **emitter omits** an empty optional array (never writes `[]`), and a **loader is
lenient** — an explicit `[]` in a hand-written or foreign-tool document is treated as identical to absence.
One story document-wide: absence and emptiness mean the same thing; emitters prefer absence.

**(3) The `//` annotation convention is now stated in the schema** (finding 3). Emitted documents carry
`//`-prefixed keys (`"//"`, `"//topology"`, …) as hand-authored rationale; `schema/v0.md` never said so.
Now documented as non-normative annotations: loaders strip them before validation, and document comparison
is **structural** (annotations stripped, key order insignificant) — an engine never emits them, so the C4
replay harness cannot target byte-equality against hand-authored documents.

Sweep finding during application: the step-1 note under-counted — **six** documents carried empty binding
arrays, not just #11 (#6, #9, #12, #13, #20 too — ten occurrences across one-liner and multi-line shapes).
All normalized and re-validated; a full-corpus sweep confirms no `[]` remains for any optional array.

### To apply

- `schema/v0.md` — Document-conventions preamble under *Shape* (absent-=-empty extended + `//` annotations);
  `requirementIds?`/`dataTypeIds?` marked with comments; the pre-`methods` convention comment updated.
  **[done 2026-07-11]**
- `examples/apps/` — #6, #9, #11, #12, #13, #20 normalized (empty binding arrays removed); all 18 documents
  re-validated as JSON. **[done 2026-07-11]**
- `../appspec-wizard` `src/types/appspec.ts` — `requirementIds` marked optional (matching `dataTypeIds`);
  transcription-note comment replaced by the ruling; `npm run typecheck` clean. **[done 2026-07-11]**
- `builder/transcription-notes.md` — findings 1–3 marked resolved. **[done 2026-07-11]**
- `README.md` + `examples/queue.md` pointers — at wrap-up. **[pending — wrap-up]**

## 2026-07-12 — Sub-object field kinds are T9's menu minus `a list of …` (transcription finding 5; supersedes DQ-15's frozen kind list)

**Surfaced by the C4 step-1 types pass** (`builder/transcription-notes.md` finding 5), ratified in
conversation. DQ-15's scope guard listed a sub-object's legal field kinds as "scalar / reference / enum /
blob" — a snapshot of the kinds that existed on 2026-06-01, stale once `external-id` (DQ-25), `provenance`
(DQ-41), and `record-snapshot` (DQ-43) arrived. The transcription had gone maximally permissive (anything
but a nested object-list) and flagged the gap.

**The ruling — defined by reference to T9, not by a list:** an `object-list` sub-object's fields are
**whatever T9 offers the user, minus `a list of …`** — today: text / number / yes-no / date / reference /
enum / blob / **external-id** (which joins; a track in an album's track-list carrying a MusicBrainz id is
sensible). Excluded, each for its own reason:

- **`object-list`** — the DQ-15 one-level nesting cap, unchanged ("revisit only if an example forces
  deeper nesting" stands).
- **`id` / `provenance` / `record-snapshot`** — not by the nesting cap but by their nature: **record-level
  framework machinery** (merge identity is rkey-based; per-record provenance attaches to whole imported
  records; a record-snapshot is derived, never authored). A sub-object has *no independent identity* by
  DQ-15's own embed rule, so identity machinery inside one is incoherent, not merely disallowed. None is
  T9-selectable anywhere, so the exclusion holds **by construction**.

**Why by-reference:** self-maintaining — a future user-selectable kind joins the recursion automatically;
reserved kinds never do. DQ-15's staleness (a frozen list drifting behind additive growth) cannot recur.
Rejected: the fully-permissive transcription reading (would legalize record-level machinery in sub-objects);
re-freezing an updated list (recreates the staleness). Lexicon note: the Lexicon spec allows deeper nesting
and any property kind here — the cap and exclusions are wizard-altitude choices, legal for a compiler to
impose (stricter than target, never looser).

### To apply

- `schema/v0.md` — the `fields?` sub-object comment restated (T9-by-reference + both exclusion reasons).
  **[done 2026-07-12]**
- `notes/wizard-flow.md` — T9-object response mode restated over T9's menu minus `a list of …`; update log
  entry. **[done 2026-07-12]**
- `../appspec-wizard` `src/types/appspec.ts` — `SubField` narrowed to exclude `IdField` / `ProvenanceField`
  / `RecordSnapshotField` (was: only `ObjectListField`); typecheck clean; both emitted object-lists (#3
  intervals, #8 visibleInterests) verified compliant. **[done 2026-07-12]**
- `builder/transcription-notes.md` — finding 5 marked resolved. **[done 2026-07-12]**
- `README.md` + `examples/queue.md` pointers — at wrap-up. **[pending — wrap-up]**

## 2026-07-17 — Step-1 findings triage complete: branch/kind-scoped `?` marks are required within their branch or kind (findings 6+7); findings 4 and 8 closed

**Surfaced by the C4 step-1 types pass** (`builder/transcription-notes.md`), ratified in conversation.
The four remaining findings close without a construct change; the step-1 triage is complete.

**(6) Chrome-nav branch fields are required within their branch.** The DQ-37 nav block flattens its
three branches (menu / forward-back / direct) into one shape, so `items` / `pageOrder` / `links` each
read `?`. Ratified: those `?` marks are **branch-scoped, not omittable** — once `navControlType` picks
a branch, that branch's field is required (a menu without items is nothing). The types already encode
this; the schema block now states it.

**(7) Content-node fields are required within their kind.** Same shape-flattening: `text` is required
on the five text kinds (heading/paragraph/caption/infoBox/banner), `src` on image / external-media,
`mediaKind` on external-media. Ratified identically; stated in the schema's contentNodes block.

**(4) The procedure branch stays on faith** — deferred to the future procedure forcing example,
already tracked in `examples/queue.md` (*Next up*: procedure `output`). No action now.

**(8) The unexpressible-constraints list** stays where it is — the `src/types/appspec.ts` header, the
future step-3 validator's checklist. Closed as noted; the log entry is kept (the "eight findings"
count is referenced elsewhere).

### To apply

- `schema/v0.md` — requiredness comments added to the nav block and the contentNodes block.
  **[done 2026-07-17]**
- `builder/transcription-notes.md` — findings 4/6/7/8 marked resolved; header notes the triage
  complete. **[done 2026-07-17]**
- No `notes/wizard-flow.md` change (the flow doesn't restate field-level requiredness) and no types
  change (they already encoded the ratified reading).
- `README.md` + `examples/queue.md` pointers — at wrap-up. **[pending — wrap-up]**

## 2026-07-21 — T9 gains a third elicitation beat: required or optional, asked per field (transcription finding 17)

**Surfaced by the C4 step-2 catalog pass** (`builder/transcription-notes.md` finding 17), ratified in
conversation. Every emitted field carries `required` and it does real work (#1's item `name` is
required, its `list` reference optional), and the interaction principles name optionality alongside
cardinality and type as structural guidance — but T9's steps elicited only name → type, so the flag's
value came from nowhere. The hand-simulated runs never noticed (the human playing wizard wrote sensible
flags into the emitted document); the transcription was the first consumer that couldn't, and carried
the flag in T9's answer shape pending this ruling.

**The ruling — a third beat in T9:** field name → field type → **required or optional**, a
`closed-choice` question per field ("Must every *<type name>* have this, or is it optional?"). The
flag is the user's judgment, elicited where the field is authored.

Rejected: **folding it into the type step** (pairing every type option with a required/optional
toggle complicates the closed-choice interaction shape for no saved question — the beat is cheap
because it is binary); **defaulting + revisit-later** (the emitted flag would encode a default, not a
judgment, and the step-3 replay of the 17 committed sessions could not reproduce the fixtures' genuine
true/false mix from a straightforward answer script); **inference from the field name** (barred
outright by the no-AI-parsing principle — there is no inference path, only ask or default).

**Scope:** applies inside **T9-object's nested loop by construction** — the 2026-07-12 finding-5
ruling defines that recursion as re-entering T9's own menu, so the third beat rides along. Reserved /
auto-added fields (`id`, `provenance`, `_userEdited`, `record-snapshot`) are never T9-authored, so
they are untouched. No schema change (`required` is already on every field); no bearing on DQ-50.

### To apply

- `notes/wizard-flow.md` — T9's prompt and response mode gain the third beat; update log entry.
  **[done 2026-07-21]**
- `../appspec-wizard` `src/templates/t9-field.ts` — header comment replaced by the ruling; prompt
  placeholder extended. The answer shape already carried the flag — no shape change; typecheck clean.
  **[done 2026-07-21]**
- `builder/transcription-notes.md` — finding 17 marked resolved. **[done 2026-07-21]**
- `README.md` + `examples/queue.md` pointers — at wrap-up. **[done 2026-07-21]**

## 2026-07-22 — A data-bound requirement records its own data/method edge: `requirements[].dataTypeIds` / `methodIds` (transcription finding 9; methods ruled symmetrically)

**Surfaced by the C4 step-2 catalog pass** (`builder/transcription-notes.md` finding 9), ratified in
conversation. The schema landed T6's attachment on `components[].bindings.dataTypeIds` — but
components are only formed at T15, so between T6 and T15 the requirement→dataType choice had no
document slot and the transcription held it in session state (`dataAttachments`; likewise
`methodAttachments` for T16's pre-component tie). A working document saved mid-interview would
forget its T6 answers and re-ask them on reload.

**The ruling — the requirement carries the edge, permanently:** `requirements[].dataTypeIds?` and
`methodIds?` (both id-reference arrays, only on the data-bound types `do-data`/`read`), written by
**T6** (existing / already-on-network routes), **T8** (the `new` route, on naming), and **T16**
(the pre-component method tie); **T15 copies** the grouped requirements' edges onto the formed
component's `bindings` — the realized landing spot, unchanged.

**Grounding:** restores the inherited wizard's **primary** edge — in `atproto-app-builder`
(`src/types/wizard.ts`) `Requirement.dataTypeIds` links to record types and **components carry no
data reference at all**; the section order is requirements → data → components. The canonical doc's
linkage chain (Requirement → Data type → Component → View, first-class and visible) becomes
document-explicit, and its completion-rule example ("every do-requirement has ≥1 data type") becomes
checkable. Not purely redundant with component bindings: a fan-in component binding several
requirements and types loses the per-requirement pairing (which of #6's place-detail types belongs
to "see a place's info" vs "show all reviews"); the requirement edge keeps it. References both ways
— no data duplication; the validator checks the edges agree where they overlap.

Rejected: **session-state only** (the resumable artifact becomes a document+session bundle; a
document alone under-states progress); **a temporary slot consumed at T15** (the schema stops
describing finished documents — a field that exists to be deleted, plus a lifecycle rule and a
must-be-absent check); **early stub-component formation** (the attachment lands in
`bindings.dataTypeIds` immediately, but T15 becomes a regrouping step over stubs that may not
survive — churn bought for no finer-grained fact).

**Scope:** methods symmetric (`methodIds` — else the model is lopsided and the finding recurs the
day T16 becomes reachable, finding 13). A T6 **skip for now** writes nothing — "asked and declined"
is the session ledger's fact (finding 10, untouched). An **implicit-marked** requirement may stay
bare (#20's r6 — its run answered T6 "skip for now"; the DQ-47 mark satisfies the gate). Fixture
edges derived from each requirement's realizing component, finer-grained where the co-spec
disambiguates (#6: r2 = dt-review + the query; r4 = dt-place; r7 = dt-place only — the search
method belongs to r6). New validator line: a bound requirement's `dataTypeIds`/`methodIds` must
each be carried by ≥1 of its realizing components. No bearing on DQ-50.

### To apply

- `schema/v0.md` — the two slots + commentary in the requirements block; do-data/read type notes;
  inline Example #1 requirements gain their edges. **[done 2026-07-22]**
- `notes/wizard-flow.md` — T6/T8/T15/T16 mutation wording; update log entry. **[done 2026-07-22]**
- `../appspec-wizard` — `Requirement` type + validator checklist line (`types/appspec.ts`);
  `SessionState.dataAttachments`/`methodAttachments` removed (`support.ts`); T6 trigger reads the
  document, T6/T8/T16 mutations write it, T15 copies (`t6/t8/t15/t16`). Typecheck + 55 tests clean.
  **[done 2026-07-22]**
- Fixtures — all 17 emitted `.appspec.json` documents (14 data-bearing) gain requirement edges, in
  `examples/apps/` and re-frozen into `../appspec-wizard/fixtures/`. **[done 2026-07-22]**
- `builder/transcription-notes.md` — finding 9 marked resolved. **[done 2026-07-22]**
- `README.md` + `examples/queue.md` pointers — at wrap-up. **[done 2026-07-22]**

## 2026-07-23 — The asked/answered ledger is session state, owned and persisted by the engine — never a document slot (transcription finding 10)

**Surfaced by the C4 step-2 catalog pass** (`builder/transcription-notes.md` finding 10), ratified in
conversation. Several template outcomes legally change nothing in the document, so "not yet asked"
and "asked — declined / took the default" produce byte-identical documents and a trigger reading
only the document would re-fire forever: T3's answer-zero classification (an answer that maps to no
requirement), T4/T5's confirmation of a T3.5-pre-filled description, T10's declined default menu
(the legal DQ-34 `view:multi` outcome), T11 species A's "nothing", T17's manual default. T2's
"new line of thought" firing is likewise a user event no document state could encode.

**The ruling — Option A, session-owned:** the ledger lives in **session state** (the transcription's
`SessionState.asked`, keyed `${templateId}:${target}`), never in the document — neither the working
document nor the emitted AppSpec. The **step-3 engine owns its lifecycle and persists the session
state alongside the working document**, so a normal resume restores both files and no question is
re-asked. The emitted AppSpec stays purely declarative — what the app *is*, never how the interview
went. The graceful degradation is explicit and accepted: a document loaded **without** its session
file re-asks the already-declined questions — nothing is lost or corrupted, and each re-answer is a
one-tap decline.

**Why the finding-9 precedent does not transfer:** finding 9 moved an edge *into* the document
because it is design content — which data serves a requirement is part of what the app **is**.
Asked/answered is interview history with no runtime meaning; the generated app does not care. Nor
does the DQ-47 pattern (the explicit `realization:"implicit"` document mark for one declined state)
generalize: that mark exists because the **completion gate itself** must distinguish
deliberately-unbound from not-yet-considered. None of finding 10's cases bears on completion
judgment — the gate-clean invariant is document-computable without the ledger (the step-2 test
asserts exactly this: the gate triggers find nothing in complete documents under an *empty*
session, while the ledger-dependent triggers are exempt — they legitimately re-fire, which *is*
the accepted degradation).

Rejected: **(B) a working-document ledger stripped at emission** — the working and finished document
shapes diverge, and the schema would define a section that never appears in any finished spec (the
same objection that killed finding 9's temporary-slot option); **(C) a per-outcome document mark,
the DQ-47 pattern applied everywhere** — fights ratified absent-as-default conventions (DQ-30's
absent-origin-means-manual would become an explicit mark; the absent-=-empty emission convention
likewise), and the T2/T3 cases have no natural node to hang a mark on at all.

**Scope:** finding 11 (the accepted-as-terminal open realization) is deliberately **not** covered by
this ruling — there the completion predicate itself depends on the state, a genuinely stronger claim
to a document slot; it is triaged separately. Finding 9's document-side edge is untouched. No schema
change; no bearing on DQ-50 beyond the ledger being an input the triggers may consult, which the
catalog already models.

### To apply

- No `schema/v0.md` change — the ruling is that the document deliberately carries nothing.
- `notes/wizard-flow.md` — the two-layers section states where no-trace outcomes live; update log
  entry. **[done 2026-07-23]**
- `../appspec-wizard` `src/templates/support.ts` — `SessionState`/`asked` comments cite the ruling
  (session-owned by design; engine persists alongside the working document). **[done 2026-07-23]**
- `builder/transcription-notes.md` — finding 10 marked resolved. **[done 2026-07-23]**
- `README.md` + `examples/queue.md` pointers — at wrap-up. **[done 2026-07-23]**

## 2026-07-25 — An open realization records its acceptance and its description in the document: `acceptedAsTerminal` + `openDescription` (transcription finding 11)

**Surfaced by the C4 step-2 catalog pass** (`builder/transcription-notes.md` finding 11), ratified in
conversation. An open realization (`componentType:"open"`) is a **blocking hole by default** — the
spec is incomplete until the closed set grows or another realization is chosen — but the user may
explicitly accept it as terminal (DQ-15/16/17 session, 2026-06-01). The emitted document looked
byte-identical either way, so the completion predicate could not be evaluated from a loaded
document; the transcription had parked the acceptance in session state (`SessionState.acceptedOpen`).
The user's free-text description of the uncovered kind — the *only* record of what the component is,
since no render derives from an open realization — likewise had no slot, and was folded into the
component's `name` (T12's append; every fixture's open component carries a sentence-long name).
Not an edge case: **13 open components across 9 of the 17 fixtures**, all accepted as terminal —
the standard realization for compound affordances (input-atop-list, fork pickers, generate/sync
triggers).

**The ruling — both halves are document slots on the component, scoped to the open realization:**

1. **`components[].acceptedAsTerminal?: true`** — the user's block-or-accept sign-off, legal only
   alongside `componentType:"open"`. **Absent = still a blocking hole** (absent-as-default: absence
   is the unmarked, blocking state; the mark's presence is the deliberate sign-off). The completion
   predicate becomes fully document-computable: it permits an open-realization component **iff
   marked** — the component-layer twin of DQ-47's `requirements[].realization:"implicit"`, ratified
   for the same reason ("no expressed intent is silently forgotten at generation").
   `SessionState.acceptedOpen` dissolves, as finding 9's holding pens did.
2. **`components[].openDescription: string`** — the user's description of the uncovered kind,
   **required with `componentType:"open"`** (it is the realization's entire content), illegal
   otherwise. Open-scoped rather than a general `description` (promote-on-evidence, DQ-7: nothing
   has forced a description on closed realizations — they derive their render; a general field
   would sit empty or hold decoration). `name` returns to being a short label.

**Why the finding-10 precedent does not transfer (and DQ-47's does):** the precedent grid is clean.
DQ-2 orphan answers are *permitted by default* — nothing to record. Finding 10's declined defaults
have *no completion consequence* — session ledger, re-ask as graceful degradation. DQ-47's unbound
requirements **block by default and the user's sign-off unblocks** — a document mark, so the gate
reads from the document. Finding 11 is structurally DQ-47's case, not finding 10's; and by the
finding-9/10 distinction, accepting an open realization as terminal is a **design judgment about
the document** (this spec is complete *with* this hole), not interview history.

Rejected: **(B) stay session-side, completion session-relative** — costlier than finding 10's
accepted degradation: those re-asks were one-tap no-ops, but here the emitted artifact could not
say whether its holes were signed off, and the generation gate would stop being document-computable
— which DQ-47 just established it must be; **(C) split the type value (`"open"` /
`"open-accepted"`)** — encodes a state in the realization vocabulary, two names for one kind of
component; **(D) a general `components[].description`** — see (2) above.

**Scope:** the two-register model (DQ-7/DQ-35) untouched — `open` still sets no `origin`; the
community→closed-top promotion pathway unchanged. T15's consumer-cardinality call and the DQ-20
no-data-input pattern unchanged (their outcome now *records* itself). No bearing on DQ-50.

### To apply

- `schema/v0.md` — the two slots on the components block; the `"open"` commentary sharpened
  (completion permits an **accepted** open component; unaccepted blocks). **[done 2026-07-25]**
- `notes/wizard-flow.md` — T12's open mutation records both slots; two-layers parenthetical
  resolved; update log entry. **[done 2026-07-25]**
- `../appspec-wizard` — `Component` gains the two fields; `SessionState.acceptedOpen` removed;
  T12's mutation writes the document (no name-append fold); typecheck + tests. **[done 2026-07-25]**
- Fixtures (both repos) — the 13 open components: `name` → short label, description →
  `openDescription`, `acceptedAsTerminal: true`. **[done 2026-07-25]**
- `builder/transcription-notes.md` — finding 11 marked resolved. **[done 2026-07-25]**
- `README.md` pointers — at wrap-up. **[done 2026-07-25]**

## 2026-07-26 — T4/T5's non-data branches route through T15 before T12 (transcription finding 12; stale prose corrected)

**Surfaced by the C4 step-2 catalog pass** (`builder/transcription-notes.md` finding 12), ratified in
conversation. T4's and T5's Queues lines sent the non-data branches (`do-ui`, `show`) to "T12
directly" — prose written before T15 (component formation) existed (2026-06-07) and never updated.
You cannot realize a component before one is formed, and skipping T15 would skip its marquee call for
`do-ui` (the one-vs-two choice when an input feeds a read) and the reuse decision for `show`. The
flow doc's own onboarding diagram already routed both through T15; the catalog transcribed the
diagram. **Ratified: the transcription is right — the two prose lines updated to queue T15, then
T12.** Doc-only; no schema, types, or fixture change.

### To apply

- `notes/wizard-flow.md` — the two Queues lines (T4 line ~464, T5 line ~477) reroute through T15;
  update log entry. **[done 2026-07-26]**
- `../appspec-wizard` — `t4-user-action.ts` / `t5-display.ts` transcription-note comments replaced
  by the ruling (routing already correct). **[done 2026-07-26]**
- `builder/transcription-notes.md` — finding 12 marked resolved. **[done 2026-07-26]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-07-26 — T6 gains a read-serving follow-up, asked for every read: T16's elicited routing (transcription finding 13)

**Surfaced by the C4 step-2 catalog pass** (`builder/transcription-notes.md` finding 13), ratified in
conversation. T16 — the only template that authors a `methods[]` node — was **unreachable**: its
trigger said "reached from T6 when the read's source is an aggregation … or a derivation," but T6's
option set (existing / new / already-on-network / skip) had no such branch. The hand-simulated runs
never noticed (the co-spec named the query and the human went there); a product user has no co-spec,
so the #6/#9 layer could never be authored. The transcription marked T16 `queuedOnly` to keep the gap
visible. The DQ-48 category: a producing-template gap.

**The ruling — a follow-up on T6's `read` branch, asked for every read.** After the type question is
answered, a `read` requirement gets one more `closed-choice` question: **direct** (read straight from
the records — the common case; proceed as usual) / **gathered across everyone** (→ T16, appview
species) / **worked out by the app** (→ T16, computed species). One cheap question in the common
case — the accepted T17-manual-default posture; no gating heuristic (any "only ask when plausibly
needed" test would be inference, barred by the no-AI-parsing principle).

Rejected: **a fifth T6 menu option** (the literal DQ-48 fix shape) — serving is orthogonal to *which
thing*: #6's aggregated read binds `dt-review`, an existing-in-spec type, so one single-choice menu
cannot carry both answers; **staying `queuedOnly`** — honest but defeats the product (method
authoring unreachable).

**Scope:** the follow-up **composes with** the type question — a method-served read keeps its
`dataTypeIds` edge from T6 and T16 adds `methodIds` (the shape both fixtures already carry). A read
served by an external publisher's own infrastructure (#5's Bluesky feed) answers **direct** — T16
authors *this app's* method; the external aggregation is the publisher's business (topology
`read-appview` via T13, no `methods[]` node). A `skip for now` defers the follow-up with the type
question. T16 stays trigger-empty in the catalog (`queuedOnly` — its routing is an elicited answer,
not graph state), now with a real route in. Discharges the finding-9 scope note's anticipation ("the
day T16 becomes reachable"). No schema or fixture change (#6/#9 already carry both edges).

### To apply

- `notes/wizard-flow.md` — T6 gains the read-serving follow-up bullet; T16's trigger names the
  route; onboarding diagram edge re-sourced from T6; the worklist-driven prose drops T16; update
  log entry. **[done 2026-07-26]**
- `../appspec-wizard` — `t6-attach-data.ts`: `readServing?` on the answer shape, queues route T16,
  prompt + notes updated; `t16-method.ts`: header comment replaced by the ruling (`queuedOnly`
  stays); typecheck + tests. **[done 2026-07-26]**
- `builder/transcription-notes.md` — finding 13 marked resolved. **[done 2026-07-26]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-07-27 — T17 queued for every owned type: the trigger loses its co-spec dependence (transcription finding 14)

**Surfaced by the C4 step-2 catalog pass** (`builder/transcription-notes.md` finding 14), ratified in
conversation. The flow fired T17 (record origin) only "when the co-spec says this owned type's
records come from a non-manual source" — yet its own option set carries the manual default "I add
them myself." The co-spec is a design-time artifact of the worked examples; a product run has none,
so the conditional trigger left no path to seeded/generated/community origins at all.

**The ruling — T13 queues T17 for every owned (`source:"new"`) type.** The manual default answers it
away in one step, so the common case (groceries, reviews, ratings) costs one extra question and
writes no `origin`; the outcome lives in the session asked/answered ledger (finding 10, which
already listed T17's manual default as an asked outcome). This is the posture finding 13's ruling
already named for T6's read-serving follow-up — "the accepted T17-manual-default posture" — and the
same principle bars the alternative: any "only ask when plausibly non-manual" gate would be
inference over free text, barred by the no-AI-parsing principle.

Rejected: **keeping the conditional trigger** — non-functional without a co-spec (no route to
non-manual origins); **a gating heuristic** — barred as above.

**Scope:** ratifies the transcription's existing behavior — the catalog queued T17 for every owned
type from the start (T13's queues, session-guarded in T17's trigger). Doc-only; no schema, code, or
fixture change.

### To apply

- `notes/wizard-flow.md` — T13's Queues line and T17's trigger reworded to ask-everyone; update log
  entry. **[done 2026-07-27]**
- `../appspec-wizard` — `t13-topology.ts` / `t17-origin.ts` transcription-note comments replaced by
  the ruling (behavior already correct); typecheck + tests. **[done 2026-07-27]**
- `builder/transcription-notes.md` — finding 14 marked resolved. **[done 2026-07-27]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-07-27 — Existing-lexicon cardinality is snapshotted from the published lexicon at T12 (transcription finding 15)

**Surfaced by the C4 step-2 catalog pass** (`builder/transcription-notes.md` finding 15), ratified in
conversation. T6's already-on-network branch skips the whole data-modeling sub-flow (T7–T9), so
nothing ever elicits an existing-lexicon type's `cardinality` — yet the schema requires it, both
fixtures that use the branch (#5 `dt-post`, #9 `dt-follow`) emit `cardinality:"collection"`, and it
is consumed downstream (T11's parameterizes trigger fires only for collection types — #5 is exactly
that case). The transcription left it unset on the working type, a visible hole.

**The ruling — snapshot it from the published lexicon at T12, never ask.** The reason T9 is skipped
for these types is that the published lexicon owns the shape (DQ-19); cardinality is part of that
same shape, and an ATProto lexicon encodes it — a record type declares its record-key scheme, and
`literal:self` means one record per user (singleton, e.g. a Bluesky profile) while the ordinary
`tid` key means many (collection). T12 already posits a live consultation of the lexicon as the
field-picker source; the same lookup snapshots `cardinality` onto the type alongside the field
projection (write-once — a later binding of the same type finds it set). Between T6 and T12 the
working type carries the same kind of hole its `fields[]` already does.

Rejected: **an extra T6 question** (the finding-14 ask-everyone posture) — that posture applied
where the answer was the user's call (origin); here the user would be asked to state a fact about
someone else's lexicon, which they can get wrong, and T7's phrasing ("a thing you keep several
of?") doesn't even fit external reads the user keeps nothing of; **a silent `collection` default**
— fights the no-silent-default convention (DQ-8's posture); **making `cardinality` optional for
existing-lexicon types** — both fixtures carry it and T11 consumes it regardless of source, so the
hole would just move downstream.

**Scope:** no schema shape change (`cardinality` stays required at emission) and no fixture change
(#5/#9 already say `collection`, matching their lexicons' record keys). The live consultation
remains an authoring-time-only dependency, exactly as DQ-19 bounded it — nothing new is resolved
downstream; the snapshot persists in the self-contained document.

### To apply

- `schema/v0.md` — the `cardinality` line's comment names the second setter: T7 for
  `source:"new"`, T12-snapshot for `source:"existing-lexicon"`. **[done 2026-07-27]**
- `notes/wizard-flow.md` — T6's already-on-network mutation notes cardinality is not asked; T12's
  DQ-19 projection bullet gains the snapshot; update log entry. **[done 2026-07-27]**
- `../appspec-wizard` — `t12-realization.ts`: `LexiconFieldPick` carries the snapshotted
  `cardinality`, the mutation writes it write-once; `t6-attach-data.ts` / `support.ts`
  transcription-note comments replaced by the ruling; typecheck + tests. **[done 2026-07-27]**
- `builder/transcription-notes.md` — finding 15 marked resolved. **[done 2026-07-27]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-07-28 — T3's answer-zero and fan-out become stated escape choices (transcription finding 16)

**Surfaced by the C4 step-2 catalog pass** (`builder/transcription-notes.md` finding 16), ratified in
conversation. T3 classifies an answer by two closed questions (substrate, then actor), and every way
of answering them lands in one of the four cells — yet the flow describes two other outcomes those
questions can never produce. **Answer-zero:** an answer may classify to nothing (#4's "make it look
nice"), and the flow diagram draws a "nothing" arrow out of T3, but no stated choice reaches it.
**Fan-out:** a read+UI intent (#3's a3 "start a preset") classifies into *two* cells — `read` and
`do-ui`, differing on both axes, so no single answer to one question gets there — and T3.5's
mutation line said "type from T3" (singular), which doesn't cover two cells.

**The ruling — both exits are stated escape choices offered alongside the two questions.**
**"Neither — record it and move on"** is the answer-zero exit: the answer stays a recorded node with
no requirement edge (DQ-2), exactly as the flow's answer-zero bullet describes. **"Both — this reads
data *and* has me act on it"** is the fan-out: the answer classifies into the `read` and `do-ui`
cells, in that order, and T3.5 materializes the two requirements. The user picks; nothing is
inferred (no-silent-default, no-AI-parsing). T3.5's mutation line is reworded: each created
requirement takes its own type, defaulting to T3's classification cells in order — one cell for a
single classification, `read` then `do-ui` for a fan-out.

Rejected: **leaving the mechanics unstated** (fix only the wording gaps) — the elicitation hole
survives, merely acknowledged, and the UI build would surface it again; **re-asking the two
questions per piece** — deciding how many pieces an answer breaks into is T3.5's job (the A′
decision put granularity in its own revisable step), so this smears T3.5 back into T3; **retiring
T3's fan-out and routing it through T3.5's break-down** — contradicts the standing framing that the
classification itself is two cells, removes a transcribed variant (a real code change), and leaves
break-down piece-type elicitation unanswered.

**Scope:** doc wording plus one line of catalog surface — the transcription already accepted both
answer variants (`T3Answer`'s `answerZero` and `fanOut` arms) and offered the neither choice; only
the both choice joins the offered list. No schema, fixture, or behavior change.

### To apply

- `notes/wizard-flow.md` — T3's elicitation states the two escapes; the fan-out and answer-zero
  bullets name their eliciting choice; T3.5's mutation line reworded per-piece; update log entry.
  **[done 2026-07-28]**
- `../appspec-wizard` — `t3-classify.ts`: the both escape joins the offered choices, finding-16
  comments replaced by the ruling; `t3-5-granularity.ts`: per-piece type comment cites the ruling;
  typecheck + tests. **[done 2026-07-28]**
- `builder/transcription-notes.md` — finding 16 marked resolved. **[done 2026-07-28]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-07-30 — T18 derives its two requirements itself, user-confirmed, hung off the re-syncing type's answers (transcription finding 18)

**Surfaced by the C4 step-2 catalog pass** (`builder/transcription-notes.md` finding 18), ratified in
conversation. T18 (the conflict-review flow) fires when an owned type re-syncs from a source and the
user chose `onConflict:"ask-user"` at T17 — for *any* such type, not just #18's calendar. It sets up
the proposed-update type plus two components (the inbox listing pending proposals; the per-field
resolver), and both components bind requirements — but nothing upstream authors those requirements.
Fixture #18 binds ordinary requirements (r4/r5) because its scripted answer happened to say "asks me
field by field whether to keep mine or take theirs," so T3.5 break-down produced them; a product
run's user declares the intent only by picking **ask-user from T17's closed menu**, so T18 would
arrive with nothing to bind. The transcription punted (driver-supplied requirement ids) — the
finding-14 shape again: a path that worked only because the worked example's co-spec fed it.

**The ruling — T18 creates the two requirement nodes itself, pre-filled and user-confirmed.** The
construct's *shape* is the framework's (DQ-43 dictates an inbox and a resolver — that is what
ask-user means); only the wording is the user's. T18's elicitation presents both requirements
pre-filled and editable, alongside the type-naming beat it already has:
- a `read` — "see the source changes waiting on **[type] records** you've edited";
- a `do-data` — "resolve a proposed update to a **[type] record**: keep your value or take the
  source's, field by field."
The attributive type-name pattern ("[event] records", never a guessed plural) keeps the template
safe for any type name, and every domain word in the pre-fill is the user's own type name
re-displayed — nothing parsed, nothing invented (no-AI-parsing; the keep-as-one confirm-or-edit
posture). **Provenance:** their `answerIds` point at the answers behind the re-syncing type (#18:
a1) — the T17 ask-user choice is the intent declaration, made as a closed structural choice — and
their `dataTypeIds` at the proposed-update type (the finding-9 requirement-level edge).

Rejected: **ordinary authoring** (require the review intent to arrive as an answer through
T2/T3/T3.5; T18 binds what exists) — re-opens the hole for any user who picked ask-user without
volunteering review language, and forces free-text authoring of a structurally forced construct,
with room to classify it wrong; **requirement-less components** (schema-legal — `requirementIds` is
optional) — the chosen review intent would live nowhere the generation gate can see, and the
fixture would change; **a new framework-derived provenance marker** (empty `answerIds` plus a new
slot) — new schema vocabulary minted on one example, against the DQ-7 promote-on-evidence lean.

**Scope:** no schema or fixture-data change (#18's r4/r5 already have exactly this shape — hung off
a1, typed read/do-data, bound to the proposed-update type); the producing step moves from T3.5 to
T18. Code change in the catalog: T18's answer shape carries the two confirmed descriptions and ids,
its mutation pushes the requirement nodes. Fixture #18's narrative comments re-narrate r4/r5 as
T18-derived.

### To apply

- `notes/wizard-flow.md` — T18: a derived-requirements bullet (the ruling, the two templates, the
  provenance edge); response-mode + mutation lines updated; update log entry. **[done 2026-07-30]**
- `../appspec-wizard` — `t18-conflict-review.ts`: answer shape gains the two requirement
  ids + descriptions, the mutation creates the nodes (answerIds from the triggering type's
  requirements, dataTypeIds the proposed-update type), finding-18 comments replaced by the ruling;
  fixture #18 r4/r5 `//desc` re-narrated; typecheck + tests. **[done 2026-07-30]**
- `builder/transcription-notes.md` — finding 18 marked resolved. **[done 2026-07-30]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-07-31 — DQ-50: worklist dispatch is depth-first per answer — one thought finished before the next begins; four ordering invariants ratified (unblocks C4 step 3)

**Queued by the C4 step-2 catalog pass** (2026-07-18, exactly as `builder/README.md` predicted),
ratified in conversation. The catalog declares per template *what it queues*, but nothing declared
*what runs first* when several invocations are pending — every session's normal state (T3.5 queues
a T4/T5 per requirement; T8 queues both T9 and T13). The flow doc said only "order is determined
by the worklist at runtime" and stated no rule. The step-3 engine cannot dispatch without one.

**The ruling — Option B, depth-first per answer.** The engine finishes one answer's chain of
follow-ups (classify, break down, define, attach, model data) before dispatching another answer's
pending items. Mechanically: every queued invocation carries a **provenance tag** naming the
answer it descends from (transitively — a T9 queued by a T8 queued by a T4 belongs to that T4's
answer); the dispatcher prefers items whose tag matches the chain in progress and starts the next
answer's chain only when the current one is drained. This matches how the 17 committed sessions
read — each run narrates answer-by-answer — and keeps the user's train of thought unbroken, at
the cost of the engine tracking provenance. Caveat recorded honestly: the committed sessions were
hand-simulated, not engine-dispatched; the step-3 **replay harness** is the test — a
straightforward answer script should reach each committed document under this rule.

**Four ordering invariants ratified alongside**, binding dispatch *within* a chain (and at
intake), whatever the between-answers policy:
1. **T0 before T1** — both trigger on the empty document; T0 fires first (already stated in flow).
2. **T7 then T8, sequential** — the draft type's cardinality precedes node creation (already
   stated in flow).
3. **T13 before T9-enum's second beat** — the tombstoneValue question is gated on
   `topology:"multi-writer-merge"`, so topology must be set before an enum field's values are
   finished.
4. **T15 after its requirements' T6 attachments** — component formation materializes the
   requirement→dataType edges into `bindings` (finding 9); a sibling requirement's pending T6
   defers T15.

Rejected: **A — FIFO** (simplest engine, but interleaves unrelated answers' sub-flows — one
answer's data-modeling questions split by another's classification); **C — layer priority** (all
classification before any data modeling — matches the column-map mental model but produces a
batch-like session unlike every committed run's narrated flow); **D — catalog-declared priority
numbers** (maximally tunable, but the numbers encode as opaque data a policy B states as a
principle).

### To apply

- `notes/wizard-flow.md` — *Two layers*: dispatch rule + the four invariants stated; the "order
  is determined by the worklist at runtime" line under *Templates* now names the rule.
  **[done 2026-07-31]**
- `notes/decisions-queue.md` — DQ-50 promoted. **[done 2026-07-31]**
- `../appspec-wizard` — step 3 builds to it: worklist items carry the answer-provenance tag; the
  dispatcher implements depth-first-per-answer plus the four invariants; the replay harness
  reconstructs the 17 committed sessions as answer scripts under this rule. **[upcoming — step 3]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-01 — DQ-50 addendum: within a chain, dispatch order is queued order; replay scripts assert the expected question at each step

**Surfaced by C4 step-3 planning**, ratified in conversation. DQ-50 (2026-07-31) fixed the
between-answers policy — depth-first per answer — and four ordering invariants, but one answer's
chain routinely queues several follow-ups at once (T8 queues both T9 and T13; T3.5 queues a T4/T5
per requirement), and nothing stated which of those runs first.

**The ruling — queued order, invariants as overrides.** Within a chain (and among chains awaiting
their turn), the dispatcher takes invocations **in the order they were queued** — first queued,
first asked. The four DQ-50 invariants are overrides of that order, not instances of it: a pending
T0 defers T1; a pending T8 dispatches ahead of anything else in its chain (T7→T8 sequential); a
pending T13 for a type defers that type's T9-enum; any pending T6 defers T15. The honesty line
carries over from DQ-50's caveat: the committed sessions were hand-simulated, so **any fixture
replay whose hand-simulated order disagrees with queued-order dispatch is a finding for the user**
— the engine never silently reorders to make a fixture pass.

**Ratified alongside — the harness script format:** each replay-script step asserts the **expected
question** (template id + target node) as well as supplying the answer, so a dispatch divergence
fails loudly at the exact step it appears instead of surfacing as an inscrutable diff of the final
document.

### To apply

- `notes/wizard-flow.md` — *Two layers*: the within-chain sentence added after the invariant
  list; header update-log entry. **[done 2026-08-01]**
- `../appspec-wizard` — step-3 milestone 1: `src/engine/worklist.ts` implements the dispatcher
  (provenance tags, queued-order, the four overrides) with synthetic-session unit tests.
  **[done 2026-08-01]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-01 — DQ-50 addendum 2 (finding 19): the data-modeling sub-flow holds the floor within its chain

**Surfaced by C4 step-3 milestone 2** (the engine shell, `builder/transcription-notes.md`
finding 19), ratified in conversation. The worklist queues every implied question the moment
graph state implies it, so sibling requirements' questions hold *earlier* seats than the
data-modeling sub-flow's own steps — and the addendum's first-queued-first-asked rule then
dispatches them at the sub-flow's seams. Three faces, all reproduced by the engine's tests
before any fixture replay: a sibling requirement's T6 interrupts the open draft (and a second
"new" answer would overwrite the one-at-a-time `draftDataType` slot — an illegal state, not a
style problem); invariant 4 stops protecting T15 the moment the last T6 is *dispatched*,
though its own gloss says "after its requirements' T6 **attachments**" and a "new" route's
attachment is only written at T8; and a formed component's T12 dispatches before the type's
own field/topology questions.

**The ruling — a fifth ordering invariant.** Within a chain, while any **data-modeling
family** invocation is pending — family = **T7, T8, T9 (+ its four sub-templates), T13, T14,
T17, T18** — every **non-family** invocation of that same chain defers. The family's interior
keeps the addendum's queued order, with invariants 2 (T8 priority) and 3 (T13 before
T9-enum's second beat) as its existing overrides — topology landing inside the field loop
stays sanctioned (invariant 3 exists precisely because it can). Chainless (global) items are
untouched; other chains were already held back by depth-first-per-answer. Invariant 4's
letter (any pending T6 defers T15) stands — it covers the pre-draft phase. Deadlock-free by
the same argument as DQ-50: the deferral only ever names pending family items as blockers,
and no family item is deferred by this rule. Structural consequence: a sibling T6 can never
fire while a draft is open (a pending T7 or T8 always accompanies the draft), so the
one-at-a-time draft slot cannot be overwritten. The "already on the network" route benefits
identically: its T13 is family, so component formation waits for topology. This is the flow
doc's own "the data-modeling sub-flow, once entered, is sequential enough to draw as a
flowchart" made into dispatch law.

**Rejected:** **within-chain recursive depth-first** (any answer's follow-ups before anything
queued earlier in its chain) — fixes the same three faces but reorders beyond the evidence:
it dives into one requirement's data attachment before its sibling's description question
(the addendum's baseline asks the sibling definitions back-to-back), pushes topology after
the entire field loop (making invariant 3 dead letter), supersedes the just-ratified
queued-order baseline rather than extending it, and buys no future-proofing — the plausible
future analogs (composite slot-filling, object-list sub-fields) are single-invocation today,
and chainless items have no chain for it to govern. **Accept-and-re-narrate** — incoherent
without new machinery: the draft overwrite is an illegal state. The honesty line carries
over unchanged: a fixture replay disagreeing with its hand-simulated order under this rule
is a finding for the user, never silently reordered around.

### To apply

- `notes/wizard-flow.md` — *Two layers*: the fifth invariant added to the invariant list;
  header update-log entry. **[done 2026-08-01]**
- `notes/decisions-queue.md` — DQ-50 entry notes addendum 2. **[done 2026-08-01]**
- `../appspec-wizard` — `src/engine/worklist.ts` implements the floor deferral (the family
  set + one clause in the dispatcher); worklist unit tests for the floor; the engine test
  that pinned finding 19's literal order re-asserted over the ruled order.
  **[done 2026-08-01]**
- `builder/transcription-notes.md` — finding 19 marked resolved. **[done 2026-08-01]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-02 — DQ-51: top-level node-array order is non-normative — structural comparison pairs nodes by id; `answers` keeps capture order

**Surfaced by C4 step-3 milestone 4** (the first fixture replay, `builder/README.md`),
ratified in conversation. The replay of example #1 reproduces every node of the committed
document exactly — but not the *positions* of nodes inside three top-level arrays. The
committed file's arrays were hand-arranged for readability in the 2026-07-03 re-authoring
(components grouped view-by-view; the added r5 appended last), and one arrangement is
provably session-unreachable: r5 is materialized in the same single T3.5 stroke as r3, so no
legal session can seat r4 between them.

**The ruling.** The order of items inside the top-level **node arrays** — `requirements`,
`dataTypes`, `methods`, `widgets`, `components`, `views` — carries **no meaning**. Nodes
reference each other by id; nothing ratified consumes their positions; committed documents
may stay hand-arranged for readability. Structural comparison (already: annotations
stripped, key order insignificant) pairs these nodes **by id**. **`answers` is the
exception:** it is the chronological record of what the user said, every legal session
reproduces it, so it stays order-sensitive. Order remains meaningful exactly where a
construct declares it, one level down: a view's `componentIds` (render order), nav
`items`/`pageOrder`/`links`, `contentNodes`, `object-list` sub-fields, ordered slot fills,
and `fields[]` (authoring order; positional for object-list sub-fields). Emission is
untouched — the engine still emits creation order deterministically; only comparison is
defined down.

**Rejected:** re-ordering the committed fixtures to session order (hand-edits across up to
17 ratified artifacts, and the tool would be wagging the canon — the worked examples are
teaching documents, grouped to be read); treating hand-order as canonical and accepting that
re-authored fixtures cannot replay (defeats milestone 5's 17-fixture conformance suite).
Accepted cost: a regression that scrambled emission order would not be caught — order is
consumed nowhere, so nothing user-visible depends on it.

### To apply

- `schema/v0.md` — *Document conventions*: node-array-order bullet added. **[done 2026-08-02]**
- `notes/decisions-queue.md` — DQ-51 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`. **[done 2026-08-02]**
- `../appspec-wizard` — `src/engine/replay.ts`: structural compare pairs node arrays by id
  (`answers` excepted); replay #1's tests re-cut over the ruled compare (the strict tripwire
  now names DQ-52 alone). **[done 2026-08-02]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-02 — DQ-52: adding a field to an existing type is a user event re-entering T9 (the revisit event — the ratified field-addition sliver of OQ-flow-4)

**Surfaced by C4 step-3 milestone 4** (the replay of example #1), ratified in conversation.
The committed #1 gives `dt-item` a `list` reference field pointing at `dt-list` — but the
engine asks for `dt-item`'s fields during a1's chain, before a2 has created `dt-list`: the
reference option is not offerable there (T9 shows `reference to <T>` only for existing
types), and nothing in the transcribed flow re-opens a finished type's field loop (T9's
trigger covers only the zero-fields state; the self-queue ends at "done"). This is
OQ-flow-4's own named example ("I need multiple lists" as data-model evolution) reaching the
point the flow doc said to wait for — the original run recorded the field retroactively;
the hand-simulation never had to obey dispatch.

**The ruling — a third user event.** Alongside the two existing out-of-loop user events (a
new line of thought; the generation request), the user can **revisit an existing data
type's fields**: the event re-enqueues that type's normal T9 invocation, and the standard
field loop takes over — same menu (which now offers the reference, since the target type
exists), same sub-flow routing, same ledger and self-queue. Append-only by construction:
T9 only adds. This settles **only the field-addition sliver** of OQ-flow-4 — the event is
user-initiated, and it decides nothing about wizard-led relation prompting (a later layer
could fire this same event), field editing/removal, requirement splitting, or view
revision, which all stay open. Engine mechanics: the event enqueues untagged (chainless,
like every user event); T9 is already exempt from stale-removal (route/event-justified),
and direct enqueue bypasses the asked ledger by design — an elicited event always asks.

**Rejected:** a **trigger extension** (the wizard interrogates existing types whenever a
new type is created — "does grocery-item relate to List?") — wizard-led interruption
behavior decided from a single example, and it fires whether or not the user wants it; a
**script-only forward-reference stand-in** (keep the engine forward-only, have the replay
answer the reference before its target exists) — the conformance suite would certify a
session no user could have, and any future answer-against-options validation would break
replay #1 again; **re-authoring the worked example** — editing the schema's own worked
instance to fit the tool's limitation. Accepted cost: v1's "forward-only, revision
stubbed" stance now carries one deliberate, append-only revision primitive, decided from
one forcing example.

### To apply

- `notes/wizard-flow.md` — update-log entry; T9 trigger names the revisit event;
  OQ-flow-4 notes the ratified sliver. **[done 2026-08-02]**
- `notes/decisions-queue.md` — DQ-52 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`; the queue is empty again. **[done 2026-08-02]**
- `../appspec-wizard` — `src/engine/engine.ts`: `revisitFields(dataTypeId)` beside
  `newLineOfThought()`; `src/engine/replay.ts`: a `revisit-fields` event step; replay #1's
  script fires it after a2's modeling and the strict-compare tripwire flips to a real
  passing full-document test; engine unit test for the event. **[done 2026-08-02]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-03 — DQ-53: a later requirement lands on an already-formed component via a T15 join that re-opens the realization (the join sliver of OQ-flow-4)

**Surfaced by C4 step-3 milestone 5** (reconstructing replay #2 — grocery list, shared),
ratified in conversation. #2's lifecycle answers (a5 check-off, a6 remove) arrive after the
items display c3 is formed and realized as `list` in a4's chain; the committed document ends
with r5/r6 in c3's bindings and c3 realized `checklist` with `componentConfig` naming the
`status` field. No legal path existed: T15 only creates components, T12 only fires for a
component with no realization, and realizing `checklist` up front is dishonest (its config
names a field that does not exist until the lifecycle intent arrives). The original
2026-05-30 completion run performed the fold by hand, outside dispatch.

**The ruling — a join arm on T15 that re-opens the realization (Option C).** T15's answer
may, instead of forming a new component, name an **existing** component: the requirement
joins that component's `bindings.requirementIds`, its dataType/method edges union into the
bindings (the same copy rule as formation), and the component's **chosen realization is
cleared** — every T12-authored slot — so T12's standing trigger re-fires and the user
re-confirms how the enlarged component renders (for #2: re-picking `checklist` and supplying
`componentConfig` now that `status` exists). Placement stands untouched: T20's trigger
covers only unplaced components, so the re-queued placement question dissolves against a
component already on a view. Capability judgment stays on the user's side of the interface:
whether the existing realization can absorb the new job is the user's call at the re-ask —
the full T12 menu is open, with the open realization as the honest bottom if nothing fits.

This settles **only the join sliver** of OQ-flow-4. The **split/un-join counterpart** —
discovering that no single realization serves the combined requirements and pulling one back
out into its own component — is explicitly added to OQ-flow-4's stubbed list, awaiting a
forcing example (none of the 17 committed sessions un-joins).

**Rejected:** a **general revisit-a-component user event** (the DQ-52 parallel) — wider than
the forcing example: what exactly re-opens (which requirements, which components) is
undecided, and its extra coverage is exactly the split sliver now explicitly parked; a
**join arm that keeps the realization** — does not unblock #2 alone (the `list` → `checklist`
change still needs a second re-open mechanism). Accepted cost: a join always re-asks the
realization, even when it would not change.

### To apply

- `schema/v0.md` — no change (the join writes only existing document shape).
- `notes/wizard-flow.md` — update-log entry; T15 gains the join clause; OQ-flow-4 notes the
  ratified sliver and lists split/un-join explicitly. **[done 2026-08-03]**
- `notes/decisions-queue.md` — DQ-53 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md` (DQ-54 remains queued). **[done 2026-08-03]**
- `../appspec-wizard` — `src/templates/t15-group.ts`: the join arm (merge requirementIds,
  union dataType/method edges, clear the realization); engine test. **[done 2026-08-03]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-03 — DQ-54: field-definition order is non-normative — comparison pairs fields by name at both levels; DQ-15's "positional" belongs to stored sub-object instances (amends DQ-51's boundary clause)

**Surfaced by C4 step-3 milestone 5** (reconstructing replay #2), ratified in conversation.
T14 auto-appends the reserved `{name:"id", type:"id"}` field when merge identity is set, so
a session emits dt-item's fields as `[name, id, list, status]`; the committed #2 hand-places
`id` first. Under DQ-51's boundary clause (`fields[]` kept ordered) the replay could never
match — and the later reserved fields (#17's `_source`, #18's `_userEdited`) sit *last* in
their fixtures, contradicting #2's arrangement. Interrogating the clause dissolved it:

**The ruling.** A field-definition list is **authoring order only** — both a data type's
`fields[]` and the nested field-set defining an `object-list` sub-object. Fields map to
lexicon **named** properties; no ratified construct consumes definition positions.
Structural comparison pairs fields **by name** at both levels. DQ-51's "positional for
`object-list` sub-fields" was a conflation: DQ-15's "positional ordering, no `order` field"
describes the **stored sub-object instances** (a preset's intervals play in array order —
runtime data, never present in an AppSpec document), not the definitions that describe
them. That runtime semantic is untouched. Emission is untouched (the engine still emits
deterministic arrival order; T14's append stands as behavior, stripped of comparison
weight); committed fixtures keep their hand-arranged field order; no fixture is edited.
Everything genuinely consumed stays order-sensitive: a view's `componentIds`, nav lists,
`contentNodes`, ordered slot fills — and stored sub-objects at runtime.

**Rejected:** ratifying an **append convention** for auto-added reserved fields + correcting
#2's fixture (fixes one fixture by hand-editing ratified artifacts, and leaves definition
order carrying comparison weight nothing consumes); **identity-first placement** (`id`
prepends — either an id-only special case or engine + #17/#18 fixture churn). Accepted cost
(the DQ-51 shape): a regression scrambling emitted field order would not be caught — order
is consumed nowhere.

### To apply

- `schema/v0.md` — *Document conventions*: DQ-51's bullet trimmed (`fields[]` / sub-fields
  out of the ordered list); a field-definition-order bullet added. **[done 2026-08-03]**
- `notes/wizard-flow.md` — no change (no template touched).
- `notes/decisions-queue.md` — DQ-54 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`; the queue is empty again. **[done 2026-08-03]**
- `../appspec-wizard` — `src/engine/replay.ts`: structural compare sorts field definitions
  by name at both levels (`sortNodeArrays` → field normalization); replay #2 written over
  the ruled compare. **[done 2026-08-03]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-05 — DQ-55: id-reference-array order is non-normative — a component's `bindings` arrays and a requirement's edge arrays are sets; comparison pairs members by id (amends DQ-51's boundary clause)

**Surfaced by C4 step-3 milestone 5** (reconstructing replay #3, the meditation timer),
ratified in conversation. The fixture's `c-timer` binds
`["r-start-preset-control", "r-from-scratch", "r-start-preset-read"]` — a hand arrangement
(the two timer modes first, the read peer last, the design doc's narrative order). No
forward session reaches it: during a3 only the read + control requirements exist, so the
natural DQ-53 session forms `c-timer` over those two and a4's join **appends**
`r-from-scratch` — the middle placement is session-unreachable. The same DQ-51 phenomenon,
one level further in.

**The ruling.** The id-reference arrays — a component's `bindings.requirementIds` /
`bindings.dataTypeIds` / `bindings.methodIds` and a requirement's `dataTypeIds` /
`methodIds` — are **sets**: a component fulfills *a set of* requirements over *a set of*
data types; nodes reference each other by id and no ratified construct consumes member
positions. Structural comparison pairs members **by id** (sort both sides). Emission is
untouched (the engine still emits deterministic arrival order — formation order, joins
appended — stripped of comparison weight); committed fixtures keep their hand-arranged
order; no fixture is edited. Everything genuinely consumed stays order-sensitive: a view's
`componentIds` (render order), nav `items`/`pageOrder`/`links`, `contentNodes`, ordered
slot fills, and `answers` (capture order). A requirement's `answerIds` rides the same
set reading (provenance edges), though no example yet turns on it.

**Rejected:** **(b) order-normative + a T15 defer arm** — reproducing the fixture would
require answering a3's two T15 asks with *no formation* (empty `groups`), quietly ratifying
a defer answer the flow's option set doesn't declare, and re-admitting the DQ-51 problem
(scripts hostage to hand-arranged orders) one level down; **(c) editing the fixture** —
breaks fixtures-as-frozen-snapshots (the DQ-54 line). Accepted cost (the DQ-51/DQ-54
shape): a regression scrambling emitted binding order would not be caught — order is
consumed nowhere.

### To apply

- `schema/v0.md` — *Document conventions*: an id-reference-array bullet added after the
  DQ-54 bullet. **[done 2026-08-05]**
- `notes/wizard-flow.md` — no change (no template touched; T15's formation/join behavior
  stands as ratified by DQ-53).
- `notes/decisions-queue.md` — DQ-55 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`; the queue is empty again. **[done 2026-08-05]**
- `../appspec-wizard` — `src/engine/replay.ts`: `sortNodeArrays` extended to sort the
  binding/edge id arrays; replay #3 written over the ruled compare. **[done 2026-08-05]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-14 — DQ-56: the DQ-19 projection rides any data-binding realization — T12's open arm gains the field-pick payload

**Surfaced by replay #5** (bluesky feed viewer — the first replay over an existing-lexicon
type). Three ratified pieces collide on #5's single component: DQ-19 puts an
existing-lexicon type's field projection (and, per finding 15, its cardinality snapshot) on
the T12 realization answer of the binding component; the 2026-06-07 consumer-cardinality
re-authoring makes #5's only binding component the integrated input-atop-a-list compound,
realized **open**; finding 11 makes an open realization's entire content `openDescription` +
`acceptedAsTerminal` — no pick payload. So no legal answer sequence can set `dt-post`'s
fields or cardinality, and the engine's emit-time completeness check rejects the document
("dataType dt-post has no cardinality"). Not a test artifact: any app whose only consumer of
a network lexicon is an open-realized compound is a live wizard dead-end.

**The ruling — (a): the open arm carries the pick payload too.** The projection is a fact
about the **bound type** (which fields this component consumes from the consulted lexicon),
not about the render; every realization kind that can bind a data type therefore carries the
optional `lexiconFieldPicks` payload — componentType, inlay, **and open**. The one arm
without it, contentNodes, realizes dataless `show` content and never binds a type, so the
principle is uniform: *pick payload wherever data binds.* **Finding 11 is caveated, not
overturned:** `openDescription` remains the open realization's entire **render** content;
the pick payload it gains is type-side authoring, the same consultation every other binding
arm performs.

Rejected: **(b) move the snapshot to T6 (or a T6-queued sub-template)** — relocates DQ-19's
ratified locus ("accreted by component binding"); at attach time no component exists, so the
picker would elicit a projection nothing binds, and a second binding component's union-merge
would need a new home; **(c) amend the fixture side** — reverting #5 to two components
un-ratifies the 2026-06-07 consumer-cardinality re-authoring, and dropping the
projection/cardinality guts DQ-19's self-containedness while still failing the emit gate.

**Scope:** no schema shape change (`fields[]`/`cardinality` unchanged; only *where the
answer rides* widens) and no fixture change. T12's open prompt gains the same field-picker
sub-step the other binding arms have, only when the component binds an existing-lexicon type.

### To apply

- `notes/wizard-flow.md` — T12's open bullet + mutation note: the finding-11 "entire
  content" sentence caveated (render content only); the DQ-19 projection bullet names the
  open arm. **[done 2026-08-14]**
- `schema/v0.md` — no change (the projection/cardinality comments say "at T12, by component
  binding," which stands; no realization-kind restriction was stated).
- `notes/decisions-queue.md` — DQ-56 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`. **[done 2026-08-14]**
- `../appspec-wizard` — `t12-realization.ts`: the open answer variant gains
  `lexiconFieldPicks?`, the mutate applies picks for open too, notes updated; replay #5
  un-skipped with the projection riding the re-asked T12; `docs/replay-authoring.md`
  updated. **[done 2026-08-14]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-14 — Structural guidance part on templates: T15's one-vs-two hint and T12's open-cost note

**Surfaced by the DQ-56 discussion**, ratified in conversation. The #5 fork — one
integrated compound vs. a separate input and display — is a choice a builder makes with no
feedback, since the wizard does no AI parsing of their content. But the framework already
holds ratified, purely structural answers for both sides of that fork: the
**consumer-cardinality criterion** (2026-06-07) for the grouping choice, and the open
realization's **derived-render cost** (the trade the #5 re-authoring accepted knowingly).
The no-AI commitment (2026-05-18) bars domain-specific suggestions, not framework rules of
thumb — guidance that states a structural criterion or an honest cost is exactly the
"domain-independent, structural" help the interaction model always permitted.

**The ruling.** The template structure gains an optional **Guidance** part: a short
structural hint shown with the prompt. Two occupants now:

- **T15 (grouping), at the one-vs-two ask:** *"If this input exists only to drive this one
  display, they usually work best as a single piece. If it might drive other things,
  stands on its own, or you'd reuse it elsewhere, keep them separate — separate pieces can
  use the framework's ready-made displays and can be rewired later."*
- **T12 (realization), at the open option:** *"Picking 'something not covered yet' means
  describing the component in your words — the framework then can't derive its display the
  way it can for a building block. That's a fair trade for a custom shape; accept it to
  finish with it, or choose a building block if one fits."*

**Bounds.** Guidance accretes from examples — one hint per demonstrated builder trap, no
speculative enumeration of foreseeable mistakes (the accrete-from-examples rule applied to
guidance). Final phrasing stays polishable under OQ-flow-3 (content ratified; wording
adjustable when the column-UI mockups exist). Precedent: the T0 fit framing (DQ-39) — the
one prior ratified guidance layer.

### To apply

- `notes/wizard-flow.md` — Template structure gains the Guidance part; T15 + T12 sections
  gain their guidance bullets; update-log entry. **[done 2026-08-14]**
- `schema/v0.md` — no change (guidance is dialog-side only; nothing lands in the document).
- `../appspec-wizard` — `support.ts`: `Template` gains `guidance?: string`;
  `t15-group.ts` / `t12-realization.ts` carry the two texts; typecheck + tests.
  **[done 2026-08-14]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-15 — DQ-57: merging two components composes, never fuses — the "combine components" user event + the first-party `group` componentType

**Run-surfaced (#21, 2026-08-15 — the OQ-flow-4 merge-sliver forcing example).** Phase 1 built the #5
feed viewer the other legitimate way, all Green: `c-handle-picker` (open-terminal `do-ui` input, DQ-20)
and `c-feed` (`list` over `dt-post`, carrying the DQ-19 projection), wired by a species-B
`parameterizes` edge, both on one view. The late "make them one integrated piece" intent had no next
step: T15's join arm (DQ-53) needs a *new, ungrouped* requirement; the DQ-52 revisit event re-enters a
type's field loop only; nothing merges two formed components. The run stopped before even capturing the
intent as an answer (the intake vehicle was itself open ground) and queued DQ-57. Ratified 2026-08-15
in conversation, with one user constraint governing the whole ruling: **the merge must not discard the
children's concrete renderings** (fusing to a fresh `open` compound — the natural end state of the four
queued fusion options, and the #5 fixture's literal shape — re-authors the whole render as prose and
loses the list's derived rendering: exactly the T12 render-cost guidance's trap).

**Resolution — seven rulings:**

1. **The event.** Combining two components is the **fourth out-of-loop user event** — "combine
   components" — alongside "new line of thought", "generate", and the DQ-52 revisit event. The user
   points at **two placed components** (in the visible column/trace map) and invokes *combine*; the
   wizard never proactively offers it (the DQ-52 no-wizard-led-interruption posture; the only nudge
   stays T15's ratified formation-time guidance). It is **not answer-borne**: `answers[]` is untouched.
   The event carries **one optional prompt for the group's name**; the fresh id derives from it
   (deterministic under a scripted event — DQ-51's pair-by-id comparison holds).
2. **The result, always: composition.** The engine mints a **`componentType:"group"`** component whose
   single ordered **`children` slot** (`bindings.slots`, the DQ-49 surface) holds both components, in
   their prior view order. Children **stay first-class in `components[]`** with all their own
   realizations, bindings, and requirement traces (the DQ-49 bookkeeping wholesale); an internal
   `parameterizes` edge **survives intact** — its ends remain distinct components, so the
   edge-dissolution question dissolves rather than needing a rule. In the view, the group takes the
   **earlier child's position** in `componentIds` and both children leave the list (slot placement
   counts as placed at T19 — the DQ-48/DQ-49 clause extends).
3. **The `group` componentType.** A **first-party curated container** — the first occupant of the
   pathway DQ-49 §2 explicitly anticipated (a closed `componentType` using `bindings.slots`). Its
   contract is framework-defined: one slot, `children`, ordered list, no constraints. Its meaning is
   exactly one semantic — **"one placeable unit; children render in order"** — which answers DQ-46's
   rejection of semantics-free grouping: this wrapper changes placement semantics and carries the
   internal wiring; it adds no layout language (the same flat ordering views use). Render is derived
   trivially (children in order); `origin` ⇒ `first-party`.
4. **Requirement linkage: the group binds NO requirement.** A principled exception, not a loophole:
   the linkage chain guarantees *behavior* traces to answers, and a pure display grouping has no
   behavior — the behaviors stay traced on the children. DQ-49 §5 is unchanged for contract
   composites (a composite selected for its own behavior, like #20's tab unit, still binds that
   requirement).
5. **No fusion variant.** Merge never produces an `open` compound. The single-open-compound shape
   stays reachable only at **formation time** (T15's one-integrated arm — #5's path, untouched, DQ-20
   with it). DQ-53's clear-and-re-ask stays the join rule (a requirement landing on a component);
   under combine, **no realization is cleared and T12 does not re-fire** — nothing about the children
   changed. (`group` is **event-minted only** — never offered on T12's menu.)
6. **Intent honored.** The builder's "one integrated piece" reads as *placement* intent — "these are
   always displayed together; place them as one" — and composition delivers it. The declarative
   counterpart of the parent-state/prop-threading implementation a generator would write is the
   surviving `parameterizes` wire; per the meta-pattern, that implementation stays extruded.
7. **Naming.** Code value **`"group"`** (fits the closed set's short-lowercase register; "component"
   would be redundant on a component); user-facing **"component group"** (glosses itself). Rejected:
   `container` (connotes a visual layout box — a render claim this type deliberately does not make);
   `componentGroup` (register break).

**Rejected (the queued fusion options).** (a) a T15 merge arm — T15's trigger is graph-state-driven
and can't fire on this state; the "arm" was a new event wearing T15's name. (b) fuse-into-survivor via
a pointing event — the vehicle survives in ruling 1, but union-and-clear destroys earned renderings
and forces a survivor-identity rule; under composition there is no survivor. (c) answer-driven through
T2→T3 — no T3 cell holds a structure-revision intent; growing the closed classification surface for a
non-requirement need, or an inert answer-zero plus (a)/(b) anyway. (d) remove-both-and-re-form —
trades one missing event for another (removal is also unspecified) and loses session continuity.

**Consequences.** The **merge sliver of OQ-flow-4 is settled** (split/un-join stays parked; the
ruling here — wrap, don't destroy — is the pattern a split ruling may mirror by unwrapping). **#21's
co-spec target is amended** (user, 2026-08-15): the merged document is **not** expected to equal the
#5 fixture (one open compound) — it is a **second legitimate realization of the same app**, richer
where #5 is prose. The DQ-56 interplay check goes moot in the best way: no re-ask fires at all, so
there is nothing left to author type-side by construction.

### To apply

- `notes/wizard-flow.md` — update-log entry; OQ-flow-4 section (merge sliver ratified); T15
  Revisable note; T12 componentType note (`group` event-minted only); T19/T20 slot-placement
  wording extended to `group`. **[done 2026-08-15]**
- `schema/v0.md` — `componentType` gains `"group"`; `bindings.slots` comment gains the
  framework-defined-contract case; views `componentIds` NB extended. **[done 2026-08-15]**
- `notes/decisions-queue.md` — DQ-57 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`. **[done 2026-08-15]**
- `examples/apps/21-feed-viewer-component-merge.md` — target end state amended; status
  header updated (ruling ratified; phase 2 runnable). **[done 2026-08-15]**
- `examples/queue.md` — #21 row + Next up. **[done 2026-08-15]**
- `../appspec-wizard` — engine: the combine user event + `group` componentType (C4 step-3
  follow-on; then #21's replay becomes authorable once the completion run lands a fixture).
  **[done 2026-08-15]**
- `README.md` pointers — at wrap-up.

## 2026-08-16 — DQ-59: a later answer attaches to an already-materialized requirement via T3.5's attach arm (the provenance-attach sliver of OQ-flow-4)

**Surfaced by C4 step-3 milestone 5** (authoring replay #6 — public reviews board), ratified
in conversation. Fixture #6's r2 (the aggregated reviews read) traces to two answers:
`answerIds: ["a2","a3"]` — a2 created it (keep-as-one), and a3's detail-view half re-states
the same read. Forward-only, nothing could add a3: T3.5 only *creates* requirements (each
new node stamped with the current answer alone), and no other template or user event writes
an existing requirement's `answerIds`. DQ-55 already reads `answerIds` as a set, noting no
example yet turned on it — #6 turned on it with no reachable second member. Fixture #9
carries the same shape.

**The ruling — an attach arm on T3.5 (option a, the DQ-53-style template arm).** A
break-down piece may, instead of naming a new requirement, name an **existing** one —
"this part of my answer is that requirement, already on the books". The mutation adds the
answer to that requirement's `answerIds` (append-only, set semantics per DQ-55); no node is
created, and **no downstream chain is queued** for the attached piece — the requirement's
structure already stands; only provenance accretes. The arm rides break-down only:
keep-as-one still means "this whole answer is one new requirement", and a wholly-redundant
answer is not this arm's ground (no forcing example). This settles **only the
provenance-attach sliver** of OQ-flow-4 — it decides nothing about editing or removing a
requirement's answers, splitting requirements, or the wholly-covered-answer case.

**Rejected:** an **out-of-loop user event** (the DQ-52 parallel) — the connection surfaces
naturally exactly where the wizard is already walking the later answer's break-down; a
separate deliberate event would draw the edge outside any prompt and require the builder to
re-notice the overlap on their own (DQ-52's event ground — re-entering an existing loop
from a standing start — does not apply: here a question is already open); **a fixture edit
dropping a3 from r2** — breaks fixtures-as-reachable-sessions and would freeze provenance
at the moment of materialization, with #9 needing the same edit. Accepted cost: the
keep-as-one/break-down menu carries a third kind of piece, and T3.5's mutation stops being
create-only.

### To apply

- `schema/v0.md` — no change (`answerIds` already exists; DQ-55 already reads it as a set).
- `notes/wizard-flow.md` — update-log entry; T3.5 gains the attach arm; OQ-flow-4 notes the
  ratified sliver. **[done 2026-08-16]**
- `notes/decisions-queue.md` — DQ-59 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`. **[done 2026-08-16]**
- `../appspec-wizard` — `src/templates/t3-5-granularity.ts`: `attachRequirementIds` on the
  T3.5 answer (provenance-only mutation, nothing queued); engine tests (attach writes
  `["a1","a2"]`, no chain re-runs, unknown id is a no-op). **[done 2026-08-16]**
- Replay #6 — the DQ-59 divergence is now scriptable; the replay stays parked until
  DQ-58(b) and DQ-60 rule (its other blocked steps). Replay #9 inherits the same arm.
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-16 — DQ-58: T15 waits while any T2 is pending (invariant 6 + the answered-T2 chain hand-off), and T15's two-linked answer queues T11 species B targeted at the input component

**Surfaced by C4 step-3 milestone 5** (authoring replay #21 — feed viewer component merge;
queued 2026-08-15), ratified in conversation. Two independent gaps made the committed #21
fixture unreachable by any forward session: (a) under depth-first dispatch a1's grouping
ask (T15) fired before the second intent could be captured, so the co-spec's
one-T15-forms-both shape had no legal path — at the run's step 8 the script expected the
second T2 and got `T15:r1`, and no honest T15:r1 answer could name the not-yet-existing
feed; (b) T11's only target computation is the species-A (drill-down) trigger over lists,
so the species-B ask could never address the input and the fixture's committed
`c-handle-picker.parameterizes = "c-feed"` could never be written by any legal answer.

**The ruling, facet (a) — option a2, a sixth ordering invariant: T15 waits while any T2 is
pending.** The mirror of the existing "T15 waits while any T6 is pending": the builder
defers component grouping simply by opening the next line of thought before the chain
reaches T15, and grouping fires only once every signaled intent has been captured and its
chain drained — so one T15 ask can group requirements from several intents. Single-intent
sessions are unchanged. **Mechanics folded into the ruling:** answering T2 hands the
dispatch floor to the chain it begins (T2 is the chain source — DQ-50's own definition,
now expressed in dispatch state as well as provenance). Without the hand-off the invariant
alone fails at the seam: the moment the second T2 is answered, the no-longer-deferred
T15 holds the lowest seat and would dispatch ahead of the new intent's first follow-up.
With it, the new chain holds the floor until drained (DQ-50 depth-first proper), and the
one T15 then dispatches on the **later** intent's chain (replay #21's single grouping ask
is `T15:r2`; the sibling `T15:r1` goes stale when the answer binds r1). The #21 narrated
deferral reason ("the sibling read's T6 is pending") becomes a pending-T2 reason.

**The ruling, facet (b) — option b1, target the queued item.** When T15's two-linked
answer queues T11 (species B), the queued invocation carries the **input component** — the
answer's pure-`do-ui` group's component — as its target. T11's trigger keeps computing
species-A targets only; its mutation keeps writing `parameterizes` on its target, which is
now the node the edge belongs on. Engine face: an `EXPLICIT_ROUTES` entry (`T15→T11`)
derives the target from the answer, the established mechanism for answer-derived targets
(T6→T16's shape); routed items gain a `routed` mark exempting them from stale-removal
sweeps — the item-level face of the existing route-justified exemption — since a species-B
invocation has no trigger hit of its own to keep it alive.

**Rejected, facet (a):** **a1 intake-first consecutive T2s** — pierces the ratified DQ-50
chain-drains-first rule and re-opens every existing replay's ordering; **a3 an explicit
defer choice on T15's menu** — a menu surface that exists only for session sequencing, and
it promotes the probe's empty-answer tolerance into contract; **a4 doc-aware species-B
queueing over two natural T15 firings** — no dispatch change, but re-narrates the
committed single-ask session as two answers and shows the consumer-cardinality guidance
twice. **Rejected, facet (b):** **b2 a doc-computed species-B trigger arm** — can fire in
sessions where no wire is wanted and needs a new asked-ledger convention; **b3 re-pointing
the answer** (ask the read, mutate the named input) — the asked component and the mutated
component diverge, unlike every other template. Accepted cost of a2+b1: the worklist
carries per-item routed targets, and the dispatcher's chain state is written by an answer
(T2's) as well as by dispatch.

### To apply

- `schema/v0.md` — no change (no document-shape consequence; `parameterizes` already holds
  the component-target species).
- `notes/wizard-flow.md` — *Two layers*: invariant 6 + the hand-off stated; T15's mutation
  clause and T11 species B's trigger clause name the routed input target. Update-log entry
  in `archive/wizard-flow-updates.md`. **[done 2026-08-16]**
- `examples/apps/21-feed-viewer-component-merge.md` — phase-1 narrative amended: the
  intake shape (the second intent signaled during a1's chain) and T15's deferral reason
  (pending T2, then a2's T6). **[done 2026-08-16]**
- `notes/decisions-queue.md` — DQ-58 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`. **[done 2026-08-16]**
- `../appspec-wizard` — `src/engine/worklist.ts`: invariant 6 + `beginChain`;
  `src/engine/engine.ts`: the T2 hand-off, the `T15→T11` route, the `routed` stale-removal
  exemption; `src/templates/t15-group.ts` comment; unit tests (invariant 6, the hand-off,
  the end-to-end #21 phase-1 shape). Replay #21 un-skipped and **green** — the full suite
  passes (replay #6 stays skipped on DQ-60). **[done 2026-08-16]**
- Replay #6 — its species-B divergence (the search inputs) is now scriptable once DQ-60
  rules on the methods layer; the same route serves it unchanged.
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-17 — DQ-61: intent intake is wizard-led — T2 re-offers itself at chain-drain ("anything else?"), with a "that's everything" exit

**Surfaced by user review of replay #21's walkthrough (queued 2026-08-17), ratified in
conversation.** The #21 target state is reachable only because the builder fires "new line
of thought" *before* the first intent's chain drains — an unprompted action whose *timing*
silently governs whether T15's one-vs-two grouping ask (and its ratified guidance) can ever
fire for the pair. Nothing tells the builder the event exists or that timing matters; the
inherited builder's intake was a standing, visible "+ Add Requirement" panel affordance
(`atproto-app-builder` RequirementsPanel), and the redesign had turned it into an interrupt
a builder cannot be expected to intuit. Mitigation already on the books (noted, not relied
on): a paired intent phrased in one sentence routes through T3's stated **both** escape
(finding 16) and fans out at T3.5 with no event needed.

**The ruling — option (a), wizard-led re-offer.** After an answer's chain drains — before
formation-stage items dispatch — **T2 re-offers itself as a direct question**: "Is there
anything else this app should do?" *(phrasing TBD, OQ-flow-3)*, with a **"that's
everything"** exit. One invocation, two outcomes: free text captures the next intent (a
normal T2 answer — the Answer node is created and the DQ-58 chain hand-off gives its chain
the floor); "that's everything" retires the invocation. Four sub-rulings:

1. **Intake, not interruption.** The DQ-52 no-wizard-led-interruption posture governs
   proactive offers of *evolution* events and is untouched — an end-of-chain intake
   re-offer is the session's normal forward motion, not an interruption of it.
2. **The exit closes wizard-led intake.** The re-offer fires after each chain until the
   builder answers "that's everything"; after that, a later thought requires the explicit
   "new line of thought" event again — the out-of-loop events are the door, as today.
3. **Ledger-only.** "That's everything" (and the re-offer invocation itself) mutate
   nothing in the document — a session asked/answered-ledger outcome (finding 10), like
   T0's answer and a declined T10 default.
4. **No double-fire.** If the builder interrupts a chain with "new line of thought," that
   pending T2 *is* the intake continuation — no additional chain-drain re-offer is queued
   for that round. The event survives as what it honestly is: a way to interrupt early,
   no longer the only door.

**Mechanics (no new sequencing machinery).** Answering a T2 with intent text queues the
re-offer T2 at its chain's tail; depth-first dispatch (DQ-50) drains the chain first, and
worklist invariant 6 (DQ-58(a) — T15 waits while any T2 is pending) already holds grouping
back while the re-offer is pending, so the one-vs-two ask keeps firing only when every
voiced intent is in. The intake-opening T2 (queued by T1) is unchanged; only re-offers
carry the "anything else?" framing.

**Rejected:** **(b) visible but unprompted** — a standing "+ add another thought"
affordance shown during chains (the inherited panel's shape) still relies on the builder
noticing it and knowing that timing matters; the trap shrinks but stays silent. **(c)
status quo** — the finding-16 escape covers only single-sentence phrasings; builders who
voice intents one at a time silently lose the grouping choice, recoverable only as far as
DQ-62 (still open) allows. Accepted cost of (a): one extra ask per intent in every
session, and every existing replay script gains its re-offer steps.

### To apply

- `schema/v0.md` — no change (ledger-only; no document-shape consequence). **[n/a]**
- `notes/wizard-flow.md` — T2: the re-offer trigger arm, the exit, sub-rulings 2–4;
  *Two layers*: invariant-6 note (the re-offer rides it) + ledger example list gains the
  exit. Update-log entry in `archive/wizard-flow-updates.md`. **[done 2026-08-17]**
- `notes/decisions-queue.md` — DQ-61 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`; DQ-62's cross-reference updated. **[done
  2026-08-17]**
- `../appspec-wizard` — engine: `src/templates/t2-intent.ts` (the answer union — intent
  text or `{done:true}` — and the T2→T2 self-queue), `src/engine/engine.ts` (the `T2→T2`
  route; `beginChain` only on a created answer; `Worklist.enqueue`'s dedup doubles as the
  no-double-fire guard), `src/engine/worklist.ts` (dispatching a T2 moves no floor — the
  exit is chain-transparent, preserving DQ-58's T15-on-the-later-chain shape). Replays
  #1/#2/#3/#5 gained a `{done:true}` exit per intent round (their events stay — the
  post-exit door); **#21 dropped its new-line-of-thought event** (the re-offer captures
  a2) plus one exit before T15. Unit tests added (no-double-fire; chain-transparent
  dispatch); `docs/replay-authoring.md` updated (re-offer rule, exit idiom — and its stale
  pre-DQ-58 species-B bullet corrected). Suite: 120 passed, 1 skipped — replay #6 stays
  parked on DQ-60; its draft predates DQ-61 and the re-script folds the exits in.
  **[done 2026-08-17]**
- `examples/apps/21-feed-viewer-component-merge.md` — phase-1 narrative amended (the
  DQ-58 precedent): the deferring T2 is the chain-drain re-offer, and T15 follows a2's
  exit. **[done 2026-08-17]**

## 2026-08-17 — DQ-62: the late-arrival grouping question gains a wire arm — "keep it separate, and wire it" forms the late component and queues T11 species B at the input

**Surfaced by user review of replay #21's walkthrough (queued 2026-08-17), ratified in
conversation.** When the second half of an input/read pair arrives *after* the first half's
component has formed (the builder exited intake with "that's everything" and later fired
"new line of thought" — the ordering DQ-61 shrinks but does not eliminate), T15's one-vs-two
question cannot fire: its interesting case needs both requirements coexisting ungrouped, and
species B is queued only by that question's two-linked answer (DQ-58(b)). The late
requirement's T15 offered only new-component or join (DQ-53) — so the wired two-component
shape (#21's phase 1) was unreachable, and the only pair-landing was the join → the single
open compound. The conversation sharpened the stake: the compound is not merely the plainer
modeling — in practice it lands on the `open` realization (no closed-set primitive covers
both jobs, as #5 shows), i.e. a described placeholder the framework cannot derive a render
for, where the wired shape keeps both halves framework primitives with derived, working
displays. An ordering accident silently downgraded "the framework builds this for you" to
"you've described it; nothing builds it," with no warning at the fork.

**The ruling — option (b), a wire arm on the late-arrival T15 question.** When a late
requirement is one half of an input/read pair whose other half is already a formed
component, T15's question offers a third arm alongside new-component and join: **"keep it
separate, and wire it"** *(phrasing TBD, OQ-flow-3)* — form the late requirement's own
component (the normal formation copy rule) *and* queue T11 species B **targeted at the
input component**, reusing the DQ-58(b) route and its `routed` stale-sweep exemption
verbatim. Sub-rulings:

1. **The answer pins the input; T11's answer picks the read.** The arm's answer carries the
   wire's input end — the newly formed component when the *input* is the late arrival, or
   the named existing input component when the *read* is — and the queued species-B
   question's select-from-prior resolves the read end, exactly as in the on-time flow. Both
   arrival orders are covered; `parameterizes` is always written on the input, by T11, its
   single writer.
2. **No realization churn.** Unlike the join, the wire arm touches no existing component:
   the counterpart keeps its realization and placement; only the new component proceeds to
   T12/T20 normally.
3. **Guidance at the fork.** The late-arrival question states both costs where the choice
   is made *(phrasing TBD, OQ-flow-3)*: joining makes one combined piece the closed
   componentType set does not cover — the builder describes it themselves and the framework
   cannot derive its display (T12's ratified open-cost guidance, now surfaced at the moment
   that leads there) — while wiring keeps both halves ready-made building blocks and
   records the connection. Structural only; the no-AI line holds — pair recognition is a
   type-check over the graph (the late requirement's classified kind + an unwired
   pure-`do-ui` component), and whether the two actually relate is the builder's answer,
   never inferred.

**Rejected:** **(a) a doc-computed standing trigger** (fire the species-B question whenever
an unwired input + read coexist, with a "none" answer) — the stronger guarantee for the
*separate* shape, but silent at the join fork: a builder who joins has no separate input
left to trigger on and is never warned, so it fails the actual exposure (the misinformed
join, not the missed wire); it also carries the decline-recording convention (session
ledger vs. a negative written into the document) and the fires-when-unwanted risk for
which DQ-58 already rejected a doc-computed species-B arm. **(c) status quo** — a modeled
structural edge whose authorability depends on when, within a session, the builder happens
to voice each intent, with the silent placeholder downgrade attached. **Accepted residual
gap of (b):** a wire offered and declined (or a pair reached with no late-arrival T15
firing, e.g. across future sessions) stays unrepairable until the OQ-flow-4 editing
machinery — the same boundary as splitting/un-joining, and the same for (a) once a decline
is recorded.

### To apply

- `schema/v0.md` — no change (`parameterizes` already holds the component-target species;
  no new document shape). **[n/a]**
- `notes/wizard-flow.md` — T15: the wire arm bullet beside the join arm (both orderings,
  the fork guidance, the OQ-flow-4 residual); T11 species B's trigger clause gains the
  second queue source. Update-log entry in `archive/wizard-flow-updates.md`. **[done
  2026-08-17]**
- `notes/decisions-queue.md` — DQ-62 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`. **[done 2026-08-17]**
- `../appspec-wizard` — `src/templates/t15-group.ts` (the `wire` answer field, the choice,
  the guidance sentence); `src/engine/engine.ts` (the `T15→T11` route prefers the wire
  answer's input); unit tests (both arrival orders reach #21's phase-1 wired shape);
  `docs/replay-authoring.md` (the T15 answer shape + species-B bullet). Suite: 122
  passed, 1 skipped (replay #6 parked on DQ-60, unchanged). **[done 2026-08-17]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-17 — DQ-63: every replay declares its out-of-loop user events — a required header block with builder motivation and timing flags

**Surfaced by user review of replay #21's walkthrough (queued 2026-08-17), ratified in
conversation.** A replay that scripts an out-of-loop user event (`new-line-of-thought`,
`revisit-fields`, `request-generation`, `combine-components`) is silently asserting "a real
builder would do this, unprompted, at this exact moment." Replay #21 scripted two events of
very different character with nothing marking the difference: combine-components (the
example's purpose, inherently user-initiated per DQ-57) and a mid-chain
new-line-of-thought whose *timing* — before the first chain drained — was the only way the
fixture was reachable. That fragility surfaced only in post-hoc review, not at authoring
time; DQ-61/DQ-62 then dissolved it, but the general gap remained: nothing forces the
assertion into view when a replay is authored.

**The ruling — option (a), required.** Every replay's header comment ends with a
`User events (DQ-63):` block — one line per scripted event (multiplicity noted), stating
(1) the builder action it asserts and why a real person would take it unprompted there,
and (2) any reachability constraint on *when* it fires: a `precondition:` (must follow
some state existing; any later moment emits the same document) or a `TIMING:` flag (the
fixture is reachable only in a specific window). A no-event replay writes `none`. The
block is part of a replay's done bar — the replay-author agent, which works from the
how-to, treats a missing or incomplete block as unfinished work. Silence is thereby
informative: a header with no TIMING flag *means* no timing-sensitive events, because
every replay was forced to consider the question. A TIMING flag is a design signal at
authoring time: either the dependence is the example's point, or it is a UX fragility
worth a DQ (the DQ-61/DQ-62 precedent).

**Rejected:** **(b) declaration in the example doc** — puts the flag one file away from
the script that makes the assertion, where the authoring agent isn't forced through it;
**(c) status quo** — the next fragility again surfaces only in later review, if at all;
**advisory strength** — a bare header would mean either "no events" or "the author didn't
look," which is exactly the failure mode that let #21's fragility slip through, and
unenforced conventions erode.

### To apply

- `../appspec-wizard/docs/replay-authoring.md` — the declaration rule (its own section,
  before dispatch order). **[done 2026-08-17]**
- `../appspec-wizard/src/engine/replay-0*.test.ts` — one-time sweep: all six existing
  replays (01, 02, 03, 05, 06, 21) gain the block; none is TIMING-sensitive post-DQ-61
  (#21's note records the dissolved fragility; #6's notes its pre-DQ-61 draft status).
  Suite: 122 passed, 1 skipped (replay #6 parked on DQ-60, unchanged). **[done
  2026-08-17]**
- `schema/v0.md` / `notes/wizard-flow.md` — no change (an authoring-process convention;
  no document shape or flow step touched). **[n/a]**
- `notes/decisions-queue.md` — DQ-63 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`. **[done 2026-08-17]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-19 — DQ-60: the methods layer is forward-authorable — T16 gains a bind-existing arm and a description slot, writes both method edges itself, and a method's empty input is filled by the fifth user event ("revisit a method" — the DQ-52 mirror)

**Surfaced by replay #6** (the public reviews board — the methods layer's isolating
example), ratified in conversation. Four rulings:

1. **Bind-existing (gap 1 → 1a).** T16 gains a "use an existing method" arm, mirroring
   T6's `existing` arm for data types: the user selects a prior method and only the edge
   is written — no `methods[]` node is created. Forced by r3/r6 both binding
   `m-get-places`. Rejected: answering the second read `direct` (a fixture edit — the
   declared same-aggregation tie would go unrecorded); silent dedup by `methodId` inside
   the mutation (hides genuine id collisions).

2. **Both edges (gap 2 → 2b).** T16's mutation maintains the DQ-23/P7 symmetry itself:
   the target requirement's `methodIds` edge **always**, and the consuming component's
   `bindings.methodIds` **when the component is already formed** (derived via
   `bindings.requirementIds`, so `T16Answer.readComponentId` is retired). Pre-formation,
   T15's copy rule lands the component side exactly as before. The property that decided
   it: **order-independence** — correct whether the method is authored before formation
   (today's only path) or after it (any future revisit / serving-change event). Rejected:
   **2a** — ranking T16 ahead of T15 in dispatch by completing invariant 4's blocker list
   (its rationale does extend word-for-word to T16, but it fixes only the ordering and
   leaves the one-sided XOR write as a landmine that re-fires on any late-authored
   method); dropping one edge from the fixture (against the DQ-54 line — the dual edge is
   deliberate schema symmetry).

3. **Description (gap 3 → 3a).** T16's answer gains `description?` — re-supplied prose,
   like T4/T5 descriptions; the schema's `methods[].description?` slot already existed,
   it was simply unauthorable. Rejected: treating method descriptions as
   compare-stripped annotation (they are content, and it would widen DQ-51's `"//"`
   rule); deleting them from the fixture.

4. **No forward references (the caveat — the DQ-52 mirror).** A method's `input` may
   **not** name a data type that does not yet exist: select-from-prior stays honest, and
   the conformance suite must never certify a session no user could have (DQ-52's own
   rejected stand-in, recurring here). The repair is the **fifth user event, "revisit a
   method"**: it re-enqueues T16 targeted at the *method* (elsewhere T16's target is the
   read requirement), and the fill answer sets **only the empty `input` slot** —
   fill-empty-only is the stated boundary, since T16 lacks the append-only-by-construction
   shape that made T9's revisit safe for free. Wider fills and edits await forcing
   examples. Replay #6 authors `getReviewsForPlace` with no input during a2's chain and
   fires the event once `dt-place` exists — replay #1's `revisit-fields` shape exactly.
   Accepted cost (same as DQ-52's): one more user event, decided from one forcing example.

### To apply

- `notes/wizard-flow.md` — T16: the three arms (new / bind-existing / fill), the
  `description?` slot, the both-edges mutation, the forward-reference ban + revisit
  event; OQ-flow-4 notes the ratified method-input-fill sliver. Update-log entry in
  `archive/wizard-flow-updates.md`. **[done 2026-08-19]**
- `schema/v0.md` — no change (`methods[].description?` and both edges already the
  documented shape). **[n/a]**
- `notes/decisions-queue.md` — DQ-60 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`; the queue is empty again. **[done 2026-08-19]**
- `../appspec-wizard` — `src/templates/t16-method.ts`: the answer becomes a three-arm
  union (`new` / `existing` / `fill`), gains `description?`, drops `readComponentId`,
  and the mutation writes both edges; `src/engine/engine.ts`: `revisitMethod(methodId)`
  beside `revisitFields`; `src/engine/replay.ts`: a `revisit-method` event step;
  `docs/replay-authoring.md`: five out-of-loop events + the method-input late-reference
  rule; engine unit tests updated/added. **[done 2026-08-19]**
- Replay #6 re-scripted against the ruling (replay-author) and green — 76 steps, all
  three T16 arms + the revisit-method event exercised; suite 125 passed, 0 skipped.
  Replay #9 unparked. One accepted ordering flip: under DQ-61's pending re-offer, T16 now
  dispatches *before* T15 (rule-consistent), and the pre-formation path — T15's copy rule
  landing the component edge — is the one exercised; 2b's order-independence confirmed in
  practice. **[done 2026-08-20]**
- `README.md` + `examples/queue.md` pointers — at wrap-up.

## 2026-08-20 — DQ-64: one requirement may span several data types — T6 gains an attach loop, T15 groups may narrow their copied types (subset-only); fan-out is their composition (options 1+2)

**Surfaced by replay #8** (the interests calendar — the `card:req-fanout` first), ratified
in conversation. The fixture's shape: one requirement (r3, "add and update dated items
manually") binds all five dated types (Event, Deadline, TicketRelease, Todo, Note — distinct
types per DQ-31) and fans out into five add-forms, each binding exactly one; the read side
(r4) binds the same five under a single union-render calendar. Three template facts made it
unreachable: T6 fires only on an empty requirement and never re-offers; types are created
only through T6; T15's copy rule gives every group the union of its requirements' type
edges. Rulings:

1. **The attach loop (option 1).** After any attaching T6 arm finishes — an
   existing-in-spec edge write, the new-type modeling sub-flow's return, or the
   already-on-network capture — T6 **re-offers on the same requirement**: "Does this
   involve another thing?" — the same menu plus a leading **"nothing else"** decline.
   Each further attach re-queues the re-offer; the decline ends the loop (ledger-only,
   like DQ-61's exit). Every data-bound requirement pays the one extra beat — the accepted
   cost of choosing option 1; `skip for now` defers exactly as today. The **read-serving
   follow-up** (finding 13) is asked **once per read, after the loop concludes** (at the
   decline) — it is about how the read is served, not about any one type, so it does not
   repeat per attach.

2. **Subset groups (option 2).** A T15 group may carry an optional `dataTypeIds` — a
   narrowing of what the formation copy rule would produce. The validator's bound is
   **subset-only, non-empty**: a component's `bindings.dataTypeIds` must sit inside the
   union of its requirements' own type edges — the override removes, never adds. Component
   bindings stay requirement-honest; the linkage chain is untouched. No schema shape
   change — the slot exists; its derivation note changes from "copied" to "copied,
   optionally narrowed."

3. **Fan-out is the composition, not a construct.** A requirement may appear in **more
   than one** T15 group when the groups carry distinct type subsets — one intent, several
   per-type components. A fanned-out requirement's subsets must **partition** its type set:
   together they cover every attached type (nothing silently unrealized — the DQ-47
   honesty), and they do not overlap (an overlapping fan-out waits for a forcing example).
   Elicitation: when a multi-type requirement reaches formation, T15 asks one question —
   **one component over all of them** (the default; the plain copy rule, exactly what the
   union read wants) or **one per kind** (the fan-out; each formed component confirmed with
   its one type). Phrasing TBD under OQ-flow-3.

4. **Rejected.** A first-class fan-out arm (DQ-64 option 3): the composition of two
   generic moves covers the case; a dedicated construct adds surface without new
   expressive power — revisit only if the fan-out elicitation proves clumsy in practice.
   Refitting the fixture (option 4): rewrites a committed document whose stated point is
   the fan-out, and cannot cover the union read anyway (r4 is deliberately one requirement
   over five member types).

### To apply

- `notes/wizard-flow.md` — T6: the attach loop + "nothing else" decline + the
  follow-up-once rule; T15: subset groups + the fan-out question + the partition bound.
  Update-log entry in `archive/wizard-flow-updates.md`. **[done 2026-08-20]**
- `schema/v0.md` — no shape change; the two agree-clauses (header invariant + the
  requirement-edge and `bindings.dataTypeIds` comments) now state the subset-only bound
  and the partition rule. **[done 2026-08-20]**
- `notes/decisions-queue.md` — DQ-64 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`; the queue is empty again. **[done 2026-08-20]**
- `../appspec-wizard` — `src/templates/t6-attach-data.ts`: the `nothing-else` arm, the
  re-offer as the engine's T6→T6 self-route (the T9-loop pattern; `already-on-network`
  now queues T13 + the re-offer, the decline queues T15 + the T16 routing), the decline
  leading the choices only on a re-offer; `src/templates/t15-group.ts`: per-group
  `dataTypeIds` narrowing validated (subset-only, non-empty) + the partition check, both
  BEFORE any node lands; `docs/replay-authoring.md` updated (loop, decline,
  readServing-on-decline, subset groups, the typical-run line); 6 new DQ-64 unit tests;
  replays #1–#3, #5, #6, #21 re-scripted with the decline beat (the accepted extra beat,
  in re-offer seat order). Typecheck clean; suite 131 passed, 1 skipped (the #8 draft).
  **[done 2026-08-20]**
- **DQ-65 follow-through (2026-08-20):** the re-script surfaced one implementation gap in
  the loop — a second `new` on the same requirement never re-ran the modeling sub-flow
  (T7/T8's per-requirement asked-ledger keys, finding 20's shape, were never un-ledgered),
  so the ratified multi-new case (r3 creating five types — this ruling's headline) was
  unreachable. Assessed as within this ruling's mandate, not a new fork: fixed via the
  DQ-53 `reopens` mechanism (T6's `new` arm re-opens T7/T8 on its requirement; option 2
  of the DQ-65 queue entry), + a two-new-types unit test; suite 132 passed, 1 skipped.
  Promoted the same day as the DQ-65 addendum entry (below). **[applied 2026-08-20]**
- Replay #8 re-scripted against the ruling (replay-author) and driven to green.

## 2026-08-20 — DQ-65 (DQ-64 addendum): a repeat `new` re-runs the modeling sub-flow — T6's `new` arm re-opens T7/T8

**Surfaced by replay #8's re-script** (the second `new` on r3 dead-ended), ratified as an
addendum to DQ-64 — the multi-new case was that ruling's headline (r3 creating its five
dated types), so this closes an implementation gap rather than opening a fork. The gap:
T7/T8's asked-ledger keys are per-requirement (finding 20's target rule), were written when
the first new type was modeled, and nothing un-ledgered them — so a requirement could
attach existing types forever but create only one new type, ever.

**The mechanism (DQ-65 option 2):** T6's `new` arm declares `reopens` for T7 and T8 on its
requirement — the DQ-53 mechanism (delete the ledger keys so the standing triggers re-fire
on the sweep). Each `new` therefore runs the full sub-flow (T7 → T8 → T9… → T13 → T17)
for a fresh draft. Finding 20's clean "target = the routing requirement" key shape is kept.

Rejected: an explicit `T6→T7` route (needs a second `T7→T8` route too — the declared-queues
path still consults the ledger — and widens the ledger-bypass exemption); re-keying T7/T8
per draft (synthetic targets every script must mirror; loses finding 20's rule); amending
DQ-64/the fixture (re-opens the ratified one-requirement-five-forms design).

### To apply

- `../appspec-wizard` — `src/templates/t6-attach-data.ts` reopens hook + the support.ts
  reopens doc note; two-new-types unit test; `docs/replay-authoring.md` T6 entry +
  "Remaining fixtures" #8 line. **[done 2026-08-20]**
- `notes/wizard-flow.md` — T6's attach-loop clause notes the repeat-`new` re-runs the
  sub-flow (engine ledger mechanics stay in the engine docs). Update-log entry in
  `archive/wizard-flow-updates.md`. **[done 2026-08-20]**
- `notes/decisions-queue.md` — DQ-65 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`; the queue is empty again. **[done 2026-08-20]**

## 2026-08-27 — DQ-66: navigation waits for placement and re-asks on growth

**Surfaced by #22 ("If you like…"), the first driven app** (2026-08-24): the drill-down
answer (T11, "open a detail page") creates the detail view on the spot, while the catalog
views a menu needs are created only by the placement pass (T20) at the end of the round. The
document therefore briefly held only detail views, which met T10's two-or-more-views trigger;
T10 took the floor ahead of the six queued placements and, being asked once ever, could only
be declined or answered over pages a menu should not link. `no-legal-answer` declared.

**Cause, corrected by the option trials** (`notes/trials/dq-66/`): not trigger order but the
DQ-50 chain preference — T20 items are chainless, the T11-queued T10 carried the intent's
chain tag, and `Worklist.next()` takes the in-chain pool first.

**The ruling** (the user's answers to the six prepared questions, 2026-08-27):

1. **Placement before navigation — seventh ordering invariant.** A queued T10 is ineligible
   while any T20 is pending. The wizard never proposes a menu before the pages it would
   link exist. (Option 1's mechanism; trial branch `trial/dq66-opt1`.)
2. **Re-ask on growth — T10 loses its once-ever ledger key.** Whenever the set of
   top-level views grows after T10 was last asked, T10 fires again (after the new view's
   placement, by invariant 7), **proposing the current menu plus the new page** — never the
   default menu over all views, so a plain "keep" cannot overwrite a customized menu. The
   menu itself never changes without an answer. (Option 2's trigger; trial branch
   `trial/dq66-opt2`, with the proposal changed as stated.)
3. **A re-answer supersedes the menu whole; declining leaves the menu exactly as it is.**
   Removing a menu remains the explicit `remove` choice, never the meaning of a decline.
   Replacing the menu is ordinary behavior, not an exception: the flow's earlier refusals
   of revision doors were scope discipline ("wider than its example"), not a prohibition —
   "the AppSpec is evolved, not authored once" (2026-05-18) is the standing principle. The
   phrase "revision machinery the flow deliberately lacks" (DQ-66 entry) overstated it.
4. **No forward references.** A navigation answer names only views that exist; the "every
   domain value is a VIEW REFERENCE" invariant stands. (Option 4 rejected.)
5. **"Decline now, come back later" is fair but no longer needed**: under 1 and 2 the
   builder is never asked early and never has to remember to return.
6. **An unreachable view is a defect the generation gate (T19) reports** — a third gate
   item beside unbound requirements and unplaced components: a view that no menu item,
   page-order entry, direct link, or parameter edge reaches (and is not the landing / sole
   view). Answering it re-opens T10. This is the backstop for a declined re-ask.
7. **Drill-down detail views are excluded** from the default menu proposal and from the
   growth trigger (a view reached by a `parameterizes` edge is not top-level). They may
   still be added by hand at customize.

**Rejected:** a separate "revisit navigation" user event (option 3 — the re-ask plus the
gate cover every case named; adding an event nothing requires would be the DQ-53 posture
in reverse); forward promises (option 4 — reverses DQ-52/DQ-60's doors-over-promises
stance and, as trialed, a broken promise dead-ends at finish); automatic *change* of the
menu (the wizard proposes; the builder answers). The DQ-52 worry about wizard-led
re-triggers does not apply: T10's default is wizard-proposed by design (DQ-6), and a
re-proposal at the end of a round is intake, not interruption (DQ-61's reading).

**Settled at propagation (within this ruling's mandate):** a kept or customized re-offer also
places the nav component on the newly added view(s) — `menuVisibleOn`'s default of "all
views" applied — so the revised menu is rendered where it links; declining places nothing.

Also settled at propagation: the unreachable-view gate item is raised only when a nav
component exists (with no chrome at all, DQ-34's runtime-routed `view:multi` stays legal — #10);
a re-offer answer must keep the nav component's id (a different id is refused, not swapped);
the gate item has a `remove` arm beside `link`, like the other two items.

**Left open, to be forced by an example:** what `remove` at a re-firing does to the
component's existing placements; how a re-firing proposes an extension to `forward-back`'s
`pageOrder` or `direct`'s `links` (the ruling's "current menu plus the new page" is
menu-shaped); and T19's *link it* arm when no menu exists yet (a first-firing default, per
T10's own rule).

### To apply

- `../appspec-wizard` — worklist invariant 7 (lift `trial/dq66-opt1`); T10 trigger
  re-fire on top-level-view-set growth with proposal = current menu + new views, decline =
  no change, detail views excluded (lift and amend `trial/dq66-opt2`); T19 unreachable-view
  gate item that re-opens T10; unit tests; replays green; `docs/replay-authoring.md` T10
  line; the four trial worktrees retired after lifting.
- `notes/wizard-flow.md` — invariant 7 in the worklist section; T10 trigger / ledger /
  re-offer / decline prose; T19's third gate item; the T20 and T11 interplay sentences;
  update-log entry in `archive/wizard-flow-updates.md`.
- `notes/decisions-queue.md` — DQ-66 marked promoted, entry (with its *Prepared for
  ruling* block) moved verbatim to `archive/decisions-queue-resolved.md`.
- Re-drive #22 from the co-spec to its next wall (expected: the round-4 method question,
  T16 — pressure point 1, not yet queued).

## 2026-08-28 — DQ-67: a scoped feed is an aggregation, and the scope is declared shape — the caller-relative `scope` slot (option 1)

**Context.** Example #22 ("If you like…", the first driven app) walled at the method
question (T16) on its defining read: "on a movie's page, see the recommendations for it
written by people I follow" — an aggregation of existing Recommendation records across
everyone's repos, restricted to records whose author appears in the caller's own
`Follow.person` values. No slot could express the restriction; queued as DQ-67 with five
options, all five trialed (`notes/trials/dq-67/`, worktrees `dq67-opt1..5`), prepared for
ruling 2026-08-27. Ruled 2026-08-28 for **option 1**, informed by the option-1 trial
(emitted; 169 tests; the relation stated in the slot itself).

**The ruling, and the two questions it answers:**

1. **Which records the reader is served is part of the app's declared shape, not
   implementation beneath the spec.** The follows lens is the product's identity (co-spec
   decisions 8–10: no everyone's view exists, "hidden or otherwise"); a spec that cannot
   state it describes a different app — DQ-44's "honest plumbing, dishonest map" rejection
   applies to prose as it did to a facet, and DQ-28's visibility payoff applies a fortiori.
   The distinguishing line against round 1's folded-in catalog search (kept beneath the
   spec): a search box refines how the reader looks through the same records and is a
   control the reader operates; the scope changes which records exist for the reader at
   all and is ambient, never operated. Options 4 (prose) and 5 (client-side wire) rejected.
2. **A query that returns existing records unchanged but fewer of them is still an
   aggregation.** The DQ-21/DQ-26 line — aggregation collects/merges, computation derives —
   holds, and accepted usage agrees: atproto's own sense of aggregation (an AppView
   collecting records across repos, the ecosystem this schema lives in) and relational
   algebra's (a caller-relative restriction is a selection/semi-join over existing data,
   categorically distinct from computing new values). A future developer reading
   `computed` on a method that returns records verbatim would be misled. Option 3 rejected;
   `derivesFrom` keeps its single DQ-28 meaning (option 2 rejected — one slot may not mean
   two things by species; a rename of option 2's semantics, e.g. `selectedFrom`, was
   considered and set aside because naming only the collection leaves the relation in
   prose: `filteredBy: [dt-follow]` could mean follows-only, follows-excluded, or
   follows-ranked, and a generator could not build the lens from it).

**The slot** (`schema/v0.md`, between `derivesFrom` and `servedBy`):
`scope?: { by: "author" | { field }, in: { dataTypeId, field } }` — keep only the
aggregated records whose `by` (the record's author DID, or a named field of the returned
type) is one of the caller's own `in.dataTypeId`.`in.field` values. Properties:

1. **Appview-only**: the slot pairs with `served:"appview"` as `derivesFrom` pairs with
   `computed`; refused otherwise.
2. **Pure static declaration, edge-less**: the caller's collection is read server-side for
   whoever is asking — no `parameterizes` edge, distinct from `input` (DQ-23), which stays
   the one per-call parameter (#22's scoped queries still take the movie as `input`).
3. **No forward references** (the DQ-60 rule): `in` must name an already-modeled,
   caller-owned (single-writer) collection whose named field exists; a `by:{field}` must
   name a field of the returned type.
4. **Asked as one clause of T16's method question** when the builder says aggregation;
   leaving it unset means "from everyone" (#6's and round 1's catalogs).
5. **The matching algorithm** (DID vs handle, case, resolution) **is implementation**
   (meta-pattern); generators must honor the declaration.
6. **Minimal grammar now, grown per forcing example**: one scope, positive form only;
   `by:{field}` is typed and refusal-tested but unexercised. Any widening (negation /
   block lists, several scopes, time windows) waits for its forcing example and must pass
   the DQ-44 client-realizable-floor test — a scope must be honestly enforceable by a
   client that fetched the records — before entering the vocabulary.

**Rejected:** option 2 (`derivesFrom` on appview methods) and its rename variant — see 2
above; option 3 (`computed` + `derivesFrom`) — see 2 above, and it takes the app's
defining read off the A7 aggregation axis; option 4 (description prose) and option 5
(aggregate-everything + client filter) — see 1 above; option 5 additionally breaks DQ-23
(a second runtime producer on a one-input method), DQ-46/47 (one realizing component), and
DQ-62 (the wire's input end is a `do-ui` input).

**Left open, to be forced by an example:** the scope-grammar widenings in 6; a revisit
door for a scope forgotten at authoring (the fill stays `input`-only — the trial's
ordering-trap finding); whether the vocabulary should distinguish a collection the caller
keeps for themself (Follow) from one everyone contributes to (Movie) — topology cannot,
which made 37 of the trial's 38 offered `scope in:` choices wrong (a presentation problem
with a structural root; goes to `notes/open-questions.md`); and the co-spec gaps the trial
recorded without inventing (what selecting a recommendation does; where a thing's own
fields show on its detail page).

### To apply

- `../appspec-wizard` — lift `trial/dq67-opt1` commit `c5f7ce9`'s engine files
  (`src/types/appspec.ts`, `src/templates/t16-method.ts`, `src/engine/engine.test.ts`,
  `docs/replay-authoring.md`); typecheck + tests + replays green; the five trial
  worktrees/branches retired after lifting.
- `notes/wizard-flow.md` § T16 — heading parenthetical, intro sentence, `scope` bullet,
  `served` clause, Queues line, engine-is-implementation line, revisit sentence (the
  trial's drafted wording); update-log entry in `archive/wizard-flow-updates.md`.
- `schema/v0.md` — the `scope` entry; the P7 DQ-21 line; the T16 coverage row.
- `notes/open-questions.md` — new question: the scope grammar's stopping point and the
  caller-kept vs communal collection distinction.
- `notes/decisions-queue.md` — DQ-67 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`.
- Re-drive #22 from the saved session past T16 to emission (the option-1 trial's
  `trial-22.json` is the expected path); coverage entry; queue row `complete`.

## 2026-08-30 — DQ-68: a scope may name the caller's records themselves — `in` with no field is a match by record identity (option 1)

Example #24 (the "Demand" board, the first idea-list app; driven session 2026-08-29) walled
at its round-3 method question, step 129 (`no-legal-answer`). An *ask* — "merge your similar
request into mine" / "hand over ownership" — is a small Ask record in the asker's repo
pointing at the target request (co-spec decision 6), and the read "the asks aimed at my
requests" is the owner's **only** way to see asks: every Ask across everyone's repos, kept
only where its `request` reference points at one of the caller's own Request records. DQ-67's
scope grammar could only match a *field's values* in a caller-owned collection; no field of
Request holds a record's own identity, so every offered `scope in:` choice would have declared
a false match (and the one entry labeled *Your own* — `OwnershipGrant.request` — is a
different set). Queued as DQ-68 with four options; three trialed in parallel worktrees
(option 1 built the widening, 172/172, and cleared the wall in one answer; option 2 declared
the read `computed` and emitted; option 3 left the lens in prose and emitted, its query
shape-identical to the public board query); prepared 2026-08-29 with five user-only
questions; ruled 2026-08-30.

**The ruling: option 1 — the scope grammar widens.**

1. **"The records I own in this collection" is a thing an aggregation's scope may name.**
   `in` may name a collection with **no field**: `{ dataTypeId }` alone means the caller's
   own records of that type, matched by **record identity** — keep the aggregated records
   whose `by` field points at one of them. **Absence is the marker** (no explicit token):
   `{ by: { field: "request" }, in: { dataTypeId: "dt-request" } }` reads exactly as the
   entry's example. The field form (`{ dataTypeId, field }` — that field's values) is
   unchanged; #22's follows lens still means what it meant.
2. **The reference-typing refusal is in** (the DQ-60 mirror for references): in the records
   form `by` must be `{ field }`, and that field of the *returned* type must be a
   `reference` whose `refTarget` is `in.dataTypeId`. `by: "author"` is refused (an author
   is a DID, never one of the caller's records); a non-reference field, or a reference to a
   different type, is refused. First exercise of `by:{field}`.
3. **The second wall is not folded in.** The supporter count across a merge (#24 r12:
   "supporters of this request, plus of any request merged into it") is relative to the
   query's **parameter** (the request on the page), not the caller; no scope applies and
   the vocabulary has no "follow a reference link from the parameter". Ruled: **queued as
   its own decision (DQ-71)** when #24 re-drives, with its own options and (if wanted)
   trials — not settled here by prose or a stale binding.

The prepared block's remaining questions fell away with option 1: no prose exception to
DQ-67 point 1 is opened (whether this lens is the app's identity never needed deciding),
DQ-67 point 2 stands unreversed (record-identity selection is still collecting, not
deriving), and the product keeps its in-app asking feature (option 4 untaken).

**Precedent effects:** OQ9(a)'s "widenings wait for a forcing example" gets its first
widening, with #24 as the forcing example — DQ-67 property 6's grown-per-forcing-example
clause exercised as written. OQ9(b)'s over-inclusive sort is confirmed by the same run:
Request is the board's communal pool *and* the records-themselves answer, so it sorts under
*Shared* while being correct — a filter would have hidden the right entry. DQ-21/23/26/28
and DQ-67 points 1–2 are upheld unchanged.

**Rejected:** option 2 (`served:"computed"` + `derivesFrom` — declares a plain collect a
derivation, reversing DQ-67 point 2 and leaving the A7 axis; its trial also mis-filed Ask
under *Your own*); option 3 (the lens in description prose — DQ-67 point 1's rejection
applies, and the trial found the emitted query shape-identical to the board query, the
everyone's-asks feed the co-spec says does not exist); option 4 (drop the Ask record — the
product keeps the in-app asking feature).

**Left open, to be forced by an example:** the remaining OQ9(a) widenings (negation/block
lists, AND-ed scopes, time windows); anything parameter-relative (DQ-71 — not a scope); the
`by` half's absence from the choice list (free text a builder must know to supply — the
option-1 trial's legibility finding); the scope-forgotten-at-authoring door (fill stays
`input`-only); OQ9(b)'s caller-kept vs communal distinction (the sort mislabel has now been
the right call once).

### To apply

- `../appspec-wizard` — copy `trial/dq68-opt1` commit `129f93b`'s four engine files into the engine repo
  (`src/types/appspec.ts`, `src/templates/t16-method.ts`, `src/engine/engine.test.ts`,
  `docs/replay-authoring.md`); typecheck + tests + replays green; the dq68 trial
  worktrees/branches retired once that change is committed.
- `notes/wizard-flow.md` § T16 — heading tag, intro sentence, the whole scope bullet (the
  trial's drafted wording, with the second-wall pointer now naming DQ-71); update-log entry
  in `archive/wizard-flow-updates.md`.
- `schema/v0.md` — `methods[].scope.in.field` optional, the absent-field meaning, the
  reference-typing rule.
- `notes/open-questions.md` — OQ9(a) first widening recorded; OQ9(b) lean confirmed.
- `notes/decisions-queue.md` — DQ-68 marked promoted, entry moved verbatim to
  `archive/decisions-queue-resolved.md`; **DQ-71** (the parameter-relative second wall)
  queued when the re-drive reaches it.
- Re-drive #24 from step 129 (the option-1 trial session is the expected path): the scope
  answer accepted, then the r12 method question walls → DQ-71; #24 stays `blocked` on
  DQ-71; run record updated.

## 2026-09-01 — The reads refactor ratified: topology leaves the data type; every read declares what it returns, whose repos it draws from, and who answers it

Not a queued DQ — ratified directly from a design conversation (2026-08-30 → 09-01) that
began as a question about AppViews and ended at a forcing thought experiment: a hypothetical
**Bluesky composer** that both writes posts (records in the existing `app.bsky.feed.post`
lexicon, into the user's own repo) and reads the network timeline (from Bluesky's AppView).
Today's schema cannot describe it — `dataTypes[].topology` holds one value and Post needs
`single-writer` and `read-appview` at once, `read-appview` being read-only by definition. The
two available workarounds each lie: splitting Post into two types sharing one NSID erases the
write/read overlap a generator needs for read-after-write freshness; dressing Bluesky's API
up as an owned `served:"appview"` method triggers the runnable-default guarantee on a query
only Bluesky can answer.

**The diagnosis.** atproto is radically asymmetric: an app writes to exactly one place (the
signed-in user's own repo), while all the variety lives in reads. The `topology` enum was a
per-type summary of per-read facts, workable only while each type happened to be read one
way. DQ-21 moved owned aggregation off the type onto the query in 2026-06-08; this ruling
finishes that move.

**The ruling — eight points** (target shape, old→new map, and the evidence in
**`notes/reads-refactor.md`**, the working artifact):

1. The refactor happens: types stop carrying data topology; reads become declarations.
2. Types keep shape and identity only (`fields`, `cardinality`, `source`/`lexicon`,
   `mergeIdentity`, `origin`); the `topology` slot is deleted.
3. Writes get no new construct — do-data requirements already say everything.
4. Every read declares: **returns** (+ `input`/`scope`), **from** (self — the unmarked
   default — / a listable set / the whole network), and **answeredBy** (the client where
   possible; for network reads a contract either *declared* here, `servedBy` optionally
   naming an external fulfiller by DID with the runnable-default guarantee as today, or
   *external* — someone else's API, only the call generated).
5. `multi-writer-merge` decomposes into `from:{set}` on reads + `mergeIdentity` on the type;
   the identity question's trigger becomes structural (a written type read beyond `self`).
6. `derivesFrom` entries carry their own `from` (corpus location no longer rides on types).
7. The DQ-67/68 scope grammar transplants unchanged onto network reads.
8. The set grammar admits three forms, none prohibited: a literal DID list in the spec (the
   `servedBy` in-spec-identity reasoning), configured at deploy (the bare-URL pattern), and
   derived from data — the last **able to start at the read's `input` record and follow
   declared fields** (the DQ-71 shape; forced independently by invite-based list membership,
   per the #2 correction recorded in the note).

**Evidence.** Three full re-expressions before ratifying: #9 (all three service shapes
survive; the follow list was found misdescribed — the user's own follow records are honestly
`from:"self"`, no external service), #24 (the DQ-68 scope transplants verbatim; the field-
value filter and DQ-71 carry over unsolved and undisturbed), #2 (the decomposition is clean;
the translation exposed that today's spec never says whose repos the merge set is — prose
only, invisible to a generator; the explicit `from` slot surfaces the gap and homes the
answer). Nothing ratified failed to translate.

**Sequencing (the user's ruling, all three 2026-09-01):** ratify now, **trial the
implementation** before it lands (option-trialist worktree; the note carries the ripple map —
schema, T13/T14/T16, fixtures, replays, engine types; the Bluesky composer is the natural
probe app). **DQ-71 stays queued** — the input-relative corpus grammar is shaped to answer it,
but the ruling is DQ-71's own. **#2's successor example** (invite-based membership) names both
membership models — owner-curated members field, or two-sided Invite/Accept records — as
candidates; its co-spec decides.

**Rejected:** keeping `topology` and splitting same-NSID types per read posture; modeling
external APIs as owned methods; prohibiting literal or deploy-configured member sets (a
hardcoded family app is the builder's legitimate choice).

### To apply (after the implementation trial, not before)

- `notes/reads-refactor.md` — the standing artifact; created with this entry.
- `schema/v0.md`, `notes/wizard-flow.md`, fixtures, replays, `../appspec-wizard` engine —
  untouched until the trial is evaluated; the note's implementation map is the checklist.
- `notes/roadmap.md` — item F added (the trial, runnable now).
- `notes/open-questions.md` — OQ9 gains a pointer (parameter-relative expressions have a
  ratified future home; DQ-71 still owns the ruling).
- `notes/decisions-queue.md` — DQ-71 status notes the reframe, stays queued.

## 2026-09-03 — DQ-71: an aggregation may follow a reference link forward from its input parameter — the `inputFollows` slot (option 1, in forward form)

**Context.** App #24 (the Demand board) walled at its merge-count read on 2026-08-30: "supporters
of this request, plus of any request merged into it" is relative to the query's `input` (the
request on the page), not to the caller's own records, so no scope could say it, and binding the
plain `getSupporters`, a prose-described twin, or `computed` each mis-declared. Three option trials
(2026-08-30, `notes/trials/dq-71/`) all emitted; the user then amended the co-spec so merges are
recorded in **both** records (`mergedInto` on the absorbed request, a `mergedFrom` list on the
absorbing one) and, on 2026-09-02, settled the counting rule (chains follow through; a link counts
only when both sides recorded it; supporters dedupe by identity; computed at read time) and the
direction (a machine-readable slot). The forward-form re-trial (`notes/trials/dq-71/forward-form.md`,
2026-09-03) built the slot and emitted #24; the ruling was completed the same day. The queue entry's
full record is archived verbatim in `archive/decisions-queue-resolved.md`.

**Resolution — RESOLVED, seven points.**

1. **A machine-readable slot, generic in the schema.** The counting rule lives in the document as a
   construct a generator can build from unaided; the app's own nouns (Support, Request, `mergedFrom`)
   appear only as its values. The general principle: when every fact a rule needs is already declared,
   a slot — not prose — is what lets a generator build the working read.
2. **Prose behind a reference stays right only for externally answered reads** (someone else's API
   answers the read; the spec records the call). Roadmap G notes XRPC lexicon queries as the eventual
   reference machinery.
3. **The slot, in forward form:** `inputFollows: { field, transitive, reciprocal?, dedupeBy? }` on a
   read that declares an `input` — the corpus starts at the selected record and follows its own
   `field` (a reference or list-of-reference from the input's type back to the same type) to other
   records of its kind, repeating when `transitive`; a link counts only where the reached record's
   `reciprocal` field points back (the handshake — each link a mutual, signed, record-verifiable
   attestation); gathered records dedupe by `dedupeBy`; read-time by construction. Typed refusals in
   the DQ-68 model, including `field` ≠ `reciprocal`. Home: its own slot beside `scope` (scope is
   caller-relative, this is parameter-relative — DQ-28's separate-slot pattern; the follow yields
   records to join on, not repos, so it is not folded into the refactor's set grammar).
4. **The crossing count belongs to the existing supporters list, and the existing query is revised,
   never twinned.** The DQ-60 revisit door widens minimally: a revisit may set an absent
   `inputFollows` and reword the `description` (which otherwise becomes false), besides filling an
   empty `input`. Editing `scope`, unbinding, and retiring a read stay open slivers of OQ-flow-4.
   The user declined a separate queued decision for the door.
5. **The choice-group floor is acceptable** — in forward form the typing rule bounds the list to
   self-referencing links (two here, both true) — and the self-links are offered under **two
   role-labeled headers**, *the link to follow* and *the link they must point back with* (headers
   sort, never filter: DQ-68). The chains flag and dedupe rule are parts of the same answer, rendered
   as controls by the browser UI (build step 5).
6. **The count does not stop at the merge boundary** (question 6 moot; option 4 not taken).
7. **A `list-of-reference` field kind** joins the closed field-kind set (DQ-16's precedent), and the
   field menu offers a reference to the type being edited (a self-link), so `mergedFrom` is declared
   literally; the re-trial's one-reference-sub-object wrapper was a reading, not the shape.

**Landing target.** Applied **on the reads-refactor branch** (`trial/reads-refactor`, commit
`98ed803`, 2026-09-03), not on v0 main — the slot built once in its refactor home
(`reads[].inputFollows`), 178/178 tests, #24 re-driven on the new shape to emission with one
supporters read carrying the slot (`sessions/24-demand-sites.refactor.json`; report
`notes/trials/reads-refactor/dq71-landing.md`). Under the refactor the "appview-only" refusal reads
"declared-contract network reads only"; the revisit door is "revisit a read".

**Rejected:** link-following in prose (option 2 — the map understates the query; DQ-44); binding the
plain method as-is (option 3 — a description contradicting its requirement); the product change
(option 4); the backward one-hop form (superseded by the co-spec amendment); a fold-at-merge
snapshot (not recomputable from live records); `mergedFrom` alone as authoritative (chain inflation
by one owner); a single choice header (roles unlabeled); two separate questions (an extra beat).

### To apply

- `schema/v0.md` and `notes/wizard-flow.md` §§ T9, T16 (and the revisit door) — **when the refactor
  branch lands on engine main**, from the branch's `docs/proposed-flow-reads-refactor.md` (DQ-71
  sections folded in) — the pair stays untouched until then, the 2026-09-01 exception extended.
- `notes/open-questions.md` — OQ9's DQ-71 note closes (done 2026-09-03); OQ-flow-4 gains the door's
  widening and lists scope-edit and unbind/retire as still open (with the flow doc).
- `examples/apps/24-demand-sites.md` — run record for the 2026-09-03 re-drive (done); the canonical
  emission is the refactor-branch session once the branch lands; session two (the value-list edit)
  becomes runnable then.
- `notes/decisions-queue.md` — DQ-70 still needs its own ruling before #24's round 4 is canonical.

## 2026-09-03 — The reads refactor: implementation trial reviewed, GO ruled; the landing's riders

**Context.** The 2026-09-01 ruling asked for an implementation trial before anything lands. The
trial (`notes/trials/reads-refactor/report.md`, branch `trial/reads-refactor`) reported 2026-09-02:
the read construct built, all 18 fixtures re-expressed and re-emitting identically, 171/171 tests,
the Bluesky composer emitted with one Post type both written and read under an external contract.
The user went over it on 2026-09-03 and ruled a **GO**, with these riders (recorded in
`notes/reads-refactor.md` § "Trial review"):

1. **External contracts are exempt from the identity question** (T14) and from emission's
   merge-identity completeness check; the tombstone gate, which used the identical condition, moves
   with it. Merge identity matters only where the client itself reconciles copies.
2. **The tombstone trap is recorded, not fixed:** a lifecycle enum authored before a type's first
   shared read is never offered merge-wins removal and no late door exists — one more value on an
   existing enum, the same door as #24's session two; recorded under OQ-flow-4's field-edit sliver, a
   queued decision when that run walls. No crafted app.
3. **Procedures stay a dormant door** (the rewritten T16 authors reads only); recorded in
   `open-questions.md`, reopened by the first idea-list app that needs one. No crafted app.
4. **Silence has a defined meaning:** a read with no `reads[]` entry shows the whole collection of the
   user's own records, client-answered; an entry appears the moment a read declares anything beyond
   that (beyond self, a scope, a future filter slot — DQ-69's). A drill-down or search selection stays
   on the component's `parameterizes` edge (DQ-24), not a read entry.
5. **`servedBy` and `method` are optional on an external contract.**
6. **A derived read's output does not count as "read beyond self"** for T14 (its records are minted by
   the deriving service; #9's Media converges inside the derivation, DQ-25/26).
7. **Slot names as built:** `reads[]`, `readIds`, the DQ-60 event renamed "revisit a read".
8. **The caller-owned scope check is structural:** `scope.in` is refused as someone else's data when
   the app never writes the type **and** a network read returns it — both conditions (the second
   keeps #22's follows lens legal: own follow records this app does not write).

**Not ruled:** a scope on an external-contract read (permitted by the code, semantically dubious) —
the session recommends refusing or warning; left for a forcing example.

**Landing.** DQ-71 applied on the same branch (commit `98ed803`, 178/178) so both land on engine
main together; the user merges. The design-repo pair (`schema/v0.md`, `notes/wizard-flow.md`),
fixtures, coverage-matrix vocabulary, and OQ-flow-4/open-questions notes propagate at that merge
from the branch's `docs/proposed-flow-reads-refactor.md`.


## 2026-09-04 — DQ-69 + DQ-70, ruled together: typed inputs with a live source and a starting source; a gathered read may return several types as one list, carry a per-row facet, and declare its sort

**Context.** Two queued decisions turned out to share a construct. **DQ-69** (#25, the mental-health
community, walled 2026-08-29 at the read question for a division's feed): a gathered read could name
only one returned type, said nothing about the "N people marked this helped me" beside each row, and
could take only a record as its parameter — never a field value such as *which division*. **DQ-70**
(#24, the Demand board, round 4): the engine accepted the settings *form* as the source of the
"this piece's value drives that display" connection, while the flow prose (DQ-62) said the source
must be a stores-nothing control; and the board's read declared no parameter for the connection to
fill. Three DQ-69 option trials ran (`notes/trials/dq-69/`; option 1 built the three query slots and
emitted #25); DQ-70 was prepared from a code reading (no trials). On 2026-09-03/04 the user worked
through DQ-70 from the generator's side — what a generator would have to build, and whether the spec
can tell it — and the reframing that came out covers DQ-69's part (c) exactly. Both were then ruled
in one pass, question by question. The queue entries are archived verbatim in
`archive/decisions-queue-resolved.md`.

**The reframing (the user's, 2026-09-04).** A component, a view, or a read takes inputs, the way a UI
component takes props, and the spec's job is to name where each input's value comes from — not how the
code fetches it, but enough that a generator can build the fetch from the document alone. For any one
input there are **two separate questions**, and the queued options conflated them: *what supplies its
live value while the app runs* (a control the reader operates), and *what its starting value is before
the reader does anything* (a saved field, or a constant). A search box and a saved setting are not two
sources of one kind; they answer the two different questions about the same input. And an input must
be **typed** for either source to be checkable — a read whose parameter is "one value of the kind
field" says what a kind switcher may feed it and what a default-kind setting may start it with. The
test that made this belong in the spec rather than in builder-written code: reading one field from
the signed-in user's record and using it as a starting value is simpler than things the generator
already builds (drill-down, the place-search connection); leaving it out would make every "opens on my
preferred X" app carry the same hole.

**Resolution — RESOLVED, eight points.**

1. **Typed inputs (covers DQ-69 (c) and all of DQ-70).** A read, a component, or a view may declare
   the values it needs beyond its data, each a named input with a type: a **record type** (today's
   `input`, DQ-23 — unchanged in meaning, now one case), **one value of a fixed-value field** of a
   modeled type (an enum, a reference, a list-of-reference — "which kind", "which division"), or a
   **fixed list** of values declared in place ("sm | md | lg"). Applied: the Demand board's read
   declares a *kind* input; #25's division page declares a *division* input; a profile-picture
   component (the user's thought experiment) declares a *size* input.
2. **Two sources per input, each optional, both allowed at once.** The **live source** is a control
   the reader operates — the existing "keep it separate, and wire it" connection from the grouping
   step (the `parameterizes` edge), unchanged except that it now **names the input it fills**; its
   source stays a `do-ui` piece (DQ-62, DQ-58(b), DQ-24 stand — the engine's unchecked acceptance of
   a form there was the bug DQ-70 reported, not a widening to keep). The **starting source** is a
   field of a saved record (the reader's `Settings.defaultKind`) or a constant. An input with only a
   starting source is a filter the reader cannot change on the page; with both, the page opens on
   the saved default and changes when the reader uses the control; a control's *own* input may take
   the same saved field as its starting value (setting → switcher's start → list's live value is
   what "opens on my default kind, switchable" literally says). DQ-28's one-slot-one-meaning line is
   honored by construction — two slots, two meanings. DQ-32's "where a setting drives a read the
   existing edge covers it" is **restated**: the *starting source* covers it; the edge is the live
   half only. DQ-20(b)'s "app-level wiring" disposition is superseded for settings.
3. **The starting source is a declared fact, not prose.** "The board opens on my default kind" is
   part of what the app is (DQ-44's honest-map test, as DQ-68 applied it to a description sentence).
   The question that declares an input also asks its starting source; the grouping step's connection
   choice keeps its do-ui recognition rule (DQ-70 question 4) and is not where a setting is attached.
4. **A gathered read may return several record types as one list** (DQ-69 (a); option 1's shape:
   `returns` names a list of types). The interleaving is the server's, where the records are
   gathered; every timeline, notifications feed, and search result has this shape. DQ-31's
   client-side union over the reader's *own* collections stands unchanged as the display-time
   sibling; the multi-type return is its server-side twin.
5. **A gathered read's rows may each carry a derived facet** (DQ-69 (b)): a count of, and/or the
   authors of, records of a second type that point at the row ("N people marked this, and who").
   Part of the same read, not a second one — the server gathering the feed has the marks in hand.
   DQ-21/DQ-26's collect-versus-derive line is **redrawn at the row**: a collect may carry a per-row
   derived value; a read that *returns* derived values is still `derived`. Known softness, carried
   from the trial: a type with two reference fields at the same target gives the facet no way to say
   which one counts; no example has met it.
6. **Ordering: an author-stated creation time, and a declared sort.** atproto records carry no
   guaranteed creation timestamp of their own — the record key's timestamp form is a convention and
   `indexedAt` is the gatherer's clock — which is why Bluesky's post lexicon carries `createdAt`. So
   (i) #25's Resource and Idea gain a `createdAt` field (co-spec amendment), and (ii) a read may
   **declare its sort** — a field and a direction — rather than say "newest first" in prose; on a
   multi-type return the sort field must exist on every returned type. An implicit "creation order"
   facet was rejected as dishonest (nothing author-stated backs it); ordering-in-prose was rejected as
   the same map/plumbing gap.
7. **#25 gains a division picker** on the division page (co-spec amendment, DQ-69 question 6), so its
   division input has both sources — the remembered default to start, the picker live — matching the
   Demand board's "switchable" kind.
8. **Field-value input candidates are narrowed to fixed-value fields** (DQ-69 question 7): the read
   question offers as parameter candidates only enum, reference, and list-of-reference fields —
   never free text ("which *why*" is not a parameter anyone asks for). In the trial this cuts #25's
   nine field-value entries to five. This is a *typing* rule, not the communal-versus-caller-kept
   test OQ9(b) declined; OQ9(b)'s over-inclusive lean is untouched for scope candidates.

**Moot after the above:** whether #25's "one stream" is a hard requirement (point 4 gives it one
query); DQ-69 option 4 (collapsing Resource and Idea into one type with a kind — the two-type shape
works, and the #24-versus-#25 comparison is kept); DQ-70's three options as framed (all three assumed
the question was about the connection's *source*).

**The proposed shape (nothing here exists in the engine yet; the landing fixes the serialization):**

```jsonc
// on a read, a component, or a view
"inputs": [
  { "name": "kind",
    "type": { "field": { "dataTypeId": "dt-request", "field": "kind" } },  // or { "dataTypeId": "dt-place" } (a record) or { "enum": ["sm","md","lg"] }
    "startsFrom": { "dataTypeId": "dt-settings", "field": "defaultKind" } } // or { "constant": "md" }; optional
]
// the live source: the existing edge, now naming the input it fills
"parameterizes": { "target": "c-board", "input": "kind" }
// on a gathered read (reads[] under the refactor)
"returns": { "dataTypeIds": ["dt-resource", "dt-idea"], "list": true },
"rowFacet": { "dataTypeId": "dt-helped", "count": true, "authors": true },   // records of dt-helped pointing at the row
"orderBy":  { "field": "createdAt", "direction": "desc" }
```

`input` (DQ-23) becomes the record-typed entry of `inputs[]`; `inputFollows` (DQ-71) applies to a
record-typed input and, where a read has several, names it — the landing decides. `scope` (DQ-67/68)
is untouched: caller-relative, not an input.

**Precedents walked (per the user's rule: find the best answer for the case, then say of each
precedent "still holds" or "superseded, and why"):** DQ-23 — *widened* (input is one case of a typed
input). DQ-28 / DQ-68 one-slot-one-meaning — *holds*, satisfied by two slots. DQ-32 — *restated*
(starting source, not the edge). DQ-62, DQ-58(b), DQ-24 — *hold* (the live source is do-ui). DQ-20(b) —
*superseded* for settings. DQ-21/DQ-26 — *redrawn at the row*. DQ-31 — *holds*, gains a server-side
twin. DQ-33 — *untouched* (a component's own-data derivation is still rendering). DQ-44 — the motive.
DQ-60/DQ-71 revisit door — the landing says whether a revisit may set a starting source.

**Rejected:** DQ-70 option 1 (a form as the connection's source — points at the wrong thing; the
generator reads the record's field, not the form); option 2 (refuse and leave the default in prose —
the honest-map failure); option 3 (document the gap). DQ-69 option 2 (one read per type, the count its
own read — gives up the stream and leaves the count nowhere to land); option 3 (display-side mixing of
gathered reads — the sort rule would live in the display, away from where the records are gathered);
option 4 (product change). The implicit creation-order facet; ordering in prose; the 27-entry list as
is.

**Landing target and sequencing.** Engine **main**, which now carries the reads refactor (merged
2026-09-04 by fast-forward to `98ed803`). Same pattern as the DQ-71 landing: build in a worktree,
starting from the DQ-69 option-1 branch's (a)/(b)/(c) work (`trial/dq69-opt1`, `3c65964` — written
against v0 `methods[]`, so re-homed onto `reads[]`), add typed inputs / the two sources / `orderBy` /
the candidate narrowing; re-drive **#25 whole** (from `sessions/25-mental-health-community.json`
steps 1–46, then the amended co-spec) and **#24 round 4** (the settings→board edge becomes the kind
input's starting source; the `parameterizes` edge leaves the document unless a kind switcher is
authored); report under `notes/trials/typed-inputs/`; the user merges. **Then one propagation pass**
into `schema/v0.md` and `notes/wizard-flow.md` covering the refactor pair (already pending) and this
ruling together. Co-spec edits (#25 `createdAt`, division picker; #24 decision 10 restated) are made
now. The three `dq69-opt*` worktrees can be removed once the landing worktree has taken what it needs
from `dq69-opt1`.

**Landed and accepted (2026-09-05).** The landing merged to engine main (`86886dd`, 187 tests) and the
pair was propagated the same day (`archive/wizard-flow-updates.md` § 2026-09-04). The user accepted the
landing's readings as ratified: the old single `input` slot is gone (inputs are always the named list);
a saved starting source must be a field of a **singleton** type; the `parameterizes` edge must name its
input exactly when the target declares one and stays a bare id where it declares none (a component-side
filter over records already fetched — rendering, DQ-33 — not a change to the read); the revisit door may
set a starting source; a per-row facet's type does not trigger T14 and a `list-of-reference` counts as a
pointing field. Also accepted: the coverage axis A7 renamed to the read vocabulary, under which #9's
Bluesky follows tick `reads:self`. Known door, unforced: a free-text value cannot be a typed input
(point 8), so a server-side search term has no expression; a component-side search keeps the bare edge.
#25 re-driven whole and #24 round 4 to emission (`notes/trials/typed-inputs/landing.md`).

## 2026-09-11 — Lexicon audit rulings (task 04): bytes, cid-link, and unknown are out of scope; open union is not yet forced; a date is a datetime, and a calendar-only date is a plain string

**Context.** Task 04 (`archive/tasks/04-rule-on-out-of-scope-candidates.md`) is the ruling step of
the lexicon-coverage audit (roadmap D). Tasks 01 to 03 and 05 built `notes/lexicon-ledger.md`: every
record-schema construct in the atproto Lexicon specification classed against AppSpec's vocabulary,
whether each AppSpec field kind compiles to a valid lexicon, and how often Bluesky's nineteen
published record lexicons use each construct. Four constructs were classed *candidate for out of
scope* — the ledger's author thought the user might rule them out for good rather than wait for an
example to force them — and the soundness check left one failure not covered by the 2026-09-10
rulings (task 02's review): a date-only value. The user ruled on 2026-09-11, one construct at a time,
under one question: *would keeping the construct let a wizard user build something they could not
build otherwise?*

**Resolution — RESOLVED.**

1. **`unknown` — out of scope.** A field that may hold any object. Keeping it would let a record
   carry a slot that accepts anything — an extension point for other apps or future versions — but
   the wizard could neither build a form over it nor render it beyond raw JSON, so the generated app
   could store the slot and hand it back, never let its own users enter or see it. Everything a user
   can name in words already gets a typed field. Used by 0 of Bluesky's 83 sampled record fields.
2. **`cid-link` — out of scope.** A pointer to content by hash alone, with no address. The two
   things a user can point at are records and uploaded files, and AppSpec already covers both with
   pointers that carry the hash *and* what the hash lacks: `reference` (a strong ref: address plus
   hash) and `blob` (hash plus media type and size, which is also what keeps the file alive on its
   server). A bare hash to a file would dangle; a bare hash to off-network content (IPFS) is
   nothing the generated app could fetch. No input path exists either — a user obtains a hash only
   from a record or file the wizard already handles. Used by 0 of 83 (it appears only inside blob
   refs, which `blob` covers).
3. **`bytes` — out of scope**, and its `minLength` / `maxLength` bounds fall with it. Binary data
   inside the record rather than as an uploaded file: it travels with the record, under its
   signature, through sync and the firehose, with no separate upload — and pays for it in record
   size, which hosting servers cap. Anything a user picks with a file chooser is a `blob`; what is
   left (signatures, keys, compact encodings) is nothing a user would type into a form or the app
   would display. Used by 0 of 83.
4. **`union open` — not yet forced.** A union whose member list may grow after publication, so a
   reader must skip a tag it has never seen (a closed union rejects it). For what the wizard *emits*
   the open flag buys little, since the wizard generates both writer and reader and a later version
   can regenerate a longer closed list — at the cost, noted and accepted as a question for later,
   that copies of the old version then reject the new records rather than skipping them, and that
   adding to a closed union is a breaking schema change under the lexicon evolution rules. For what
   the wizard *consumes* (the `existing-lexicon` path, DQ-19) the construct matters now: seven of
   Bluesky's 83 fields are open unions — the self-labels field on profile, feed generator, post,
   list, and labeler service, and the embed field on post (six members: images, video, gallery,
   link card, quoted post, quote with media) and on status. Ruled out, a wizard-built Bluesky client
   could show a post's text but never its images, links, or quotes. Reading an open union does not
   require authoring one (a reader treats it as the closed set it knows and ignores the rest, as
   every Bluesky client does), so the ruling that forces it may split emit from consume; nothing is
   split today. The `union` and `union closed` rows are unaffected (also not yet forced).
5. **`date` — the mapping stands; a calendar-only date is a plain string.** The `datetime` format
   demands a full timestamp with a timezone, and no lexicon string format means a calendar date.
   So: the `date` kind keeps `string` + `format: datetime` and stores a full timestamp (a user
   picking a day gets midnight in their timezone or UTC); the soundness sample failed only because
   its example value was a bare date, and the fix is to change that value. A calendar date with no
   time is stored as a plain `string` with no format — ISO dates sort correctly as strings, so lists
   and ordering behave; the cost is that nothing validates the value at the repository. Whether a
   calendar-only date deserves its own field kind, or is the `text` kind with guidance in the
   wizard, waits for an example app that needs one (the accrete-from-examples rule). The long-deferred
   separate `datetime` kind (OQ-flow-2) is moot: the `date` kind now stores a full timestamp, so
   the schema comment's deferral note is removed.

**Posture.** Points 1 to 3 apply the DQ-44 boundary posture to data: the construct stays outside
the wizard's vocabulary for good, not until an example asks. Reopening one takes a new ruling, not
an example.

### To apply

- `notes/lexicon-ledger.md` § "Lexicon to AppSpec" — the six ruled rows' Class and Note cells
  (done 2026-09-11, this task).
- `notes/lexicon-samples/date.json` — example value to a full timestamp; then
  `notes/lexicon-ledger.md` § "AppSpec to lexicon", the `date` row (Passes, Finding) and the
  section intro's failure count (stale since task 06 as well). One small task, needs nobody.
- `schema/v0.md`, the "Maps to lexicon at generation" comment — one added clause: a calendar date
  with no time is a plain `string` with no format, no kind of its own until an example forces one.
  Same task; the user merges (canonical pair).
- `notes/lexicon-published-fields.md` — the seven `union open` Class cells from *candidate for out
  of scope* to *not yet forced*, and the counts table in `notes/lexicon-ledger.md` § "Published
  lexicons sampled" (Candidate 7 → 0, Not yet forced 42 → 49). Same task or its own.
- `notes/roadmap.md` D — the audit's ruling step is done; at wrap-up.

## 2026-09-13 — Browser UI: answers get their own column; paused and manual modes as mocked

Ruled on `mockups/ui-01-dialog-columns.html` while writing `builder/ui-spec.md` topic 1.

**Answers column.** Free-text answers are shown in a column of their own, the first of five:
Answers · Requirements · Data · Components · Views, one item per answer. This closes the
2026-05-17 deferral ("Node, not necessarily a column"): the lean to a note under each requirement
is dropped. With lines drawn only for the selected item, the column shows one answer feeding
several requirements, and an answer that produced no requirement still has a place.

**Paused and manual modes.** As mocked: paused closes the dialog card, makes items clickable to
show their lines, and offers Resume in the header; manual widens the clicked column and shows the
add/edit form inline under its items (the drawer is rejected), with the Switch-to-dialog button
in the header. The mockup's buttons, forms and styles stand as the reference look.

### To apply

- `builder/ui-spec.md` topic 1 — done 2026-09-13.
- Nothing in `schema/v0.md` or `notes/wizard-flow.md`: a rendering call, not a schema or flow one.

## 2026-09-13 (later) — Browser UI round four: incomplete state, going back, finishing, theming, first screens

Ruled while writing `builder/ui-spec.md` topic 1, round four. Screen and build calls, not
schema or flow ones.

**Showing what is incomplete (in part).** The disabled Generate button opens a large modal that
lists every incomplete item with some detail and offers close, continue in the dialog workflow,
or continue in the manual workflow. In the columns the lean is a mark on each unfinished item
with a hover tooltip saying what is missing; `mockups/ui-02-incomplete.html` shows marks,
counts, both, the modal, and a dashed note for an empty column, and the ruling waits on it.

**Going back.** Pause, edit the item with the manual form, resume; the dialog picks up with
whatever the engine asks next. No "change this" path inside the card. What the engine does with
items derived from a changed answer is open.

**Finishing.** A final card says the description is complete and offers change something
(manual workflow), save everything and close the dialogs, or generate. Generate lights at the
same time.

**Animation.** In for the first version: a fast slide-in of the changed item, under a second;
the next card opens when it ends.

**Advanced workflow.** A read-only view of the AppSpec text; no editor yet.

**Narrow screens.** Desktop first. The old builder's accordion is reused later, with dialog
cards and without cross-column lines, as its own tasks; the column shell and card stay
layout-independent so it is a layout swap. Shipping it in the first version is a release call.

**Look.** The dark theme with cyan accent, built as the first of swappable themes: every
appearance value (colors, fonts, spacing, radii, line thickness, shadows, timing) is a named
design token in CSS custom properties, components use only tokens, a theme is one file.
Structure stays code. No variation mockups first.

**First screens.** Login, then project picker, then the columns, as in the old builder.

### To apply

- `builder/ui-spec.md` topic 1 round four — done 2026-09-13.
- Nothing in `schema/v0.md` or `notes/wizard-flow.md`.

## 2026-09-15 — Browser UI: incomplete items get a dot and a warning border; the dashed empty-column note and the Generate modal stand

Ruled on `mockups/ui-02-incomplete.html`; closes round four of `builder/ui-spec.md` topic 1.

**Marks on items, not counts on headers.** Each unfinished item shows a small dot in the warning
color at its top right, and the item's border takes the same color. Hovering the item shows a
tooltip naming what is missing and how to fix it. Counts on column headers, with a hover list,
are rejected; the "!" badge and the colored left edge are rejected as mark styles.

**Empty column.** A column with nothing in it shows a dashed note in the warning color in its
body, saying what the column needs and that the dialog will ask about it next. Open: whether
a default view is created with the project, which would mean Views is never empty. The note
stays either way.

**Generate modal.** Stands as mocked: title, count, one group per column with an item card
(mark, what is missing, "go to it"), and the row close · continue in manual · continue in dialog.

### To apply

- `builder/ui-spec.md` topic 1 round four item 1 — done 2026-09-15.
- The mockup now defaults to the ruled options; the others stay selectable for reference.
- Nothing in `schema/v0.md` or `notes/wizard-flow.md`.

## 2026-09-15 (later) — Browser UI round five: the split design, one view at a time, device modes, views as a tree of rows and columns

Ruled on `mockups/ui-03-wireframes.html` (four wireframe layouts; D is the lean). Written out in
`builder/ui-spec.md` topic 1, round five.

**The split.** The old builder and the earlier mockups are list-based: every panel, accordion or
column is a list of text cards. The new design keeps text for what is an idea (answers,
requirements, stacked in one box on the left) and draws what has a shape: from data rightward the
screen is one app diagram, with data types as text inside the containers they live in, and
components and views drawn as small pictures of themselves. Wide labeled arrows inside the
diagram point the way a record moves (create into the repo, list and get out of it); the thin
trace lines outside it still mean only "came from" and show for the selected item.

**The working layout.** A column of drawn component tiles between the data and the view; one view
at a time, other views as tabs; a device toggle (desktop, tablet, mobile; tablet default; default
breakpoints; a preview only, nothing in the AppSpec). Desktop collapses the components column to
a strip of icon tiles so the view can stretch.

**Dialog builds, manual edits.** The dialog workflow stays the only way to build. The manual
workflow edits the diagram: drag a tile into a view, reorder inside it, move across views. Drawing
an arrow from a data type to a component is rejected.

**Views are a tree.** A view is a tree of rows and columns (the page-builder model), not a cell
grid with spans. "+ col" on a row shows a ghost column with a handle at its bottom; dragging the
handle down spans rows below, snapping row by row; a click alone gives one row. "+ row" sits at
the bottom of every container, on hover inside a slot of a multi-column row. A full-width slot
cannot be split. Layout is manual-workflow only in the first version.

### To apply

- `builder/ui-spec.md` topic 1 round five — done 2026-09-15.
- `notes/roadmap.md` C9 (the AppSpec shape of the tree, the generator's CSS) and C10 (device
  modes beyond a preview) — captured 2026-09-15.
- Nothing yet in `schema/v0.md` (`views[]` still an ordered `componentIds`; the tree is C9's work)
  or `notes/wizard-flow.md`.

## 2026-09-16 — Browser UI round six: arrows by direction, the components column stays, one layout per screen mode with a lock, removing a slot

Ruled on `mockups/ui-04-layout-d.html`, the detailed mockup of layout D (a working page: the
three workflows, the dialog card, trace lines, drag-and-drop, layout editing). Written out in
`builder/ui-spec.md` topic 1, round six.

**Arrows by direction.** A wide arrow points the way the record moves. A component that creates,
updates or deletes points at the data type; a data type that feeds a component points at the
component, labeled `list` for a list, otherwise the thing fed (`profile`), otherwise `get`.

**The components column stays.** It never collapses to a strip, in any screen mode; the
answers-and-requirements box narrows to make the room. Overrides round five's strip.

**One layout per screen mode, with a lock.** Each view holds a desktop, a tablet and a mobile
layout; the toggle picks which one is shown and edited, and an edit at one size leaves the others
alone. A lock icon beside the toggle draws a band around the three sizes and makes an edit at one
apply to the others in the band; the band's edges drag in to two sizes (desktop and tablet, or
tablet and mobile) and back out; the icon turns it off. The mockup assumes the lock starts off
and the three layouts start identical.

**Removing a slot.** Ruled after the user tried it in the mockup. A hover × on the slot; an empty slot goes at once; a
slot with content asks inline (what goes, that components stay in the column with the incomplete
mark if left in no view, Remove / Keep). Rows and wrapping normalize afterwards: an emptied row
goes, a two-column row left with one slot becomes full-width and its nested rows move up.

### To apply

- `builder/ui-spec.md` topic 1 round six — done 2026-09-16.
- `notes/roadmap.md` C9 (three trees per view to record) and C10 (the lock, the components column
  no longer collapsing) — done 2026-09-16.
- Nothing yet in `schema/v0.md` or `notes/wizard-flow.md`; the tree and its three variants are
  C9's work.

## 2026-09-16 (later) — Browser UI round seven: the last open points of topic 1

Closing what round six left as questions or assumptions in `builder/ui-spec.md` topic 1. Written
out there as round seven.

**The lock starts off.** The three layouts of a view begin unlocked; the person turns the lock on.
Whether the three start identical is still an assumption of the mockup.

**The button wording stands.** "Switch to dialog workflow", provisional since round three, is
final.

**The answers-and-requirements box narrows only in desktop mode.** Round six had it narrow to give
the components column its full width. Ruled now: the box keeps its full width in tablet and mobile
mode and narrows only when the desktop mode is chosen, which is when the view needs the room. The
trace lines between an answer and a requirement, which the narrowing had pushed off the left edge
of the screen, now loop through a gutter inside the box (ruled on the mockup the same day).

**A default view stays open.** Whether a project starts with one view is held in the spec's § 6
rather than decided.

**Landing and sign-in: wireframes, not a ruling.** Four from-scratch wireframes in
`mockups/ui-05-landing-login.html`, none based on the old builder's login page. The ruling picks one
or combines them; § 1 is settled with it.

### To apply

- `builder/ui-spec.md` topic 1 round seven and § 6 — done 2026-09-16.
- `mockups/ui-04-layout-d.html` (the box's width per mode, the trace gutter) — done 2026-09-16.
- `notes/roadmap.md` C10 (the lock starts off) — done 2026-09-16.

## 2026-09-17 — Browser UI round eight: the landing page ruled; § 1 settled

Ruled on `mockups/ui-05-landing-login.html`; drawn as `mockups/ui-06-landing.html`. Closes round
four item 8 and round seven item 1 of `builder/ui-spec.md` topic 1, and with them § 1.

**Wireframes A and D combined.** The first screen for anyone not signed in is the wizard's opening
question, centered, worded "What would you like to build?" and labeled "Question 1" (not "Question
1 of many"). In place of A's ghosted workspace, the question is surrounded by small pictures of
example apps, one of them a desktop-shaped page holding three small apps side by side. The
placeholder in the answer box rotates through one sentence per example, and as it rotates the
picture that matches the sentence turns to color while the others stay gray.

**Two ways past the question.** Answering it leads to A's step 2, sign-in, with the answer held
through the trip to the PDS and back. A returning person who is not signed in skips the question
by signing in, from the header button or a link in the card.

**After sign-in, the gallery.** D2 as drawn: one tile per app with a diagram thumbnail, New app the
first tile. A person who arrives already signed in lands on the gallery at once, never on the
question. This replaces wireframe A's note that a returning person lands on the most recent
unfinished project.

**Combining apps into a larger app** is a product direction the desktop picture stands for, not
yet designed: captured as roadmap C11.

Left open (§ 6): whether a person who came in through the question lands on the gallery with the
new tile started, or goes straight into the new app.

### To apply

- `builder/ui-spec.md` topic 1 round eight; § 1 `settled` — done 2026-09-17.
- `notes/roadmap.md` C11 — done 2026-09-17.
- Nothing in `schema/v0.md` or `notes/wizard-flow.md`.

## 2026-09-18 — Browser UI: topic 1 reopened; a topic needs a scope list before it can close

The user reopened `builder/ui-spec.md` § 1. It had been marked settled on the landing-page
ruling (round eight) because round seven had said it would be; nobody had listed what the topic
contains, so "every open point is closed" meant only "every question raised so far is answered".
Checked against the topic's own description, the order of questions was never discussed, the
screens were never enumerated, and going back to change things was covered by one item.

Ruled: a spec topic gets an explicit list of what it contains and what it excludes (with an
owner for each exclusion) before it is worked, and closes only when every item on the list is
ruled or moved to § 6 by the user, and the user says close.

Ruled the same day: the spec holds the design as it stands, not the path to it. § 1 was rewritten
as current-state statements against its list (twenty items, each ruled, outline or not
discussed), with every override between rounds resolved to the last word. The eight rounds were
dropped from the spec; their record is the Browser UI entries here from 2026-09-13 onward and
the status log's 2026-09-12 second-session entry for rounds one and two. Two things surfaced by
the rewrite and not previously written down: the narrow-screen accordion was ruled before the
diagram existed and does not say how the diagram fits it (now open under item 12); and whether
the header menu's project picker is the gallery (open under item 3).

### To apply

- `builder/ui-spec.md` § 1 `in progress`; scope list drafted and the section rewritten against it — done 2026-09-18.
- `README.md` next action — done 2026-09-18.

## 2026-09-19 — Browser UI: the landing page is a tour of the workspace, then the opening question

Ruled on `mockups/ui-08-landing-tour.html`, refined with the user one change at a time over the
2026-09-19 session (status log). Replaces the landing page of round eight (2026-09-17).

**The tour replaces the ring.** The first screen for anyone not signed in is the workspace
itself, muted, at desktop width, holding a small example app. For about half a minute the tour
lights one region at a time with a caption beside it: the app preview, the components column, the
person's repo, the appview, then answers and requirements; then answers stay lit while data and
components light again with their lines; then everything at once. The picture dims and the
opening question comes up centered over it, unchanged in wording and label from round eight, with
its rotating placeholder. A "Get started building" button in the header jumps to the question
from any scene and fades out once it shows. Round eight's ring of example-app pictures, with the
matching picture lit as the placeholder rotates, is dropped; the mockup's own alternative (the
tour dissolving into the ring) was considered and not taken.

**Unchanged from round eight.** Answering leads to sign-in with the answer held; a returning
person who is not signed in skips the question by signing in from the header or the card link;
a person who arrives already signed in never sees the landing page and lands on the gallery
(screen 3 of `mockups/ui-06-landing.html`, wireframe D2). The user restated the last point when
ruling; it stands as written.

Assumed, not ruled: the tour plays on every arrival by a person who is not signed in. The
captions' words are as drawn in the mockup.

### To apply

- `builder/ui-spec.md` § 1 items 1 and 3 — done 2026-09-19.
- `README.md` next action — done 2026-09-19.
- Nothing in `schema/v0.md` or `notes/wizard-flow.md`.

## 2026-09-19 (later) — Browser UI: the manual workflow builds too

Round six (2026-09-16) recorded "the dialog workflow stays the only way to build". The user
corrected it: that sentence generalised from one narrow ruling, the rejection of drawing an
arrow from a data type to a component by hand. The arrow was rejected because there is no strong
use for it, it would confuse a person, and it is unclear how it would be used. Nothing wider was
ruled. The manual workflow can create new items through the inline add/edit form, and creating
is building.

Ruled: the dialog workflow is the default; the manual workflow also builds. The only thing it
does not do is draw a data connection by hand.

### To apply

- `builder/ui-spec.md` § 1 item 16 — done 2026-09-19.
- Nothing in `schema/v0.md` or `notes/wizard-flow.md`.

## 2026-09-19 (third) — Browser UI: questions run as small cards; a card widens for a form; the lexicon search comes along

Item 15 of `builder/ui-spec.md` § 1 asked how each kind of question is presented. Mapping the
wizard flow's templates showed the card needs a small set of controls, and that two templates
are forms rather than questions: declaring a network or derived read (what it returns, its
inputs, sort, scope, who answers) and choosing a component's realization (ten built-in kinds
plus Inlay components, then slot filling). The options were a run of small cards, one step each;
a card that widens to hold a form; or the card pointing the person at the column's inline manual
form. Pointing at a form is a product-tour pattern, used to teach rather than to collect, and the
user found it clunky. Both scenarios were drawn in `mockups/ui-09-question-cards.html`.

Ruled: a question is a run of small cards, one step per card, with a step counter. When a step
needs a list or a form the card widens and stays a card. The card never points at the inline
form. Every card has a Back that returns to the previous card with its answer shown, so a wrong
recent answer is corrected in place; item 17's pause-and-edit remains the path for anything
further back. The old builder's data-panel search (name or NSID with suggestions, browse popular
by category and sort, a preview before adopting, or a typed NSID) is carried as the control that
fills the flow's "already out on the network" capture; the flow does not change.

Open, for topic 3: what the engine does when an answer is taken back, since the flow has no
retract event; how far Back reaches.

Also ruled the same session, on where a card sits when its question has no item yet: beside the
column the item will land in. The two questions that come before any item, the advisory framing
question (T0) and the archetype with the app's name (T1), are asked on the return from sign-in,
before the gallery opens, for a person who came in through the opening question. Rejected: on
the landing page itself; as the first cards over the empty workspace. Open: where a signed-in
person starting a new app from the gallery meets the same two questions.

On the two menus that grow without bound. The field-type menu (T9) had eight fixed kinds plus a
"reference to X" and a "list of references to X" entry per modeled type, twenty-eight rows for
a ten-type app. Ruled: the card lists ten fixed rows, the eight kinds plus a type-free
"reference to another data type" and "list of references to another data type", and asks which
type on a second card. The option set the flow records is unchanged; only the asking is split.
Rejected for this menu: a scrolling list; a filter. The realization menu (T12) shows the ten
built-in kinds as tiles with a filter; the Inlay components, network-sized, are reached through
the search-with-preview control carried from the old builder's lexicon search.

Last, the two remaining controls. Words picked from the person's own answer (the flow's
select-from-prior-text, used for an action's verb and object, a plan, a name): ruled as a text
box pre-filled with the sentence, cut down and corrected by the person; one control everywhere
and keyboard-friendly. Rejected: highlighting in the quoted sentence; word chips. A repeated
entry (fields, enum values, authorities, views, a read's inputs): ruled as one card for the
loop, the added entries listed above the entry row, "no more" as the escape, as mockup 09
draws it. Rejected: a card per entry. With these every control is ruled in words; item 15 stays
_outline_ until the four undrawn controls are drawn (the lexicon search card, the pre-filled
sentence box, the field-type menu's second card, the two questions on the return from sign-in),
since a ruled item in this spec is one a worker can build from without inventing the look.

### To apply

- `builder/ui-spec.md` § 1 items 2, 5, 15 and 17 — done 2026-09-19.
- `notes/wizard-flow.md` T9 presentation remark — a pointer added 2026-09-19.
- `notes/wizard-flow.md`: nothing now; a retract event may follow from topic 3.
- Nothing in `schema/v0.md`.

## 2026-09-21 — Browser UI: the New tile opens scenario F unchanged; item 15 ruled

The one open point left on item 15 of `builder/ui-spec.md` § 1 was where a signed-in person who
starts a new app from the gallery's New tile meets the framing question and the name-and-kind
question. The landing path asks them on the return from sign-in, before the gallery opens, as
scenario F of `mockups/ui-09-question-cards.html`: a centered card over the muted gallery, no
workflow chrome, the framing question skippable and the name-and-kind card not.

Ruled: the New tile opens the same two cards in the same place, unchanged. The only difference
is that no held answer is shown above them, since a signed-in person asked nothing on the
landing page. One presentation serves both entry paths and no new drawing is needed.

Item 15 is now _ruled_. Item 5's "except item 15" qualifier and item 3's open point about the
New tile are closed by the same ruling.

### To apply

- `builder/ui-spec.md` § 1 items 3, 5 and 15 — done 2026-09-21.
- Nothing in `notes/wizard-flow.md` or `schema/v0.md`.

## 2026-09-21 (later) — Browser UI: the sign-in card, the continue-without choice, and its failures

The step 2 card of mockups 05 and 06 was headed "Where should this app live?". The user
rejected the heading: it does not say that it is asking for a sign-in, and the repo holds the
app's document, not the app, which is deployed elsewhere. No other sign-in screen existed in the
new mockups; the old builder has a login dialog in two views (three choices: sign in with a
handle, create an account, continue without logging in; then a handle box with an error line).

Ruled, adapting that dialog to the card design as one card: the heading reads "Sign in to save
your app in your own repo." The hint under it is one line: "Or continue without signing in,
and your app is saved locally in this browser's storage." A longer hint explaining the repo and
deployment was rejected. The box asks for the handle only;
sign-in needs nothing else, and "or PDS address" is dropped. "Continue without signing in" is
kept: the user polled potential users of the old builder and they liked it very much; the app is
then kept in the browser's local storage as the old builder does. It sits on the same card as
its escape, in the bottom row beside Sign in, so there is still one dialog. Back stays, for a
person who wants to reword the first answer before signing in, as a lone arrow at the left of
the row so the three fit in the card's width; a "Back" word button overflowed. The line above
the heading ("Your first app", "Step 2 · sign in") is dropped as unnecessary. The card does
not repeat the landing-page answer: it sits in the Answers column of the muted workspace
behind the card, marked as waiting, and stays there through sign-in or continue-without. A
"Your answer, waiting" line on the card was rejected. "New to
atproto? Make an account first" stays as a link under the box.

Ruled, the three failure cases (a handle that does not resolve, a refused approval on the PDS, a
failed return from the PDS): the same card comes back with one plain sentence under the box
saying what went wrong, the handle still in the box, ready to retry or to continue without
signing in; the landing-page answer stays in the Answers column throughout.

Drawn first as scenario G of `mockups/ui-09-question-cards.html` over a simplified
workspace, then moved (same session) into `mockups/ui-08-landing-tour.html` as scene 9, the
scene after the opening question, so the card has the question card's place and style and the
workspace behind it is the tour's own layout with the demo app's content removed: the answer
just given in Answers marked as waiting, empty notes in the repo, appview and components
regions, and the App Preview at tablet width showing the new app with only its own Log in
button. Scenario G of mockup 09 now frames that scene. Its state buttons show the three
failures. The cyan region borders of the tour go, since no region is lit at rest in the working
page. Also ruled: "Sign in to skip this" on the question, and the header's Sign in, open the
same card with Answers empty, and after sign-in that person lands on the gallery of mockup 06,
screen 3, as item 2 already said of a returning person. And "Continue without signing in"
stays in the workspace: the two questions before any item (the framing question, then name
and kind) follow as the same centered cards over the same muted workspace, the answer already in
Answers, and only then does the dialog card move beside a region for the first real question;
drawn as scenes 10 and 11. The user was explicit that this rules nothing about where the
signed-in path lands after those two questions; item 3's open point stays open. The user
accepted scenes 9 to 11 as drawn, words included (2026-09-21). Open, recorded on item 2:
what the gallery and header show for a person who continued without signing in; whether
browser-kept apps move to the repo on a later sign-in. For that second point, the old builder's
behavior is now recorded on the item: it keeps one project in the browser and does not move
it; after sign-in it shows the repo's projects with an unsaved-changes warning and leaves the
save to the person.

### To apply

- `builder/ui-spec.md` § 1 item 2 (rewritten as current state) and item 15's note on the
  continue-without path — done 2026-09-21; item 3 gains the not-signed-in gallery question
  when it is taken up.
- `mockups/ui-08-landing-tour.html` scenes 9, 10 and 11 — drawn 2026-09-21; mockup 09's
  scenario G frames them.
- `mockups/ui-05-landing-login.html` and `mockups/ui-06-landing.html` step 2 — reworded 2026-09-21.
- Nothing in `notes/wizard-flow.md` or `schema/v0.md`.

## 2026-09-23 — The personal page: a second space for collecting and using apps; spec § 7 opened

The user brought a new part of the product: after sign-in a person has two spaces, the builder
and a personal page that holds the apps they use, including apps collected from the library and
used as is, without building or deploying. The page can also show a person's own apps side by
side (the combine-apps direction captured as C11 on 2026-09-17) and has a public-facing option.

The user's worry was the cost at the intersection of hosting and sign-in: if apps deployed
elsewhere could be signed into through the wizard as a portal, hosting would be free; if not,
every collected app would have to be hosted, and one sign-in across them confirmed. Finding:
the portal model fails on the OAuth client, not on CORS. An atproto token is bound to one
client id and the session lives in that origin's storage, so a page cannot sign a person into
an app on another domain, and an iframe signs in separately under partitioned storage. But
hosting is cheap regardless: a generated app is a static bundle, and the page can be its
runtime, serving each collected app from a path under the wizard's origin with a session from
the page. The costly parts are the read-side runtime for appview-style reads and private
hosting, already open in `big-picture.md` §§ 4.9 and 4.10.

Checked against the reference PDS source (`@atproto/oauth-provider`, `@atproto/oauth-scopes`,
main on 2026-09-23): every requested scope must appear verbatim in the client metadata; no
length limit is enforced; `repo:*` grants every collection; an `include:<nsid>` scope pulls in
a permission set published as a lexicon. Lean, not ruled: one client-metadata document per
collected app under the wizard's origin, consent at collection naming exactly that app's
permissions, one session per app; the wildcard is out under the loud-failure login precedent.

Rulings:

- Roadmap C11 widened to the personal page, folding the combine-apps text in and keeping the
  number so earlier pointers resolve.
- Both kinds of app, those needing only the person's own and public records and those needing
  a gathering service behind them, are free on the page unless a large cost accrues; the
  strategy doc's cost reassess triggers apply.
- Versions: a collected app follows its author's later versions by default. A per-app switch,
  "stay on this version", pins it; flippable either way at any time; it changes only which
  version the page loads, never the person's records. An update whose permissions widen cannot
  run under the old consent, so the page stops, shows what changed, and asks, which doubles as
  the notice of the author's change. Considered and not taken: asking at collection time (the
  user's first lean), since the person cannot yet judge and every collection would gain a dialog.
- Taking ownership is a separate path, the fork: "make my own copy in the builder" opens the
  builder with the author's AppSpec loaded as the person's own new app, the map filled in,
  adopting the author's published data types so existing records still read. Offered in two
  places, the same action: beside a collected app on the page, and on the app's library entry.
- Under the plan as it stood there was no way into the builder from an existing AppSpec
  document, though the library lists documents for that; it is now § 7 item 6.
- The spec gains § 7, "The personal page", as its own topic rather than a widening of § 1
  (§ 1's list was accepted and is being closed), placed after § 6 rather than between 1 and 2
  to avoid renumbering some fifty references. Eleven items; scope accepted by the user. Work
  order stated in the spec: § 1, then § 7, then §§ 2 to 5. § 1 gains two open points that reach
  back from § 7: where the header's space switch sits, and whether the gallery stays the home
  of a signed-in visitor.

### To apply

- `notes/roadmap.md` C11 — done 2026-09-23.
- `builder/ui-spec.md` § 7, the "Where we are" paragraph, § 1's header paragraph and item 3,
  the exclusion line, Appendix B — done 2026-09-23.
- `mockups/ui-06-landing.html` comment — done 2026-09-23.
- New mockups for § 7 items 2, 3, 5, 6, 7 and 8, and the space switch in the headers of
  mockups 04, 06 and 08 — when § 7 is worked.

## 2026-09-22 — Browser UI: no gallery for a person who continued without signing in; a later sign-in moves the browser app in; item 2 ruled

The first of item 2's two open points: what the gallery and header show for a person who
continued without signing in. The header was already settled across every screen (Sign in in
place of the handle), and where that person goes was already ruled (they stay in the workspace
and build). What was left was the hamburger menu, which holds the project picker, save to PDS
and export, since the picker is the gallery for a signed-in person and this person has no repo.

Proposed: keep the entries live and have the picker and save to PDS open the sign-in card. The
user rejected offering a person something they can only do once signed in. Ruled: the project
picker and save to PDS are disabled for that person, with a short text on hover saying they
need a sign-in; export works as normal. No gallery screen exists for them, which is what the
old builder does too (it keeps one project in the browser, and its picker and "Start New
Project" appear only after login). Assumed, not ruled: on a touch screen the same text is
reachable by tapping the disabled entry, since there is no hover.

The second point, in the same session: whether the browser-kept app moves to the repo on a
later sign-in. The old builder does not move it; its picker opens with an unsaved-changes
warning and a "Save Current Project First" button. Two options were laid out: keep that, with
the browser app shown in the gallery as a tile marked as not saved and moved in by Save to
PDS; or move it automatically. The user ruled the second: on sign-in the browser app is saved
to the repo at once, with no warning, and the browser copy is cleared; the gallery opens with
it as one more tile beside any apps already in the repo, never in place of one. The reason
offered for the change from the old builder: its warning existed because login could interrupt
at any time, while here the person has just pressed Sign in on a card whose heading promises
to save the app in their repo, so saving is what they asked for.

Item 2 is now _ruled_.

### To apply

- `builder/ui-spec.md` § 1 *Across every screen* and item 2 — done 2026-09-22.
- Nothing in `notes/wizard-flow.md`, `schema/v0.md` or the mockups.

## 2026-09-22 (later) — Browser UI: the gallery ruled; the returning unsigned visitor

Item 3's five open points, ruled in one pass:

- Where a person who came in through the opening question lands after the framing and name
  cards: straight into the new app. The name card's button already reads "Open the workspace"
  and the cards sit over the muted gallery. Closes the second point of § 6 (held 2026-09-17).
  Rejected: the gallery opening with the new app's tile started (what mockup 06 drew).
- A first-time person's empty gallery: never shown. Proposed: the New tile alone with a hint
  line. The user asked why this person should not also go straight into a new app, since the
  gallery only serves choosing among existing apps. Ruled: a person who signed in from the
  header with no apps in the repo meets the framing and name cards at once, as if they had
  pressed New, then the workspace.
- Renaming, deleting, copying: delete as a small × on the tile with a confirm, as the old
  builder's picker has; rename in the workspace, since the name is an answer (items 15, 17);
  copy left out of the first version.
- Tile order: New always first, then by when each app was last changed, most recent first,
  with a "Last saved …" line on each tile.
- The header menu's project picker is this screen.

The user clarified the reach of the "no empty gallery" ruling: a person with exactly one app in
the repo still sees the gallery whenever a person with several would, since it offers the
choice between that app and a new one. So a sign-in that moves the browser app in (this
morning's ruling) still opens the gallery.

A case the user found while ruling: a person who is not signed in, whose browser holds an app
from an earlier visit in which they continued without signing in. Ruled: the tour and the
opening question are skipped; the sign-in card comes up at once over the muted workspace with
the saved app showing behind it; the hint reads "Or continue without signing in, and keep
working on the app saved in this browser."; Continue opens the workspace on that app with no
framing or name cards; Sign in moves the app in and opens the gallery. Item 1's assumption is
narrowed: the tour plays every time an unsigned person with no app in the browser arrives.

Item 3 is _ruled_. Items 1 and 2 stay _ruled_ with the additions above.

### To apply

- `builder/ui-spec.md` § 1 items 1, 2 and 3, and § 6 — done 2026-09-22.
- `mockups/ui-06-landing.html`: screen 3 redrawn with a × per tile, "last saved" lines and the
  ruled order; the held-answer note and the Paths section reworded — done 2026-09-22.
- `mockups/ui-08-landing-tour.html`: scene 9 gains a "returning visitor" state (the card over
  the app kept in the browser, its own hint line; `#signin-back`) and scene 12, the workspace
  that Continue opens on that app (`#savedapp`) — done 2026-09-22.
- Nothing in `notes/wizard-flow.md` or `schema/v0.md`.

## 2026-09-23 (later) — Browser UI: the advanced panel reopened; editable with apply-and-validate

The user asked when the read-only advanced panel had been decided. The record: the idea
entered the spec on 2026-09-12 as "possibly an advanced option that edits the AppSpec directly";
the round-four question of 2026-09-13 offered "in, out, or read-only view" and the log records
read-only as the choice. The spec's later sentence "an editor may come later as the same panel
made writable" has no entry here and was the session's elaboration, not a ruling. The user
reopened the item.

The user's reasoning: a visible AppSpec needs a purpose. If the sole purpose is letting a person
see what is built behind the scenes, the builder view already does that better. And it is
strange to show a person a document they make, own and control without letting them change it,
even if they must be warned to do so only when confident of the effects. So the choice is between
never showing it and making it editable. Two objections weighed: the document is on the person's
PDS and readable there anyway, so hiding it buys nothing (true, but an argument against secrecy,
not for a view); and if export and import exist the thing exported and imported should be
visible (met by showing the text inside those dialogs, as Node-RED does, without a standing
panel).

Precedents checked: tools that show a raw document beside a visual editor make it editable
(Android Studio's layout Design/Code tabs, VS Code's settings form and JSON, Home Assistant's
"Edit in YAML" switch, Grafana's JSON Model, WordPress's code editor, Azure Logic Apps' code
view); tools that don't make it editable don't show it at all and leave the raw form to export
and import (Figma, Webflow, Salesforce Flow Builder, Zapier, Node-RED, Postman). A read-only view
in place is rare (Azure Portal's JSON View, kept for copying into templates).

Ruled: the editable panel, with an apply-and-validate gate taken from the editable tools: edits
apply as a whole on an Apply button; the text is validated against the schema before it replaces
the live document; on failure the errors are shown and nothing is applied; the Apply button
carries the warning; the map is redrawn from the document afterwards; a resumed dialog picks up
from the AppSpec as it stands, which § 1 item 16 already requires of the engine. Rejected: never
showing the document. Superseded: the 2026-09-13 read-only view.

Left open on the item: where the panel opens and how a person gets in and out (the header's
workflow switch, or the menu); whether it shows the document alone or the ledger and worklist
too; whether the selected column item is highlighted in the text. Not drawn. Whether an applied
edit counts as an answer, and what happens to items derived from a changed one, stay with § 1
item 17 and § 3 item 3; an editor makes those questions land sooner.

### To apply

- `builder/ui-spec.md` § 1 item 8 rewritten; § 3 item 3 names the panel as a second source of
  hand edits — done 2026-09-23.
- Nothing in `notes/wizard-flow.md` or `schema/v0.md`: a screen call. The engine requirement
  it leans on (pick up from a hand-edited AppSpec) was already recorded under § 1 item 16.

## 2026-09-23 (evening) — Browser UI: the advanced panel's open points ruled; two workflows

The three points left open this afternoon, ruled in one pass:

- Where it opens, in and out: "Edit as text" in the header menu, beside export and save to PDS,
  opening as a panel over the workspace the way the incomplete list does, with Apply and
  Cancel. Opening pauses a running dialog, since an apply changes what the wizard should ask
  next; Cancel returns the person to where they were. Rejected: a third state of the header's
  workflow switch, which would need its own button pair. So § 1 item 16 counts two workflows,
  dialog and manual; its sentence naming the advanced workflow as the panel is gone.
- What it shows: the document alone. The ledger and worklist are the engine's session
  bookkeeping, and a hand edit to them could put the session in a state the engine never
  produced. Whether they are saved with the document is § 3 item 5, a storage call.
- Highlighting the selected column item in the text: no. It needs a mapping from item to text
  range that survives editing, which is editor work; the panel is a plain text box.

Added as assumptions, accepted with the ruling: validation errors are listed above the text,
each with the path in the document it refers to, and the text stays editable for another try;
a successful apply is one undo step once § 1 item 19 rules on undo.

Item 8 is _ruled_ and not drawn. Item 16 stays _ruled_, retitled.

### To apply

- `builder/ui-spec.md` § 1 items 8 and 16, Appendix B rows 8 and 16 — done 2026-09-23.
- Nothing in `notes/wizard-flow.md` or `schema/v0.md`.

## 2026-09-24 — Browser UI: saving is automatic with a standing mark in the header; item 10 ruled

Item 10 of `builder/ui-spec.md` § 1 was _not discussed_, with three open questions: automatic
or on request; what shows the saved state; two sessions on one app. The old builder
(`../atproto-app-builder`, its PDS persistence spec of 2026-03-25) answers the first two and not
the third: every local write schedules a PDS save 1.5 seconds later; a "Save to PDS" button
flashes "Saving…", "Saved!" or "Save failed" and returns to normal, with no standing mark and
an unsaved-changes warning only in the project picker; each save overwrites the record whole,
so the last writer wins without warning.

Ruled:

- Saving stays automatic, and "Save to PDS" stays in the header menu as a way to save now.
- A standing mark beside the app name in the header, not beside the menu at the right: it
  reads like a document title with its state and is in the eye on every screen. Its words
  are a fixed vocabulary: "Saving…", "Saved", "Unable to save", "Changed elsewhere", and "Saved
  in this browser" for a person who continued without signing in. Rejected: the old builder's
  flash-and-vanish button; "Not saved" as the failure word.
- The reason for a failure never appears in the header. It cannot be bounded (the PDS returns
  whatever text it returns), so an inline reason could be fifty words, and truncation or hover
  were both rejected. The mark is a button: clicking or tapping opens a popover under it with
  the full reason and the actions, the same at every width. This is Google Docs' pattern (a
  fixed short status, "Unable to save", with the explanation one click away), also Figma's,
  Notion's and VS Code's. Under "Unable to save": the reason and Retry; the person keeps working.
- Two sessions on one app: a version check on every save. If the repo's record is not the one
  this session last loaded or saved, the save is refused, the mark reads "Changed elsewhere",
  and the popover opens by itself with Reload (take the repo's copy) or Overwrite (save this
  session's copy over it). How the check is done is § 3 item 5's mechanism.
- A new app is saved first after the name card, so it exists in the repo before any work.
- The two items that deferred to this one are settled by it: an app opened from a file (item
  9) and a browser app moved in at sign-in (item 2) are saved at once.
- The old builder's 500 KB record cap is kept: about a third of a 250-page novel once the JSON
  markup is discounted, far beyond any real app. A larger app is refused with the size as the
  reason.

Left to § 3 item 5: what the record holds (the document alone, or with the ledger and
worklist), whether a signed-in session also keeps a browser copy, and the version check's
mechanism. Item 10's wording says only that the app is saved, so item 5 stays free.

### To apply

- `builder/ui-spec.md` § 1 item 10, items 3 and 9 (saved at once), the header line under
  *Across every screen*, § 3 item 5, Appendix B row 10 — done 2026-09-24.
- Nothing in `notes/wizard-flow.md` or `schema/v0.md`.

## 2026-09-24 (later) — Browser UI: changing an earlier item; data types edit in a form; the first answer changes like any other; item 17 ruled

Item 17 of `builder/ui-spec.md` § 1 was _outline_: the path (pause, click the item, edit it,
resume) was settled on 2026-09-13, with two open points for this section and one left to § 3.

Ruled:

- Where an edit happens follows the kind of item. An answer or requirement is edited in the
  left box's inline form (item 16). A component or view is edited in the diagram, as item 4
  already had it. A data type is edited in a form opened by clicking it in the diagram, never as
  text in place: its fields, kinds and network lexicon need a form anyway, and one form then
  serves both the paused dialog and the manual workflow.
- The first answer, the opening question, changes the same way as any other answer. It is an
  answer node like the rest, and making it read-only would be the one exception to "every item
  is editable" with nothing gained: a person whose idea changed wholesale starts a new app from
  the gallery (item 3). Rejected: the first answer as read-only.

Left to § 3 item 3, as before: what the engine does with items derived from the changed one
(re-ask, re-derive, or mark incomplete), now with the first answer named as a case.

Item 17 is _ruled_; the data type's form is undrawn.

### To apply

- `builder/ui-spec.md` § 1 item 17, § 3 item 3, Appendix B row 17 — done 2026-09-24.
- Nothing in `notes/wizard-flow.md` or `schema/v0.md`.

## 2026-09-23 (night) — Browser UI: export is the AppSpec as a JSON download; Open a file on the gallery; item 9 ruled

Item 9 of `builder/ui-spec.md` § 1 entered the spec on 2026-09-12 as a word carried over from the
old builder, where "Export" was the Generate panel's "Download ZIP": one button that generated
the whole app and handed it over, with a GitHub-repo variant beside it. The spec never said
whether the new export meant the AppSpec, the generated app, or both.

Ruled, in one pass:

- Export is the AppSpec document as a JSON file, downloaded by the browser from the header
  menu's Export entry. No dialog, no confirmation. Generating the app stays under the Generate
  button; where that output goes is item 11. Rejected: export meaning the generated app; a
  dialog offering a choice of what to export.
- It works on an unfinished AppSpec. Only Generate is gated on completeness.
- The file holds the document alone, as the advanced panel shows it (item 8, ruled this
  evening), not the session ledger or worklist.
- An import exists to match, as "Open a file" on the gallery (item 3), following the New app
  tile; it opens the workspace on the file as a new app in the repo. Whether it is saved to the
  repo at once or on the next save is item 10.

Why export differs from save to PDS: it needs no sign-in, gives the person a file they hold
themselves, and is the way to move an app between accounts or into a tool that is not this one.
For a person who continued without signing in it is the only way to keep an app beyond the
browser.

Ruled in the same session, first recorded as assumptions: the file is named after the app
with an `.appspec.json` ending; Open a file is a tile in the same style as New app.

A consequence raised and settled in the same session: a person who continued without signing in
has no gallery (2026-09-22 ruling), so the tile alone would leave them no way to open a file.
Ruled: Open a file is also a header menu entry beside Export, live for everyone; and, since a
person arriving with a file would not know to look in a menu, the opening question card gets a
second fine-print link, "Have an AppSpec file? Open it.", beside "Sign in to skip this". From
the card the opening question and the framing and name cards are skipped, since the file answers
them, and the sign-in card comes up over the file's app with the returning-visitor hint. As
ruled before this, that person would have had to answer the opening question, continue without
signing in, and answer two more cards before the menu appeared, and then confirm replacing the
app they had just described. For a person who continued without signing in the browser holds
one app, so opening a file from the menu replaces it: an inline confirm says so and offers
Export first. Rejected: the menu as the only door.

Item 9 is _ruled_ and not drawn; it is retitled "Export and open a file". Items 1 and 3 stay
_ruled_ with the card link and the tile added; the link is drawn in mockup 08's question scene,
reachable at `#question`.

### To apply

- `builder/ui-spec.md` § 1 items 1, 3 and 9, the menu list under *Across every screen*,
  Appendix B row 9 — done 2026-09-23.
- `mockups/ui-08-landing-tour.html` scene 8: the second fine-print line — done 2026-09-23.
- Nothing in `notes/wizard-flow.md` or `schema/v0.md`.

## 2026-09-24 (evening) — Browser UI: deleting an item; no cascade past the requirement; four new gate cases; item 18 ruled

Item 18 of `builder/ui-spec.md` § 1 was _not discussed_, except the slot's × ruled on 2026-09-16
(item 4). Six points were put to the user; the answer question took the discussion.

Ruled:

- The control is the slot's ×, on hover, applied to every item where it is edited (item 17). The
  gallery's × stays always visible as drawn in `ui-06`; the two surfaces differ and that is fine.
  No delete inside a dialog card: a card is either unanswered or being replaced, so it has no
  meaning there. The user's point was this narrow one, not a rule about answers.
- Every deletion asks inline, Remove / Keep, against stray clicks. The confirm names what will
  be left incomplete when there is anything; that follows from the no-cascade rule below.
- Only the item goes ("only the item goes" over a cascade or a confirm offering both). What
  pointed at it stays with the incomplete mark and reaches the generation gate.
- One exception, raised when it was seen that deleting an answer alone would accomplish nothing
  the person meant: a requirement goes with its last answer. A requirement is the answer said
  again in structured form and is never authored apart from one; data types, components and
  views are built things, so the boundary sits between the requirement and the data type. The
  user's check that a requirement can serve two answers (DQ-59 fan-in) made it "its last answer",
  with the deleted answer removed from each requirement's `answerIds`.
- The two kinds of answer, ones the engine needs and ones that add something, turned out not to
  need telling apart. The engine's own questions (name, archetype, cardinality, the framing) land
  as fields or nowhere, never as answer nodes; only free-text intents (T2) become answers. So
  every answer card can carry the ×, and no mark from the engine or the document is needed. An
  earlier turn in the discussion had the engine marking answers; withdrawn.
- The first answer is never deleted, only changed. The UI knows it by position, the first entry
  in capture order. The advanced panel's warned Apply is the only way past, and the engine then
  asks the opening question again, so nothing breaks. Dropping the exception was offered as the
  simpler rule and declined.
- Four cases the gate does not catch today follow from no-cascade: a data type nothing uses; a
  component whose data type or requirement is gone; a composite whose child is gone; a menu item
  pointing at a gone view. They need T19 clauses of the same shape as the existing three; the
  choices at each are § 3 item 3's.

Item 18 is _ruled_ and drawn the same evening: `ui-04` gains the × on every card, tile and tab
but the first answer (paused or manual), the inline confirm naming what is left, and the
dangling mark with its hover text, working for every kind; `ui-02` gains a component whose data
type was deleted, in its column and in the Generate list.

### To apply

- `builder/ui-spec.md` § 1 items 17 and 18, § 3 item 3, Appendix B rows 18 and 19 — done
  2026-09-24.
- `notes/wizard-flow.md` T19: the four new gate cases, as a fourth trigger and clause — done
  2026-09-24; logged in `archive/wizard-flow-updates.md`.
- `mockups/ui-04-layout-d.html` and `mockups/ui-02-incomplete.html`, Appendix B rows 6 and 18
  and the mockup table — done 2026-09-24.
- Nothing in `schema/v0.md`.

## 2026-09-24 (night) — Browser UI: no undo in v1; item 19 ruled

Item 19 of `builder/ui-spec.md` § 1 was _not discussed_. The old builder has no undo (only
"cannot be undone" warnings), the flow has no retract event, and the card's Back (item 15) is a
re-ask, not a removal. Five points were put to the user: whether there is an undo at all (none;
an "Undo" for a few seconds after a delete; a full undo and redo like Docs and Figma); what one
step would be; where it would work and whether Back would be its face in the dialog; how far
back, the session or across reopening; and whether item 18's inline confirm would stay beside
it. The user ruled on the first, which closes the rest.

Ruled: no undo in v1. The ways back are the card's Back, changing an earlier item (item 17) and
deleting it (item 18); a wrong deletion is redone by hand, and the inline confirm ruled with
item 18 is the guard. The two other shapes were not rejected for good: whether a later version
adds an undo is held in § 6, with the shapes noted so the discussion need not be redone. Item
8's assumption that a successful apply is one undo step is dropped, since there is nothing for
it to be a step of.

Item 19 is _ruled_ and not drawn.

### To apply

- `builder/ui-spec.md` § 1 items 8, 18 and 19, § 6, Appendix B row 19 — done 2026-09-24.
- Nothing in `notes/wizard-flow.md`, `schema/v0.md` or the mockups.

## 2026-09-25 — Browser UI: the generate dialog; deploy, download or both; Update replaces; item 11 ruled

Item 11 of `builder/ui-spec.md` § 1 was _not discussed_, with a note that it might belong to the
generator rather than the UI. First settled where it belongs: no roadmap item owns the generator;
the builder README's "out for v1" list was the engine's scope for producing the document, and
sign-in, saving and export sit on the same list and are already ruled in § 1, so the generator's
place on it carries no weight against ruling what a person sees of it here. The § 2 exclusion
line, which had borrowed that "outside C4's first version" reason, was reworded: the old
generator's code is not a carry-over candidate because the generator is specified fresh.

The old builder's Generate panel asks an app name, description and author, shows a review, and
a Download ZIP button opens a confirm that lists what will happen (the lexicons to publish as
experimental versions, the download), runs both with a status line, and reports success or
failure in place. Nothing runs anywhere. Five questions were put to the user.

Ruled: (1) the person chooses what Generate produces: a running app at an address under the
wizard's origin, a source download as the old builder made, or both. (2) The old builder's
questions are asked again, description and author, the app name being the first answer already,
plus the new one about what to produce; lexicons are published as part of generating. (3) The
generate dialog is a modal like the old builder's, with step-by-step progress when the app is
deployed, since that can take time; a download alone leaves progress to the browser. (4) The
result is the app's address with an open link, shown in the modal, on the finished card from
then on, and on the gallery tile; the personal page shows the app once § 7 is built. (5) Once an
app is deployed the button reads Update; updating replaces the deployed version, and a change
that would break records already written is warned about before the person confirms.

Assumed, not ruled, and written as such in the spec: the author defaults to the signed-in
handle; a person who continued without signing in can download but not deploy; the warning
about breaking records compares against the last generated AppSpec. Failures during generating
join item 13's list.

Item 11 is _ruled_ and drawn the same day in `mockups/ui-02-incomplete.html`, behind the Gate knob set to ready: the generate dialog asking, running and done, Update with the breaking-change warning, and download only when signed out. Not drawn: the finished card's and the gallery tile's link.

### To apply

- `builder/ui-spec.md` § 1 items 11 and 13, § 2 exclusion line, Appendix B row 11 and the `ui-02` row — done 2026-09-25.
- `mockups/ui-02-incomplete.html`: the generate dialog — done 2026-09-25.
- Nothing in `notes/wizard-flow.md` or `schema/v0.md`.

## 2026-09-25 (later) — Browser UI: the diagram stays whole on a phone, stacked in one accordion panel; item 12 ruled

Item 12 of `builder/ui-spec.md` § 1 was an _outline_: the 2026-09-13 ruling that narrow screens
reuse the old builder's accordion, one panel per column, with dialog cards added and without the
cross-column lines. That ruling was made when the right side of the workspace was three lists
(data, components, views); the app diagram replaced them on 2026-09-15 and the ruling was not
revisited, so what the accordion does with one drawing was the open point.

Four options were drawn as phones in `mockups/ui-10-narrow.html`, the same moment in each: (1)
split the drawing back into one panel per former column, losing the arrows; (2) keep the drawing
whole as one panel, stacked top to bottom with the arrows redrawn to run up and down; (3) no
accordion, the stacked diagram as the whole screen with the card as a bottom sheet and the text
box as a drawer; (4) no diagram on phones, text lists throughout. Two side questions: whether
the device toggle stays on a phone or goes, and where a card opens in an accordion.

Ruled: option 2. Three panels, answers, requirements and the diagram, with Generate pinned
below; the diagram panel holds the whole drawing stacked, containers side by side, the wide
labeled arrows running up and down, the tiles in rows, the view under them. The device toggle
stays, with the desktop and tablet layouts drawn scaled down. Opening a card opens the panel it
belongs to and the card sits at its top; item 14's highlight lights the card's region inside
the panel and mutes the rest. The rest of the 2026-09-13 ruling stands: no trace lines, built
after the desktop layout as its own tasks, a layout swap, shipping in v1 a release call.

Assumed, not ruled, and written as such in the spec: the breakpoint is the old builder's,
767px; on a phone the toggle starts at mobile rather than item 4's tablet; the manual workflow's
drag and drop works in the stacked diagram as on desktop.

### To apply

- `builder/ui-spec.md` § 1 item 12, Appendix B row 12 and the `ui-10` row — done 2026-09-25.
- `mockups/ui-10-narrow.html`: phone 2 marked as ruled, the others as rejected — done 2026-09-25.
- Nothing in `notes/wizard-flow.md` or `schema/v0.md`.

## 2026-09-26 — Browser UI: the notice elements and the error cases; items 13 and 21 ruled

Item 13 of `builder/ui-spec.md` § 1, errors and edge states, was _not discussed_, with five
open cases: the engine failing mid-dialog, the network gone, leaving the page with unsaved
changes, an app that cannot be opened, and a deploy or lexicon publish failing partway. Before
ruling on them the user asked for a shared vocabulary of the ways the page tells the person
something, so that each error is assigned to an existing element rather than given a treatment
of its own. That became a new item 21 under Look, which amends the item list accepted
2026-09-19.

Item 21 names seven elements. Five were already ruled where their items are and are only
gathered: the item mark (item 4), the disabled control with its hover or tap text (the header
menu, Generate), the inline confirm (items 4, 9, 18), the header mark with its popover (item
10), and the modal (items 6, 11). Two are new and were drawn in `mockups/ui-11-notices.html`
before the ruling, each with alternatives:

- The card in place: an open card, or a search inside one, shows its own failure inside itself,
  under its content, with the reason as returned and Retry as a button in the failure block,
  keeping what the person typed. When Retry succeeds the dialog moves on exactly as if the first
  attempt had; the next card is the only confirmation. Chosen: the strip under the body
  (scenario A step 2) over the failure replacing the body with the answer held beneath (A step
  3); Retry as a button in the block (B step 3) over a link in its sentence (B step 2).
- The banner: a full-width strip under the header, one sentence and at most one action, the
  button right after the text, staying until the condition clears and never blocking the page.
  Chosen (scenario C) over showing the network gone by the header mark alone (scenario D),
  because the banner does not block; the button at the far right edge rejected.

Nothing flashes and vanishes; there are no toasts. An eighth element is a ruling. Two theme
tokens were added for these: the error color and its glow.

Item 13 then assigns each case: the engine failing on a question is the card in place, with
the map unchanged; the network gone is the banner, with the header mark reading "Unable to
save", searches failing in their card, and the pending save running when the network returns;
leaving the page asks only while a save is in flight or refused, and then by the browser's own
prompt, never a dialog of the wizard's own, and never for a person not signed in; an app that
cannot be opened never opens the workspace, the gallery tile or the place the file was opened
from shows the reason in place and a repo record offers Download as-is; a deploy or publish
failing partway shows the failed step in the generate dialog, with Retry resuming from that
step and the steps before it left done, and lexicons already published staying published; a
failure the page did not expect is the banner in the error color with Reload. Retry starting
the whole run over was rejected. Assumed, not ruled, and written as such: publishing a lexicon
a second time is harmless; the wording of each notice is the tasks' to settle.

### To apply

- `builder/ui-spec.md` § 1 items 13 and 21, Appendix B rows 13 and 21 and the `ui-11` row —
  done 2026-09-26.
- `mockups/ui-11-notices.html`: chosen and rejected steps marked in the captions — done
  2026-09-26.
- Nothing in `notes/wizard-flow.md` or `schema/v0.md`.

## 2026-09-26 (later) — Browser UI: § 1 settled; the two personal-page points move to § 7

With items 13 and 21 ruled, every item of `builder/ui-spec.md` § 1 was _ruled_, but two
questions the personal page (§ 7, 2026-09-23) had written back into § 1 were still open there:
where in the header a signed-in person switches between the builder and their personal page,
and whether the gallery stays the home of a signed-in visitor or the personal page becomes it.
The user ruled that both belong to § 7 item 1, which already lists them, and closed § 1. § 1
now reads `settled`; the header paragraph and item 3 point at § 7 item 1 instead of holding the
questions. Work moves to § 7.

### To apply

- `builder/ui-spec.md` preamble, § 1 heading and opening, the header paragraph, item 3, § 7
  item 1 — done 2026-09-26.
- Nothing in `notes/wizard-flow.md`, `schema/v0.md` or the mockups.

## 2026-09-27 — The personal page is the home: two arrangements of working apps, viewer mode, the gallery becomes arrange mode; § 7 reshaped

Working through `builder/ui-spec.md` § 7 item 1 (where the header switches between the builder
and the personal page), the user asked the larger question: what is a signed-in person's home,
and is the builder a section of it? The user's picture of the personal page, set out in full for
the first time: not a list of apps but two arrangements of *working* apps, composed by the person
from their own built apps and apps collected from the library. A public page, at an address of
its own, that anyone can see, showing apps that read the owner's public records live (a favorite
movies list, a top ten bands, supported charities, recent posts). A private dashboard, signed in,
with the same and other apps running in full, where private data shows and public data is
changed (the bands list is edited here). The list of built and collected apps is a third view or
a section of the dashboard.

Ruled, the user agreeing with the assessment point by point:

- The personal page is the home after sign-in. The builder is a tool opened from it for one app
  at a time, with a way back to the page in its header instead of a switch between spaces.
  Reason: using apps is the everyday activity and building one is occasional.
- The public page and the dashboard are the same apps in two modes. On the public page an app
  runs in *viewer mode*: no session, reads only, the owner as subject; anyone's browser reads a
  public repo from the owner's PDS without signing in, so this needs no server. On the dashboard
  the same app runs as the owner in full. One placement, editable in one place and read-only in
  the other.
- Viewer mode does not fix the subject at generation time. The user asked whether the app could
  take the subject as a setting supplied by the page that loads it; yes, and that is the shape:
  one bundle serves deployed, dashboard and public-page runs and never carries a DID of its own.
  How the page hands the subject over is open.
- The list of built and collected apps is not a third view. It is the dashboard's *arrange
  mode*: everything the person has, each app placeable on the dashboard, the public page, both
  or neither; own apps carry "Edit in builder". The gallery (§ 1 item 3) is the interim home
  and becomes this arrange mode when § 7 is built, its ruled behaviors carrying over. § 1 item 3
  and the header paragraph were amended to say so.
- The combined page of C11 (two or three apps in panes) is an arrangement. It is no longer a
  separate item.
- "Private" means "not on the public page" until Spaces: every record in a public repo is
  readable by anyone. The user asked to build as if Spaces will be adopted, behind a disclaimer
  like the old builder's, and asked how a PDS with Spaces is told from one without, and whether
  that is the right question. Ruled in three parts, the user agreeing: private is a property of
  the data type, whole record (C6's lean), with the disclaimer shown when a type is marked
  private; whether a PDS holds Spaces is found out at runtime per person at sign-in, by a
  signed-in probe, assumed and not yet verified against the alpha PDS; on a PDS without Spaces
  the app refuses the private parts loudly and never writes that data in public, the app
  otherwise running. The reframing: Spaces support belongs to the person's PDS, not to a
  feature, so the distinction is made per person, not per feature at build time. § 7 item 12.

Applied: § 7 rewritten to this shape with an amended list of fifteen items (new: home and the
builder, the two arrangements and their switch, viewer mode, where the arrangements are stored,
private data; the rest recast or renumbered), pending the user's acceptance of the amended list;
Appendix B's § 7 rows redone; roadmap C11 rewritten in place. Items 5 and 7 hold the assessment's
leans, not rulings; item 12 is ruled. Before continuing with § 7 the user asked how the shape
touches § 1's rulings. Six points; two are real reopenings (the landing and what Generate means)
and four are renames or details. Agreed procedure: § 1 stays settled and is not walked again; a
new § 7 item 16, "What changes in § 1", holds the six points; the landing is ruled under § 7 item
1 and Generate under item 6; § 1 is amended in one pass once both are ruled, with the diff shown
first, and the strategy doc gets one sentence on the identity model in the same pass. Sixteen
items in all.

### To apply

- `builder/ui-spec.md` § 7 (items 1 to 16), Appendix B, § 1 item 3 and the header paragraph — done 2026-09-27.
- § 1 items 1, 2, 3, 7, 11 and the header paragraph, and the strategy doc's identity model — in one pass after § 7 items 1 and 6 are ruled (§ 7 item 16).
- `notes/roadmap.md` C11 — done 2026-09-27.
- Nothing in `notes/wizard-flow.md`, `schema/v0.md` or the mockups; a viewer-mode runtime
  setting will reach the schema only when § 7 item 5 is ruled.

## 2026-09-28 — The personal page ships with the builder; the landing reopened under § 7 item 1, with a page-first mockup beside the tour

Taking up § 7 item 1's landing question, the user asked to start over on what a first-time
visitor should learn, how, and in what order, rather than amend the ruled tour. Assessment: the
current tour (mockup 08) shows the builder and says how it works, but not what a person ends up
with or that apps can be picked up from others; with the page as the front door, the outcome
should come first. A competing drawing, `mockups/ui-12-landing-page-first.html`, was drafted:
an example person's public page as the first screen, a tour lighting the page, her repo, the
dashboard, a collected app and how one app was made, then the opening question; and the same
page at rest as what a stranger sees on any real public page, with a footer line as the door in.

Ruled by the user: the personal page ships in the same version as the builder, not after it.
The spec, roadmap C11 and the mockup's notes said it came later and were corrected; the
gallery is no longer described as an interim home.

Ruled by the user on the mockup's open points, first given as current thinking and then
confirmed as rulings the same day, each at its own width: the tour shows the dashboard before
sign-in; the opening question stays, worded "What would you like to build?" ("What will you
build?" was checked the same day: it is LEGO Fortnite's tagline, so by the user's rule it is not
used, and the mockup's card was changed back); the footer line is the stranger's door, for now,
with the thought that removing it could one day be part of a paid offering. Then, the user
pointing out that the new landing replaces the old, ruled: mockup 12 stands for the landing, and
mockup 08's tour of the workspace is replaced, kept for borrowing parts and for a possible
separate first-time tour of the builder itself (a thought, not ruled); its sign-in scenes stay
current for § 1 item 2. Appendix B updated; the § 1 item 1 text itself waits for item 16's pass.

Later the same day the user set the direction for finishing mockup 12 and raised three things,
all recorded in § 7 item 1's numbered list of open points (eight in all): the opening question
now means the whole page, public side, dashboard, and apps to build or adopt, not one app, so
the answer box, its placeholders and the assumption that building an app comes next all change
(point 2; points 1, 2 and 4 share one answer); whether sign-in is required at all, with two
options, required because a page makes no sense without a repo, or the browser-storage builder
kept for people who do not sign in and offered up front (point 4); and the look of the example
page, which as drawn wears the wizard's own style (point 8). For the look, three versions were
drawn in `mockups/looks/`, the same page, apps and words at rest with the wizard's header bar
kept: A editorial, B playful poster, C minimal personal site. Ruled: look A. B and C rejected.
Next is folding look A into mockup 12.

### To apply

- `builder/ui-spec.md` § 7 header and item 1, Appendix B rows for `ui-12` and `ui-08` and § 1 item 1's row — done 2026-09-28.
- `notes/roadmap.md` C11 blocked-on line — done 2026-09-28.
- `mockups/ui-12-landing-page-first.html` notes and the card's heading — done 2026-09-28.

## 2026-09-28 — Look A folded into mockup 12; the tour drawn moving by arrows as well as by itself

Look A was folded into `mockups/ui-12-landing-page-first.html`, the ruled landing, in every
tour scene. The page, masthead and colophon are as drawn in the look; the tour lights things
in the page's own terms (what is not lit fades into the paper, a lit app gets a thin vermilion
ring, the repo card is set in the page's serif), while the captions, the builder's panel, the
question card and the header bar stay in the wizard's dark style, the wizard speaking over
Maya's page. The dashboard side was drawn in the look for the first time, the looks having been
drawn at rest: a mode switch in the masthead, drag handles, add lines, and the habit tracker
under the reading log's heading rule. Not ruled; recorded under § 7 item 1 point 8.

The user then caught that scene 5, how one app was made, showed data and components as columns
rather than as part of the diagram. Redrawn as the workspace in small, as § 1 item 4 rules it:
the left box with the answer over its requirements, then the diagram with the record inside
Maya's repo container, the two component tiles, the wide labeled arrows between them and the
view with both placed.

The user asked for a version of the tour that does not change scenes by itself but lets the
person go forward or back. Drawn as the mockup's default: an arrow at each side of the screen
and the keyboard's arrow keys move one scene, dots in the header show where the person is, each
scene's small motion plays on arrival and then holds, and the last press brings up the
question. Ruled by the user at the end of the session, after working the arrow version through:
the tour moves by arrows; the self-playing version is rejected and removed from the mockup.
§ 7 item 1 point 9 closed.

The user then split the first scene in two: an opening with the page all but gone and only the
words legible in the middle of the screen, the right arrow pulsing (glowing and growing a
little, on a loop) until pressed; the first press brings the page up clear. Then the dashboard
scene reworked at the user's asking: the middle column's swap made a visible slide, a pulsing
vermilion ring (a beacon, in the page's own color) on the Dashboard switch, and her adding a
band moved to its own scene after it, the ring on the add line first. Nine scenes now.

### To apply

- `mockups/ui-12-landing-page-first.html` — done 2026-09-28.
- `builder/ui-spec.md` § 7 item 1 points 8 and 9 (9 ruled), Appendix B rows for `ui-12` and `looks/` and § 1 item 1's row — done 2026-09-28.

## 2026-09-28 (third) — The opening card is a choice of two doors; sign-in required for the page, optional for an app

Taking up § 7 item 1's points 1, 2 and 4 together, the user listed what a person arriving at
the landing can in theory do: sign in and put together their page from existing apps; sign in
and create an app; create an app without signing in, kept in the browser; or go back to an app
they already have, in the browser or in their repo. Two questions followed: whether the same
opening question serves every case or is skipped for a signed-in arrival or a browser holding
an app, and whether the card can lead straight to the builder or always passes through the
dashboard. The user proposed a broader first card, "Where would you like to begin?", with a
door for building a page from existing apps and a door for creating an app.

Assessment, agreed by the user: the cases collapse to two axes, sign in or not, and page or app,
and not signing in means the builder only, since a page needs a repo. The opening card has two
doors. The page door needs sign-in, so it goes to the sign-in card without "continue without
signing in", then to the dashboard's arrange mode with the library open. The app door goes to
the sign-in card as § 1 item 2 rules it, "continue without signing in" kept, then straight into
the builder, not through the dashboard, where a person who said "create an app" would find
nothing to do. Going back to an existing app needs no door: a saved app in the browser is
detected before anything shows and the sign-in card comes up over it, as ruled; an app in the
repo means signing in, and the dashboard is where it lives; "open a file" stays in the fine
print. Sign-in is a means, not an intent, so it is not a third door: a returning person the
wizard cannot recognize presses Sign in in the header or in the card's fine print, lands on the
dashboard, and opens the app from its tile in arrange mode, two steps, with no shorter path
since the wizard cannot know which app they want until they are signed in. The fine print
therefore says "Already have a page or an app? Sign in", so a returning person does not pick
the app door by mistake; if they do and sign in on its card, they reach the builder on a new
app with the dashboard one click back in the header. A person with exactly one app is point 5,
still open.

The doors settle point 2 without the wizard having to split a page-level wish into apps, which
its no-AI rule (2026-05-18) forbids: the person picks the door first, and the free-text "What
would you like to build?", ruled earlier the same day, moves to the next card on the app door,
still carried into the builder as the first answer as scenario F does. They settle point 4
without a sentence on the landing: sign-in is required for the page and optional for an app,
and "or continue without signing in" stays on the sign-in card where it sits. A signed-in
arrival never sees the card; a browser holding an app gets the sign-in card at once; both as
already ruled in § 1.

Ruled by the user: all of the above, with each door kept to one line and "put it on your page,
or download it and deploy it elsewhere" as a hint under the app door, not inside it. The card's
words are first drafts. Assumed, not ruled: the doors card carries no "Question 1" label, since
a door is not an answer and the first answer is now the text card that follows the app door.

### To apply

- `builder/ui-spec.md` § 7 item 1 points 1, 2 and 4 — done 2026-09-28. § 1 items 1 and 2's
  wording (the question card, "answering leads to sign-in", the fine print) waits for item 16's
  pass, as ruled earlier the same day.
- `mockups/ui-12-landing-page-first.html` scene 9, the card redrawn as two doors, the text card
  and the page-door sign-in card behind them — done 2026-09-28.

## 2026-09-29 — The way back from the builder sits at the header's left and always leads to the dashboard

Taking up § 7 item 1's point 3. The builder's header as drawn in `ui-04` holds the app's state
at the left (name, saved mark, workflow) and the person at the right (handle, menu). The user
asked which side the way back belongs on. Assessment, agreed: the left, first in the header,
so the left side reads as a path, page then app, as in Google Docs and GitHub; on the right it
would compete with sign-in and the menu and read as an account action. Drawn in `ui-04` as a
left arrow and a label, a thin slash, then the app name, with a knob to compare four wordings.

The user then asked whether it goes to the public page, the dashboard, or wherever the person
came from. Assessment, agreed: always the dashboard. The builder opens only from the arrange
mode or from the opening card's app door, so "where they came from" is either always the
dashboard or nothing, and would add state for no gain; the public page has nothing to edit, and
is one switch away under item 2; a person who came by the app door and has never seen their
page still has an empty dashboard, so one rule covers everyone.

Ruled by the user: the label names the dashboard by whatever item 2 calls it, "My page" a
stand-in until then, so the wording is not ruled here. A person who continued without signing
in has no page and sees no arrow or label. The header menu's project picker, ruled in § 1 as
the door to the gallery, is dropped: the arrow is the one door back, and the menu keeps Save to
PDS, Export and Open a file. Going back needs no confirm and loses nothing, since saving is
automatic (§ 1 item 10).

### To apply

- `builder/ui-spec.md` § 7 item 1 point 3, item 16's picker bullet, Appendix B's § 7 note and
  item 1 row — done 2026-09-29. § 1's text (the header paragraph, items 2 and 3's picker and
  gallery mentions) waits for item 16's pass.
- `mockups/ui-04-layout-d.html` header and its knob — done 2026-09-29. `ui-06` and `ui-08`'s
  builder headers not redrawn.

## 2026-09-30 — Arranging the dashboard is done in place; where a person with one app lands

Taking up § 7 item 1's point 5, whether a person with exactly one app lands on the dashboard or
in the app. The first assessment leaned on "arrange mode", and the user asked whether the
dashboard's modes had ever been ruled. They had not: the ruling of 2026-09-27 says the list of
a person's apps is the dashboard's arrange mode, and nothing about what it looks like or how a
person gets in and out of it. Drawn as `mockups/ui-13-dashboard-modes.html` in two forms: A,
arranging in place, where a header button makes the dashboard itself the place to arrange, with
a bar on each app and a shelf at the bottom holding what is not on the page; B, a separate
screen of tiles, the old gallery with a switch per page on each tile.

Drawing it turned up a case the point had not named: an app cannot run on the page until it has
been built, so a person whose one app is unfinished has a dashboard with nothing on it.

Ruled by the user:

- Form A. Form B is rejected; the assessment against it was that it can say which apps show but
  not where they go, so it would need handles on the dashboard anyway.
- A person with one finished app lands on the dashboard, as a person with several does. This
  follows the gallery ruling of 2026-09-22 (one app still gets the gallery).
- A person whose one app is not finished gets the dashboard already arranging, the app's tile on
  the shelf saying what is left and offering "Continue in builder". Not sent straight into the
  builder.

Not ruled, drawn as assumptions: the button's place and words; the arranging controls in the
wizard's dark style; the public page arranged the same way through the masthead's switch;
taking an app off a page kept apart from deleting it; an app with private data refused on the
public page; that every dashboard with nothing able to run opens arranging, not only this one.

### To apply

- `builder/ui-spec.md` § 7 item 1 point 5, item 6, Appendix B — done 2026-09-30. Appendix B's
  rows for mockup 12 and the looks, found in the wrong table, moved to the mockup table.
- `mockups/ui-13-dashboard-modes.html` marked with the ruling — done 2026-09-30.

## 2026-10-01 — The landing tour's words gone over; the switch shown in every scene

Taking up § 7 item 1's point 6, the tour's words, all first drafts until now. The eight captions
of `mockups/ui-12-landing-page-first.html` were laid out scene by scene with the other words on
screen, and changes proposed for scenes 3, 5, 6 and 7.

Ruled by the user:

- Scene 3: "Each one reads her own data, kept in an account she owns, not on our servers. She
  can take it anywhere." The draft said "kept in her own repo, not here": "repo" came with no
  explanation and "not here" was vague.
- Scene 5: "She adds a band. It is saved straight to her own repo, and the page shows it at
  once." The draft said "The record goes straight into her own repo"; "record" is the wizard's
  word, not a newcomer's.
- Scene 6: "She made two of these. The third she added from our app library, and it runs on her
  data all the same." The draft said "picked up from someone else", which did not say from
  where. The wording is the user's.
- Scene 7: the panel's title is "How 'Favorite bands' was made"; the trailing "by answering
  questions, no code" is removed, since the caption says it.
- Scene 8, "Your data. Your page. Your apps. You own all of it.", stays; the turn from "she" to
  "you" is fine.
- The example page's masthead shows the switch between Dashboard and Public page in every
  scene, in place of the line "Public page · anyone can see this" that the public scenes
  carried. Public page is the marked side except in the two dashboard scenes.
- Everything else stays the same, for now.

Assumed, not ruled: the stranger's view of a real public page, which is not a scene of the tour,
keeps the line "Public page · anyone can see this", since a stranger has no dashboard to switch
to. The words on the opening card and the cards behind its doors were not gone over and remain
first drafts.

### To apply

- `mockups/ui-12-landing-page-first.html` captions, panel title, masthead and notes — done
  2026-10-01.
- `builder/ui-spec.md` § 7 item 1 point 6 — done 2026-10-01.

## 2026-10-02 — The tour's example apps: three, all reading only her own repo

Taking up § 7 item 1's point 7. The tour's example page shows three apps, Favorite bands,
Reading log (Habits on the dashboard) and Upcoming shows, and all three read only Maya's own
repo. Some apps instead need a gathering service, a server that collects records from many
people's repos and merges them; "shows my friends are going to" is the obvious one, and the
opening question's rotating placeholders include it. The 2026-09-23 ruling makes both kinds free
on the page. Asked: whether the tour should show one of the second kind, and whether three is
the right number.

Ruled by the user: keep it as drawn. Three apps, none needing a gathering service. The tour's
promise is scene 3's, "her own data, kept in an account she owns, not on our servers," and every
app on screen keeps it; the social side of the platform is a later story, likely the library's.
Three is the fewest that carry the tour: one made, one swapped to show the private side, one
collected from the library.

Rejected: making Upcoming shows a friends' list (it would break scene 3's caption); and a smaller "friends going" mark on its rows.

### To apply

- `builder/ui-spec.md` § 7 item 1 point 7 — done 2026-10-02.
- `mockups/ui-12-landing-page-first.html` notes — done 2026-10-02.

## 2026-10-02 (later) — The tour's dashboard drawing holds, with three changes

Taking up § 7 item 1's point 8: whether the dashboard side of `mockups/ui-12-landing-page-first.html`,
drawn in the editorial look for the first time, holds. Scenes 4 and 5 were rendered and looked at.

Ruled by the user: it holds, with three changes, drawn the same day.

- The drag handles are darkened (the page's second ink in place of its rule color); they were
  near invisible.
- The habit tracker gets an add line, "Add a habit…" with Add, as the bands and the shows have;
  every app a person can add to shows one.
- The pulsing ring on the Dashboard switch in scene 4 is removed. It was not clear what it
  pointed out. The user wants to revisit how the tour shows that it starts on the public page
  and then switches to the dashboard; that is reopened as an open point under item 1, not
  ruled. The ring on the add line in scene 5 stays.

### To apply

- `mockups/ui-12-landing-page-first.html` handles, habits, scene 4, notes — done 2026-10-02.
- `builder/ui-spec.md` § 7 item 1 point 8 — done 2026-10-02.

## 2026-10-02 (later still) — The dashboard keeps the reading log; the habits come in beneath it

Rereading scene 4 after the ruling above, the user found two faults: the caption said "the same
apps, editable", but the habit tracker that appeared is a different app from the reading log it
replaced; and the swap itself was hard to notice.

Ruled by the user, on the session's proposal: stop swapping. The reading log stays on the
dashboard and the habit tracker slides in beneath it in the same column, with its add line, so
the dashboard is the public page plus what only she sees. Scene 4's caption becomes "Signed in,
she sees the private side of the same page: the same apps, now editable, and one more that only
she sees." Considered and not taken: keeping the swap and naming it in the caption ("in place
of the public reading log"), clumsier, and hiding on the dashboard an app the dashboard is meant
to hold the editing side of.

To fit the screen's fixed height, the middle column was tightened: the reading log is two entries
(Orbital dropped), its type and spacing a little smaller, and each habit is one line with a short
status at the right. The user looked at the public page and the dashboard and accepted both.

### To apply

- `mockups/ui-12-landing-page-first.html` middle column, scene 4 caption, notes — done 2026-10-02.
- `builder/ui-spec.md` § 7 item 1 point 8 — done 2026-10-02.

## 2026-10-03 — A pointer presses the switch in scene 4; the dashboard is held to the end

The ring on the Dashboard switch in scene 4 was removed 2026-10-02, which left open how the tour
shows that it starts on Maya's public page and then moves to her dashboard. Two faults were
found in the drawing: by scene 3 the masthead was faded, so the switch had barely been seen
reading Public page before it changed; and scene 6 went back to the public page without saying
so.

Ruled by the user, on the session's proposal: a drawn pointer presses the switch. Scene 3 keeps
the masthead lit. Scene 4 arrives still on the public page and holds a beat; the pointer comes up
and presses Dashboard, the underline moves across, and only then do the handles, add lines and
habit tracker appear and the caption come in. Considered and not taken: saying it in the
captions, which reopened wording ruled 2026-10-01; a standing label by the switch, close to the
"Public page · anyone can see this" line left to the stranger's view on 2026-10-01; and showing
her signing in, the longest.

A first drawing had the pointer press Public page on the way into scene 6. The user asked what
going back was for, and ruled: the tour changes sides once. The dashboard is held from scene 4 to
the end, the opening card included; scene 6 lights Upcoming shows on the dashboard; the band
added in scene 5 stays on the list. Going backward nothing is pressed.

Two things follow from holding the dashboard. Scene 6's caption, ruled 2026-10-01 as "She made
two of these. The third…", becomes "She made three of these. The fourth she added from our app
library, and it runs on her data all the same.", since the dashboard shows four apps. A version
without numbers ("This one she did not make.") was drawn and rejected by the user: what "this
one" points at is not clear. Scene 8's caption moves from the foot of the picture to the space
beside Maya's name, since the foot of the dashboard holds the habit tracker and the add lines.

### To apply

- `mockups/ui-12-landing-page-first.html` pointer, underline, scenes 3 to 9, notes — done 2026-10-03.
- `builder/ui-spec.md` § 7 item 1 points 6 and 8 — done 2026-10-03.

## 2026-10-03 (later) — The doors card carries no "Question 1" label; the words of the doors card and the question card

The opening card with the two doors, "Build my page from existing apps" and "Create an app",
stays without a "Question 1" label, as drawn: choosing a door is not answering an interview
question. "What would you like to build?", behind the app door, stays Question 1.

The doors card's words are ruled as drawn: "Where would you like to begin?", "Build my page
from existing apps", "Create an app" with the hint "Put it on your page, or download it and
deploy it elsewhere.", and the fine print "Already have a page or an app? Sign in. Saved an app
as a file? Open it here." The fine print is larger than on the other cards, "Sign in" is in the
highlight color and "Open it here" is plain underlined. "Have an AppSpec file? Open it." is
replaced, since a first-time visitor does not know what an AppSpec file is.

The question card's words are ruled as drawn: "What would you like to build?" and the six
rotating placeholder examples in `ui-12`, the fifth reworded the same day from "Shows I am going
to, from my friends' lists" to "Concerts I am going to". 
On the two sign-in cards: the line under the heading is drawn larger and brighter than fine
print, and the line under the handle box, "New to atproto? Make an account first. You approve
the wizard on your PDS and come straight back.", is cut to "New to atproto? Make an account
first."; the link to making an account is where a newcomer learns the rest. The page door's
card's own words, "Sign in to build your page." and "Your page lives in your own repo, so it
starts with a sign-in.", are ruled as drawn; the app door's card's other words were accepted
with § 1 item 2.

Any dashboard with nothing able to run opens already arranging, as the 2026-09-30 ruling has it
for a person whose one app is unfinished; this was an assumption until now.

With this every numbered point under § 7 item 1 is closed, and the item is marked ruled.

### To apply

- `builder/ui-spec.md` § 7 item 1 — done 2026-10-03.
- `mockups/ui-12-landing-page-first.html` doors card, sign-in cards and notes — done 2026-10-03.
- `mockups/ui-05-landing-login.html`, `ui-06-landing.html`, `ui-08-landing-tour.html`: the line under the handle box — done 2026-10-03.

## 2026-10-04 — Page backgrounds are the person's; app backgrounds are the maker's; the landing tour's page gets a picture

Ruled: a person chooses the background of their own page, and every app carries the
background its maker gave it. A page matches its apps only when the person built every app to
match or restyled each collected app, so on most pages the apps will sit as panels whose
backgrounds differ from the page's. The idea came up 2026-10-04 looking again at the three
looks of 2026-09-28: look B was the only one in which the page and the apps did not share a
background, and that is the realistic case. Four points stay open, in roadmap C11: whether the
dashboard and the public page share one background; whether a background is a color only or
can be a picture; whether a collector can change a collected app's background without making
their own copy; and where the choice is stored (C1 holds that an app's look stays out of the
AppSpec).

The landing tour's example page follows. Four drawings of look A under the ruling were set
side by side in `mockups/looks/look-a-backgrounds.html`: 1 Maya's own two apps matching her
page and the collected app dark; 2 a tan page with each app on its own background; 3 a dark
green page; 4 a picture as the page background. Ruled: option 4, a picture. Options 1 to 3
rejected. The picture was then carried through the whole tour in
`mockups/ui-14-landing-picture-background.html`, a copy of mockup 12 with that one change, and
ruled as drawn: mockup 14 replaces mockup 12 as the landing; mockup 12 is kept as the record
of the tour's rulings, as 08 was kept when 12 replaced it. Accepted as drawn: the ring around a
lit app and the lines from the repo card in cream rather than vermilion, which is lost against
the sunset; the opening scene showing the picture at full strength behind the words; the habit
tracker on pale lilac; no blur behind the captions; and each panel ending where its content
ends, so the add lines take no room on the public page. The dashboard is drawn with the same
picture as the public page; that is only how it was drawn, not a ruling, and is the first of
the open points above. The scenes, captions, cards and the way the tour moves are mockup 12's,
unchanged, and their rulings stand.

### To apply

- `builder/ui-spec.md` § 7 item 1 (the landing paragraph, point 8), the § 1 and § 7 mockup tables, Appendix B rows for `ui-12`, `looks/look-a-backgrounds` and `ui-14` — done 2026-10-04.
- `notes/roadmap.md` C11 backgrounds paragraph — done 2026-10-04.
- `mockups/ui-14-landing-picture-background.html` intro and notes; `ui-12-landing-page-first.html` notes — done 2026-10-04.

## 2026-10-06 — § 7 item 2 ruled: the names, the switch in the masthead, the status line as the visitor's view, and a public page the person may not have

Ruled, under `builder/ui-spec.md` § 7 item 2. The two arrangements are called "Dashboard" and
"Public page" to the person, as the landing mockup's switch already has them. "Personal page"
stays the design notes' name for the whole, the two arrangements and the pool of apps they share,
and is never shown to a person; the mockup's "your page" and "my page" are how a person is spoken
to about the whole. The user asked where "personal page" was used before ruling: only in the
spec, roadmap and this log, never in a mockup.

The switch sits where mockup 14 draws it, in the page's own masthead under the handle, with the
status line above it. The owner looking at their public side keeps the switch; the status line is
the link to the public address, opened in a new tab, which is how the owner sees the page as a
visitor does. No separate "view as a visitor" control. The builder's way back (item 1 point 3)
now reads "Dashboard"; "My page" was the stand-in.

A person may have no public page at all. The user chose this over the proposed alternative, that
every person has a public address and an empty public page, on the ground that for some people
not having one will matter. Ruled the same day, after the user chose to settle the switch's part
here rather than move it: the switch always shows; on the public side of a person who has turned
the public page off, the status line reads "Public page · off · nobody can see this" and a control
to turn it on stands in place of the apps, and turning it off is done the same way from the status
line. No settings screen. Where the choice is stored went to item 7; what a visitor sees at the
address of a person with none stays with item 4.

## 2026-10-07 — § 7 item 3, the dashboard: the panes' order is the person's, kept as placed; the dashboard always opens on the panes; an app opened alone keeps the page's chrome; one-view panes held for a later version; item 3 ruled

Ruled, under `builder/ui-spec.md` § 7 item 3 point 1. The order of the panes on the dashboard is
set by the person in arrange mode (item 6), whose handles already move an app, and is kept as
placed: nothing reorders behind the person's back, and a newly placed app goes last. There is no
automatic order such as most-recently-changed first; that order stays the shelf's, in arrange
mode, where it was already the starting point. Agreed by the user as proposed.

Point 2, the same day: the dashboard always opens on the panes, never on the app last used. Home
looks the same every time; opening on the last app would be a second state to get out of, and
item 1 already lands a returning person on the dashboard to open their app from there. An app
seen big is opened on purpose, which is point 3's. Agreed by the user as proposed.

Point 3, the same day: an app opened alone sits inside the page's chrome, not full width. Opened
from its pane, it becomes the only pane and fills the page's body, the masthead kept above it
with a way back to the dashboard, so the person never loses where they are, as the builder's way
back keeps it. Full width with no chrome is what a deployed app at its own address already is.
Agreed by the user as proposed.

Point 4, the same day: a pane may be one view of an app rather than the whole app, but not in
the first version, which places whole apps only. The case is real (a habit tracker's today view
without its history), but a one-view pane needs the page to tell the app's bundle which view to
open and the bundle to drop its own navigation, a contract nothing has specified, and it depends
on how views are laid out (roadmap C9). Held in § 6. Agreed by the user as proposed. With this
item 3 is ruled; only the panes' layout stays open, under C9.

### To apply

- `builder/ui-spec.md` § 7 item 3, all four points and the heading; § 6 — done 2026-10-07.

## 2026-10-07 (later) — § 7 item 4, the public page: the address is the handle under the wizard's origin with an @; no page at an address is one plain not-found; a signed-in visitor sees what a stranger sees; an app that cannot load is a quiet note in its pane; item 4 ruled

Ruled, under `builder/ui-spec.md` § 7 item 4 point 1. The public page lives under the person's
handle at the wizard's origin, with an @: `starting.place/@maya.bsky.social` for a wizard at
`starting.place`. The user asked where the handle comes from: the person's atproto account, since
sign-in gives the wizard their DID and the handle is resolved from it, never assigned by the
wizard. The @ keeps handles apart from the wizard's own paths (`starting.place/library`). A
handle can change, so the page is keyed by the DID and the handle looked up each time; whether
the wizard also answers at the DID so old links survive is left unruled. A custom domain or a
chosen short name is not in the first version. Agreed by the user as proposed.

Point 2, the same day: a visitor at the address of a person with no public page sees a plain
not-found page, the same whether the page was turned off, never made, or the handle does not
exist. It says only that there is no page at this address and carries the footer door every
public page has. Telling the cases apart would reveal who has an account with the wizard. Agreed
by the user as proposed.

Point 3, the same day: a visitor signed in to the wizard sees another person's public page as a
stranger does; only the owner sees more (item 2). The signed-in visitor keeps the wizard's header
with their own name, but the page and its apps are the same for everyone. The user asked what
"an app reading the visitor's own data" meant: an app on Maya's page noticing that Jon is signed
in and reading his repo too, marking the shows he is also going to, so that her page would differ
per visitor. That is the social side the tour leaves for later (item 1 point 7). Agreed by the
user as proposed.

Point 4, the same day: an app on the public page that cannot load, whether its bundle fails, the
owner's PDS does not answer, or a collected app's author unpublished it, keeps its pane at its
size with a short note in the page's own look, the app's name and "couldn't load". No error text,
no button, since a visitor can do nothing about it; the other panes are unaffected. The owner
sees the same note on the public side and learns the reason on the dashboard, which is item
15's. Agreed by the user as proposed. With this item 4 is ruled.

### To apply

- `builder/ui-spec.md` § 7 item 4, all four points and the heading — done 2026-10-07.

## 2026-10-08 — § 7 item 5, viewer mode: the page hands the subject to the app as a DID in the frame's address; one bundle everywhere; write controls are left out, not disabled; the page derives which apps qualify; a deployed app's visitor view comes free, unsurfaced; item 5 ruled

Ruled, under `builder/ui-spec.md` § 7 item 5 point 1. The public page loads an app's bundle
with the page owner's DID as a query parameter on the frame's address. An app that finds a DID
there runs in viewer mode: it reads that person's public records, holds no session and writes
nothing. With no DID in the address it runs as usual, under whoever is signed in. The bundle is
the same everywhere, as the author's deployed copy, on a collector's dashboard and on any public
page; nothing is written into it for one owner. Rejected: a setting baked into the bundle at
generation, which would mean a bundle per owner. Agreed by the user as proposed.

Point 2, the same day: in viewer mode the app shows what a visitor would see, with write
controls left out rather than disabled. An app whose views already split by audience (DQ-36
derives that from who can write) shows its visitor view; an app with one view mixing a list and
an add form drops the form, and the list lays out as if the form were never there. Rejected:
disabled controls, since a grayed-out form on someone else's page invites a click that goes
nowhere and a visitor can do nothing to enable it. A view left empty once writes are gone is
point 3's concern. Agreed by the user as proposed.

Point 3, the same day: which apps qualify is derived from the AppSpec by the page, not
declared. An app qualifies when, with its writes dropped, at least one view still shows
something, and every read it keeps is of public data, the owner's own public records or public
data from elsewhere such as a feed; a read that needs a session, for private or permissioned
data, disqualifies it. Rejected: an author-set switch, which would drift from what the app
does. Arrange mode refusing the placement and saying why is item 6's, already ruled. Agreed by
the user as proposed.

Point 4, the same day: viewer mode outside the page comes for free, and the wizard adds
nothing for it in the first version. The bundle is the same everywhere and reads the DID from
its address, so a deployed app opened with a DID in its address runs as that person's visitor
view and opened without one runs as usual; an author can hand out such a link. Not in the first
version: a "share a visitor link" button or a mention on the deploy screen. A later story adds
a button, not a mechanism. Agreed by the user as proposed. With this item 5 is ruled.

### To apply

- `builder/ui-spec.md` § 7 item 5, all four points and the heading — done 2026-10-08.

## 2026-10-09 — § 7 item 6, arrange mode: one mode for both pages, working on whichever the switch shows; own and collected tiles told apart by their controls; most recently changed first; an app that cannot run in viewer mode is dimmed on the public page's shelf with the reason; changes held until Done, leaving mid-arrange asks save, discard or cancel; Generate always puts the app on the dashboard, deploy and download are extras; item 6 ruled

Ruled, under `builder/ui-spec.md` § 7 item 6 point 1. One arrange mode serves both
arrangements. The Arrange button works on whichever page the masthead switch shows, and the
shelf holds the same pool either way: New app, Open a file, every app of the person's not on
that page, and the way into the library. To arrange the other page the person flips the
switch. Rejected: an arrange mode per page, two shelves over one pool. Agreed by the user as
proposed.

Point 2, the same day: own and collected apps are told apart by what the tile carries, not by
a label or a section. An own app's tile has "Edit in builder" and the delete ×; a collected
app's tile has the author's handle under its name, the pin switch and "make my own copy in the
builder". The shelf stays one list. Rejected: two shelves or two sections; a "collected" badge
that repeats what the controls already show. Agreed by the user as proposed.

Point 3, the same day: tiles are ordered most recently changed first, as the gallery did, with
New app and Open a file fixed at the front and the way into the library fixed at the end.
"Changed" is the last builder edit or, for a collected app, the last collect or pin. No sorting
controls in the first version. Rejected: alphabetical, which hides the app just worked on; own
apps before collected, which splits one list by a difference the tiles already show. Agreed by
the user as proposed.

Point 4, the same day: an app that cannot run in viewer mode stays on the shelf while the
public page is being arranged, dimmed, and dragging it onto the page does not take. Hovering or
tapping the tile shows a short reason naming the read that needs the person signed in, from the
same check item 5 point 3 describes. Rejected: hiding the tile; letting it drop and then
failing. Agreed by the user as proposed.

Point 5, the same day, raised by the user when point 1 left it open: changes are held until
Done, which saves the page's arrangement and leaves arrange mode. Leaving any other way, by
flipping the masthead switch, by the builder link on an app's bar, or by closing the tab, first
asks "save your changes and continue", "continue without saving changes" or "cancel"; with
nothing changed, nothing is asked. The user proposed the three-way question for the switch;
the hold-until-Done rule it rests on, and the other ways of leaving, were proposed back and
agreed. Rejected: saving each move as it happens, which shows a half-finished rearrangement on
the public page and leaves Done nothing to mean. Agreed by the user as proposed.

Point 6, the same day, found in item 16's list as reopened under item 6 and missing from item
6's own open list: Generate always builds the app and puts it on the dashboard, the default
outcome with no choice asked and no public address needed. The generate dialog's "what to
produce" question becomes two optional extras, deploy to an address under the wizard's origin
and a source download. The finished card says "On your dashboard" with a link opening the
dashboard with the app in view, plus the deployed address when there is one. Update stays, and
also refreshes the dashboard copy. Rejected: a dialog choosing between page and deploy, since
the page is where every built app lives and deploy is an addition. Agreed by the user as
proposed. With this item 6 is ruled.

### To apply

- `builder/ui-spec.md` § 7 item 6, all six points and the heading — done 2026-10-09.
- `builder/ui-spec.md` § 1 items 7 and 11, the generate dialog and the finished card — done
  2026-10-09 in item 16's pass.

## 2026-10-09 (later) — § 7 item 16 applied: § 1 reworded to the page's shape in one pass; item 16 ruled

An application, with one ruling at its end. Items 1 and 6 of § 7
being ruled, the six points item 16 listed were applied to `builder/ui-spec.md` § 1 on
2026-10-09: the landing (item 1) rewritten to the example page, the tour and the opening
card's two doors; sign-in (item 2) reached by door, landing on the dashboard, arrange mode or
the builder as § 7 item 1 rules; the gallery (item 3) rewritten as arrange mode's shelf; the
finished card and After Generate (items 7 and 11) to item 6 point 6; the project picker
dropped from the header menu and the way back named; the strategy doc's identity model given
one sentence on when a deployed app's entity is used and when viewer mode is. Items 9, 13,
15, 17 and 18 reworded where they named the gallery or the opening question's card. The one
reading the pass made, first written as assumed and then ruled the same day when the user
asked what it meant and agreed: the framing and name-and-kind cards sit over the muted
workspace on every path, the signed-in app door included, since § 7 item 1 point 2 has the
builder open straight away; scenario F of mockup 09 drew them over the muted gallery, which no
longer exists as a screen. Item 16 is marked ruled; § 1 stays settled.

### To apply

- `builder/ui-spec.md` § 1, § 7 item 16, Appendix B rows 1 to 3 and 11 and the `ui-06` row —
  done 2026-10-09.
- `~/.claude/plans/wizard-strategy/app-wizard-positioning.md`, identity model — done 2026-10-09.

## 2026-10-10 — § 7 item 7 points 1 and 2: an arrangement is a record of its own kind, placement only; readable by anyone until Spaces; the first-time notice is the eighth notice element, with three cases

Ruled, under `builder/ui-spec.md` § 7 item 7 point 1. An arrangement is a record of its own
kind in the person's repo, under a lexicon of the wizard's, one per arrangement, holding only
placement: which app in each pane, where it sits, and for a collected app the pin switch's
setting and pinned version. A visitor's browser fetches that one record and loads each app's
bundle, with no server of the wizard's. Rejected: an AppSpec of its own that references the
apps it places, roadmap C11's question, which would be empty apart from pointers. Agreed by the
user as proposed.

Point 2, the same day: the dashboard arrangement being readable by anyone is accepted until
Spaces, since it reveals only which apps and where, and the data behind them is public in the
same repo. The user added that the person must be told, and set the rule behind it: a person is
told every time an action saves something to their PDS for the first time that they might
think private, or have reason to think private, erring toward too many notices rather than too
few. Three cases follow. The builder's welcome notice, which the old builder shows once before
building ("data stored in Personal Data Servers is not yet private") and which the new spec had
not carried, is added to § 2's carry-over list as item 11. The first time a person opens arrange
mode signed in, a notice over the shelf, "Which apps are on your dashboard, and where, is saved
to your repo. Nothing on a Personal Data Server is private yet, outside Spaces, which are in
beta.", one button, "Got it". The first time a person collects an app from the library, before
it enters their pool, "Apps store your data in your Personal Data Server. Nothing on a Personal
Data Server is private yet, outside Spaces, which are in beta.", with "Collect" and "Not now";
the user set this wording. Each is shown once per repo, not per browser, so it holds across
devices; the user agreed with the per-repo lean. These share one form, the first-time notice,
added to § 1 item 21 as the eighth notice element: a small card over the dimmed page, the same
layout each time, the action waiting on a button. Points 3 (deployable or not) and 4 (where the
on/off choice is stored) stay open.

## 2026-10-10 (later) — § 7 item 7 points 3 and 4: an arrangement is not deployable in this version; the public page's on/off choice is a field on its arrangement record; item 7 ruled

Point 3, under `builder/ui-spec.md` § 7 item 7: an arrangement is not a deployable app in this
version. The public page already has its address; a deployed arrangement would bundle every app
on it and, since sign-in works only under the wizard's origin, could only be a read-only copy of
the public page, a small gain for generator work that belongs with roadmap C12's hosting
questions. The record does not prevent adding it later. Agreed by the user as proposed.

Point 4, the same day: the public page's on/off choice (item 2) is a field on the public page's
own arrangement record. A visitor's browser fetches that record first and shows item 4's
not-found page when the field says off or no record exists; turning off keeps the arrangement,
so turning on restores it; turning on for the first time creates the record empty. Rejected: a
separate record for the switch. Agreed by the user as proposed. Item 7 ruled.

Points 5 and 6, the same day, found while closing the item. A collected app may sit on neither
arrangement, so a pool record of the wizard's lists each collected app, a reference to the
author's document and the pin switch's setting with the pinned version; the arrangements point at
pool entries, so the setting is held once. Point 1's wording, which put the pin setting on the
arrangement, is corrected to this. The three first-time notices' "already shown" flags live on
the pool record, making "once per repo" concrete. Each arrangement record stores its own
background, so the dashboard and the public page may differ, closing roadmap C11's open question
of whether they share one. Agreed by the user as proposed.

## 2026-10-10 (later still) — § 7 item 8: the library is browsed from the arrange mode only; what a library entry shows; no collecting from a link for now; item 8 ruled

Under `builder/ui-spec.md` § 7 item 8, the first open point: the library is browsed from the
arrange mode only, through the way in fixed at the end of the shelf (item 6 point 3) or already
open on arrival through the page door (item 1). The builder has no way in: it is a tool for one
app at a time, and collecting is composing the page. Rejected: browsing from the builder, and
from both. Ruled by the user.

Point 2, the same day: a library entry shows, before collecting, the author, a picture, the
permissions the app will ask for, and whether it can run in viewer mode, so a person knows what
the app will do with their repo and whether it can sit on the public page before choosing it.
Rejected: showing only the author and picture and leaving permissions to the first run. Ruled by
the user.

Point 3, the same day: no collecting from a link in the first version, held in § 6 and not
ruled out. The shape the user had in mind is pasting a link into the library while arranging,
inside the wizard and after sign-in; a link outside the wizard that opens it and offers to
collect was not wanted, since it could put a collect prompt in front of someone who never went
looking. Too tricky for a first version, the user's words. Item 8 ruled.

## 2026-10-11 — § 7 item 8: the library drawing ruled, form B; item 17 added for the library's contents

Under `builder/ui-spec.md` § 7 item 8, `mockups/ui-15-library.html` ruled: form B, the entries as
a list with the chosen one opened beside it. Rejected: form A, every entry a card with everything
on it. Confirmed as drawn: the way in is a tile at the end of the shelf's row; the library rises
as a second deck above the row rather than replacing it or covering the page; the picture is of
the app as it looks on the author's page; permissions are worded by the wizard from the AppSpec,
not written by the author; the first-time notice's heading names the act and the app,
"Collecting Grocery list"; a search box and no categories yet; "Make my own copy" sits on every
entry, collected or not. The first-time notice (§ 1 item 21) is thereby drawn and ruled for the
first collection; the other two cases' headings are not yet worded. Ruled by the user.

The same day, at the user's direction, a new § 7 item 17, the library's contents, holds what the
drawing left open for a later ruling: where the picture comes from, how entries are ordered,
and categories for finding apps; with them the search box's scope and whether an entry carries
an author's description. How an app enters the library stays with the strategy ruling in
`big-picture.md` § 4.9.

## 2026-10-11 (later) — the first-time notices' headings; collecting an app that cannot run in viewer mode

Under `builder/ui-spec.md` § 1 item 21: all three first-time notices' headings name the act, as
the collection's "Collecting Grocery list" does; the first arrange's and the builder's welcome
notice's headings are worded where those cases are specified. Ruled by the user, extending the
narrow ruling of the same morning at the user's word.

Under § 7 item 8: an app that cannot run in viewer mode can still be collected, whichever page is
being arranged, since collecting fills the pool and not a page; its entry says "Dashboard only"
with the reason, and once collected its shelf tile dims while the public page is being arranged,
under item 6 point 4. The spec had implied it and not said it. Agreed by the user as proposed.

## 2026-10-12 — § 7 item 9: sign-in and permissions for an app on the dashboard; item 9 ruled

Under `builder/ui-spec.md` § 7 item 9, walked as four questions. The shape: one client-metadata
document per app under the wizard's origin, written at Generate, so the person consents to exactly
that app's permissions and the page holds one connection per app; the lean of 2026-09-23 stands,
and at the user's word it applies to the person's own apps as well as collected ones, since the
builder's sign-in does not cover an app's own record kinds. Rejected: one document for the whole
page, growing an entry per published app, under which every pane would run with every collected
app's permissions; and the wildcard grant, already refused by the login precedent. When: at
collecting, where the person has just read "What it will ask for"; at Generate for own apps.
Rejected: at first placing on the dashboard. How: a popup from the press of Collect, so arrange
mode's held changes survive; sign-in stays a full-page trip. Refusal: the app does not enter the
pool, one line under Collect says so, Collect can be pressed again. Rejected: entering the pool
unusable as item 12 does for a missing Space, since that is an app the server cannot serve and
this is one the person turned down. Each point ruled by the user on the recommendation.

Pointed onward: a connection lost later (new device, cleared browser, revocation) to item 15's
list; whether the server re-shows the consent screen for an app it has granted before is
assumed, not verified.

Then, on the loose ends: a permission the author adds after consent (a followed app, item 10)
is asked for again from the pane, which shows "needs a new permission" with a button that
reopens the consent popup; ruled by the user as proposed. Three notes added without a new
ruling: the first-time notice precedes the popup; a deployed app has a second client file at its
own address; and § 1 item 11's Generate dialog gains the permission as a step in its list, with
a refusal there leaving the app built and placed but asking again from its pane.

## 2026-10-13 — § 7 item 11: making your own copy of a collected app; item 11 ruled

Under `builder/ui-spec.md` § 7 item 11, the three points left open on 2026-09-23. (1) The copy
records where it came from: the author, the address of the source document and the version
copied; ruled yes by the user outright, as the library's provenance labeling suggested. The
record is a fact about the document, not a link: the copy follows nobody. (2) On opening, the
builder shows the workspace at rest, the map full and no card open, rather than the finished
card (§ 1 item 7): that card is the dialog's ending and this person never ran the dialog, and
generating is not the first act with someone else's design, looking around and changing things
is. The origin shows as a header mark, "Made from" and the author's handle, with the source in
its popover; an existing element, so no notice and no ninth element. (3) The collected app stays
in the pool beside the copy, nothing swapped or removed: the collected app follows its author
and holds the person's consent and version choice, the copy follows nobody, and swapping would
discard that relationship unasked. A person who wants the copy in the original's place removes
the original in the arrange mode, whose effects item 13 rules. Points 2 and 3 ruled by the user
on the recommendation. Item 11 ruled; § 7's remaining items are 13, 14, 15 and 17.

Then, on the user's question of how a person facing the workspace at rest knows what they can
do next: the copy opens in the manual workflow, so the header, the Generate button and the
columns' forms are the next actions, as § 1 item 16 already has it; added to item 11. Whether
a person who has never seen the builder gets a tour of it first, when, and whether `ui-08`'s
workspace tour serves or is updated, is a ruling of its own at the user's direction: § 7 item
18, added so that § 7 cannot close without it (§ 6 was tried first and is for what the spec will
not decide).

## 2026-10-14 — § 7 item 13: removing an app from the page; item 13 ruled

Under `builder/ui-spec.md` § 7 item 13, the five questions taken one at a time. (1) Removal never
deletes the person's records; they stay in the repo, and no deletion of records is offered in
this version. (2) Taking an app off a page and removing it from the pool are two acts, as the
arrange mode drew them: the page × unplaces and asks nothing, the shelf × removes from the pool,
and so from both pages, after an inline confirm. (3) The app's connection is revoked at the
server and then forgotten; if revocation fails it is forgotten anyway. (4) Re-collecting is a
fresh collection, consent asked again, pin back at follow, unplaced; the records come back on
their own, and the confirm says so. (5) The confirm before deleting an own app is the inline
confirm with the warning in its sentence, no dialog, so § 1 item 21 stands; deleting unticks
deploy and the address stops serving. All five ruled by the user on the recommendation. Item 6's
drawn-not-ruled list loses the point this settles. § 7's remaining items are 14, 15, 17 and 18.

## 2026-10-14 (later) — § 7 item 14: the personal page on a phone; item 14 ruled

Under `builder/ui-spec.md` § 7 item 14, seven points proposed by the session and all agreed by
the user in one reply. (1) Both arrangements are one column below the phone breakpoint, the
panes in placed order at full width, each at its own height, the page scrolling as a whole; a
swipe deck and tabs rejected. (2) An app lays itself out by its pane's width, never by the
device, so roadmap C10's toggle previews pane widths for free. (3) An app opened alone is item 3
point 3 on a phone, nothing new. (4) The masthead stacks, the switch and its status line below
the handle. (5) Arranging works on a phone: reorder by a pane's handle in the column, the shelf
as a sheet from the bottom that adds at the end or removes from the pool; desktop-only arranging
rejected. (6) The visitor's view is the same column with the footer door. (7) The breakpoint is
assumed to be the builder's 767px; the user added that the phone layout ships in the first
version, where § 1 item 12 left the builder's accordion to a release decision. Drawn the same
day in `mockups/ui-16-narrow-page.html`, five phones; what the drawing assumes beyond the seven
points is listed in the item as not ruled. § 7's remaining items are 15, 17 and 18.

## 2026-10-15 — § 7 item 15: errors and edge states on the personal page; item 15 ruled

Under `builder/ui-spec.md` § 7 item 15, a shape for every case and then seven cases, one at a
time, each proposed by the session and ruled by the user. The shape: a pane that cannot run stays
in place at its size, in the page's own look, with the app's name, one sentence and at most one
action on the dashboard, and only "couldn't load" on the public page. (1) The author removed a
collected app: "The author removed this app", Remove from your apps. The user asked whether a pin
is more like a copy or a collected app; by items 7, 10 and 11 it is a reference to the author's
document at a version, so it ends with the app, and the wizard does not keep serving a deleted
author's bundle. (2) The author's server unreachable, or a newer version failing to load: run the
recorded version, no note; "couldn't load" only when that fails. The user asked what happens on a
cleared browser or a new device, which moved the recorded version out of the browser and into the
pool entry: every collected app's entry now carries a version, written at collecting, moved by
follow, frozen by pin (item 7 point 5 amended; roadmap C11's data list updated). (3) An own app
deleted while placed: struck, since the only delete is the shelf × and item 13 already rules it.
(4) A pinned version asking a permission the author dropped: the user confirmed that the older
bundle genuinely needs the older grant and nothing on the person's side can restore it; "This
version asks for something the author no longer offers", Follow the latest version; a copy from
the shelf tile takes the pool entry's version, from the library entry the latest (item 11
amended); a per-version permission file and a union file rejected. (5) A connection lost: quiet
reconnect if the server re-issues without a screen, else a banner with one Reconnect that runs
the popups in turn; one revoked app reconnects from its own pane; the page's own connection
revoked is a sign-out. (6) An owner's server down for a visitor: the not-found page's shape with
"This page can't be reached right now", which hides nothing item 4 point 2 hides. (7) The Spaces
disclaimer, deferred from item 12: a standing line under the private switch, in the old builder's
manner, not a first-time notice; Spaces named nowhere else. Nothing drawn yet. § 7's remaining
items are 17 and 18.

## 2026-10-16 — § 7 item 17: the library's contents; item 17 ruled

Under `builder/ui-spec.md` § 7 item 17, six points, each proposed by the session as a lean and
held by the user without amendment. (1) The picture: the wizard takes it when the author lists
the app and again after each Generate while listed; the author neither uploads nor replaces it;
a dashboard-only app is rendered empty on its panel background so none of the author's data
shows; no picture yet shows the name on that background. (2) Order: newest listed first, one
order, no sort control; most collected first and the person's choice held in § 6, since a
collection is a reference in the collector's repo and counting means gathering. (3) Categories:
none, nobody assigns them; held in § 6 until the list outgrows scrolling and search, with the
wizard deriving them from record kinds as the shape discussed. (4) Search: name, author's name
and handle, the author's description and the permission sentences' words; not the AppSpec body.
(5) The author's description: the AppSpec's own optional `app.description`, written in the
builder, shown under the name; nothing written at listing; the permission wording stays the
wizard's block. (6) On a phone, set aside here by item 14: one column, the list full screen, an
entry opened full screen with a way back, the picture the phone layout. Nothing drawn. Roadmap
C11's data list gains the listing's side. § 7's remaining item is 18.

## 2026-10-17 — § 7 item 18: a first-time tour of the builder; item 18 ruled

Under `builder/ui-spec.md` § 7 item 18, the four open points taken one at a time, each proposed by
the session and ruled by the user. (1) Whether at all: the session proposed no tour, the screen at
rest and the welcome notice being enough; the user ruled that the builder gets a tour. (2) When:
on the first opening of the builder whatever the way in, before the welcome notice (§ 2 item 11);
only on a filled map and never for the opening-question arrival rejected. (3) Shape: the old
workspace tour's form over the person's own workspace, one part lit at a time with a sentence,
not a first-time notice of a few sentences, since that form is ruled for warning before a first
save; stepped by arrows as the landing tour is (the session had wrongly recalled the landing tour
as timed; it moves by arrows, ruled 2026-09-28); the user kept the Personal Data Server and
AppView sentences, repeating the landing tour on purpose. (4) Dismissal: Skip or the last scene's
arrow, a skip counting as seen; once per repo on the pool record beside the three notices' flags,
once per browser for a person not signed in with the flag moving to the repo on sign-in. The user
wanted a replay; the session surveyed where tools put it (a "?" help control with its own menu,
at the header's right or in a corner, is the common pattern; Settings rarer; the header menu
rejected here since it holds actions on the document) and the user agreed to a "?" at the
header's right with "Watch the tour again" as its one entry, named by the tour's last scene.
Propagated: the header's controls (§ 1, across every screen), § 1 item 2's sign-in hand-over, § 1
item 21 (the tour as the ninth element, its two cases the landing tour and this), § 2 item 11's
order, § 7 item 7 point 5's flags, Appendix B, roadmap C11's data list. Not drawn. Every item of
§ 7 is now ruled; the topic closes when the user says close.

## 2026-10-18 — § 7 item 2 reshaped: the owner's controls move to the header; item 19 added

Raised by the user while checking the drawings before closing § 7: a signed-in owner looking at
their public page did not see it as a visitor does, since the switch and the status line sat in
the page's own masthead (item 2, ruled 2026-10-06), and so part of the page itself read
differently to the owner and to the public, leaving the owner to guess what the public sees. The
user had seen a page builder solve it by giving the owner a header and keeping everything under
it identical to the visitor's view, and asked for the session's read. The session confirmed the
pattern: the WordPress admin bar, Tumblr and Substack on an author's own blog, and the preview
bar of editor-based builders all keep the owner's controls outside the page. Ruled by the user:
the switch and its status line move into the wizard's header; the masthead holds the name and
the handle only, the same to everyone; the owner's public side is rendered in viewer mode with no
session (item 5) so it is literally the visitor's page, footer door included; the public side's
status line stays the link to the public address in a new tab as a second way to look; the
dashboard side's line "Only you see this", drawn in the phone mockup and unruled, is ruled.
Rejected: the masthead placement; showing the owner only the exact public view, in place or in a
new tab, since neither leaves a way back or a way to arrange. Left to the drawing of item 14: the
header's shape on a phone, the switch as a second row or as a segmented control in place of the
wizard's name, to be drawn both ways and ruled as drawn. Propagation still to do: item 1 point 6
(the tour scenes' masthead), item 4 point 3, item 14 points 4 and 6 and its unruled list, Appendix
B, and the drawings in `ui-13`, `ui-14`, `ui-15` and `ui-16`. No data side: where the public page's
on-off choice lives is unchanged (item 7). The same session added § 7 item 19, tablet widths, as
not discussed, after the user asked where the widths between a phone and a desktop were covered
for the wizard's own screens and found they were not, in either the spec or the roadmap. The user
kept the tour's one-paragraph entry in § 1 item 21 covering both tours.

## 2026-10-19 — `ui-13`'s header ruled as drawn; the arrange-mode details with it

The user looked at `ui-13`, redrawn the day before with the switch and status line in the
wizard's header, and accepted it, then asked that the mockup's assumed-not-ruled list be moved
into the spec as ruled. Ruled under § 7 item 2, at desktop width: the switch sits just right of
the wizard's name, parted by a thin rule, with the status line after it on the same row; the
sliding underline is the wizard's accent, not the page's; the public side's status line ends in
↗ and opens the address in a new tab, with "turn off" as a dim word after it (superseded the next
day, below); the turned-off page's control reads "Turn on my public page". Ruled under item 6:
the button in the wizard's header reads Arrange, then Done; the arranging controls are in the
wizard's dark style, since they are the wizard speaking; the shelf is titled "Not on your
dashboard" or "Not on your public page" for the side being arranged. The rest of the mockup's
list was already ruled under items 6, 12 and 13 and item 1 point 5. The user also asked whether
`ui-13`'s plain page background was a problem, since the picture background was chosen since;
answered no and recorded: `ui-13` draws the header and arranging, `ui-14` draws the background.
No data side.

## 2026-10-20 — § 7 item 2: the status line is one control with a panel; item 14 point 4: the phone header ruled

The phone header was drawn both ways in `ui-16` the day before, a second row under the wizard's
name and a segmented control in its place. The user preferred the look of the segmented control
but asked whether the public side put four tappable things too close together: the two switch
words, the status line's link and "turn off". The session agreed the caption's two small links
would misfire and first proposed moving "turn off" into the header's menu; the user ruled that
out, since a person wanting to turn their page off must not have to hunt for it, and asked for
precedents. The session named the shared pattern of Notion's publish panel, the share dialogs of
Figma and Google Docs, and the "Published" badge of Framer and Webflow: one status control in the
header opens a panel holding the link and the on-off switch together, and the control is a
switch, not a verb. Ruled by the user, at every width: the status line is one control that opens
a panel in the wizard's style, a popover on desktop and a sheet on a phone, with three rows, the
Public page switch with the address under it, "Open my public page" in a new tab, and "Copy
link"; the turned-off page's body control stays as a second way to turn it on. This supersedes
the 2026-10-19 ruling of the status line as the link with ↗ and the dim "turn off". Item 14
point 4 ruled: the segmented control in place of the wizard's name, the lit segment tinted in the
wizard's accent, the status line under it opening the sheet; the second-row form rejected. Drawn:
`ui-13` gained the popover, opened by the line or by the Side control's last button; `ui-16` lost
the second-row form and gained phones 6 and 7, the sheet open and the public page turned off. The
address in both reads as item 4 point 1 rules, the wizard's origin then @handle. Propagation
still to do: `ui-14` and `ui-15` still place the switch in the masthead. No data side: where the
on-off choice lives is unchanged (item 7), and "Copy link" copies the address item 4 point 1
already gives.

## 2026-10-23 — § 7 item 2: the landing tour shows Maya's header throughout; the tour's controls move to a strip

The redraw of `ui-14` on 2026-10-21, which moved the switch into the wizard's header, raised a
question the 2026-10-18 ruling had not: whose header does the tour show, since the tour's header
carries the visitor's Sign in and the scene dots while the switch is the owner's. `ui-14` kept
the visitor's header through scene 3 and swapped in Maya's at scene 4, where the caption signs
her in. The user found the swap possibly confusing (2026-10-22) and asked for alternatives.
Drawn: `ui-17` (2026-10-22), Maya's header in every scene and the dots, Sign in and "Make your
own page" in a strip floating at the foot of the page in the arrows' style; `ui-18`
(2026-10-23), two bars, the visitor's header across the top and Maya's whole screen framed and
scaled down beneath it. Named only: the swap given a cause, the pointer pressing Sign in before
Dashboard. Ruled by the user: `ui-17`'s pattern. The header is Maya's from scene 1, Public page
marked through scene 3 and the pointer pressing Dashboard at scene 4 as before; the tour's own
controls leave the header for the strip, which keeps the dots alone once the opening card is up.
`ui-17` replaces `ui-14` as the landing's drawing. Rejected: the swap at scene 4; the two bars,
which shrink the page and show the wizard's name twice; the swap given a cause, undrawn. Left
open on purpose, as item 1 point 10, for a session of its own: where exactly the strip sits, since
as drawn it crowds some of the tour's elements. No data side.

## 2026-10-24 — § 7 item 1 point 10: the tour's strip sits bottom right and is light

Left open on 2026-10-23: where the strip of the tour's controls sits, since centered at the foot
it crowded some of the tour's elements. Measured in every scene with a headless browser: the
centered strip overlapped the caption band of scenes 2 and 7 and cut across the repo card of
scene 3; nothing else came near it. Tried: right-aligned to the page's footer, which still clipped
the corner of both; then inset from the edge as the arrows are, with the caption band run from the
page's left edge and the repo card moved a little left, which clears everything. Ruled by the
user: that placement, and the strip light rather than dark, a neutral near-white pill with dark
text, the dots dark, Sign in dark-outlined, "Make your own page" in the accent as before. Why
bottom right: the strip is furniture, and the tour's furniture lives at the edges while the middle
is for what the tour shows. Why light: the strip sits over the hills, the picture's darkest part,
where a dark pill did not stand out; it is the one piece of furniture holding a call to action, so
it alone leaves the arrows' dark style. Rejected: centered; right-aligned to the footer; the dark
pill in the corner. `ui-17` draws it with a Strip knob, light the default, dark kept as the
record. Also noted, not ruled: the tour's skip is the "Make your own page" button, so named since
`ui-12`; the user left it as is. Item 1 has no open point. No data side.

## 2026-10-24 (later) — § 7 item 1 point 6: scene 2 of the landing tour has no caption

Scene 2, the page with its three panes lit, carried the same sentence as scene 1, "This is Maya's
page. Three small apps, all running live, all hers.", in the caption band at the foot. The user
asked to see the scene without it and ruled it so: scene 1 says the sentence across the middle,
scene 2 shows the page and nothing else over it. The foot's caption band is then scene 7's alone,
run from the page's left edge since the strip ruling earlier the same day. `ui-17` draws it. No
data side.

## 2026-10-25 — Appendix B's third table is the mockups' single ledger; no folders, no renames

The user proposed sorting `mockups/` into folders by standing. Found: the third table of
`builder/ui-spec.md` Appendix B already carries the verdict per file and per scene, which folders
cannot, since a verdict is per scene (mockup 8 is replaced for scenes 1 to 8 and current for 9 to
12), and a move would stale every path the logs link. Ruled: no folders by standing; the third
table is the one ledger of each mockup's standing; a mockup is not renamed or moved without
discussion. The user also caught the table's `ui-08` row as stale, and the pass fixed it with the
rows the `ui-14` to `ui-17` replacement had left behind. `scripts/check-mockup-ledger.sh`, run
from the accretion gate, now holds the table to the files. No data side.

## 2026-10-26 — § 7 item 13 point 5: the delete confirm's sentence, a typed name, the error color

Looking at `ui-13` situation 6 as drawn 2026-10-25, the user rejected the confirm's words, "its
file and its deployed copy", which named things a person does not know. Ruled: the sentence
reads "Deletes Grocery list for good. It will be erased from your App collection on your Personal
Data Server, and it will stop working here. Records you made with it stay on your server."; under
it a field, "Type Grocery list to confirm", with Delete disabled until the name matches, and Keep.
The typed name is for own apps only: deleting destroys the design itself, while a removed
collected app comes back by collecting again, so Remove / Keep stays one press. The confirm's
border and its Delete button are in the error color, red, where the remove confirm keeps the
warning color, since this is the more destructive act. No dialog; § 1 item 21 stands. `#a6-del`
redrawn. No data side.

## 2026-10-26 — every popover closes on a click outside it

Ruled while reviewing the three popovers drawn by then, `ui-04`'s Made-from mark, `ui-11`'s saved
mark and `ui-13`'s status popover: every popover, the header mark's and the status popover of
§ 7 item 2 included, closes on a click anywhere outside it. Recorded under § 1 item 21's header
mark and applied to all three drawings. No data side.

## 2026-10-26 — the drawings of 2026-10-25 and item 15's ruled as drawn

The user looked at the three small additions drawn 2026-10-25 and ruled them as drawn: `ui-15`
scene 6, Collect refused, the line under Collect with the entry still open (§ 7 item 9 point 4);
`ui-04`'s Opened-from knob, the builder opened on a copy in the manual workflow with the "Made
from" mark beside the app name and its popover (item 11); `ui-13` situations 6 and 7, the copy's
tile with its origin, the inline confirms in the tile's place, and the pane note with "Review and
allow" for a permission that grew (items 11, 13 and 9 point 5), except the delete confirm's words,
ruled separately the same day. Later that day § 7 item 15 was drawn as `ui-19-pane-errors.html`
on mockup 17's page, after a first draft on mockup 13's plain paper was caught by the user, and
ruled as drawn, the assumptions with it: the pane that cannot run keeps its place and size but
not the app's colors, a faint panel in the page's cream with the name as a heading in the page's
serif and the sentence under it; the "can't be reached" page is the wizard's own plain page
without the owner's picture, with the visitor's header and the address under the sentence; the
private-data line sits straight under the switch's row in the data type's form. No data side.

## 2026-10-26 (later) — § 7 item 4 ruled as drawn in `ui-20`

The public page at desktop width, drawn as `ui-20-public-page.html` on mockup 17's page: the page
at its address under three headers, the not-found page, and point 4's pane as a knob. Ruled as
drawn, each about the thing drawn: a signed-in visitor's header is the wizard's name, their own
handle and their menu, with nothing between, and the way to their own dashboard is in that menu;
the not-found page reads "There's no page at this address." with the address under it in the
wizard's mono, as item 15's "can't be reached" page does; the browser's address bar in the drawing
is a drawing device, not the wizard's. Not drawn: a phone, which is item 14's; whether the wizard
also answers at the DID stays unruled (point 1). No data side.

## 2026-10-26 — § 7 item 5 point 1: the subject parameter's form; deployed apps' path

Raised by the user looking at `ui-21`'s scene 2, where the drawing invented
`…/favorite-bands/?subject=did:plc:…`: the slash before the `?` is not a pattern they know, and
whether a query parameter is right at all. Gone over: a query parameter, a path segment
(`…/favorite-bands/@maya.example.social`), a hash fragment, the page telling the frame its subject
by message, and a handle in place of the DID. What decided it is where the traffic comes from and
where the bundle must run. The traffic is the page's own: the dashboard loads the frame without a
subject, the public page with the owner's DID; a hand-written link (point 4) is the only outside
traffic, and no one writes a DID by hand. The bundle must run wherever it is copied, since
deploying a generated app outside the wizard is to stay as simple as copying a folder: a static
file server ignores the query and serves the same file, while a path segment needs a rewrite rule
on the host, asset links written as absolute paths at generation and the app knowing its own mount
point, which ties the bundle to one path. Ruled: the query parameter, named `subject`, taking a
handle or a DID; the page always passes the DID, since the page is keyed by it and handles change;
a person writing the link writes the handle, which the app resolves first with the resolution it
already has for sign-in, a handle that does not resolve being "couldn't load"; no slash before
the `?`; and deployed apps under the wizard's origin at `starting.place/apps/{handle}/{app}`, the
drawing's pattern, which the user liked. Rejected: the path segment, for its cost to deploying
elsewhere; the hash fragment, which collides with an app's own in-page routing; the message from
the page, which loses point 4's free link; the DID alone. `ui-21` scene 2 redrawn: the page's
frames pass the DID, the hand-written link the handle. Data side: the generator's, carried on
roadmap C11 and C12, the bundle reading `subject` from its query, accepting either form, with
relative asset links.

## 2026-10-26 (later) — § 7 item 5 ruled as drawn in `ui-21`, every scene

After the addresses were ruled, the user ruled the whole of `ui-21-viewer-mode.html` as drawn.
Ruled with it, each about the thing drawn: a deployed app opened on its own, point 4, is its panel
on the wizard's dark ground with nothing of the wizard's around it, the first drawing of a deployed
app; the mixed view's list, point 2, lays out as drawn once the add line and the handles are gone,
the numbers at the left edge and the rows a little taller, as if the form were never there; the
"running as" strips of scenes 1 and 2 and the reckoning table of scene 3 are drawing devices, not
screens the page shows; arrange mode's dimmed tile with its reason stays `ui-13`'s drawing. The
Profile's look is the drawing's and rules nothing about example #10. Item 5 has no open point.
Appendix B's wanted list for § 7 is items 17 and 18. No data side beyond the earlier entry's.

## 2026-10-27 — § 7 item 17 point 1 reshaped: the author chooses the picture; listing joins the generate dialog

Raised by the user looking at `ui-22-library-contents.html`: the 2026-10-16 ruling had the wizard
take the entry's picture from the author's own page by itself, which put the author's data in the
library as the default, and the user ruled that as a principle an author's data appears there only
by the author's choice. Gone over: the picture generated from the AppSpec, which the old ruling's
dashboard-only case already did; the author providing their own image; the choice standing across
Generates against being asked each time; and where listing itself happens, which the spec had
never placed. Ruled: the picture is one of three, chosen by the author, no picture, the wizard's
picture (the generated app rendered with no data on its own panel background, following the
AppSpec), or a picture with the author's own data taken at that Generate from the app in its pane
on their page; the choice is made where listing is chosen; listing is a third optional extra in
the generate dialog (§ 1 item 11) beside deploy and the download, the session's placement, since
the dialog already holds the extras and comes up at every Generate; the dialog asks again at every
Generate, listing and picture both, so a picture of the author's data is a consent given each
time, never carried over; the author's own image is out of the first version, held in § 6.
Rejected: the wizard taking the picture by itself, the 2026-10-16 ruling; a standing choice;
the own-data picture taken at Generate rather than at listing, which the user corrected. The
"no picture yet" state of the first drawing goes, since the wizard's picture exists from the
Generate that lists the app; the name on the panel background now draws the author's "no
picture" choice. Propagated: item 17 point 1, § 1 item 11 (the third extra, asked again on
Update), § 6, Appendix B, roadmap C11's listing line; `ui-22` redrawn with the four cases as the
wizard's picture, the author's own data, no picture and no description, and a fourth scene, the
generate dialog with the listing extra, the first drawing of § 1 item 11's dialog.

## 2026-10-27 (later) — § 7 item 17 ruled as drawn in `ui-22`, every scene

After point 1 was reshaped and the mockup redrawn, the user ruled the whole of
`ui-22-library-contents.html` as drawn. Ruled with it, each about the thing drawn: the listing
date under each name in the list, in the form "listed Oct 24", "listed today"; the one line under
the picture saying what it is, "Shown with no data" or "Rosa's own page", so the wizard's render
and an author's data are told apart; the name set in the app's own serif on the panel background
when the author chose no picture; the generate dialog's shape, the first drawing of § 1 item 11's
dialog, the description and author fields, the three extras as ticks, the picture choice indented
under the listing tick with the wizard's picture previewed beside its option and the own-data
option saying when the picture is taken, the list of what will happen ending with the listing,
Cancel and Generate; the search narrowing as typed with a count line and the matched words lit;
on a phone the wizard's header kept above the library, "‹ Library" as the way back and Collect a
full-width button. The entries and their looks are the drawing's and rule nothing about any
example. Item 17 has no open point. Appendix B's wanted list for § 7 is item 18 alone. No data
side beyond the earlier entry's.

## 2026-10-28 — § 7 item 18: the tour's ground is the example app, not the person's own workspace

At the user's look at `ui-23`, the builder's first-time tour. The ruling of 2026-10-17 put the
person's own workspace on screen under the tour, lighting regions not depending on content. The
user: the person's app may have no components or anything, so go back to the example grocery app
as the background, with sample items in every section and the app rendered on a phone in the App
Preview, as the landing tour (mockup 08) had. Also at the user's direction: a welcome scene before
the header, which neither earlier tour had; and the landing tour's three moving pieces back, as
scenes of their own: dotted lines between the requirements and the data, between those two
scenes, captioned "Requirements will help describe your data."; the arrows between the data and
the components after the Components scene, captioned "Use components to display data from your
PDS or an AppView."; and the components animation on the App Preview scene, "Watch your app take
shape". The drawing's knob for the four ways in goes, since the ground no longer varies by the
way in; the tour is still shown on the first opening whatever the way in. Item 18's text carries
the re-ruling; the mockup is not yet ruled as drawn. No data side.

## 2026-10-29 — § 7 item 18 and § 2 item 11: the tour's App Preview scene, Skip, and the welcome notice's shape

At the user's look at `ui-23` as reworked 2026-10-28. Ruled, each about the thing drawn:

- Scene 11, the App Preview: one component tile, the Item list, flies from the Components box into
  the phone, with Components and the App Preview lit together, as the landing tour's scene 2
  (mockup 08) had it; the three tiles flying in from different directions are out. The phone shows
  the app with the list's place empty until the tile lands, and the list appears there, lit, before
  the app runs. Its caption: "Place the components you've built and watch your app take shape."
- Skip reads "Skip tour" and is a dark pill at the top right of the screen under the header, drawn
  as the tour's arrows and dots strip are, out of the dots strip, so that it is not taken for Next.
  Not shown on the last scene, where the forward arrow is Finish and the "?" menu's popover opens
  in its place. Rejected: the landing tour's filled accent button, which read as Next in the
  corner of the eye; quiet gray text there, too hard to see. Set aside, not tried: the bottom right
  corner, which is Generate's, and a color of its own.
- The welcome notice (§ 2 item 11, in § 1 item 21's form): the heading "Building Grocery list";
  a small heading over each of its two paragraphs, "Experimental data" and "PDS data is not yet
  private"; the first paragraph reworded to "The data types the app builder makes for you are
  published under a temporary name, which marks them as a draft you are free to change while you
  prototype.", the sentence calling the wizard experimental gone; the second unchanged, "What your
  app saves to a Personal Data Server is not private yet: anyone who knows where to look can read
  it."; a third line, set larger, "Watch the tour again anytime from the ? menu.", its "?" drawn
  as the header's button in the accent; and a way back into the tour for a person who took Skip for
  Next, "‹ Back to tour" at the left of the button row, arrow and words one link, returning to the
  scene Skip or Finish left, with "Got it" at the right.

These changes are ruled; the mockup as a whole is not yet ruled as drawn, its assumed-not-ruled
list on the page. No data side: Back to tour changes nothing about the tour counting as seen.

## 2026-10-29 (later) — § 7 item 18 ruled as drawn in `ui-23`, every scene

After the day's changes, the user ruled the whole of `ui-23-builder-tour.html` as drawn, every
scene and the two states after it. Ruled with it, from the page's assumed-not-ruled list, each
about the thing drawn: "?" between the handle and the ☰ menu; the tour's furniture, the arrows at
the screen's sides with the forward one pulsing on the welcome scene, the dots in a strip at the
bottom center, the forward arrow reading "Finish ›" on the last scene; the scene order, a welcome
over the veiled workspace with nothing lit, then left to right with the whole map lit once before
its parts and the two joining scenes; the thirteen sentences; the three moving scenes as drawn,
mockup 08's pieces over layout D; the muting, a veil over everything with the lit region rising
above it in the wizard's accent; the dialog card held back while the tour runs and coming up after
the welcome notice; the welcome notice's heading and second paragraph; the "?" menu's form, a
small popover with one entry. The switch from the example app back to the person's own workspace
at Finish or Skip is not drawn and stays as item 18's text has it. Item 18 has no open point.
Appendix B's wanted list for § 7 is empty; every item of § 7 has a ruled drawing. No data side.

## 2026-10-30 — § 7 item 19 ruled as drawn in `ui-24` and `ui-25`: one line at 1024px; § 7 settled

Item 19 had been the one item of § 7 without a ruling or a drawing. The user asked whether phone,
tablet and desktop have standard breakpoints (768px and 992px or 1024px are the common lines;
Material's 600px and 840px) and proposed one line and two layouts for the first version rather
than a tablet band, which would want a third drawing of every screen. The ruled drawings were
rendered headless at both candidate widths with their fixed widths overridden: at 768px every
desktop screen broke (the builder's diagram and preview off the right edge, the page's panes
colliding), at 1024px all three held, and the phone layout stretched to 1023px held. Two pages
were then drawn as the real thing, each the builder or the personal page filling the browser with
one media query: `ui-24-builder-responsive.html` (layout D above the line, mockup 10's phone 2
below) and `ui-25-page-responsive.html` (mockup 13's dashboard and mockup 20's public page above,
mockup 16's phones below, the header's switch working).

The user's look at `ui-24` found two defects of the drawing, the phone arrows not lining up at wide
widths and the preview clipped rather than shown, and one of the plan: at 1024px layout D's preview
lane shows the 480px tablet frame at 38%. The arrows became elbows; the preview keeps its frame
and is scaled down whole, the percentage in its header. For the lane, a flexible text column
measured short (55% at 1024px even at 200px, the floor for readable cards), so the user chose a
fold: the column becomes a rail, the two headings with their counts, whenever the lane would
otherwise be narrower than the tablet frame, which is windows under about 1370px; a heading opens
the column as a drawer over the diagram. With the fold the tablet preview is full size from about
1150px and 86% at 1024px.

Ruled 2026-10-30, as drawn, the assumptions with it: the line at 1024px for the wizard's every
screen, replacing the 767px assumed in § 1 item 12 and § 7 item 14 point 7; no tablet layout;
the scaled preview and the folded column as `ui-24` draws them, the rail's look and the drawer
included; the phone's card with the desktop card's controls; one set of records at both widths;
the page's header sticky. The apps' own breakpoints are untouched: an app lays itself out by its
pane's width (item 14 point 2), and with three panes side by side every pane is phone-width at
any window width (about 380, 220 and 280px at 1024; 460, 265 and 335 at 1280), which roadmap C10
now records. Open under item 19, asked of the user: whether the dashboard has one look at both
widths, since the desktop drawing keeps mockup 12's plain look (2026-10-19) and the phone drawing
mockup 14's picture background (2026-10-20); and what touch does to the hover-only parts on a
landscape tablet. With item 19 ruled, § 7 is settled, every item ruled and drawn, at the user's
word of 2026-10-29 to close it. Data side: none; the line is the wizard's, not the documents'.

## 2026-10-30 (later) — One background for both sides in the first version; without hover, hover's reveals shown by default

The two points left open under § 7 item 19 that morning. The dashboard's look: asked whether it
mattered beyond the mockup, answered yes, since it is what gets built, and that the dashboard's
look had never been ruled, `ui-13`'s plain paper being a drawing device (2026-10-19) and the
dashboard sharing the picture "drawn, not ruled" (2026-10-04). The user restated the intent: app
builders decide the look of their apps, and every person chooses the background of their own
pages and dashboard; no one background is the wizard's for everyone. Ruled: the first version asks
for one background and writes it to both arrangement records (item 7 point 6's two fields stay,
for a later version to let the sides differ), so the dashboard and the public page look the same,
and the line of item 19 changes the layout and never the look. `ui-25` redrawn with the dashboard
on the public side's background at both widths, the Habits pane on the phone drawing's lilac.
Recorded under item 7 point 6, item 19, Appendix B rows 3 and `ui-25`, and roadmap C11. Data
side: none new; the two fields of 2026-10-10 are written alike.

Touch: of the three hover-only parts named, two were already covered, the item marks and disabled
controls ruled "hover or tap" under § 1 item 21 and arrange mode's pane bars always shown. For the
rest the user ruled a general rule over a tap rule: on a screen without hover, whatever hover
reveals is shown by default. So a landscape tablet, on the desktop layout, always shows the delete
× of § 1 item 18 and item 4's slot ×, the item marks' text and the disabled controls' reasons,
and the sign-in text under the disabled save of § 1 item 1, whose tap assumption this replaces.
Recorded under item 19 and § 1 items 1 and 18. Item 19 has no open point. No data side.

## 2026-10-30 (third) — The builder's accordion ships in the first version

A loose end of the line at 1024px: § 1 item 12 and § 7 item 14 point 7 had left whether the
builder's phone layout ships in the first version as a release decision, which at 767px touched
phones alone. At 1024px a portrait tablet gets the phone layout too, so a builder without it would
have nothing to show under the line. The user ruled that the accordion ships in the first version.
Recorded under § 1 item 12, § 7 item 14 point 7 and item 19. In passing, Appendix B's row for the
four background drawings no longer calls the chosen-background idea unruled; it was ruled
2026-10-04. No data side.

## 2026-10-31 — § 2 item 1: sign-in and the signed-in header

The first item of § 2, what to carry over from the old builder, ruled in three parts after a read
of `src/app/auth/` and what § 1 item 2 already rules. The OAuth client is carried as code: a thin
wrapper over the atproto browser OAuth library whose two fixes, the return parameters captured
at page load before the URL hash is stripped and the retry on the broad compatibility scope for
an older PDS, would otherwise be relearned; its scope and the worker's client-metadata route
change contents for the new builder's own record types and § 7 item 9's one document per app,
not shape. The login dialog is carried as an idea only, and the idea is already in § 1 item 2's
card, submit behavior included. The header's sign-in state is carried as an idea only, the three
states; its code is bound to the old header and state model. Surfaced in passing: no menu of the
new header held Sign out, which the old builder put under the person's name with My Projects.
Ruled: the handle opens a small menu, the same everywhere, in the builder and on the page, Sign
out its last entry; on someone else's public page it also holds the way to the person's own
dashboard, as § 7 item 4 already said. Recorded under § 2 item 1, § 1's header paragraph and
§ 7 item 4. No drawing needed beyond one entry in a menu. No data side.

## 2026-10-31 (later) — § 2 item 2: project storage

Ruled in five parts after a read of the old service, save controller, picker and the state
model's storage, against § 1 items 2 and 10 and § 7 item 1. The PDS record service is carried as
code, reworked: a thin layer over the atproto client's four record requests, with the record
becoming an AppSpec document (shape: § 3 item 5), the name-match guard against duplicates
replaced by § 1 item 10's check against the record last loaded, and the 500 KB refusal kept. The
debounced auto-save is carried as an idea only, already ruled in § 1 item 10; its code is bound
to the old buttons and the rejected "Saved!" flash. The local-storage copy is carried as an idea
only: what the person sees of it is ruled in § 1 item 2 (continue without signing in, the
returning visitor, the move to the repo at sign-in) and § 1 item 10 ("Saved in this browser");
the mechanism, and whether a signed-in person also keeps a copy, is § 3 item 5's, not started.
Dirty detection is left: automatic saving leaves no unsaved state to warn about, and the one
remaining check, another session's change, is made against the repo. The project picker is
left: no picker in the menu, the dashboard's shelf and tiles in its place, the sign-in flow
showing no list. The user asked whether local storage was ruled or had a home; answered as
above. Recorded under § 2 item 2. Data side: the new record and the version check, already on
§ 3 item 5.

## 2026-10-31 (third) — § 2 item 3: the export shell; the exporters go with the generator

The item as scoped on 2026-09-19 covered the zip and GitHub exporters and the shell around them.
Reading them against roadmap C12, captured 2026-09-25, showed the later statement puts the
exporters with the generator: C12's list of what the generator must do includes the zip
download, and whether a GitHub export survives is C12's open question. The user agreed the
question was which surface the exporters belong to, and ruled with the split proposed: the two
exporter files go to C12, since ruling them in § 2 would decide part of the generator before its
first question, where it runs, is answered; the dialog around them, being UI, stays in § 2.
The scope list's Excluded line amended to say so. Found on the way and recorded on C12: the old
GitHub export is unreachable in the shipped builder, the Generate panel forcing the output method
to zip and no screen collecting the token or repository name it reads; its pattern, a personal
access token in a text box, is one not to bring back. Then item 3 ruled: the generate dialog
carried as an idea only, already in § 1 item 11; "Download ZIP anyway" replaced by § 1 item 13's
Retry and Close, the incomplete-data-types dialog by § 1 item 4's gate on the button; the code
not carried. Recorded under § 2 item 3, § 2's Excluded line and roadmap C12. No data side.

## 2026-11-01 — A precedent forbids only what it named; in § 2, extract over rewrite

Proposing § 2 item 4 of `builder/ui-spec.md`, the session said the old data panel's routine that
merges the two lexicon search sources could not carry as code because "§ 2 item 6 rules that the
old panels do not come over as code". The user showed that neither half held: § 2 item 6 is an
outline, not a ruling, and the ruling it points to, § 1 item 16, rejects one thing, re-hosting the
old builder's logic on the new columns as an intermediate step, which says nothing about lifting
a function out of a panel file. The user named the pattern, seen before in this repo (the
2026-09-16 arrow rejection, over-read until 2026-09-19): an old decision widened or read for a
meaning it never had, then applied mechanically to rule out a sensible answer to a new question.

Ruled, two standing rules. First, a precedent forbids only what it named. Whoever cites one in a
proposal or a preparer's write-up quotes its words and the question it answered, and tags it
*applies as written* or *would need extending*; an extension is a fresh question for the user,
offered with a lean at most, never applied unasked, and no option is rejected on it. Recorded at
the head of this log, which the preparer and interviewer agents read, and in the preparer's
precedents rule. Second, in § 2, extracting a useful function from the old code is preferred to
rewriting it, wherever in the old tree the function sits; recorded in § 2's header. Applied at
once: the two-source merge carries as code, lifted out of the panel (§ 2 item 4).

## 2026-11-01 (later) — § 2 item 4 parts 1 to 3: discovery, statistics and publishing carried as code

Item 4 of § 2 taken in four parts. Lexicon discovery: carry the code, the two Lexicon Garden
fetches and the worker's proxy route, and with them the routine lifted out of the old data panel
that serves one search from both sources, Lexicon Garden first and then catalog-only matches,
deduplicated. Lexicon statistics: carry the code, the cached LexiStats catalog and its helpers;
the category, sort and show-more state written fresh. Lexicon publishing: carry the code, both
the browser's POST and the worker route with its shared repository, DNS record and 50-name limit,
with one change: the username comes from the signed-in handle and the route verifies the caller,
since the old route accepted any POST under any username; the mechanism is § 3 item 6's and is
noted there. The domain becomes `starting.place` per the strategy note; the permanent and
own-domain namespaces of the old builder are not carried.

On the way the user asked why types are not published under the person's own domain. The May
2026 strategy note had decided it (2026-05-10) on the ground that names resolving to the wizard's
domain were the wizard's strongest moat. The user did not recognize that as the reason he would
have accepted and asked whether it still held. Ruled: the decision stands, but on a different
reason, a type's name must keep resolving for as long as any record uses it, which the wizard
commits to forever and a person's domain cannot promise, and the person is spared DNS work for a
domain the records would not benefit from. The moat is a possible consequence, not a reason.
Principle, the user's: any structural advantage should result from providing a valuable service.
The strategy note's paragraph restated to say so; the own-domain question stays open in
`notes/big-picture.md` § 4.8.

## 2026-11-01 (third) — § 2 item 4 part 4: the Inlay picker; item 4 settled

The picker dialog carried as the idea only: § 1 item 15 already reaches Inlay components through
the search-with-preview control, and the dialog adds the ordering, components whose declared
"accepts" names the data type's published NSID first, the rest behind a "show incompatible"
toggle, nothing marked compatible until the type has a published name. The code, HTML strings
over the old state model, and its helper-only test are left. The lookup behind it,
`src/inlay/discovery.ts`, sat outside the item's named paths; the item amended to name it and the
code carried, since Inlay has no query service and a fetched list from known authors is the only
lookup (roadmap C5). The user asked whether the rest of the old `src/inlay/` folder, the renderer,
matters here or elsewhere: elsewhere, the old generator compiles with it (roadmap C12) and the
contract side is C5; in the builder it served a live preview § 1 does not rule and a "Template no
longer available" badge. Ruled: the renderer joins § 2's Excluded line, its carry question C12's;
the vanished-component case joins § 1 item 18's list for the gate; § 1 item 15 gains the sentence
that the Inlay use of the control is one filtered list, not two tabs. Item 4 settled in full.

## 2026-11-02 — § 2 item 5: the small dialogs left, the name-in-use pattern carried

Item 5 of § 2, the old builder's five small-dialog files (the Inlay picker in the same folder
was item 4's). Four are left, code and idea, each superseded by a ruling that applies as written:
the confirm dialog by § 1 *Look*'s nine ways, every old use being a remove-or-replace the inline
confirm owns or a plain message the modal may not carry; the app name dialog by § 1 item 1, the
name being the first answer on the opening card; the helpers by item 9, both functions living on
the old state model and step renderer; the handlers by the diagram's forms, by § 1's rule that
leaving asks only with the browser's own prompt, and by the dashboard's tiles and New app in
place of the old Continue-or-start-fresh dialog.

The prompt dialog is carried as an idea. Its one use was a fallback when an auto-generated record
type name was already taken: a pre-filled box, a sentence under it, OK disabled until the name
was unique. No ruling named a name collision, so this was offered as a would-need-extending lean
and the user asked what the alternative was and whether the outcome differed. Answer: carrying
it adds one sentence to § 1 without reopening the section; not carrying it leaves three
candidates open, the sentence under the box, a silent rename, or duplicates told apart by id,
to be ruled later when something forces it. Ruled: carried. § 1 *Look*'s forms list gains the
sentence, a name already in use by another item of the same kind shows a sentence under the box
and Next stays disabled until it is changed. Data side on § 3 item 8: what counts as a duplicate
and how the engine refuses one. Item 5 settled.

## 2026-11-02 — § 2 item 6: the shell and panels left, the accordion an idea, the collision functions lifted

Item 6 of § 2, the old builder's workspace shell, accordion and five panels. The item's wording
said "column layout"; the old builder has none, its shell being a sidebar of five steps and a
content area showing one panel at a time, with the accordion a second copy of the markup.

The shell is left, code and idea: § 1 item 4 rejects the sidebar and counts as written; its one
panel at a time is replaced by § 1 item 4's two regions; its render-into-whichever-copy-is-visible
switching is the opposite of § 1 item 12's one shell swapped by layout; the app-name inputs are
the first answer; the welcome dialog is item 11's. The landing and step dispatcher are left, the
landing replaced by § 1 item 1's tour, the dispatcher item 9's. The accordion is carried as the
idea § 1 item 12 already holds, reshaped. The five panels are left, each replaced by a ruling
named in the item; the generate panel's description and author questions were already carried
by § 1 item 11.

Three points had no ruling naming them and were offered as would-need-extending leans, all
taken: the overlay flash between the landing page and the wizard is left, it covering a page
swap the new builder does not make; the accordion's scroll of the opened panel into view is
carried as an idea, one clause added to § 1 item 12; the data panel's two pure name-collision
functions are carried as code under the standing rule, lifted to § 3 item 8 as its starting
point, with their test, § 3 item 8 free to overturn the renaming rule and bound to rework the
old record-type shape they read. The accordion's per-header dot and summary are not carried,
phone 2 of `ui-10-narrow.html` drawing name, count and caret only. Item 6 settled.

## 2026-11-02 — § 2 item 7: the stack carries whole, the engine's compiler setting adopted

Item 7 of § 2, the old builder's toolchain. Checked piece by piece against the code items 1 to
6 carry, every piece of which assumes it: vanilla TypeScript, Vite, Vitest, Playwright and the
Cloudflare worker with its wrangler config all carry. Two choices in it were the user's: the UI
adopts the engine's stricter compiler setting rather than the old builder's looser one, so one
setting covers both layers and the carried code takes small fixes; and § 4 item 1, framework or
none, is answered by this item rather than asked again. The Vite config is rewritten, keeping
only the Lexicon Garden proxy; the raw-HTML plugin, the `/wizard` fallback and the dead `/api`
proxy go. The smoke test does not carry, since it walks the old landing page, app-name dialog
and end-of-flow download; the source download itself stands under § 1 item 11.

Corrected while drafting, at the user's question: "excluded" in § 2's closing paragraph means
the old code is not carried, not that the feature is dropped, and the two libraries that code
used, `jszip` and `@inlay/render`, are likely to be wanted again by the generator or its source
download. Item 7 therefore says only that nothing carried today needs them, and leaves their
return to roadmap C12. Item 7 settled.

## 2026-11-03 — § 2 item 8: the stylesheet an idea, the reset and layer order lifted

Item 8 of § 2, the old builder's stylesheet and dark theme. Carry the idea, not the CSS. The
old token file names fonts, sizes, the palette and two widths only; spacing, radii, line
thickness, shadows and motion are about a thousand raw values across the module files, so it
cannot serve § 1 item 20, which makes every appearance value a token. The module files style
screens items 5 and 6 left or § 1 item 1 replaced, and the Inlay primitives file goes with the
excluded renderer. The look is carried through values: the reference mockup's token block
already covers item 20's categories with the old palette's hex values unchanged, and the six
builder mockups share it, so the theme file is written fresh from that block. Lifted under the
standing rule: `_reset.css` and the five-layer order from `styles.css`. Fonts were flagged, not
ruled: the old Fira Sans and Dirty Ego against the mockups' system stack goes to § 4 item 3,
whose outline now carries it. No data side; no tests follow. Item 8 settled.

## 2026-11-03 (later) — § 2 item 9: the state model, operations, navigation and bootstrap left; the reference finder's idea carried

Item 9 of § 2, the old builder's state model and step navigation, with the state's shape in
`src/types/wizard.ts`. Leave all four folders, code and idea, replaced by the engine's snapshot
(document, session ledger, worklist, outstanding question, one JSON value); whether the UI keeps
a copy is § 3 item 4's. Nothing lifted under the standing rule: the operations read the old
collections and the old fixed forms item 5 left; the history manager's section URLs have no
counterpart on one screen, and its guard on back is the dialog § 1 item 13 rejects; the
bootstrap's tooltip positioner serves landing copy § 1 item 1 replaced, and the new hover texts
are CSS in the reference mockup. One idea carries, reshaped: the record-type reference finder,
used in the old builder to refuse a delete, serves § 1 item 18's confirm instead, naming what
will be left incomplete; the finding is the engine's, § 3 item 3. Two gaps found and sent: a
document from an older version, which § 1 item 13 does not rule, to § 3 item 5; the builder's
own address and the browser's back from it, which § 7 does not rule, to § 3 item 9 with one
address per open app as the working default. `src/utils/`, `src/config/` and `src/shared/`,
on no item of § 2, added as item 12. No old test names these files beyond the three under
`tests/state/`, already item 2's. Item 9 settled.

## 2026-11-04 — § 2 item 10: the old tests gathered and swept

Item 10 of § 2, the old builder's tests, 45 test files and 2 fixtures under `tests/` and
`e2e/`. Five carry with their code: the sign-in client's callback checks as is (item 1); the
record service's, reworked with its three changes (item 2); LexiStats's and the Inlay lookup's
as is (item 4); the name-collision test with the lifted functions, reworked under § 3 item 8,
its jsdom marker dropped (item 6). Fourteen leave with theirs: the header and login dialog
tests (item 1), the save controller and three state tests (item 2), the Inlay picker test
(item 4), the six panel tests (item 6), the smoke test (item 7). The sweep found 26 on no
item: four follow item 12's code (the environment switch, id maker, HTML escaper and case
helpers); 22 belong to the excluded generator and renderer, among them two that test the
generator's compiler, and go to roadmap C12 with the two fixtures they alone use. No shared
helper or setup file; jsdom per file; the Vitest config one include pattern. Item 10 settled.

## 2026-11-04 (later) — § 2 item 12: utilities, config and shared code; § 2 settled

Item 12 of § 2, the three folders item 9 found on no item, checked by caller. The case helpers
(`src/utils/text.ts`): carry, called by the lifted name-collision functions, so they go with
them to § 3 item 8; test follows. The id maker: leave, the engine owning every id in the
document and the second function building a createdAt field in the old record-type shape; test
leaves. The HTML escaper: leave, every caller left under items 1, 5 and 6 or in the generator,
and item 7's builder having no HTML-string templates; test leaves. The environment switch
(`src/config/environment.ts`): carry with the sign-in client, its only caller; the scope and
app name change; whether its three env-file hosting overrides stay is § 3 item 9's; its test
follows. The scope constants (`src/shared/scopes.ts`): carry as item 1 said, naming the
builder's record types, each settled where its record is (§ 3 item 5, § 7 item 7); the
generator's scope builder goes to roadmap C12. With item 12 every item of § 2 is ruled; § 2
settled 2026-11-04.

## 2026-11-06 — § 3 item 1: the engine runs in the browser

Item 1 of § 3, where the engine runs. Ruled: in the browser, imported as a module and run in
the UI's memory, so the stack § 2 item 7 carried stays one build, one bundle, one test runner.
The worker keeps the three routes § 2 carried, the client-metadata document, the Lexicon
Garden proxy and lexicon publishing, and gains no engine route. Two § 1 rulings already
assumed it: item 13's network-gone case keeps the person working because the workspace is
local, and item 2's continue-without-signing-in path sends nothing anywhere; item 13's hedge
for a server engine is removed, an engine failure being a code failure only. The engine never
calls the network: the lexicon search and the Inlay definition fetch are the UI's own calls,
handed in, noted at § 3 item 6. Rejected: a server engine, which on a stateless worker means
the snapshot up and back on every question or a per-session store, a round trip per question,
the offline rulings reopened and the not-signed-in person's document sent up; and both, a
third driver with nothing to use it. Cost accepted: the engine ships to every visitor, and an
update reaches an open tab only on reload, the cross-version case being § 3 item 5's. No data
side.

## 2026-11-07 — § 3 item 2: the browser session, the engine's surface, no ending, Back as a stack

Item 2 of § 3, what the engine exposes to the UI and whether the UI talks through the headless
driver session or wraps the engine itself. Ruled in four parts. The UI wraps the engine with a
browser session of its own, written for the builder, carrying only the driver's guard (copy the
state before a step, restore on a throw) as a few copied lines; the driver is a design-phase
instrument with a scripted or agent supplier, the builder has no such supplier, the engine's
surface is the contract both sit on, and the browser session keeps no transcript. The surface:
the next question as presented, an answer in with a refusal returned as accepted-or-not plus
the reason, the snapshot (document, session ledger, worklist), the holes list, the five events,
emit with the author, save and load as plain JSON; data side, the holes must become records
naming the item and what is missing, since § 1 item 6's list is clickable. The browser session
has no ending: each driver outcome is already Skip for now or pause-and-edit, the Generate
gate's list, normal quiet, or closing the app; a throw is the guard plus the failure strip; emit
does not close the session. Back is a stack of snapshots pushed before each card, popped to put
the question back on the floor with its stored answer; it reaches through the current run only,
a run ending at anything done outside a card and surviving a pause with no edit; memory only,
full copies, patches deferred behind the same interface. Withdrawn in discussion: splitting the
driver into a shared session core, once the user noted the builder has no use for the driver.
Rejected: the driver session unchanged; the bare engine with no guard; a retract event in the
flow.

## 2026-11-07 (later) — § 3 item 3: hand edits reach the engine through one door; nothing below a changed item is touched; one incomplete list

Item 3 of § 3, what the engine does with an AppSpec edited by hand, through the inline forms,
the diagram, the data type's form or the advanced panel, and with a deletion. Ruled in five
parts. One door: every change made outside a card reaches the engine as the document as it now
stands; the engine validates it, swaps it in, drops in-flight session state naming a gone item,
and runs its sweep, which reads the document plus the asked ledger and so meets § 1 item 16
with no second mechanism; an edit never counts as an answer. Below a changed item, nothing: the
items below are the person's own later answers, not derivations, so nothing is re-derived and
the chain is not re-asked; the engine forgets only the questions asked about the edited item,
and the sweep re-asks what the document now leaves open about it, a reworded answer-to-nothing
being classified again and a reworded answer with requirements asking nothing; a person who
wants the chain redone deletes below. Deletion: the engine performs it, with § 1 item 18's two
cascade rules, forgets the questions asked about the items that pointed at the deleted one, and
answers the confirm's question by running the deletion on a copy and returning the new holes,
the old reference finder's idea delivered through the incomplete list. One incomplete list,
computed by the engine as records: the emit blockers, the gate's three cases, and § 1 item 18's
dangling cases; the validator accepts a reference to a deleted item in the working document,
emit alone refuses it; the deleted-Inlay-record case is the UI's lookup's and is added on the
UI side; the gate's card for a dangling item offers remove or fix by hand. The advanced panel:
apply goes through the same door as a by-id diff, changed items as edits, missing ones as
deletions, with no rules of its own; removing the first answer makes the sweep ask the opening
question again; a paused dialog's outstanding question returns on Resume if its item still
exists. Rejected: a typed edit operation per field; the UI deciding which question an edit
calls for; re-asking or re-deriving below an edit; marking the items below incomplete; a
cascade on delete; a reference finder of its own; refusing a dangling reference at validation;
the UI computing incompleteness; a rule set of the panel's own. Data side listed at roadmap
C4.

## 2026-11-07 (third) — § 3 item 4: the engine's snapshot is the only source; the UI keeps no copy

Item 4 of § 3, how the UI holds state. The engine's snapshot is the only source: after every
step, an answer, an edit handed in, a deletion, Back, a load, the UI asks for the snapshot and
redraws the map from it, and keeps no second copy of the document. Item 3 made every outside
change a hand-in of the whole document, so a UI copy would be a second document to keep
aligned and a refused edit would need a UI-side rollback; with one source a refused edit
changes nothing. The snapshot call hands out a fresh copy each time; the document is
kilobytes, already copied per card by item 2's Back stack. The UI keeps only what is not in
the document: the selected item, the open form and its unsaved text, a drag in progress, the
device toggle, scroll, the Back stack. A form's draft becomes a document only at commit, the
latest snapshot with the one change applied, handed in through item 3's door and discarded.
Rejected: a UI-owned model with the engine fed from it, partial by construction since the
ledger and worklist live in the engine. No data side.

## 2026-11-07 (fourth) — § 3 item 5: sessions

Item 5 of § 3, what is saved, where, and the version check. Ruled in six parts. What is saved:
the engine's whole snapshot, document, ledger, worklist and outstanding question, as one record,
the document under a field of its own and the bookkeeping under another so a reader wanting only
the app never learns the bookkeeping's shape; the ledger keeps declined questions declined on
reopen, the outstanding question lets a paused dialog resume; the Back stack is not saved.
Where: the repo only for a signed-in person, no local copy, the leave-page prompt guarding the
in-flight window; one app in local storage for a person not signed in, with no expiry, since
§ 1 item 2's returning-visitor card already names it. The version check: the atproto put
request's content-hash swap, the session sending the hash it last loaded or saved; a refusal is
"Changed elsewhere". An earlier version's document: upgraded on open by a schema version number
carried from the first version, one rewriting step per schema change, the engine owning the
steps; what an old document cannot supply is left missing for the incomplete list and the sweep;
refusal only for a newer version. The old builder's records: not read, being the old wizard's
state and not an AppSpec; the old builder stays up for them, conversion separate and unpromised.
The record type: one of the wizard's own, apart from the arrangement record; the name is the
build's. Rejected: the document alone; a local copy beside the repo record; a compare-then-write
check of the wizard's own; refusing earlier versions; opening old-builder records. Data side at
roadmap C4.

## 2026-11-07 (fifth) — § 3 item 6: the network services

Item 6 of § 3, the network services the UI needs and how it reaches them. Ruled in seven
parts. Every network call is the UI's own code, and what it fetches enters the engine only
inside an answer; the engine gets no callback. Sign-in: the carried OAuth client, browser to
PDS. Lexicon lookup: as carried, Lexicon Garden through the worker's proxy, LexiStats direct.
Inlay lookup and a composite's definition: the carried discovery module from the browser, the
definition handed in with the chosen component as part of the answer, replacing the engine's
fixture stub; a not-found is item 3's deleted-record case. Publishing: one POST to the worker,
verified by service auth, a short-lived token from the person's PDS addressed to the worker
and naming the publish method, checked by the worker against the signing key in the person's
DID document, the handle taken from that document and confirmed to resolve back; names
accepted only under the segments the handle gives, the handle's labels reversed in full
between the wizard's domain and the temporary marker, since the first label alone is not
unique across domains. The client-metadata route stays the worker's. The engine's fixtures
stay test fixtures; the UI's lookups are real from the first version behind small interfaces.
Failures as § 1 item 13 has them. Rejected: forwarding the OAuth access token; a worker-side
session; a handle sent in the body; the first label as the segment; the DID as the segment.
Data side at roadmap C4.

## 2026-11-07 (sixth) — § 3 item 7: the generation boundary

Item 7 of § 3, the boundary between the UI and the generator, ruled in four parts, one at a
time. How the UI asks: emit with the description and the author, the finished AppSpec being all
the generator receives; the extras stay with the UI. The steps: the dialog's list is the step
list, publish, build, permission, place on the dashboard, deploy, download, listing; the UI
runs the sequence, one call per generator step (publish, build, deploy, listing), each safe to
repeat and taking the AppSpec plus earlier results, the build returning a reference to its
output; permission, placing and download are the UI's own, permission after build because it
needs the metadata document the build writes. Progress and failure: step-level and the UI's;
the UI keeps each step's result, Retry re-calls the failed step; the generator holds no run
state, leaving C12's where-it-runs open. The comparison: a pure function over two AppSpecs from
the generator's code, run by the UI before the confirm; the baseline is the last generated
AppSpec kept as a field of the app's working record with the deployed address and the time.
Rejected: the generator given the snapshot or the engine; the extras as generator options; one
generator call running everything; permission before build; run state in the generator; Retry
starting over; the baseline kept only with the deployed bundle; the comparison as a generator
step. Data side at roadmap C4; the generator's side of the boundary written at C12.

## 2026-11-08 — § 3 item 8: payload validation at the engine boundary

Item 8 of § 3, payload validation at the engine boundary, proposed in five parts and ruled one
at a time after the user questioned each. One validator: a whole-document check holding the
schema's prose rules, hand-written against the schema doc with each rule citing its line, run
on the guard's copy after every answer and before a hand-edited document is swapped in;
dangling references accepted; emit's bar the check plus no holes. Answer checks: the engine's
answer call is untyped and the headless driver once corrupted a session with a malformed JSON
answer; the user noted that in the browser the UI builds the object so a wrong key is a
programming error, and the part was narrowed to checks on values, a non-empty name, a choice
among those offered, an id that exists, with the key check a byproduct that protects the
driver; a test per template that a correct answer forms the right document. Errors as records:
path plus sentence, placed by the UI under a box, in the failure strip or in the advanced
panel's list. The name rule: two names the same after trim, lowercase and dropping all but
letters and digits, since the generator derives one identifier from each; within one kind only;
enum values and input names keep exact distinctness; duplicate adoption refused; the rule
exported as one pure function for the card and the validator. The carried functions: the
duplicate-adoption check stays; the collision resolver keeps its second-to-last-segment
proposal as the card's pre-filled default, as words, and loses its silent renames of other
types; the case helpers become the folding. Rejected: a generated JSON Schema with a library
for the first version; a separate check for the advanced panel; checking in the UI only;
bare-sentence refusals; case or spacing telling names apart; duplicates told apart by id; the
silent renames; dropping the proposal. Data side at roadmap C4.

## 2026-11-08 (later) — § 3 item 9: hosting and the builder's address

Item 9 of § 3, hosting and deployment of the wizard itself, proposed in four parts and ruled as
proposed after the user questioned two. Hosting: nothing new, one Cloudflare worker serving the
files with single-page fallback and its three routes, everything the wizard owns under one
origin, unknown paths falling through to the page's not-found page. The builder's address: one
per open app, `/build/<key>` on the working record's key, `/build` for a person not signed in,
the dashboard at the root with the landing; the signed-in person's record written the moment
the builder opens. The user asked why writing on the first answer would open an empty builder
under a deleted app's key when writing at open would not; the answer, that the choice is really
what a key with no record means, a normal state under the first option and "the app is gone"
under the second, was taken into the ruling. The browser's back: one history entry on opening
the builder, back returning to where it was opened from, nothing inside the builder touching
history, so the browser's back is never the dialog's back; the user asked why a leave guard was
rejected, and the answer was that saving is automatic and § 7 item 1 point 3 and § 1 item 13
already rule it, the old guard having been for a builder that saved on demand. The environment
switch: two modes kept, the three production overrides dropped, every value derived from the
origin, since the metadata document is the worker's own route and page and worker always share
an origin; any deployment self-consistent with no env file. Found and listed at roadmap C12,
not ruled: the strategy's subdomain per free app against § 7 item 5's path under the origin.
Rejected: writing the record on the first answer; the old address per section; a history entry
per question; a leave guard of the wizard's own; the overrides; a staging mode. Data side at
roadmap C4. With item 9 every item of § 3 is ruled and the section is settled.

## 2026-11-09 — § 4 opened; item 2: what the first version leaves out

§ 4 of the UI spec, design decisions, opened at the user's pick over § 5. Its scope list was
amended before any item and accepted as amended: item 2 reworded from parity with the old
builder to what the first version leaves out, since § 2 had ruled what carries of each old
feature and no ruling held any back; item 3 split into fonts, icons, motion and a new point,
whether the first version ships a second theme; item 4 given four named points, keyboard reach
with the two dragging places, screen readers with the diagram, contrast, and the reduced-motion
setting; item 5 narrowed to which browsers and the narrowest width, the sizes being § 7 item
19's. Items 1 and 6 unchanged.

Item 2, ruled as leaned: nothing more waits. The first version is the first public release and
has the whole design settled in §§ 1, 2, 3 and 7, apart from what earlier rulings already held
back. The session laid the design's parts out in two groups. Three cannot work until other
work exists: everything behind Generate and the personal page's panes need the generator and
its deploy service (roadmap C12); the view's rows and columns at three device sizes need the
AppSpec to record them (roadmap C9 and C10); private types need Spaces (roadmap C6). Eight
depend on nothing unbuilt and could have been held: the manual workflow, "Edit as text", the
two tours, the Inlay search, the library and collecting, the public page, the pin switch, and
making an app one's own. The user asked what "nothing more waits" meant; the answer, that
nothing else is pushed to a later version and the cost is that release waits on the generator
and the view layouts, was taken as the ruling. So C12, C9 and C10 are required before release,
because without the generator the builder produces no app and flat views shipped first would
change the saved document's shape right after launch; Spaces is not, § 7 item 12 already
saying what happens without it. The eight parts stay in, their place in the build order left
to § 5 item 5. Rejected: a first version without the generator or with flat views; holding any
of the eight back now. No data side beyond the roadmap marks at C9, C10 and C12.

## 2026-11-09 (second) — § 4 item 3 point 1: fonts

The first point of § 4 item 3, look and feel. The session found three sets of fonts in play.
Every builder mockup draws the wizard's dark screens in the system font stack. The landing and
personal-page mockups draw look A in Newsreader, Inter Tight and IBM Plex Mono, fetched from
Google Fonts; § 7 item 1 chose look A as "light paper, serif and sans" and named no typeface,
so the three were drawn and not ruled. The old builder set Fira Sans for text, fetched from
Google Fonts, and Dirty Ego, a display font served from its own folder, for headings and its
name; neither is in any new drawing. Three questions were put with leans and the user agreed
to all three. The dark screens keep system fonts, being what every ruled builder drawing
shows. The page and the landing take the three drawn typefaces, all free to use and
redistribute. The wizard serves the font files itself, so no third party sees who visits a
person's public page and the page does not depend on another service being reachable.
Rejected: Fira Sans and Dirty Ego back on the dark screens (Dirty Ego's license was not
checked, the font not being kept); fonts fetched from Google Fonts. No data side.

## 2026-11-09 (third) — § 4 item 3 point 2: icons

The session found that no drawing uses an icon set: every symbol on a control is a text
character, × to close or delete, ☰ for the menu, ⋮ and ≡ on handles, ‹ › ← for moving, ✓, ★,
↻, ↗, and a lock emoji for the device-size lock, about fifteen in all; the old builder had no
set either. Three weaknesses of text characters were named: each device draws them in its own
font, the lock emoji differing most; a font lacking one shows an empty box; a screen reader
reads them literally. Three options were put: the characters as drawn; icons from one free
open set copied in as files; icons drawn by hand to match the drawings. The user chose the
second, with Lucide as the set, as leaned: the same look everywhere, color from the theme, a
spoken label on each, at the cost of a small difference from the drawings. Characters inside
a sentence stay text. No data side.

## 2026-11-09 (fourth) — § 4 item 3 point 3: motion

Motion had been ruled in pieces: the changed item sliding into the map (§ 1 item 14), the
answers column animating as it narrows (§ 1 item 4), the tours' scenes playing on arrival and
holding with the forward arrow pulsing (§ 7 item 18), no message that flashes and vanishes
(§ 1 item 21), timings as theme tokens (§ 1 item 20). Missing was a general rule, so that
nobody building a screen invents motion. Proposed in three parts and agreed as proposed. The
uses: a quick fade on appearing, disappearing and hover; a slide or resize when the person's
act moves or adds something; the tours' scene motions as drawn; nothing loops but a waiting
spinner and the tours' pulsing arrow. The speeds: two named tokens, quick and slide, each
look keeping the values its drawings were approved with, 150ms and 320ms in the builder
mockups, 180ms and 500 to 600ms in the page mockups, cheap to change later. Whole screens:
no transition, the old builder's flash between landing and wizard having been left by § 2
item 6. The reduced-motion setting was kept out, being § 4 item 4 point 4's. No data side.

## 2026-11-09 (fifth) — § 4 item 3 point 4: a second theme

The point was added to the scope list at the amendment, § 1 item 20 building the dark theme
as "the first of swappable themes" and saying nothing of a second. Three options were put:
dark only, with the one-file structure still built; dark and light following the device;
dark and light with a switch, which needs somewhere to remember the choice. The last two
share a cost, every screen and state checked again in light colors, the diagram's arrows, the
warning and error marks and the tours among them, none drawn. The user chose dark only, as
leaned, nothing in the design depending on a second theme and one being cheap to add later.
A light theme is held in § 6. The personal page was kept out of the question, its light look
and the person's background being § 7's. With this point every point of item 3 is ruled. No
data side.

## 2026-11-09 (sixth) — § 4 item 4 point 1: reaching everything by keyboard

Keyboard use had been ruled in pieces: an open card holds focus (§ 1 item 5), an item on the
map is selected by click or keyboard (§ 1 item 14), the tours step with the arrow keys (§ 7
item 18), Esc cancels adding a column (§ 1 item 4). The session found five acts designed as
drags with no keyboard route: a component tile moved into a view or reordered there (§ 1
item 16); a new column stretched over rows and the lock band's edges pulled (§ 1 item 4); a
pane moved by its handle and an app brought from the shelf onto the page (§ 7 item 6), the
last with an Add link standing in on a phone (§ 7 item 14). Three options were put:
everything by keyboard, the five drags included; everything except the drags, so a
keyboard-only person builds an app through the dialog and can neither edit a layout by hand
nor arrange their page; nothing beyond what was ruled. The user chose the first, as leaned:
arranging the page is a core act of the public release, the work is confined to five acts,
and a move made with keys is easier for § 5 to test than a drag. Tab reaches every control,
Enter or Space operates it, Esc closes or cancels, a visible outline marks focus, and each
drag takes the usual equivalent, Enter to pick up, arrow keys to move, Enter to drop, Esc to
put back. The wizard defines no shortcuts of its own. No data side.

## 2026-11-09 (seventh) — § 4 item 4 point 2: screen readers, the diagram included

Two parts. For every screen the session proposed the usual practice and the user agreed:
the browser's own buttons, links and form fields, each labeled; headings and named regions;
a modal, a first-time notice and an open card take focus and give it back; hover text also
shown on focus and read out; whatever changes without the person moving to it is spoken, an
item added to the map, a banner, a failure inside a card, a change of the header mark, a
tour step's sentence; icons already carry spoken labels (§ 4 item 3 point 2). The question
was the diagram, whose meaning is in its arrows and lines, which a screen reader cannot
read. Three options were put: the diagram reads itself, each item speaking its name, kind
and connections as sentences and a view slot its row and column, the arrows and lines
hidden; a separate text outline beside a hidden diagram; the diagram hidden with "Edit as
text" (§ 1 item 8) as the only route. The user chose the first, as leaned: point 1 already
makes every item a keyboard stop, so the added work is one sentence per item and there is no
second view to keep in step. The user also agreed the assumption that what a generated app
says to a screen reader inside a pane of the personal page is the generator's (roadmap
C12), not this point's. No data side.

## 2026-11-09 (eighth) — § 4 item 4 point 3: contrast in the dark theme

The session measured the reference mockup's tokens (§ 1 item 20) against WCAG 2.2 level AA.
Every text color passed on every background but the faintest gray on the lightest surface,
at 4.39; the accent, warning, error and arrow colors and the accent focus outline passed;
the two borders, white at 8% and 20%, stood at 1.2 and 1.9 against the 3 asked of a
control's edge; the regions muted while a card is open fell to about 3 and 2; the wide
arrows at rest to about 2.5. Three options were put: AA throughout with the tokens changed
where they fall short and the mockups updated; AA for text only; as drawn with no bar
named. The user chose the first, as leaned: three token values, the look barely moving, and
a number for § 5 to test against. The values: `--color-text-3` from `#8585a0` to `#9090aa`;
`--color-border-2` from white at 20% to 40%, the edge wherever an edge is all that marks a
control; the wide arrows' resting opacity from 0.55 to 0.7. The muted regions were left as
drawn, counted as disabled since the card holds focus (§ 1 item 5). The six builder mockups
that carry the tokens were updated the same day. No data side.

## 2026-11-09 (ninth) — § 4 item 4 point 4: reduced motion

A device's setting asking for less motion, read through `prefers-reduced-motion`, against
the three uses and two loops § 4 item 3 point 3 rules. Three options were put: honored
throughout, the fades kept as a change of opacity, slides and resizes turned into fades of
the same length, the tours' three moving scenes fading to their end state, the forward
arrow still, the spinner kept turning as the one sign of waiting; the two timing tokens set
to zero with the tours as drawn; the setting ignored. The user chose the first, as leaned:
one rule in the theme file covers the first two uses, the tours already have their end
states, and nothing the person needs to see is lost. No switch of the wizard's own, in line
with item 3 point 4's no chooser. With this point every point of item 4 is ruled. No data
side.

## 2026-11-10 — § 4 item 5: browser support and the narrowest width

Which browsers the first version targets and how narrow a screen it supports. Nothing in the
design asks for a browser feature of the last two years; the old builder named no target;
the new wizard is a Vite build (§ 3 item 9), whose default target is the Baseline "widely
available" set, the web features every major browser has had for thirty months; the phone
drawings are 360px to 375px wide and none is narrower. Three options were put: the current
and previous major version of Chrome, Edge, Firefox and Safari, Safari on iOS and Chrome on
Android included, with the Vite default as the feature bar and 360px the narrowest width
tested, the page below it free to scroll sideways but not to lose a control; the current
major version only, any shipped feature, 360px; every browser of the last four years and
320px. The user chose the first, as leaned: the build tool already enforces the feature bar,
the list is what the people the wizard is for use, and 360px is what every phone drawing was
approved at. No data side.

## 2026-11-10 (later) — § 4 item 6: the dividing line for the pipeline

The UI is to be built one task at a time by a worker reading the spec and the mockups, and
the spec cannot settle every detail; the task rules said only that product judgment stops a
task. Two lists were put and accepted as put. Decided alone: what a person using the wizard
cannot see, the names of files, functions and CSS classes, how code is laid out inside the
task's Scope, how tests are built. Always stopped on and queued: a control, screen, step or
behavior the spec does not have; the spec and a mockup disagreeing; a new dependency;
anything touching the engine, the AppSpec or saved data; falling short of a ruled bar
(motion, accessibility, browsers and width). For the small visible gaps between them, a
hover note's wording nobody wrote, spacing no mockup shows, a minor empty or loading state
never drawn, three options were put: stop on every one; fill it from the nearest ruled
example, carry on, and list each choice for the user to see at merge, none blocking the
task; fill it silently. The user chose the second, as leaned: the choices are cheap to
change afterwards and every one is still seen. It needs a third kind of note in
`notes/task-format.md`, beside _task defect_ and _needs a ruling_, a process change made on
a branch before the first UI task runs; not yet made. With this item every item of § 4 is
ruled and the section is `settled`. No data side.

## 2026-11-10 (third) — § 5 opened; its scope list amended

§ 5 of the UI spec, the build process, opened. Its scope list of seven items, accepted
2026-09-19 "to be amended when the topic starts", was read against everything ruled since
and amended, the user accepting it the same day. Widened: item 1, where the code lives, with
where the old builder's carried code and tests sit (§ 2 items 7 and 10); item 2, how a UI
task is tested, with which browsers the tests run in, how § 4 item 4's accessibility rulings
are checked mechanically and which widths are tested; what "done" means, with when and how
the user looks at the running result; the order, whose example named the gallery and the
accordion, one reshaped and one rejected, and which now covers the personal page and the two
pieces § 4 item 2 requires before release. Added: what a build step is and how the UI is
divided into them, by screen or by path, placed third since "done", the first and the order
wait on it; the network in tests; engine and document catch-up, with the two jobs § 3 items
3 and 8 left to the build; how code carried from the old builder comes in. The user asked
what a "slice" was, the spec never having said; the word is replaced by "build step"
throughout § 5. The old item 5, the order, is now item 6, and § 4 item 2's pointer to it
follows; earlier entries of this log keep the old number. No item ruled yet. No data side.

## 2026-11-11 — § 5 item 1: where the code lives

Where the browser UI's code goes. The engine is one small TypeScript package in
`../appspec-wizard`, with its tests, its replay suite and the headless driver. Three options
were put: the same repo and the same package, the UI in a folder of its own and the worker
in another; the same repo as two packages, the UI depending on the engine; a repo of its
own. The user chose the first, as leaned, with the rule the session added: engine code never
imports from the UI's folder, checked mechanically, so the engine still runs without a
browser. That is the wall two packages would give, without the setup, and a ruling touching
both sides stays one task. Two points went with it. The task pipeline's worktree and
pre-merge scripts already take a repo path and are used so for engine work; they apply as
they are. The code and tests carried from the old builder (§ 2 items 7 and 10) sit in the
UI's folder beside the code that uses them, the worker's in the worker's folder, the names
of folders and files being the worker's to choose under § 4 item 6 point 1. No data side.

## 2026-11-11 (later) — § 5 item 2: how a UI task is tested without a human

How the reviewer gets something mechanical to apply to a UI task. Put in five points with a
lean at each; the user accepted all five as written. First, the test-writer writes Playwright
tests from the task's Done check before the worker starts, driving the running UI in a real
browser; logic with no screen, the carried sign-in and saving code among it, gets unit tests
as the engine has. Second, a test checks what is on the page, finding each control as a
screen reader does, by role and label, which checks the labels as it goes; comparing a
screenshot against a stored one was rejected, since it fails on a pixel and a person must
approve each new one. Third, Playwright's three engines, Chromium, Firefox and WebKit, stand
for § 4 item 5's four browsers; the worker runs Chromium while it works and the reviewer
requires a pass in all three before `done`; real phones are not machine-tested, WebKit and
Chromium at phone size standing in. Fourth, § 4 item 4's accessibility rulings: every control
a task adds has a test that operates it by keys alone; the axe scanner, one test-only
dependency, runs on every screen state the tests reach and must report nothing, covering
labels and contrast; tests check the exact sentence each item of the diagram speaks; the
tests run once more with reduced motion on and check each thing reaches its end state.
Fifth, tests run at 360px and 1440px, with 1023px and 1024px tested once, in the task that
builds the switch between the phone and desktop layouts, and at 360px every test also checks
the page does not scroll sideways. Follows from it, not yet made: the test-writer and
reviewer agents' instructions say nothing of UI tasks, a process change made on a branch
before the first UI task runs. No data side.

## 2026-11-11 (third) — § 5 item 3: what a build step is

How the UI is cut into pieces of work, each piece one or more tasks. Three options were put:
by screen, each build step finishing one whole screen or region, every control and state of
it; by path, each one route a person takes through several screens, working end to end, the
screens holding only what the route needs; and path first, then screens. The user chose the
third, as leaned. A few path steps build the builder's spine: typing the opening sentence,
answering a question card and seeing the map change. After that each step adds one screen,
region or kind of control to a UI that already runs. The reasons: the first steps prove the
engine and UI work together (§ 3) while little is built on them; every later step has a
running UI for its tests to drive (§ 5 item 2) and for the user to look at; and screens
with one state, the landing tour and the public page among them, are whole steps as they
stand. By screen throughout was rejected because nothing works end to end until several
screens are done, so a mistake in how the engine and UI connect shows late; by path
throughout because every screen is revisited many times and none is finished until late.
Which paths, the first step and the order after it are items 5 and 6, not ruled here. No
data side.

## 2026-11-11 (fourth) — § 5 item 4: what "done" means for a build step

A build step is one or more tasks, and the task rules already say when a task is `done`: the
reviewer's check and the trial merge pass. Three points were put on top of that with a lean
at each; the user accepted all three as written. First, the reviewer's check for a UI task
is one command that must pass, running the task's own browser tests in all three browsers
(§ 5 item 2), every earlier UI test so no earlier step is broken, the type check, the
engine's tests and the replay suite, and the check that engine code never imports from the
UI's folder (§ 5 item 1). Second, a build step is done when all its tasks are `done` and the
user has looked at the running result. After one of the path steps that build the spine
(§ 5 item 3) the next step waits for that look, a mistake there being built on by everything
after; after a later step the next may start without it. What the user finds wrong becomes
a new task or a question to rule on, never a reopening of a `done` task. A task with a
_visible choice_ line is still merged by the user, as § 4 item 6 ruled. Third, one command
in `../appspec-wizard` starts the UI on the user's machine and prints an address to open in
a browser, the same on main and in a task's worktree, for a branch awaiting their merge;
when a step's last task is `done` the reviewer writes a few lines for the user, what is new,
how to reach it and what to try. Whether sign-in and saving are real or stand-ins during
the look is left to § 5 item 9. Follows from it, not yet made, with § 5 item 2's: the
reviewer agent's instructions gain the one command and the few lines for the user, a process
change made on a branch before the first UI task runs. No data side.

## 2026-11-11 (fifth) — § 5 item 12 added: the pipeline's rules for UI tasks

Items 2 and 4 of § 5 each left a change owed to the process files: the test-writer's
instructions say nothing of browser tests, the worker's nothing of its Chromium run, the
reviewer's nothing of the one command or the few lines it writes for the user, and the Done
check paragraph of `notes/task-format.md` names engine and prose work only. The user asked
that this be settled or made an item before moving on. It is made item 12 of § 5's scope
list, not settled now: it is a process change on a branch, the commands it names do not
exist until the first build step's setup is ruled (item 5), and items 8 and 9 may add to it.
No data side.

## 2026-11-11 (sixth) — § 5 item 5: the first build step

Which piece of the UI is built first and how it is known to be finished. Put in three points
with a lean at each; the user accepted all three as written. First, setup is the step's
first task: the UI's folder and an empty page in the theme, the command that runs the UI on
the user's machine, the one command that runs every check (§ 5 item 4), the browser tests'
setup in three browsers with the scanner (§ 5 item 2), and the check that engine code never
imports from the UI (§ 5 item 1); done when the check command passes with one test that the
page loads. Second, the first path: the page opens straight on the workspace with the dialog
card, run by the real engine in the browser, with no landing tour, sign-in or saving. The
person answers the engine's first three questions as they stand today, T0, T1 and T2: how
central repo data is to the app, a choice from a list; what kind of app it is and its name,
a choice and one line of text; what the app should do, a sentence of free text. The path
ends when that sentence shows as an answer card in the left box. It builds the card, those
two controls, Next and the left box, and leaves out Back, Skip for now, pause, the diagram's
contents and the phone layout; at 360px the tests check only that the path can be finished
and the page does not scroll sideways. Third, the done check: a browser test walks the path
by keys alone in all three browsers and at both widths, and checks that the answer card
shows the typed sentence, the scanner reports nothing at each state, the reduced-motion run
reaches the same end, and the document the engine holds at the end equals what the same
three answers give through the headless driver, which shows the UI and engine are joined
correctly. Then the user looks, and the next step waits for that look. Two things were said
with the question and stand: the engine was not checked against § 3's rulings on what it
gives the UI, which it lags by design, so a piece this path needs and the engine lacks
becomes a task ahead of it, § 5 item 10 deciding the general order; and the real engine is
ruled for this path only, § 5 item 8 deciding the rule for tests generally. No data side.

## 2026-11-11 (seventh) — § 5 item 6: the order of build steps after the first

In what order the rest of the UI is built, and where the two pieces § 4 item 2 requires
before release fall. Put in three points with a lean at each; the user accepted all three.
First, six stages in order: the rest of the builder's question path, more path steps
extending the first until an app is described from start to finish by answering questions,
ending on the finished card with the diagram filling in along the way; the builder's other
parts, one per step, Back, Skip for now and pause, changing and deleting, the manual
workflow, the incomplete list, "Edit as text", export and open a file, the phone layout,
errors and notices; sign-in and saving to a person's repo; everything behind the Generate
button; the personal page of § 7; and last the two tours and the landing, because they show
the finished screens. Second, the two required pieces, both still `idea` on the roadmap with
no settled design. The view's tree of rows and columns with its three device sizes (C9 and
C10) is specified with the user and built into the schema and engine during the first
stage, before the step that draws the view. The generator and its deploy service (C12) is
specified with the user starting when § 5 settles and built alongside the first three
stages, being the largest unknown, with the Generate stage and the personal page unable to
start without it. Third, the stage order is fixed by this ruling and the steps inside a
stage are ordered when that stage's tasks are drafted, which the user sees when marking them
ready; after the first stage's path steps, steps whose scopes do not overlap may run side by
side, as the task rules already allow. Said with the question and not ruled: the third
stage assumes sign-in and saving arrive there, which § 5 item 11 may move, and whether the
engine's catch-up with § 3 comes before or alongside is § 5 item 10. Propagated: a line
saying when at roadmap C9, C10 and C12. No data side.

## 2026-11-11 (eighth) — § 5 item 7: how the mockups relate to the code

What a worker building a screen does with the mockup of it. The mockups are single-file
pages, each with markup, CSS and a hand-written script that fakes the behavior, a knobs
bar for switching states among it; the builder mockups checked (`ui-04`, `ui-09`, `ui-24`)
carry no accessibility attributes. Already ruled and limiting the answer: the theme file is
written fresh from `ui-04`'s token block (§ 2 item 8); class names are the worker's
(§ 4 item 6 point 1); tests find each control by role and label (§ 5 item 2 point 2); the
spec and a mockup disagreeing stops the worker (§ 4 item 6 point 2). Put as three options
with a lean and two smaller points with a lean each; the user accepted the lean on all
three. First, the worker writes the markup fresh, built for keys and a screen reader, and
takes the sizes, spacing and layout rules from the CSS of the mockup Appendix B names as
current, each raw value replaced by a theme token; the script and the knobs bar are never
copied. The look the user ruled as drawn is in the CSS, and the markup and script are the
parts the tests and the engine make different anyway. Rejected: reference only, the worker
matching by eye, where spacing and sizes drift from what was ruled; the mockup's markup and
CSS as the starting point, where labels, roles and key order all need reworking and each
file's copy of the styles has to be merged. Second, nothing mechanical checks a built
screen against its mockup, compared screenshots having been rejected at § 5 item 2; the
user's look at each build step (§ 5 item 4) is the check, and the reviewer's lines for the
user name the mockup and the place on it to compare against. Third, after a screen is
built a new look is still drawn in a mockup and ruled there first, the code following; a
mockup is not updated for the small visible choices a worker lists. Propagated: § 5
item 12, the pipeline's rules for UI tasks, now draws on item 7 as well, for what the
worker takes from a mockup and for the mockup named in the reviewer's lines. No data side.

## 2026-11-11 (ninth) — § 5 item 8: running the engine in tests

Whether a browser test drives the UI over the real engine or a stand-in. A test of a later
screen needs the builder at a particular moment: a test of deleting a data type in the
grocery list app needs the requirements, a data type and a component already there. Three
facts limited the answer: § 5 item 5 ruled the real engine for the first path only; the
engine runs in the browser in the UI's memory (§ 3 item 1), never calls the network (§ 3
item 6) and uses neither the clock nor random numbers, so the same answers always give the
same result; and it saves and loads its whole state as a plain file (§ 3 item 2). Put as
three options with a lean and one exception; the user accepted the lean and the exception.
Every browser test runs the real engine. A path step's tests answer the questions through
the UI from the opening sentence, as the first step's do. Every other test loads a saved
state and goes on from there; a saved state is made by running a list of answers through
the real engine, never written by hand, so it is remade when the engine changes. The
exception: an engine failure, the case of § 1 item 13, cannot be produced on demand by a
working engine, so for those tests only the test makes the engine throw. Rejected: the
real engine always from the start, where tests of late screens are long and slow and one
early change breaks all of them; a stand-in engine handing the UI made-up questions and
state, which can drift from the real one so that a test passes on a UI that does not work,
and which has to be kept up as the engine changes. Propagated: § 5 item 12, the pipeline's
rules for UI tasks, now draws on item 8 as well, for the saved states the test-writer's
tests start from. No data side.

## 2026-11-11 (tenth) — § 5 item 9: the network in tests

What answers each of the UI's network calls during a test, and, left here by § 5 item 4,
whether sign-in and saving are real when the user looks at a build step. A browser test of
the lexicon search card that reached the real Lexicon Garden would fail whenever that
service was slow, down or had new entries; the same holds for sign-in at the person's
server, saving to their repo, the Inlay search, a component's definition and publishing
through the worker. One ruling bore on it, § 3 item 6: "The UI's lookups are real from the
first version, each behind a small interface so its tests can substitute fixtures." It
applies as written to unit tests; it does not say how a browser test substitutes, nor
anything of sign-in and saving. Put as four points with a lean at each; the user asked for
the third in simpler words, then accepted all four. First, lookups: the UI's real code
runs and the browser test catches each outgoing request and answers it with a stored
response, recorded once from the real service and kept as a file, which tests the real
fetching and reading code and needs no test mode in the app; swapping a stand-in at the
interface stays the unit tests' way, as the carried ones do it. Second, sign-in and
saving: sign-in sends the person to their own server and back with signed tokens and
cannot be answered at the browser's edge, so the stand-in is the connection sign-in
produces; a test starts signed in as a made-up person and saves go to a pretend repo held
in memory, so saving and reopening can be tested, and the return from sign-in keeps its
carried unit tests. A real throwaway server on the test machine was the alternative, a new
dependency and untried; it is held for if the stand-in proves too thin, not rejected.
Third, a lookup's failure is the test answering the caught request with an error, the
network gone is the test tool's offline switch, and publishing is tested in two halves:
the browser's request caught and answered like a lookup's, and the worker's check of who
is calling given unit tests in the worker's folder with no browser, so no test publishes
anything. Fourth, during the user's look everything is real, the lookups and, from the
stage that brings them, sign-in and saving against a real account from the user's machine,
which the old builder's sign-in already supports from a local address; a test account is
suggested since saves write to its repo. Not covered: the generator and its deploy
service, undesigned (roadmap C12). Propagated: § 5 item 4 point 3 now states that sign-in
and saving are real during the look; § 5 item 12 draws on item 9 for the stored responses.
No data side.

## 2026-11-11 (eleventh) — § 5 item 10: engine and document catch-up

When the engine, the flow document and the schema catch up with § 3's rulings, which were
recorded in the UI spec only and are listed under seven § 3 items at roadmap C4. One
earlier ruling bore on it, § 5 item 5: "a piece it lacks becomes a task ahead of the path".
It applies as written to the first path; it does not say the order generally. Put as three
points with a lean at each; the user asked for the second in simpler words, then accepted
all three. First, when: split. Before the first path, the two pieces that change what the
UI gets back on every answer, § 3 item 8's whole-document validator, per-template answer
checks, refusals as records and name rule, and § 3 item 2's holes as records, since a first
path built on the old shapes would be reworked. Every other piece is a task just ahead of
the build step that first uses it: § 3 item 3's document door, deletion and forgetting rule
ahead of changing and deleting; § 3 item 5's saved record shape and version number ahead of
the first step that saves or exports; § 3 item 6's composite definition in the answer ahead
of the path step that reaches that question; § 3 item 7's description at emit and
generate-time fields ahead of the Generate stage; § 3 item 9's routes and environment
switch ahead of the stage that brings sign-in and saving. Rejected: everything first, which
delays the first proof that engine and UI work together and builds pieces before a screen
shows whether their shape is right; everything alongside, where the first path is built on
shapes about to change. Second, the documents come first: each piece is two tasks, a prose
task in this repo bringing the flow document and the schema up to § 3's ruling, then the
engine task written from them, because the engine was built from those two documents and
§ 3 item 8 has the validator cite the schema line each rule enforces; two tasks and not
one because the documents and the code are in different repos. Rejected: code first with
the documents filled in after. Third, the two jobs § 3 left to the build: which ledger
entries each kind of edit clears is a table drafted in the task that builds the forgetting
rule, which the user sees and may change when marking the task ready; the test per
template that a correctly entered answer forms the right document is one unit test per
template, in the task that adds the answer checks and part of its done check. Said with
the question and standing: the engine's code was not checked against roadmap C4's list.
Propagated: the order at the head of roadmap C4's list; § 5 items 5 and 6 lose their
pointers to an open item 10. Data side: the order is the ruling; the list itself is
unchanged.

## 2026-11-11 (twelfth) — § 5 item 11: how code carried from the old builder comes in

How the code § 2 ruled kept gets into the new builder: the sign-in client with its
environment switch and scopes, the record service, the lexicon statistics lookup, the
lexicon publishing call, the Inlay lookup, the name-collision functions with the case
helpers, the worker, the tooling, and the tests that follow them, seven files under § 2
items 10 and 12 (the question said nine, a miscount). Most pieces change on the way in:
fixes for the engine's stricter compiler setting (§ 2 item 7) and the rework § 2 ruled for
the piece. Put as three points with a lean at each; the user accepted all three. First, a
task of its own for each piece, which copies the file and its tests, makes the ruled
changes, and is done when those tests pass, giving the reviewer a clear check and keeping
the screen's task about the screen. Rejected: inside the screen's task, one task mixing
copying, rework and new screen work, where a failure is harder to place. Second, when:
just ahead of the build step that first uses the piece, as § 5 item 10 ruled for the
engine's catch-up, so the Inlay lookup comes in ahead of the path step that asks about
components, and the sign-in client and the record service ahead of stage three, which
leaves § 5 item 6's order standing. Rejected: everything at the start, code sitting unused
whose ruled rework may change before it is needed. Third, two pieces already have a home
and keep it: the tooling comes in with the setup task (§ 5 item 5 point 1), and the
name-collision functions and case helpers inside the engine task for the name rule (§ 3
item 8), which reworks them. Propagated: § 5 item 6 loses its note that item 11 might move
sign-in and saving. No data side.

## 2026-11-11 (thirteenth) — § 5 item 12: the pipeline's rules for UI tasks

What `notes/task-format.md` and the pipeline agents' instructions must say before the first
UI task runs. Most of it copies earlier rulings into those files: a third kind of Done
check, UI work, passed by the one check command (§ 5 item 4); the test-writer's browser
tests (§ 5 item 2), the real engine and saved states (§ 5 item 8) and the stored responses
and stand-in connection (§ 5 item 9); the worker's Chromium run and what it takes from a
mockup (§ 5 item 7); the reviewer's one command in three browsers and its few lines for the
user. Five things were new, put with a lean at each; the user accepted all five. First, the
test-writer makes the saved states and records the stored responses, since they are test
inputs; recording is the one time an agent calls the real lexicon and Inlay services.
Rejected: the worker, which would build the inputs of its own tests. Second, a label
neither the spec nor a mockup gives: the test-writer writes its tests before the screen
exists and finds controls by label, and the worker may not change a test, so the
test-writer picks the label from the nearest ruled example and lists it as a _visible
choice_ line (§ 4 item 6 point 3). Rejected: stopping and sending the task back, stricter
but stopping often. Third, the reviewer's lines go in a "To look at" section of
`tasks/README.md`, beside _Needs your eye_; the user deletes an entry after looking, and no
task of the next build step starts while a path step's entry stands, which is how § 5
item 4 point 2's wait is kept. Rejected: no new section, the user holding back `ready`
until they have looked. Fourth, no new field in the task file: the Serves line names the
build step, whether it is a path step and whether the task is its last; the Work field
names the mockup and the saved state. Fifth, the task-preparer's instructions change too,
since it drafts the tasks; the item as written named the task format and three agents, and
its scope-list line now names four. Not yet made: the edits themselves, a process change on
a branch that the user merges. No data side.

## 2026-11-11 (fourteenth) — § 5 settled

With item 12 every item of § 5 of the UI spec, the build process, is ruled, and the user
says the section is settled. Still to come from it: item 12's edits to the task format, the
task index and the four agents' instructions, on a branch the user merges before the first
UI task runs. With § 5 settled the generator and its deploy service (roadmap C12) is next
specified with the user (§ 5 item 6 point 2). No data side.

## 2026-11-12 — § 6 scope list accepted: nothing in the spec stays unruled

The user picked the spec's open parts, § 6 and Appendices A and B, over roadmap C12 and
drafting the first tasks, and § 6 first. The user's strategy for it: every point held in § 6,
and every point the spec elsewhere calls assumed or unruled, either has a ruling or gets one,
"not in the first version" being a ruling; nothing stays in § 6 unruled and nothing stays
unresolved anywhere else in the spec. The spec was swept and a scope list of twenty-five items
written into § 6, which the user accepted as drafted: the nine entries § 6 holds (items 1 to
9); three points called unruled where they stand (10 to 12); seven assumed and not ruled (13
to 19); five assumed about the server and not verified (20 to 24); and one question over
eight points already ruled out of the first version in their own sections, whether § 6 lists
them too (25). Added to § 6's entries on the way, each already pointed at § 6 from § 3 item 2
or the roadmap and none a new ruling: a history of a session; how a saved history would be
stored, on the undo entry; why "most collected first" waits, on the library-orders entry. No
item ruled yet. No data side.

## 2026-11-13 — § 6 item 1 ruled: no default view

The question, open since 2026-09-15 and held in § 6 of the UI spec since 2026-09-16: whether a
new project starts with one view already made, so the Views column is never empty. The user
ruled no. A new project starts with no view; the first is made when the dialog reaches views
or the person adds one by hand, and until then Views shows its dashed note, which was ruled to
stay either way. The option not taken: one blank view made with every project, which would
have needed a name for it and a ruling on whether a still-blank one counts as unfinished at
Generate. Written into § 6's entry and scope list and into § 1 item 4. No data side: the
AppSpec of a new project already holds no view. No mockup changed.

## 2026-11-13 (second) — § 6 item 2 ruled: undo not in the first version, no later shape chosen

The question, held in § 6 of the UI spec since 2026-09-24: whether a version after the first
adds an undo. That the first version has none was already ruled (§ 1 item 19). The user ruled
"not in the first version" as the whole answer: no shape is chosen for a later one. The two
shapes discussed stay on record in § 6, neither chosen and neither rejected: an "Undo" offered
for a few seconds after a delete; a full undo and redo of every change, which would put the
delete confirmation in question. Written into § 6's entry and scope list and into § 1 item 19.
No data side. No mockup changed.

## 2026-11-13 (third) — § 6 item 3 ruled: no history of a session in the first version

The question, held in § 6 of the UI spec since 2026-11-07: whether the builder keeps a record
of what a person did in a session, beyond what the Back button needs. The user ruled not in
the first version. The Back stack holds only what Back needs, in memory. The two uses
discussed for a later history stay on record in § 6: an activity log the person can read, and
a record to attach to a bug report. Written into § 6's entry and scope list and into § 3
item 2. No data side. No mockup changed.

## 2026-11-13 (fourth) — § 6 item 4 confirmed: a pane as one view of an app stays out of the first version

§ 6 of the UI spec held this as a question, whether a dashboard pane can show one view of an
app rather than the whole app, though § 7 item 3 point 4 had ruled it on 2026-10-07: yes, but
not in the first version, which places whole apps only. The user confirmed that ruling stands
as written. § 6's entry is reworded from the question to the ruling; § 7 is unchanged. It
still waits on roadmap C9. No data side. No mockup changed.

## 2026-11-13 (fifth) — § 6 item 5 confirmed: no collecting from a link in the first version

§ 6 of the UI spec held this as a question, whether an app can be collected from a link,
though § 7 item 8 had ruled it on 2026-10-10: not in the first version, and not ruled out.
The user confirmed that ruling stands as written. On record with it, unchanged: the shape
discussed for later, a link pasted into the library while arranging, inside the wizard and
after sign-in; and the shape not wanted, a link outside the wizard that opens it and offers
to collect. § 6's entry is reworded from the question to the ruling; § 7 is unchanged. No
data side. No mockup changed.

## 2026-11-13 (sixth) — § 6 item 6 confirmed: the library is newest first only in the first version

§ 6 of the UI spec held this as a question, whether the library gains other orders, though
§ 7 item 17 point 2 had ruled it on 2026-10-16: newest listed first, one order, no sort
control in the first version. The user confirmed that ruling stands as written. On record
with it, unchanged and neither chosen: most collected first, which needs a count of
collections the library does not keep; a sort control for the person's own choice. § 6's
entry is reworded from the question to the ruling; § 7 is unchanged. No data side. No mockup
changed.

## 2026-11-13 (seventh) — § 6 item 7 confirmed: no categories in the library in the first version

§ 6 of the UI spec held this as a question, whether the library gains categories, though § 7
item 17 point 3 had ruled it on 2026-10-16: none in the first version, so nobody assigns
them. The user confirmed that ruling stands as written. On record with it, unchanged: the
time to revisit, once the list outgrows scrolling and search; the shape discussed for later,
the wizard deriving categories from the record kinds the AppSpec names; and the two shapes
rejected for the first version, a fixed set the author picks from and the wizard assigning
them from the start. § 6's entry is reworded from the question to the ruling; § 7 is
unchanged. No data side. No mockup changed.

## 2026-11-13 (eighth) — § 6 item 8 confirmed: no uploaded image for a library listing in the first version

§ 6 of the UI spec held this as a question, whether an author can provide their own image
for the library, though § 7 item 17 point 1 had ruled it on 2026-10-27: the picture is one of
three chosen at each Generate, none, the wizard's render with no data, or one with the
author's data, and an upload is rejected for the first version since it adds a step and a
moderation question. The user confirmed that ruling stands as written. § 6's entry is
reworded from the question to the ruling; § 7 is unchanged. No data side. No mockup changed.

## 2026-11-13 (ninth) — The generate dialog's ticks: where each starts, and a listed app generated again

Found while confirming § 6 item 8: § 7 item 17 of the UI spec, `big-picture.md` § 4.9 and the
strategy notes all called "whether listing defaults to on or off" open, and no later ruling
had closed it; nor did any text say where the dialog's other two ticks start. The user chose
to rule it at once rather than add it to § 6's scope list.

Ruled, for apps: "List in the library" starts off; deploy starts on; the download starts off.

A listed app generated again. The options the user set out: the tick starting on for a listed
app and off for an unlisted one; the question asked again as "keep listed in the library",
starting on; a warning that leaving it unticked removes the listing. Ruled, the second: for
an app already listed the tick reads "Keep listed in the library" and starts on. Unticking it
removes the listing at that Generate, the first way of taking a listing down the spec has had,
and the dialog's list of what will happen says so. The warning was not taken since it makes
removal the default.

The picture under a kept listing. The 2026-10-27 ruling has a picture with the author's data
taken only when chosen again, so the choice could not start there, and starting on the
wizard's picture would swap an author's picture for the empty one. Ruled: a fourth option,
"keep the current picture", which leaves the listing's picture as it is. Recorded as selected
at the start, which the user did not say in so many words; it is what the option was offered
for.

Not ruled: where listing starts for components (`big-picture.md` § 4.9's "per artifact
type"). Written into § 1 item 11, § 7 item 17 and its point 1, and `big-picture.md` § 4.9.
Data side: roadmap C11's list, the listing's entry. Not drawn: the dialog for a listed app
generated again; `ui-22` scene 4 shows a first listing and is unchanged.

## 2026-11-13 (tenth) — § 6 item 9 confirmed: dark only in the first version

§ 6 of the UI spec held this as a question, whether the wizard's own screens gain a light
theme, though § 4 item 3 point 4 had ruled it on 2026-11-09: the dark theme alone in the
first version, with no chooser and no following of the device's setting. The user confirmed
that ruling stands as written. On record with it, unchanged and neither chosen for later:
light and dark following the device; a switch in the wizard. § 6's entry is reworded from the
question to the ruling; § 4 is unchanged. With it the nine entries § 6 held are all ruled or
confirmed. No data side. No mockup changed.

## 2026-11-14 — § 6 item 10 ruled: the page also answers at the DID

§ 7 item 4 point 1 of the UI spec put a person's public page under their handle,
`starting.place/@maya.bsky.social`, keyed by the DID with the handle looked up each time, and
left unruled whether the wizard also answers at the DID. Three options were put: the handle's
address alone; the DID's address answering quietly; the DID's address answering and offered by
a "copy permanent link" on the page. The user ruled the second: `starting.place/@did:plc:…`
redirects to the address under the person's current handle, and nothing in the wizard shows or
offers the DID's address in the first version. Noted with it: a link written with the DID
survives a handle change, while a link already written with an old handle breaks either way.
The reasons given: the page is already keyed by the DID, so the cost is small; a generated
app's address already takes a handle or a DID (§ 7 item 5 point 1); and a "copy permanent
link" can come later with no new address. Not ruled: what the DID's address shows when no
public page is there. Written into § 7 item 4 point 1 and item 4's last line; § 6 item 10 is
reworded from the question to the ruling. No data side: no field in the schema or a lexicon.
No mockup changed; the DID's address is not drawn.

## 2026-11-15 — The strategy's address for a deployed app agrees with the UI spec

Two addresses stood for a free deployed app. The strategy (2026-05-13) put it at a subdomain,
`<app>.<name>.starting.place`, `<name>` being the name a person claims with the wizard. § 7
item 5 point 1 of the UI spec (2026-10-26) put it at a path under the wizard's own address,
`starting.place/apps/{handle}/{app}`, the author's handle then the app's name. § 3 item 9
found the disagreement on 2026-11-08 and listed it at roadmap C12. The user ruled the path:
the strategy is changed to agree. Written into the strategy's deploy offering and identity
model (`app-wizard-positioning.md`, `thread-queue.md`), `notes/big-picture.md` § 3 and § 4.10,
roadmap C12, and § 3 item 9 and § 7 item 5 point 1 of the UI spec. Hosting no longer uses the
claimed name; the claim keeps the lexicon prefix. Left as they stood, not ruled: the paid
tier's `<app>.<their-domain>.com`; each deployed app's own atproto handle,
`<app>.<name>.starting.place`, which is a handle and not an address; and the claimed name in
the lexicon prefix, where § 3 item 6 uses the whole handle. No mockup changed.

## 2026-11-15 (second) — § 6 item 10 amended: what a handle change does to the addresses

Revisited at the user's request of 2026-11-14. A person's public page is at
`starting.place/@maya.bsky.social` and a deployed app at
`starting.place/apps/maya.bsky.social/favorite-bands`. When the handle changes, both move, and
a link written with the old handle shows the not-found page, or the page of whoever takes the
handle next. Three questions were put. The page's address: the handle's, as ruled 2026-10-07;
rejected, the DID's address as the page's own with the handle's redirecting to it, permanent
but unreadable and no help to a link typed by hand. A link with the old handle: the wizard
does nothing. The user first took the recommended option, the wizard remembering a person's
last handle and redirecting its address while no one else holds it, and withdrew it the same
day on learning its cost: the wizard's server keeps nothing about people and does not answer
page addresses (§ 3 items 6 and 9), so the redirect needs a store and a route § 3 does not
have. Also rejected, the "copy permanent link" rejected 2026-11-14. A deployed app: its
address follows the handle, and a link with the old handle is left broken as the page's is;
rejected, the address staying where the app was deployed, and the DID in the address. Known
cost, accepted: a deployed app's permission file is at the app's address (§ 7 item 9 point 1),
so after a handle change each person using the deployed app signs in and approves it once
more; a file at an address that does not move would spare that and is not ruled. Written into
§ 7 item 4 point 1, item 5 point 1, item 9 point 1, and § 6 item 10. No data side. No mockup
changed.

## 2026-11-16 — § 6 item 11 ruled: both pages lay out their panes with the rows and columns of a view

A person's page has two sides, the dashboard and the public page, each showing working apps
side by side in panes. The order on the dashboard was ruled 2026-10-07 (the person sets it by
arranging; a new app goes last) and the phone's one column 2026-10-14; how wide and tall a
pane is on a desktop, and whether the person can change it, was left waiting on roadmap C9,
the rows and columns a view inside an app is laid out with. Three options were put for the
dashboard: a simple layout of its own for the first version, equal-width panes wrapping into
rows with no resizing; C9's rows and columns, the person laying out panes as they lay out a
view; or the first now with the second named as the later shape, which was the
recommendation. The user took the second.

The user then asked about the public page, whose layout had no item and was called open
nowhere. Already ruled: one arrange mode with one set of tools for whichever page the header
switch shows (§ 7 item 6 point 1, 2026-10-09), and a record per page holding its own
placement (§ 7 item 7 point 1, 2026-10-10). Two questions were put, and the user took both
recommendations. The public page uses the rows and columns too, since a second layout model
would make the one arrange mode behave two ways. Neither page starts from the other's
layout in the first version; each starts with only what the person placed on it. Rejected for
the first version: the public page's layout as the dashboard's starting point, or the
reverse. A "copy the layout from my other page" action is the later shape discussed: a copy
onto the public page would have to leave out apps that cannot show there, and a copy onto
the dashboard would replace a layout that usually holds more apps.

The details are settled when C9 is specified with the user (§ 5 item 6: during the builder's
first stage, before the page is built): where a newly placed app lands, the order the phone's
one column takes, whether a page keeps a layout for each screen size, the arranging gestures,
and the form the arrangement record stores. Written into § 7 item 3 point 5 and item 4 point
5, § 6 item 11 and its two entries, Appendix B's first table, and roadmap C9. Data side: the
arrangement record's "where it sits" becomes a slot in the rows and columns on both pages,
noted on roadmap C11's list. No mockup changed; none draws the rows and columns.

## 2026-11-17 — § 6 item 12 ruled: the landing tour's remaining words stand as drawn

The landing tour is the walk-through of Maya's example page that a visitor who is not signed
in sees. Its captions were ruled scene by scene on 2026-10-01 and the words of its cards on
2026-10-03; the rest were left to "stand as drawn for now" (§ 7 item 1 point 6). The words
with no ruling of their own were listed from `mockups/ui-17-tour-owner-header.html`: the
captions of scenes 1, 4 and 7; the repo card of scene 3; on Maya's page, the footer line,
"made by @tomas.example.social" and "only you see this"; and the words inside scene 7's
panel, "How 'Favorite bands' was made". Three were raised as worth a look: "Personal Data
Server" and "(PDS)" as protocol terms a first-time visitor will not know, the panel's tags
("write · from answer 1", "record · name, since, rank") as the builder's working words, and
whether the strategy's wording lean of the same day, "Build with Collective Intelligence",
belongs in the tour. The user ruled all of it as drawn, and that the line goes with the
wizard itself, not the tour. Where in the wizard it appears is not decided.

Written into § 6 item 12, § 7 item 1 point 6, and the strategy's "No AI in v1, and how to say
it". No mockup changed. No data side: the ruling is words only.

## 2026-11-17 (second) — § 6 item 13 ruled: the landing tour plays on every visit

The tour of Maya's page is the first screen for anyone not signed in. A signed-in person
lands on their dashboard instead, and a browser holding an app from an earlier visit gets the
sign-in card over that app (§ 1 items 1 and 2). That leaves a person who is not signed in and
has no app in the browser, arriving again; § 1 item 1 assumed they get the tour every time.
Three options were put: every time, as assumed; remember in the browser that the tour was
seen and open on the opening card next time, with a link to watch it again; or remember it
only once the person reached the opening card. The first was the recommendation and the user
took it. The reasons given: the people in this case mostly looked and left without starting
anything, so the example page is still the right thing to show them; the tour waits on scene
1 and "Make your own page" in its strip goes to the opening card from any scene; and nothing
has to be stored and no "watch again" link designed.

Written into § 1 item 1 and § 6 item 13. No mockup changed. No data side: nothing is stored.

## 2026-11-17 (third) — § 6 item 14 ruled: a new view's three layouts start identical

A view is one screen of the app being built, laid out as rows and columns, and holds three
layouts, one each for desktop, tablet and mobile; an edit at one size leaves the others alone
unless the lock ties sizes together, and the lock starts off (§ 1 item 4, 2026-09-16). The
questions never ask about layout, so a view made from the answers is a stack, each component
in its own full-width row (roadmap C9). § 1 item 4 assumed the three layouts of a new view
start the same. Two options were put: identical, as assumed; or the wizard arranging the
larger sizes itself, such as two components side by side on desktop, keeping the stack on
mobile. The first was the recommendation and the user took it. The reasons given: a stack
works at every width, and the second has the wizard guessing at layout, which the questions
were ruled not to do, by rules nobody has designed.

Written into § 1 item 4, § 6 item 14 and roadmap C10. Data side: a new view's three trees are
equal whichever form C9 stores, noted on C10. No mockup changed.

## 2026-11-17 (fourth) — § 6 item 15 ruled: generating without a sign-in gives a working download with unpublished data types

§ 1 item 11 assumed two things about the generate dialog: the author starts as the signed-in
handle, and a person who continued without signing in can do the source download only. The
first was ruled as assumed, the field starting empty for a person not signed in.

The second ran into the ruling of 2026-11-07 (§ 3 item 6): a new data type is named from the
signed-in handle and publishing it needs a sign-in, so a person not signed in whose app makes
a new type had no name for it and no way to publish it. The user asked how the old builder
handles this. It lets anyone generate: the username in a type's name is a typed box, and its
publish route checks nobody and overwrites whatever is stored (`worker/index.ts`). The user
recalled a check that a username be unused; none is in the code. It was named as out of scope
in `.specs/done/data-type-identity.md` ("verified at publish time") and never built, and an
unbuilt spec, `.specs/active/lexicon-overwrite-warning.md`, describes the overwriting.

The options gone through, in order. Generate requires a sign-in, the first recommendation.
Publishing without sign-in under a name the person picks if unused, the user's recollection
of the old plan; the user saw that a returning person could not be told from a stranger.
Publishing without sign-in under a random name, with a secret in the browser to recognize the
return; the user declined it as cookie-like, wanting nothing stored that raises a consent
question. Sign-in required only for apps with new types, warned when the first is made. Then
the user's own point, which was taken: an app works without its types published, a person's
server storing records of a type it cannot look up, so the download can be given with the
types unpublished. That left the name. The user asked whether people could pick plain names
with no random part; the answer was that the plain name, such as `todoItem`, is already the
last part, and the random first part is what keeps two makers' `todoItem` from sharing one
place in the repo of someone using both apps.

Ruled: a person not signed in can generate and gets the download only. Their new types are
unpublished, named `place.starting.<random words>.unpublished.<name>`, the random part made
up in the browser and kept in the document. A notice shows once per app at the first new
type, without stopping the work, and the generate dialog repeats it. After a later sign-in
the type is renamed from the handle and published at the next Generate; records written under
the placeholder name are left behind, and the notices say so. Nothing reaches the wizard's
server, so there is no overwriting to rule on and the 2026-11-07 ruling stands unchanged. The
pool of names must make a match negligible; four words from about 2,000 was the size
discussed, after three from 500 was shown to be too small, and the list is the tasks' to
settle.

Written into § 1 item 11, § 3 item 6 and § 6 item 15. Data side: the placeholder name, no
publishing for it and the rename at sign-in, listed under roadmap C4. No mockup changed:
`mockups/ui-02-incomplete.html` already draws the dialog for a person not signed in, the
author empty and deploy disabled; the notice and the dialog's line about unpublished types
are not drawn, noted in Appendix B's first table.

## 2026-11-18 — § 6 item 15 amended: the made-up part of an unpublished type's name is a random string

The ruling of 2026-11-17 named a new data type made by a person not signed in
`place.starting.<random words>.unpublished.<name>`, four words from a list of about 2,000
being the size discussed. The user came back to it: the made-up part does not need to be
readable, so could it be any unique name, each new one checked for uniqueness?

Readable, no: the person sees only the plain name, such as `todoItem`; the made-up part
appears only in the generated code and in stored records, and is a placeholder until sign-in.
The check was not taken: it needs a list of names already used, kept on the wizard's server
and called from the browser, and the 2026-11-17 ruling has nothing reach that server. A long
random string needs no check.

Ruled: the made-up part is sixteen random lowercase letters and digits, the first a letter,
`place.starting.<random string>.unpublished.<name>`, as in
`place.starting.k7m2qx9d4fw8hn3b.unpublished.todoItem`. That is more possible names than four
words from 2,000 gave; a billion apps would have well under a one-in-a-million chance of any
two matching. No word list is needed and none is read through for offense. Everything else in
the 2026-11-17 ruling stands.

Written into § 1 item 11 and § 6 item 15. Data side: roadmap C4's line for this item now
gives the random string. No mockup changed.

## 2026-11-18 (second) — § 6 item 16 ruled: the size switch and editing a view by hand on a phone

§ 1 item 12 assumed two things about the builder below 1024px: the size switch above a view
starts at mobile rather than tablet, and the manual workflow's drag and drop works in the
stacked diagram as on desktop.

The first was recommended as assumed, the mobile layout being the only one a phone shows at
true size. On the second, two problems were raised. Dragging a component tile into a view can
run past the bottom of the screen in a page that scrolls; § 7 item 14 met the same on the
dashboard ("a drag from a sheet into a scrolling column is awkward on a phone") and added an
Add link beside the drag. That ruling named the dashboard's shelf only, so a stand-in here
was put to the user as extending it. And the × on a slot and the small "+ row" inside a slot
show only on hover (§ 1 item 4), which a phone does not have; item 16 does not name them, but
"works as on desktop" covers them. The recommendation was that dragging works, that moving a
tile can also be done by taps, and that the hover-only buttons show on tap.

The user asked why on tap and not all the time. The answer: crowding, above all on the
desktop and tablet layouts drawn scaled down; a × under the thumb that scrolls the page, an
empty slot being removed with no question; and the view reading less as a picture of the
app. Against that, tap hides the buttons from a person who never taps a slot. Both were drawn
in `mockups/ui-26-phone-slot-controls.html`, every button at 24px: always shown puts 9
buttons on the mobile layout and 14 on the scaled-down desktop layout, where two × nearly
overlap; on tap puts 6 on either.

Ruled: the switch starts at mobile on a phone. The manual workflow's drags work by touch.
Moving a component tile, into a view, within it or to another view, can also be done by taps
alone; how is left to a mockup. A slot's × and small "+ row" show when the slot is tapped,
phone B of the mockup; phone A, always shown, is rejected.

Written into § 1 item 12, § 6 item 16 and Appendix B's first and third tables. Data side:
none; the size switch is a preview and a selected slot is not stored. Mockup: `ui-26` marks
phone B ruled and phone A rejected.

## 2026-11-18 (third) — § 6 item 17 ruled: who writes the sentences of a notice

§ 1 item 13 rules which element shows each failure and what buttons it carries, and assumed
the sentences themselves are the tasks' to settle. Some words are already in the spec and
stand: "Can't reach the server", "Try now", "Unable to save", "Saving…", "Changed elsewhere",
Retry, Reload, Download as-is. A reason returned by the engine or a service is shown as
returned. What was open is the rest, such as the reason on the tile of an app that will not
open.

The recommendation was yes, under § 4 item 6 point 3: the worker fills the gap in the style
of the spec's text and lists each choice for the user at the merge. That point named "a hover
note's wording nobody wrote", not notices, so this was put to the user as extending it. The
other option was writing every sentence into the spec now, a dozen or so, harder to judge in
a list than on a screen.

Ruled: the recommendation. § 4 item 6 point 3 now names a notice's sentences.

Written into § 1 item 13, § 4 item 6 point 3 and § 6 item 17. Data side: none. No mockup
changed.

## 2026-11-18 (fourth) — § 6 item 18 ruled: the personal page on a phone, and no header on an app opened alone

§ 7 item 14 left five things drawn in `mockups/ui-16-narrow-page.html` and not ruled. They
were gone over one at a time, each recommended as drawn.

1. The masthead on an app opened alone. Ruled as drawn on phone 4: one line, the way back at
   the left and the name small at the right, the handle not shown. Rejected: the full
   masthead kept, about a fifth of the screen before the app starts.
2. The right of the owner's header on a phone. Ruled as drawn: the Arrange button, reading
   Done while arranging, and the menu, the handle moved into the menu. Rejected: Arrange in
   the menu too.
3. The shelf. Ruled as drawn on phone 5: a sheet about a third of the screen high that
   scrolls inside itself, rows rather than cards, New app and Open a file on one row. The
   drawing showed a pull bar on a sheet called fixed; ruled that dragging the bar down
   shrinks the sheet to a thin strip and dragging it up brings it back. The strip is not
   drawn.
4. The Add link on a shelf row. Ruled as drawn: Add puts the app at the end of the column,
   and dragging a row up by its grip still works. Rejected: Add alone.
5. The arranging controls. Ruled as drawn: the wizard's dark style on a phone, as the ruling
   of 2026-10-19 has it for desktop.

After point 2 the user looked at phone 4 and questioned the wizard's header on an app opened
alone: the switch says the person is looking at the dashboard when they are looking at one
app; Arrange has nothing to arrange there; the person's attention is on the app, and even the
menu could be taken for part of it. What the header gave was one tap to the public page and
the menu, both one step back. This reverses, for that one screen, § 7 item 14 point 4 of
2026-10-20: "The switch always shows to the owner, on an app opened alone too."

Ruled: an app opened alone shows no wizard's header, on a phone and on a desktop; the
masthead and the way back stay, as § 7 item 3 point 3 rules. Rejected: a header keeping only
the menu.

The same question was put for a stranger opening one app alone on a public page. No ruling
said an app can be opened alone from the public page at all; § 7 item 3 point 3 is about the
dashboard. The user asked what a stranger would gain: the owner's public data read-only,
bigger than its pane on a desktop, nothing on a phone. Ruled: an app is opened alone from the
dashboard only in the first version.

Written into § 7 item 2, item 3 point 3 and item 14 points 3 to 5; § 6 item 18 and a new
entry under § 6's entries; Appendix B's rows for § 7 items 2 and 14. Data side: none; whether
the shelf is shrunk is not stored. Mockup: `ui-16` phone 4 redrawn with no header and its
notes brought up to date. Not drawn: a desktop app opened alone without the header; the
shelf shrunk to a strip.

## 2026-11-18 (fifth) — § 6 item 19 ruled: a listing can be removed from the app's tile; a deleted app keeps running for its collectors; hosting ends after 12 months unopened

§ 7 item 17 point 1 assumed, without a ruling, that a library listing and its picture change
only at a Generate. Three choices were put: confirm that; add a way to remove a listing
without a Generate; allow removal and picture changes both outside a Generate.

The user chose the second unless an author had an obvious way to know that a Generate removes
a listing, since otherwise someone wanting a listing down would feel stuck. There is none:
the "Keep listed in the library" tick shows only inside the generate dialog, and nothing on
the dashboard or in the library points to it.

Ruled: a listed app's tile on the shelf carries the line "Listed in the library" and a
"Remove listing" link, with the inline confirm, Remove / Keep, one press and no typed name,
the app being listable again at the next Generate. Listing an app and changing its picture
stay in the generate dialog. Rejected: the link on the author's own entry in the library as
well; the user leaned to the tile alone and asked what both would cost, which was a new state
of the entry to rule and draw at two widths, a second confirm, and two places to keep in step.

Written into § 6 item 19; § 7 item 17 point 1 and item 6; § 1 items 3 and 11. Data side,
listed at roadmap C11: a removal made with no Generate running, and whether an app is listed,
read to draw its tile. Not drawn: the tile's line and link, and the confirm.

The user then asked what happens to a listing when its author deletes the app, and from there
what happens to the people who collected it. As ruled 2026-10-15 (§ 7 item 15 case 1) the app
stopped for them: "A pinned version ends with the app", and "The wizard stops serving the
bundle everywhere ... keeping bundles that someone pinned would be a hosting promise for
roadmap C12 if it ever comes up." The user's view: the author offered the app freely, people
may have come to depend on it, and it should keep working for them.

Three shapes were weighed and turned down. Serving a deleted app with no end date: the user
would not make that promise. "Keep it as my own", each collector building a copy from a
design saved in their own repo: no hosting promise, but a hundred collectors make a hundred
apps with no shared successor. One build kept from the first person's press: the user's
idea, which ends the hundred copies but leaves files with no owner, and makes the button
pointless. The user then observed that the wizard already has the same problem with an author
who deploys an app and never signs in again, and nothing in the spec ended that hosting.

Ruled: one rule for every app the wizard hosts, it stops serving an app's files once nobody
has opened the app for 12 months. An author's delete removes the app from their shelf, pages,
repo and address and takes its listing down; the people who collected it notice nothing and
keep it until it goes unopened for 12 months. A collector who comes back after that sees "The
author removed this app" with no way to restore it, which the user accepted: their records
are still in their repo, and they have lost only someone else's app they had not used in a
year. An app its author walked away from is dropped the same way and served again at the
author's next Generate.

Written into § 6 item 19; § 1 item 11; § 7 item 13 point 5, item 15 case 1 and item 17 point
1, and item 10's sentence on a pin. Mockup: `ui-19` case 1's note brought up to date. Data side, listed at roadmap C12: the date each app was last opened, the 12 months, and a
deleted app's bundle and permission file still served to the pages that collected it.

Two points this left open were ruled the same day. "Make my own copy" on a collected app
whose author deleted it: the design lived only in the author's repo, so there was nothing to
copy; the user ruled that the wizard keeps the design beside the built files for the same 12
months, so the option works for as long as the app does. Rejected: removing the option for
such an app. An app switched off after 12 months and not deleted: the pane reads "This app
was switched off after a year without use"; the action is Generate again on an own app and
Make my own copy on a collected one; a visitor sees the name and "couldn't load". Rejected:
the wizard building it again by itself when opened, which depends on roadmap C12. Written
into § 7 item 15 cases 1 and 8, § 1 item 11 and § 6 item 19; the design kept beside the files
added to roadmap C12's list. Not drawn: case 8's pane.

## 2026-11-19 — § 6 item 20 ruled: publishing a lexicon twice is harmless as long as the route uses `putRecord`

§ 1 item 13 assumed, without a check, that publishing a lexicon a second time is harmless, so
that Retry in the generate dialog may repeat the publish step.

Publishing has two parts: a schema record written to the repo the wizard owns, and a DNS text
record that makes the name resolve to that repo. Retry repeats both. For the record the
server has two calls. `putRecord` creates or replaces, so the same lexicon sent twice leaves
the same record. `createRecord` refuses a record already there: after a publish that wrote
two lexicons of three and then failed, every Retry would be refused on the first two and the
person could never finish. Nothing would be damaged; Retry would just never succeed. The old
builder's route uses `putRecord`, and looks for the DNS record before adding one.

The first wording offered was "the assumption holds because the route uses `putRecord`". The
user corrected it: the new wizard's route is not written yet, so the assumption holds as long
as `putRecord` is used, not because it is.

Ruled: the assumption holds as long as the publish route writes each schema record with
`putRecord`, never `createRecord`, and adds the DNS text record only when none is there. Both
are requirements on the new route. Not tested against a live server; the finding rests on
the protocol's two calls and the old builder's code and spec.

Written into § 6 item 20; § 1 item 13; § 2 item 4; § 3 item 7's sentence on steps being safe
to repeat. No data side and no mockup.

## 2026-11-19 (second) — § 6 item 21 ruled: the dashboard's apps prove themselves with a key

§ 7 item 9 assumed nothing about what the server does when an app it approved before asks
again, on a new device or after a cleared browser: show its consent screen again, or quietly
say yes. § 7 item 15 case 5 was written both ways.

Found, in the code of Bluesky's server software (`packages/oauth/oauth-provider` on `main`,
read 2026-11-19) and the protocol's OAuth spec: it depends on the kind of app.

- A browser-only app, one with no key of its own (`token_endpoint_auth_method: none`, what
  the old builder generates). The server forces the consent screen on every request and
  refuses a request to skip it, "to avoid unauthenticated clients from being able to silently
  re-authenticate users". Its connection ends after two weeks however much it is used. A
  server's operator can mark chosen apps as trusted to lift this; the wizard cannot count on
  that.
- An app that proves itself with a key (`private_key_jwt`). The server skips the screen when
  the person approved the same permissions before and signed in to the server in that browser
  within 7 days; the approval is stored per account, so it holds on a new device. Its
  connection lasts up to two years, if renewed at least every three months.

So with browser-only apps a person with six apps on the dashboard would get the reconnect
banner and six popups every two weeks, and § 7 item 9 point 1's "renewed quietly" would hold
for two weeks at most.

The first proposal was to rule the finding as item 21 and open a new item for the kind of
app. The user asked how facts could answer an either-or question; they do not until the kind
is chosen, so the user had the kind ruled here instead, and chose the keyed kind provided it
was possible and not too hard.

Two ways to build it were put. Light: the browser keeps each app's connection as before and
the wizard's server only signs a short proof, that a request comes from that app, each time
an app connects or renews; one route, one key, the public half named in each app's file.
Heavy: the wizard's server holds every person's connection to every app and carries the
apps' traffic; the documented way, but far more to build and run, and the wizard would hold
access to people's data. Cautions given on the light way: Bluesky describes it as a proposal
(June 2025, "client assertion backend"); it should work with today's servers, since the
server checks only the signature, but no ready library was found and nothing was tested; and
the wizard's server must sign only for its own page and a signed-in person.

Ruled: the dashboard's apps are the keyed kind, built the light way, to be confirmed by a
small test against a real server before tasks are drafted. Rejected: browser-only apps; the
heavy way. Raised and left as they are, at the user's word: the wizard's own sign-in, which
is browser-only in the old builder and so has the two-week limit, and a deployed app's copy
at its own address.

The test is to show: that the server accepts a proof signed by the wizard's server while the
browser holds the connection; that an approved app reconnects with no screen to answer; and
whether reconnecting needs a window that opens and closes by itself. Not ruled: how the
wizard's server checks who is asking it to sign.

Written into § 6 item 21; § 7 item 9 point 1 and its closing paragraph; § 7 item 15 case 5;
§ 3 item 6, a signing route. Data side, listed at roadmap C12: the key, its public half in
each app's permission file, and the route. The test is named in the README's next action.
No mockup changes: the first consent at Collect and at Generate shows as drawn.

## 2026-11-19 (third) — § 6 item 22 ruled: an app tells whether a server has Spaces from the permissions it was given

§ 7 item 12 has an app with a private data type find out, per person, whether that person's
server runs Spaces, and assumed one signed-in request to a Space route would settle it. The
assumption was never checked.

Found, in the code of Bluesky's server software (`main` and the `permissioned-data` branch,
read 2026-11-19; nothing tested with a signed-in account):

- The request does not settle it. On a server with Spaces, `com.atproto.space.listSpaces`
  answers properly only when the app's token already holds a Spaces permission, and otherwise
  refuses with 403 "Missing required scope", naming a `space:` permission. A server without
  Spaces treats the route as unknown, tries to pass it on to Bluesky's servers, and refuses
  with the same 403, naming an `rpc:` permission; where no such server is configured it
  answers 400. The two refusals differ only in the wording of the message.
- Sign-in settles it. A server without Spaces keeps only the permissions it can read, drops a
  Spaces permission without an error, signs the person in with the rest, and reports the list
  it gave. A Spaces permission inside a bundle of permissions is dropped the same way. So the
  Spaces permission is in the list only when the server has Spaces and the person allowed it.
  Bluesky's demo app, Bulletin, reads its own abilities from that list.
- A missing permission has two possible causes the list cannot tell apart: the server has no
  Spaces, or the person turned the permission off on the consent screen, which the server's
  code allows.
- A dropped permission does not come back by itself: after a server gains Spaces the person
  must grant the app its permissions again.

Three options were put. A: go by the list only, and show one reason covering both causes. B:
the list, plus the request to tell the two causes apart, for a more exact sentence that would
depend on the wording of an error while Spaces is in beta. C: the request alone, as the spec
had it.

Ruled: A. The app requests the Spaces permission with its others, reads the list, and sends
no request to a Space route. When the permission is missing the private parts show as
unavailable with one reason, such as "Your server didn't grant private storage. It may not
support it yet." Rejected: B and C.

To be confirmed in the test against a real server that § 6 item 21 owes, on a server of each
kind: that sign-in succeeds with the Spaces permission dropped, and what the list then holds.

Ruled with it, at the user's word: `notes/atproto-spaces.md` refreshed. Since its reading of
2026-08-23 the routes changed: `com.atproto.simplespace` is gone, a Space is created with
`com.atproto.space.createSpace` and one of three policies (`personalspace`, `memberspace`,
`managedspace`), `getSpaceCredential` became `authorizeSpaceSync` with a credential of at
most one hour, `listRepos` became `listWriters`, repos download as STAR files, and commits
carry no signature. The note's sign-in findings are its first open risk.

Written into § 6 item 22; § 7 item 12's second and third points; § 7 item 15 case 7's last
sentence. Data side, at roadmap C6 steps 2 to 4 and its prerequisites: the permission the
app requests, the reading of the list, and the current calls. No mockup changes: no screen
draws the refusal.

## 2026-11-19 (fourth) — § 6 item 23 ruled: the page can revoke from the browser, and a collection forces the consent screen

§ 7 item 13 point 3 has the page ask the person's server to revoke an app's connection when
the app leaves the pool, and assumed the server offers a call a page can make from the
browser. The assumption was never checked.

Found, in the code of Bluesky's server software (`packages/oauth/oauth-provider` and
`packages/pds` on `main`, commit `d9cdc54`, read 2026-11-19; nothing tested against a live
server):

- The call exists and a browser can make it. `POST /oauth/revoke` answers a page at any
  address (`Access-Control-Allow-Origin: *`, with the `Content-Type` and `DPoP` headers
  allowed).
- It needs the app's proof. The server checks who is asking the same way as for a renewal:
  the browser's own proof, and, for an app that proves itself with a key (§ 6 item 21), a
  proof signed with that key. So the page asks the wizard's server for a signature, then
  sends the revocation itself.
- It takes effect at once. The server deletes the stored connection, and the PDS checks
  every request against its stored connections (`accessTokenMode: stateful`).
- Failure is mostly invisible. The route answers 200 with an empty body even when the
  revocation was refused inside (wrong app, bad signature, unknown token), as the OAuth
  revocation standard asks. Only a malformed request or a bad browser proof comes back as an
  error.
- Revoking does not erase the approval. The record that a person approved an app with given
  permissions is kept per account in its own table and is deleted only when the account is
  deactivated with its credentials. So under § 6 item 21 a removed app collected again would
  be confirmed without the consent screen, if the person signed in to the server in that
  browser within 7 days; § 7 item 13 point 4 says consent is asked again.
- An app can force the screen: a sign-in request carrying `prompt=consent` gets the consent
  screen whatever the server remembers.

Put to the user: rule it so, or let a re-collected app skip the screen.

Ruled: the assumption holds and the page revokes as § 7 item 13 point 3 says, the wizard's
server signing for it; a collection sends `prompt=consent` so § 7 item 13 point 4 stays
true, and reconnecting an app already in the pool does not send it; the test § 6 item 21
owes gains two checks, that the revocation works from the browser and that `prompt=consent`
brings the screen back. Rejected: a re-collected app skipping the screen.

Raised after the ruling, as a case it did not cover: a person who deletes their own
app and later generates one under the same name. Whether the server takes the new app for
the old one depends on the address of the app's permission file, which is how the server
tells apps apart and which § 7 item 9 point 1 had not fixed. Made from the name, the address
would be the same, the server could skip the consent screen at Generate, and the new app
would overwrite the files § 6 item 19 keeps serving for 12 months to the people who collected
the deleted one. Two options were put. A: the address is made from an id unique to the app.
B: keep a name-based address and have Generate send `prompt=consent` for an app not yet in
the pool, which leaves the overwriting.

Ruled, into item 23: A. The address of an app's permission file, and of the files the
dashboard loads for it, is made from an id unique to that app, never from its name. The form
of the id is not ruled. Rejected: B. The deployed copy's address, `/apps/{handle}/{app}`,
stays as it is: deleting an app stops that address at once, and that copy is browser-only
(§ 6 item 21), so the server shows it the consent screen every time.

Raised next: how the wizard's server checks who is asking it to sign, left unruled under
§ 6 item 21 and noted on no list that is worked. The user had it ruled here rather than
made an item of its own.

Found, in the same code (`com.atproto.server.getServiceAuth` in `packages/pds`): the publish
route's check (§ 3 item 6) fits. A person's server issues a short-lived token addressed to
another service and naming one method, to an app whose sign-in was granted a permission for
that method and that service; a token naming a method may last up to an hour.

Ruled, into item 23: the signing route checks its caller as the publish route does, with a
token from the person's own server naming the signing method, the wizard's own sign-in
requesting the permission the token needs; the wizard's server signs a proof only for use at
that person's own server, which it finds from their identity; the browser may reuse one
token until it expires; and the test owed gains a check, that the person's server issues
the token to the wizard's sign-in. Said before the ruling: the check is modest and enough,
since a proof alone opens nothing without what stays in the person's browser; and while the
wizard's own sign-in has lapsed, no app can connect, renew or be revoked.

Written into § 6 item 23; § 7 item 13 points 3 and 4; § 7 item 9 points 1 and 3; § 3 item
6's signing route. Data side, listed at roadmap C12: the signing route also signs for a
revocation and checks its caller by the token, a collection's sign-in request carries
`prompt=consent`, and the address made from an id; and at roadmap C11's list, the app's id. The README's next
action points the owed test at items 21 to 23. No mockup changes: the consent screen is the
server's, and the removal confirm reads as drawn.

Asked by the user the same day: what makes sure the test runs before any task is drafted.
Nothing did but a sentence in the README and a line in each item. Ruled: the test is named in
the *Blocked on* lines of roadmap C4, C11 and C12, which the agent that drafts tasks reads
first, C4 blocked whole as § 6 item 21 worded it though its first tasks touch no sign-in; and
the README's next action places the test straight after § 6 closes, before the appendices.

## 2026-11-20 — § 6 item 24 ruled: a dropped permission is refused only at a fresh connection, and each version gets a permission file of its own

§ 7 item 15 case 4 covers a pinned older version that asks for a permission its author has
since taken out of the app's permission file. It assumed the person's server then refuses
something, and left unverified whether it refuses the whole grant or only the part no longer
declared.

Found, in the code of Bluesky's server software (`packages/oauth/oauth-provider` on `main`,
commit `58e882b`, read 2026-11-20; nothing tested against a live server):

- A request for a connection is checked permission by permission against the app's
  permission file, and refused whole at the first one the file does not list, with the
  error `invalid_scope`, before any consent screen (`Client.validateRequest`). The listed
  part is never granted alone.
- The check runs one way only: a request that asks for less than the file lists is accepted.
- A connection already made is never compared with the file again. A renewal checks the
  app's proof and the connection's age and issues the permissions stored with the connection
  (`refreshTokenGrant`, `rotateToken`); each use is checked against the stored connection.
- The server keeps its copy of a permission file for 10 minutes and does not fetch it again
  sooner, so a permission just dropped is still accepted in a fresh request for that long.

So case 4 as written on 2026-10-15 was wrong about when the trouble starts: a pinned version
goes on running with everything the person approved for as long as its connection lasts, up
to two years (§ 6 item 21). It is refused only when it must connect afresh: on a new device,
after a cleared browser, or with its connection revoked or run out.

Put to the user: keep the note of 2026-10-15, "This version asks for something the author no
longer offers" with Follow the latest version, shown only at that refusal. The user asked why
the pinned version could not have a permission file generated for it. It can. The rejection
of 2026-10-15, "a permission file per version, which would make every version a new client
and ask consent on every update", named every version connecting under its own file; a file
used only by a pinned version at this refusal leaves the people who follow the app on the
app's one file, and was not covered.

Ruled: each Generate also writes a permission file for that version alone, at an address of
its own, never rewritten. When a pinned version's fresh request is refused for a dropped
permission, the pane shows a note with two actions. Approve this version again opens the
consent popup under the version's file, which the server takes for a new app, so it shows
its screen. Follow the latest version does what it did. The words, the user's, settled over
three drafts: "The author has changed this app's permissions in a newer version. To keep
using your version, approve it again. Otherwise, switch to the latest version and get
updates from now on." Rejected: Follow the latest version as the only action; asking the
server only for the permissions still listed, which runs the older version with one
missing. The test § 6 item 21 owes gains three checks: that a connection survives its app's
file being rewritten, that a fresh request for a dropped permission is refused whole, and
that the same request is accepted under the version's file.

Said before the ruling: the author's removal is not undone by this, since a pinned version's
existing connection keeps the dropped permission anyway; and the server's list of a person's
connected apps has one row per connection, so the app can show twice under one name.

Not put to the user before it was recorded: the note breaks § 7 item 15's shape, "one
sentence saying why, and at most one action". Item 15's opening now names case 4 as the one
exception.

Written into § 6 item 24; § 7 item 15's opening, case 4 and its paragraph on the drawing;
§ 7 item 9 point 1; Appendix B's two rows for `ui-19-pane-errors.html`. The drawing's case 4
is redrawn with the new words and two buttons, not yet ruled as drawn. Data side, listed at
roadmap C12: the version's file written at each Generate and the signing route signing
under its address; and at roadmap C11's list, unruled, whether a pool entry records that a
pinned app connects under its version's file. Roadmap C4's *Blocked on* and the README's
next action point the owed test at items 21 to 24.

Raised by the same reading, and ruled into item 24 the same day: the 10 minutes after an
author adds a permission. A person's server that fetched the app's permission file shortly
before a regeneration checks against its old copy until the copy is 10 minutes old, and use
does not renew the copy's age (`SimpleStoreMemory`, `updateAgeOnGet: false`; the default
`ttl: 600e3`, which the PDS does not override). A request for the added permission in that
time is refused whole, before any consent screen. It can meet the author at Generate, whose
server has likely just fetched the file, and a person following the app who presses "needs a
new permission" in those minutes; never a first Generate. The wizard's server cannot make a
person's server drop its copy.

Ruled: the page tells the case from a refusal of a request whose every permission is in the
app's current file, not from the error's wording. It shows no error; the app runs on with
the permissions it has; the pane's "needs a new permission" note gains the line "Your server
hasn't caught up with this update yet. This will be ready in a few minutes." and its button
waits; the page asks the server again quietly about once a minute, and when the request is
accepted the line goes and the button works. For the author, Generate finishes and places
the app, and the permission is asked for from the pane. The words are the suggestion put,
accepted as put. Rejected: an error with Retry; always waiting 10 minutes after a
regeneration before asking. The test owed gains two checks: that a server refuses during
those minutes and accepts after, and that the page can ask again with no window opening.

Written into § 6 item 24; § 7 item 9 points 2 and 5; § 1 item 11's permission step;
Appendix B's row for § 7 item 9. Not drawn: `ui-13-dashboard-modes.html` situation 7 shows
the note without the added line. No data side.

## 2026-11-20 (second) — § 6 item 25 ruled: the eight things ruled out elsewhere each get an entry in § 6

§ 6 of `builder/ui-spec.md` ends with a list of entries, one for each thing the first version
leaves out, so the tasks know what they may not decide. Eight things were ruled "not in the
first version" or "a later story" in their own sections and had no entry there: copying an
own app (§ 1 item 3); a custom domain or short name for the page (§ 7 item 4 point 1); the
social side (§ 7 item 1 point 7, item 4 point 3); a "share a visitor link" button (§ 7 item 5
point 4); sorting controls on the shelf (§ 7 item 6 point 3); different backgrounds for the
dashboard and the public page (§ 7 item 7 point 6); a tablet layout (§ 7 item 19); removing
the footer line as a paid offering (§ 7 item 1).

Put to the user: does each get an entry in § 6 too. The lean put: yes, so § 6 is the one
complete list. The other option put: no entries, and one line saying the eight are ruled
where they stand. The user asked what three of them were (the custom domain, the social
side, the visitor link) and whether a deployed app shows its author's data by default; it
does not, it shows the signed-in person's unless a handle is in the address (§ 7 item 5
point 1).

Ruled: yes to all eight. Each entry restates the ruling where it stands and decides nothing
new.

Written into § 6 item 25 and eight new entries under § 6's entries. § 4 item 2's sentence,
which names four held things beside "§ 6's list", is left as it is. No data side. No mockup
changed.

With all twenty-five items ruled, the user was asked whether § 6 is settled, and said yes:
its status is `settled` (2026-11-20).

## 2026-11-21 — the test against real servers that § 6 items 21 to 24 owed was run

§ 6 items 21 to 24 of `builder/ui-spec.md` were ruled from a reading of the server
software's code, and no task was to be drafted until a test against real servers confirmed
them (the user, 2026-11-19).

How it was run. A small stand-in for the wizard's server was put up at
`oauth-test.thelexfiles.com`, apart from the live site: it served test apps' permission
files and a public key, recorded each fetch of them, and signed the short proof that a
request comes from an app. A test page there kept each connection in the browser, as a
dashboard app would. A script drove the page against two servers, the alpha server with
Spaces and bsky.social, with a throwaway account on each. The user typed each password;
the script pressed the consent screen's button. The script and each server's answers are
kept on the user's machine in `scripts/live-server-test/`, which git ignores.

Confirmed on both servers:

- A proof signed by the wizard's server is accepted when an app asks for a connection,
  completes it and renews it; without the proof the request is refused (item 21).
- An approved app reconnects with no screen, in about half a second, also when told to
  show nothing and also after a revocation; `prompt=consent` brings the screen back
  (items 21 and 23). The server forbids loading its pages in a frame, so a reconnection
  takes a window or a full-page redirect (item 21).
- bsky.social signs the person in with the Spaces permission dropped; the server with
  Spaces grants it, written out with the person's id and the type's collections (item 22).
- A revocation sent from the page is accepted and stops renewal at once (item 23).
- The person's server issues the signing route's token to the wizard's sign-in: signed
  with the person's key, 60 seconds by default, up to an hour when asked, refused beyond
  (item 23).
- A connection goes on renewing and writing under a permission its app's file no longer
  lists, at once and 11 minutes after the rewrite; a fresh request for that permission is
  refused whole with `invalid_scope`, before any window; the same request is accepted
  under the version's own file (item 24).
- The server with Spaces checked requests against its old copy of a rewritten file for 10
  minutes after it first fetched the file, then fetched again (item 24).

Corrected, none changing a ruling:

1. On bsky.social, access given before a revocation still worked just after it: a write
   succeeded. It runs out within the hour. On the server with Spaces it ended at once.
   The page forgets its copy either way (§ 7 item 13 point 3).
2. bsky.social keeps several copies of a permission file, each fetched at its own time.
   Within 10 minutes of a rewrite its answer depended on which copy the request met: an
   added permission was accepted after 3 minutes, and a dropped one was still accepted at
   times. Asking again each minute, as item 24 rules, covers it.
3. The permission for the signing route's token must name the wizard's server by its id
   and a service name (`did:web:<host>#<service>`). Written with the id alone, both
   servers dropped it at sign-in and then refused the token. Checked with a second method
   name standing for the publish route: one sign-in holds both permissions, and each needs
   the service name.

Also seen: the server keeps a person's sign-in in a browser only when "Remember this
account on this device" is ticked at sign-in. Without it the server with Spaces asked for
the password at every connection and showed the consent screen after it.

Found and not yet ruled on: a server with Spaces refuses sign-in, before any screen,
when an app asks for a Spaces permission whose type has no published declaration, even
with the collection named (`notes/atproto-spaces.md`). The test used the published type
of Bluesky's demo app.

Written into § 6 items 21 to 24, § 3 item 6 and § 7 items 12 and 13 of the spec, into
`notes/atproto-spaces.md`, and into roadmap C4, C11 and C12, whose *Blocked on* lines no
longer name the test. No mockup changed.

## 2026-11-21 (second) — § 6 item 15 extended: the download of a person not signed in does not ask for private storage

The test against real servers (the entry above) found that a server with Spaces looks up
the published description of the kind of Space an app asks for, and refuses the whole
sign-in, before any screen, when it finds none. Roadmap C6 already has the generator write
that description for each private type and publish it with the lexicons, so a signed-in
author's app is covered; only the reason C6 gave was too weak, "for the consent screen and
default collections".

The case left open: an author who is not signed in. § 6 item 15 rules "the download works:
that person's new data types are not published and carry a placeholder name the browser
makes up". It speaks of data types and not of a private type's description. With that
unpublished too, nobody on a server with Spaces could sign in to the download.

Put to the user, three options: (1) the download of a person not signed in never asks for
private storage, everyone can sign in, the private features show as unavailable, and the
notice about unpublished types gains a sentence; (2) marking a type private requires
signing in; (3) leave it, the download asking and failing on a server with Spaces. The
lean put: 1, following § 7 item 12, "never falls back to writing that data in public… The
app still runs", which
would need extending, since it covers a permission the server did not give and here the
app would not ask.

The user asked whether under every option a person not signed in cannot make a private
type. Answered: under none does that person get working private storage, but under 1 and 3
they can still mark a type private; and since the design is saved to their repo when they
sign in later (§ 1), under 1 they can finish the design first and sign in before
generating. The user asked when, under 1, the person learns the private features will not
work. Answered: the existing notice shows "at the first new type and again in the generate
dialog", and the first of those can come before any type is private, so a line under the
private switch was proposed in addition.

Ruled: option 1, with the line under the private switch. Rejected: 2 and 3.

Written into § 6 items 15 and 22, § 1 item 11 and § 7 items 12 and 15 case 7 of
`builder/ui-spec.md`; the two sentences are worded by the user, who had "private features" taken out of them for what
the phrase means in American English: under the switch, "You're not signed in, so the app you
download will have private storage switched off. Sign in before you generate to turn it on.";
in the app, "This copy of the app was made without private storage."
Data side: roadmap C6 step 2, the generator emitting no description and no Spaces
permission for a private type whose name carries the `unpublished` marker; no schema
change, the marker being in the type's name already. The line under the switch is not
drawn; no mockup changed.

## 2026-11-21 (third) — § 6 item 22 extended: Generate waits for the description, and the app falls back without private storage

The second case the day's finding left: a private type's description is published, but
the person's server cannot find it at the moment of sign-in. The server refuses the whole
sign-in before any screen.

Put to the user, two options: the app asks once more without private storage and treats
the case as a server that did not give the permission; or the app shows a failed sign-in
with a button to try again. Unknown then: how soon a newly published description can be
found, on which the first option's worth depended, since under it the app next asks for
private storage only at a fresh connection. The user said to measure first and accepted
a permanent test entry on the old builder's lexicon account.

Measured, on the alpha server with Spaces: one description,
`com.thelexfiles.livetest.temp.prefs`, was published through the old builder's live
publish route, and an app asking for it tried to sign in every 20 seconds. The first try
came under a second after publishing, before the description's name could be found, and
every try was refused for 14 minutes. Tried again at 31 minutes, the first try was
accepted with the description unchanged. thelexfiles.com lets a failed name lookup be
remembered for 30 minutes. Public lookups found the name within 23 seconds of publishing.
Sign-in needed no published lexicon for the collection the description lists. Not
measured: a first try made after the name is findable, expected to succeed at once.

So the danger is an author's own Generate: it publishes the description and then asks
the author's server for the new app's permission, which can come too early and cost half
an hour. Put to the user again, three options: (1) Generate's publish step is not
finished until the description can be found, and an app still refused falls back to
asking without private storage; (2) the fallback alone; (3) a failed sign-in with a
button to try again. The lean put: 1. The user asked for the problem explained simply
with an example, and was given one author's Generate walked through under each option.

Ruled: option 1. Rejected: 2 and 3.

Written into § 6 item 22, § 1 item 11, § 3 item 7 and § 7 item 12 of
`builder/ui-spec.md`. Data side: roadmap C6 steps 2 and 3, the publish step ending only
when the description can be found, and the generated app asking again without the Spaces
permission when a sign-in comes back refused after its request was accepted. Not ruled
and left to the tasks: how the publish step finds out, and how long it waits before
failing as any publish failure does (§ 1 item 13). No mockup changed.

## 2026-11-21 (fourth) — Appendix A of the UI spec opened and settled: its checklist accepted, items 1 to 5 ruled

With every numbered section of `builder/ui-spec.md` settled, the user took up Appendix A,
"What exists today", the summary of the old builder's March 2026 mockups
(`../atproto-app-builder/mockups/`).

The checklist, drafted this day and accepted by the user as drafted: 1, which files count;
2, what each mockup shows, one line each; 3, a verdict per mockup, carry the idea, already
replaced by a named new drawing, or leave it, the three verdicts of § 2; 4, the old panel and
dialog code, which § 2 has ruled on part by part, so the appendix points there in place of a
second summary; 5, leftovers, anything an old mockup shows that no new drawing or ruling
covers, each given a home or ruled out.

Item 1 ruled: all ten files count. The appendix had said nine; the folder holds ten, two of
them numbered 4 and one numbered 3b. The user's words: "let's assume all ten mockups count".

Item 2 ruled: the ten one-line summaries, drafted into the appendix from the files' own
text and scene notes, stand as written. The user's words: "those read right". The user also
said the commit waits until the appendix is complete.

Item 3 ruled: a verdict per mockup, as proposed. Mockups 1, 2, 3, 3b, 5 and 6 are replaced by
`mockups/ui-04-layout-d.html`; the landing mockup 4 by `mockups/ui-17-tour-owner-header.html`;
mockup 7 by `mockups/ui-02-incomplete.html`; mockup 8 by `mockups/ui-11-notices.html` (the
saved mark) and `mockups/ui-13-dashboard-modes.html` (the shelf, delete by typing the name);
the narrow accordion mockup 4 is carried as an idea, drawn in `mockups/ui-10-narrow.html`
phone 2. Each rests on a ruling that names the thing: § 1 items 4, 10 and 12, § 2 items 2 and
6, § 7 item 13; the appendix's table gives which. The user looked at mockups 3 and 3b in the
browser first. The user's words: "those ten stand".

Item 5 ruled: four things in the old mockups are named by no ruling and go on the list, each
left out of the new builder: the column that widens when its header is clicked (mockup 1),
the drawer that slides in with an add form (mockup 2), the filter tabs over the requirements
list (mockups 3 and 3b), the "Next step" prompts (mockups 3b, 4-narrow and 5). The user's
words: "the four leftovers can go in the list, but for the record, we'll leave them out of the
new builder". A second pass over the ten files found three more candidates already covered: a
view name already in use, the "Last saved …" line, and a view's route path.

Item 4 ruled: the appendix points to § 2 for the old panel and dialog code, naming the item
that rules each part: the shell and five panels, item 6; the confirm, prompt and app-name
dialogs, item 5; the login dialog, item 1; the project picker, item 2; the Generate panel's
confirm, item 3; the Inlay component picker, item 4; the welcome notice, item 11. The
appendix's opening sentence says so. The user's words: "that text stands".

Item 3 amended the same day. The user asked why nine rows said "replaced" and only the
accordion's said its idea is carried. The answer: the accordion is the one mockup whose design
survives, the phone layout still being an accordion; the other nine show designs dropped for
a different one. But "replaced" and "idea kept" are not exclusive, and two replaced mockups
also hold ideas the spec keeps, so their rows now say so. Mockup 7: the description and author
questions, which § 1 item 11's dialog asks as "the old builder's Generate questions". Mockup
8: the menu under the person's name with its sign-out entry (§ 1 *Across every screen*, ruled
under § 2 item 1), saving automatically (§ 2 item 2, into § 1 item 10), and delete confirmed
by typing the name (§ 7 item 13 point 5, which rules the same confirm without naming the old
one). Said along the way and corrected: mockup 7 was first described to the user as holding
the generate step's confirm; it shows no confirm, which exists only in the old code (§ 2
item 3), and the row names the description and author questions instead.

The user then said Appendix A is settled, and its status reads so.

No data side, no mockup changed.

## 2026-11-21 (fifth) — Appendix B of the UI spec: its checklist accepted

With Appendix A settled, the user took up Appendix B of `builder/ui-spec.md`, "Where each
screen is drawn": the three tables that say which mockup draws each item of § 1 and § 7, and
what stands of each file in `mockups/`. The tables have been kept since 2026-09; the appendix
had no checklist.

The checklist, drafted this day and accepted by the user as drafted ("this checklist looks
good"): 1, the § 1 table, twenty-one rows, each naming the right mockup and the right place
on it, checked against the files and against what §§ 2 to 6 ruled after the table was
written; 2, the § 7 table, nineteen rows, the same check; 3, things not drawn, about a dozen
in the tables, the finished card, the advanced panel and save to PDS among them, each either
drawn before it is built or built from the spec's words; 4, drawings not yet ruled as drawn,
each ruled as drawn or sent back; 5, §§ 2 to 6, whether their items get rows of their own or
a line saying their drawings are found through the § 1 and § 7 rows; 6, the mockups table,
thirty files, each file's standing right; 7, dates and history in the rows, whether they
stay.

Shown to the user with the draft, none of it ruled:

- For item 2, two rows of the § 7 table disagree with the mockups table. Item 10, the pin
  switch, reads "not drawn", and `ui-15-library.html` scene 4 is described as showing the
  collected app's tile "with the pin switch". Item 12, private data, reads "not drawn", and
  `ui-19-pane-errors.html` scene 5 draws the line under the private switch.
- For item 4, the mockups table names two drawings as not yet ruled:
  `ui-13-dashboard-modes.html` situations 6 and 7, and `ui-19-pane-errors.html` case 4 as
  redrawn 2026-11-20.
- For item 7, the one earlier word on dates is the status log's of 2026-09-21: "Dated ruling
  tags stripped from the spec's items; the decisions log carries the dates." It answered
  whether dated tags belong inside the spec's items. *Would need extending*: it named the
  items, not the appendix's rows.

No item ruled. No data side, no mockup changed, no row of Appendix B touched.

## 2026-11-21 (sixth) — Appendix B item 1 ruled: the § 1 table checked row by row; eight rows changed

Appendix B item 1 of `builder/ui-spec.md` asks that each row of the table for § 1 name the
right mockup and the right place on it. Each row was checked against the mockup files, against
§ 1's own text, and against what §§ 2 to 6 say of drawings. The table has twenty-two rows, the
header's and one per item; the checklist had said twenty-one. Fourteen stand as written.

Four rows named the wrong drawing:

- Item 17, changing an earlier answer. The row gave `ui-01-dialog-columns.html` as the only
  drawing of the paused dialog, "not redrawn on layout D". `ui-04-layout-d.html` draws it: its
  Workflow knob has a paused setting, where clicking an item shows its lines and the × shows on
  hover. The row names `ui-04`. The data type's form stays undrawn but for the line under its
  private switch, `ui-19-pane-errors.html` scene 5.
- Item 9, export and open a file. The row pointed at the "Open it" link on
  `ui-08-landing-tour.html`'s opening question, a scene replaced as the landing. The link is
  on the opening card, `ui-17-tour-owner-header.html` scene 9. The row called the shelf's tile
  undrawn; `ui-13-dashboard-modes.html` draws it. What follows the link stays `ui-08`'s
  sign-in card in its returning-visitor state. The replace confirm stays undrawn.
- Item 10, save to PDS. The row read "not drawn". `ui-11-notices.html` draws the mark reading
  "Saved", "Saving…" and "Unable to save" (scenario C) and its popover with Retry (scenario D
  step 2). "Changed elsewhere" and "Saved in this browser" stay undrawn.
- Item 11, after Generate. The row called the optional extras undrawn.
  `ui-22-library-contents.html` scene 4 draws the dialog with the three extras, the picture
  choice and the list of what will happen; the row names it beside `ui-02-incomplete.html`.

Four rows were right and incomplete:

- The header's row also names `ui-11` for the saved mark and `ui-23-builder-tour.html` for the
  "?" menu, and lists as not drawn the menu under the handle with Sign out (§ 2 item 1) and
  the menu's "Edit as text" entry (§ 1 item 8).
- Item 15's row lists as not drawn the Inlay component list with its "show incompatible"
  toggle (§ 2 item 4) and the sentence under a name already in use (§ 2 item 5).
- Item 21's row also names `ui-23` for the builder's welcome notice (§ 2 item 11), and
  `ui-17` and `ui-23` for the tour.
- Item 12's row also names `ui-24-builder-responsive.html`, the later ruled drawing of the
  same accordion, where the phone card carries the desktop card's buttons.

§ 1's text disagreed with the table in three places, the table right in each: item 1 gave
`ui-14-landing-picture-background.html` as the landing's drawing, replaced by `ui-17` on
2026-10-23; items 9 and 10 each ended "Not drawn." The user ruled that the eight row changes
stand and that the three lines be corrected with them, § 1 being settled: "yes these eight
row changes stand, and § 1's three stale lines should be corrected with them".

Carried into the mockups table the same day, at the user's word that a row naming the wrong
drawing is this item's to fix wherever it stands: the row for `ui-01` no longer reads "still
the only drawing of the paused mode (item 17)", and the rows for `ui-04`, `ui-08`, `ui-11`,
`ui-13`, `ui-17`, `ui-22`, `ui-23` and `ui-24` name the § 1 items newly given to them.
Appendix B item 6, the check of every file's standing, is still open.

No data side, no mockup changed.

## 2026-11-21 (seventh) — Appendix B item 2 ruled: the § 7 table checked row by row; eleven rows changed; case 4 of `ui-19` ruled as drawn

Appendix B item 2 of `builder/ui-spec.md` asks the same check of the table for § 7, the
personal page, as item 1 asked of the table for § 1. Each of its nineteen rows was checked
against the mockup files and against § 7's text. Eight stand as written: those of items 2, 4,
8, 9, 11, 13, 16 and 19.

Four rows said something wrong:

- Item 10, the pin switch. The row read "not drawn". The switch, "stay on this version", is
  on a collected app's tile in `ui-15-library.html` scene 4 and in
  `ui-13-dashboard-modes.html` situation 6; the note on a followed app whose update asks a
  new permission is `ui-13` situation 7.
- Item 12, private data. The row read "not drawn". The standing line under the private
  switch is drawn in `ui-19-pane-errors.html` scene 5. Still not drawn: the app's own notice
  that its private features are unavailable, and the second line for a person not signed in.
- Item 5, viewer mode. The row gave `ui-13` situation 5 for the refused placement; that
  situation is the new person's empty page. The refused tile is in situation 2 on the public
  side, `#a2-pub`, in an earlier form, not dimmed, the reason standing on the tile. The ruled
  form, dimmed with the reason on hover, is `ui-21-viewer-mode.html` scene 3.
- Item 15, errors. The "Replaced" column listed `ui-13` situation 7, which is current, the
  row for item 9 naming it. The row now mentions it as the same shape of note and lists
  nothing as replaced.

Seven more rows were right and left out things § 7 itself calls not drawn or draws elsewhere:

- Item 1: the row named only scene 9 of `ui-17-tour-owner-header.html`; points 6 and 7, the
  tour's words and the example apps, are drawn in scenes 1 to 8, and the stranger's view at
  `#visitor`.
- Item 3: an app opened alone is drawn on a phone only, `ui-16-narrow-page.html` phone 4.
- Item 6: the question asked on leaving with changes not saved (point 5) is not drawn.
- Item 7: the row read "nothing to draw". Not drawn: the first-time notice at the first
  opening of arrange mode (point 2), and where a person chooses the page's background
  (point 6).
- Item 14: the shelf shrunk to a strip is not drawn.
- Item 17: not drawn are the generate dialog for an app already listed, and the shelf tile's
  "Listed in the library" line with its "Remove listing" link.
- Item 18: the change back to the person's own workspace at Finish or Skip is not drawn.

The row for item 15 also gained what it left out: case 8, the second line under the private
switch, and a phone.

The user ruled that the eleven changes stand, with the paragraph above the table and the
matching rows of the mockups table: "yes, those stand, and the paragraph stands and the
matching rows of the mockups table corrected alongside". Asked whether the wrong pointer
inside `ui-21`'s own note should be fixed in the mockup: "fix the wrong pointer in ui-21's
note". And, the paragraph above the table saying every item's drawing is ruled as drawn while
case 4 of `ui-19`, redrawn 2026-11-20, waited: "Let's go ahead and rule case 4 of ui-19 as
part of this, so nothing is unresolved". Case 4 is ruled as drawn: the three sentences and
the two buttons, Approve this version again and Follow the latest version, which are § 7
item 15 case 4's words exactly.

Changed with the rows: the paragraph above the table, which now dates case 4's ruling and
sends what the rows list as not drawn to the checklist's item 3; § 7 item 15's closing
paragraph, where case 4 no longer reads "not yet ruled as drawn"; and four rows of the
mockups table, those for `ui-13`, `ui-15`, `ui-19` and `ui-21`. The row for `ui-13` had also
called situations 6 and 7 "not yet ruled"; they were ruled as drawn 2026-10-26 (that date's
entry), and the row now says so. In `mockups/ui-21-viewer-mode.html` the note under scene 3
points to mockup 13's situation 2 on the public side.

Noticed in the check, and corrected at the user's word: § 7 item 10 still carried the
2026-09-23 wording for an update that asks for more, "the page stops, shows what changed, and
asks". Later rulings replaced it and agree with one another: the permission "is asked for
again from the pane", the app running meanwhile (2026-10-12, item 9 point 5); the drawing,
`ui-13` situation 7, ruled as drawn with the words "it runs as before until you allow it"
(2026-10-26); "The app runs on with the permissions it has" (2026-11-20, § 6 item 24). Item
10's sentence now says what item 9 point 5 says, and the copy of it in `notes/roadmap.md`
(C11, the versions paragraph) with it. No new ruling.

No data side. One mockup changed, `ui-21`, a note's words only.

## 2026-11-22 — Appendix B item 3 ruled: the things not drawn, six drawn first and twenty-two built from the words

Appendix B item 3 of `builder/ui-spec.md` asks, of every screen or part the tables call not
drawn, whether it is drawn before it is built or built from the spec's words. Thirty-one were
gathered, from the two tables and from the text of §§ 1 and 7, and each was looked for in the
mockup files. Three have nothing to draw: undo, of which the first version has none (§ 1 item
19); the arrangement records (§ 7 item 7); and the public page's DID address and its redirect
(§ 7 item 4 point 1), which only the item's text mentions. The other twenty-eight are still
not drawn.

The user was given a recommendation for each and ruled "all as recommended".

Drawn, and ruled as drawn, before it is built, six:

1. The finished card (§ 1 item 7), both states. Its sentences and its three button labels
   were never ruled.
2. The generate dialog running, done, and for a person not signed in (§ 1 item 11): "On your
   dashboard" with its link, and the line saying new data types will not be published.
   `mockups/ui-02-incomplete.html` draws the dialog as it stood before 2026-10-09: a choice
   of three things to produce, no permission step among the running steps, and a done state
   that gives the address alone and names "the gallery". `ui-22-library-contents.html` scene
   4 draws the ruled dialog asking, and nothing draws it running or done.
3. Moving a component tile by taps on a phone (§ 1 item 12). The spec says taps can do it,
   not how.
4. The data type's form (§ 1 item 17). `ui-19-pane-errors.html` scene 5 sketches a name,
   three fields and the private switch as the setting for one line; the editing controls,
   the network lexicon and the delete × were never drawn or ruled.
5. Where a person chooses the page's background (§ 7 item 7 point 6). Nothing says where the
   control sits or what it offers.
6. The panes in rows and columns on the dashboard and the public page (§ 7 item 3 point 5,
   item 4 point 5), once roadmap C9 is specified.

Built from the spec's words, twenty-two: the menu under the handle; the ☰ menu open, with
"Edit as text" and save to PDS disabled for a person not signed in; the advanced panel; the
replace confirm; "Changed elsewhere" with Reload and Overwrite; "Saved in this browser"; the
address on the shelf tile; the notice at a first new data type for a person not signed in;
the Inlay list's "show incompatible" toggle; the sentence under a name already in use; an
app opened alone at desktop width; the question on leaving arrange mode with changes not
saved; the first-time notice at the first opening of arrange mode; the line about the
server's old copy with its waiting button; the generated app's own notice that its private
features are unavailable; the second line under the private switch for a person not signed
in; the shelf shrunk to a strip; case 8 of the pane errors; the pane that cannot run on a
phone; the generate dialog for an app already listed; the shelf tile's "Listed in the
library" line and "Remove listing" link; and the change from the example app back to the
person's own workspace when the builder's tour ends. Each has its words in the spec or
reuses a shape already drawn. One is owed words first: the notice at a first new data type
has neither its sentences nor its notice element ruled.

The list stands in Appendix B under the § 7 table, and the checklist's item 3 is marked
ruled.

Three table entries the check found wrong were corrected, as the user was told they would be:

- The header's row said only the "Edit as text" entry of the ☰ menu was not drawn. The menu
  is drawn open nowhere; `ui-04` and `ui-23` show its button alone.
- The row for § 1 item 11 named `ui-02` for the dialog asking, running and done. It now
  names `ui-22` scene 4 for the dialog asking, lists `ui-02`'s asking state as replaced
  (§ 7 item 6 point 6, 2026-10-09) and calls its running and done states an earlier form.
  The things not drawn move from the "Replaced" column to the row's "Not drawn". The row for
  `ui-02` in the mockups table is corrected with it.
- The row for § 1 item 15 said the Inlay component list was not drawn. `ui-09` scenario B
  shows five Inlay components as tiles under the built-in kinds; what is not drawn is the
  ruled list, the compatible components first and the rest behind the toggle.

The paragraph above the § 7 table no longer reads "No new drawing is wanted".

Appendix B item 6, the check of every file's standing, is still open; whether `ui-02`'s
running and done states count as replaced is that item's question.

No data side, no mockup changed.

## 2026-11-22 (later) — Appendix B item 4, the first of four: the returning visitor's sign-in ruled as drawn, without the ←; `ui-08`'s builder not built from

Appendix B item 4 of `builder/ui-spec.md` asks, of every current drawing never ruled as
drawn, whether it is ruled as drawn or sent back. Each current drawing was checked against
this log. Every drawing of § 7 is ruled (item 2, 2026-11-21). Of § 1's, four were drawn after
a ruling in words with no acceptance recorded: the returning visitor's sign-in in `ui-08`
(2026-09-22); deleting an item in `ui-04` (2026-09-24); the component whose data type was
deleted in `ui-02` (2026-09-24); and the generate dialog's Update button, breaking-change
warning and download-only state in `ui-02` (2026-09-25). Counted as ruled already: a drawing
the ruling was made on before the words "ruled as drawn" were in use (`ui-02`'s marks and
modal, `ui-04`'s layout, `ui-09` scenarios A and B, `ui-10` phone 2, `ui-11`); and the three
contrast values changed in six builder mockups on 2026-11-09, the option chosen that day
reading "the mockups updated". The user did not object to either count.

The first of the four, `mockups/ui-08-landing-tour.html` at `#signin-back` and `#savedapp`.
The user asked whether the file is the current tour. It is the early one: its scenes 1 to 8
are replaced, as the landing by `ui-17` and as the builder's tour by `ui-23`, and only its
sign-in scenes, 9 to 12, are current. The user then found the sign-in card the same as
`ui-17`'s but for what is behind it, and asked what was left to rule and whether the
background should be checked against the newest drawing. What the scene adds to the card is
the hint line, the builder behind the card with the saved app in it, and Continue opening
the builder on that app with no question cards, all ruled in words 2026-09-22. The builder
it draws is the old tour's simplified picture, with that tour's header, and does not match
`ui-04`, the builder's current drawing; § 5 item 7 point 1 has a worker take the look from
the drawing Appendix B names as current, which would have been this one.

Ruled by the user:

- The returning visitor's card and its hint line stand as drawn, and so does what Continue
  opens.
- The card has no ←. In the drawing it led back to the opening question, which this person
  never saw.
- Behind the card is the builder as `ui-04` draws it, muted, holding the saved app. `ui-08`'s
  picture of the builder is not built from.
- The same holds for `ui-08`'s other current scenes: where the builder stands behind a card,
  it is built as `ui-04` draws it.

Two more points, found while recording and ruled the same day. The user had been told the
three failure messages have the builder behind them. `ui-08` draws them so, but a first-time
visitor's sign-in card stands over the example page (`ui-17` scene 9, ruled as drawn), and
§ 1 item 2 still said of that card that the answer "sits in Answers behind" it and "stays in
Answers" through a failure, which was true of `ui-08` only.

- Behind a failed sign-in is whatever was behind the card before it failed: the example page
  for a first-time visitor, the builder for a returning one. The two sentences of § 1 item 2
  now say the answer is held and shows in Answers when the builder opens.
- A person who opened a file from the opening card meets the returning visitor's card (§ 1
  item 9). That card keeps its ←, which leads back to the opening card.
- The sign-in card's look is `ui-17`'s wherever it comes up, the line under the heading
  larger and brighter than fine print, as § 1 item 2 already ruled for both cards. `ui-08`
  drew that line small and dim, on the returning visitor's card too; it gives the words
  only, and the line was redrawn there to match.

### To apply

- `builder/ui-spec.md` § 1 item 2 (the app door's card, the failures, what follows, the
  returning visitor) and item 9; Appendix B's item 4, the rows for § 1 items 2 and 9 and the
  rows for `ui-08`, `ui-04` and `ui-17` — done 2026-11-22.
- `mockups/ui-08-landing-tour.html`: the ← hidden on the returning visitor's card, kept where
  the card follows the "Open it" link; the line under the heading larger and brighter; a line
  in the scene's note — done 2026-11-22, checked
  in headless Chrome.
- No data side.

## 2026-11-22 (third) — Appendix B item 4, the second of four: deleting an item ruled as drawn, with three changes

The second of the four drawings never accepted (Appendix B item 4 of `builder/ui-spec.md`):
deleting an item, drawn in `mockups/ui-04-layout-d.html` on 2026-09-24, the evening § 1
item 18 was ruled in words. It was checked against § 1 item 18 and § 3 item 3, and every kind
of deletion was run in headless Chrome. It matched on where the × shows, the confirm, what
goes, and the mark and hover text on what is left behind. Three things were put to the user.

Ruled by the user:

- The drawing stands as drawn, but for the three points below.
- A deleted data type's field list goes with its card. The drawing left the list in the box
  with no card above it, a slip.
- A data type has its × in both places: on its card in the diagram, on hover, as drawn, and
  in its form. § 1 item 18 had named the form only, the place a data type is edited; the
  drawing had put it on the card, the form not being drawn.
- An answer whose last requirement is deleted carries the same incomplete mark as an answer
  never made a requirement. The drawing read "answer · no requirement now" with no mark,
  while "Maybe later share it with my partner", never made a requirement, carried the mark
  and stood in the Generate list; § 3 item 3 has the engine ask about such an answer again,
  so the two are in the same state.

Applied with the third point and ruled by the user afterwards:

- Deleting a requirement that is an answer's last names that answer in the confirm, under
  the rule already in § 1 item 18 that the confirm names what will be left incomplete.
- The marked answer keeps the line "answer · no requirement now" and takes the hover text of
  the other one: "Not yet a requirement. Decide whether this is something the app must do, or
  leave it as a note."

One more thing not drawn, ruled the same day. The drawing shows the × on hover only. On a
screen without hover it always shows (§ 7 item 19), which is drawn for a slot on a phone in
`ui-26` and for no item. Appendix B item 3 had sorted every undrawn thing into drawn first or
built from the words, and this one was in neither list.

- An item's × always shown on a screen without hover is built from the spec's words, with no
  drawing. Item 3's count becomes twenty-nine things, twenty-three of them built from the
  words.

### To apply

- `builder/ui-spec.md` § 1 item 18; Appendix B's items 3 and 4, the row for § 1 item 18, the
  list of things not drawn (the data type's form, the × without hover), and the row for
  `ui-04` — done 2026-11-22.
- `mockups/ui-04-layout-d.html`: the field list removed with its data type; the mark, hover
  text and count for an answer left with no requirement; the confirm naming that answer; the
  note above the page — done 2026-11-22, checked in headless Chrome.
- Data side: see below.

### The engine's list, ruled the same day

Recording the third point showed that § 3 item 3's incomplete list, the only source of the
map's marks and of the Generate list, had no entry for an answer with no requirement. As
written the engine could not report the mark ruled above, nor the one already drawn on
"Maybe later share it with my partner" in `ui-02` and `ui-04`. The user asked for a view.
Put for adding the entry: the two drawings need it, § 3 item 3 having rejected the page
working out for itself what is unfinished; the engine already knows, since it asks its
question of any answer with no requirement not yet asked about; and the list already holds
unanswered questions of this kind, a data type with no identity chosen among them. The
alternative was to take the mark off both answers and out of the Generate list.

Ruled by the user: the engine's incomplete list gains an entry for an answer not yet made a
requirement or left as a note, whether never asked about or left so by a deletion. An answer
the person left as a note has been asked about and gets no entry. The preview of a deletion
returns the entry with the rest, which is what lets the confirm name the answer.

Applied: `builder/ui-spec.md` § 3 item 3, the list's groups and its data-side line — done
2026-11-22. Listed at roadmap C4: the engine's entry and the flow doc's at T19.

## 2026-11-22 (fourth) — Appendix B item 4, the third of four: the component whose data type was deleted ruled as drawn; `ui-02`'s builder not built from

The third of the four drawings never accepted (Appendix B item 4 of `builder/ui-spec.md`):
the component whose data type was deleted, added to `mockups/ui-02-incomplete.html` on
2026-09-24, the evening § 1 item 18 was ruled in words. In the example grocery app the
"Profile header" component stays in the Components column with the incomplete mark; its hover
text reads "Its data type was deleted. Bind it to a data type, or delete it; the Generate
list will ask."; the Generate list names it under Components with the same two sentences
less the last clause. It was checked against § 1 item 18, § 3 item 3 and the flow doc's
generation gate, and both states were rendered in headless Chrome. It matched: only the data
type goes, the component stays with the mark, the hover text says what is missing, the list
names it. The hover text is word for word what `ui-04` shows on the same deletion, ruled as
drawn earlier the same day.

The user pointed out that this is the case met in `ui-08`: the parts are drawn as ruled, on
an old picture of the builder. `ui-02` draws five columns of plain cards, the layout of
`ui-01`, which `ui-04` replaced. The earlier ruling named `ui-08` only ("where the builder
stands behind a card, it is built as `ui-04` draws it"), so it did not cover `ui-02` as
written. The user was offered the same ruling for this drawing alone or for everything
`ui-02` is current for: the marks, the Generate list and the empty-column note of § 1
item 6 (ruled 2026-09-15); this drawing; and the generate dialog's parts of § 1 item 11, not
yet ruled.

Ruled by the user:

- The component whose data type was deleted stands as drawn: the mark, the hover text and
  its row in the Generate list.
- The builder these sit on is built as `ui-04` draws it, and that holds for everything
  `ui-02` is current for. `ui-02`'s picture of the builder is not built from.

What follows from it: a card's second line in `ui-02` ("badge · no data type" on the Profile
header, "page · 2 components" on the page) is part of the old builder and is not built;
in `ui-04` a component is a picture tile with no such line.

Put to the user and not ruled on: the hover text's "the Generate list will ask" is loose,
since the list only lists and the choice between rebinding and removing comes from the dialog
when the person continues from the list. It stands as drawn; `ui-04` carries the same words,
and § 3 item 3 leaves the wording per case to the flow doc.

The generate dialog's parts in `ui-02` are the fourth drawing and are not ruled by this entry;
only the builder under them is settled.

### To apply

- `builder/ui-spec.md`: § 1 items 6 and 18; Appendix B's item 4, the rows for § 1 items 6, 11
  and 18, and the rows for `ui-02` and `ui-04` — done 2026-11-22.
- `mockups/ui-02-incomplete.html`: the note above the page — done 2026-11-22.
- Data side: none. The ruling is about which drawing is built from.

## 2026-11-22 (fifth) — Appendix B item 4, the last of four: the generate dialog's Update wording and warning ruled as drawn; the signed-out dialog sent back

The last of the four drawings never accepted (Appendix B item 4 of `builder/ui-spec.md`):
three parts of the generate dialog in `mockups/ui-02-incomplete.html`, drawn 2026-09-25 with
§ 1 item 11. Each was checked against § 1 item 11, § 3 item 7 and § 6 item 15, and rendered
in headless Chrome.

- Update. Once the app has been generated before, the button reads Update, the dialog's title
  is "Update Grocery List", its start button reads Update, and the list of what will happen
  says the new version replaces "the version there now".
- The breaking-change warning. A box above the buttons: "This change breaks existing records.
  The field quantity on Grocery item changed from text to a number. Items already written
  with text in that field will not load in the updated app.", then two ways out, going back
  and keeping the field as text, or updating anyway and fixing those items by hand.
- Download only. For a person not signed in the author box is empty, the two choices with a
  running app are grayed out with the hover reason "Needs a sign-in: a running app runs as
  its author", and the source download alone is offered.

Found:

- The dialog around the three is the old one, a choice of one of three things to produce,
  replaced 2026-10-09 by three tick boxes and drawn so in `ui-22` scene 4.
- The drawing's knob ties Update to a deploy. § 1 item 11's words, "Once an app is built the
  button reads Update", stand; since 2026-10-09 every generated app is built onto the
  dashboard, deployed or not.
- Above the button the drawing showed "deployed · grocery-list.appwizard.example". No ruling
  was found for it and `ui-04` does not have it; § 1 item 11 puts the address on the finished
  card and the shelf tile.
- The warning matches § 1 item 11. Its sentences are an example: what counts as a breaking
  change is roadmap C12's (§ 3 item 7).
- The signed-out dialog says it will publish two lexicons under the person's handle. § 6
  item 15 (2026-11-17) ruled that a person not signed in has nothing published and that the
  dialog's list says so. Appendix B item 3 already has this dialog drawn again in the form of
  `ui-22` scene 4 before it is built.

Ruled by the user:

- The Update wording and the warning box stand as drawn, and are placed in the dialog as
  `ui-22` scene 4 draws it. `ui-02`'s dialog is not built from.
- The "deployed · address" line by the button is dropped.
- The dialog for a person not signed in, as `ui-02` draws it, is an earlier form and is not
  built from; the drawing already owed takes its place.
- Two things in it are kept in that drawing: the author box starts empty, and the choices
  that need a sign-in are grayed out with the reason on hover, "Needs a sign-in: a running
  app runs as its author".

Appendix B item 4 is ruled in full with this entry.

### To apply

- `builder/ui-spec.md`: § 1 item 11, two places; Appendix B's item 4, the row for § 1 item 11,
  the list of things drawn first, and the rows for `ui-02` and `ui-22` — done 2026-11-22.
- `mockups/ui-02-incomplete.html`: the deployed-address line taken out; a note above the
  page — done 2026-11-22, checked in headless Chrome.
- Data side: none. The ruling is about what is drawn and built from; § 1 item 11's rules are
  unchanged.

## 2026-11-22 (sixth) — § 1 item 10 corrected to § 3 item 9: a new app is first saved when the builder opens

Found while checking §§ 2 to 6 for Appendix B item 5 of `builder/ui-spec.md`: § 1 item 10
(2026-09-24) said a new app is saved first after the name card. § 3 item 9 (2026-11-08) ruled
that a signed-in person's record is written the moment the builder opens, with the document
as it then stands, so that the builder's address always finds a record. § 1 item 10 had not
been changed to match.

Ruled by the user: § 1 item 10 is corrected to § 3 item 9.

### To apply

- `builder/ui-spec.md`: § 1 item 10, one sentence — done 2026-11-22.
- Data side: none. Roadmap C4's list already carries the record written at open
  (2026-11-08).

## 2026-11-22 (seventh) — Appendix B item 5, checked: eight things on no row; three ruled

Appendix B item 5 of `builder/ui-spec.md` asks whether the items of §§ 2 to 6 get rows of
their own or one line saying their drawings are found through the § 1 and § 7 rows. §§ 2 to
6 were read in full and the mockup files' text searched; the mockups were not opened in a
browser.

Found: everything those sections rule that a person sees is reached through a § 1 or § 7
row or the lists under the § 7 table, but for eight things.

- A failed step in the generate dialog, with its reason, Retry and Close (§ 2 item 3, § 3
  item 7, § 1 item 13). `ui-02`'s step list draws running and done only.
- An app that cannot be opened: the shelf tile with the reason and "Download as-is" (§ 3
  items 5 and 9, § 1 item 13). Drawn nowhere. § 1 item 13 shows the reason "wherever it was
  opened from", which says nothing for a person arriving at `/build/<key>` directly.
- The header while sign-in is under way, "signing in with a spinner" (§ 2 item 1). In no
  § 1 sentence and no mockup.
- The focus outline (§ 4 item 4 points 1 and 3). The color is ruled, the accent; thickness
  and offset are not; no mockup draws one.
- Moving things by keyboard (§ 4 item 4 point 1): how a picked-up thing looks and how its
  landing place is marked. `ui-04` draws the ghost column and the lock band; `ui-13` draws
  no drag under way.
- Icons in place of the mockups' text characters (§ 4 item 3 point 2).
- The spinner while the wizard waits on the network (§ 4 item 3 point 3), drawn only in
  `ui-02`'s step list.
- The nameless tile an abandoned New app leaves on the shelf (§ 3 item 9), with no words
  for what it reads.

Ruled by the user, three of the eight:

- The failed step is drawn in the generate dialog's drawing already owed (Appendix B item
  3), with three more states: a refused permission's row, which is neither done nor failed
  since the app is still built and placed (§ 1 item 11); the dialog opened again after
  Close, with the lexicons already published listed as such; and a deploy failed after the
  app is placed on the dashboard, the dashboard's copy then being the new one and the
  deployed copy the old. What the dialog says in the last is settled in the drawing.
- The keyboard's picked-up look: a component tile is drawn with its move by taps, the same
  pick-then-place act, in the drawing already owed; a pane moved and an app brought from the
  shelf are drawn with the pages' rows and columns, also already owed; the new column and
  the lock band need no drawing, `ui-04`'s ghost column and band being the look.
- An app's address: with no record, the not-found page of § 7 item 4 point 2, as § 3 item 9
  already gives every unknown path; with a record that is there and cannot be read, too
  big, malformed or from a newer version, a page of that shape with the reason, "Download
  as-is" and a link to the dashboard. Not chosen: opening the dashboard with the tile
  showing its reason.

Still to rule under item 5: the line itself; whether the header while sign-in is under way,
the focus outline, the icons, the spinner and the nameless tile are built from the words;
whether the tile of an app that cannot be opened and the page with its reason are drawn
first; and what a person not signed in gets at `/build/<key>`.

### To apply

- `builder/ui-spec.md`: § 1 item 13, two entries; § 3 item 9; § 4 item 4 point 1; Appendix
  B's item 5, the rows for § 1 items 11, 12 and 13 and § 7 items 4 and 6, and three entries
  of the list of things drawn first — done 2026-11-22.
- Data side, `notes/roadmap.md` C4, § 3 item 9's entry: what the page shows at
  `/build/<key>` with no record and with a record that cannot be read — done 2026-11-22.

## 2026-11-22 (eighth) — Appendix B item 5 ruled: one line; the remaining gaps built from the words; the sign-in card at an app's address

The rest of Appendix B item 5 of `builder/ui-spec.md`, after the three rulings of the entry
above. The user asked for recommendations on the four points left and accepted them as
given.

Ruled by the user:

- The line. §§ 2 to 6 get no rows; one line above the § 1 table says their drawings are
  found through the § 1 and § 7 rows. § 5 item 7 has a worker look a drawing up by screen,
  and the screens are § 1 and § 7 items.
- Built from the words, with no drawing:
  - the header while a sign-in is under way (§ 2 item 1), the worker's listed choice as an
    undrawn loading state (§ 4 item 6 point 3); § 1's header paragraph now names the state;
  - the focus outline, 2px with a 2px gap, in the accent on the wizard's dark screens;
  - the icons, with nothing to rule: Appendix B says the mockups' text characters stand
    for them;
  - the spinner, one everywhere, in the look of the one in `ui-02`'s step list;
  - an app with no name yet reads "Untitled app", on its shelf tile and in the builder's
    header until the name card is answered;
  - an app that cannot be opened: its tile in the shape of `ui-13`'s inline confirms, the
    page at its address in the shape of the not-found page of `ui-20` scene 2; the reason
    sentences are the worker's to write and list (§ 6 item 17).
- A person not signed in who opens `/build/<key>` meets the sign-in card with the line
  "Sign in to open this app."; after sign-in the address is tried again, and the app opens,
  or the not-found page or the page with a reason shows. The likeliest arrival is an app's
  owner whose sign-in lapsed, to whom not-found would read as the app being gone; every key
  gets the same card, so it reveals nothing; the sign-in return already carries the path
  back (§ 2 item 1). Not chosen: the not-found page.

Found while recording, and written as found:

- The outline's color on the personal page. The recommendation named the darker teal of
  `ui-13`'s arranging outline, `#0090a3`, not yet checked. Checked: it reaches 3.4 to 1 on
  the page's paper `#f5f1e8`, and falls short on the two tinted app panels of `ui-17` (2.9)
  and cannot be vouched for on a picture background. The spec therefore gives the bar, 3
  to 1 against what the outline sits on, and leaves the color to the build as a listed
  choice.
- The card at an app's address: recorded as standing alone with Sign in its one button,
  there being nothing to go back to and no app to continue with. These two details were
  filled in by the session, not asked of the user.

Appendix B item 5 is ruled in full with this entry.

### To apply

- `builder/ui-spec.md`: § 1's header paragraph; § 3 item 9; § 4 item 3 point 3; § 4 item 4
  point 1; Appendix B's opening paragraph and item 5, the rows for the header and § 1
  items 2, 13 and 20 and § 7 item 6, six entries of the list built from the words, and the
  rows for `ui-02` and `ui-04` — done 2026-11-22.
- Data side, `notes/roadmap.md` C4, § 3 item 9's entry: the sign-in card at `/build/<key>`
  for a person not signed in — done 2026-11-22.
- `README.md`: the next action — done 2026-11-22.

## 2026-11-22 (ninth) — Appendix B item 5, one more gap: the reason a file will not open is built from the words

Found while recording the entry above. § 1 item 13 of `builder/ui-spec.md` has a file that
is not a valid AppSpec refused with the reason shown in place wherever it was opened from:
the "Open a file" entry of the builder's menu, the "Open a file" tile on the shelf, or the
"Open it here" link on the opening card. No mockup draws the reason in any of the three
places, and neither list under the § 7 table had it.

Ruled by the user: built from the words, as the tile of a saved app that cannot be opened
is: a sentence giving the reason, in place, the wording the worker's to write and list
(§ 6 item 17).

### To apply

- `builder/ui-spec.md`: Appendix B's item 5, the rows for § 1 items 9 and 13, and the list
  built from the words — done 2026-11-22.
- Data side: none.

## 2026-11-22 (tenth) — Appendix B item 6 ruled: the mockups table checked; eleven rows reworded, notes in six files corrected

Appendix B item 6 of `builder/ui-spec.md` asks whether the third table, one row per mockup
file, gives each file's standing rightly: current, replaced or rejected, and for what. Each
of the twenty-eight rows (thirty files, the four in `looks/` sharing two rows) was read
against the two tables above it and against the file's own text; the mockups were not
opened in a browser.

Found: no file's verdict is wrong. Seventeen rows stand. Eleven needed rewording.

- Three worded the verdict wrongly. `ui-14` opened with "current" and said only later that
  `ui-17` replaced it. `ui-06` gave screen 1's chain without `ui-12`. `ui-01` named `ui-04`
  for its layout and modes and left out its card, replaced by `ui-09`.
- Seven were right that the file is current and left out things the first two tables give
  it: `ui-04`, the option rows (§ 1 item 15) and the way back with its label (§ 7 items 1
  and 2); `ui-08`, the not-signed-in header; `ui-13`, § 1 item 3; `ui-15`, the first-time
  notice (§ 1 item 21), the deck's shape (§ 7 item 17) and the header (§ 7 item 2);
  `ui-16`, § 7 items 2 and 4; `ui-17`, § 1 item 1 and § 7 item 1's other points; `ui-19`,
  the public page's pane (§ 7 item 4 point 4) and the line in the data type's form (§ 1
  item 17).
- `ui-02` still has the faint gray `#8585a0`, under an older variable name, which the
  2026-11-09 contrast change did not reach, and its row did not say so.

Found in the files' own notes, the rows being right: `ui-19` called case 4 not yet ruled as
drawn (ruled 2026-11-21); `ui-20` called the DID's address unruled (ruled 2026-11-14);
`ui-16` gave the breakpoint as 767px, assumed (1024px, 2026-10-30); `ui-13` situations 6
and 7 and `ui-15` scene 6 said "Assumed, not ruled" of drawings ruled as drawn 2026-10-26,
the assumptions with them; `ui-11`'s title said "drafts"; `looks/look-a-backgrounds.html`
called the background idea not ruled anywhere (ruled 2026-10-04).

Ruled by the user:

- The ten rewordings of the first two groups go in.
- `ui-02`: a line in its row saying its colors are an older set and are not built from,
  the look being `ui-04`'s. The file is not changed.
- The notes are corrected in the six current files. The looks file is left as a record.

Corrected while recording: the finding said `ui-01`'s Generate was replaced by `ui-02` and
`ui-22`. What `ui-01` draws is the Generate button and where it sits, which `ui-04`
carries; the row says that. The rows of `ui-11` and `ui-20`, not among the eleven, gained
a clause each saying their note changed, since the ledger check wants a changed file's row
changed. `ui-13`'s line that situation 7's words were first drafts was corrected with its
two "Assumed, not ruled" notes, being the same statement.

### To apply

- `builder/ui-spec.md`: Appendix B's item 6 and thirteen rows of the third table — done
  2026-11-22.
- `mockups/`: notes in `ui-13`, `ui-15`, `ui-16`, `ui-19` and `ui-20`, and `ui-11`'s title
  — done 2026-11-22.
- `notes/roadmap.md` C11: the line that called `ui-14` the landing — done 2026-11-22.
- Data side: none.
- `README.md`: the next action — done 2026-11-22.

## 2026-11-22 (eleventh) — Appendix B item 7 ruled: dates and the account of how a drawing changed come out of the tables

Appendix B item 7 of `builder/ui-spec.md` asks whether the dates and history in the table
rows stay. Counted: 129 dates in the three tables, in 8 of the § 1 table's 22 rows, 14 of
the § 7 table's 19 and 25 of the mockups table's 28. They were of three kinds: a date beside
a verdict or a pointer ("ruled as drawn 2026-10-26"); the account of how a drawing changed
("drawn 2026-10-28, reworked the same day", "since 2026-10-25 situations 6 and 7"); and what
a drawing replaced, was replaced by or had rejected, which tells a builder what not to
build from.

The one earlier word on dates is the status log's of 2026-09-21: "Dated ruling tags stripped
from the spec's items; the decisions log carries the dates." It answered whether dated tags
belong inside the spec's items. *Would need extending*: it named the items, not the
appendix's rows. So the question was put fresh, with three choices: take out the dates and
the account of changes; take out the account and keep the dates on verdicts; leave the rows.

Ruled by the user:

- The dates and the account of how a drawing changed come out of the rows. The words
  "ruled" and "ruled as drawn", the pointers to items, and what a drawing replaced, was
  replaced by or had rejected stay, without dates.
- The paragraphs around the tables are treated the same way.

Nothing is lost by it: every date taken out has an entry of that day in this log, but for
2026-10-21, the redraw of `ui-14` and `ui-15`, which is in `archive/status-log.md`.

How the ruling was applied where a row needed more than a date removed:

- A "since" line became a plain statement of what the file holds: `ui-13`'s row reads
  "Seven situations", `ui-16`'s "phones 6 and 7", `ui-04`'s names the Opened-from knob.
- A "moved into the wizard's header" line became where the switch is: `ui-14`'s row says
  so; `ui-15`'s already gave § 7 item 2's header in every scene, and the line went.
- `ui-23`'s row lost its account of two reworkings and opens with "current".
- `ui-05`'s "step 2 reworded" became "its step 2 carries § 1 item 2's heading and hint".
- `ui-02`'s line that the deployed-address line was taken out went; the § 1 table's row
  for item 11 still lists that line as replaced.
- `ui-11`'s clause that its title no longer says "drafts" went. `ui-20`'s clause on its
  note stays without its date, being a statement of what the note says.
- The paragraph above the § 7 table lost which drawing was ruled last.

Recorded with it:

- When the question was put the paragraphs were said to carry dates on four lines. The
  appendix's opening paragraph carried two more; they came out under the same ruling. Its
  last sentence now says the tables carry no dates.
- The checklist keeps its "Ruled" dates and the heading its date, as the items of the
  spec's other sections do. Not asked, not changed.
- Item 6's count was wrong: the mockups table has twenty-eight rows, not twenty-six.
  Fifteen were left as they stood, eleven were reworded, and the rows of `ui-11` and
  `ui-20` changed with their files. Corrected, by the user's word, in the checklist's item
  6, in the entry above (twenty-eight read; seventeen found standing, two of which then
  changed) and in the status log.

Raised, not ruled: `scripts/check-mockup-ledger.sh` fails when a mockup changes and its row
does not. Item 6 met that with a clause in the rows of `ui-11` and `ui-20` saying a note
had changed. With the account of changes out of the rows, a change to a mockup that
alters nothing its row says has no true thing to add. The script is not changed.

### To apply

- `builder/ui-spec.md`: Appendix B's opening paragraph, items 6 and 7 of its checklist, the
  three tables and the two paragraphs between them — done 2026-11-22.
- `mockups/`: none.
- Data side: none.
- `README.md`: the next action — done 2026-11-22.

## 2026-11-22 (twelfth) — the mockups-table check: a changed mockup's row is changed or marked checked

The entry above raised it: `scripts/check-mockup-ledger.sh` failed whenever a mockup changed
and its row in Appendix B's third table did not. With the account of changes out of the rows
(Appendix B item 7), a change to a mockup that alters nothing its row says left no true thing
to add to the row.

Three ways were put to the user: let a mark in the session's status-log entry, "`ui-11`
checked", pass the check, the mark it already takes for the rows around a changed one; keep
forcing a row change, which brings notes of changes back into the rows; or drop the check
for changed mockups, which lets a row go stale unseen.

Ruled by the user: the first. A changed mockup's own row is either changed or marked
checked. The mark says the row was read against the changed file and still says what
stands.

Made on main, not on a branch, by the user's word for this one change; the standing rule
that rule and process changes go on a branch is not altered.

Tried on a throwaway copy: nothing changed, silent; a mockup changed alone, fails and names
its row; the mark added, passes; a file in `looks/` changed, fails and names its row; a
mockup and its row changed, passes.

### To apply

- `scripts/check-mockup-ledger.sh`: the rule, its header and its message — done 2026-11-22.
- `builder/ui-spec.md`: the sentence in Appendix B's opening paragraph that gives the rule —
  done 2026-11-22.
- Data side: none.

## 2026-11-22 (thirteenth) — Appendix B settled

With all seven items of its checklist ruled, the user said Appendix B of
`builder/ui-spec.md` is closed, and its status reads `settled`. The six drawings it lists as
drawn before they are built are owed work, not items of the checklist.

Ruled with it:

- A few phrases of history without dates are left in the rows as they are: "step 2 of
  `ui-05` and `ui-06` reworded to match", "drawn for the first time" (twice), "the first
  drawing of § 1 item 11's dialog", "a knob for the dark one first drawn". Item 7 was put
  with dated examples and is not extended to them.
- The opening paragraph called the mockups table "the second table" and, in the next
  sentence, "that third table". It is the third; fixed.

### To apply

- `builder/ui-spec.md`: Appendix B's heading and the one word in its opening paragraph —
  done 2026-11-22.
- `README.md`: the next action — done 2026-11-22.
- Data side: none.

## 2026-11-22 (fourteenth) — the generate dialog drawn and ruled as drawn; the permission stays at Generate and waits for a press; "Stop generating"; "your PDS" in seven sentences

The first of the six drawings Appendix B owes was made: `mockups/ui-27-generate-dialog.html`,
the generate dialog running, done, for a person not signed in, with a step failed, a
permission refused, opened again after Close, and with the deploy failed after the app was
placed. It was then gone through with the user and ruled as drawn (below). Reading its
permission step, the user asked two things and ruled on both.

Ruled:

- The permission is still asked for at Generate (§ 7 item 9 point 2), where the dialog has
  just listed what the app will ask for. Found while drawing: the step cannot open the
  server's window by itself, as § 1 item 11 had it, since a browser lets a page open a
  window only in the few seconds after a press and the press of Generate is by then past.
  So the step waits, and a button in its row opens the window. Rejected: the app's pane
  asking the first time it runs, which would take the step and the blocked window out of
  the dialog and let Generate finish unattended, but end it on a pane that needs a
  permission instead of a working app.
- Three sentences that name the person's server say "your PDS": "Ask your PDS for the
  app's permission" (first drawn in `ui-22` scene 4's list; since item 6 below the step's
  label, the list's line being "Your PDS will ask you to allow the app."), the waiting row's "Your PDS
  will ask you to allow Weeknight plans", and § 6 item 24's line, now "Your PDS hasn't
  caught up with this update yet. This will be ready in a few minutes." The user asked
  whether the server meant was the PDS, and wanted that plain.

- Asked next about the three other on-screen sentences that said "your server", the user
  ruled the same for them: the two shelf confirms, "Your records stay on your PDS; collect
  it again to see them" and "Records you made with it stay on your PDS" (`ui-13`, § 7 item
  13), and § 6 item 22's reason, "Your PDS didn't grant private storage. It may not support
  it yet." No on-screen sentence in the spec or the mockups says "your server" now. The
  spec's own prose keeps "the person's server".

The drawing gone through with the user one thing at a time, fifteen in all, its scenes
and what it assumed; with the fifteenth the whole drawing is ruled as drawn, the words on
screen with it:

1. Scene 1, the look of the running dialog, moments 1, 2, 4 and 5: ruled as drawn. The
   dialog keeps its place, the fields and ticks give way to the list of what will happen as
   five steps run from the top, a step not reached faint with an empty ring, the running
   step with the spinner, a finished step ticked, the lexicons named one under the other
   below the first step, the heading "Generating Weeknight plans" over "This can take a
   minute."
2. Closing the dialog while it runs. Drawn with no button at all. The user asked what
   happens if it gets stuck, the internet going down for one. A lost connection fails the
   running step (§ 1 item 13), which brings Retry and Close; a step that hangs without
   failing had no way out. Ruled: while it runs the dialog has one button, "Stop
   generating" ("Stop updating" on an update), and no Close; and every step has a time
   limit, a step past it counting as failed with that as its reason, the length of the
   limit the build's to set and list. Stopping gives up the step in hand and runs none
   after it; it undoes nothing, and a step given up may still have landed, which does no
   harm since running a step again is safe (§ 6 item 20). On the label: the user would
   have "Stop generating" or "Cancel", never a bare "Stop", which he does not meet on the
   web. "Stop generating" is the chat tools' label and pairs with Generate; "Cancel" is
   the deploy tools' (GitHub Actions, Vercel, Netlify), where finished steps also stay,
   but here the dialog's first screen already has a Cancel that means nothing happens.
   Rejected: no way out but a failure; a Close that leaves the run going, which needs a
   notice outside the dialog for the result; "Stop"; "Cancel". Drawn for it and not yet
   gone through: the timed-out step as a second case of scene 4, and the dialog after a
   stop as scene 8.
3. Scene 1 moment 3, the permission step waiting: ruled as drawn, its words with it. The
   line under the heading reads "The app is built and on your dashboard. One step needs
   you."; the row reads "Your PDS will ask you to allow Weeknight plans", with an arrow
   mark, not the spinner, the dialog waiting on the person; its button is "Review and
   allow", the words of the pane's button in `ui-13` situation 7, with "opens your PDS's
   own screen in a small window" beside it; "The rest follows once you have answered." at
   the bottom left; "Stop generating" stays.
4. The order of the steps: ruled as drawn. They run one at a time in the order the first
   screen lists them. Nothing else runs while the permission step waits; a failed step
   stops the ones after it, the listing after a failed deploy included; a refused
   permission does not (§ 1 item 11). Rejected: the deploy and the listing going ahead
   while the permission step waits, which ends sooner for a person who steps away but
   leaves the list no longer read from top to bottom.
5. Scene 2, done: ruled as drawn, its words with it. The heading becomes "Weeknight plans
   is built"; the list of steps stays, all ticked; under it a box of two rows, "On your
   dashboard" over "Opens your dashboard with the app in view." with the link "Open the
   dashboard ›", and "At its address" over the address with the link "Open the app ›", an
   app generated without the deploy having the first row alone; Close is the only button.
6. Scene 3, the first screen for a person not signed in. Ruled first, on the list of what
   will happen: the user found its lines, "Build the app", "Download the source as…", at
   odds with the future tense of their heading, and with two doers, the wizard building
   and the person downloading. Ruled: on the first screen each line is a sentence in the
   future tense with the thing as its subject, "The app will be built.", "The source will
   download as `weeknight-plans.zip`"; "Not published: your 2 new data types…" stands.
   The signed-in list the same: "2 lexicons will be published: …", "The app will be built
   and put on your dashboard.", "Your PDS will ask you to allow the app.", "The app will
   be deployed to its address.", "The app will be listed in the library with the wizard's
   picture." Changed in the three drawings of the first screen that are built from:
   `ui-27` scenes 3 and 6 and `ui-22` scene 4; `ui-02`'s list is left, its dialog not
   being built from, and its ruled "replacing the version there now" fits the new form
   unchanged. Once the run starts the lines are steps and keep their short labels, "Build
   the app and put it on your dashboard", a ticked "will be built" reading wrong. Rejected:
   the heading changed to "Generate will:" over the short lines, which leaves "download
   the source" with the wrong doer.
   Then the rest of the scene, its case with no private type: ruled as drawn, its words
   with it. The header has Sign in for the handle and "Saved in this browser"; the Author
   box starts empty; deploy and the listing are grayed out with their reason on hover;
   "Download the source" is ticked and cannot be unticked, with "what Generate makes
   without a sign-in" beside it, the download being all Generate makes for this person;
   under the list's first line, "Sign in and they are published under your own handle at
   the next Generate. Records this download has written under the placeholder names are
   left behind then."; Generate closes the dialog to the browser's download, so this
   person sees neither the running nor the done screen.
7. Scene 3, its case with one type marked private: ruled as drawn, its words with it. The
   list gains one line between "Not published…" and "The app will be built.": "The
   download will not ask for private storage, since the description of your private type,
   the nights you plan, is not published either.", and under it in small type "Its
   private features will show as unavailable. Signing in and generating again publishes
   the description, and the app then asks." (§ 6 item 15).
8. Scene 4, a step failed with an error: ruled as drawn, its words with it. The heading
   becomes "Generating Weeknight plans failed"; the failed step has the error mark, the
   lexicon published before it ticked "published" and the one that failed marked "not
   published", the steps after it faint and never started; under the failed step, inside
   the list, `ui-11`'s failure block in the error color: "Couldn't publish
   ana.kitchen.night", then "The first lexicon is published and stays published. Nothing
   after this step has run, and your app is as it was. Retry picks up from here.", then
   the reason as returned; the bottom row has Close and Retry, Retry the main button.
   Retry is in the dialog's bottom row and not in the failure block, where § 1 item 21
   puts it for a card: the bottom row is where this dialog's buttons are, and Close sits
   beside it.
9. Scene 4's second case, a step past its time limit: ruled as drawn, its words with it.
   As the error case, with two lines of the failure block changed: its first line reads
   "Publishing ana.kitchen.night took too long", and its reason "publish
   ana.kitchen.night: no answer within the time limit". The block does not say that the
   step may have finished unseen; running it again is safe (§ 6 item 20), so nothing the
   person does changes.
10. Scene 5, the permission refused by the person. One sentence reworded by the user: the
   note under the row reads "The permission wasn't granted. The app is on your dashboard,
   and its pane there asks again.", the draft's "all the same" after "dashboard" dropped.
   The rest ruled as drawn, its words with it: the heading "Weeknight plans is built", as
   after a clean run; the permission step with a dash in the warning color, neither tick
   nor error mark, its label "The app's permission was not given"; the note under it a
   plain one, not the failure block; the other four steps ticked, the deploy and the
   listing among them; in the result box, under "On your dashboard", 'Its pane says
   "needs a new permission", with a button that asks again.'; Close the only button, the
   pane's button being the way to ask again.
11. Scene 5's second case, an update whose new permission the PDS refuses while it holds
   its old copy of the app's permission file (§ 6 item 24): ruled as drawn, its words with
   it. The heading is "Weeknight plans is updated"; the first step reads "Publish 1
   lexicon", the new one ticked under it and, under that, "Already published: …" naming
   the others, as the first screen's list does; the build and deploy steps carry
   "replacing the version there now" and the last reads "Keep it listed in the library
   with the wizard's picture"; the permission step has the dash, its label "The app's new
   permission is not given yet", and under it § 6 item 24's two sentences and then "Until
   then the app runs with the permission it has, and its pane on your dashboard asks for
   the new one."; in the result box, under "On your dashboard", 'Its pane says "needs a
   new permission"; its button works in a few minutes.'; Close the only button. The step
   does not wait for a press here: the refusal comes before any window is needed, so the
   row never shows "Review and allow".
12. Scene 6, the dialog opened again after a failed run was closed: ruled as drawn. The
   description and the author are as they were; the list starts "1 lexicon will be
   published: …" with "Already published: …" in small type under it (§ 1 item 13); the
   three extras are back at their starting ticks, deploy on, the download and the listing
   off, although the listing was ticked for the run that failed. § 1 item 11's "The three
   extras are asked again each time" is said of an update; ruled here to hold every time
   the dialog opens, a failed first run included. Rejected: the ticks of a run that did
   not finish remembered, which has the wizard keep a failed run's choices and shows a
   person back days later ticks they do not remember; Retry is there for the same run
   again.
13. Scene 7, the deploy failed after the app was placed on the dashboard: ruled as drawn,
   its words with it. The heading is "Weeknight plans is built, but not deployed"; the
   first three steps are ticked, the deploy has the error mark and the listing is faint,
   not run; under the deploy, the failure block: "Couldn't deploy Weeknight plans to its
   address", then "The app is on your dashboard and works there. It is not at its
   address, and it is not listed in the library. Retry picks up at the deploy.", then the
   reason as returned, what stands said before what is missing; under the list the result
   box with the one row "On your dashboard" and its link, and no address row; Close and
   Retry, Retry the main button.
14. The builder's button after a run that did not finish. § 1 item 11 says "Once an app is
   built the button reads Update"; § 1 item 13 says of a failed run "the button stays
   Generate or Update as before", written with a failure before anything is built in
   mind. Ruled: the button reads Update from the moment the app is on the dashboard, the
   end of the build step, however the run ends after that. A run that fails, passes its
   time limit or is stopped before the build step finishes leaves the button as it was; one
   that does so after leaves it reading Update, and the finished card reads "On your
   dashboard". The dialog opened after scene 7's Close is the Update one, its build line
   with "replacing the version there now" and its deploy line without, nothing being
   deployed. The user asked whether she can then deploy without replacing the dashboard
   copy: only by Retry while the dialog is open; after Close, Update builds again from the
   builder, replaces the dashboard copy and deploys, which changes nothing for an app not
   edited since and sends an edited one to both places. Rejected: a deploy on its own,
   a new feature that lets the two copies differ, where § 1 item 11 has every update keep
   them the same version.
15. Scene 8, the run stopped by the person: ruled as drawn with two changes, its words with
   it. Pressing "Stop generating" stops at once, with no question first, since stopping
   loses nothing. The heading is "You stopped generating Weeknight plans"; the steps
   finished are ticked, the step given up has a square stop mark in place of the spinner,
   the rest are faint; under the stopped step a plain note, not the failure block,
   nothing having gone wrong; Close, and a main button that resumes at the stopped step.
   Changed by the user: the main button reads "Continue generating" ("Continue updating"
   on an update), the draft's "Keep generating" being what a button says to decline
   stopping a run still going, and "Continue generating" what ChatGPT showed beside "Stop
   generating" for an answer cut off; and the note reads "Stopped here. The two lexicons
   are published and stay published. Nothing after this step has run.", the draft's "and
   your app is as it was" dropped, since a step given up may still have landed (thing 2)
   and the app then be on the dashboard. Scene 4's failure block keeps its "your app is
   as it was", its failure coming before the build.

### To apply

- `mockups/ui-27-generate-dialog.html`: the three sentences; "Stop generating", the
  timed-out case and scene 8; the list's future tense; the two rewordings (things 10 and
  15); its notes marked ruled and its list of assumptions emptied and removed — done
  2026-11-22.
- `mockups/ui-22-library-contents.html` scene 4: the list's five lines — done 2026-11-22.
- `mockups/ui-13-dashboard-modes.html`: the two shelf confirms and the note that quotes
  them — done 2026-11-22.
- `builder/ui-spec.md`: § 1 item 11, the permission step and the three sentences; § 7 item 9
  point 2, kept at Generate and the rejection; § 7 item 9 point 5 and § 6 item 24, the line;
  § 7 item 13, the two confirms; § 6 item 22, the reason; § 1 item 11, the order of the
  steps, "Stop generating", the drawing named, the button reading Update from the end of
  the build step, the ticks starting afresh, the dialog for a person not signed in; § 1
  item 13, the failed step rewritten with the time limit and the button, and stopping
  added; § 3 item 7, a step timed out or given up; Appendix B, the § 1 table's rows for
  items 11 and 13, the generate dialog taken off the list of drawings owed, and the
  mockups table's rows for `ui-27` and `ui-02` — done 2026-11-22.
- `README.md`: the next action — done 2026-11-22.
- Data side: none; nothing ruled here is stored. § 3 item 7 carries the one line on how the
  run treats a step timed out or given up.

## 2026-11-22 (fifteenth) — the finished card drawn and ruled as drawn; centered and dimmed behind; Back, "Change something", Generate and Close; "Open the dashboard" once built, Update when changed since

The second of the six drawings Appendix B owes was made: `mockups/ui-28-finished-card.html`,
the finished card of § 1 item 7 with the description complete, with the app built, and
after its Close. The drawing had to decide eight things the spec leaves open, listed in its
last note, and was gone through with the user one thing at a time, on 2026-11-22 and
2026-11-23; with the last the whole drawing is ruled as drawn, the words on screen with it.

Ruled:

1. Where the card sits: in the center of the workspace, with no arrow, as the two cards
   before any item do (§ 1 item 15). Rejected: beside the Generate button, on its left with
   its arrow on the button, which was the drawing's first form, on the reasoning that the
   button is the one thing the last answer changed (§ 1 item 5). The rejected place stays
   in the file under its Place control.
2. The card's actions: Back, "Change something" and Generate as buttons and Close as a
   link, as first drawn, and what each does as first drawn: Back returns to the last
   question; "Change something" leaves the questions for the manual workflow (§ 1 item
   16); Close is the pause every card has (§ 1 item 5), the header reading "workflow:
   paused" with Resume; Generate opens the generate dialog. § 1 item 7's "save everything"
   is not said, saving being automatic since § 1 item 10. How the ruling was reached: the
   user asked what told the three apart, and was told that the last two overlap, a paused
   workspace already letting an item be edited or deleted (§ 1 items 17 and 18); the
   drafter's lean was to drop Close. The user first dropped "Change something" and kept
   Close, "it's clear that it will close the dialog, and 'Change something' doesn't make
   that clear", and the card was redrawn with Back, Close and Generate. That left a
   finished app no way into the manual workflow, where alone a person adds an item, drags
   a tile or edits a layout, and the user was asked whether Close should land there
   instead of paused. Told the difference between the two, paused holding the dialog's
   place and allowing an edit or a delete, manual allowing everything by hand and the
   wizard reading the app afresh on the way back, the user had the three put back "just
   as they were".
3. Once the app is built, the card's main button is "Open the dashboard". The drawing had
   Update there, to match the corner button (§ 1 item 11). The user asked whether there
   was ever a use for building again at once with nothing changed, and was told three,
   none the usual next step: changing the extras, which are asked afresh each time;
   finishing a run that failed or was stopped after the app reached the dashboard; and
   bringing back an app no longer served after 12 months unopened (§ 6 item 19). The corner
   button still reads Update. Drawn and not yet ruled: the card without any Update; the
   drafter's lean, Update on the card only when the map has changed since the last build,
   was not taken up or refused.
4. Ruled 2026-11-23: everything behind the card is dimmed. The drawing had the whole map at
   full brightness with nothing outlined, on the reasoning that the card is about all of
   it, and the corner Generate button working beside the card's. Asked whether the map
   stays lit, the user said "No, dim everything behind it". The Generate button is dimmed
   with the map, and nothing behind the card can be clicked while it is open, which is
   § 1 item 5's rule for every card; the button is enabled all the same, and works once
   the card is gone.
5. Ruled 2026-11-23: the words of the card before the build stand as drawn, the heading
   "Grocery list is ready to generate." and under it "Every question is answered and
   nothing on the map is left incomplete. Generate builds the app and puts it on your
   dashboard.", the second sentence being the builder tour's for Generate (`ui-23` scene
   12) turned to the present. The user: "the wording stands".
6. Ruled 2026-11-23: the built card stands as drawn in the three things about it not yet
   ruled. Its heading reads "Grocery list is built and on your dashboard." An app with an
   address shows one row under the heading, "At its address", the address and the link
   "Open the app", which is `ui-27` scene 2's second row; an app with none has no row. The
   card is 420px wide, 80px wider than other cards, so that Back, "Change something" and
   "Open the dashboard" fit on one row, the last a longer label than the Update first
   drawn there.
7. Ruled 2026-11-23: the built card says when the app has changed since it was built, and
   offers Update then and only then. As drawn the card said nothing of it and never
   offered Update, the corner button alone reading Update. The drafter's lean, taken: a
   person can change the app after building it, the card would go on saying it is built
   and on the dashboard when what is there is an older version, and the wizard can tell,
   the last generated AppSpec being kept in the app's record (§ 3 item 7).
8. Ruled 2026-11-23: that card as then drawn. Its heading reads "Grocery list has changed
   since it was built."; under it, "The version on your dashboard and at its address is
   the one you built before. Update builds the app again and replaces it.", without "and
   at its address" for an app with none; the dashboard and the address are each a row
   with its link, `ui-27` scene 2's two rows; and the main button is Update, in place of
   "Open the dashboard", which is the first row's link. The user: "it stands as drawn".

### To apply

- `mockups/ui-28-finished-card.html`: the card centered, the other place marked rejected;
  the built card's heading, its address row and "Open the dashboard", the card wider there
  so the three buttons fit — done 2026-11-22; everything behind the card dimmed — done
  2026-11-23; the built card for an app changed since the build, under the Since control —
  done 2026-11-23.
- `builder/ui-spec.md`: § 1 item 7, the labels, their form and what each does, the card's
  place, the dimming behind it, its words before the build, the built card's heading, row,
  width and main button, the card for an app changed since the build, and the drawing
  named; § 1 item 11, "says the same"; § 7 item 6 point 6, the link become the main button;
  Appendix B, the § 1 table's row for item 7, the finished card taken off the list of
  drawings owed, and the mockups table's row for `ui-28` — done 2026-11-23.
- `README.md`: the next action — done 2026-11-23.
- Data side: none new; nothing ruled here is stored, and whether the app has changed since
  the build is read from the last generated AppSpec the working record already holds (§ 3
  item 7).

## 2026-11-23 — moving a component by taps and by keyboard drawn and ruled as drawn; the buttons on a finger or pen tap at any width, never on a mouse click

The third of the six drawings Appendix B owes was made:
`mockups/ui-29-move-tile-taps-keys.html`, a component moved into a view, to a new place in
it or to another view without a drag, by taps (§ 1 item 12) and by keyboard (§ 4 item 4
point 1), in two working frames. The drawing had to decide seven things the spec leaves
open; they were listed to the user, who asked for the two about another view to be
explained and then said "this looks great to me". The whole drawing is ruled as drawn, the
words on screen with it.

Ruled:

1. Two button words. A tapped tile in Components shows "Place", since that adds the
   component to a view and the tile stays, as the drag in `ui-04` does; a tapped component
   already in a view shows "Move". The button picks the component up.
2. Every place a held component can land shows at once, a dashed strip in the accent, 24px
   tall, before and after each component and filling each empty slot, so the view grows
   while something is held. A slot holds a stack of components, as `ui-04`'s drop has it.
3. The picked-up component is filled in the accent, lifted and labeled "picked up"; a line
   names it, with "Put it back", pinned above Generate on the phone and under the diagram
   in the desktop frame.
4. Another view by taps: a tap on a view's tab shows that view with the component still
   held.
5. Another view by keyboard: the arrow keys move a solid strip reading "lands here", down
   or right to the next place and up or left to the one before; past a view's last place
   the mark goes on into the next view, whose tab opens, and from the last view round to
   the first. The other course told to the user, a separate key for changing views, was not
   taken.
6. Where the keyboard's mark starts: at the place after the component's own; for a tile, at
   the view's first empty slot.
7. While a component is held, the layout's "+ col" and "+ row" are dimmed and do nothing.
8. Each step is read out by a screen reader, in the sentences drawn under each frame, as in
   "Item list put above Add-item form in My list."
9. Where the Place and Move buttons show, which the drawing did not answer, drawing them in
   the phone layout only. The drafter's lean was on any tap or click at every width. The
   user: "I don't see what purpose it is to show the buttons on click if a user on a
   laptop, say, is trying to click and drag." Ruled: on a tap by finger or pen, at any
   width, a tablet held sideways included; never on a mouse click, which selects as before.
   The browser reports which of the three a press came from.
10. The keyboard at any width: the user, "as long as Tab reaches the component and Enter
    picks it up, and that works at any width, then that's what I'm asking for". No button
    shows for the keyboard.

### To apply

- `mockups/ui-29-move-tile-taps-keys.html`: its note, ruled as drawn and where the buttons
  show — done 2026-11-23.
- `builder/ui-spec.md`: § 1 item 12, the move by taps in words and the drawing named; § 4
  item 4 point 1, the move by keyboard in words; Appendix B, the § 1 table's row for item
  12, the drawing taken off the list of drawings owed, and the mockups table's row for
  `ui-29` — done 2026-11-23.
- `README.md`: the next action — done 2026-11-23.
- Data side: none new; a move changes the view's layout, whose record is roadmap C9's, and
  what a move at one screen size does to the other two layouts is left to the lock (§ 1
  item 4) and C9.

## 2026-11-23 (second) — the data type's form drawn and ruled as drawn; the corner × closes and Delete is a button; a check at Save for a removed field a list names; the engine's trial run extended to a changed item

The fourth of the six drawings Appendix B owes was made: `mockups/ui-30-data-type-form.html`,
the form a click on a data type's card opens (§ 1 item 17) and the way to delete the type
from inside it (§ 1 item 18), a working form over a sketch of layout D. The drawing had to
decide ten things; the user went through them one at a time. The whole drawing is ruled as
drawn, the words on screen with it.

Ruled:

1. Where it opens, as drawn: a panel beside the type's card with an arrow on the card, in
   the dialog card's frame, 480px wide, everything else dimmed and not clickable. Not
   chosen: a centered panel; the map left bright and clickable.
2. How a change is kept, as drawn: Save and Cancel; nothing changes in the app until Save.
   Not chosen: every change kept as it is made.
3. What it holds for a type the person made, as drawn: the name, several or one, the fields,
   Private. No description, no published address.
4. A field's row, as drawn: a name, the kind menu of ten rows, a "required" tick, a second
   line for a reference, a fixed set of values and a file. The user asked for the two second
   lines left out to be drawn, and ruled them as drawn: "Catalogs" with a chip each for a
   reference to an outside catalog, "any catalog" when none; "Each one has" over rows of the
   same shape for a list of smaller records, its kind menu without a list of smaller records.
5. A field's ×, as drawn: on hover, always shown without hover, no confirm. § 1 item 18's
   "every deletion asks" names five kinds of item and a field is none of them; it was not
   extended.
6. What becomes of a component that used a removed field. The user: "Can we check at 'Save',
   and if there is a component that used a remove field, show a warning before saving?"
   Found: the document records no fields per component for a type the person made, only the
   field a list is sorted by, filtered by or started from. Ruled within that: at Save the
   builder asks the engine what the changed type would leave incomplete, and shows the inline
   confirm in place of the buttons, "“Item list” is sorted by “addedAt”, which you removed. It
   will be marked incomplete.", with "Save anyway" and "Go back". A renamed field is carried
   into the lists that name it, with no warning.
7. Two things that ruling needed, both ruled. The engine's incomplete list gains an entry: a
   list naming a field that is gone. § 3 item 3's "it runs the deletion on a copy and returns
   the incomplete entries that are new" named a deletion only (*would need extending*); the
   user: "I rule that the trial run is extended to cover a changed item as well as a
   deletion". Not chosen: the builder working out for itself which lists name the field.
8. The wording "Left incomplete, with the mark:" in the delete confirm becomes "Marked
   incomplete:", everywhere it stood: `ui-04` and `ui-30`.
9. Deleting the type from the form. Drawn first as a × in the corner, with a control adding
   the word "Delete"; the drafter leaned to the word. The user: "let's leave the x, but use
   it to close the box, and let's place a Delete option in the bottom row opposite Save and
   Cancel". Ruled so, and as redrawn: Delete in the warning color; its inline confirm takes
   the bottom row's place; the × and Cancel drop changes not saved without asking. This
   changes § 1 item 18's 2026-11-22 line that the form has a ×.
10. A name already in use, as drawn, with four sentences: "Another data type is already
    called “Profile”. Choose a different name."; "This data type already has a field called
    “name”."; "This list already has a detail called “shop”."; "A name needs at least one
    letter or digit."
11. The "Working together" row, as drawn: shown only when the app reads the type from other
    people's repos; "The same ones" or "Each their own"; "not chosen yet" in the warning
    color until answered; "The same ones" adds the locked id field. With it the hover text
    for the missing answer, "No identity chosen. Pick which field tells one grocery item from
    another, or let the app number them.", the words of the superseded pick-a-field design,
    becomes "Not chosen: whether people work on the same grocery items. Open the data type
    and choose." in `ui-04` and `ui-02`; and the label "no identity yet" becomes "working
    together: not chosen yet" in `ui-04`, `ui-10`, `ui-23` and `ui-24`.
12. The adopted type's form, as drawn: the name changeable, the published address shown, the
    fields listed and locked, several or one read out, no Private switch.
13. The words on screen, as drawn, with one change: beside "Private", "each person's records
    can be read only by them" where the sketch had "only you can read these records", the
    records being the app's users' and not the builder's; `ui-19` scene 5 changed with it.

### To apply

- `mockups/ui-30-data-type-form.html`: the drawing and its notes — done 2026-11-23.
- `mockups/ui-04-layout-d.html`, `ui-02-incomplete.html`, `ui-10-narrow.html`,
  `ui-23-builder-tour.html`, `ui-24-builder-responsive.html`, `ui-19-pane-errors.html`: the
  wordings of 8, 9, 11 and 13 — done 2026-11-23.
- `builder/ui-spec.md`: § 1 item 17, the form in words and the drawing named; § 1 item 18,
  Delete as a button and "Marked incomplete:"; § 3 item 3, the trial run and the new entry;
  Appendix B, the § 1 table's rows for items 17 and 18, the drawing taken off the list of
  drawings owed, the form on a phone added to the list built from the words, and the
  mockups table's row for `ui-30` — done 2026-11-23.
- `README.md`: the next action — done 2026-11-23.
- Data side, on roadmap C4's list: the engine's trial run taking a changed item; the
  incomplete list's entry for a list naming a field that is gone; the rename carried into
  the lists that name the field.

## 2026-11-23 (third) — where a person chooses the page's background drawn and ruled as drawn; a color or a picture; a standing line in place of a fourth first-time notice

The fifth of the six drawings Appendix B owes was made: `mockups/ui-31-page-background.html`,
where a person chooses their page's background (§ 7 item 7 point 6), on Maya's dashboard
while arranging, in four scenes with a working panel. The spec said who chooses and where
the choice is stored, not where it is made or what a background can be; the drawing proposed
six things and the user ruled each, one at a time, with "yes". The whole drawing is ruled as
drawn, the words on screen with it.

Ruled:

1. Where: in arrange mode, a Background button in the wizard's header, left of Done, shown
   only while arranging, a small square on it showing the current background; a panel opens
   under it in the wizard's dark style. The same on the dashboard side and the public side.
2. When it takes effect: the page behind changes at once, as a preview; the change is held
   until Done with the rest of the arranging (§ 7 item 6 point 5), and leaving another way
   asks the same question. No Save in the panel; it closes on a click outside it.
3. What a background can be: a color or a picture, which closes roadmap C11's question. A
   color is one of eight swatches or any color from the browser's color picker. A picture
   is one file from the person's device, filling the page, cropped to fit, still while the
   page scrolls. No position, zoom or tint controls in the first version.
4. The text on the page: the name and handle sit straight on the background, so they are
   light or dark; the wizard picks whichever reads better and the person can switch it.
   Each app keeps its own colors.
5. Where a picture is stored: in the person's own repo, as a file anyone can fetch. The
   panel carries a standing line, "Saved to your repo, where anyone can see it.", in place
   of a fourth first-time notice. The wizard shrinks a large picture in the browser before
   saving it.
6. Before a person has chosen: a new page starts on the first swatch, cream with dark text.
   The user was reminded of the 2026-10-30 statement that no one background is the wizard's
   for everyone; a starting value each person can change stands with it.

Not drawn, built from the words: the panel on a phone, a sheet from the bottom as the status
sheet is; the public side, the same button and panel; a picture that cannot be read or
saved.

Ruled after, in words, the same day: a picture that fails shows a sentence in the panel
under the button, in the warning color. Not readable as a picture, found when chosen: "That
file isn't a picture the wizard can read. Choose another."; the page keeps the background it
had. Not saved to the repo, found at Done: "Your picture couldn't be saved. Press Done to
try again, or choose another background."; arrange mode stays open with every change in
hand, the panel opens to show the sentence, and nothing is saved, the rest of the arranging
included. Found and left unruled, the user's choice: what happens when Done cannot save for
any other reason, such as the network gone.

### To apply

- `mockups/ui-31-page-background.html`: the drawing and its notes — done 2026-11-23.
- `builder/ui-spec.md`: § 7 item 7 point 6, the six rulings and the drawing named; § 6, the
  entry for a picture's position, zoom and tint controls; Appendix B, the § 7 table's row
  for item 7, the drawing taken off the list of drawings owed, the phone and the failed
  picture added to the list built from the words, and the mockups table's row for `ui-31`
  — done 2026-11-23.
- `notes/roadmap.md` C11: the color-or-picture question closed; the arrangement record's
  entry on the data-side list now names the color or picture, the picture's file in the
  repo and the text's light or dark — done 2026-11-23.
- `README.md`: the next action — done 2026-11-23.

## 2026-11-23 (fourth) — a Done that cannot save while arranging: one banner whatever the cause, with "Stop without saving"

The third entry of the day left one thing unruled: what happens when a person arranging
their page presses Done and the save fails for a reason other than the picture. The user
ruled it the same day. The first proposal gave the person Done to retry and the question
asked on leaving; the user pointed out that every path either stayed on the page or tried
the failing save again, and that the one way out took two presses and went somewhere else.
"Stop without saving" was proposed in answer, drawn in `mockups/ui-31-page-background.html`
as scenes 5 to 8, and the scenes were ruled as drawn with "yes, they stand as drawn".

Ruled:

1. Whatever the cause, a Done that cannot save saves nothing, and arrange mode stays open
   with every change in hand.
2. The banner of § 1 item 21 comes up under the header in the warning color: "Your changes
   couldn't be saved. Press Done to try again.", the reason as returned after it in small
   text, and one button right after the text, "Stop without saving".
3. The network gone: the same banner, its reason "Can't reach the server.", in place of
   § 1 item 13's banner with Try now, since Done is the retry here and a banner carries at
   most one button.
4. The picture not saved: this banner as well, the user's ruling in words, "when the cause
   is the picture, that case should show this banner as well". The panel still opens on
   its own sentence, as the third entry rules.
5. "Stop without saving" drops the changes in hand, leaves arrange mode and shows the page
   as last saved. It asks nothing first. It is shown only in this banner.
6. Nothing retries by itself, the network coming back included, since a save also leaves
   arrange mode. Leaving another way while the save still fails asks the question of § 7
   item 6 point 5, and a "save your changes and continue" that fails keeps the person on
   the page with the banner.

Not ruled, the user's word: a page rearranged in another tab or on another device since
this one loaded it gets no rule of its own ("I don't think we need to create a special rule
... Ignore that.").

### To apply

- `mockups/ui-31-page-background.html`: scenes 5 to 8 and their notes — done 2026-11-23.
- `builder/ui-spec.md`: § 7 item 6 point 5, the ruling; § 7 item 7 point 6, the banner in
  the picture case and the picture not saved taken off what is not drawn; Appendix B, the
  § 7 table's rows for items 6 and 7, the list built from the words, and the mockups
  table's row for `ui-31` — done 2026-11-23.
- `README.md`: the unruled finding taken off the next action — done 2026-11-23.

## 2026-11-23 (fifth) — the spec's "Where we are" paragraph rewritten to an agreed checklist

The paragraph at the top of `builder/ui-spec.md` still said "Work order now: §§ 2 to 5",
written when only §§ 1 and 7 were settled. A checklist was drafted, amended once in
discussion, and accepted as drafted by the user; the paragraph was rewritten to it.

The checklist, every item met:

1. It says every section, §§ 1 to 7 and both appendices, is settled, and leaves the dates
   and item counts to the headings.
2. The line "Work order now: §§ 2 to 5, in order" goes.
3. It names the one drawing still owed: the personal page's panes in rows and columns,
   waiting on roadmap C9.
4. It says tasks are drafted next as § 5 sets out and that none exists yet; the intro line
   above it, "nothing here is a task yet", was read and still holds.
5. It keeps the pointer to `notes/decisions.md` for history.
6. It keeps the rule that a section closes only when its list is checked off and the user
   says so, reworded for a section reopened or added.
7. It carries no day-to-day status and points to `README.md`'s Current status for it.
8. No other file needed the same fix; `builder/README.md` was read and stands.

### To apply

- `builder/ui-spec.md`: the paragraph — done 2026-11-23.
- `README.md`: the next action — done 2026-11-23.

## 2026-11-24 — the generator spec opened: its file and its scope list

The user chose to begin specifying the generator (roadmap C12) while the first UI tasks are
drafted. A twelve-item scope list was proposed and accepted as drafted by the user; the spec
lives in a new file, `builder/generator-spec.md`, beside the UI spec, also the user's ruling.
The file lists what is already ruled elsewhere and does not reopen it. No item is discussed
yet.

### To apply

- `builder/generator-spec.md`: created with the list — done 2026-11-24.
- `notes/roadmap.md` § C12: status and pointer — done 2026-11-24.

## 2026-11-24 (second) — the engine makes every new item's id; the form and the collision rule

Out of drafting the first tasks (question 1 of the eight the drafting raised). The engine
makes no ids today: whoever answers supplies them, and a person in the browser cannot.
`builder/ui-spec.md` § 2 item 12 says "every id in the document is the engine's", given as
the reason the old id maker is left behind, never ruled as a point and silent on the form.

Ruled by the user, for every kind of item:

1. The engine makes the id when the answer carries none: the kind's letters, then one more
   than the highest number those letters carry anywhere in the snapshot (the document and the
   session ledger), counting ids and references, a reference left by a deletion among them.
2. An id handed in is still used, and is refused if it already appears as an id or as a
   reference.

The user's two questions shaped it. A counter kept for one session would hand out a deleted
item's id again in a later session, so the rule reads what is saved, not a counter. And a
hand-picked id such as `dt-event`, deleted with a reference left behind, is never remade from
a new item's name, since no id is made from a name; point 2 covers a script handing it in
again. Rejected: the browser session making ids; a per-session counter; UUIDs.

### To apply

- `builder/ui-spec.md` § 3 item 8: the ids amendment — done 2026-11-24.
- `notes/roadmap.md` § C4, the data-side list — done 2026-11-24.
- `schema/v0.md` § Validity, *Ids*; `notes/wizard-flow.md` *Template structure*; `archive/wizard-flow-updates.md` — done 2026-11-24.
- `tasks/12-engine-gives-a-new-answer-its-id.md`: redrafted for every kind, the refusal widened — done 2026-11-24 (still a draft).
- Found while redrafting: the engine already makes the id of a combined group from its name. Ruled by the user the same day: numbered like the rest. Written into task 12, step 7. Example 21 keeps `c-feed-viewer`, handed in by its replay as every example's ids are (ruled 2026-11-27): the examples' ids are picked by hand, and 21 shares this one with example 5.

## 2026-11-24 (third) — the widgets list removed from the schema

Found while giving every kind of item its id letters: no saved example has a widget, no
template makes one, and the engine only passes the list through. The list was inherited from
the old builder's NonDataElement and kept as a dormant door (2026-07-03, "awaits a
NonDataElement-only forcing example"). Since 2026-05-31 an interaction that touches no data
is a `do-ui` requirement, and example 3's timer, the case the list was kept for, is an `open`
component. The one thing a widget had that an `open` component lacks is being defined once
and pointed at by several components.

Ruled by the user: the `widgets` list and a component's `widgetId` leave the schema. A
component placed on several views covers reuse of one component; one definition shared by
several components is noted on the roadmap (§ E) until an app needs it. Rejected for now:
adding that pointer to `open` components today.

Left as they stand, being records of their day: the example write-ups under `examples/apps/`,
`tasks/checks/08.md`, `builder/transcription-notes.md`, `notes/reads-refactor.md`, and the
earlier entries of this file.

### To apply

- `schema/v0.md`: the list, `widgetId`, the conventions' and rules' mentions, the name rule's
  and *Ids*' entries; rules 18 to 84 renumbered 17 to 83 — done 2026-11-24.
- `notes/decisions-queue.md` DQ-72: its two rule numbers, now 20 and 27 — done 2026-11-24.
- `builder/ui-spec.md` § 3 item 8, the name rule's kinds — done 2026-11-24.
- `notes/wizard-flow.md` T12; `notes/big-picture.md`; `notes/roadmap.md` §§ B and E — done 2026-11-24.
- The engine's types and two pass-through lines: task 16, drafted.
- `.claude/agents/wizard-interviewer.md`: "+ widget" dropped from its line on what a component
  binds, on main at the user's direction; its summary of the old wizard's types still names
  the widget, being true of that code — done 2026-11-24.

## 2026-11-24 (fourth) — DQ-72: what is missing waits, what is wrong is refused

Task 08 gathered every rule `## Shape` states into one list a document must pass after each
answer. Two of them are unmet for a stretch of every ordinary interview: a component has no
realization between the question that forms it (T15) and the one that sets it (T12), and a
written type read from beyond the person's own repo has no `mergeIdentity` until T14. Checking
the other conditional rules against the question order found two more of the kind, an `enum`
field's `values` and an `object-list` field's `fields`, each an empty list until the next
question fills it, and one of another kind: a bare `parameterizes` edge can be left pointing at
a component that later gains an input, with no question to put it right.

Ruled by the user, as five principles and what follows from them.

1. A person is not blocked from continuing because the order of the questions leaves a
   required item unfilled while a question that fills it is still to come.
2. The check of the whole document is there to catch a broken rule that the questions still
   to come will not catch.
3. Whatever that check lets through is a hole, so nothing reaches generation between the two
   lists.
4. What is missing can wait; what is wrong cannot. A missing value is a hole; a value that
   breaks a rule is refused when it is written.
5. A rule may wait only where a question is pending that will meet it. Where none is, the
   engine refuses the answer or asks such a question.

What follows:

- `mergeIdentity`: a hole, as the engine already reports it; it leaves the working list.
- A component's realization: more than one is refused by the working check; none is a hole,
  a new one.
- An `enum` field with no values and an `object-list` field with no fields pass the working
  check and are holes, two new ones. Until now only the pending question stood in the way, so
  a document applied whole from the advanced panel could be generated with an empty list.
- A bare `parameterizes` edge whose target component declares an input: the answer that adds
  the input is accepted, the edge's question (T11, the input-to-read form) is asked again for
  that edge, and until it is answered the edge is a hole, a new one. Rejected: refusing the
  answer that adds the input, against principle 1.

A page that declares inputs and is opened from a list was left for its own ruling, the next
entry.

### To apply

- `schema/v0.md` § Validity, *The working document*: the `mergeIdentity` rule out, the
  realization rule "at most one", the edge rule's required half out, the list of what the
  check does not require; rules 21 to 83 renumbered 20 to 82 — done 2026-11-24.
- `notes/wizard-flow.md` T11; `archive/wizard-flow-updates.md` — done 2026-11-24.
- `builder/ui-spec.md` § 3 item 8: the amendment — done 2026-11-24.
- `notes/roadmap.md` § C4, the engine list — done 2026-11-24.
- `tasks/10-holes-in-the-schema.md` and `tasks/11-engine-holes-as-records.md`: eight holes
  in place of four; `tasks/09-engine-validator-answer-checks-name-rule.md`: DQ-72 no longer
  awaited — done 2026-11-24 (all three still drafts).
- `notes/decisions-queue.md`: DQ-72 moved to `archive/decisions-queue-resolved.md`;
  `tasks/README.md` *Needs your eye*: its line deleted — done 2026-11-24.
- The engine asking the edge question again: no task drafted yet.

## 2026-11-24 (fifth) — a list's edge to a page names no input

Left open by the entry above: must a list's `parameterizes` edge to a page name an input the
page declares, as an edge to a component must?

Ruled by the user: no. The edge to a page is always the bare id. A control's edge to a
component carries a value the person picks, and the component may declare several inputs, so
the edge says which it fills. A list's edge to a page carries one thing, the selected record,
as `## Shape` has it ("parameterizes it by the selected item"). A page's declared inputs are
other values, filled by a control on the page or by a starting source (2026-09-04, points 1
and 2). So a bare edge to a page is complete whatever the page declares: no hole, no question
asked again.

Noted gap, met by no example: a page that declares two inputs of the list's record type (a
page comparing two recipes, `left` and `right`), where the edge cannot say which one the
selection fills. Rejected for now: letting the edge name a page's input, a new form of the
edge and a question with one possible answer in every example so far.

### To apply

- `schema/v0.md` § Validity, *The working document*: the sentence and the gap — done 2026-11-24.
- `notes/wizard-flow.md` T11, the drill-down form; `archive/wizard-flow-updates.md` — done 2026-11-24.
- `notes/roadmap.md` § C4 and `README.md`: the "not ruled" lines removed — done 2026-11-24.

## 2026-11-24 (sixth) — DQ-73: every condition the schema states is checked; `origin` on any type; no field added to an adopted format

Task 08 listed the rules of the six kinds `builder/ui-spec.md` § 3 item 8 names. `## Shape`
also states conditions that fit none of the six. The worker filed some under the nearest kind,
and three were in no rule: one menu per app, no `inputs` on composed content, and a data
type's `origin` "meaningful ONLY on owned types (source:"new")".

Ruled by the user, in three parts.

1. Every condition the schema states on the document is in the list the check of the whole
   document holds. The kinds bar no condition from the list: they are headings only, and a
   new heading is added when a condition fits none. § 3 item 8 already read so, "the rules
   the schema states in prose", the six being what was found at the time.
2. `origin` may sit on any data type, new or adopted; the owned-only condition is dropped.
   DQ-30 (2026-06-14) set it when an adopted type could only be read. Since the reads ruling
   of 2026-09-01 an app may write records in an adopted format, and an `origin` is itself a
   statement that the app writes the type's records into the person's own repo. Rejected:
   keeping the limit until an example app needs it, since the first version is close and a
   clear use is enough; limiting `origin` to types the app writes, which refuses nothing the
   dropped condition allows.
3. The wizard adds no field to an adopted format. From the lexicon spec
   (atproto.com/specs/lexicon, "Authority and Control"): "Third parties can technically insert
   any additional fields they want into data. This is not the recommended way to extend
   applications, but it is not specifically disallowed." The risk it names is the format's
   owner later adding a field of the same name with another type. So the three fields the
   wizard adds on its own are never added to an adopted type: the shared `id`
   (`mergeIdentity:"system-id"`), the per-record source `_source` (`origin.provenance`) and
   the edited-since-import flag `_userEdited`. On a type the app defines all three work as
   before.

Not ruled: a repeating import into an adopted format.

### To apply

- `schema/v0.md`: the `origin` comment; the no-added-field note at `lexicon` and at the three
  fields; § Validity, the opening of *The working document* — done 2026-11-24.
- `notes/coverage-matrix.md` A8 — done 2026-11-24.
- `builder/ui-spec.md` § 3 item 8: the amendment — done 2026-11-24.
- `notes/roadmap.md` § C4, the engine list — done 2026-11-24.
- `tasks/09-engine-validator-answer-checks-name-rule.md`: waits on the completed list — done
  2026-11-24 (still a draft).
- `notes/decisions-queue.md`: DQ-73 moved to `archive/decisions-queue-resolved.md`;
  `tasks/README.md` *Needs your eye*: its line deleted — done 2026-11-24.
- `schema/v0.md` § Validity read against `## Shape` again and completed — done 2026-11-25.
- `notes/wizard-flow.md` T14 and T17 on an adopted type: no task drafted yet.

## 2026-11-25 — The wizard's own three fields: `id`, `importedFrom`, `userEdited`

The wizard adds three fields to a data type on its own: the shared id of a type several
people edit together, the per-record source of an imported record, and the flag that a
person has edited a record since import. The last two were named `_source` and
`_userEdited` since DQ-41 and DQ-42 (2026-06-27 and 2026-06-28), with no reason recorded
for the underscore; `id` never had one.

Ruled by the user: the three are named `id`, `importedFrom` and `userEdited`, none with a
leading underscore. The reasons given to him: each becomes a property of the lexicon the app
publishes, where plain camelCase names are the convention and other apps read them; the
underscore prevented no collision, since the name rule drops it when it compares two names;
one convention in place of two. `source` alone was passed over as a name a person may want
for a field of their own. With it, on a data type the app defines a field the person names
is refused when it folds to one of the three; a type adopted from a published lexicon keeps
its lexicon's names.

### To apply

- `schema/v0.md`: the names throughout `## Shape`; § Validity rules 103 to 105; the name
  rule — done 2026-11-25.
- `notes/wizard-flow.md` T17, `notes/coverage-matrix.md`, `notes/lexicon-ledger.md`,
  `notes/lexicon-samples/provenance.json`, examples #17 and #18 (the documents and their
  write-ups) — done 2026-11-25.
- `../appspec-wizard`: `src/templates/t17-origin.ts`, `src/templates/support.ts`,
  `src/types/appspec.ts`, the two fixtures, the replays of #17 and #18,
  `docs/replay-authoring.md`; typecheck and all 187 tests pass — done 2026-11-25.
- The refusal of a person's field that folds to one of the three: the flow doc at the
  field-naming step (T9) — done 2026-11-25. The engine: listed at `notes/roadmap.md` § C4; no
  task drafted yet.

## 2026-11-25 (second) — The readings made in completing the validity list

Completing the list in `schema/v0.md` § Validity against `## Shape` (DQ-73) took five
readings where the schema's words left room. The user ruled on each.

1. § Validity rules 103 to 105: a data type whose setting calls for one of the wizard's own
   fields must have that field. `## Shape` says only that the wizard adds it; a document
   written by hand could lack it, and the generated app could not then match up copies of a
   record. Confirmed.
2. § Validity rule 93: a component showing a read that returns several types carries no
   `union`, and may be of any realization. `## Shape` said "its component is a plain `list`";
   read literally that refused a community component or an open one there, an exception
   nothing else in the schema makes. Ruled: the looser reading. `## Shape` reworded in both
   places.
3. Every condition added to the list is placed as wrong, refused when written, and none as
   only missing (DQ-72): for none of them is a question still to come that would meet it.
   Confirmed.
4. § Validity rule 98: a field setting that belongs to one kind of field is refused on a
   field of any other kind (`refTarget`, `snapshotOf`, `values`, `tombstoneValue`, `accept`,
   `maxSize`, the nested `fields`, `authorities`). `## Shape` said where each applies and
   never that it is refused elsewhere, so the list first left them out. Ruled: refuse. Only
   a document edited by hand can break it; refused, the advanced panel names the field when
   the person applies the text; let through, the setting is ignored unseen and the generated
   app shows, say, a text box where a choice was meant. `## Shape` now states it.
5. § Validity rule 106: at most one forward-back navigation per app, beside at most one
   menu. `## Shape` stated the limit for the menu only, so the list first left it out; the
   ruling behind it (DQ-37, 2026-06-23, "max one menu / one forward-back per app") covers
   both, and the flow doc offers "forward-back (max 1)". Confirmed; `## Shape` now states it.

### To apply

- `schema/v0.md` § Validity rules 93, 98 and 106, and the matching comments in `## Shape`;
  `notes/wizard-flow.md`, the two places on a multi-type return's component — done
  2026-11-25.
- The engine's validator holds the list: task 09 (a draft).

## 2026-11-25 (third) — The task drafts' questions answered

Task drafting had left seven questions at the foot of four drafts; drafting the words task
raised an eighth. Put to the user one at a time and ruled. Where each lives now is in
brackets.

1. The engine side of `builder/ui-spec.md` § 3 item 8 is a chain of three tasks, not one:
   refusals as records with the name rule and the carried functions (task 09), the validator
   (task 17), the answer checks (task 18). Rejected: one task, where a failed review of the
   validator sends the answer checks back with it. [§ 5 item 10 point 2]
2. What makes a document unfinished is written in `schema/v0.md` § Validity, "The finished
   AppSpec". Rejected: the flow document, beside each question. [§ 5 item 10 point 2]
3. The Cloudflare worker, its config and its Vite plugin are not part of the setup task's
   tooling; they come in a task of their own ahead of the first step that calls a route.
   [§ 5 item 11 point 3]
4. The first path shows the first three questions in their finished words, written into the
   flow (task 19) and then the engine (task 20) first. Rejected, against the session's lean:
   the engine's placeholder words on the first path, the finished words after.
   [§ 5 item 5 point 2]
5. The second card's button reads "Open the workspace", and the label comes from the engine
   with the question's other words; a question that sets none gets Next.
   [§ 5 item 5 point 2, § 3 item 2]
6. After the third answer the first path shows no card, only until the build step that adds
   the fourth question's control. Nothing is ruled about the finished wizard, which goes on
   to the fourth question. [§ 5 item 5 point 2]
7. On each of the three cards the button cannot be used until an option is chosen or
   something other than spaces is typed, and no option is chosen in advance.
   [§ 5 item 5 point 2]
8. The third question's card in the workspace has a wording for each kind of app, the kind
   being known by then. "What would you like to build?" stays the landing's alone, asked
   before the kind is known; no person meets both. Rejected, against the session's first
   lean: the landing's wording on the workspace card too. [§ 5 item 5 point 2]

### To apply

- Tasks 09, 10, 13 and 15 redrafted; tasks 17 to 20 drafted; the index, the roadmap's task
  list and tasks 11, 12 and 16 brought into line — done 2026-11-25.
- The flow and the engine gain the words and the button label: tasks 19 and 20 (drafts).

## 2026-11-25 (fourth) — An open component not accepted is a ninth hole

Reading task 10, the user asked whether its eight holes still held after DQ-73. They do:
DQ-73 is about what is wrong, and the readings of 2026-11-25 (second), point 3, placed every
added condition as wrong and none as missing. One case was in neither list. `## Shape` says of
a component whose `componentType` is `"open"` that `acceptedAsTerminal` absent is "still a
blocking hole"; the eight did not name it, the engine does not report it, and
`builder/ui-spec.md` § 3 item 3's groups did not hold it.

Ruled by the user: it is a ninth hole, written with the other eight in task 10. Not taken:
leaving it for the later piece that builds § 3 item 3's cases.

### To apply

- `schema/v0.md` § Validity, the list of what the working document's check does not require;
  `builder/ui-spec.md` § 3 item 3, the incomplete list's groups; tasks 10 and 11 (drafts) —
  done 2026-11-25.
- `schema/v0.md` § Validity, "The finished AppSpec": task 10. The engine: task 11.

## 2026-11-25 (fifth) — A data requirement with no data attached is a tenth hole

The user asked for the pass the validity list had (DQ-73) to be made for the holes: `## Shape`
read through for every condition on a finished document. Every one is among the nine or among
`builder/ui-spec.md` § 3 item 3's cases, but for one. `## Shape` says a `do-data` and a `read`
requirement are "always data-bound", and that "an implicit-marked requirement may stay bare".
The question that attaches the data offers "skip for now", which writes nothing. So a
requirement of either type can be left with neither `dataTypeIds` nor `readIds`, and nothing
reported it.

Ruled by the user: it is a tenth hole, written with the others in task 10. A requirement
marked `realization: "implicit"` is not one. Not taken: leaving it for the later piece that
builds § 3 item 3's cases; not counting it as unfinished.

Not read in the pass: `notes/wizard-flow.md`, question by question, for what each skipped
question leaves behind.

### To apply

- `schema/v0.md` § Validity, the list of what the working document's check does not require;
  `builder/ui-spec.md` § 3 item 3, the incomplete list's groups; `notes/roadmap.md` § C4;
  tasks 10 and 11 (drafts) — done 2026-11-25.
- `schema/v0.md` § Validity, "The finished AppSpec": task 10. The engine: task 11.

## 2026-11-25 (sixth) — A data type with no fields is an eleventh hole

Found in the same pass as the tenth, by likeness and not from a stated condition: `## Shape`
said nothing of a data type's empty `fields`, while an empty nested `fields` of an
`object-list` field was already a hole. It arises two ways. A new type's field question is
skipped. An adopted type has no fields until a component picks some: unlike the existing
builder, which copies every field of the published format in at adoption, the wizard records
only the fields the app's displays use (DQ-19, 2026-06-04). The records themselves are read
and written under the published format's own identifier; the field list is the app's note of
what it uses.

Ruled by the user: a data type whose `fields` is an empty list is an eleventh hole, for a new
type and an adopted one alike.

Noted, not ruled: `builder/generator-spec.md` does not yet say how the generated app gets an
adopted format's full published definition.

### To apply

- `schema/v0.md`: the FIELDS comment in `## Shape`, and § Validity, the list of what the
  working document's check does not require; `builder/ui-spec.md` § 3 item 3, the incomplete
  list's groups; `notes/roadmap.md` § C4; tasks 10 and 11 (drafts) — done 2026-11-25.
- `schema/v0.md` § Validity, "The finished AppSpec": task 10. The engine: task 11.

## 2026-11-25 (seventh) — The flow read for what a skipped question leaves: four more holes

`notes/wizard-flow.md` was read question by question, at the user's word, for what each
question leaves in the document when it is skipped. Most skips land on one of the eleven
holes or on `builder/ui-spec.md` § 3 item 3's cases. Six cases did not; the user ruled on
five.

Ruled holes, with the eleven making fifteen:

1. A data type whose `origin.onConflict` is `"ask-user"` while no data type holds a
   `record-snapshot` field whose `snapshotOf` names it. The person chose to review each
   conflict and skipped T18, which makes the proposed-update type, the list and the form; the
   app would have the setting and nowhere to review. The condition is T18's own trigger.
2. A component whose `componentType` is `"checklist"` with no `componentConfig`: nothing
   says which field is the label and which the checkbox.
3. A view whose `componentIds` is an empty list.
4. A document whose `answers` is an empty list: an app with a name and a kind and nothing
   else.

Not added, by the user's word: a repeating import (`origin.refresh:"recurring"`) with no
`provenance:"per-record"`. The flow says to set the two together and the engine's note says
"not enforced here"; § Validity has no rule for it.

Ruled the same day (ninth): skips that leave no trace in the document. T13 and T16 are asked only
because of the whose-records answer, and T11's input-to-read question only because of T15's
"two linked components"; both earlier answers live in the session ledger. A skip there leaves
a plain read of the person's own records, or a control wired to nothing, and § 3 item 3
computes the incomplete list from the document. The engine has "skip for now" on T6 alone,
while `builder/ui-spec.md` § 1 puts it on every card.

The schema named no keys for a checklist's `componentConfig`; ruled the same day (eighth).

### To apply

- `schema/v0.md`: four comments in `## Shape`, and § Validity, the list of what the working
  document's check does not require; `builder/ui-spec.md` § 3 item 3, the incomplete list's
  groups; `notes/roadmap.md` § C4; tasks 10 and 11 (drafts) — done 2026-11-25.
- `schema/v0.md` § Validity, "The finished AppSpec": task 10. The engine: task 11.

## 2026-11-25 (eighth) — A checklist's setting: four keys

`## Shape` said a checklist's `componentConfig` is "a small field→role map" and named no
keys. The two examples with checklists (#2, #20) wrote `labelField` and `lifecycleField`, the
second naming an `enum` field such as pending / done / removed; nothing said which value is
the ticked one. The existing builder's `ChecklistConfig` has `labelField` and `checkedField`,
a yes/no field. A generator could not build a checklist from the document.

Ruled by the user, as drafted:

- `labelField`: a `text` field of the data type the checklist binds, shown as each row's text.
- `checkedField`: the field the checkbox reads and writes, a `yes-no` field or an `enum`
  field. The existing builder's name; `lifecycleField` is renamed.
- `checkedValue` and `uncheckedValue`: required when `checkedField` is an `enum` field, two
  different values of it, neither its `tombstoneValue`; refused with a `yes-no` field.
- A setting that breaks any of these is refused as wrong. A checklist with no setting at all
  stays a hole (seventh, point 2).

Not taken: taking the checklist item back out of the holes, which leaves a checklist nothing
can build and puts the same ruling off to the generator spec; leaving the keys to the
generator spec with the hole checking only that a setting is there.

Noted, not ruled: #20's two checklists remove a row by setting `status` to `removed`, and
their fields carry no `tombstoneValue`, so nothing in the document says which value means
removed.

### To apply

- `schema/v0.md`: the `componentConfig` comment and § Validity rules 108 to 111;
  `notes/wizard-flow.md` T12 and its update log; the two example apps, four files;
  `notes/roadmap.md` § C4; task 17's rule count and After line — done 2026-11-25.
- `../appspec-wizard`, the fixtures, three test files and the type: task 21 (draft). The
  checks: tasks 17 and 18 (drafts).
- The card that asks for the picks: not drawn (`builder/ui-spec.md`), noted on the roadmap.

## 2026-11-25 (ninth) — No skip on the questions that finish an answer the document does not hold

The case left open in the seventh entry. T13 and T16 are asked because the person answered
that a read shows a set of people, the whole network, or something worked out from other
data; T11's input-to-read question because the person answered at T15 that a control and the
read it drives are two pieces. Both earlier answers live in the session ledger. Skipped, the
document shows a plain read of the person's own records, or a control wired to nothing, and
both are legal, so the incomplete list (`builder/ui-spec.md` § 3 item 3, computed from the
document) cannot report them.

Ruled by the user: those cards offer no "Skip for now". Back reopens the earlier answer, so
the person finishes the thought or takes it back. It is an exception to
`builder/ui-spec.md` § 1 item 5, where every card has Skip.

Applied as written, to the questions when they follow the earlier answer. T16 reached from
the revisit-read event keeps its skip: the read stands as it was.

Rejected: writing the earlier answer into the document, two new fields in the schema with
their rules and engine work; counting every skipped question as unfinished, which would stop
the incomplete list coming from the document alone and lose the entries on export.

Left: a person who pauses on such a card and never resumes leaves the question outstanding
in the session only.

### To apply

- `builder/ui-spec.md` § 1 items 5 and 15; `notes/wizard-flow.md` T13, T16 and T11, and its
  update log; `notes/roadmap.md` § C4 — done 2026-11-25.
- The engine: no task yet. `mockups/ui-09-question-cards.html`, scenario "Who answers",
  still draws the shared Skip button; not changed.

## 2026-11-25 (tenth) — A record's path is keys and positions from the top (DQ-74)

Task 10 wrote the fifteen unfinished items into `schema/v0.md`, each with a path in the
general form `## Shape` uses (`dataTypes[].cardinality`), and did not say how the path in
one record points at one particular data type, component or field.

Ruled by the user: by position. A record's path is a list, the keys and positions from the
top of the document to the item or slot. It is written in the schema, and it holds for both
kinds of record: a refusal's (something wrong) and an unfinished item's.

Why: a field has a name and no id, so a path by id needs a second rule; task 09's draft
already gave a refusal's path this form, so the UI follows one form; and the engine makes
the records fresh from the current document, so a position does not go stale.

Rejected: by the item's id; leaving the form to task 11's task file, which would keep it out
of the schema.

Also ruled by the user, the same day: positions count from 0; where a slot is absent the
path is to where it would be.

The same day the user accepted the fifteen drafted sentences, with the fifth reworded to
"This component does not say yet what it shows or how."

### To apply

- `schema/v0.md` § Validity, "The working document" (on main) and "The finished AppSpec"
  (on branch `task/10`, with the fifth sentence); `builder/ui-spec.md` § 3 item 8; tasks 09
  and 11 — done 2026-11-25.

## 2026-11-26 — When a name is folded, only a to z and 0 to 9 count (DQ-75)

The name rule in `schema/v0.md` § Validity says a name is folded by dropping "every character
that is not a letter or a digit", and did not say which characters those are. Task 09 built
the folding from the two case helpers carried from the old wizard, which count only a to z
and 0 to 9.

Ruled by the user: as built. Only a to z and 0 to 9 count. A name written wholly in another
script folds to nothing and is refused.

Why, as discussed before the ruling: a lexicon's name segment allows only a to z and digits,
so with this rule two names the wizard tells apart never make the same identifier or an
empty one, and no second rule is needed for making identifiers.

Rejected: every letter and digit of any script.

Accented letters were ruled the same day (second).

### To apply

- `schema/v0.md` § Validity, "The name rule" — done 2026-11-26. The engine's folding
  (`../appspec-wizard` `src/engine/names.ts`, on branch `task/09`) already does this.

## 2026-11-26 (second) — An accented letter becomes its plain form before a name is folded

DQ-75 left one thing open: under it an accented letter was dropped, so "café" folded to "caf".

Ruled by the user: the accent is stripped first. An accented letter is one that Unicode
writes as a plain letter and a mark (é, ü, ñ, ç); the mark is dropped and the letter stays. So
"café" folds to "cafe": "café" and "cafe" are one name, and "café" and "caf" are two. A letter
with no such form (ø, ß, æ, ł) is still dropped, and no table of substitutions is kept.

Why: a person who types "Café" and later "Cafe" means one thing, and an identifier made from
the name reads "cafe". The folded result is still only a to z and 0 to 9, so DQ-75's reason
holds.

### To apply

- `schema/v0.md` § Validity, "The name rule" — done 2026-11-26.
- The engine (`../appspec-wizard` `src/engine/names.ts`): the marks are stripped in
  `toPascalCase`, which the folding and the identifiers are both built from — done 2026-11-26.

## 2026-11-26 (third) — The third question's words accepted as drafted

The third question, the first card in the workspace, asks for the first thing the app should
do, with a wording for each kind of app (2026-11-25, `builder/ui-spec.md` § 5 item 5 point 2).
No card is drawn for it, so task 19 wrote its words into `notes/wizard-flow.md` (T2) as drafts.

Ruled by the user: accepted as drafted, for the first time the question is asked.

- Title: "The first thing"
- When the app is mainly something people do: "What is one thing a person should be able to
  do in this app?"
- When it is mainly something people learn or look up: "What is one thing a person should be
  able to learn or look up in this app?"
- When both matter: "What is one thing a person should be able to do, or to learn or look up,
  in this app?"
- Explanation: "Write it in your own words; a sentence is enough. Give one thing for now. The
  wizard asks for the next when it has finished with this one."

Rejected: for the app where both matter, "What is one thing a person should be able to do or
find in this app?"

The words when the person starts a new thing (fifth) and when the wizard asks again (sixth)
were ruled the same day.

### To apply

- `notes/wizard-flow.md` T2, the draft marks removed — done 2026-11-26.
- The engine's template takes these words in task 20.

## 2026-11-26 (fourth) — The first card is answered only by picking a choice

The first card asks whether keeping and showing data is the heart of the app, and scenario F
of `mockups/ui-09-question-cards.html` draws it as a list of choices. The flow still said the
card was answered by typing, or by a choice; task 19 wrote the choices in and was not told
what that line becomes.

Ruled by the user: a choice from the list only. No typed answer.

Why: the card as drawn has no box to type in, and nothing is recorded, so typed words would go
nowhere.

### To apply

- `notes/wizard-flow.md` T0, Response mode — done 2026-11-26.

### A fourth choice, the same day

The card's three choices ran from "The heart of it" to "A small feature on the side" and
gave no answer to a person whose app keeps no data, which the wizard builds (example app 4,
the static info page). No earlier ruling left the choice out on purpose.

Ruled by the user: a fourth choice, last in the list, "It keeps no data", stored as `no-data`.
Like the others it is recorded nowhere and changes nothing that follows.

### To apply

- `notes/wizard-flow.md` T0, Options — done 2026-11-26.
- `mockups/ui-09-question-cards.html` scenario F's first card, and the same card in
  `mockups/ui-08-landing-tour.html` — done 2026-11-26.
- The engine's template (`../appspec-wizard` `src/templates/t0-fit-framing.ts`): a choice
  only, its choices the four stored values — done 2026-11-26. The labels come in task 20,
  whose text now names four.

## 2026-11-26 (fifth) — The third question's words when the person starts a new thing

The third question is asked in three situations: the first time; again each time the wizard
has finished with one thing; and when the person, in the middle of something else, starts a
new thing the app should do. One placeholder line once served all three. Task 19 replaced it
with the first situation's words and kept the second's, which left the third with none.

Ruled by the user: accepted as proposed.

- Title: "Another thing"
- When the app is mainly something people do: "What is another thing a person should be able
  to do in this app?"
- When it is mainly something people learn or look up: "What is another thing a person should
  be able to learn or look up in this app?"
- When both matter: "What is another thing a person should be able to do, or to learn or look
  up, in this app?"
- Explanation: "Write it in your own words; a sentence is enough."

### To apply

- `notes/wizard-flow.md` T2 — done 2026-11-26.
- The engine's template takes these words in task 20, whose text now names this situation.

## 2026-11-26 (sixth) — The third question's words when the wizard asks again

Each time the wizard has finished with one thing the app should do, it asks the third
question again, on a card with a way out: a choice saying the person has nothing more to add
(DQ-61). The flow had one line for it, "Is there anything else this app should do?", its
wording not settled, and no title, wording per kind of app or explanation.

Ruled by the user: accepted as proposed.

- Title: "Anything else"
- When the app is mainly something people do: "Is there anything else a person should be able
  to do in this app?"
- When it is mainly something people learn or look up: "Is there anything else a person should
  be able to learn or look up in this app?"
- When both matter: "Is there anything else a person should be able to do, or to learn or look
  up, in this app?"
- Explanation: "Write it in your own words; a sentence is enough. If there is nothing more,
  choose "That's everything". You can add more later."
- The way out: "That's everything"

### To apply

- `notes/wizard-flow.md` T2 — done 2026-11-26.
- The engine's template takes these words in task 20, whose text now names this situation.

## 2026-11-26 (seventh) — What the check of the whole document found on its first run

Task 17 gives the engine a check of the whole document after every answer. On its first run
it refused five things that existed before it, and the worker left two questions.

Ruled by the user, each as proposed:

1. Two saved documents of earlier runs in `../appspec-wizard` `sessions/` hold shapes since
   retired: `22-if-you-like.appspec.json` (2026-08-28, before the reads were rewritten) and
   `24-demand-sites.refactor.appspec.json` (replaced the next day by the `typed-inputs` copy,
   which passes). Both move to `sessions/archive/` unedited. App 22 has no current document
   until it is run again.
2. Three existing tests set up documents the rules refuse (a checklist setting naming a field
   its data type lacks; a list tied to a data type no requirement names; an answer to the
   origin question left from before 2026-09-01). Each has its setup corrected. Task 17 is
   widened to make these corrections itself.
3. The flow had no sentence for a name in use between two components or two reads. The
   worker's wording is accepted: "Another component is already called “<name>”. Choose a
   different name." and "Another read is already called “<name>”. Choose a different name."
4. The check of the whole document refuses a document that adopts one published lexicon
   twice.
5. A field named `id`, `importedFrom` or `userEdited` is not refused by the check of the whole
   document; that stays with each question's own check (task 18). Why: the wizard itself
   writes `importedFrom` and `userEdited` into documents, so the document does not show who
   named the field; rules 104 and 105 already check the wizard's own.

### To apply

- `notes/wizard-flow.md` T15 and T16, the two sentences — done 2026-11-26.
- `tasks/17-engine-validator.md`, Work items 3 and 4 with the Scope, Must not and Done check
  to match — done 2026-11-26. The corrections themselves are that task's work.
- `tasks/18-engine-answer-checks.md`, the three names at the field question — done 2026-11-26.

## 2026-11-26 (eighth) — A generated app is files a browser runs as they are

`builder/generator-spec.md` item 1, its first point. The old generator
(`../atproto-app-builder/src/generator/`) writes a TypeScript project: about 20 files plus one
per view and component, built with Vite, four atproto libraries fetched from npm. It runs only
after `npm install` and a build, which the old builder left to the person, since it handed
over a ZIP and deployed nothing. The new wizard also puts a running copy at
`/apps/{handle}/{app}` and loads the same files inside a person's page, so something has to
produce files a browser can run.

Three shapes were offered: (1) a source project as now, installed and built before each
deploy, in practice on a server; (2) ready-to-run files, plain JavaScript, HTML and CSS, the
libraries already packed into one file the wizard ships; (3) one fixed program, the same for
every app, that reads the AppSpec when it starts.

Ruled by the user: the second. Each view and component is still written out as code of its
own; nothing is installed or built after the generator writes; the ZIP holds the same files
that are deployed.

Why (the proposal's reasons, accepted): the ZIP and the deployed copy are one build with no
build step on a server; each app's own code stays readable in the download. The third leaves
a download nobody could change, and the first decides scope item 3, where the generator runs,
as "a server" before it is discussed.

### To apply

- `builder/generator-spec.md` § 1 point 1 — done 2026-11-26.

## 2026-11-26 (ninth) — A generated app is written in TypeScript; the deployed copy is that source with its types stripped

`builder/generator-spec.md` § 1 point 1, ruled again the same day. The eighth entry had the
generator write plain JavaScript and the ZIP hold "the same files that are deployed". That
clause was the proposal's own and had not been tested against the person who uses the ZIP: a
developer, who wants `package.json`, the build and test settings and typed source, as the old
builder gave them. The user caught it when the file list that followed dropped those files.

Ruled by the user: TypeScript. The ZIP holds the source as a normal project. The generator
strips the types from the same source, in the browser, with Sucrase, to make the deployed
copy; nothing is installed and no server builds, which is what the eighth entry was for and
still holds. The source imports the atproto libraries by their normal names: a developer's
copy gets them from npm, the deployed copy from packed files the wizard ships, named by an
import map in `index.html`.

Checked before the ruling, on the old generator's real output for a two-view sample app:

- Sucrase stripped all 12 source files and ran inside headless Chrome; about 206 KB, 48 KB
  compressed, loaded only at Generate. ts-blank-space also works, at about 3.6 MB.
- The three libraries the app imports pack to about 1.2 MB, 258 KB compressed. With the
  import map, the stripped app loaded in headless Chrome with no errors and its sign-in
  start-up ran.
- From the same source, `npm install`, the Vite build and the three generated tests passed.
- Needed of the templates: imports of the app's own files end in `.js`; nothing only Vite
  provides (`import.meta.env` in the old `environment.ts`); the packed library files list
  their exported names (446, 209 and 91).
- Not tested: a real sign-in; any browser but Chrome.

Found beside it: the old generator's output fails TypeScript's type check, 7 errors in the
sample, which Vite never runs. For scope item 11.

Costs accepted: the ZIP's source and the deployed files are no longer the same bytes, one
being made from the other; the source in the ZIP does not run until installed.

### To apply

- `builder/generator-spec.md` § 1 point 1, rewritten — done 2026-11-26.

## 2026-11-26 (tenth) — A generated app's files: two lists, one for each output

`builder/generator-spec.md` § 1 point 2. With TypeScript ruled (the ninth entry) the app
exists in two forms, so the question of its files was put for each, against who uses it: a
developer takes the ZIP; a browser, at the app's own address or inside a person's page, loads
the deployed copy.

Ruled by the user: accepted as proposed.

- The source project keeps every kind of file the old generator writes: `package.json`,
  `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`, `index.html`, `styles.css`, the four
  files of the app's frame, `src/config/environment.ts`, the files under `src/atproto/`, one
  file for each view and component, `lexicons/`, `README.md`, `tests/store.test.ts` and
  `.env.example`.
- Three of those stand until a later scope item rules: the test file (item 11); `.env.example`
  and the part of `vite.config.ts` that writes the sign-in permission file (item 4); the
  contents of the files under `src/atproto/` (item 6).
- The project gains `appspec.json`, the AppSpec the app was generated from. Nothing new is
  shown by it: the design is already kept in its author's repo.
- The deployed copy has `index.html`, `styles.css`, the `src/` files with types stripped, and
  the packed library files, and nothing else. Its `index.html` differs from the project's in
  two places (it loads `main.js`; it carries the import map), so the generator writes that
  file once for each list.

### To apply

- `builder/generator-spec.md` § 1 point 2 — done 2026-11-26.

## 2026-11-26 (eleventh) — What is carried from the old generator's code

`builder/generator-spec.md` § 1 point 3, the last of that item. The old generator is about
3,450 lines in 30 files and reads the old builder's saved state; the new one reads the
AppSpec, shaped differently. So each file was sorted by what it reads.

Ruled by the user: accepted as proposed.

1. Files that read nothing of the design, or only the app's name or its permissions (about
   1,150 lines: the build and test settings, `index.html`, the stylesheet, the screen helpers,
   start-up, the router, sign-in): carried as code, with the changes the ninth entry asks of
   the templates and their type errors fixed.
2. Files that read the data types (about 660 lines: the store, the type declarations, reading
   and writing records, the lexicons, the README): the structure carried, the input side
   rewritten for the AppSpec's data types; the lexicon file rewritten to the schema's mapping.
3. Files that read components, views and requirements (about 1,270 lines): not carried as
   code. The old code builds only a menu and a checklist in full, and the AppSpec has list,
   detail, form, table, groups, reads and navigation. Scope item 2 decides, with the old files
   as reference.
4. The Inlay code (about 1,200 lines): decided with scope item 2.
5. The exporters (about 210 lines): the ZIP writer with scope item 4, the GitHub exporter
   with item 9.

The old tests go where the code they test goes. Two cautions given with the proposal: scope
item 10 may replace the stylesheet and the screen helpers; and carried code is a starting
point, so this ruling is cheap to revise.

### To apply

- `builder/generator-spec.md` § 1 point 3 — done 2026-11-26.

## 2026-11-26 (twelfth) — A question's exit is a label in its own slot, not a choice

Raised by task 20's worker: the third question's re-offer has an exit, "That's everything",
and the task's list of a question's words had no place for its label. The worker added a
slot for it and asked whether the exit should instead be a choice with a stored value.

Ruled by the user: kept as built.

1. The exit's label is one of a question's words, in its own slot (`exitLabel` in the
   engine), apart from the choices.
2. The exit is not a choice. A choice is a value written into the document; the exit writes
   nothing there and is answered as before, `{ done: true }`.
3. The presented question carries the exit's label only, not the answer to send. The browser
   UI knows that answer itself, as it knows every question's answer shape.

### To apply

- `notes/wizard-flow.md` § Template structure, "A question's words" — done 2026-11-26.

## 2026-11-26 (thirteenth) — Adding another thing is not offered while the wizard's own "Anything else" card is waiting (DQ-76)

Raised by task 20. After the builder answers the third question, the wizard's own "Anything
else" card waits in line until that answer's follow-up questions are finished. If the builder
asks to add another thing in that time, the engine keeps the one waiting card where it is:
the request changes nothing, and the card that later arrives is "Anything else" with its
exit. DQ-76 asked which words that card takes. The user found the larger problem: a request
that has no effect.

Ruled by the user: the builder is not given the option to add another thing while the
wizard's own "Anything else" card is waiting.

1. While that card is waiting, the wizard asks on its own when the follow-ups finish, and
   that is the only way the next thing is taken.
2. After the builder chooses "That's everything", nothing is waiting, and adding another
   thing is offered. It brings the "Another thing" card, with no exit.
3. This revises one sentence of the 2026-08-17 ruling (DQ-61, sub-ruling 4), "The event
   survives as what it honestly is: a way to interrupt early, no longer the only door": it
   is no longer a way to interrupt. A real interruption, leaving one answer's follow-ups
   half done, was considered and not taken; it would reverse the order of one answer at a
   time (DQ-50).
4. DQ-76's case cannot happen, so the flow needs no words for it.
5. The browser UI withholds the control. The engine does not refuse the request: sent while
   the card is waiting, it still changes nothing. The UI tells whether the card is waiting
   from the snapshot's worklist.

### To apply

- `notes/wizard-flow.md` § T2, Trigger — done 2026-11-26.
- `builder/ui-spec.md` § 5, where the engine's events are listed — done 2026-11-26.
- `../appspec-wizard`: no change in behavior. Its code comments, in
  `src/engine/engine.ts` and `src/templates/t2-intent.ts`, reworded — done 2026-11-26.

## 2026-11-26 (fourteenth) — With no kind of app set, the third question takes the wording for `mixed` (DQ-77)

Raised by task 20. The third question's wording goes by the kind of app, which the second
question sets. The engine accepts the request to add another thing at any time, so the third
question can be asked with no kind set, and the flow gave no wording for that. No builder in
the browser reaches the case: the control is in the workspace, which opens after the second
question, and is offered only after "That's everything" (thirteenth entry). A caller driving
the engine from the command line can.

Ruled by the user: option 1. With no kind set, the question takes the wording for `mixed`,
as task 20 built it. The engine does not refuse the request, and no new words are written.

### To apply

- `notes/wizard-flow.md` § T2, Prompt — done 2026-11-26.
- `../appspec-wizard`: no change; `src/templates/t2-intent.ts` already does this.

## 2026-11-26 (fifteenth) — The two questions with no required part go on accepting an empty answer

Raised by task 18, before any work started. The task has each question refuse an answer
that arrives with a required part missing, and said so of all 26 questions. Two have no
required part: the first card (T0), whose `fit` is optional, and the external-catalog
question (T9-external-id), whose `authorities` list is optional and whose flow entry says it
"may be left empty". Two existing tests answer the first card with `{}`.

Ruled by the user: both stay as they are. An empty answer `{}` is accepted at each; a value
that is present is checked like any other. Task 18's check of a missing part covers the
other 24 questions.

Not ruled here: how Skip for now reaches the engine. `builder/ui-spec.md` § 1 item 5 puts
the button on nearly every card, and the engine takes a skip at one question only (T6), as
a value of its own. Whether these two questions keep accepting an empty answer is settled
with that ruling.

### To apply

- `tasks/18-engine-answer-checks.md`, Work step 1 and the Done check — done 2026-11-26.
- `notes/roadmap.md`, the entry on skips, the question added — done 2026-11-26.

## 2026-11-26 (sixteenth) — A break-down piece that names a requirement that does not exist is refused

Raised by task 18 as a wall. At the keep-as-one-or-break-down question (T3.5) a piece may
name an existing requirement by its id (DQ-59, 2026-08-16). The template looked the id up
and, finding none, went on without a word; one test, written with DQ-59 and listed only in
its To apply, held that. `builder/ui-spec.md` § 3 item 8 (2026-11-08) has each question
check that an id names an item that exists where the template does not already check, and
this template does not. The task forbade both dropping the check and editing the test.

Ruled by the user: refuse. An answer whose piece names no existing requirement is refused
with a record about the answer, and nothing is written. Task 18 changes that one test to
expect the refusal. No person meets this in the browser, where the id comes from a list; it
protects a caller that writes the answer as JSON.

### To apply

- `notes/wizard-flow.md` § T3.5, Attach arm — done 2026-11-26.
- `tasks/18-engine-answer-checks.md`, Must not and the Done check — done 2026-11-26.
- `../appspec-wizard`: with task 18.

## 2026-11-27 — A question's choices are one list, each with its value and its label (DQ-78, in part)

Task 20 gave the first two questions' choices their card words in a second list
(`choiceLabels`) beside the list of values (`choices`), in its own words so that "no
existing test, replay or driver call changes". Every value was written twice. In most other
questions the one list holds draft phrases that are not the values the answer carries, so
task 18 could check only that the answer's part is there (DQ-78).

Ruled by the user, in two parts.

1. One list. A choice is one object holding its value, its label and a second line when it
   has one. Code is not given a shape in order to leave existing tests unchanged; the tests
   that read the old form are changed.
2. Of DQ-78's options, the first, question by question: a question whose values are already
   known lists them now, each with today's phrase as a draft label, and its check reads
   that list. Only the labels change when the card's words are written. Not taken: a
   separate table of allowed values inside each check, a stopgap.

The twelve questions task 22's first draft left without values, sorted:

- One choice, one value: T19, once its list goes by the kind of thing it is about.
- One choice sets two parts of the answer: T6 (an existing data type is `choice` and
  `dataTypeId`), T9 (a reference is `fieldType` and `refTarget`), T12 (a building block is
  `realization` and `componentType`), T11 (`species` and `open`).
- Answered over several steps, or by the answer's shape: T3, T10, T13, T15, T16, T9-enum.
- A list that stands for nothing: T8's "yes" and "no"; the answer is a name.

Open, and still DQ-78: whether a choice's value may be more than one part of the answer,
which the four two-part questions need; and what the several-step questions check until
their cards are drawn.

### To apply

- `tasks/22-engine-one-list-of-choices.md`, T19 added to the table — done 2026-11-27.
- `notes/decisions-queue.md` DQ-78, narrowed to what is open — done 2026-11-27.
- `../appspec-wizard`: with task 22.

## 2026-11-27 (second) — A choice's value is the piece of the answer it settles

The first entry of the day left open whether a choice's value may be more than one part of
the answer. Four questions need it: at the field question, "reference to Grocery item"
settles both the field's kind and the data type it points at. A plain value also left
unsaid which part of the answer it belongs to; nothing in `builder/ui-spec.md` or the
drafts of tasks 14 and 15 says how the browser would know.

Ruled by the user: the wider form, for every question. A choice's value is an object of
the answer's own keys, `{ fit: "core" }` or `{ fieldType: "reference", refTarget: "dt1" }`.
A caller builds an answer from the picked choice's value plus what the person typed, the
same way on every card, and a question's check is that the answer holds one of the offered
values. Not taken: the wider form for the four only, which would leave two forms.

With it T6, T9 and T12 take their values in task 22, beside T19. T11 does not: its list
covers one of its two cases (what selecting an item does) and not the other (which read an
input drives), so it stays with the questions that wait.

Still open, DQ-78: what T3, T8, T9-enum, T10, T11, T13, T15 and T16 check until their
cards are drawn.

### To apply

- `tasks/22-engine-one-list-of-choices.md`, the form, the table and the check — done 2026-11-27.
- `notes/decisions-queue.md` DQ-78 — done 2026-11-27.
- `../appspec-wizard`: with task 22.

## 2026-11-27 (third) — The eight questions whose choices wait for their cards keep their checks as they are (DQ-78 closed)

After the day's first two entries, eight questions still list phrases with no value: T3,
T8, T9-enum, T10, T11, T13, T15 and T16. Each is answered over several steps or by the
shape of its answer, or its list stands for nothing, so its choices cannot be written
until its card is designed.

Ruled by the user: they stay as task 18 left them, the answer's parts checked for being
there and no more, until each card is drawn. Not taken: a list of allowed values written
into each check now, which would be thrown away when the card's choices replace it.

This closes DQ-78. Each of the eight takes its values, and the check that reads them, when
its card's words are written.

### To apply

- `notes/decisions-queue.md`, DQ-78 promoted and moved to
  `archive/decisions-queue-resolved.md` — done 2026-11-27.
- `tasks/README.md`, the line under Needs your eye, and task 18's Status — done 2026-11-27.
- `notes/roadmap.md`, the entry beside the one on skips — done 2026-11-27.

## 2026-11-27 (fourth) — The sentences of the engine's answer checks stand as written (DQ-79)

Raised by task 18. Each record of a refused answer carries a sentence. The task gave the
wording of one; the worker wrote the rest, among them "The answer is missing “name”.",
"“required” must be true or false." and "There is no data type with the id “dt-x”."

Ruled by the user: they stand as written, and the flow does not word them.

Why: the sentences a person in the browser can reach are the ones about names, the empty
name, a name in use and a name the wizard keeps, and those were already ruled
(`builder/ui-spec.md` § 1, the forms list; `notes/wizard-flow.md`). The rest fire only on a
malformed answer, which the browser does not send, since it builds its answers from the
engine's own choices. Their reader is a caller that writes answers as JSON, and for that
reader naming the answer's part is the useful thing to say. A task that changes a check may
reword its sentence in the same style. Not taken: wording each kind of check in the flow;
marking them drafts until a browser task shows one.

### To apply

- `notes/decisions-queue.md`, DQ-79 promoted and moved to
  `archive/decisions-queue-resolved.md` — done 2026-11-27.
- `tasks/README.md`, the line under Needs your eye, and task 18's Status — done 2026-11-27.
- `tasks/22-engine-one-list-of-choices.md`, Work step 4 — done 2026-11-27.

## 2026-11-27 (fifth) — The engine's own refusal of a bad event is a refusal, not a bug

Raised by task 23, which makes the engine raise anything thrown that is not a refusal as the
error it is, so that a bug no longer reaches a person as a problem with their answer. Three
events turn a request down with a plain error of the engine's own: revisiting a data type or
a read that does not exist, and combining a component with itself, one that does not exist,
or one not placed on a view. Under the new rule these came out as bugs, and four tests that
expect a refusal failed.

Ruled by the user: they throw a refusal, the same sentence word for word, one record with
`where: "answer"`, which is what a refused event carries today, and the path of the event's
key the sentence is about. A request naming something that does not exist is the caller's
mistake, not a bug. Not taken: keeping the conversion for events only, which would again
report a real fault in an event as a refusal.

Also accepted: removing `problemsOf` edits its import and re-export in `engine.ts`, outside
the lines task 23 named.

### To apply

- `tasks/23-engine-refusals-say-where.md`, Work step 3 and Scope; the Wall removed —
  done 2026-11-27.
- `tasks/README.md`, the line under Needs your eye and task 23's row — done 2026-11-27.

## 2026-11-27 (sixth) — A record of an engine failure says it is about the engine (DQ-80)

Raised by task 14, the browser session. When the engine fails with an ordinary error, a bug
that carries no records, the session turns the error's message into one record. Every record
says `where`, about the document or about the answer, and neither fits: the answer is not at
fault, and the document was put back as it was.

Ruled by the user: a third kind, `where: "engine"`, the engine itself failed. A reader of the
record can then tell a bug from a refusal. Not taken: `"answer"`, which blames the person's
answer; `"document"`, equally untrue.

### To apply

- `builder/ui-spec.md` § 3 item 8, *Errors as records* — done 2026-11-27.
- `../appspec-wizard`: `Problem.where` in `src/engine/problems.ts` gains `"engine"`, and the
  browser session's record of a failure uses it — task 25, drafted 2026-11-27.
- `tasks/README.md`, the line under Needs your eye — done 2026-11-27.

## 2026-11-27 (seventh) — How far the second path step reaches

The first path ends on the first answer's card. Proposed: the second path takes that answer
to a requirement, ending when the requirement shows in the middle box, and stops before the
first data question, the data type being a step of its own.

Ruled by the user: longer, through the first data type. The person sorts the first answer
(stored data or not, done by them or by the app), keeps it as one requirement, words it, and
gives it a new data type: whether they keep several, its name and its first field. The path
ends when the data type shows in the diagram, the first step to draw in it. Not taken: stopping
at the requirement; the sorting questions alone.

Not ruled here: which branches the path takes and which it leaves for later steps, among them
breaking an answer into pieces, the two ways out of the sorting questions, a type already on
the network or already in the app, the field kinds that open questions of their own, and the
questions a new type may raise after its fields. They are the step's scope list, next.

No data side: the order the UI is built in.

### To apply

- `builder/ui-spec.md` § 5 item 6 point 3 — done 2026-11-27.

## 2026-11-27 (eighth) — The second path step takes every branch on the way

The seventh entry left open which branches the second path step takes. Ruled by the user: all
of them.

- Breaking an answer into pieces, a piece naming a requirement already made among them.
- The two ways out of the sorting questions: neither, the answer kept as a note; both, the
  answer made two requirements, a read and something the person does.
- A data type already out on the network, adopted by its published name, and a data type
  already in the app, offered when the attach question asks again.
- The four field kinds that ask questions of their own: a list of choices, a file, a list of
  items, a reference to an outside catalog.
- What a new type asks after its fields: where its records come from, and the review of
  changed records when that answer asks for one.

Not on the list put to the user, so not ruled: the question asked of every read when its
attaching ends, whose records it shows, and the questions behind its answers. Ruled the same
day (ninth entry).

No data side: the order the UI is built in.

### To apply

- `builder/ui-spec.md` § 5 item 6 point 3 — done 2026-11-27.

## 2026-11-27 (ninth) — The second path step takes the whose-records question and all behind it

The eighth entry left out the question asked of every read when its attaching ends: whose
records it shows, just the person's own, a set of people they can list, everyone on the
network, or worked out from other data. Proposed: the question and its first answer only, the
other three left for a later step, since they hold the flow's longest questions. Ruled by the
user: all of it. The second path step takes the question, every answer, and every question
behind them: the listed set of people, the read of the network or worked out from other data,
and the merge question, how two records are told to be the same thing, that a read beyond the
person's own records can raise. Not taken: the first answer only; none of it.

The step is now several tasks, each card needing its finished words, its choices and its
drawing before it is built.

No data side: the order the UI is built in.

### To apply

- `builder/ui-spec.md` § 5 item 6 point 3 — done 2026-11-27.

## 2026-11-27 (tenth) — Sorting an answer: two cards, ruled as drawn

The first card of the second path step. The flow's question (T3) asked whether the answer
involves data "stored in the user's PDS that can be created, read, updated, or deleted", then
whether the person or the app does it, with two stated ways out; its words were placeholders
and its choices phrases with no value (DQ-78).

Ruled by the user as drawn in scenario H of `mockups/ui-09-question-cards.html`: two small
cards beside the answer, the person's sentence quoted on each. The words are in
`builder/ui-spec.md` § 1 item 15. The first card asks about information the app saves, in place
of "data" and the person's repo; the two ways out sit under "Or" on the first card, Both
there because it settles both questions, and are drawn dashed, as every way out in the mockup
is. Each choice's value is the piece of the answer it settles: Yes `{ substrate: "data" }`,
No `{ substrate: "non-data" }`, the person `{ actor: "user" }`, the app `{ actor: "app" }`,
Both `{ fanOut: ["read", "do-ui"] }`, None of these `{ answerZero: true }`. The engine takes
the whole answer once.

The card shows Skip for now, as every card in the mockup does; how a skip reaches the engine
stays unruled (2026-11-26, fifteenth), and comes back at the attach-data card, where skip is
one of the question's own choices.

No new data: the answer's shape is the engine's as it stands.

### To apply

- `builder/ui-spec.md` § 1 item 15 and Appendix B; `mockups/ui-09-question-cards.html`, the
  draft marks removed; `notes/roadmap.md` § C4, the DQ-78 entry — done 2026-11-27.
- `notes/wizard-flow.md` T3, the words and choices: a prose task of the second path step.
- `../appspec-wizard`, the T3 template's words, choices and the check that reads them: an
  engine task after it.

## 2026-11-27 (eleventh) — Keep as one or break into pieces: three points

The second card of the second path step (T3.5), drafted as scenario I of
`mockups/ui-09-question-cards.html`: "Is this one requirement, or several?", then for Several a
pieces card, each piece cut from the sentence or picked from the requirements already made.
The card's words and drawing are not yet ruled. Ruled by the user, three points:

- No step to edit the kept sentence. Keeping the answer as one makes one requirement whose
  text is the answer as written; the next card (T4's verb and object, or T5's plan) words it,
  so a confirm-or-edit step here would show the same sentence twice in a row.
- Each new piece takes its kind from a dropdown beside the entry, "the person does it" or "the
  app shows it", set to the answer's sort. Not taken: every piece taking the answer's sort,
  a piece of another kind written as its own answer.
- The card does not say "You can always split it later": nothing lets a person split a
  requirement later.

Data side: none new. The engine already fills a kept requirement's text from the answer and
takes a kind per piece.

### To apply

- `builder/ui-spec.md` § 1 item 15, the keep-as-one description off the pre-filled list;
  `notes/wizard-flow.md` T3.5, the prompt, response mode and keep-as-one lines — done
  2026-11-27.
- `../appspec-wizard`, the T3.5 template's prompt, without "You can always split it later": an
  engine task of the second path step.

## 2026-11-27 (twelfth) — Keep as one or break into pieces: ruled as drawn

The card of the eleventh entry, its three points applied. Ruled by the user as drawn in
scenario I of `mockups/ui-09-question-cards.html`, steps 1 to 6, the wording and the two gaps
below included; the words are in `builder/ui-spec.md` § 1 item 15. One card asks "Is this one requirement, or several?"; after Both on the sorting
card its first choice reads "Keep it as the two". Several opens a pieces card: each piece cut
from the pre-filled sentence with its kind, or picked from the requirements already made, which
links the answer to it; "No more pieces" ends it once there are two pieces, one of them new,
an answer wholly covered by one requirement already made staying unruled (OQ-flow-4). The
pieces card says "If a piece is already in Requirements, pick it below instead, and your answer
will be linked to it."; the drawing's first wording, "A piece already in Requirements is picked
instead; your answer is linked to it.", read unclearly. After Both, the kind's rows are the
Both choice's own words, "it shows saved information" (`read`) and "the person uses it on the
screen" (`do-ui`), the first piece starting on the first and every later one on the second, so
two pieces left as they start match what Both promised (step 6).

Each choice's value is the piece of the answer it settles: One `{ mode: "keep-as-one",
requirements: [{}] }`, two entries after Both; Several `{ mode: "break-down", requirements:
[{ description, type }…], attachRequirementIds: […] }`, the kind's two rows read with the
answer's sort as `do-data` and `read` after Yes, `do-ui` and `show` after No. The engine takes
the whole answer once.

No new data: the answer's shape is the engine's as it stands. The engine refuses a broken-down
answer with fewer than two pieces, attach pieces counted, or with no new piece, and writes
nothing, so a replay or a hand-written answer cannot record what the card never allows.

### To apply

- `builder/ui-spec.md` § 1 item 15 and Appendix B; `mockups/ui-09-question-cards.html`, the
  draft marks removed; `notes/roadmap.md` § C4, the card list — done 2026-11-27.
- `notes/wizard-flow.md` T3.5, the kinds after Both and the refusal — done 2026-11-27; the
  words and choices: a prose task of the second path step.
- `../appspec-wizard`, the T3.5 template's words and choices, and the refusal of fewer than
  two pieces or no new one: an engine task after it.

## 2026-11-27 (thirteenth) — Wording a requirement kept as one: four points

The card after keeping an answer as one, in its two forms. Something the person does was drawn
as scenario D of `mockups/ui-09-question-cards.html` and accepted as drawn 2026-09-20; something
the app shows (T5) was drawn as scenario J, the same pre-filled box. Scenario J, its four
points applied, is not yet ruled as drawn. Ruled by the user, four points, the words in
`builder/ui-spec.md` § 1 item 15:

1. Scenario J asks "What does the app show? Keep just those words." Not taken: "Cut this down
   to what the app shows.", "In a few words, what does the app show?", "Trim your answer to
   what the app shows.", "Which of your words say what the app shows?".
2. Scenario J's explanation follows the answer's sort. For saved information it ends "The next
   question picks the saved information it shows."; for nothing saved it says the card names
   what the app shows and what it is for, not the words on the screen, which are written when
   it is placed on a screen. The flow asks here for the purpose only; the content is composed
   on the component (T12).
3. Scenario D's question is reworded from "Cut this down…" to "Trim this down to the action and
   what it acts on."; its explanation and drawing stand.
4. A piece named on the pieces card (T3.5's break-down) meets neither card: the person has
   already cut the sentence down to it, so the card would ask the same cut twice. It goes
   straight to what the card would have queued, attaching a data type (T6) if it involves
   saved information, else grouping into components (T15).

Data side: no new data. A piece's words are already its requirement's description; the change
is to which questions follow it.

### To apply

- `builder/ui-spec.md` § 1 item 15 and Appendix B; `mockups/ui-09-question-cards.html`,
  scenario J added and D's question reworded; `notes/wizard-flow.md` T3.5's Queues line, T4 and
  T5's Trigger and Prompt lines, and the diagram; `notes/roadmap.md` § C4, the card list —
  done 2026-11-27.
- Scenario J ruled as drawn: the fourteenth entry.
- `../appspec-wizard`: T4 and T5 asked only for a requirement kept as one, T3.5's break-down
  queuing T6 or T15 for each new piece, and the two prompts: an engine task of the second path
  step.

## 2026-11-27 (fourteenth) — What the app shows: ruled as drawn

The card of the thirteenth entry, its four points applied. Ruled by the user as drawn in
scenario J of `mockups/ui-09-question-cards.html`, steps 1 to 4: a small card beside the new
requirement, titled "Wording a requirement", the answer quoted above a box pre-filled with it,
the question "What does the app show? Keep just those words.", and the explanation for saved
information (steps 1 and 2) or for nothing saved (steps 3 and 4). The words are in
`builder/ui-spec.md` § 1 item 15.

No new data: the requirement's description is the engine's as it stands.

### To apply

- `builder/ui-spec.md` § 1 item 15; `notes/roadmap.md` § C4, the card list — done 2026-11-27.
- `../appspec-wizard`: as the thirteenth entry.

## 2026-11-28 — Attaching saved information: ruled as drawn

Ruled by the user as drawn in scenario K of `mockups/ui-09-question-cards.html`, steps 1 to 3,
the words in `builder/ui-spec.md` § 1 item 15. A small card beside the requirement asks "What
saved information does “<requirement>” involve?", with the app's data types under "Already in
this app" and, under "Or", Something new and Something already out on the network. Once a type
is attached it is asked again, "Does “<requirement>” involve any other saved information?",
with Nothing else first, drawn dashed, and the same choices. The wording follows the sorting
card's "saved information" (2026-11-27, tenth). Scenario C step 1, the same card with the old
words "What thing in the app does … involve?", is changed to match.

Three points within it:

1. A type already attached stays on the list asked again, greyed and marked "already
   attached", not choosable. The engine offers it today as a live choice.
2. Nothing else leads the card asked again, as the engine already orders it.
3. Skip for now is the bottom row's button, and on this card it sends the engine's existing
   `{ choice: "skip" }`. How a skip reaches the engine on the other cards is not ruled here.

Each choice's value is the piece of the answer it settles, all as the engine has them: a type in
the app `{ choice: "existing", dataTypeId }`, Something new `{ choice: "new" }`, a published kind
`{ choice: "already-on-network", name, nsid }` from scenario C's Adopt, Nothing else
`{ choice: "nothing-else" }`, Skip for now `{ choice: "skip" }`.

Data side: no new data. The engine's choices drop a type already attached to the requirement.

### To apply

- `builder/ui-spec.md` § 1 item 15 and Appendix B; `mockups/ui-09-question-cards.html`,
  scenario K added and C step 1 reworded; `notes/wizard-flow.md` T6's Prompt line;
  `notes/roadmap.md` § C4, the card list — done 2026-11-28.
- `../appspec-wizard`: T6's prompt, and its choices leaving out a type already attached: an
  engine task of the second path step.

## 2026-11-28 (second) — One skip for every card

`builder/ui-spec.md` § 1 item 5 puts Skip for now on nearly every card, and the engine took a
skip at one question only, T6, as one of its choices: it wrote nothing, kept the requirement
out of T6's trigger, marked the question asked, and queued T15. What a skip sends on any other
card was not specified (2026-11-25, ninth; 2026-11-26, fifteenth).

Ruled by the user: one skip, the same from every card. The UI sends the engine a skip instead
of an answer; the engine writes nothing to the document, marks the question asked in the
session ledger as it does for an answer, and queues what the question's template names to
follow a skip, nothing unless it names something. T6's `skip` choice is retired, and T6 names
T15 to follow a skip. Back already treats a skip as a step like an answer (`builder/ui-spec.md` § 3 item 2).

With it: T0 and T9-external-id go on accepting an empty answer `{}`. An empty answer there says
there is nothing to add, which is an answer; a skip leaves the question for later.

Not taken: a skip choice of its own on each question, as T6 had, about 25 questions each
gaining a choice, its check and its tests, and the one button sending something different
from each card.

Whether the engine refuses a skip on the three questions whose cards show no Skip
(2026-11-25, ninth): the third entry.

Data side: no new data. The session ledger is the one the engine has; T6's
`session.skippedData` is no longer needed once the ledger holds the skip.

### To apply

- `builder/ui-spec.md` § 1 items 5 and 15; `notes/wizard-flow.md`, Template structure and T6;
  `notes/roadmap.md` § C4 — done 2026-11-28. The first entry of today said Skip for now sends
  T6's own value on the attach card; this entry replaces that.
- `../appspec-wizard`: the engine's skip step, each template's follow-on after a skip, T6's
  choice and its tests: an engine task.

## 2026-11-28 (third) — The engine refuses a skip where the card offers none

Three cards show no Skip (2026-11-25, ninth): T13 and T16 when they follow the whose-records
answer, and T11's input-to-read question when it follows T15's "two linked components". Each
finishes an answer held only in the session; a skip would leave a plain read of the person's
own records, or a control wired to nothing, both legal, so the incomplete list would never
show it. With one skip for every card (second entry), hiding the button guards only the
browser; the command-line driver, the replays and any other client could still send one.

Ruled by the user: the engine refuses a skip on those three questions when they follow the
earlier answer, writing nothing, with its usual refusal and a sentence. T16 reached from the
revisit-read event keeps its skip, as ruled. No person can reach the sentence, so its words are
not ruled.

Not taken: leaving the guard to the browser alone.

No new data.

### To apply

- `notes/wizard-flow.md`, Template structure; `builder/ui-spec.md` § 1 item 5;
  `notes/roadmap.md` § C4 — done 2026-11-28.
- `../appspec-wizard`: with the second entry's engine task.

## 2026-12-11 — A bare edge to a component is complete whatever inputs the component declares

Found on staging (triage B7): a search box and a filter linked to the same calendar left the
search box unfinished, "This component passes the selected item to another component, and it
does not say yet which of that component's inputs the item fills", and the app would not build.
Linking the filter gives the calendar an input, `kind`, which the filter fills. A search box's
edge is bare: it narrows what the calendar shows on screen and fills no input. Two rules then
made it unfinishable:

1. From the typed-inputs landing, accepted with its other readings (2026-09-05): "the
   `parameterizes` edge must name its input exactly when the target declares one and stays a
   bare id where it declares none." It was schema hole 8, and the engine also refused a bare
   answer, and the T11 card asked a search box which input it fills, when the target already
   declared one.
2. From DQ-72's "what follows" (2026-11-24): when a target gains an input after a bare edge
   points at it, the edge's question is asked again and must name the input. It was never
   built ("no task drafted yet").

Both were written for a bare edge as a stand-in for an input not yet named. The same 2026-09-05
entry gives the bare edge a complete meaning of its own, a narrowing on screen, which a new
input on the target does not change. And an input that a filter's link adds is filled in the
same step, so no other edge has anything to answer. The one way left to an input with nothing
filling it is going back to the whose-records question after linking, or editing by hand; the
fault there is the unfilled input, not an edge that happens to point at its component.

Ruled by the user: both rules are dropped. A bare `parameterizes` edge to a component is
complete whatever inputs the component declares. The object form still names an input the
target declares and is refused where it declares none. A search box is never asked which
input it fills. Hole 8 goes; holes 9 to 15 become 8 to 14.

Not taken: an exception for search boxes alone, keeping both rules for every other edge; making
a search box's words an input of their own (left for a search the server runs, F6); a check
that each input has something filling it (not proposed until the wizard is shown to make one).

### To apply

- `schema/v0.md` § Shape (the `parameterizes` comment) and § Validity (the working check's
  list, the bare-edge paragraph, the holes) — done 2026-12-11.
- `notes/wizard-flow.md` T11; `builder/ui-spec.md` § 3 item 8; `notes/roadmap.md` § C4;
  `archive/wizard-flow-updates.md` — done 2026-12-11.
- `../appspec-wizard-deploy`, on `staging`: the hole, the engine's refusal, the T11 card's
  input step for a search box, and their tests — done 2026-12-11, to be tested on staging.

## 2026-12-14 — Rulings bind agents and only guide the user

Adding triage F18 (explore theming, including an optional AppSpec field for an app's look), the
session wrote that earlier rulings "leave room for it", as if changing course needed their
permission. The user ruled that it never does. Rulings do two jobs: for agents working on their
own, they settle which decisions an agent may and may not make; for the user, they record what
was considered and researched, what was found possible or not, and what was chosen as the current
direction. Their reasons are useful when the user revisits a question, but they never limit what
can be built once the user decides to change them. Recorded at the head of this log.

## 2026-12-17 — Components: our own record type and library, with no Inlay (triage F20, D3 and D6)

The plan for finding, building and combining components (`notes/component-builder.md`) had
counted on Inlay in four places: existing Inlay components shown as one source in the library,
Inlay's renderer code read where useful, our record type left open against Inlay's (D3), and an
Inlay component holding other Inlay components (D6). The user ruled Inlay out of all four, for
three reasons: inlay.at is down and does not look like it is coming back; we are not planning to
use its code; and only a few components were ever built with it (about 40, from 15 accounts).

Ruled by the user:
- We don't host a copy of Inlay or use its code. The features we planned to take from Inlay are
  our own.
- The wizard stops offering Inlay components: today's list from its two known authors goes, and
  the library and its search cover our own components only.
- D3: people's components use our own record type, `place.starting.component`.
- D6: combining covers our own components only; an Inlay component holding other Inlay
  components is not drawn.

Not taken: keeping existing Inlay components as one source in the library; reading Inlay's
renderer code; using Inlay's record type, `at.inlay.component`.

Not settled by this ruling: what happens to apps already built with an Inlay component.

### To apply

- `notes/component-builder.md` (the proposal, the decision list, the rulings it touches),
  `notes/triage.md` F20, `notes/roadmap.md` § C5 — done 2026-12-17.
- `../appspec-wizard-deploy`: the wizard stops listing Inlay components — not done; it comes
  with the starter set that replaces them (sixth entry).

## 2026-12-17 (second) — Components: D1, D2, D4 and D5 ruled; F20 is priority 1 (triage F20)

After the first 2026-12-17 ruling took Inlay out of the plan, the user ruled the rest of
`notes/component-builder.md`'s decisions but one:

- D1: built apps switch from daisyUI to Basecoat plus design tokens. The trial passed locally and
  on staging, sign-in with a real account included (2026-12-16).
- D2: people's components are saved only as data, never as code, so sharing one never runs a
  stranger's code in a signed-in app.
- D4: the builder lives in the wizard, with its preview running the built-app code inside a frame.
- D5: the library's index is planned on the HappyView service being set up for F6
  (`notes/happyview.md`).
- Apps already built with an Inlay component keep working, if practicable. It is: a deployed app
  holds the component's template and never fetches it again (build-log entry 74). Removing the
  wizard's list of Inlay components leaves the code that fetches and builds a chosen one at
  Generate, so an Update still builds it while its author's server returns the record; if that
  fetch fails, the component shows as a placeholder.
- F20 is priority 1, the current top priority.

Left open: D7, design tokens as the source of a built app's look (with F10 and F18), for
discussion; ruled the same day (third entry).

These replace: daisyUI for built apps (approved 2026-12-03, build-log entry 61), by D1; DQ-49's
"authoring belongs to Inlay tools" (2026-07-04), by D4.

### To apply

- `notes/component-builder.md`, `notes/triage.md` F20, `README.md`, `notes/build-plan.md` —
  done 2026-12-17.
- `../appspec-wizard-deploy`: D1, D2, D4 and D5 are building work, not started.

## 2026-12-17 (third) — A built app's look comes from design tokens (triage F20, D7)

Today every built app uses daisyUI's light theme, with no choice. D1 (second 2026-12-17 entry)
already makes every look value of a built app a CSS variable that Basecoat's pieces read: colors,
corner radius, spacing, text sizes and fonts. D7 asked which copy of those values is the master.

Ruled by the user, as recommended:
- A built app's theme is design tokens in a DTCG JSON file, the shared format for design values
  (stable since October 2025), and that file is the master copy.
- The generator writes the app's CSS variables from it at Generate. The app gets plain CSS, so
  nothing is installed or built after Generate (2026-11-26).
- Only the token names the building blocks read are taken: shadcn's color roles for light and
  dark, the corner radius, spacing, text sizes and fonts.

Why:
- A theme stays data, as people's components do (D2). A theme someone shares or saves in their
  account holds only typed values for known names. As raw CSS, a stranger's theme could hide parts
  of a page, draw fake buttons over real ones, or load outside images that track whoever views the
  app.
- The wizard can read the values: F10's contrast check can test each text color against its
  background before Generate, and a picker can show swatches.
- It is a standard: the token generator agentic-todos used writes it, and design tools export it,
  so a person can bring a theme made elsewhere.

The cost: DTCG files are not a flat list. Values are structured, a token can point to another,
and light and dark come through a separate resolver file. The wizard reads all of that; the app
never does.

The wizard's own screens keep their tokens in a CSS file, `theme.css` (2026-09-13). That was for
a look only we supply; for built apps, where themes may come from other people, the reasons above
point to JSON.

Left open:
- whether F10 (a theme picker with a contrast check) and F18 (explore theming) fold into F20 or
  stay separate items; ruled the same day (fourth entry)
- where a theme comes from: made in the wizard from a brand color, pasted from a generator, or
  picked from ready-made themes; given to trials the same day (fifth entry)
- where a theme is saved, for example as a record in the person's account; given to trials the
  same day (fifth entry)
- whether the AppSpec names an app's theme (F18): "if themes are added later, they enter the
  graph through their own slot" (2026-05-31), and `notes/big-picture.md` and roadmap C1 say "the
  AppSpec carries no look"; ruled the same day (fifth entry)

### To apply

- `notes/component-builder.md`, `notes/triage.md` F10, F18 and F20, `notes/roadmap.md` § C1,
  `README.md`, `notes/build-plan.md` — done 2026-12-17.
- `../appspec-wizard-deploy`: reading a token file and writing the CSS at Generate is building
  work, not started.

## 2026-12-17 (fourth) — F10 and F18 fold into F20 (triage F20)

With D7 ruled, two triage items rested on it: F10, a theme picker for built apps offering only
themes that pass a contrast check, and F18, explore theming. D7 answered F18's first part, how a
theme is described. Two things were left: F10's picker, and F18's question whether the AppSpec
names an app's theme.

Ruled by the user: both fold into F20. Their rows leave the triage list, and their open parts
become F20's, at its priority:
- the theme picker with its contrast check, read from each theme's color tokens
- whether the AppSpec names an app's theme, as an optional field or a linked theme file, with
  F18's background: "if themes are added later, they enter the graph through their own slot"
  (2026-05-31), whether the AppSpec ever describes theming left open (2026-05-25), and the
  stricter line in `notes/big-picture.md` and roadmap C1, "the AppSpec carries no look"

Not taken: folding F10 in and keeping F18 as its own item, as recommended. The reasons given:
F18's question is about the AppSpec and blocks none of F20's building, and a row of its own
keeps it visible until answered, where a folded question could leave with F20's row once the
building is done.

### To apply

- `notes/triage.md` (F10 and F18 rows removed, F20), `notes/component-builder.md`,
  `notes/roadmap.md` § C1, `README.md` — done 2026-12-17.

## 2026-12-17 (fifth) — The AppSpec names an app's theme; trials answer where a theme comes from (triage F20)

Folding F10 and F18 into F20 left two questions about themes: where a theme comes from (made in
the wizard from a brand color, pasted from a generator, or picked from ready-made themes) and
where it is saved; and whether the AppSpec names an app's theme, so an app's look can travel with
its spec.

Ruled by the user:
- Where a theme comes from and where it is saved are answered by trials of the possible answers,
  as part of F20's work.
- The AppSpec names an app's theme, in an optional field.

What this changes: 2026-05-31 took design out of the model, saying "if themes are added later,
they enter the graph through their own slot"; the optional field is that slot. 2026-05-25 left
open whether the schema ever models theming; this answers it. `notes/big-picture.md` § 4.6 and
roadmap C1 said the AppSpec carries no look; both now name the field. Untouched: the narrower
lines in `schema/v0.md` that keep rendered output out of component contracts (DQ-49) and layout
out of a component's content nodes (DQ-46).

Left open: what the field holds, the token values themselves or a pointer to a theme saved
elsewhere. It depends on where a theme is saved, which the trials answer.

### To apply

- `notes/component-builder.md`, `notes/triage.md` F20, `notes/roadmap.md` § C1,
  `notes/big-picture.md` § 4.6 and § 4.7, `README.md` — done 2026-12-17.
- `schema/v0.md` and `../appspec-wizard-deploy`: the optional theme field — not done; its shape
  waits on what the field holds.
- The trials, part of F20's work — not started.

## 2026-12-17 (sixth) — The order of building F20, with Inlay replaced before it is removed (triage F20)

The proposed order began by taking Inlay components out of the wizard. The user wanted something
in their place before Inlay is removed.

Ruled by the user: six pieces, each built on `staging`, tested and then made live on its own:
1. Basecoat and design tokens in place of daisyUI, with B12 fixed first.
2. The `place.starting.component` record type.
3. A starter set: components we write with Basecoat's look, saved as records in starting.place's
   own account, which built apps draw.
4. The swap: the wizard lists the starter set where it listed Inlay components, and stops
   offering Inlay components, in one change.
5. Themes: the trials, the picker with its contrast check, the AppSpec's theme field.
6. The builder, then the library.

Not taken: building the whole plan on `staging` before any of it goes live. Every other fix also
goes live through `staging`, so they would wait behind it, and the user would test one very large
change at the end. Not taken either: writing the replacements as built-ins. They would replace the
components but leave the path for other people's components empty until the builder exists;
records written by us put the record type to use before anyone else writes one.

### To apply

- `notes/component-builder.md` ("Building it"), `notes/triage.md` F20 and B12 (now priority 1,
  fixed first in piece 1), `notes/build-plan.md`, `README.md` — done 2026-12-17.
- `../appspec-wizard-deploy`: the six pieces — not started.

## 2026-12-17 (seventh) — The default theme: Slate turned toward navy, Vega style, light only (triage F20)

Piece 1 of F20 left the default theme open; the Basecoat trial had borrowed agentic-todos'
theme. The user asked for a light theme from Basecoat or shadcn. Basecoat ships one color set
(shadcn's plain neutral) and eight style packs that change shape, not color; shadcn adds five gray
bases and seven accent colors. A preview of one sample app screen
(`../worktrees/theme-preview`) showed Slate with Vega against Stone with Nova, then three bluer
takes on Slate with Vega.

Ruled by the user: Vega's shape, Slate's grays, with navy main buttons and a pale blue wash on
secondary buttons, tabs and borders. The colors are in `notes/component-builder.md`, piece 1.
This version is ours, built from Tailwind's blue shades; it is not one of shadcn's ready-made
themes.

Not taken: Stone with Nova (warm grays, tighter shape); plain Slate (too little blue); Slate with
shadcn's Blue accent, and the same one shade brighter (royal blue buttons on plain gray surfaces).

Also ruled, for now: built apps stay light, as they do today, and do not follow the device's
dark mode.

### To apply

- `notes/component-builder.md` (piece 1) — done 2026-12-17.
- `../appspec-wizard-deploy`: the default token file in piece 1 — written 2026-12-17, uncommitted.

## 2026-12-18 — Quieter text in the default theme is slate-600 (triage F20)

The default theme's quieter text was slate-500. Once built apps used the theme, the browser
tests' accessibility scan failed on the account ID in the pale blue "Logged in as" box: slate-500
on blue-50 measures 4.37:1, and small text needs 4.5:1. On white it passed, at 4.77:1.

Ruled by the user: quieter text is slate-600, which measures 6.94:1 on blue-50 and 7.56:1 on
white, so a caption is readable on any of the theme's surfaces.

Not taken: keeping slate-500 and making the "Logged in as" box white with a border, which fixes
that one box only.

### To apply

- `notes/component-builder.md` (piece 1's color list) — done 2026-12-18.
- `../appspec-wizard-deploy`: the default token file and its test — done 2026-12-18, uncommitted.

## 2026-12-18 (second) — Control outlines in the default theme are slate-500 (triage F20)

The default theme drew the outlines of text fields, dropdowns and unchecked checkboxes in
blue-100, the same as box borders. That measures 1.22:1 on white and 1.12:1 on the pale blue form,
where the accessibility guideline for a control's edge is 3:1, so an empty field or an unchecked
box was hard to see. The browser tests don't check this.

Ruled by the user, in a side chat, after seeing examples of each: those outlines are slate-500,
which measures 4.77:1 on white and 4.37:1 on blue-50. Box borders and the lines between rows stay
blue-100.

Not taken: blue-100; slate-400 (2.63:1 on white, 2.41:1 on blue-50, both under 3:1); a custom
shade between slate-400 and slate-500 (3.36:1 and 3.08:1).

### To apply

- `notes/component-builder.md` (piece 1's color list) — done 2026-12-18.
- `../appspec-wizard-deploy`: the default token file and its test — done 2026-12-18, uncommitted.

## 2026-12-18 (third) — A built app gets a copy of each component at Generate (triage F20)

Piece 2 of F20, the `place.starting.component` record type, left open how a person's component
reaches a built app: built into the app's code at Generate, or drawn from its record while the app
runs.

Ruled by the user: the app gets a copy. The wizard reads the component's record at Generate and
builds it into the app's code, as it does with Inlay components today.

Why:
- Drawing from the record would mean every app ships with code that reads a component's record and
  builds the component on the page. That code would also meet components using building blocks
  added after the app was deployed.
- The app keeps working if the component's author deletes it or their server goes down.
- An author can't change a live app without its owner knowing.

The cost: an author's changes, fixes included, reach an app only when its owner updates it from the
wizard.

Not taken: drawing the component from its record while the app runs.

Not settled by this ruling: whether an update takes the component's newest version or keeps the one
first chosen. That belongs to the record's version pinning.

### To apply

- `notes/component-builder.md` ("Building it", pieces 2 and 3) — done 2026-12-18.
- `../appspec-wizard-deploy`: the generator builds these components into an app — not started; it
  comes with piece 3.

## 2026-12-18 (fourth) — The building blocks of a person's component (triage F20)

The first item of piece 2's list (`notes/component-builder.md`, "Building it"): which building
blocks a component can use, the options each has, and how they nest.

Ruled by the user, as proposed: 19 blocks.
- Layout: Stack, Row, Grid, Card, Divider.
- Text: Heading, Text, Badge, Date, Link, Notice.
- Media: Picture, Avatar, Player.
- Controls: Button, Text field, Checkbox, Dropdown, File picker.

Their options and the nesting rules are in `notes/component-builder.md`, "The building blocks".

Why this set: it covers both test examples, a profile card and a checklist. It was also checked
against the 16 Inlay components with a readable layout that the wizard's two known authors publish
(fetched 2026-12-18). Beyond lists and hiding empty values, which are later items, the only Inlay
blocks they use that this set lacks are Tabs and Loading, both only in the two full profile pages.

Left out: tabs, tables, pop-ups and menus, which can be added later without affecting apps already
built, since each app holds its own copy (third entry); loading messages, which the app shows,
since it fetches the records (roadmap C5, 2026-09-17); the calendar, search box and filter, which
stay whole built-in components.

Not settled by this ruling: whether a built-in can sit inside a person's component (item 7), and
any structural pieces that missing values, lists, and forms and actions need (items 4 to 6).

### To apply

- `notes/component-builder.md` (piece 2's list, "The building blocks") — done 2026-12-18.
- The record type's published definition — not started; it follows the rest of the list.
- `../appspec-wizard-deploy`: the generator builds these blocks — not started; it comes with
  piece 3.

## 2026-12-20 — What a person's component can show (triage F20)

The second item of piece 2's list (`notes/component-builder.md`, "Building it"): which types of
record a component can show, and what happens when a person's own type holds the same information
under different field names.

Ruled by the user, as proposed:
- A component lists the inputs it needs, each with a plain name and a kind: text, picture, date,
  web address, yes-or-no, or a choice (number was added the same day, second entry). An input can
  be optional. Its building blocks read the inputs, never a field name.
- When a person adds the component to their app, each input is linked to a field of their record
  type. The wizard fills in a link when only one field fits and says so in a line; it asks only when
  there is a real choice.
- A component may list the record types it was made for. For those, the wizard links the fields
  without asking, and the library can list such components first.
- A component shows one record type at a time. A component that needs a second one, such as a
  post's author, holds it in a slot (item 7).

Why:
- Any type with fitting fields can use a component, so a person whose type names a field `photo`
  rather than `avatar` needs no copy of their own.
- The built-ins already work this way: a checklist's setting says which field is each row's text
  and which the checkbox (ruled 2026-11-25), as pictures' and calendars' settings do.
- It keeps the 2026-11-30 ruling on Inlay components (build-log entry 49): the wizard works out
  the fields where it can, rather than asking.

The two examples: a profile card needs a picture, a name and an optional bio, linked without asking
on Bluesky's profile type and confirmed on a club's own member type with `photo` and `fullName`. A
checklist needs row text and a checkbox, filled by a yes-or-no field or a choice field with two
values, as the built-in checklist's setting is today.

Not taken: reading fields by their exact names, as Inlay does, which needs a copy of the component
for every type that names them differently.

Not settled by this ruling: whether an input takes one record or a list of them (item 5), and how
the AppSpec keeps the links (item 11).

### To apply

- `notes/component-builder.md` (piece 2's list, "What a component can show") — done 2026-12-20.
- The record type's published definition — not started; it follows the rest of the list.
- The wizard's card that links inputs to fields — not started; it comes with piece 4.

## 2026-12-20 (second) — How a building block gets its values (triage F20)

The third item of piece 2's list (`notes/component-builder.md`, "Building it"): how a building
block inside a person's component takes its text, picture, date or link from a record.

Ruled by the user, as proposed. Each value comes from words typed into the component or from one of
the component's inputs:
- The words of a Heading, Text, Badge or Notice: typed words, a text, number or choice input, or a
  mix of them, such as "By " followed by the name. A choice shows its value as stored.
- A Date: a date input, filled by a date field or the record's created time.
- A Link's address: a web-address input, or an address typed into the component. What the Link
  holds is its own building blocks.
- A Picture or Avatar: a picture input. Its description is words, as above.
- A Player's address: a web-address input.
- A yes-or-no input shows nothing by itself; it is for checkboxes (item 6) and for hiding a
  building block (item 4).

Two data points ruled with it:
- Number is added to the kinds of input (first entry), so a component can show "4 servings".
- The AppSpec has no web-address kind of field, so a text field can fill a web-address input. The
  built app makes a link only when the value is a web address, as with Inlay components' links
  today (build-log entry 51). No field kind is added.

Not settled by this ruling: what shows when a value is empty (item 4), repeating a building block
for each record (item 5), a link to another page of the app (item 6), and words the app's owner
types when adding the component (item 8).

### To apply

- `notes/component-builder.md` (piece 2's list, "How a building block gets its values", and the
  kinds of input in "What a component can show") — done 2026-12-20.
- The record type's published definition — not started; it follows the rest of the list.
- `../appspec-wizard-deploy`: the generator fills building blocks from inputs — not started; it
  comes with piece 3.

## 2026-12-20 (third) — What a component shows when a value is empty (triage F20)

The fourth item of piece 2's list (`notes/component-builder.md`, "Building it"): what shows when a
field is empty, and whether a building block can be hidden then.

Ruled by the user, as proposed. With no setup by the component's author:
- Empty means no value, blank text, or an input never linked to a field. Zero is not empty. An unset
  yes-or-no counts as no.
- Words with any empty input in them are hidden whole.
- A Date, Picture or Player is hidden when empty.
- An Avatar with no picture shows a plain gray circle.
- A picture's description that uses an empty input becomes the picture input's name.
- A Link with no usable address shows its contents, not as a link.
- A Stack, Row, Grid or Card is hidden when everything inside it is. A Divider alone does not keep
  it showing.

The author's choice: any building block can have one condition, "show only when" an input has a value
or is empty, or a yes-or-no input is yes or no. On a Stack, Row, Grid or Card it covers everything
inside.

Why:
- The built-ins already leave empty fields out, and a picture with no caption already takes its
  field's label as its description.
- The gray circle keeps the rows of a list of people lined up.
- The condition does the work of Inlay's Maybe block, fallback included, with no new building block:
  the 19 stay as ruled 2026-12-18.

The two examples: a profile card's bio line goes when there is no bio, its typed "About" heading
goes by a condition, and a "No bio yet" line shows only when the bio is empty. A checklist's "Done"
badge shows only when the checkbox input is yes.

Not taken: conditions on a choice's value, such as "status is Open", since each person's type has
its own choices and the component can't know them.

Not settled by this ruling: what shows when there are no records (item 5), and how empty form
controls behave (item 6).

### To apply

- `notes/component-builder.md` (piece 2's list, "When a value is empty") — done 2026-12-20.
- The record type's published definition — not started; it follows the rest of the list.
- `../appspec-wizard-deploy`: the generator hides empty building blocks and follows conditions — not
  started; it comes with piece 3.

## 2026-12-20 (fourth) — Lists: a 20th building block (triage F20)

The fifth item of piece 2's list (`notes/component-builder.md`, "Building it"): how a component
repeats something for each record.

Ruled by the user: List becomes the 20th building block. It holds one row's building blocks and
draws them once for each record.
- Its options: layout (stacked, side by side, or a grid with small, medium or large cells), spacing,
  lines between rows or none, and the words shown when it is empty.
- It repeats over the records the app hands to the component, or over a list inside one record, such
  as a recipe's ingredients.
- A component can have one List of records. Building blocks inside it read the inputs from their own
  row's record; those outside it are drawn once and can't read a record's inputs.
- The app picks, orders and narrows the records; the component only draws them. With no records, the
  List shows the author's words, or "Nothing here yet."; what is outside it still shows. When a search
  or filter finds nothing, it says "No matches."
- A list inside a record needs a new kind of input, list, which names what it needs from each entry,
  such as an ingredient's name and amount. This List can sit inside a List of records. Empty, it is
  hidden, unless the author typed words for that.
- Where the app shows several records, a component with no List of records is drawn whole once for each.
  The person adding it picks stacked or a grid.

This changes two earlier rulings: the building blocks go from 19 to 20 (2026-12-18, fourth entry), and
list joins the kinds of input (2026-12-20, first entry).

Why:
- The app already picks and orders the records, and the component only receives them (roadmap C5,
  2026-09-17).
- The AppSpec already stores a list inside a record (its `object-list` kind of field).
- Someone building a checklist looks for "List". The first proposal, a repeat option on Stack, Row and
  Grid, was dropped for that reason when the user asked whether we had a list.

The two examples: a profile card has no List; a page of members draws one card for each member. A
checklist is a Heading above a List, each row a Row holding the Checkbox and its Text.

Not settled by this ruling: the box that adds a new item, and what a click on a row does (item 6).

### To apply

- `notes/component-builder.md` (piece 2's list, "The building blocks", "What a component can show",
  "When a value is empty", "Lists") — done 2026-12-20.
- `notes/big-picture.md` (the count of building blocks) — done 2026-12-20.
- The record type's published definition — not started; it follows the rest of the list.
- `../appspec-wizard-deploy`: the generator draws a List, and draws a component once per record — not
  started; it comes with piece 3.

## 2026-12-20 (fifth) — Forms and actions (triage F20)

The sixth item of piece 2's list (`notes/component-builder.md`, "Building it"): how a component asks
the app to save, change or delete something.

Ruled by the user, as proposed. A component can ask the app for four things: add a record, change one,
delete one, or open a page. The app does each; the component never does (roadmap C5, 2026-09-17).
- Form becomes the 21st building block. It holds fields and a Save button, and its author chooses
  whether it adds a new record or changes the one shown. The app saves and shows the message.
- Each field fills an input. A Dropdown's choices come from the person's own type. When a type
  requires something the form doesn't ask for, the wizard says so when the component is added.
- Outside a Form, only a Checkbox or Dropdown can be used, and it saves as soon as it is changed. If
  saving fails, it goes back and says why.
- A Button saves its Form, deletes the record shown, or opens a page.
- Deleting always asks first. The app shows its own question, naming the record.
- A Link can also open a page of the app, so a whole row can be clickable. The person adding the
  component picks the page, which opens with that record.
- People can change or delete only their own records, so those controls are hidden on anyone else's.
- When a component is added, the wizard lists what it can do, and the person can leave any of it out.
  Where the app only shows information, forms, fields and delete buttons are left out.
- In a Form, a List over a list inside the record gets buttons to add and remove entries.
- A field in a Form always shows, even when empty, so it can be filled in.
- File joins the kinds of input. The File picker fills it, and a Link can open it.

This changes two earlier rulings: the building blocks go from 20 to 21 (2026-12-18, fourth entry, and
2026-12-20, fourth entry), and file joins the kinds of input (2026-12-20, first entry).

Why:
- Deleting asks first because a component may come from a stranger, whose button could say "Next" and
  delete. The app's question is the one thing its author can't word.
- The wizard lists what a component can do, rather than checking it, because the AppSpec doesn't say
  separately whether an app adds, changes or deletes a type.
- Saving at once outside a Form is how the built-in checklist works today.

The two examples: a profile card needs none of this. A checklist has a Form with one Text field to add
items; each row of its List has a Checkbox that saves at once, a Link that opens the item, and a Delete
button.

Not taken: actions on a second type of record, such as liking a post. That is a component of its own in
a slot (item 7).

The built-in checklist's Delete button, which deletes without asking, is not changed by this ruling.

### To apply

- `notes/component-builder.md` (piece 2's list, "The building blocks", "What a component can show",
  "How a building block gets its values", "Forms and actions") — done 2026-12-20.
- `notes/big-picture.md` (the count of building blocks) — done 2026-12-20.
- The record type's published definition — not started; it follows the rest of the list.
- `../appspec-wizard-deploy`: the generator builds Forms and actions — not started; it comes with
  piece 3. The wizard's list of what a component can do comes with piece 4.
