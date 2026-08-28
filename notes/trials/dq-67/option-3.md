# DQ-67 trial — option 3: call the follows-filtered read a derivation

Trial run 2026-08-27 in the throwaway worktree `../appspec-wizard-trials/dq67-opt3`
(branch `trial/dq67-opt3`, commit `7ddaf17` "trial: DQ-67 option 3"). Evidence for the
ruling, not a ruling; no comparison with the other options (not run here).

**The story from scratch.** "If you like…" is a social recommendation catalog. Everyone
adds movies, songs, albums, musicians, books, and authors to shared catalogs, and anyone
can publish a recommendation ("if you like this movie, you might also like that one"), a
public record in the author's own repo. The app's one twist is how recommendations are
*read*: on a movie's page you see only the recommendations written by people you follow
(your own Follow records in this app), and there is no other way to see them. When the
wizard reached the point of asking how that read is served — the **method question**, the
step where the builder names the server-side query behind a read that gathers records
across everyone's repos — the original run found nothing in the answer that could say
"only from people I follow", and stopped. The wizard's vocabulary has two kinds of
server-side query: an **aggregation** (`served:"appview"` — collect existing records across
everyone's repos, with one caller parameter) and a **derivation** (`served:"computed"` — a
query that works out values present in no record, such as #9's collaborative-filtering
recommendations, which also declares the collections it reads over in `derivesFrom`).
Option 3 says: use the second kind. Call the follows filter a *computation* — the method
"works out" which recommendation records to show by reading everyone's recommendations
and the caller's follow list — and declare both as its corpus. No engine or schema change;
the question is what the resulting document says about the app.

## 1. Option tried

Quoted from `notes/decisions-queue.md` (DQ-67, option 3):

> **Call it a derivation: `served:"computed"`, `derivesFrom ["dt-movie-rec","dt-follow"]`.**
> Treat "filter through my follow graph" as computation, the #9 reading. No schema change.
> *Costs:* mis-marks the app — `computed` ticks a different architecture axis than
> `appview` (only `appview` counts as the cross-repo aggregation, A7), so the spec would say
> the app has no aggregation reads when its whole catalog is one; and the DQ-26 definition
> ("derives values present in no source record") is false here. Every follows-filtered
> feed, the most common shape in social apps, would become a "derivation".

**Literal reading taken.** For each of the six recommendation reads, answer the method
question's `new` arm with `served:"computed"` and `derivesFrom:[<that kind's
recommendation type>, "dt-follow"]`, exactly the two ids the option names (movie first,
follows second). The option says nothing about the method's other slots, so they were
filled from what the read itself needs, the way any method is: `returns` = a list of that
kind's recommendation records (the records come back as written); `input` = the thing
whose page is open (`dt-movie` etc. — the per-call caller parameter, DQ-23); `servedBy`
absent (the app's own engine — the co-spec names no published engine); `kind:"query"`;
and a free-text `description` that states the follows filter in plain words. The method
question was reached with the original transcript's read-serving answer (`aggregated`,
"gathered across everyone") replayed as-is — the option names only the method answer,
so the routing answer was not changed.

**Alternatives not tried.**
- Declaring the method **without `input`**, the exact #9 shape (#9's `getRecommendations`
  has no input because its subject is the ambient current user). Here the movie on the page
  is a real per-call parameter, so dropping it would have discarded a slot the read
  plainly has; not tried.
- Answering the earlier **read-serving follow-up** as "worked out by the app" (`derived`)
  instead of replaying "gathered across everyone" (`aggregated`). Both route to the same
  method question and the engine stores neither value on the document (the T6 template
  only uses it for routing — see § 6), so the emitted document would be identical. A
  fresh session under a ratified option 3 would presumably answer `derived`; see § 5 for
  what that means at the screen.
- A description that **omits** the follows filter (leaving `derivesFrom` to carry it
  alone). Not tried: the description slot exists and the filter is the app's defining
  lens; the trial's value is in showing what the structured slots say *without* the prose,
  which § 4 does by reading the entries with the description covered.

## 2. Change made

`git diff --stat` on the branch (`4e7d013..7ddaf17`):

```
 docs/proposed-flow-DQ-67-option-3.md |    95 +
 sessions/trial-22.appspec.json       |  1491 ++++
 sessions/trial-22.json               | 12426 +++++++++++++++++++++++++++++++++
 3 files changed, 14012 insertions(+)
```

**Mechanism.** No engine, template, or schema line changed — `src/` is untouched. The
method template (`src/templates/t16-method.ts`) already accepts `served:"computed"` with
`derivesFrom` (it writes `derivesFrom` to the document only when `served` is `computed`,
which is exactly this option's pairing) and `input` alongside it; nothing in the engine
checks whether a "computed" method actually derives anything, or whether the read-serving
answer that routed the question (`aggregated`) agrees with the `served` value chosen at
the method (`computed`). So the option is implemented purely by the answers given. The
three committed files are the propagation draft, the driven session transcript, and the
emitted AppSpec.

**Ripple list.** None. No other rule or template had to be touched, and no engine rule
blocked the reading. Two things worth naming that are *not* ripples but could be mistaken
for them:
- The read-serving answer and the `served` value now disagree in the transcript
  (`aggregated` at step 262, `computed` at step 274). The engine does not notice; the
  document carries only the latter.
- `derivesFrom` names `dt-movie-rec`, which is also the method's `returns` type and the
  requirement's bound data type. The schema's `derivesFrom` comment says "distinct from
  `input`", not distinct from `returns`, so this is legal; it is the first method whose
  corpus contains its own return type (#9 returns `dt-media`, derived from
  `[dt-follow, dt-rating]`).

## 3. Typecheck / tests

Before and after (no source change, so the same): `npm run typecheck` clean; `npm test`
24 files, **168 passed, 0 failed**. No replay's expectations were touched.

## 4. Re-drive

**Outcome: `emitted`.** Session file:
`../appspec-wizard-trials/dq67-opt3/sessions/trial-22.json` (312 transcript entries: 308
questions, 4 user events, **0 rejected payloads**, no wall); emitted document
`../appspec-wizard-trials/dq67-opt3/sessions/trial-22.appspec.json`.

**Replay.** The original transcript's 273 steps (270 answers + 3 `new-line-of-thought`
events) replayed into the fresh session with the floor checked before every answer
(template id and target compared to the original's; the harness aborts on mismatch): 0
mismatches, 0 rejections. The floor after step 273 was the original wall's question
verbatim — the method question on `r-see-movie-recs`, choices `getMovies … getAuthors,
new, query, procedure, served: appview / computed / unset`, the same eighteen pending
items.

**Rounds and pressure points reached.**
- Steps 274–279: the six method questions (movie, then the five siblings in seat order),
  each answered `computed` + `derivesFrom [dt-X-rec, dt-follow]` + `input dt-X` +
  `returns dt-X-rec list`. All accepted. Each new method appeared in the next question's
  bind-existing choices (`getMovieRecommendations` was offered at the song's question, and
  so on). Pressure point 1 — the follows-filtered lens — passed under this reading; it did
  not wall.
- Step 280: the intake re-offer ("anything else?") — `{done:true}`; the co-spec's four
  intents were all expressed.
- Step 281: one grouping answer forming twelve components — per kind, a `c-X-recs` list
  (the follows-filtered recommendations) and a `c-add-X-rec` form.
- Steps 282–293: twelve realization questions — `list` / `form`.
- Steps 294–299: six drill-down questions on the new lists — "nothing" (see the co-spec gap
  below). Note the dispatch order: the six drill-down questions fired *before* any
  placement question (they carry the intent's chain tag; placement is chainless), so my
  first guess at the order was wrong and the floor check refused eleven mis-aimed answers
  without sending them.
- Steps 300–311: twelve placement questions — defer eleven, and on the twelfth supply the
  six detail pages in full: `[c-X-recs, c-add-X-rec, c-nav]`, mirroring the catalog pages'
  list / form / menu order. The menu question did **not** re-fire: the six detail pages
  already existed (minted by the catalogs' drill-downs in round 1) and already carried the
  menu, so the top-level page set did not grow.
- Step 312: `request-generation` — the gate surfaced no items (every requirement bound,
  every component placed, every page reachable); `finish` emitted.

No new wall; no `need` to quote.

**What the emitted document says — the six method entries verbatim** (the other five
differ from the first only by kind):

```json
{
 "id": "m-get-movie-recs",
 "name": "getMovieRecommendations",
 "description": "For the movie on the page, work out which Movie recommendation records (from every user's repo) were written by someone in the caller's own Follow collection (Follow.person), and return those records as their authors wrote them. The follows lens is the only way recommendations are read; a caller who follows no one gets an empty list.",
 "served": "computed",
 "derivesFrom": ["dt-movie-rec", "dt-follow"],
 "kind": "query",
 "returns": { "dataTypeId": "dt-movie-rec", "list": true },
 "input": { "dataTypeId": "dt-movie" }
}
```

`m-get-song-recs` / `getSongRecommendations` — `derivesFrom ["dt-song-rec","dt-follow"]`,
`returns dt-song-rec` list, `input dt-song`. `m-get-album-recs` /
`getAlbumRecommendations` — `["dt-album-rec","dt-follow"]`, `dt-album-rec`, `dt-album`.
`m-get-musician-recs` / `getMusicianRecommendations` —
`["dt-musician-rec","dt-follow"]`, `dt-musician-rec`, `dt-musician`. `m-get-book-recs` /
`getBookRecommendations` — `["dt-book-rec","dt-follow"]`, `dt-book-rec`, `dt-book`.
`m-get-author-recs` / `getAuthorRecommendations` — `["dt-author-rec","dt-follow"]`,
`dt-author-rec`, `dt-author`. All six: `served:"computed"`, `kind:"query"`, `servedBy`
absent, the same description with the kind substituted.

Around them: `methods[]` now holds twelve entries — six `served:"appview"` catalog queries
(`getMovies` … `getAuthors`, unchanged from the original run) and these six
`served:"computed"` ones. Each `r-see-X-recs` requirement carries `methodIds
[m-get-X-recs]` and `dataTypeIds [dt-X-rec]`; each `c-X-recs` list binds the requirement,
the type, and the method. The runtime "which movie" value reaches the method the way #9's
`getRatingsForMedia` gets its media: by the catalog list's drill-down edge into the detail
page (`c-movie-catalog.parameterizes = v-movie-detail`), not by a new edge — `derivesFrom`
draws no edge, per DQ-28. All thirteen data types are `single-writer` collections;
`dt-follow` is `origin:{kind:"seeded", source:{name:"my Bluesky follows (copied in, all or
a chosen subset, once)", ref:"app.bsky.graph.follow"}}`; the others have no origin
(manual).

**Reading the structured slots with the description covered.** What the graph alone says
about `getMovieRecommendations`: a query, served by a computation on the app's own engine,
taking a movie, returning a list of Movie recommendation records, and reading over the
Movie recommendation collection and the Follow collection. It does not say that the Follow
collection is the *caller's* (as opposed to everyone's follows — the same slot in #9 names
the follow graph as a whole), that the relation is "author of the returned record is a
`Follow.person` value", or that the returned records are unaltered. A reader who knows the
#9 precedent would expect the method to produce something new from those two collections;
the only signal that it does not is `returns` naming one of the two `derivesFrom` types.

**Which axis values the app would be recorded under** (`notes/coverage-matrix.md`, the
table's columns, from the emitted document):
- Requirement types: `read`, `do-data` (no `do-ui`, no `show`). Archetype: `mixed`.
- Component origin (A3): `first-party` (lists, forms, the menu); `c-import-follows` is
  `open` (no origin).
- Data binding (A4): `new-lexicon` for all thirteen types.
- View structure (A5): `multi-nav` — both variants: **drill-down** (six catalog → detail
  edges) and **chrome** (the menu, DQ-66's re-fired shape).
- Linkage cardinality (A6): `answer-fanout` (a1→6, a2→6, a3→4, a4→12 requirements),
  `req-fanin` (`c-follow-list` binds see-follows + unfollow), `component-reuse` (`c-nav` on
  all thirteen pages), `one-to-one` elsewhere.
- Data topology (A7): `single-writer` (every type) and **`topology:appview` — ticked, but
  only by the six catalog queries** (`getMovies` … `getAuthors`, `served:"appview"`). The
  six recommendation queries, being `served:"computed"`, tick nothing on A7 (the matrix's
  standing note: "#9's `getRecommendations` is `served:"computed"` — a DERIVATION, which
  deliberately does NOT tick this axis"). So the matrix would say the app aggregates
  across repos — because of the catalogs — while the read the co-spec calls the app's
  "one deliberate twist" is recorded as a derivation. Had the catalogs been direct reads,
  the app would show **no** cross-repo aggregation at all.
- Methods (tracked under A7's notes, not a box): six `served:"computed"` + `derivesFrom`,
  `servedBy` absent (first-party engine) — the second app after #9 with a computed method,
  and the first where the corpus contains the return type.
- Origin (A8): `origin:seeded` (`dt-follow`, one-time, `ref` set), `origin:manual` for the
  rest; A8-corpus `origin-corpus:none` (no `origin.derivesFrom` anywhere — the read-side
  `derivesFrom` is on the methods).

**Co-spec gaps hit.**
1. **Selecting a recommendation** (the drill-down question on each `c-X-recs` list, steps
   294–299): the co-spec does not say whether picking a recommendation opens the
   recommended thing's page. Answered "nothing" — the ledger-only choice that writes no
   structure — and the round continued. A real product would probably want the link; that
   is the user's call.
2. **"The thing's info" on a detail page:** the detail views are named "the movie's info
   and its recommendations" (round 1's names), but no requirement or component displays
   the thing itself — the original run's four intents never declared one, and this trial
   did not add one (it would be a new intent, not part of the DQ-67 question). Carried
   forward unchanged; noted so the emitted document is read correctly.

## 5. What a real builder would see

At the screen, under this option, **nothing new appears and nothing moves**: the same
method question, the same choices, the same slots. The change is entirely in which of two
existing words the builder is expected to pick. The question says "how it is served (an
aggregation across everyone, or a derivation)"; the builder has just described a read that
gathers everyone's recommendations for this movie, and is now supposed to answer
"derivation" because the result also depends on their own follow list. One step earlier,
the read-serving follow-up offered "read straight from the records / gathered across
everyone / worked out by the app", and the honest-sounding pick was "gathered across
everyone" — which is what the original driver chose. A builder who knew nothing of the
flow would, in my reading, pick "aggregation" both times and never learn that the follows
filter was supposed to turn it into a "derivation"; nothing on screen tells them, and
nothing refuses the aggregation answer either (they would then be in option 4's position,
typing the filter into the description). A builder who did pick "derivation" would be
asked for its corpus, would list the recommendation type and Follow, and would have no way
to say which one is the filter — the form has no place for it. The one legible cue that
this route is what the flow wants would be the guidance text, which today says nothing
about caller-scoped reads. Whether "my feed is a derivation" is a framing an ordinary
builder would accept is a judgment this trial cannot make; it can say that the screens do
not teach it.

## 6. Consultations

Free and unlogged: `docs/driving.md`, the answer-shape catalog
(`docs/replay-authoring.md` § Answer shapes), the session file and the original
transcript, `sessions/drive.sh`. The brief's grounding step named the DQ entry, the
co-spec, the T16 flow prose, the worklist header, and the T16 source; those are
preparation, not floor-driven, and are listed here only where they were used to answer.

1. **Before the session** (preparation): `schema/v0.md`'s `methods[]` definition
   (`served`, `input`, `derivesFrom`) and #9's fixture (`09-media-ratings.appspec.json`)
   for the exact `computed` + `derivesFrom` shape — the option cites #9 by number, so the
   precedent had to be read to follow it literally. *Legibility finding:* the method
   question names neither `derivesFrom` nor `servedBy`; a builder taking this route
   learns the corpus slot exists only from the catalog or a prior fixture.
2. **Before the session** (preparation): the engine's explicit routes and queue-target
   resolution (`src/engine/engine.ts` ~100–160, ~440–460) and the T11 / T20 template
   sources — to learn what a method answer *with* `input` queues (a T11 that only lands
   if a list component already exists — none did, so nothing) and whether a placement
   answer must re-supply untouched pages (it need not: the original's step 153 supplied
   only the six catalog pages). *Legibility finding:* none at the screen — a real builder
   answers one question at a time and would not need this; it was read to plan a batched
   replay safely.
3. **At the read-serving follow-up's stored value** (while writing § 1): grep of
   `readServing` in `src/templates/t6-attach-data.ts` to confirm the engine keeps the
   `aggregated`/`derived` answer nowhere on the document (routing only). *Legibility
   finding:* the two questions can disagree with no visible consequence.
4. **For the propagation draft** (§ 7): the T6 read-serving prose in
   `notes/wizard-flow.md` (~line 368) and `notes/coverage-matrix.md`'s A7 / methods
   notes, to write the replacement wording and the axis reading the brief asked for.
   Not floor-driven.
5. **For report format**: the head of `notes/trials/dq-66/option-3.md`. Not floor-driven.

No template source was read *during* the driven steps; every answer after step 273 was
made from the question as presented plus the shape catalog, except the method answer,
whose `derivesFrom` came from consultation 1.

## 7. Propagation drafted

`../appspec-wizard-trials/dq67-opt3/docs/proposed-flow-DQ-67-option-3.md` (committed on
the trial branch). It replaces, in `notes/wizard-flow.md`:
- **T6 — the "Read-serving follow-up" bullet** (~line 368): redraws the line so that a
  read whose result depends on the caller's own collections is "worked out by the app".
- **T16 — Step 1, the `served` sub-bullet**: `computed` gains the caller-relative-subset
  case; `appview` narrows to "a function of the records and the one parameter alone"; the
  A7 consequence is stated.
- **T16 — Step 1, the `derivesFrom` sub-bullet**: adds the #22 shape beside #9's and says
  plainly that the slot does not name which member filters which.
- **`notes/coverage-matrix.md`**, the `topology:appview` NB: how #22 is recorded.

It would also need, outside the flow doc: `schema/v0.md`'s `served` comment (the
definition "DERIVES values present in no source record" and the line "aggregation
collects/merges, computation derives" are both false for this app as declared — the
comment, not the slot, changes) and its `derivesFrom` comment (second shape); in
`decisions.md`, DQ-26 and DQ-28's definitions are what the redraw supersedes and DQ-21's
`appview` is narrowed in practice. In the engine, only doc comments in
`src/templates/t16-method.ts` (the `served` field comment and the template header's
"the line") — no code.

## 8. Honest assessment of this trial's limits

- **It tests the document, not the app.** No generator exists; whether a runnable app
  built from `computed` + `derivesFrom [dt-movie-rec, dt-follow]` would produce the follows
  lens — or a collaborative-filtering stub, the #9 reading of the same shape — is exactly
  what the spec cannot say and this trial cannot check.
- **The routing answer was replayed, not re-chosen.** The transcript's `aggregated` was
  kept (the option names only the method answer). A fresh session under a ratified option
  3 might answer `derived` at the follow-up; the document would be the same, but the
  screen story in § 5 assumes a builder reaching the method question by the "gathered"
  route.
- **One driver's reading of "literal".** `input`, `returns`, and the description were
  filled by me from the read's own needs; another driver could have taken the #9 shape
  (no `input`) or a description silent on the filter. § 1 lists these.
- **The engine has no validation to trip.** "No engine rule blocks the reading" is
  weaker than it sounds: nothing checks `served` against anything, so *every* value would
  have been accepted. The trial shows the option is expressible, not that the engine
  agrees it is right.
- **Not compared.** Options 1, 2, 4, 5 were not run here; the costs the DQ entry lists
  for option 3 (mis-marking, the false DQ-26 definition, every social feed becoming a
  derivation) are confirmed as *what the document says* (§ 4), but whether they matter
  more than the other options' costs is the user's ruling.
- **The two co-spec gaps** (recommendation drill-down; a component for the thing's own
  info) were carried through unresolved, so the emitted document is complete by the
  engine's measure but arguably thinner than the co-spec's detail page.
