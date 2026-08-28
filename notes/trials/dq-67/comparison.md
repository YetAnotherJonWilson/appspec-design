# DQ-67 — comparison of the five option trials

Evidence for a ruling, not a ruling. Everything below was checked against the trial
branches' transcripts, emitted documents, and diffs (base commit `4e7d013`, the DQ-66 engine
state, 168 tests); where a report and its evidence differ, section 4 says so.

## 1. What was compared

**The decision (DQ-67): an aggregation query cannot say "only from people I follow".**
"If you like…" (example #22, `examples/apps/22-if-you-like.md`) is a shared catalog of movies,
songs, albums, musicians, books, and authors where anyone publishes recommendations of the form
"if you like X, you might also like Y". Its one twist is the reading lens: on a movie's page you
see only the recommendations written by people you follow — "people you follow" being Follow
records you own in this app (co-spec decisions 8–10: direct follows only; the app's own Follow
records as they stand; and this lens is the *only* way recommendations are ever read). The
wizard's **method question** (T16) — where the builder describes the server-side query that
serves a read gathered across everyone's repos — has slots for how the query is served
(`appview` = collect existing records across repos; `computed` = derive new values), what it
returns, and its one caller parameter (`input`, here the movie). It has no slot for "keep only
the records whose author is in my own Follow list", so the driven run walled there (step 273).

Each trial branched from that saved session, applied one option, replayed the 273 pre-wall
answers with the floor checked at every step (all five matched), and drove on. The options:

1. **A new `scope` slot on aggregation methods** — `{ by: "author", in: { dataTypeId:
   "dt-follow", field: "person" } }`, asked as one more clause of the method question.
2. **Let `derivesFrom` (today: a derivation's corpus) ride on an aggregation too**, read
   there as "the caller's own collections this aggregation filters through".
3. **Call the read a derivation** — `served:"computed"`, `derivesFrom ["dt-movie-rec",
   "dt-follow"]`, the shape of #9's collaborative-filtering recommender. No engine change.
4. **The description carries it** — plain aggregation, and the free-text description says
   "only recommendations by people the caller follows". No engine change.
5. **The lens is not the method's job** — plain aggregation returning everyone's
   recommendations; the follow list component feeds (`parameterizes`) the recommendations
   list, the wire made for a search box feeding a results list (T11 species B). No engine
   change. Two readings were driven: A (the existing follow list on the follows page feeds all
   six reads) and B (a new follow list on every detail page, one per read).

## 2. The table

| option | change made | typecheck / tests | how far #22 got | new walls hit | other rules touched | propagation drafted? | size of change | what the document says about the lens |
|---|---|---|---|---|---|---|---|---|
| 1 — `scope` slot | New `AggregationScope` type and optional `scope` on the method base; method question asks for it (new prompt sentence, new guidance line, `scope in: <type>.<field>` choices); five refusal checks at authoring (must be `appview`; collection must exist, be single-writer, have the field; a `by:{field}` must be on the returned type); one new test | clean / **169 pass, 0 fail** (168 + 1 new) | **emitted**. All 4 co-spec rounds, pressure points 1–4. 317 entries, 0 rejections. Doc 4/28/13/12/28/13 | none | none in code (no queue, route, or gate change). Prose: T16 only. Revisit-method fill still sets `input` only — a scope forgotten at authoring has no late door | yes — `docs/proposed-flow-DQ-67-option-1.md` (T16 heading, intro, a new `scope` bullet, `served` clause, Queues line, engine-is-implementation line, revisit paragraph) | `src/`: 3 files, +111 / −3 (types +21, template +51/−3, test +39); catalog doc +8/−2; draft 88 lines | **Slot link, relation stated.** Each of the six recommendation methods carries `scope: {by:"author", in:{dataTypeId:"dt-follow", field:"person"}}` beside `served:"appview"`, `input` (the thing), `returns` (that kind's recommendation list). The relation — record author must be a value of the caller's `Follow.person` — is in the slot itself. No edge; no `derivesFrom`. Description repeats it |
| 2 — `derivesFrom` on appview | One guard removed in the method template (`derivesFrom` was kept only when `served:"computed"`; now kept on either); one prompt sentence; comments | clean / **168 pass, 0 fail** (unchanged) | **emitted**. All 4 rounds, PP 1–4. 317 entries, 0 rejections. Doc 4/28/13/12/28/13 | none | none in code. Prose: T16's `derivesFrom` and `served` bullets; DQ-28's definition; `schema/v0.md`'s "Pairs with `served:"computed"`" sentence deleted | yes — `docs/proposed-flow-DQ-67-option-2.md` (T16 heading, `derivesFrom` bullet as one slot with two readings, `served` sentence, prompt, Queues, engine line; schema comment text) | `src/`: 2 files, +17 / −4; catalog doc +3/−1; draft 94; harness 71 | **Slot link, relation NOT stated.** Each recommendation method: `served:"appview"`, `derivesFrom:["dt-follow"]`, `input`, `returns`. The document names the Follow collection but nothing says *how* it is used (author-in-follows is only in the description). Six other slot mentions of `dt-follow` are the follows page's own |
| 3 — call it a derivation | nothing under `src/`; answers only | clean / **168 pass, 0 fail** | **emitted**. All 4 rounds, PP 1–4. 312 entries, 0 rejections. Doc 4/28/13/12/28/13 | none | none in code. Prose: T6's read-serving follow-up (redraw the aggregated/derived line), T16's `served` and `derivesFrom` bullets, `schema/v0.md`'s `computed` definition ("derives values present in no source record") and the "aggregation collects, computation derives" line — both false for this app as declared; DQ-21/26/28 | yes — `docs/proposed-flow-DQ-67-option-3.md` (T6 bullet, T16 `served` and `derivesFrom` bullets, coverage-matrix NB) | `src/`: 0; draft 95 | **Slot link, wrong species, relation NOT stated.** Each recommendation method: `served:"computed"`, `derivesFrom:["dt-<kind>-rec","dt-follow"]`, `input`, `returns dt-<kind>-rec` list — the first method whose corpus contains its own return type. The graph says "a computation over recommendations and follows"; that the records come back unaltered and that Follow is the *caller's* is in the description only. The transcript's earlier "gathered across everyone" answer (T6, step 262) and the method's `computed` disagree; the engine stores only the latter |
| 4 — the description | nothing under `src/`; answers only | clean / **168 pass, 0 fail** | **emitted**. All 4 rounds, PP 1–4. 317 entries, 0 rejections. Doc 4/28/13/12/28/13 | none | none in code. Prose: T16's `description` and `served` bullets; a comment on `schema/v0.md`'s `description?` and one clause on `served:"appview"` ("all of them or a described subset") | yes — `docs/proposed-flow-DQ-67-option-4.md` (two T16 bullets, an optional prompt sentence) | `src/`: 0; draft 61; harness 120 | **No slot, edge, or id links any recommendation read, method, or component to the Follow type.** A walk of the JSON finds `dt-follow` only in the follows page's own requirements, type, and components (8 places). Each recommendation method is `served:"appview"` + `input` + `returns` — the exact shape of #6's `getReviewsForPlace` ("all reviews of a place, across everyone"). The lens exists in free text only: the method description (full rule, decisions 8–10), the requirement description, the component name, and `app.description` |
| 5 — filter on the client | nothing under `src/`; answers only | clean / **168 pass, 0 fail** | **A: wall** at the wire question on the follow list (T11 `c-follow-list`, step 294) after all six methods and all twelve groupings; 294 entries, 0 rejections. **B: emitted.** All 4 rounds, PP 1–4. 341 entries, 0 rejections. Doc 4/28/13/12/**34**/13 | **A: yes — `no-legal-answer`** (section 2 notes). B: none | none in code — the engine checks neither what the wire arm's input end is, nor "exactly one realizing component" (flow doc line 882), nor a second runtime producer on a one-`input` method. Prose: T11 species B (input end, what flows), T15's wire arm and one-realizing-component line, T16 one line, `schema/v0.md`'s `parameterizes` comment ("a do-ui input feeds a sibling read"), DQ-46/47, DQ-62 | yes — `docs/proposed-flow-DQ-67-option-5.md` (T11 species B bullet, T15 wire bullet, T15 one-realizing-component line, T16 line) | `src/`: 0; draft 103; two sessions + one document 25.4k lines | **No slot links a method to Follow; the methods deny the lens.** All six recommendation methods are plain `appview` aggregations whose descriptions read "every author's, as written. A plain aggregation: no filtering here." In B the lens is six list-to-list `parameterizes` edges (`c-follow-list-<kind>` → `c-<kind>-recs`) drawn by an edge the schema defines as a user-facing input feeding a read with the value supplied; `r-see-follows` is realized by seven components. A has no lens edge at all |

Counts read "answers / requirements / data types / methods / components / views".

**Notes to the table — the points that need to be exact.**

- **Option 5 at the wall's floor and after.** Reading A: the six recommendation reads' grouping
  answers (T15, steps 281–291) each used the wire arm naming the one existing follow list; the
  engine folded the six routed wire questions into one pending question (one per template and
  target). After the first realization answer it came to the floor as "Parameter edge:
  drill-down / input→read" on `c-follow-list`, choices `open a detail view`, `nothing` — species
  A's choices only; the read components a species-B answer may name were not listed. The
  driver declared `no-legal-answer`: the edge is one string, so naming the movie list would wire
  one page and leave five with no lens and nothing that re-asks. The `need` is in the session
  file verbatim. Reading B branched from the same session after step 280, formed a second
  follow list per kind in each read's grouping answer, answered the six wire questions
  `{species:"input-to-read", readComponentId:"c-<kind>-recs"}` (the question again showed only
  species A's choices), declined the six recommendation drill-downs, placed four components on
  each detail page, and emitted with no gate items.
- **Engine versus prose.** Options 1 and 2 change engine source (111 and 17 lines added). Options
  3, 4, and 5 change no source; the engine accepted them because nothing in it reads `served`,
  `derivesFrom`, or `description` after authoring, and nothing checks the wire arm's input end.
  Every option would change `schema/v0.md`: option 1 adds a slot and grammar; option 2 rewrites
  `derivesFrom`'s definition (DQ-28); option 3 changes the `computed` and "the line" comments
  (DQ-26/21) while its declared shape contradicts them; option 4 adds a comment saying the
  description is where a scope lives; option 5 rewrites the `parameterizes` comment and needs an
  explicit one-consumer line.
- **Coverage-matrix consequence (axis A7, `topology:appview` — ticks on the presence of an
  appview-served method).** Under options 1, 2, 4, and 5 the six recommendation methods are
  `served:"appview"`, so the app's defining read counts as a cross-repo aggregation, exactly as
  the six catalog queries do — and nothing on the axis distinguishes a scoped aggregation from
  a full one (option 1's `scope` and option 2's `derivesFrom` would need a new note or marker
  to be tracked). Under option 3 the six recommendation methods are `served:"computed"` and
  tick nothing on A7; the app still ticks `topology:appview`, but only through its catalogs —
  the read the co-spec calls the app's one twist is recorded as a derivation.
- **Option 1's choice list.** At the method question the choices grew from 10 to 48; the 38
  additions are `scope in: <type>.<field>` for every field of every single-writer collection.
  Counted: 19 fields across the six catalog types, 18 across the six recommendation types, and
  `dt-follow.person` — one honest entry among 38. The filter is topology, and in this vocabulary
  "everyone's records" are single-writer records aggregated by a method, so topology cannot
  tell a collection I keep for myself from one everyone contributes to. Presentation, but
  structural underneath.
- **Does option 5 honor co-spec decision 10?** No. Decision 10 says the follows lens is the
  only way recommendations are ever read, "hidden or otherwise". Reading B's six query methods
  are declared, in their own descriptions, to return every author's recommendations unfiltered;
  the follows-only presentation is a client-side filter over records already fetched. The
  option's cost line and the trial report both concede this.
- **Shared findings.** All five emitted sessions hit the same two co-spec gaps and answered the
  same way: (1) what selecting a recommendation does — the drill-down question fired on each
  recommendations list and was declined (`nothing`) six times per session, so no emitted list
  opens the recommended thing's page; (2) the thing's own details — every detail page holds the
  recommendations list, the add form, and the menu (plus the follow list in 5B) and no component
  shows the movie's title, year, or director; the pages are named "the movie's info and its
  recommendations" but no requirement asks for the info. Gap 2 is named as a gap by reports 1
  and 3 only; it is present in all five documents. Also common to every option: nothing in any
  document ties a recommendation method's `input` to the detail page's parameter except
  co-location (the only `parameterizes` edges are catalog list → detail page, the #6 shape);
  the menu did not re-fire (no top-level page added); the generation gate surfaced nothing.
- **Driver-judgment differences.** How many components one grouping answer formed: option 3
  formed all twelve in one answer (312 entries), options 1, 2, and 4 formed two per answer (317),
  option 5 formed one per requirement with the wire (294 / 341). Option 4 wrote the fullest
  description (decisions 8–10 spelled out) and noted the option's own bare phrase would drop
  two of the three; option 3 kept the transcript's "gathered across everyone" routing answer
  rather than re-answering "worked out by the app"; option 2 chose to add a prompt sentence
  rather than the purest guard-only change. None of these changed any outcome.

## 3. What the evidence settles, and what it does not

**Settled by the trials:**

- The wall was the vocabulary, not the flow: with any of the five readings the session runs
  from the wall to emission with zero rejected payloads, no gate items, and no menu re-fire.
- The engine enforces none of the aggregation/derivation line: it accepts `computed` for an
  unaltered read (3), a scope in prose (4), and a read component as a wire input (5) without
  noticing. "No engine change" for 3, 4, and 5 means "unobserved", not "agreed".
- Only options 1 and 2 put the Follow collection in a typed slot of the recommendation method;
  only option 1 states the relation in the slot. Options 4 and 5 leave no typed link at all.
- Option 5's reading A cannot express six reads from one follow list: the edge is one string
  and nothing re-asks. Reading B expresses it only by placing a follow list on every detail
  page and realizing one requirement seven times.
- Option 3 records the defining read off the aggregation axis; options 1, 2, 4, 5 record it
  as an aggregation indistinguishable from an unscoped one.
- The changes are cheap in lines everywhere; option 1 is the largest at about 110 source
  lines, option 2 about 20, the rest zero.

**Not settled — the user's questions:**

- Should the spec's closed vocabulary be able to say "only records from people in one of my
  own collections" at all, or is a caller-relative filter implementation detail beneath the
  spec's altitude, like search inside a catalog was ruled in round 1?
- If it should, is a filter that returns existing records unchanged, but fewer of them, an
  aggregation (options 1, 2) or a derivation (option 3) — and does the DQ-26 line "aggregation
  collects, computation derives" survive either answer?
- If a slot is added, where does its grammar stop: author only, or a field of the returned
  record; one scope or several; positive only, or "not from people I block"; time windows?
- Is `derivesFrom` allowed to mean two things by species (option 2), given that the reader
  must then guess the relation from prose?
- Is a lens that lives only in free text acceptable for the app's defining behavior, when no
  generator exists yet to read it and nothing checks it?
- Does a client-side filter over an unfiltered query (option 5) count as honoring decision 10,
  or does the ruling stand that no everyone's view may exist, hidden or otherwise?
- May a UI wire (`parameterizes`) carry a whole collection rather than one supplied value, and
  may its input end be a list over the caller's own records rather than an input control?
- Independent of the option: should selecting a recommendation open the recommended thing's
  page, and should a thing's detail page show the thing's own fields? Both are co-spec gaps
  every trial answered by not inventing.

## 4. Disagreements between reports and transcripts

None that change an outcome. Small imprecisions found:

- **Option 4** says a JSON walk finds `dt-follow` under `methods[]` "except inside the
  description strings". The descriptions do not contain the literal id either; they say
  "Follow records (Follow.person)". The substance — no slot, edge, or id links a
  recommendation method to the Follow type — holds.
- **Option 5** says reading A "walled one step later than the original — at the edge instead
  of the method". The wall is at step 294, twenty questions after the method question (all six
  methods, the intake exit, twelve groupings, and one realization were answered first); "one
  step" reads as one flow stage, not one transcript entry.
- **Options 2 and 3** report harness-side refusals (two malformed shell payloads; eleven
  mis-aimed answers caught by the floor check) that never reached the engine. The transcripts
  show 0 rejected payloads, which is consistent with the claim but cannot confirm it.
- **Option 1** reports the diff as four files; the branch commit also holds the propagation
  draft and two session files, which the report says it excludes as outputs. Test count (169),
  the 48-choice list with 38 `scope in:` entries, and the emitted `scope` on all six methods
  are as reported.
- All transcript entry counts, outcome statuses, document counts, and method shapes match
  their reports exactly.
