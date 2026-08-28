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

### DQ-67 — An aggregation query cannot be scoped to the caller's own records: "recommendations from people I follow" has no method vocabulary

- **Raised by:** example #22 ("If you like…", the first driven app) — 2026-08-27, the re-drive
  after the DQ-66 ruling. Session: `../appspec-wizard/sessions/22-if-you-like.json`
  (step 273, `no-legal-answer`). The co-spec named this in advance as pressure point 1; all
  four DQ-66 option trials reached the same floor.
- **Status:** under-review
- **Maps to:** a new question (no open OQ; no parked P-slot). Touches the ratified
  aggregation/derivation line — DQ-21 (`served:"appview"` = collect and merge existing records
  across repos), DQ-26 (`served:"computed"` = derive values present in no record), DQ-23
  (`input` = the one per-call caller parameter), DQ-28 (`derivesFrom` = a computed method's
  corpus, paired with `computed`). The co-spec's pre-identified block item: pressure point 1.
- **What the run hit — the story from scratch.** "If you like…" is a social recommendation
  catalog. Everyone contributes to shared catalogs of movies, songs, albums, musicians, books,
  and authors, and anyone can publish a recommendation of the form "if you like this movie,
  you might also like that one", with an optional note. Every recommendation is a public
  record in its author's own repo. The app's one deliberate twist is the **reading lens**: when
  I open a movie's page, I do not see everyone's recommendations for it — I see only the ones
  written by **people I follow**. "People I follow" are Follow records I own in this app (one
  per followed person, holding their handle or DID), added by hand or copied in once from my
  Bluesky follows. There is no "everyone's recommendations" view at all; the follows lens is
  the only one. So the read is: gather every recommendation record for this movie across
  everyone's repos, then keep only those whose author is in my own Follow collection.

  The session had expressed everything up to that point: the six catalogs, the create forms,
  the follows page with its import picker, and the six Recommendation types (a link from one
  thing to another of the same kind, plus a note). At the attach loop's decline the read was
  declared `aggregated` (served by gathering across everyone), which queues the **method
  question** (T16) — the step where the wizard asks the builder to describe the server-side
  query that serves an aggregated read: its name, whether it is a query or a procedure, how it
  is served, what it returns, and its caller parameter. The floor, verbatim:

  > **Author an appview/computed query method and bind it to its read** (T16, target
  > `r-see-movie-recs`, answer `a4`)
  > Is this an existing query of this app, or a new one? If new: name it, its kind, how it is
  > served (an aggregation across everyone, or a derivation), what it returns, and its caller
  > parameter if any. Default engine: the app's own — or pick a published engine by DID.
  > Choices: getMovies, getSongs, getAlbums, getMusicians, getBooks, getAuthors, new, query,
  > procedure, served: appview / computed / unset.

  The answer shape offers `served` (appview or computed), `returns` (one type, list or not),
  `input` (one caller-parameter type — here the movie whose page is open), `derivesFrom` (the
  corpus a *computed* derivation reads), `servedBy` (which engine), and a free-text
  `description`. Nothing in it says "restrict the aggregated records to those whose author is
  in one of the caller's own collections". The wall's `need`, verbatim:

  > The read on the floor is 'on a movie's page, see the recommendations for it written by
  > people I follow' — an aggregation of EXISTING Movie recommendation records across everyone's
  > repos (input: the movie on the page), restricted to records whose author appears in the
  > caller's own Follow collection (Follow.person). The co-spec makes this the app's only
  > reading lens: there is no everyone's-recommendations read. No presented option expresses
  > the restriction. served:appview is the aggregation marker — collect/merge existing records
  > across repos, with one caller parameter (input) — and has no slot that scopes the corpus to
  > the caller's follows; input is already the movie and takes one type. served:computed is the
  > derivation marker — a method that derives values present in no source record — and
  > derivesFrom is that derivation's corpus; nothing here is derived, the records are returned
  > as they are, so computed + derivesFrom [dt-movie-rec, dt-follow] would mis-declare an
  > aggregation as a derivation (#9's getRecommendations pairs them because collaborative
  > filtering does derive new values). Binding an existing query (getMovies etc.) is the wrong
  > return type. Writing the filter into the method's free-text description carries the app's
  > defining lens outside the vocabulary, where nothing checks or generates it — three of four
  > DQ-66 trials rejected that reading and the user has not ruled otherwise. The need: a way for
  > an aggregation query to declare a caller-relative corpus scope — filter the aggregated
  > records by a field/author relation against one of the CALLER's own collections (here: author
  > DID in the caller's Follow.person set) — as a first-class slot beside input/returns, or a
  > ruling that the description is where it lives. First exercise of a follows-filtered
  > aggregation; #9's follow graph feeds a computed derivation, not an aggregation filter, so no
  > fixture covers it. The same wall would repeat on the five sibling reads (songs, albums,
  > musicians, books, authors) queued behind this one.

  Why the nearest precedent does not cover it: example #9 (media ratings) has a
  `getRecommendations` method that reads the follow list and everyone's ratings — but it
  *computes* new suggestions by collaborative filtering, so it is honestly `computed` with
  `derivesFrom ["dt-follow","dt-rating"]`. Here nothing is computed: the recommendation records
  are returned exactly as their authors wrote them, just fewer of them.
- **Options** (laid out, not recommended):
  1. **A new slot on aggregation methods: a caller-relative scope.** Something like
     `scope: { by: "author", in: { dataTypeId: "dt-follow", field: "person" } }` — "keep only
     records whose author is a value of the caller's own Follow.person". The method question
     gains one more thing to ask when the builder says "aggregation". *Costs:* a new schema
     slot with its own small grammar (which record property — author, a field — matched
     against which of the caller's collections); the first place the method vocabulary refers
     to the *caller's* data rather than a parameter; the generator must honor it; it is
     exactly the kind of construct the closed-top vocabulary has so far kept out (P7's line:
     the spec declares shape, the engine computes).
  2. **Let `derivesFrom` ride on an `appview` method too**, meaning "this aggregation also
     reads these caller-owned collections while filtering". Same `derivesFrom
     ["dt-follow"]` as #9, on a `served:"appview"` method. *Costs:* DQ-28 defined `derivesFrom`
     as a computed method's corpus and the schema comment says it pairs with `computed`; the
     line "aggregation collects, computation derives" blurs, and the slot would no longer say
     *what* the relation is (author-in-follows is implied, not stated) — a reader of the spec
     would have to guess how the follow list is used.
  3. **Call it a derivation: `served:"computed"`, `derivesFrom ["dt-movie-rec","dt-follow"]`.**
     Treat "filter through my follow graph" as computation, the #9 reading. No schema change.
     *Costs:* mis-marks the app — `computed` ticks a different architecture axis than
     `appview` (only `appview` counts as the cross-repo aggregation, A7), so the spec would say
     the app has no aggregation reads when its whole catalog is one; and the DQ-26 definition
     ("derives values present in no source record") is false here. Every follows-filtered
     feed, the most common shape in social apps, would become a "derivation".
  4. **The description carries it** (the option-3 trial's reading): `served:"appview"`,
     `input` the movie, and the free-text description says "only recommendations by people
     the caller follows". Search and filter inside a catalog list were already treated as
     implementation detail beneath the spec's altitude in round 1; this extends that stance
     to the follows filter. No schema change; the run continues at once. *Costs:* the app's
     defining lens is invisible to anything that reads the graph — nothing checks it, nothing
     generates it, and a spec reader sees six ordinary "get recommendations" aggregations.
     Three of the four DQ-66 trial drivers declined this reading as dishonest to the co-spec's
     decision 3 ("the only lens").
  5. **The lens is not the method's job: aggregate everything, filter on the client.** The
     method stays a plain aggregation of all recommendations for the movie; the follows lens
     is expressed as a data-flow edge — the follow list component feeds (`parameterizes`) the
     recommendations list, the way an input control feeds a read (T11 species B). *Costs:*
     the follows-only guarantee becomes a UI-side filter over data the app already fetched,
     which is a different product (the co-spec says no everyone's view exists, not that one is
     hidden); the wire vocabulary was made for a user-facing input control, not an ambient
     collection; and it would put the follow list on every detail page, or invent an invisible
     component.
- **At stake:** whether the method vocabulary can express the most common social-app read —
  "things from people I follow" — without either misusing the aggregation/derivation
  distinction or pushing the app's defining behavior into prose. Choosing wrong either
  swells the closed top with a filter grammar (option 1, and where does it stop: "not from
  people I block", "only from the last week"?) or leaves any follows-scoped, blocks-scoped,
  or list-scoped feed inexpressible in the spec, which would make many of roadmap B's
  candidate apps un-specifiable at their defining feature. It also decides what `derivesFrom`
  means from here on (options 2 and 3 both stretch it).
- **What would resolve it / what the run needs to proceed:** a ruling on which of the five
  shapes (or another) is the honest expression, and if a slot is added, its name and grammar
  in `schema/v0.md` plus the method question's extra sub-question in `notes/wizard-flow.md`
  and `../appspec-wizard/src/templates/t16-*.ts`. The session then resumes from the saved
  file at the same floor — six method questions (one per kind), the twelve recommendation
  components, their placement on the six detail pages, and emission are all that remain.
- **Blocks:** example #22's completion (and with it C4 step 4's done-gate and roadmap B).
  Nothing else in the queue depends on it; the DQ-66 half of the session is done and needs no
  further ruling.
- **Prepared for ruling (2026-08-27):**
  - *The story, from scratch:* App #22, "If you like…", is a shared catalog of six kinds of
    things (movies, songs, albums, musicians, books, authors). Anyone adds things to the catalogs
    and anyone publishes a recommendation: "if you like this movie, you might also like that one",
    with an optional note. Every recommendation is a public record in its author's own repo. The
    app's one twist is how recommendations are read: on a movie's page you see only the ones
    written by people you follow, where "people you follow" are Follow records you own in this
    app (added by hand or copied once from Bluesky). There is no "everyone's recommendations"
    view at all — that is settled product intent (co-spec decisions 8–10). The wizard had
    already expressed the six catalogs, the create forms, and the follows page with its import
    picker. For the read "on a movie's page, see the recommendations for it written by people I
    follow", the builder told the attach step (T6, "what thing does this involve?") that the read
    is *gathered across everyone*, which queues the **method question** (T16) — the step where
    the builder describes the server-side query behind such a read: its name, how it is served,
    what it returns, and its one caller parameter. The question offers two ways a query is served:
    an **aggregation** (`served:"appview"` — collect existing records across everyone's repos)
    or a **derivation** (`served:"computed"` — work out values present in no record, like #9's
    collaborative-filtering recommender, which also names the collections it reads over in
    `derivesFrom`, its **corpus**). The caller parameter (`input`) is already the movie. Nothing
    in the question can say "and keep only the records whose author is in my own Follow list".
    The driver declared `no-legal-answer` at step 273; the same wall waits behind it for the five
    sibling reads. Five option trials (`notes/trials/dq-67/`) each replayed the 273 answers with
    the floor matching at every step and drove on; four emitted, one (option 5, reading A) walled
    again twenty questions later.
  - *Precedents:*
    - 2026-05-24 meta-pattern — a behavior's presence and I/O shape are declared by reference;
      its logic is implementation. Option 1 reads the scope as shape (a named collection and a
      relation); options 4 and 5 read the whole filter as logic. Both sides can cite this line.
    - 2026-06-04 DQ-20 and its 2026-06-07 revision — an input folded into the one read it drives
      needs no edge (internal tie); an input that is its own component gets a `parameterizes`
      edge, and "search/filter inputs" were named as the expected first case. This is the
      framework's actual stance on search inside a list: beneath the altitude only when the input
      is not a separate component. See the note under option 4.
    - 2026-06-08 DQ-21 — the aggregation marker lives per query on the method; the A7
      coverage axis ticks on the presence of an appview-served method. Options 1, 2, 4, 5 keep the
      six methods on that axis; option 3 takes the defining read off it.
    - 2026-06-08 DQ-23 (P7 resolved) — `input` is the one per-call caller parameter; the static
      signature and the runtime data flow are separate things; the aggregation engine stays
      implementation. Option 1 leaves `input` untouched; option 5 adds a second runtime producer
      to a one-input method.
    - 2026-06-08 DQ-24 — #6's place search was modeled as a `do-ui` input feeding a read by a
      `parameterizes` edge, "realized, not hand-waved". Cuts against reading round 1's folded-in
      search as a ratified "search is beneath the spec" rule.
    - 2026-06-13 DQ-26 (part (a) unchanged 2026-06-22) — `computed` marks a derivation that
      "derives values present in no source record"; "aggregation collects/merges, computation
      derives". Option 3 contradicts the definition as written; option 1 and 4 keep it; option 2
      keeps it but blurs the corpus pairing.
    - 2026-06-13 DQ-28 — `derivesFrom` is a computed method's corpus: a pure static declaration,
      no edge, "pairs with `served:"computed"`", and its stated payoff was making a dependency
      *visible* in the graph rather than hiding it as ambient engine context. Option 2 widens the
      slot; option 1 copies its static/no-edge properties onto a new slot; option 4 chooses the
      invisibility DQ-28 rejected.
    - 2026-06-13 DQ-27 — #9's follow list is a live read of Bluesky, not owned records. Here the
      follows are owned single-writer records, which is why a "caller's own collection" slot
      (option 1) can even name them.
    - 2026-06-22 DQ-36 — a view's audience (owner vs visitor) is derived from topology and the
      meta-pattern, not declared; a declared construct is "reserved for the unforced private-read
      case". Supports the derive-don't-declare posture of options 4 and 5; but the follows lens is
      a caller-relative *read* restriction, close to the case DQ-36 set aside as unforced.
      **Pulls against DQ-28's visibility argument.**
    - 2026-07-03 DQ-44 — the client-realizable-floor test; appviews pass because a called method
      has an honest client-only floor. Also rejected an origin/method facet as "honest plumbing,
      dishonest map" because the app's core intent would map to nothing in the graph. That
      rejection bears on options 4 and 5 (the lens maps to prose or to a UI wire); the floor test
      bears on option 1 (a scope must be honorable client-side).
    - 2026-07-03 DQ-46 / DQ-47 — exactly one realizing component per requirement; every
      requirement bound, removed, or marked implicit before generation. Option 5's reading B
      realizes "see who I follow" seven times.
    - 2026-07-26 finding 13 — T6's read-serving follow-up: *gathered across everyone* vs *worked
      out by the app*. Option 3 would redraw that line so a caller-scoped read is "worked out".
    - 2026-08-17 DQ-62 — the wire arm pins a `do-ui` input as the edge's input end, recognized
      structurally. Option 5 names a `list` over a read as the input end instead.
    - #9's `getRecommendations` (DQ-26/28) — `computed` + `derivesFrom ["dt-follow","dt-rating"]`
      because collaborative filtering derives new values. The nearest fixture; it does not cover
      a filter that returns records unchanged.
  - *Per option:*
    1. **A caller-relative `scope` slot on aggregation methods.** `scope: {by:"author",
       in:{dataTypeId:"dt-follow", field:"person"}}` beside `input` and `returns`, asked as one
       more clause of the method question. *Cost:* a new slot with its own grammar (author or a
       field; which caller collection; which field), the first place the method vocabulary refers
       to the caller's own data, and a generator obligation. *Trial* (`option-1.md`): 111 source
       lines, 169 tests pass, emitted; all six methods carry the scope; the relation is stated in
       the slot itself. Two findings: no revisit door (a scope forgotten at authoring cannot be
       added later, unlike `input`), and the choice list grew from 10 to 48 because "the caller's
       own collections" was approximated by single-writer topology — see *does not settle*.
       *Consistent with* DQ-21/23/26/28 (an aggregation, unchanged records, static, no edge);
       *strains* DQ-36's derive-don't-declare posture and the closed-top growth line. *At the
       screen:* one added sentence and a guidance line that match how a builder already thinks
       ("only from people I follow"); the choice list is the weak spot.
    2. **Let `derivesFrom` ride on an `appview` method too**, read there as "the caller-owned
       collections this aggregation filters through". *Cost:* DQ-28's definition changes; the slot
       names the collection but not the relation (author-in-follows lives in prose). *Trial*
       (`option-2.md`): one guard removed, 17 lines, 168 tests, emitted; each method reads
       `served:"appview", derivesFrom:["dt-follow"]`. *Consistent with* DQ-21/26; *strains* DQ-28
       (the slot means two things by species). *At the screen:* one prompt sentence; the builder
       can name the collection but must write how it is used into the description and cannot tell
       whether that is enforced.
    3. **Call it a derivation** — `served:"computed"`, `derivesFrom ["dt-movie-rec","dt-follow"]`.
       *Cost:* the DQ-26 definition is false for this app; the defining read leaves the aggregation
       axis; every follows-filtered feed becomes a "derivation". *Trial* (`option-3.md`): zero
       source change, emitted; the first method whose corpus contains its own return type; the
       transcript's "gathered across everyone" (T6) and the method's `computed` disagree and the
       engine keeps only the latter. *Consistent with* DQ-28's pairing; *strains* DQ-21, DQ-26, and
       finding 13. *At the screen:* nothing changes; a builder would pick "aggregation" both times
       and never learn the flow wanted "derivation" — and nothing refuses the aggregation answer.
    4. **The description carries it.** Plain `appview` + `input`, with the rule in free text.
       *Cost:* no slot, edge, or id links any recommendation read to the Follow type; a graph
       reader sees six ordinary "all recommendations for X" aggregations — the exact shape of #6's
       `getReviewsForPlace`. *Trial* (`option-4.md`): zero source change, emitted; a JSON walk finds
       `dt-follow` only on the follows page's own nodes. *Consistent with* the meta-pattern read
       as "filters are logic"; *strains* DQ-28's visibility payoff and DQ-44's "dishonest map"
       rejection. **On the round-1 precedent this option cites:** in round 1 the driver classified
       "browse, filter, and search the catalog" as one `read` and never created a search input, so
       search was folded into the list — a driver's classification call, not a ruling; the engine
       asked nothing about it. The trials split because that fold matches DQ-20's "single-consumer
       input, internal tie" case, which is about *how a list is presented* to the same full set of
       records, whereas decision 10 says the follows lens changes *which records exist for the
       reader at all* and is not a control the reader operates. Whether that difference matters
       is the first user question below. *At the screen:* easy and misleading — the prompt says
       "across everyone", the opposite of the intent, and nothing says prose is the lens's only
       home.
    5. **Not the method's job: aggregate everything, filter on the client** via a
       `parameterizes` wire from the follow list to the recommendations list. *Cost:* the method
       declares an everyone's view, which decision 10 forbids "hidden or otherwise"; the wire was
       made for a user-facing input supplying one value, not an ambient collection. *Trial*
       (`option-5.md`): reading A (one existing follow list feeds six reads) walled — the edge is
       one string and nothing re-asks; reading B (a follow list on every detail page) emitted with
       34 components and "see who I follow" realized seven times. The engine accepted both only
       because it checks neither the wire's input kind nor the one-realizing-component rule.
       *Strains* DQ-23, DQ-46/47, DQ-62, and the co-spec. *At the screen:* the grouping question
       asks about "this input" when no input exists; the wire question shows drill-down choices
       only; reading A ships five pages with no lens and no warning.
  - *What the evidence settles / does not settle:*
    - Settles: the wall is vocabulary, not flow — every reading runs from the wall to emission
      with zero rejected payloads and no gate items. The engine enforces none of the
      aggregation/derivation line, so "no engine change" for 3, 4, 5 means unobserved, not agreed.
      Only options 1 and 2 put the Follow collection in a typed slot of the method; only option 1
      states the relation. Option 5's one-list reading cannot express six reads. Every option
      leaves the A7 axis unable to tell a scoped aggregation from a full one (option 3 by leaving
      the axis). Cost in lines is small everywhere (110, 20, 0, 0, 0).
    - Does not settle: whether a generator would honor any of the five (none exists). Where a
      scope grammar should stop (blocks, several scopes, time windows — none exercised). Whether
      decision 10 is a spec-level fact or a runtime fact. **A neighboring gap, from option 1's
      choice list:** in this vocabulary "everyone's records" are single-writer records that a
      method aggregates, so topology cannot tell a collection I keep for myself (Follow) from one
      everyone contributes to (Movie); 37 of 38 offered `scope in:` entries were wrong for that
      reason. Presentation on a placeholder UI, but structural underneath, and it would meet any
      option that names "the caller's own collections". Also common to all trials: nothing ties a
      method's `input` to the detail page's parameter except co-location (the #6 shape), and two
      co-spec gaps (does selecting a recommendation open its page; does a detail page show the
      thing's own fields) were answered by not inventing.
  - *The questions only the user can answer:*
    1. Is "which records the reader is served" — a restriction that depends on the reader's own
       records — part of the app's declared shape, or implementation beneath the spec like a
       search box inside a list? Put another way: is decision 10 something the AppSpec must be
       able to say, or something the generated app must merely do?
    2. If a query returns existing records unchanged but fewer of them, is it still an
       aggregation (the DQ-21/DQ-26 line holds), or does any dependence on the caller's own
       collections make it a derivation?
    3. If the spec gains a scope slot, is its grammar fixed now (author only, one scope,
       positive only) or grown per forcing example — and must a scope have a client-side floor
       under the DQ-44 test before it may enter the vocabulary?
    4. May one slot (`derivesFrom`) mean two things by species, with the relation left to prose?
    5. When no generator exists and nothing checks free text, is prose an acceptable home for
       the behavior an app exists for — or does DQ-44's "honest plumbing, dishonest map"
       rejection apply to prose as it did to a facet?
    6. May a `parameterizes` wire carry a whole caller-owned collection from a list rather than
       one value from an input control, and may one requirement be realized by several
       components?
    7. Neighboring: should the vocabulary be able to distinguish a collection the caller keeps for
       themself from one everyone contributes to, given that topology cannot?
  - *Propagation, per option:*
    1. `decisions.md` entry (a scoped feed is an aggregation; appview-only; edge-less; open
       edge cases); `open-questions.md` gains a scope-grammar question; `wizard-flow.md` § T16
       (draft: `../appspec-wizard-trials/dq67-opt1/docs/proposed-flow-DQ-67-option-1.md` —
       intro, a `scope` bullet, `served` clause, Queues, engine line, revisit paragraph);
       `schema/v0.md` `methods[].scope` (prose drafted in `option-1.md` § 7) plus the DQ-21 line
       and the T16 coverage row; `coverage-matrix.md` A7 note; engine: lift `trial/dq67-opt1`
       (`src/types/appspec.ts`, `src/templates/t16-method.ts`, `src/engine/engine.test.ts`,
       `docs/replay-authoring.md`); optionally a revisit-fill for `scope`; no replay moves;
       #22 resumes from the saved session at the same floor.
    2. `decisions.md` entry amending DQ-28; `wizard-flow.md` § T16 `derivesFrom` and `served`
       bullets (draft: `dq67-opt2/docs/proposed-flow-DQ-67-option-2.md`); `schema/v0.md`
       `derivesFrom` comment (delete "pairs with computed"); engine: lift `trial/dq67-opt2`
       (`t16-method.ts` guard, comments, `docs/replay-authoring.md`); no replay moves.
    3. `decisions.md` entry superseding DQ-26's definition and narrowing DQ-21; `wizard-flow.md`
       § T6 read-serving bullet and § T16 `served`/`derivesFrom` bullets (draft:
       `dq67-opt3/docs/proposed-flow-DQ-67-option-3.md`); `schema/v0.md` `served` and
       `derivesFrom` comments; `coverage-matrix.md` A7 NB; engine: comments only in
       `t16-method.ts` and `t6-attach-data.ts`; no code, no replay moves.
    4. `decisions.md` entry carrying the accepted cost; `wizard-flow.md` § T16 `description`
       and `served` bullets plus one prompt sentence (draft:
       `dq67-opt4/docs/proposed-flow-DQ-67-option-4.md`); `schema/v0.md` comment on
       `description?` and one clause on `served:"appview"`; engine: prompt string in
       `t16-method.ts` and one catalog clause; no code, no replay moves.
    5. `decisions.md` entry amending DQ-46/47's "exactly one" and DQ-62's wire; `wizard-flow.md`
       § T11 species B, § T15 wire and one-realizing-component line, § T16 one line (draft:
       `dq67-opt5/docs/proposed-flow-DQ-67-option-5.md`); `schema/v0.md` `parameterizes`
       comment and an explicit one-consumer line; engine: `t15-group.ts` / `t11-parameterizes.ts`
       if the input-end rule is to be checked rather than left permissive; reading A also needs a
       one-to-many edge (a schema change) — not drafted.
    Any option: the co-spec's two gaps and the `input`-to-page-parameter observation are
    separate items; #22's completion, C4 step 4's done-gate, and roadmap B wait on this ruling.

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
