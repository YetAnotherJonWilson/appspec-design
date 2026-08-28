# DQ-67 trial — option 5: the lens is not the method's job (aggregate everything, filter on the client)

Trial run 2026-08-27 in the throwaway worktree `../appspec-wizard-trials/dq67-opt5` (branch
`trial/dq67-opt5`, commit "trial: DQ-67 option 5"). Evidence for the ruling, not a ruling; no
comparison with the other options (not run here).

**The story from scratch.** "If you like…" is a social recommendation catalog. Anyone can
publish a recommendation ("if you like this movie, you might also like that one"), and every
recommendation is a public record in its author's own repo. The app's one twist is the
*reading lens*: on a movie's page you do not see everyone's recommendations for it — you see
only the ones written by people you follow, where "people you follow" are Follow records you
own in this app. The wizard reached the question where the builder describes the server-side
query that serves that read (the *method question*, T16) and stopped: the query vocabulary can
say "gather every recommendation for this movie across everyone's repos" and "the caller
passes in which movie", but has no way to say "and keep only the ones by people the caller
follows". Option 5 says: don't make the query say it. Let the query return everyone's
recommendations for the movie, and express the lens as a *data-flow wire* on the screen — the
follow list component feeds the recommendations list, the same way a search box feeds the
results list it drives (the wizard's "parameter edge", T11 species B). The recommendations
list then filters what it fetched by the follows it was handed.

## 1. Option tried

Quoted from `notes/decisions-queue.md` (DQ-67, option 5):

> **The lens is not the method's job: aggregate everything, filter on the client.** The
> method stays a plain aggregation of all recommendations for the movie; the follows lens
> is expressed as a data-flow edge — the follow list component feeds (`parameterizes`) the
> recommendations list, the way an input control feeds a read (T11 species B). *Costs:*
> the follows-only guarantee becomes a UI-side filter over data the app already fetched,
> which is a different product (the co-spec says no everyone's view exists, not that one is
> hidden); the wire vocabulary was made for a user-facing input control, not an ambient
> collection; and it would put the follow list on every detail page, or invent an invisible
> component.

**Literal reading taken.** Two things, exactly as written:

1. **The method is a plain aggregation.** Each of the six recommendation reads gets an
   `appview` query (`getMovieRecommendations` …) that returns every author's recommendation
   records for the given thing (`returns: {dt-movie-rec, list}`, `input: {dt-movie}`), with a
   description that says so and says nothing about follows. No `derivesFrom`, no filter.
2. **The lens is a `parameterizes` edge, drawn by the existing wire vocabulary.** At the
   component-grouping step (T15) the read's component is formed with the **wire arm**
   (DQ-62's "keep it separate, and wire it", the only existing route that lets the builder name
   which component is the input end), naming a follow-list component as the input; the wizard
   then asks that follow list "which read does it drive?" (T11 species B) and the answer names
   the recommendations list.

The option's text names two shapes for the follow-list end, and the trial ran **both**, as two
sessions from the same replayed transcript, because the first one cannot reach the sibling
reads and the option itself says the second is what it would come to:

- **Reading A (the most literal — the existing follow list feeds the read).** The follow
  list component that already exists on the follows page (`c-follow-list`) is named as the
  input end for all six recommendation reads. Session `sessions/trial-22.json`.
- **Reading B (the option's own "put the follow list on every detail page").** Six new
  follow-list components, one per detail page, each realizing *see who I follow* again and
  each wired to its page's recommendations list. Session `sessions/trial-22-b.json`.

**Alternatives not tried.**
- Widening `parameterizes` to a list of consumers so one follow list could feed six reads —
  a schema change (the schema says the edge "stays the one-producer→one-consumer UI case"),
  not the smallest engine change but a new construct; reported as what reading A would need.
- The "invisible component" the option mentions — a follow-list component that exists in
  `components[]` but is placed on no page. Not tried: the generation gate (T19) reports every
  unplaced component, so it would have to be placed somewhere, and an unplaced-but-wired
  component is not something the vocabulary describes.
- Writing the lens into the method's description as well — that is option 4's move, kept out
  so the trial tests the edge alone.
- Reusing the single `c-follow-list` on every detail page by placement (component reuse,
  #10's idiom) — placement does not add edges; it would still be one edge.

## 2. Change made

`git diff --stat` on the branch (`670f8ed`, against the trial base):

```
 docs/proposed-flow-DQ-67-option-5.md |   103 +
 sessions/trial-22-b.appspec.json     |  1563 ++++
 sessions/trial-22-b.json             | 13456 ++++
 sessions/trial-22.json               | 10346 ++++
 4 files changed, 25468 insertions(+)
```

**No engine, template, or type change.** The option turned out to be answerable with the
engine exactly as it stands, for a reason that is itself a finding: the engine does not
check what the wire arm's input end *is*. The flow prose says species B's input is "a
`do-ui` input component" and that the wire arm recognizes its pair "structurally: the late
requirement's classified kind + an unwired pure-`do-ui` component"; the engine's T15 accepts
any `wire.inputComponentId`, routes the T11 question there, and T11's species-B answer writes
`parameterizes` on whatever component it was asked about. So a `list` component that realizes
a *read* (the follow list) can be named as the input end and the edge lands. Reading B also
relies on a second engine permissiveness the catalog already documents (#20's checklist +
form): a later T15 seat may form a new component over a requirement that is already bound, so
*see who I follow* could be realized seven times.

**Ripple list — rules the option touches even though no code changed** (the propagation
draft in § 7 rewrites each):

1. **T11 species B's input end** (`wizard-flow.md` T11; `schema/v0.md` `parameterizes`
   comment): today "a do-ui input"; under the option, also a list over one of the caller's
   own collections. The prompt ("When someone supplies a value in *this input*") does not fit
   a list nobody types into.
2. **What the edge carries.** Today the runtime value on a species-B edge is the value the
   input supplies (a handle, a search term — one thing). For a follow list the read needs
   the *whole collection*, not the selected item. Nothing in the edge says which; a reader or
   generator applying the existing rule would build "click one person in the follow list to
   see that person's recommendations" — a different product from "from everyone I follow".
3. **T15's wire-arm recognition** (`wizard-flow.md` T15 *Wire*): "pure do-ui" widens; and in
   reading B the producer is formed in the *same* answer as the read, which the prose
   describes only for the late-arrival case.
4. **The one-realizing-component line** (`wizard-flow.md` T15 *Composite formation*,
   DQ-46/47): "every requirement keeps exactly one realizing component" is false in reading
   B's emitted document (`r-see-follows` has seven). The engine never enforced it.
5. **The method's static signature vs. two producers** (`schema/v0.md` `methods[].input`):
   `getMovieRecommendations` declares one input (the movie), supplied by the catalog's
   drill-down; the follow-list wire is a second runtime producer feeding the same read with
   no declared parameter for it to land in. Nothing checks this either.
6. **T16's prose** gains one line: the caller-relative scope is *not* declared on the method.
7. **The species-A/species-B collision on one component.** A follow list is a `list` over a
   collection, so T11's drill-down trigger (species A) fires for it; the routed species-B
   item shares the same (template, target) key and the two collapse into one question.
   Answering species B silently forecloses the drill-down (once `parameterizes` is set,
   species A never re-fires) — fine here (the follows list had declined drill-down anyway),
   but a builder who wanted both gets no second question.

## 3. Typecheck / tests

- `npm run typecheck`: clean (no source changed).
- `npm test`: **168 passed, 0 failed** (24 files) — identical to the baseline, because no
  engine code changed. No replay encodes the old rule differently from the new one; the
  option adds no rule the engine checks.

## 4. Re-drive

**Replay.** The 273 pre-wall entries of `sessions/22-if-you-like.json` (270 answers, 3
events) replayed into the fresh session with the floor matching at every step (the
floor-checked discipline of `drive.sh`, run as a script). The floor after entry 273 was the
DQ-67 wall's own question, verbatim: T16 for `r-see-movie-recs`, choices `getMovies …
getAuthors, new, query, procedure, served: appview / computed / unset`.

**Round 4 under the option, common to both readings.** Six method answers as plain
aggregations — e.g.

> `getMovieRecommendations` — query, `served: appview`, returns `dt-movie-rec` (list),
> input `dt-movie`; "Aggregate every user's Movie recommendation records whose ifYouLike is
> the given movie into one list, across repos — every author's, as written. A plain
> aggregation: no filtering here."

— all accepted; then the intake exit (`{done:true}`), then the twelve grouping questions
(T15) came up in order, six reads and six add-forms.

### Reading A — `sessions/trial-22.json`: **wall: `no-legal-answer`** (step 294)

Each of the six read T15s was answered with the wire arm naming the existing follow list:
`groups: [c-movie-recs ← r-see-movie-recs], wire: {inputComponentId: "c-follow-list"}` (and
so on for songs … authors); the six add-forms formed plainly. All twelve accepted. The
engine then held **one** pending T11 for `c-follow-list` — the six routed wires collapsed
into a single question (one pending question per template + target). After the first
realization (`c-movie-recs` → `list`) that question came to the floor, verbatim:

> **Parameter edge: drill-down / input→read** (T11, target `c-follow-list`, answer `a4`)
> A — When someone selects an item in <this list>, what happens? B — When someone supplies a
> value in <this input>, which read does it drive?
> Choices: open a detail view, nothing.

A probe in a scratch copy confirmed the mechanics: answering `c-movie-recs` sets
`c-follow-list.parameterizes = "c-movie-recs"`, and no T11 for `c-follow-list` ever returns
(the remaining pending T11 is the movie list's own drill-down). Five reads would stay
unwired with nothing to ask. The wall's `need`, as declared:

> Option 5 (DQ-67) puts the follows lens on a data-flow edge: the follow list component
> feeds (parameterizes) each recommendations list, T11 species B, and the six recommendation
> methods stay plain aggregations. The six T15 answers each named c-follow-list as the wire's
> input end (the wire arm, DQ-62). The engine collapsed those six routed T11 items into this
> ONE question — one pending question per (template, target) — and the question takes ONE
> read component id: parameterizes is a single string on the producing component (schema: the
> one-producer, one-consumer UI case). Naming c-movie-recs would wire the movie page's lens
> and leave the five sibling reads (songs, albums, musicians, books, authors) unwired, with
> nothing that re-asks: the wire arm's routed item is deduplicated while pending, and once
> parameterizes is set neither species A's trigger nor any route fires on c-follow-list
> again. Naming any other read drops the movie's. The need: one input component feeding six
> read components — a one-to-many parameter edge — which the existing edge cannot carry; the
> alternative the option itself names, a follow-list component on every detail page, is a
> different reading (six components each realizing r-see-follows again), tried separately as
> session trial-22-b. Also on this floor: the presented choices are species A's only (open a
> detail view / nothing); the read components a species-B answer may name are not
> enumerated, and nothing on screen says this list is being asked as an INPUT — a builder
> would not know why a follow list is being asked which read it drives.

Transcript: 294 entries — 290 questions, 3 events, 0 rejected payloads, 1 wall. Rounds
reached: all four; pressure points: 1 (the lens) reached and, under this reading, walled
one step later than the original — at the edge instead of the method.

### Reading B — `sessions/trial-22-b.json`: **emitted** (`sessions/trial-22-b.appspec.json`)

Branched from the same session after the six methods and the intake exit. Each read's T15
formed **two** components — the recommendations list and a per-page follow list realizing
`r-see-follows` — and wired them:

```
groups: [ c-movie-recs ← r-see-movie-recs,
          c-follow-list-movie ← r-see-follows ],
wire:   { inputComponentId: "c-follow-list-movie" }
```

Then, per kind: T12 recs list → `list`; T12 follow list → `list`; T11 on the follow list →
`{species:"input-to-read", readComponentId:"c-movie-recs"}` (the question presented was the
same two-species prompt with only species A's choices); T12 add form → `form`. Then six T11
drill-down questions on the recommendation lists, answered `nothing` (co-spec gap, below).
Then eighteen placement questions, deferred to the last, which set every detail page to
`[c-<kind>-recs, c-add-<kind>-rec, c-follow-list-<kind>, c-nav]`. The menu question did
**not** re-fire (no new top-level page — correct under DQ-66). Quiescent, `readyToFinish`;
`request-generation` surfaced **no gate items**; `finish` emitted.

Document at emission: 4 answers, 28 requirements, 13 data types, **12 methods, 34
components** (the 16 from the wall, plus 6 recs lists, 6 add forms, 6 per-page follow
lists), 13 views. Every `c-follow-list-<kind>.parameterizes` points at its `c-<kind>-recs`.
Transcript: 341 entries — 337 questions, 4 events, 0 rejected payloads. All rounds and all
four pressure points reached: 1 (the lens) expressed as the edge; 2 (import origin) as before
(`seeded`, flagged); 3 (search inside a catalog) as before (beneath the spec's altitude); 4
(scale) — this reading adds 18 components and 68 questions to the round.

**Co-spec gaps hit (both readings; answered without inventing, noted here):**

1. *Selecting a recommendation in the list.* The co-spec says a user opens a thing's page
   and sees recommendations; it says nothing about clicking one. Answered `nothing`. A real
   app would likely open the recommended thing's page, but that page is the *thing's* detail
   view parameterized by a *recommendation* record — a type mismatch the vocabulary would
   also need settling.
2. *Where the follow list sits on a detail page, and whether it shows at all.* The option
   forces it onto the page; the co-spec never pictures it there. Placed third (after the
   recs list and the add form, before the menu). Bound to *see who I follow* only — not to
   *remove a follow* — since the co-spec puts removal on the follows page.
3. *Whether the per-page follow list is the same "see who I follow" requirement.* The
   vocabulary offered no other requirement to bind it to, so it re-realizes `r-see-follows`;
   the co-spec has no requirement "supply my follows to a read".

**Decision 10, plainly.** The co-spec's decision 10 says the follows lens is the only way
recommendations are ever read — "there is no 'everyone's recommendations' view, hidden or
otherwise." Under option 5 that is **not honored**. The emitted spec declares six queries
(`getMovieRecommendations` …) whose stated job is to return *every author's* recommendations
for the thing; the follows-only presentation is a client-side filter over records the app has
already fetched. That is exactly the hidden everyone's view decision 10 rules out: any client
calling the query gets everyone's, and the spec says so in the method's own description. The
option's own cost line concedes this ("a different product").

## 5. What a real builder would see

- **At the method question**, nothing changes: the builder describes an ordinary "get the
  recommendations for this movie" query. Under this option that *is* the right answer, so the
  screen and the rule agree — but only a builder who already knows the lens goes elsewhere
  would not type "from people I follow" into the description box.
- **At the grouping question (T15)** for the movie read, the screen says "Is *this input*
  part of *the thing it drives*, or its own reusable piece?" with four choices; the guidance
  talks about "this input". The builder is being asked about a *recommendations list*; there
  is no input in sight. To take the option, they must (a) know that "keep it separate, and
  wire it" exists for this case, (b) know it can point at a follow list rather than a form
  control, and in reading B (c) know to mint a second follow list right here. None of that is
  on screen. A builder who knew nothing of the flow would pick "one integrated component"
  and move on — the lens silently lost.
- **At the wire question (T11)** on the follow list, the prompt is the two-species sentence,
  and the choices shown are `open a detail view` / `nothing` — species A's. The read
  components the builder may name are not listed. A builder would read this as "what happens
  when I click a person in my follow list?", which is a sensible question and the wrong one;
  nothing says this list is being treated as an input, nor that the whole list (not a clicked
  person) is what flows.
- **In reading A**, the builder answers that question once and never learns that five pages
  have no lens — no question re-fires, the gate reports nothing, and the app emits with the
  movie page filtered and the other five showing everyone's recommendations. Silent breakage,
  like DQ-66's first run.
- **In reading B**, the finished app shows a "people I follow" list on every movie, song,
  album, musician, book, and author page — a visible list whose product purpose (it is the
  filter's data source) is not something the page explains. The builder made that happen by
  forming an extra component at six grouping questions; nothing prompted it.
- **A spec reader** sees six ordinary aggregation queries returning everyone's records, and
  six list-to-list `parameterizes` edges that, by the schema's own comment, mean "an input
  feeds a sibling read" with the supplied value as the parameter. The lens is discoverable
  only by knowing this trial's convention.

## 6. Consultations

Free and unlogged: `driving.md`, the answer-shape catalog, the session file, `drive.sh`.
Mandated grounding before the session (the brief's step 1, not floor-driven): the DQ-67
entry, the co-spec, `wizard-flow.md` T11 / T15 / T16, the worklist header (DQ-50 policy),
`src/templates/t11-parameterizes.ts`, `t15-group.ts`, `t16-method.ts`, `t20-views.ts`,
`src/engine/engine.ts`, `src/templates/support.ts`, the original transcript and its snapshot.

Floor-driven consultations during the drive (each a legibility finding):

1. **At T15 `r-see-movie-recs`, before answering** — re-read `t15-group.ts` and the engine's
   `T15→T11` route to learn whether the wire arm would accept a `list` component (not a pure
   do-ui one) as `inputComponentId`, and whether a producer formed in the same answer is
   legal. It is (no validation). *Finding:* the question as presented gives no way to tell
   that the wire arm applies here or what may be named as the input.
2. **At T11 `c-follow-list` (reading A), before declaring the wall** — read
   `src/engine/worklist.ts` `enqueue` (dedup on template + target) and `schema/v0.md`'s
   `parameterizes` / `derivesFrom` comments (single id; "one-producer→one-consumer") to
   confirm the six wires had become one question and that no re-ask exists. *Finding:* the
   screen shows one question with no hint that six wires were folded into it.
3. **At T15 `r-see-song-recs` (reading B)** — consulted the answer-shape catalog's T15 line
   (free) for the #20 precedent that a later seat may form a second component over an
   already-bound requirement, and `wizard-flow.md` T15 for the "exactly one realizing
   component" line it contradicts. *Finding:* the two documents disagree, and the engine
   follows the catalog.
4. **At the last T20** — the co-spec for the follow list's place on the page; unsettled (gap
   2 above). Not a legibility finding.

## 7. Propagation drafted

`../appspec-wizard-trials/dq67-opt5/docs/proposed-flow-DQ-67-option-5.md` (committed on the
trial branch). It replaces, in `notes/wizard-flow.md`:

- **T11 — the *Species B* bullet** (trigger, prompt, response mode, mutation), adding what
  the edge carries for a collection producer and the one-producer-one-consumer consequence
  (one producing component per read).
- **T15 — the *Wire* bullet** (recognition widened past pure do-ui; same-answer producer).
- **T15 — the one-realizing-component sentence** under *Composite formation* ("exactly one"
  becomes "at least one").
- **T16 — one added line** under *Step 1 — served*: the caller-relative scope is not declared
  on the method.

Also needed if ratified: `schema/v0.md`'s `parameterizes` comment (input control *or*
caller-owned collection; what flows), the `methods[].served:"appview"` comment (a served
aggregation may be shown scoped client-side), an explicit one-consumer line beside
`parameterizes`; `decisions.md`'s DQ-46/47 "exactly one" line and DQ-62's wire entry; and
the T15/T11 lines of `docs/replay-authoring.md`. No new schema slot.

## 8. Honest assessment of this trial's limits

- **Nothing runs the emitted spec.** Whether a generator would read
  `c-follow-list-movie.parameterizes = c-movie-recs` as "filter by the whole follow list"
  rather than "filter by the clicked person" is the whole question of whether the option
  works, and this trial can only report that the schema's comment says the latter.
- **The engine's permissiveness did the work.** The option passed because the engine checks
  neither the wire's input kind nor the one-realizing-component rule nor the input-count on
  a read's method. A stricter engine — one that transcribed the prose as written — would have
  refused both readings at T15, and the trial would have been a wall there instead. The
  "no engine change" result is therefore weaker than it looks.
- **Reading A's wall is partly an artifact of the six-kind app.** A one-kind app would have
  wired its single read and emitted; the one-consumer limit shows only because decision 1
  made six parallel reads. Decision 10's non-honoring, by contrast, does not depend on scale.
- **No fixture, no replay test** was written for either reading, so nothing pins the
  behavior beyond the two session files.
- **Two co-spec gaps were answered by the least-inventive choice** (no drill-down on a
  recommendation; the follow list placed third and bound to the read only); a different
  choice would change the emitted document but not the findings above.
- **The propagation prose is unpolished** (phrasing TBD under OQ-flow-3) and was written by
  the same driver who took the readings; it states the option, not a case for it.
