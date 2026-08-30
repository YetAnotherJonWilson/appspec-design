# Decisions Queue

The **inbox for Red items** surfaced during block-on-Red example runs. This is a staging
area, **not** a ratified record: entries here are decisions *awaiting the user's judgment*,
laid out with context but not made. The agent's value is exhaustively *surfacing* decisions,
not picking leans (autonomy plan, `decisions.md` 2026-05-24).

**The flow.** A run hits a Red → the `wizard-interviewer` deposits an entry here (full
context, options, links — never a recommendation) → **the user decides** → the conclusion is
promoted into `notes/decisions.md` (the ratified log) and `notes/open-questions.md` is
updated. The queue entry is then marked `promoted` or `dropped` and moved verbatim to
`archive/decisions-queue-resolved.md`, leaving its line in the index below — so this file
holds only what is open.

Nothing leaves this queue except by the user. The subagent writes *to* it and never edits
`decisions.md` or `open-questions.md`.

## What is Red (the triage bar)

A choice is **Red** — stop and queue it — if any of these holds:

- It **resolves or creates an open question** — OQ1–OQ7 or OQ-flow-1..4 in
  `open-questions.md`, or a genuinely new one.
- It **fills a parked schema slot** — P1–P7 in `schema/v0.md`.
- It **touches framework philosophy or the closed-top vocabulary** — the requirement-type
  set, the linkage chain's shape, the closed-top/open-bottom line, the no-AI / first-class-AppSpec
  commitments.
- It is a **modeling fork with downstream consequences** — e.g. embedded vs. referenced
  sub-records, app-level vs. per-type topology, a new field type.
- **You are not sure which it is.** When in doubt, it is Red.

A choice is **Green** — make it and log it — only when it is fully determined by the co-spec
or an already-ratified `decisions.md` entry, is local and reversible, and touches no P-slot or
OQ. (Creating an Answer node from a co-spec sentence; naming a data type the co-spec names;
adding a field the co-spec lists with an unambiguous closed-set type.)

Never pick a tentative lean and build past it — not even one the notes already record as a
"lean." Surface it with the lean cited as *not decided*.

## Entry format

```
### DQ-N — <one-line decision/question>

- **Raised by:** example #NN (or: slate co-spec) — <date>
- **Status:** queued | under-review | promoted → decisions.md <date> | dropped
- **Maps to:** OQ_ / P_ / a new question (and the example's pre-identified block item)
- **What the run hit:** the concrete spot in the flow where the choice arose.
- **Options:** each candidate with its trade-off / what it costs downstream. Lay them out;
  do not recommend one. Cite any existing tentative lean as *lean, not decided*.
- **At stake:** what choosing wrong would lose, and what else the choice ripples into.
- **What would resolve it / what the run needs to proceed.**
- **Blocks:** which example branches are parked until this is ratified.
```

Keep entries self-contained — the user should be able to decide from the entry plus the
linked OQ/P, without replaying the run.

---

## Queue

### DQ-68 — An aggregation's caller-relative scope can only match a *field's values*; "the asks aimed at my requests" needs to match the caller's own *records themselves*

- **Raised by:** example #24 (the "Demand" board, the first idea-list app) — 2026-08-29, driven
  session one. Session: `../appspec-wizard/sessions/24-demand-sites.json` (step 129,
  `no-legal-answer`). The co-spec named this in advance as pressure point 2 ("DQ-67's `in` scope,
  first exercise"). Run record and the floor verbatim: `examples/apps/24-demand-sites.md`
  § *Run record — driven session 2026-08-29*.
- **Status:** under-review
- **Maps to:** **OQ9(a)** — the scope grammar's stopping point ("widenings wait for a forcing
  example"; this is one) — and **OQ9(b)**, the caller-kept vs communal presentation of the
  `scope in:` choices (the headers mislabeled the collection this read needed). Touches DQ-67
  (the `scope` slot: `by` author-or-field, `in` a caller-owned collection's *field*), DQ-21/DQ-26
  (collect vs derive), DQ-23 (`input`), DQ-60 (no forward references). No parked P-slot.
- **What the run hit — the story from scratch.** The Demand board is a public board where
  people post a **request** ("comedian X should come to Minneapolis", "someone should build this
  app") and others **join** it to show demand. Each request is a record in its poster's own repo.
  Two things can be *asked* of a request's owner: to **merge** a similar request into theirs, or
  to **hand over ownership**. The co-spec (decision 6) makes an ask a small `Ask` record in the
  *asker's* repo, pointing at the target request, and says the owner "sees asks aimed at any of
  their requests and acts by hand." That read — *the asks aimed at my requests* — is the only way
  an owner ever sees an ask; there is no everyone's-asks page.

  So the read is: gather every `Ask` record across everyone's repos, and keep only the ones whose
  `request` field points at **one of the caller's own Request records**. Rounds 1 and 2 of the
  interview (the board, joining, updates, ownership grants, my-requests) were expressed and placed
  cleanly. In round 3 the wizard reached the **method question** (T16) for this read — the step
  where the builder describes the server-side query: name, kind, how it is served (an aggregation
  across everyone, or a derivation), what it returns, its caller parameter, and — since DQ-67 —
  its **scope**: "gather from everyone, or only from records whose author (or one of their fields)
  is in one of YOUR OWN collections — and if so, which collection and which *field* of it holds the
  allowed values?"

  That last clause is the wall. DQ-67's scope grammar keeps records whose author or named field is
  one of the **values of a field** in a collection the caller owns. #22's follows lens fit it
  exactly: keep recommendations whose *author* is one of the values of my `Follow.person` field.
  Here the thing to match is not a field's value but the **request record itself** — the Ask's
  `request` reference points at a record, and no field of Request holds a record's own identity
  (there is no id or uri field; the reference is to the record, not to a field). Every `scope in:`
  choice the screen offered (`dt-request.title`, `.description`, `.kind`, `.status`,
  `.mergedInto`, …) would have declared a false match. The one collection the screen labeled
  *Your own* — `dt-ownership-grant.request` — is a different set (requests I was *granted*, not
  requests I posted). The driver declared the wall rather than pick a lie.

  The floor and the declared `need` are quoted verbatim in the run record. Round 4 (the remembered
  default kind) was never entered; a second scoped-looking read — the supporter count following
  `mergedInto` (pressure point 1) — was queued behind this one and has not reached its method
  question.
- **Options** (laid out, not recommended):
  1. **Let `in` name a collection with no field — "the records themselves."**
     `scope: { by: { field: "request" }, in: { dataTypeId: "dt-request" } }` (field absent) means:
     keep Ask records whose `request` reference points at one of the caller's own Request
     records — a match by record identity. A grammar widening of DQ-67's slot, exactly the kind
     OQ9(a) says waits for a forcing example. First exercise of `by:{field}` too. Costs: the
     schema entry (`in.field` becomes optional with a stated meaning), T16's clause and its choice
     list (a per-collection "the records themselves" entry under each caller-owned type), engine
     typing + refusal tests (the `by` side must then be a `reference` field to that same type — a
     DQ-60-style rule), the flow prose. Ripple: OQ9(b)'s header sort put `dt-request` under *Shared*
     because the board aggregates over it — the same type is both communal and caller-kept, the
     case OQ9(b)'s lean already accepted; the presentation stays over-inclusive and sorted.
  2. **Keep `in` field-only; serve the read as `computed` with `derivesFrom: [dt-ask, dt-request]`.**
     No grammar change. Costs: it declares a plain collect as a derivation — the exact reading
     DQ-67 rejected for #22 ("a query that returns existing records unchanged but fewer of them is
     still an aggregation"); a future developer reading `computed` would be misled; the read leaves
     the A7 aggregation axis. Ripple: reopens DQ-67's point 2.
  3. **Keep `in` field-only; the lens goes into the method's description prose** ("returns the asks
     aimed at the caller's own requests"), served `appview`, unscoped. No engine change; the run
     would likely reach emission. Costs: the read's defining lens lives outside the vocabulary —
     the reading DQ-67 declined for #22's follows lens (DQ-44's "honest plumbing, dishonest map").
     Whether *this* lens is the app's identity the way #22's was (co-spec decision 6 makes it the
     owner's only way to see asks) is the user's call. Ripple: a generator cannot build the read
     from the document.
  4. **Change the product, not the vocabulary: drop the Ask record** — co-spec decision 6's stated
     fallback ("people ask out of band and the owner just sets the link"). The read disappears.
     Costs: the merge/ownership *asking* feature; the user chose the ask record knowing this was
     the fallback. Ripple: none in the schema; #24's co-spec changes; pressure point 1 (counting
     across a merge) becomes the next method question on the floor. Not an engine option — a
     co-spec edit, the user's alone.
- **At stake.** Whether "the records the caller owns" is a first-class thing a scope can name.
  Any app where someone owns a thing others point at, and needs to see what points at theirs —
  replies to my posts, offers on my listing, RSVPs to my event, asks on my request — is this read.
  Choosing 2 or 3 leaves every such app expressing its central read dishonestly or in prose;
  choosing 1 widens a grammar that was deliberately kept minimal, on its first forcing example.
  #25–#27 (drafted 2026-08-29) do not contain this read as drafted; a comments-on-my-posts view
  would.
- **What would resolve it.** A ruling on options 1–4. For 1: the exact grammar (field absent vs
  an explicit marker), the `by`-side rule (must it be a `reference` to `in.dataTypeId`?), and the
  T16 choice wording. Trials of 1–3 are runnable now (`option-trialist`, worktrees of
  `../appspec-wizard`; re-drive from `sessions/24-demand-sites.json`); 4 is not trialable
  without the user's co-spec change.
- **Blocks:** #24 round 3 (asks, merge link, the merged-supporters count — pressure point 1 sits
  behind it), round 4 (the default kind), and session two (the value-list edit) — the whole rest
  of #24. Nothing else queued depends on it.
- **Prepared for ruling (2026-08-29):**
  - *The story, from scratch:* The Demand board (example #24) is a public notice board. Anyone
    posts a **request** for something they want to exist ("comedian X should come to Minneapolis",
    "someone should build this app"), and other people **join** it to show demand. Every request is
    a record kept in its poster's own data store (their repo). Two things can be asked of a
    request's owner: to **merge** a similar request into theirs, or to **hand over ownership**. The
    product decision (co-spec decision 6) makes such an ask a small `Ask` record kept in the
    *asker's* repo, pointing at the target request, and says the owner "sees asks aimed at any of
    their requests and acts by hand". There is no everyone's-asks page, so that read is the only way
    an owner ever sees an ask. The wizard had already expressed the board, joining, updates,
    ownership grants and a my-requests page (rounds 1 and 2) and placed them on pages. In round 3 it
    reached the **method question** (T16) for the read "see the asks aimed at my requests". That is
    the step where the builder describes the server-side query behind a read that gathers records
    from everyone's repos: its name; whether it is an **aggregation** (collect existing records
    across everyone, `served:"appview"`) or a **derivation** (work out values present in no record,
    `served:"computed"`); what it returns; its one caller parameter (`input`); and, since the ruling
    on app #22 (DQ-67), its **scope**, a way to say "keep only the gathered records whose author, or
    one named field, is one of the *values of a field* in a collection I own", as #22 kept
    recommendations whose author was in the caller's own Follow list. Here the thing to match is
    not a field's values but the caller's own Request **records themselves**: an Ask's `request`
    field points at a whole record, and a record has no field holding its own identity. Every
    "scope in:" choice on screen (Request.title, .kind, .status, .mergedInto, ...) would have
    declared a false match, and the one collection the screen labelled "your own"
    (OwnershipGrant.request) is a different set (requests granted to me, not posted by me). The
    driver declared the wall at step 129 rather than pick a lie. Three option trials replayed the
    128 accepted answers with the floor matching at every step and drove on from there.
  - *Precedents:*
    - 2026-06-08 DQ-21: the aggregation marker lives per query on the method (`served:"appview"`),
      and the A7 coverage axis ticks on its presence. Options 1 and 3 keep the asks read on that
      axis; option 2 takes it off.
    - 2026-06-08 DQ-23: `input` is the one per-call caller parameter; static signature and runtime
      data flow are separate things. All options leave this read's `input` absent (the subject is
      whoever is asking); nothing in the vocabulary lets a query say "follow a link from the
      parameter", which is the second wall below.
    - 2026-06-13 DQ-26: `computed` marks a derivation that "derives values present in no source
      record"; aggregation collects, computation derives. Option 2 contradicts the definition as
      written.
    - 2026-06-13 DQ-28: `derivesFrom` is a computed method's corpus, a static no-edge declaration
      paired with `computed`, adopted to make a dependency visible. Option 2 borrows it for a read
      that derives nothing; option 1 gives the widened scope the same static, no-edge properties
      DQ-67 already gave it.
    - 2026-07-03 DQ-44: the client-realizable-floor test, and the "honest plumbing, dishonest map"
      rejection of a shape that left the app's core intent mapped to nothing in the graph. Bears on
      option 1 (a record-identity match is checkable by a client that fetched the records; OQ9(a)
      says the floor is met by construction) and against option 3 (the lens maps to prose).
    - 2026-08-19 DQ-60: no forward references; `description` made authorable as content; the
      revisit fill sets only an empty `input`. Option 1's proposed typing rule (the matching field
      must be a reference to the named collection) is a DQ-60-style rule; under every option a scope
      forgotten at authoring has no late door.
    - 2026-08-28 DQ-67 point 1: which records the reader is served is declared shape, and prose was
      rejected for #22 *because* the follows lens was the product's identity ("no everyone's view
      exists"). Cuts against option 3 unless this lens is judged not the app's identity the way
      #22's was; the co-spec's decision 6 makes it the owner's only way to see asks.
    - 2026-08-28 DQ-67 point 2: records returned unchanged but fewer of them is still an
      aggregation; `computed` was rejected as misleading a future reader. Option 2 reverses this
      for the record-identity case.
    - 2026-08-28 DQ-67 property 6: "minimal grammar now, grown per forcing example", each widening
      passing the client-floor test. Pulls both ways on option 1: it is the widening the ruling
      anticipated, and it is a widening of a grammar deliberately kept minimal.
    - 2026-08-29 OQ9(a)/(b) leans (open, not ratified): widenings wait for a forcing example; the
      scope choice list stays over-inclusive and sorted, never filtered. Option 1 is the first
      forcing example; options 1 and 2 both show the sort mislabelling a collection (Request under
      *Shared*; Ask re-filed under *Your own* once its read is `computed`).
    - 2026-06-14 DQ-32 and 2026-08-17 DQ-62: a setting that drives a read uses the `parameterizes`
      edge; the wire's input end is a `do-ui` input. Not about DQ-68's options; bears on the
      incidental finding from option 2's trial (the engine accepted a `do-data` settings form as a
      wire's input end and wrote the edge).
    Two pulls in different directions: DQ-67's "minimal grammar" against its own "grown per
    forcing example" clause, on option 1; and DQ-67's points 1 and 2 together close options 2 and
    3 as they were framed for #22, so either depends on finding #24's read different from #22's.
  - *Per option:*
    1. **Widen the scope so `in` may name a collection with no field, meaning "the records
       themselves"** (keep Ask records whose `request` points at one of the caller's own Request
       records). Cost: `in.field` becomes optional with a stated meaning in the schema; a typing rule
       (the `by` field must be a reference to `in.dataTypeId`; an author match is refused); one
       "(the records themselves)" choice per caller-owned collection; flow prose; the first exercise
       of `by:{field}`. Trial (`notes/trials/dq-68/option-1.md`): about 105 source and doc lines;
       typecheck clean; 172 of 172 tests (two old header-sort expectations updated, one test
       added); the wall clears in one accepted answer that reads exactly as the entry's example;
       walled at the very next question (the second wall, below), so emission under option 1 was
       never observed. Consistent with DQ-21/23/26/28, DQ-67 points 1 and 2 and its
       grown-per-forcing-example clause; strains DQ-67's minimal-grammar line and the closed-top
       growth discipline. At the screen: one more entry per collection ("Request (the records
       themselves)") and a reworded clause; readable, but Request still sits under *Shared
       collections*, and the `by` half (which field of Ask does the pointing) has never been a
       choice on screen, only free text the builder must know to supply.
    2. **Keep the grammar; declare the read a derivation** (`served:"computed"`,
       `derivesFrom:["dt-ask","dt-request"]`, the rule in the description). Cost: a plain collect
       declared as a derivation, the reading DQ-67 rejected for #22; reopens DQ-67 point 2; the
       read leaves the A7 axis; `derivesFrom` is unvalidated (any strings accepted). Trial
       (`option-2.md`): three lines of guidance text, no engine behaviour change (the payload was
       always legal); 171 of 171; emitted at step 160 with 4 methods. Side effect: at the next
       question Ask's fields re-sorted from *Shared* to *Your own* (a mislabel; the OQ9(b) sort
       counts a type communal only when an `appview` method returns it). Consistent with DQ-28's
       pairing; strains DQ-21, DQ-26 and DQ-67 point 2. At the screen: the same question with one
       added sentence telling the builder to call it a derivation; the builder must hold two ideas
       that pull against each other ("fewer records is a scope" and "fewer records by identity is a
       derivation"); the relation is never captured as data.
    3. **Keep the grammar; an unscoped `appview` query returning Ask, the rule in the
       description.** Cost: the read's defining lens lives outside the vocabulary (DQ-67 point 1's
       rejection, unless this lens is judged not the app's identity); a generator cannot build the
       read from the document. Trial (`option-3.md`): zero source change; 171 of 171; emitted at
       step 159 with 5 methods. Finding: stripped of descriptions the asks query is shape-identical
       to the board query, so the shape alone reads as the everyone's-asks feed the co-spec says
       does not exist. Consistent with DQ-21/26/28 and the closed-top line; strains DQ-67 point 1
       and DQ-44's map test. At the screen: nothing changes; "gather from everyone" plus a sentence
       is the obvious move, and nothing downstream signals that the sentence is now the only place
       the rule lives. Legible at the moment of answering, illegible in its consequence.
    4. **Drop the Ask record** (co-spec decision 6's stated fallback: people ask out of band and
       the owner just sets the link). Cost: the in-app merge/ownership asking feature; the read
       disappears; the user chose the Ask record knowing this fallback. Not trialed (it needs the
       co-spec edit first). Touches no precedent; OQ9(a) keeps waiting for a forcing example. Round
       3 would be re-entered with different intent, and the next method question is the second wall.
    **The second wall, met under every option.** The supporter count that follows `mergedInto`
    (r12, the co-spec's pressure point 1: "supporters of this request, plus of any request merged
    into it") is relative to the **request on the page**, the query's parameter, not to the
    caller's own records. No scope, widened or not, applies to it, and the vocabulary has no slot
    for "follow a reference link from the parameter". Every trial reached this question next and
    the outcome was purely driver judgment: option 1 walled; option 2 bound the existing
    `getSupporters` (whose description still says "pointing at the given request", with no door to
    revise it); option 3 authored a second `appview` query with the link-following in prose (the
    supporters list then binds two methods and nothing asked which it renders). The entry's four
    options do not address it, and a ruling on DQ-68 alone does not settle it; whether it is
    folded into this ruling or queued on its own is the fifth question below.
  - *What the evidence settles / does not settle:*
    - Settles: option 1 is buildable at small size, typechecks, passes the suite, and clears this
      wall in one answer; options 2 and 3 take #24 to an emitted document with a clean generation
      gate (option 2 needs three lines of guidance for the route to be visible, option 3 nothing);
      no option reaches the second wall with anything to offer; option 3's emitted method is
      indistinguishable in shape from the board query; option 2 re-files Ask under *Your own*;
      the engine accepts a `do-data` form as a wire's input end (incidental, independent of DQ-68).
    - Does not settle: whether "the records the caller owns" belongs in the vocabulary; whether
      this lens is the app's identity the way #22's was; whether record-identity matching is a
      derivation; what a generator would build from any of the three documents (none was run);
      whether the second wall needs a slot or stays prose; whether a `do-data` form may be a wire's
      input end; the product question in option 4.
  - *The questions only the user can answer:*
    1. Is "the records I own in this collection" a thing an aggregation's scope may name, on the
       first forcing example of a grammar kept minimal on purpose, or does the grammar stay put? If
       it may: is a missing `field` the marker, and must the matching field be a reference to that
       collection?
    2. Is "the asks aimed at my requests" this app's identity the way "recommendations from people
       I follow" was #22's (the co-spec makes it the owner's only way to see asks), so that prose
       is the reading DQ-67 already declined, or is it a bounded read where a description sentence
       is acceptable?
    3. Does matching against records themselves differ from matching against a field's values
       enough to call it a derivation here, reversing DQ-67's point 2 for this case?
    4. Is losing the in-app asking feature (option 4) a product change you want?
    5. The second wall: should "follow a link from the request on the page" be ruled now alongside
       DQ-68 (link-following stays prose; or a parameter-relative slot is added; or binding the
       existing query with a stale description is acceptable), or queued as its own decision when
       #24 re-drives?
  - *Propagation, per option:*
    - **Option 1:** `notes/decisions.md` new entry (the DQ-68 ruling; OQ9(a)'s first widening with
      #24 as the forcing example; OQ9(b)'s over-inclusive sort confirmed by a case where the
      *Shared* entry was the right one); `notes/open-questions.md` OQ9(a) and (b) updated;
      `notes/wizard-flow.md` § T16 (heading tag, intro, the whole scope bullet; draft at
      `../appspec-wizard-trials/dq68-opt1/docs/proposed-flow-DQ-68-option-1.md`) plus an entry in
      `archive/wizard-flow-updates.md`; `schema/v0.md` `methods[].scope` (`in.field` optional, its
      meaning, the reference-typing rule); engine: lift `trial/dq68-opt1` commit `129f93b`
      (`src/types/appspec.ts`, `src/templates/t16-method.ts`, `src/engine/engine.test.ts`,
      `docs/replay-authoring.md`); all 18 fixture replays pass unchanged; re-drive #24 from step 129
      (the trial session is the expected path to step 130, where the second wall needs an answer).
    - **Option 2:** `notes/decisions.md` entry reopening DQ-67 point 2 (stating how record identity
      differs from #22's case, or that the cost is taken); `notes/open-questions.md` OQ9(a) (the
      grammar stays; the forcing example was routed around); `notes/wizard-flow.md` § T16
      (`served`, `derivesFrom`, `scope` and engine bullets; draft at
      `../appspec-wizard-trials/dq68-opt2/docs/proposed-flow-DQ-68-option-2.md`); `schema/v0.md`
      comments on `served`, `derivesFrom` and `scope`; engine: `src/templates/t16-method.ts`
      guidance from `trial/dq68-opt2` commit `88de1ce`, optionally `derivesFrom` validation and the
      OQ9(b) sort rule; no replay breaks; #24's emitted document exists in that worktree
      (`sessions/trial-24.appspec.json`) and would need a fixture and replay.
    - **Option 3:** `notes/decisions.md` entry as a bounded exception to DQ-67 point 1;
      `notes/open-questions.md` OQ9(a); `notes/wizard-flow.md` § T16 (the scope bullet's stopping
      point and the engine bullet; draft at
      `../appspec-wizard-trials/dq68-opt3/docs/proposed-flow-DQ-68-option-3.md`); `schema/v0.md`
      `scope` comment ("`in` is field-only; a record-identity lens is description prose, which a
      generator will not honor"); `docs/replay-authoring.md` T16 line; no engine, test or fixture
      change; #24's emitted document exists in that worktree and would need a fixture and replay.
    - **Option 4:** `examples/apps/24-demand-sites.md` co-spec (decision 6 flipped to its fallback;
      the data sketch drops `Ask`; view 3 drops "asks aimed at them"); no `decisions.md`,
      `open-questions.md`, flow, schema or engine change; DQ-68 marked dropped with the reason;
      re-drive #24 from the round-3 "new line of thought" event, not from step 129.
    - **Every option:** the second wall is the next question on the floor for #24 and needs either
      a ruling here or its own queue entry; the `do-data` wire finding (DQ-62 / T11 species B say
      `do-ui`; `src/templates/t15-group.ts` and `src/engine/engine.ts` accept `do-data`) is its own
      queue item; `examples/queue.md` and `README.md` rows for #24.

### DQ-69 — An aggregation returns exactly one record type: a page that lists two types in one stream, with a per-row count, filtered by a field value, has no method vocabulary

- **Raised by:** example #25 (the mental-health community, the second idea-list app) — 2026-08-29,
  its first driven session. Session: `../appspec-wizard/sessions/25-mental-health-community.json`
  (step 47, `no-legal-answer`). The co-spec named pressure points 2 and 4 in advance; both landed
  on this one floor. Run record and the floor verbatim: `examples/apps/25-mental-health-community.md`
  § *Run record — driven session 2026-08-29*.
- **Status:** under-review
- **Maps to:** a new question (no open OQ; no parked P-slot). Touches DQ-21/DQ-26 (aggregation
  collects, computation derives), DQ-23 (`input` = the one caller parameter, a record type), DQ-28
  (`derivesFrom`), **DQ-31** (the component-side `union` render — one list over several member
  types — which the schema restricts to the reader's own single-writer collections), DQ-46/47 (one
  realizing component per read), and #24's finding that a filter by field value has no slot.
- **What the run hit — the story from scratch.** The mental-health community is a public board
  divided into **divisions** (anxiety, grief, …). Its main page is one division's feed: **resources**
  (a book, an article, a therapist — with a link and why it helped) and **ideas** (a thought, a
  question) **interleaved newest first**, and beside each post **how many people marked it "this
  helped me" and who they were**. Every post and every mark is a record in its author's own repo, so
  the page is gathered across everyone — an appview query, which the flow models as a *method*.

  The interview modeled the three record types (Resource, Idea, Helped — the mark, with two optional
  references, one to each post type) exactly as agreed, then reached the **method question** (T16)
  for the feed — the step where the builder describes the server-side query behind a read that
  gathers from everyone: name, kind, how it is served, **what it returns**, and its one caller
  parameter. Three things the page needs have no slot there: **(a)** the return names *one* record
  type (`returns: {dataTypeId, list}`), and this page returns two — naming either misdescribes half
  the rows; **(b)** the count beside each post is a value no record holds ("how many Helped records
  point at this post"), and nothing says "each returned row also carries this"; **(c)** the page's
  parameter — *which division* — is a value of a field, and `input` takes a record type (the same gap
  #24's board reported). The flow's existing "one list over several types" idea (DQ-31's union
  render) is, by the schema's own words, a display-time union over the reader's *own* records, not a
  cross-repo gather. One method question fires per read, so "one method per type" was not reachable
  from that floor either. The driver declared the wall rather than leave the return blank (legal, but
  it carries the page's defining shape into free text).

  Nothing after round 1 was reached: no components, views, the my-posts page, or the default
  division (Settings singleton, the DQ-32 edge). Document at the wall: 1 answer, 4 requirements, 3
  types, 0 methods/components/views; 46 questions, 0 rejected payloads.
- **Options** (laid out, not recommended):
  1. **Extend the method vocabulary to say what the page is** — three small additions, the
     server-side counterparts of things the flow already has: **(a)** a union return
     (`returns: {dataTypeIds: [...], list: true}` — the server-side twin of DQ-31's client-side
     union); **(b)** a per-row aggregate facet (each returned row carries a count and/or the authors
     of a second type's records pointing at it — a derived facet on a collect, not a second read);
     **(c)** a field-value parameter (`input` may name a field of the returned type, not only a
     record type). Costs: three schema entries, T16 wording and choices, engine typing + refusal
     tests, the DQ-31 union's component render extended to an aggregated source (or a second union
     species). Ripple: (b) blurs DQ-21/DQ-26's collect-vs-derive line on one method (a collect whose
     rows carry a derived value); (c) also settles #24's board filter finding.
  2. **Rule that a mixed feed is one read per type, and a count is its own read** — no grammar
     change on the return. Round 1 re-entered with the alternative granularity: "resources in a
     division" and "ideas in a division" as two reads (two methods, two list components side by side
     on the division page), and "how many marked this helped" as a third read served `computed`
     over Helped. Costs: the co-spec's *one stream* is given up (the page shows two lists, not one
     interleaved feed); (c) the field-value parameter is still missing, so the division filter goes
     to prose or needs (c) alone; the count's `returns` is a value, not a type — whether a
     returns-less computed method binds to a per-row spot is itself unknown. Ripple: a ruling that
     "one stream over two types" is out of the vocabulary's scope for aggregated reads; every
     mixed-type feed (a timeline of posts and reposts, a notifications list) is two lists.
  3. **Keep single-type returns; move the mixing to the component** — two methods (one per type),
     and DQ-31's `union` render widened to accept aggregated members (a union component bound to
     two appview methods, interleaved by the render's `renderBy`). The count as in option 2 (its own
     computed read), the filter needing (c) or prose. Costs: the schema's restriction of `union` to
     single-writer own collections is lifted (that restriction was DQ-31's explicit choice); the
     engine's T12/T15 grouping must allow one component over two methods; one read per type as in
     option 2 (the co-spec's *one read* becomes two, but the page still shows one stream). Ripple:
     DQ-46/47 (one realizing component per read) — two reads, one component.
  4. **Change the product: one `Post` type with `kind: resource | idea`** (the #24 shape the user
     declined in decision 2), making the return single-typed; the count (b) and the filter (c)
     remain. Not an engine option — a co-spec edit, the user's alone; it also loses the deliberate
     "two types vs one type with a kind" comparison between #24 and #25.
- **At stake.** Whether the vocabulary can describe a page that shows more than one kind of thing
  in one list, gathered from everyone — the most ordinary shape on the network (a timeline, a
  notifications feed, a search result). Options 2 and 3 say "two reads, and the stream is a display
  matter"; option 1 says the server-side query itself is polymorphic. Separately, whether a collect
  may carry a per-row derived value (b) — every "N likes" beside a post is this.
- **What would resolve it.** A ruling on 1–4; for 1, the shapes of (a), (b), (c); for 2/3, where
  the count lives and whether the division filter gets (c) now. Trials of 1–3 are runnable
  (`option-trialist`; re-drive from `sessions/25-mental-health-community.json`, steps 1–46).
- **Blocks:** all of #25 (its main page is the wall); #24's board filter (c) shares the gap but is
  not blocked by it (expressed as prose there). #27's technology page (sites using it, with a
  count) will meet (b) and #26's community feed will meet (a).
- **Prepared for ruling (2026-08-29):**
  - *The story, from scratch:* App #25 is a public mental-health community board split into
    **divisions** (anxiety, grief, and so on). In a division people post **resources** (a book, an
    article, a therapist — with a link and a line on why it helped) and **ideas** (a thought, a
    question). Anyone can mark a post "this helped me"; each mark is a small `Helped` record pointing
    at one resource or one idea. Every post and every mark lives in its author's own data store (their
    "repo"), so the division page — one list mixing resources and ideas newest first, with "N people
    found this helpful, and who" beside each post — must be gathered across everyone's repos. The
    flow's word for such a gathered read is a **method**: a server-side query the builder describes at
    the **method question** (T16) by name, how it is served (an **aggregation**, which collects
    existing records, or a **derivation**, which works out new values), **what it returns** (one record
    type), and its one **caller parameter** (`input`, a record type). The interview modeled Resource,
    Idea and Helped exactly as agreed, then reached the method question for the division page and
    found three things it could not say: the return names one type and the page returns two; nothing
    says "each returned row also carries a count of the marks pointing at it and their authors"; and
    the page's parameter, which division, is one value of a field, not a record. The flow's existing
    "one list over several kinds" idea — the **union render** the calendar app uses (DQ-31), where one
    component merges several of the reader's *own* collections ordered by a shared field
    (`renderBy`) — is, by the schema's words, not for gathered data. The driver declared the wall rather
    than leave the return blank (legal, but it puts the page's whole shape into free text). Nothing
    after that question was reached: no components, no pages, no my-posts page, no default-division
    setting. Three trials (`notes/trials/dq-69/`) then re-drove the app from the saved session:
    option 1 emitted; option 2 walled one screen later, at the **placement question** (T20, the step
    that puts each component on a page); option 3 emitted with one refused probe. Both emitted runs
    also reproduced the finding queued as **DQ-70** (the engine accepted a stored-settings form as the
    input end of the wire that drives the feed) — referenced here, not prepared.
  - *Precedents:*
    - Inherited wizard (`../atproto-app-builder/src/types/wizard.ts`, `QueryMethod`) — a query has
      exactly one `returnsRecordType`; the single-type return is inherited, not a v0 invention.
      Option 1(a) departs from the inherited shape; options 2–4 keep it.
    - 2026-06-08 DQ-21 — the aggregation marker lives per query on the method; the A7 axis ticks
      on an appview-served method. Every option keeps the feed on that axis; options 2 and 3 add a
      `computed` count method beside it.
    - 2026-06-08 DQ-23 — the component binds the method and "the render derives from `returns`";
      `input` is the one per-call caller parameter, a record type. Option 1(a) makes `returns`
      plural; 1(c) widens `input` to a field value; options 2/3 leave a returns-less count whose
      render derives from nothing.
    - 2026-06-13 DQ-26 — "aggregation collects/merges, computation derives"; `computed` is for
      values present in no record. Option 1(b) puts a derived value on a collect (the entry's own
      ripple note); options 2/3 keep the line by making the count its own `computed` method.
    - 2026-06-13 DQ-28 — `derivesFrom` was added rather than broadening `input`, because one slot
      may not mean two things and a dependency should be visible. Cuts against 1(c) (`input` as a
      record *or* a field); supports naming the count's dependence on Helped somewhere visible.
    - 2026-06-14 DQ-31 — the union render is a display-time merge of the reader's own single-writer
      collections, "NOT a served:appview aggregation"; `renderBy` must exist on every member; one
      `DatedItem`-with-a-kind was rejected because the kinds' fields diverge, kept only "as the
      fallback if kinds prove structurally uniform". Option 3 reverses the own-collections clause;
      1(a) adds a server-side twin and leaves DQ-31 intact; option 4 is DQ-31's rejected (b). The
      option-3 trial found the engine had never enforced either DQ-31 clause.
    - 2026-06-14 DQ-32 — a stored setting that drives a read uses the existing `parameterizes`
      wire. Under option 2 that wire (a single string) can reach only one of two lists; under 1/3 it
      reaches the one feed. DQ-70 sits on top of this.
    - 2026-06-16 DQ-33 — a value derived over a component's *own bound data* (a streak) is
      component-internal rendering: no method, `served` unset; `computed` is for cross-repo
      derivations. A count over everyone's marks is cross-repo, so this does not plainly cover (b) —
      but it is the nearest ruling on "a number beside a display", and no trial used it.
    - 2026-07-03 DQ-44 — "honest plumbing, dishonest map": the app's defining intent must map to
      the graph, not prose; also the client-realizable-floor test. Bears on leaving the feed's
      shape, the count, or the filter in description text (every option leaves "newest first"
      there; options 2/3 also leave the filter there).
    - 2026-07-03 DQ-46 / DQ-47 — one realizing component per requirement; every requirement bound
      or disposed before generation. Option 3's one component over three reads is the reverse
      direction, already legal; option 2's separate count component has nowhere to land.
    - 2026-08-19 DQ-60 — no forward references; the revisit fill sets `input` only. Option 1's new
      slots have no late-fill door (the gap DQ-67 accepted for `scope`).
    - 2026-08-20 DQ-64 — one requirement may span several types, and "one component over all of
      them" is "exactly what a union read wants". Supports the original one-read-over-three-types
      break-down; options 2/3 instead split the read per kind at the break-down question (T3.5).
    - 2026-08-28 DQ-67 — which records the reader is served is declared shape; the `scope` slot
      entered at minimal grammar, grown "per forcing example"; its `by:{field}` check reads the
      returned type. Supports (c) as shape rather than prose, and names #24/#25 as the forcing
      examples a filter grammar was waiting for. Under 1(a) that check and the OQ9(b) header sort
      must read every returned type (the trial did so).
    - OQ9 (open) — where the scope grammar stops; the lean that an over-inclusive choice list beats
      one that might exclude the right entry. Bears on option 1's 27-entry screen.
    - #24 finding 7 (2026-08-29, not a ruling) — a filter on a plain field value has no slot. Need
      (c) is that finding's second sighting.
    Pulls: DQ-67 (declare what shapes the read) against DQ-23/DQ-28 (one slot, one meaning; `input`
    is a record). DQ-31 (a union is own-data, display-time) against DQ-64's "one component over all
    of them" applied to a gathered read.
  - *Per option:*
    1. **Extend the method vocabulary** — `returns` may list several types; a `rowFacet` says each
       row carries a count and/or the authors of a second type's records pointing at it; `input`
       may name a field. *Cost:* three schema entries and T16 wording; the collect-vs-derive line
       blurred on one method; `input` with two meanings (DQ-28's objection); a generator that must
       render a union return and a per-row facet with no `renderBy`. *Trial* (`option-1.md`):
       +367/−26 in 5 files, 172 tests, **emitted**, all three rounds expressed, no new wall; each
       addition holds a fact nothing else in the document holds; the DQ-67 field check and OQ9(b)
       sort went plural; procedures refuse a field input. *Consistent with* DQ-21, DQ-67, DQ-31
       untouched; *strains* DQ-23, DQ-26, DQ-28. *At the screen:* the same question with two more
       sentences and three more choice headers; the facet entry reads naturally ("Helped pointing at
       Resource / Idea (count / authors)"); the union return needs the builder to know a JSON key; the
       field-parameter list is long, unsorted by fitness, and includes fields that make no sense as a
       parameter (`dt-helped.resource`); the choice list grew from 13 to 27 entries.
    2. **No vocabulary change; one read per type, the count its own read** — the page becomes two
       side-by-side lists. *Cost:* the co-spec's "one stream" is given up (a co-spec edit); the
       division filter stays prose (or needs (c) alone); the settings wire drives one list of two.
       *Trial* (`option-2.md`): two guidance sentences only, 171 tests unchanged, **walled at the
       placement question, step 69**: the count was authorable (a `computed` method with no `returns`
       and no `input`, accepted without warning), bindable, realized only as `open` ("beside each
       post" in free text), then had **no place to land** — a page's component list is flat, nothing
       puts a component inside another list's rows, a composite takes whole components, and placing
       it as a sibling block describes a different product. *Consistent with* DQ-23, DQ-26, DQ-28,
       DQ-31 as ratified; *strains* DQ-44 (shape, filter and per-row spot all in prose) and DQ-32
       (one wire, two consumers). *At the screen:* the rule appears as guidance at the break-down
       question; the method question fires three times and is answerable each time; the `scope in:
       dt-resource.division` choice is a trap (it means "divisions I have posted in"); the cost shows
       only at placement — legibly, but with no warning before.
    3. **Single-type returns; mix at the component** — two methods, one feed component binding both
       (and the count method), the DQ-31 union widened so a member may be the type an appview method
       returns. *Cost:* DQ-31's own-collections clause reversed and its `renderBy` rule enforced for
       the first time; the count sits on the feed with nothing in the document saying it attaches to
       rows (option 2's wall, silent here); the filter in prose; two `parameterizes` edges land on a
       feed whose methods declare no `input`. *Trial* (`option-3.md`): a T12 validator, +284/−4 in 4
       files, 177 tests, **emitted**, one refused probe (`renderBy:"createdAt"` — no such field);
       the union's ordering field was `division`, identical on every row of a one-division page, so
       the interleaving was never really exercised. *Consistent with* DQ-23, DQ-26, DQ-46/47;
       *strains* DQ-31 and DQ-44. *At the screen:* nothing new is asked — the knowledge moves to the
       break-down question, which gives no hint; the union and its facet are invisible on the
       realization screen until a refusal names a field the types lack; a builder who breaks the
       intent down as the original driver did walls exactly as before.
    4. **Change the product: one `Post` type with `kind: resource | idea`** — reverses co-spec
       decision 2; the return becomes single-typed. Not trialed. *Cost:* Resource's fields (title,
       type, link, why) become optional-on-all — DQ-31's reason for rejecting this shape; (b) and
       (c) remain exactly as they are; the deliberate #24-versus-#25 comparison is lost. *Consistent
       with* DQ-23 and DQ-31's fallback clause. *At the screen:* "returns Post" is answerable; the
       count and the filter still have no slot.
  - *What the evidence settles / does not settle:*
    - Settles: option 1 clears the wall in one answer and emits with no new wall. Option 2 needs no
      engine change and its first half works, but its second half meets a gap the flow has nowhere:
      **no per-row spot exists** — not at realization (no building block), not at placement (flat
      list), not in a composite (whole components only). Option 3 carries the same gap silently.
      Every option leaves "newest first" in prose. The engine never enforced DQ-31's own-collections
      clause or its `renderBy` rule. DQ-70 reproduced in both emitted runs; under option 2 the
      settings wire can reach only one list (read from source, not driven). Option 1's screen grows
      from 13 to 27 choices.
    - Does not settle: whether a server-side query may return several kinds, or one stream is a
      display matter; whether a collect may carry a per-row derived value, and if not where "N people
      found this helpful" lives; whether a field-value parameter enters now (for #25 and #24's board)
      or stays prose; whether any generator could render the emitted shapes (none exists — a union
      return without `renderBy`, a facet, or two methods under one union are all untested renders);
      whether the co-spec gaps below are the user's to fill before any re-drive.
    - Co-spec gaps every trial met (recorded, not invented): (i) none of the three sentences stated
      to the wizard introduces "pick a division", though decision 7 names a Divisions page — option 3
      added a `do-ui` picker requirement, option 1 did not, so the two emitted documents differ;
      (ii) Resource and Idea share no time field, so "newest first" has no field to name (the union
      render needs one); (iii) the mark button sits "beside each post" but the mark-helped form is
      its own placed component — the count's per-row gap, one notch milder. Whether these are co-spec
      edits made before re-driving (a picker sentence; a `createdAt` on both post types; a decision
      on the button) or flow findings left standing is the user's call.
  - *The questions only the user can answer:*
    1. May the server-side query itself say "I return resources and ideas as one list", or is one
       stream over two kinds a display matter that two single-kind queries feed?
    2. Is "N people marked this, and who" part of the feed query's declared shape (a value each row
       carries), or its own read — and if its own read, does the flow need a way to say "render this
       inside another list's rows", or is that placement implementation?
    3. Should a query's parameter be allowed to be one value of a field (which division, which kind)
       now, for #25 and #24's board, or does that filter stay in description text until another
       example forces it?
    4. Is #25's "one stream" a requirement of the app, or may the division page be two lists?
    5. Do you want a `createdAt` on Resource and Idea so "newest first" has a field, or should the
       flow gain an implicit creation-order facet, or does ordering stay prose?
    6. Does #25 have a "pick a division" requirement? If so the co-spec needs the sentence; if not,
       the feed's only parameter supplier is the remembered default.
    7. Is a 27-entry choice list at the method question (nine of them field-value parameters, some
       nonsensical) acceptable as is, or must a field-value parameter come with a narrower offer —
       and does OQ9(b)'s "over-inclusive beats exclusive" lean extend to it?
    8. Is option 4 — one Post type with a kind — worth losing the #24-versus-#25 comparison and
       making Resource's fields optional-on-all?
  - *Propagation, per option:*
    - **Option 1:** `decisions.md` entry (the three shapes; DQ-21/26 restated as drawn at the row;
      DQ-23's `input` widened; DQ-31 confirmed with its server-side twin; #24 finding 7 closed by
      (c)); `open-questions.md` OQ9 or a new OQ for the field-parameter list size;
      `wizard-flow.md` § T16 (returns, input, new rowFacet bullet, Mutation / Queues /
      engine-is-implementation clauses) and § T12's union bullet, one sentence — drafted at
      `../appspec-wizard-trials/dq69-opt1/docs/proposed-flow-DQ-69-option-1.md` (branch
      `trial/dq69-opt1`, commit `3c65964`); `schema/v0.md` `methods[].returns`, `.input`, new
      `.rowFacet`, a sentence on `bindings.union`; engine `src/types/appspec.ts`,
      `src/templates/t16-method.ts`, `src/engine/engine.test.ts`, `docs/replay-authoring.md` (lift
      from the branch); all 18 fixture replays pass; re-drive #25 (the trial's `trial-25.json` is the
      expected path); #24's board filter may be re-expressed with (c).
    - **Option 2:** `decisions.md` entry (one read per kind; the count its own read; the per-row
      placement gap ruled or left open); `open-questions.md` new OQ for the per-row spot if open;
      `wizard-flow.md` § T3.5, T16, T6, T15, T12, T20 — drafted at
      `../appspec-wizard-trials/dq69-opt2/docs/proposed-flow-DQ-69-option-2.md` (branch
      `trial/dq69-opt2`, `e3f9b17`) with bracketed variants for the per-row ruling; `schema/v0.md`
      comments only; engine: two guidance sentences (`t16-method.ts`, `t3-5-granularity.ts`) plus
      whatever the per-row ruling adds (undrafted); co-spec edit to #25 decision 7 (two lists), and
      the same modeling for #26/#27; #25 cannot emit until the per-row question is answered.
    - **Option 3:** `decisions.md` entry (union membership widened; DQ-31's clause noted as never
      enforced; the count's home; (c) left open; edges onto input-less methods; the DQ-70 side
      taken); `open-questions.md` new OQs for the field-value parameter and the per-row spot;
      `wizard-flow.md` § T12 union bullet, new § T15 bullet, § T16 paragraph — drafted at
      `../appspec-wizard-trials/dq69-opt3/docs/proposed-flow-DQ-69-option-3.md` (branch
      `trial/dq69-opt3`, `8d94d9f`); `schema/v0.md` `bindings.union` comment replaces "NOT a
      served:appview aggregation"; engine `src/templates/t12-realization.ts` (`validateUnion`),
      `src/templates/t12-union.test.ts`, `src/types/appspec.ts`; fixture #8 passes; coverage
      `display:union` gains an aggregated-members sub-value; a co-spec ruling on a shared ordering
      field before re-drive.
    - **Option 4:** no engine or flow change; `examples/apps/25-mental-health-community.md`
      decision 2 and the data sketch rewritten around `Post`; `decisions.md` a note that (b) and
      (c) stay open (or a DQ each); re-drive #25 from step 1 (the type modeling changes), expecting
      (b) and (c) at the method question.
    - **All options:** DQ-70 needs its own ruling before #25's round 3 is re-driven; #26's
      community feed will meet (a) and #27's technology page (b), as the entry notes.

### DQ-70 — The engine accepts a `do-data` form as the input end of a `parameterizes` wire; the flow prose (DQ-62, T11 species B) says the input end is a `do-ui` input

- **Raised by:** the DQ-68 option-2 trial (`notes/trials/dq-68/option-2.md`) — 2026-08-29, while
  re-driving #24's round 4 (the remembered default kind). Incidental to DQ-68; queued on its own so
  it is not lost.
- **Status:** queued
- **Maps to:** DQ-32 (a setting that drives a read uses the `parameterizes` edge), DQ-62 / T11
  species B (the wire's input end is a `do-ui` input). No open OQ.
- **What the run hit — the story from scratch.** The Demand board remembers which *kind* of request
  you want to see first, in a one-record-per-person `Settings` record, and the board opens on that
  kind. The flow's name for "a value the reader supplies drives what a page shows" is the
  `parameterizes` wire, and the prose says the value comes from a `do-ui` input — a control the
  reader operates that stores nothing (a picker, a search box). Here the value comes from a
  **stored setting** written through a `do-data` form. The option-2 trial's driver offered the
  settings form as the wire's input end at the grouping step and the engine **accepted it and wrote
  the edge**; the option-3 trial's driver, reading the prose, found no door and did not draw it. Same
  flow, two documents. #8's `defaultView` (the DQ-32 example) is the same shape — how it was drawn
  there is the precedent to check.
- **Options:** (1) the engine is right — a stored setting is a legitimate wire input, and DQ-62's
  prose widens to say so (the wire's input end is a `do-ui` input *or* a `do-data` singleton form);
  (2) the prose is right — the engine refuses `do-data` at the wire, and a setting drives a page some
  other way (a read of the setting feeding the view; the DQ-32 mechanism restated); (3) both stay,
  and the discrepancy is documented as a known gap. No trials needed; a reading of #8's fixture and
  `src/templates/t15-group.ts` / `src/engine/engine.ts` settles what each side currently does.
- **At stake.** Every "the app opens where I left it / on my preferred X" app (#8, #24, #25's
  default division) draws this wire; two drivers took two paths.
- **What would resolve it.** A ruling on 1–3 and the one-line propagation (prose or engine).
- **Blocks:** nothing directly; #24's and #25's round-4 equivalents will hit it when re-driven.

## Resolved (index)

Full entries — the options considered, what was at stake, what each blocked — live verbatim
in `archive/decisions-queue-resolved.md`. The rulings live in `notes/decisions.md`. DQ-45–48
were audit-session rulings recorded directly in `decisions.md`; they never passed through the
queue.

- DQ-1 — Split example #7 (community-template) into two apps, or keep it as one?
- DQ-2 — How is an `answer-zero` (an Answer that yields no requirement) represented in the document?
- DQ-3 — Content granularity: one `know` requirement per content block, or one `know` carrying multiple content nodes?
- DQ-4 — What `topology` does a dataless app carry? (a `topology` "none"/optional, or omit the field)
- DQ-5 — Where does a component's content structure live: explicit framework `contentNodes[]`, or only inside the Inlay `render`?
- DQ-6 — Is the open-a-list / return-to-picker movement a `navigate` requirement, or view-level structure?
- DQ-7 — How is a data-bound component's render encoded in the AppSpec?
- DQ-8 — How does the sharing/topology layer enter the answer-driven flow (A′)?
- DQ-9 — Shared-list identity across repos: how do two writers agree on "the same list"?
- DQ-10 — Tombstone modeling: separate record type vs. field/state on the item
- DQ-11 — Merge rule: declared intent in the spec, or out-of-scope logic?
- DQ-12 — Topology placement: app-level singleton vs. per-data-type
- DQ-13 — Composite sharedKey identity: should `mergeIdentity.sharedKey` admit more than one field?
- DQ-14 — Is a non-data UI interaction (the timer) a `do`, its own requirement type, or non-requirement structure?
- DQ-15 — Nested/ordered sub-records: how does a Preset model its intervals?
- DQ-16 — file/blob field type: extend the closed field-type set for audio (and binary media) fields?
- DQ-17 — External media embedding: how does an in-app video player enter the spec?
- DQ-18 — Where does the a7 external-video `src` come from: a fixed baked-in URL, runtime user input, or saved data?
- DQ-19 — Existing-lexicon binding shape: how does a `source: "existing-lexicon"` data type carry its field set (and version) and stay a self-contained AppSpec?
- DQ-20 — Realization of a non-data-bound `do-ui` input (the handle-picker): `form`-with-no-data, `open`-as-terminal, or an Inlay ref?
- DQ-21 — Appview aggregation: how is `topology: "appview"` marked, and where (app-level vs. per-data-type vs. per-query)?
- DQ-22 — Place identity across repos: own `Place` records, or a canonical/external place ID, so two users review the same place?
- DQ-23 — Method threading (P7): how does `getReviewsForPlace`'s output feed the place-detail component, and how is the query's input (the place) declared?
- DQ-24 — The first genuine `parameterizes` exercise: how is "a given place" selected and threaded to the reviews read — drill-down (view target) or do-ui input → read (component target)?
- DQ-25 — Media identity across repos: owned `Media` records (cross-repo ref, the #6 `Place` cousin), an external-catalog id, or system-id — so two users rate "the same movie"?
- DQ-26 — Computed-recommendation method: engine location (first-party vs. community computed component) and the `served` marker for a *computed* (vs. aggregation) query
- DQ-27 — Follow list: seed-from-external into an editable owned list, or live read of the Bluesky appview?
- DQ-28 — Multi-input computed method: `getRecommendations` consumes the follow list AND aggregated ratings, but `methods[].input?` is single-valued
- DQ-29 — Media-selection affordance for the ratings read: the co-spec under-specifies *how* a user picks the media to view ratings for (the #6 DQ-24 cousin)
- DQ-30 — Data origin / ingestion (OQ6 / A8): per-data-type `source` facet vs. per-ingestion mechanism, and how "manual" (and the external-sync/seed/community spectrum) is declared
- DQ-31 — Heterogeneous / union calendar display: four dated-item types + a union-display component, or one `DatedItem` type with a `kind` discriminator?
- DQ-32 — Customizable calendar UI: does per-user view customization force a model construct, or is it out of declarative scope?
- DQ-33 — Community-template on a *display* component: does the spec capture the template's *definition*, or only the resolved instance + provenance? (and where does the streak derivation live?)
- DQ-34 — Is `view:multi` (multiple views, no navigation modeled between them) a legal *terminal* spec state?
- DQ-35 — What distinguishes `origin:inlay` from `origin:community-template`? (collapse the component origin axis)
- DQ-36 — How does the spec express a view's *audience* (owner-view vs visitor-view)?
- DQ-37 — Chrome nav config shape: how does a nav component declare its menu (navControlType / labels / pageOrder / landing view / config location)?
- DQ-38 — A8 open bottom: how are `origin:generated` and `origin:community` modeled?
- DQ-39 — Front-of-flow fit framing: should the Wizard set scope expectations before T1?
- DQ-40 — Corpus-on-origin: how does a non-manual (generated/seeded/community) origin declare that its records are produced from one or more owned data types?
- DQ-41 — Per-record provenance / fork attribution: how does the spec declare *which individual upstream record* a forked/seeded/generated copy came from (AT-URI + author), distinct from the type-level `origin`?
- DQ-42 — Re-syncing origin: how does a non-manual origin declare that it **re-pulls over time** — a recurrence marker, a dedup key (= #17 per-record provenance), and an edit-precedence rule — *without* specifying the sync logic?
- DQ-43 — Conflict-review construct: a `record-snapshot` field type + a reconcile-`form` resolver (the #18 Layer-2 "ask-user" downstream)
- DQ-44 — Subscriptions / notifications: how does the spec declare a **standing background watch** (fires on a source change, over time, with no user action) and an **out-of-UI notification output** — decomposed onto existing constructs, or new construct(s), possibly opening the **closed-top requirement set** itself?
- DQ-49 — Composite components / slot contract: how does the spec record that a component is a **composite** — a selected definition declaring a **slot contract** — and how does it bind the builder's **fills** (existing components for component-shaped slots, supplied plain values for value-shaped slots)?
- DQ-50 — What ordering rule governs the worklist?
- DQ-51 — Does the order of items inside an AppSpec's top-level arrays mean anything? (replay compare vs hand-ordered fixtures)
- DQ-52 — How does a later answer add a field to an already-modeled data type? (the OQ-flow-4 evolution sliver, forced by #1's own data model)
- DQ-53 — How does a later answer's requirement land on an already-formed component? (the component-layer evolution sliver, forced by replay #2)
- DQ-54 — Where does the framework-supplied `id` field sit in `fields[]`? (fixture #2's id-first order vs the append convention)
- DQ-55 — Does the order of a component's `bindings.requirementIds` (and sibling id-reference arrays) mean anything? (fixture #3's hand-arranged c-timer bindings vs any reachable session order)
- DQ-56 — Where does the DQ-19 projection (and cardinality snapshot) live when the only component binding an existing-lexicon type is `open`-realized? (replay #5's integrated open compound)
- DQ-57 — The merge event: how does a session unify two already-realized, already-placed components into one?
- DQ-59 — How does a later answer attach to an already-materialized requirement? (fixture #6's `r2.answerIds: ["a2","a3"]`)
- DQ-58 — Fixture #21 is unreachable by any forward engine session: (a) a second intent cannot be captured before the first intent's grouping step fires, and (b) the "input feeds a read" edge can never be written on the input component
- DQ-61 — Should intent intake be wizard-led? An "anything else?" ask at chain-drain vs. relying on the unprompted "new line of thought" event
- DQ-62 — Can the input-feeds-read wire (T11 species B) be authored after formation? The late-second-intent ordering makes the wired two-component shape unreachable
- DQ-63 — Replay-authoring convention: must a replay declare its out-of-loop user-event dependencies (and their timing sensitivity)?
- DQ-60 — Can T16 author fixture #6's methods layer? Three gaps: no bind-existing arm (method reuse), a one-sided `methodIds` edge under T15-before-T16 dispatch, and no `description` slot
- DQ-64 — Fixture #8's `card:req-fanout` is unreachable: one requirement can never bind several data types, and T15 can never fan it out into per-type components
- DQ-65 — The DQ-64 attach loop cannot create a SECOND new data type on the same requirement: T7/T8's per-requirement ledger keys block the repeat modeling sub-flow
- DQ-66 — The navigation question fires before the views it should link exist (and it never re-fires)
- DQ-67 — An aggregation query cannot be scoped to the caller's own records: "recommendations from people I follow" has no method vocabulary
