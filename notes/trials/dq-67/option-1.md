# DQ-67 — trial of option 1: a caller-relative `scope` slot on aggregation methods

Trial branch `trial/dq67-opt1` in worktree `../appspec-wizard-trials/dq67-opt1` (commit
`c5f7ce9`, "trial: DQ-67 option 1"). Evidence for the ruling, not a ruling; no comparison
with the other options, which this trial did not run.

**The story from scratch.** "If you like…" (example #22) is a shared catalog of movies,
songs, albums, musicians, books, and authors, where anyone can publish "if you like X, you
might also like Y". The app's one twist is the reading lens: on a movie's page you see only
the recommendations written by people you follow — "people you follow" being Follow records
you own in this app. The wizard's method question (T16 — where the builder describes the
server-side query that serves a "gathered across everyone" read) had no way to say "keep only
the records whose author is in my own Follow list", so the run walled at step 273. This trial
adds that way: a new `scope` slot on aggregation methods, asked by the method question.

## 1. Option tried

The DQ-67 entry, option 1, verbatim:

> **A new slot on aggregation methods: a caller-relative scope.** Something like
> `scope: { by: "author", in: { dataTypeId: "dt-follow", field: "person" } }` — "keep only
> records whose author is a value of the caller's own Follow.person". The method question
> gains one more thing to ask when the builder says "aggregation". *Costs:* a new schema
> slot with its own small grammar (which record property — author, a field — matched
> against which of the caller's collections); the first place the method vocabulary refers
> to the *caller's* data rather than a parameter; the generator must honor it; it is
> exactly the kind of construct the closed-top vocabulary has so far kept out (P7's line:
> the spec declares shape, the engine computes).

**Literal reading taken.** A new optional slot `scope` on a method, legal only when
`served:"appview"` (the aggregation marker), with exactly the grammar the entry names:

- `by` — which property of each aggregated record is matched: `"author"` (the repo that
  wrote the record — its owner DID) **or** `{ field: <name> }` (a field of the returned
  type). The entry's cost line says "which record property — author, a field", so both
  forms are in the type; only `"author"` was exercised by the re-drive.
- `in` — `{ dataTypeId, field }`: which of the *caller's own* collections holds the allowed
  values, and which field of it.

It is a static declaration, like `derivesFrom`: the caller's collection is read server-side
for whoever is asking, so it adds no `parameterizes` edge and does not touch `input` (the one
per-call parameter — here still the movie on the page). The method question asks for it in
its prompt as one more sub-question ("does this gather from everyone, or only from records
whose author (or one of their fields) is in one of YOUR OWN collections — which collection,
which field?"), with a guidance line, and lists the candidate collections' fields among its
choices.

**Alternatives not tried** (readings of the same option, not the other options):
(a) `by:"author"` only, no field form — a smaller grammar; (b) `scope` as a list (several
scopes AND-ed — "from people I follow AND not from people I block"); (c) a negated form
(`notIn`) for block lists; (d) putting the slot on `QueryMethod` only rather than beside
`served`/`derivesFrom` on the shared method base; (e) a second interview step for the scope
instead of one more clause in the single T16 payload (the engine's T16 is one answer, so the
"extra sub-question" is prompt text here, not a separate floor).

## 2. Change made

`git diff --stat` for the engine and docs (the session files and the proposed-flow draft
are also committed on the branch but are outputs, not the change):

```
docs/replay-authoring.md    | 10 +++++++--
src/engine/engine.test.ts   | 39 +++++++++++++++++++++++++++++++
src/templates/t16-method.ts | 54 ++++++++++++++++++++++++++++++++++++++++++---
src/types/appspec.ts        | 21 ++++++++++++++++++
```

**Mechanism, plainly.** The engine's copy of the schema (`src/types/appspec.ts`) gains an
`AggregationScope` type and a `scope?` slot on the method's shared base, next to
`derivesFrom`. The method question's answer shape (`t16-method.ts`) gains `scope?`. When a
method is authored, the template checks the scope before writing anything: the method must
be `served:"appview"`; the `in` collection must already be modeled (the same
no-forward-reference rule the `input` slot has, DQ-60); it must be a collection the caller
owns (single-writer topology); the named field must exist on it; and a `by:{field}` must
name a field of the returned type. Any failure throws, which the driver reports as a refused
payload with the session unchanged. On success the scope is written onto the method verbatim.
The prompt gains the sub-question, a `guidance` line explains what a scope is, and the choice
list offers `scope in: <type>.<field>` for every single-writer collection's field. No queue,
trigger, or dispatch rule changed; the scope queues nothing (no edge).

**Ripple list** — everything touched beyond the slot itself:

1. `src/types/appspec.ts` — the slot and its grammar type (the option names this cost).
2. `src/templates/t16-method.ts` — answer type, prompt, a new `guidance` line, the choices
   list, five refusal checks in `mutate`, one note. The template now imports `findType`
   (it read no data types before — the first time T16 looks at the data-type graph for
   anything but its own edges).
3. `src/engine/engine.test.ts` — one new test (the write and the four refusals). No existing
   test changed.
4. `docs/replay-authoring.md` § *Answer shapes*, T16 line — the slot and its refusal rules
   (the catalog is the driver's stand-in for the UI, so it had to carry it).
5. **Not touched, and worth saying:** `worklist.ts` (no dispatch change), `engine.ts` (no
   route — the scope has no edge), the T11 template (nothing to wire), T15's copy rule
   (methodIds copy unchanged; the scope rides the method node), emission (`emit` passes the
   method through; no fixture carries a scope, so no fixture comparison moved), the revisit-
   method fill (still `input`-only — a scope forgotten at authoring has no late door; noted
   as a limit, not widened).

## 3. Typecheck / tests

- `npm run typecheck`: clean.
- `npm test`: **169 passed / 0 failed** (baseline 168; the 1 new test is the scope
  write-and-refuse test). No replay changed its question order or its emitted document.
- Why no replay moved: the slot is optional and only written when supplied; no fixture
  answers T16 with a scope, and the prompt/choices/guidance text is presentation, which the
  replay harness does not compare.

## 4. Re-drive

**Outcome: `emitted`.** Session file: `../appspec-wizard-trials/dq67-opt1/sessions/trial-22.json`
(317 transcript entries: 313 questions, 4 user events, **0 rejected payloads**, 0 walls);
emitted document `../appspec-wizard-trials/dq67-opt1/sessions/trial-22.appspec.json` —
4 answers, 28 requirements, 13 data types, **12 methods**, 28 components, 13 views.

**The replay.** All 273 original steps (270 answers + 3 `new-line-of-thought` events)
replayed unchanged with the floor checked before every answer; the floor matched at every
step. At step 274 the floor was the same T16 for `r-see-movie-recs` where the original
walled, now with the option's prompt.

**The DQ-67 spot itself.** The floor as presented (the new text in the prompt is the
second sentence; the guidance line is new):

> **Author an appview/computed query method and bind it to its read** (T16, target
> `r-see-movie-recs`, answer `a4`)
> Is this an existing query of this app, or a new one? If new: name it, its kind, how it is
> served (an aggregation across everyone, or a derivation), what it returns, and its caller
> parameter if any. If it is an aggregation: does it gather from everyone, or only from
> records whose author (or one of their fields) is in one of YOUR OWN collections — and if
> so, which collection and which field of it holds the allowed values? Default engine: the
> app's own — or pick a published engine by DID.
> Guidance: An aggregation's scope (only from people in my Follow list, only things in my
> Blocked list, …) is a declaration, not a filter you build: name the caller-owned
> collection and its field, and the engine keeps only records whose author (or named field)
> is one of that field's values for whoever is asking. The parameter (a movie, a place) is
> still the one caller parameter; the scope is about the caller's own records, not a
> parameter. Leave it out to gather from everyone.
> Choices: getMovies, getSongs, getAlbums, getMusicians, getBooks, getAuthors, new, query,
> procedure, served: appview / computed / unset, scope in: dt-movie.title, scope in:
> dt-movie.year, … (48 choices in all, 38 of them `scope in:` entries — see § 5).

Answered (step 274), accepted first time:

```json
{ "methodId": "m-get-movie-recs", "name": "getMovieRecommendations", "kind": "query",
  "served": "appview",
  "returns": { "dataTypeId": "dt-movie-rec", "list": true },
  "input": { "dataTypeId": "dt-movie" },
  "scope": { "by": "author", "in": { "dataTypeId": "dt-follow", "field": "person" } },
  "description": "Aggregate the Movie recommendation records for the movie on the page across everyone's repos, keeping only those whose author is in the caller's own Follow list (scope: author in Follow.person) — the app's only recommendations lens. …" }
```

The five sibling reads (steps 275–279: songs, albums, musicians, books, authors) took the
same shape with their own kind; each accepted first time. All six methods carry
`served:"appview"` (so the app's aggregation axis is ticked, as in round 1), the kind's
thing as `input`, and the identical scope. Co-spec decisions 8–10 are what the scope
encodes: direct follows only (one hop — the scope matches the record's author against my
own `Follow.person` values, nothing transitive), the app's own Follow records as they stand
(the `in` collection is `dt-follow`, not anything on Bluesky), and the only lens (no
unscoped recommendations method exists in the document).

**Rounds and pressure points reached beyond the original run.**
- Intake closed with "that's everything" (step 280); the six pending T15s then formed the
  twelve recommendation components, two per kind in one answer each (steps 281–286): a
  list bound to the read (`c-movie-recs` …) and a form bound to the do-data
  (`c-add-movie-rec` …). The engine's copy rule landed each list's `bindings.methodIds`
  from the method authored earlier — the DQ-60 both-edges shape held.
- Twelve realization questions (steps 287–298): `list` / `form`.
- Six drill-down questions on the recommendation lists (steps 299–304) — see co-spec gaps.
- Twelve placement questions (steps 305–316): eleven deferred, the last supplying every
  page. Each kind's detail page now holds `[recommendations list, add-recommendation form,
  menu]`; nothing else moved. No page was added, so the menu question did **not** re-fire
  (correct under DQ-66).
- Quiescent, `readyToFinish: true`; `request-generation` (step 317) surfaced **no** gate
  items (nothing unbound, nothing unplaced, no unreachable page); `finish` emitted.
- **Pressure point 1 (the follows lens): expressed, not walled.** Pressure point 3
  (search inside a catalog) was unchanged from round 1 — beneath the spec's altitude.
  Pressure point 4 (scale): the recommendations round was 44 questions for six kinds.

**No new wall.** Nothing was declared with the `wall` command.

**Co-spec gaps hit** (noted, not invented):
1. **What selecting a recommendation does.** The drill-down question fired on each
   recommendations list ("When someone selects an item in this list, what happens?"). The
   co-spec never says whether tapping "you might also like Y" opens Y's page. Answered
   `nothing` (the ledger-only decline, which leaves the document exactly as it is) rather
   than invent a navigation. Opening the recommended thing's detail page is the obvious
   candidate and would be one T11 answer per kind if the user wants it.
2. **Where the thing's own details show on its page.** Unchanged from the original run: the
   six detail pages hold the recommendations list, the add form, and the menu, but no
   component shows the movie's title/year/director. The co-spec's view sketch says the
   detail view holds "the recommendations list + add form" and its round-1 drill-down
   named the page "the movie's info and its recommendations", so a `detail` component is
   implied but never asked for by any requirement. Not a gap the scope option creates or
   cures; recorded because emission accepted the page as complete.

**One observation about how the method's `input` reaches the page.** The scoped method
takes the movie as `input`, and the flow says the input's runtime value "rides the
`parameterizes` edge". In the emitted document the only such edge is the catalog list's
drill-down into the detail page (`c-movie-catalog.parameterizes = "v-movie-detail"`); the
recommendations list simply sits on that page. Nothing in the document ties
`m-get-movie-recs.input` to the page's parameter except co-location — the same shape #6's
`getReviewsForPlace` on the place page has, so it is precedent, not a finding of this
option, but a reader of the graph infers it rather than reads it.

## 5. What a real builder would see

At the screen, under this option, exactly one question changes: the method question grows a
second sentence and a guidance paragraph, and its choice list grows. Everything before it
and after it is as it was.

- **The sub-question reads as a real choice.** "Does it gather from everyone, or only from
  records whose author is in one of your own collections — which collection, which field?"
  matches how the builder already thinks about the feature ("only from people I follow"),
  and the guidance line's examples (Follow list, Blocked list) name the two most common
  cases without naming this app. A builder who knew nothing of the flow could answer it —
  *if* they have the follows collection modeled already. If they had voiced the
  recommendations intent before the follows intent, the answer would be refused
  (no-forward-reference) and, unlike `input`, there is no revisit door to add the scope
  later; they would have to re-author the method. That ordering trap is the one legibility
  cost the trial found, and the question's own words do not warn of it.
- **The choice list is the weak spot.** The `scope in:` entries enumerate every field of
  every single-writer collection — 38 entries here, because the six catalog types and the
  six recommendation types are single-writer too (in this framework "everyone's records"
  are single-writer records aggregated by a method; topology cannot tell "a collection I
  keep for myself" from "a collection everyone contributes to"). So the builder is offered
  `scope in: dt-movie.title` and `scope in: dt-book-rec.note` beside the one honest entry,
  `scope in: dt-follow.person`. A real UI would need a better filter than topology for
  "the caller's own list-like collections" — or the sub-question should be free-text with
  the collection picked first, its fields second. This is presentation, but it is what the
  option's "small grammar" costs on screen.
- **Nothing re-fires and nothing moves later.** The scope queues no follow-up; the rest of
  the round (grouping, realization, drill-down, placement) ran in the order round 3 ran.
- **What the builder cannot see:** that the scope is honored only if a generator honors it.
  The document now says the lens exists; the trial proves the spec can say it, not that an
  app would do it.
- **A smaller note on an unrelated prompt:** the last placement question said "One page
  holds everything so far — keep it that way, rename it, or split…" when thirteen pages
  existed. Same wording as in the earlier rounds; not this option's doing.

## 6. Consultations (allowed, but logged)

Free and unlogged: `driving.md`, the answer-shape catalog, the session file, and
`sessions/drive.sh`.

0. **Before the session (preparation, instructed by the trial brief):** the DQ-67 entry, the
   #22 co-spec and its two run records, the T16 section of `notes/wizard-flow.md`, the
   `worklist.ts` header, `t16-method.ts`, `t11-parameterizes.ts`, `support.ts`, the method
   section of `src/types/appspec.ts` and of `schema/v0.md`, the engine's route table and
   `sync`, the T16 tests in `engine.test.ts`, and replays #6 and #9 for the `input` and
   `derivesFrom` precedents. Needed to implement the option, not to answer a question; not a
   legibility finding.
1. **At the movie method question (step 274), before answering:** re-read the trial's own
   T16 source to confirm which topology the choices filter on. **Legibility finding:** the
   38-entry `scope in:` list on the screen does not say why catalog types appear in it; a
   real builder would either pick the right one by name or be puzzled by the rest.
2. **At the first recommendations-list drill-down (step 299):** consulted only the co-spec
   (finding no answer) — no engine source read. Recorded as co-spec gap 1, not a
   consultation.

No engine or template source was read during steps 275–317.

## 7. Propagation drafted

Proposed flow wording: `../appspec-wizard-trials/dq67-opt1/docs/proposed-flow-DQ-67-option-1.md`.
It replaces or extends, in `notes/wizard-flow.md` § T16: the heading's grounding
parenthetical; the intro paragraph (one added sentence); Step 1 — a new **scope** bullet
between **derivesFrom** and **engine location**, and one added clause in the **served**
bullet; the **Queues** line; the **Engine is implementation** line; and one added sentence
in the **Revisit a method** paragraph. Nothing outside T16.

**`schema/v0.md` prose the slot would need** — a new entry in `methods[]` between
`derivesFrom` and `servedBy`, in the file's comment style:

```
    "scope"?: {                           // CALLER-RELATIVE CORPUS SCOPE for an appview aggregation
      "by": "author" | { "field": string },   //   (DQ-67, <date>). Keep only the aggregated records
      "in": { "dataTypeId": string, "field": string }   //   whose `by` — the record's AUTHOR (its repo's
    },                                    //   owner DID) or a named field of the returned type — is
                                          //   one of the CALLER's own `in.dataTypeId`.`in.field`
                                          //   values. #22's follows lens: getMovieRecommendations
                                          //   scope {by:"author", in:{dataTypeId:"dt-follow",
                                          //   field:"person"}} with input dt-movie — existing
                                          //   Recommendation records, fewer of them. Still an
                                          //   AGGREGATION (collect/merge, DQ-21): a scope selects,
                                          //   it does not derive, so it does NOT make the method
                                          //   `computed`; only `served:"appview"` may carry it (the
                                          //   appview pair of `derivesFrom`, which pairs with
                                          //   `computed`). PURE STATIC DECLARATION like derivesFrom:
                                          //   the caller's collection is read server-side for whoever
                                          //   is asking — NO `parameterizes` edge; distinct from
                                          //   `input` (the one per-call parameter, DQ-23). `in` must
                                          //   name an already-modeled collection the caller OWNS
                                          //   (single-writer; DQ-60's no-forward-reference rule);
                                          //   both fields must exist. The matching itself (DID vs
                                          //   handle, case) is implementation. The first place the
                                          //   method vocabulary refers to the caller's data rather
                                          //   than a parameter; generators must honor it. Set by T16.
```

Also needed: the DQ-21 line in the same file's "What's settled" section should read
"collect/merge existing records across repos, optionally scoped to the caller's own records
(DQ-67)"; the coverage table row for T16 gains `scope`. In `notes/decisions.md`: the DQ-67
ruling entry, stating that a scoped feed is an aggregation (not a derivation), that the slot
is appview-only and edge-less, and the open edge cases this trial did not settle (several
scopes, negation, non-author `by`). `notes/open-questions.md`: nothing closes; a new
question is fair — where the scope grammar stops ("not from people I block", "only the last
week" — the entry's own worry).

## 8. Honest assessment of this trial's limits

- **Only the `author` form was exercised.** `by:{field}` is in the type and has a refusal
  test, but no app drove it; its semantics (a field of the returned record matched against
  the caller's collection — e.g. "only things in my Wishlist") are transcribed from the
  option's cost line on faith, like the schema's procedure branch.
- **One scope per method, positive only.** Blocks ("not from people I block"), several
  scopes, and time windows were not tried; the entry's "where does it stop" worry is
  untested either way.
- **The generator side is untested by construction.** The trial proves the spec can declare
  the lens and the interview can elicit it, not that a generated app enforces it; the
  option's "the generator must honor it" cost is real and unexamined here.
- **Ordering.** The follows type existed before the recommendations round, so the
  no-forward-reference refusal never fired in the drive; the "no late door for a scope" limit
  is asserted from the code, not observed at the screen.
- **The choice-list problem is a presentation finding on a placeholder UI** (prompt strings
  are OQ-flow-3 placeholders); it may look different in a real column UI, but the
  topology-cannot-tell-caller-owned-from-community point underneath it is structural.
- **Replays are silent on this option** because no fixture uses it; a #22 fixture (or a
  smaller follows-feed fixture) would be the first regression cover.
- **The literal reading is one of several** (§ 1's alternatives); a different placement of
  the slot or a two-step ask could read differently on screen.
