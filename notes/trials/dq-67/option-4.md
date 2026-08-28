# DQ-67 trial — option 4: "the description carries it"

Trial worktree: `../appspec-wizard-trials/dq67-opt4` (branch `trial/dq67-opt4`, commit
`72ec6d3` on base `4e7d013`, which already holds the DQ-66 engine changes). Run 2026-08-27.

**The story from scratch.** "If you like…" (example #22) is a social recommendation catalog.
Anyone can add movies, songs, albums, musicians, books, and authors to shared catalogs, and
anyone can publish a recommendation — "if you like this movie, you might also like that one",
with an optional note. Every recommendation lives as a public record in its author's own
repo. The app's one deliberate twist is the **reading lens**: on a movie's page you see only
the recommendations written by **people you follow** (your own Follow records in this app),
and there is no "everyone's recommendations" view at all. The wizard walled at the **method
question** — the step where the builder describes the server-side query that gathers records
across everyone's repos — because none of that question's slots can say "keep only records by
people the caller follows". Option 4 says: put that sentence in the method's free-text
`description` and change nothing else.

## 1. Option tried

The entry, verbatim:

> 4. **The description carries it** (the option-3 trial's reading): `served:"appview"`,
>    `input` the movie, and the free-text description says "only recommendations by people
>    the caller follows". Search and filter inside a catalog list were already treated as
>    implementation detail beneath the spec's altitude in round 1; this extends that stance
>    to the follows filter. No schema change; the run continues at once. *Costs:* the app's
>    defining lens is invisible to anything that reads the graph — nothing checks it, nothing
>    generates it, and a spec reader sees six ordinary "get recommendations" aggregations.
>    Three of the four DQ-66 trial drivers declined this reading as dishonest to the co-spec's
>    decision 3 ("the only lens").

**Literal reading taken.** Each of the six recommendation reads gets a *new* query method
with `served:"appview"` (the aggregation marker), `returns` the kind's recommendation type as
a list, `input` the kind's thing type (the movie whose page is open), no `derivesFrom`, no
`servedBy`, and a `description` that contains the option's phrase "only recommendations by
people the caller follows" **plus** the precise rule the co-spec's decisions 8–10 fix: author
= repo owner, matched against the caller's own `Follow.person` values, direct follows only, as
the collection stands at call time, and "this is the only way recommendations are ever read".
Nothing in the engine, templates, schema, or tests was changed.

**Alternatives not tried.**
- The *minimal* description — the bare phrase "only recommendations by people the caller
  follows" and nothing more. I chose the fuller sentence because the option says the
  description "carries" the lens, and the lens as agreed has three parts (decisions 8–10);
  a bare phrase would drop two of them. The engine would have accepted either — it never
  reads the text.
- Writing the lens into the *requirement* or *component* descriptions instead of (or as well
  as) the method's. As it happens they already carry it in prose from the original run ("…
  written by people I follow — gathered across everyone's repos, shown only from my follows"),
  so the emitted document says it in three places, all free text.
- One shared method for all six kinds. Not possible without a schema change (`returns` names
  one type), and the option does not propose it.

## 2. Change made

`git diff --stat 4e7d013..72ec6d3` on the trial branch:

```
 docs/proposed-flow-DQ-67-option-4.md |    61 +
 sessions/drive-trial-round4.py       |    72 +
 sessions/replay-trial.py             |    48 +
 sessions/trial-22.appspec.json       |  1467 +
 sessions/trial-22.json               | 12474 +
 5 files changed, 14122 insertions(+)
```

**Mechanism, in plain English.** There is no engine change — that is the option. The two
Python files are the driving harness (the transcript replayer with the check-the-floor-first
discipline, and the round-4 continuation); the two session files are the re-driven session and
its emitted AppSpec; the docs file is the propagation draft (section 7). Zero lines under
`src/`.

**Ripple list.** None. No rule, template, invariant, or gate item had to be touched. That is
itself the finding: the flow as it stands accepts the description reading without noticing it
— see section 5.

## 3. Typecheck / tests

- `npm run typecheck`: clean.
- `npm test`: 24 files, **168 passed, 0 failed** — identical to the baseline, as expected with
  no source change. No replay's expectations encode a rule this option changes, because the
  option changes no rule.

## 4. Re-drive

**Outcome: `emitted`.** Session file (worktree):
`../appspec-wizard-trials/dq67-opt4/sessions/trial-22.json` — 317 transcript entries: 313
questions, 4 user events, **0 rejected payloads**, no wall. Emitted document:
`../appspec-wizard-trials/dq67-opt4/sessions/trial-22.appspec.json` — 4 answers, 28
requirements, 13 data types, **12 methods**, 28 components, 13 views.

**Replay.** The original transcript's 270 questions and 3 events (steps 1–273) replayed into
the fresh session with the floor matching at every step; the floor at step 274 was the
original wall's question, verbatim (T16, target `r-see-movie-recs`, the same ten choices).

**Rounds and pressure points reached.** Everything the original run reached, plus the whole
of round 4's tail and emission:

- Six method questions (T16), one per kind — answered under the option; all six accepted
  without comment.
- The intake re-offer's "that's everything" exit; six grouping answers (T15), each forming a
  recommendations **list** and an add-recommendation **form** for its kind; twelve realization
  answers (T12: `list` / `form`).
- Six drill-down questions (T11) on the new recommendation lists — **declined** (co-spec gap,
  below).
- Twelve placement answers (T20): eleven deferred, the last placing each kind's list, form, and
  the menu on that kind's existing detail page (`v-movie-detail` = `[c-movie-recs,
  c-add-movie-rec, c-nav]`, and so on). No new page was added, so the menu question (T10) did
  **not** re-fire — correct under DQ-66.
- Quiescent, `readyToFinish: true`, `holes: []`. `request-generation` surfaced **no gate
  items** (no unbound requirement, no unplaced component, no unreachable view). `finish`
  emitted.

Pressure point 1 (the follows lens) is where the option was applied; pressure points 2–4
were already behind the wall and are unchanged. Nothing beyond emission remained.

**Co-spec gaps hit (one).** The drill-down question on each recommendations list — "when
someone selects a recommendation, what happens?" — is not settled by the co-spec, which
describes opening a *thing's* page from a catalog but says nothing about tapping a
recommendation (plausibly it should open the recommended thing's page — `youMightLike` is a
reference to a same-kind thing whose detail page exists — but that is a product decision).
Answered "nothing" (`open: false`, ledger-only) rather than inventing it. Six times, one per
kind. Not a wall; the round proceeded.

**The six new method entries, verbatim from the emitted document** (the six catalog methods
from round 1 — `getMovies` … `getAuthors` — are unchanged and omitted here):

```json
{
  "id": "m-get-movie-recs",
  "name": "getMovieRecommendations",
  "description": "Aggregate every user's Movie recommendation records for the given movie (ifYouLike = the input movie), across everyone's repos, and return only recommendations by people the caller follows: keep a record only if its author (the owner of the repo it lives in) is the person named by one of the caller's own Follow records (Follow.person) — direct follows only, as the caller's Follow collection stands at call time. This follows lens is the only way recommendations are ever read; there is no everyone's-recommendations read. Records are returned as their authors wrote them (nothing is derived).",
  "served": "appview",
  "kind": "query",
  "returns": { "dataTypeId": "dt-movie-rec", "list": true },
  "input": { "dataTypeId": "dt-movie" }
}
{
  "id": "m-get-song-recs",
  "name": "getSongRecommendations",
  "description": "Aggregate every user's Song recommendation records for the given song (ifYouLike = the input song), across everyone's repos, and return only recommendations by people the caller follows: keep a record only if its author (the owner of the repo it lives in) is the person named by one of the caller's own Follow records (Follow.person) — direct follows only, as the caller's Follow collection stands at call time. This follows lens is the only way recommendations are ever read; there is no everyone's-recommendations read. Records are returned as their authors wrote them (nothing is derived).",
  "served": "appview",
  "kind": "query",
  "returns": { "dataTypeId": "dt-song-rec", "list": true },
  "input": { "dataTypeId": "dt-song" }
}
{
  "id": "m-get-album-recs",
  "name": "getAlbumRecommendations",
  "description": "Aggregate every user's Album recommendation records for the given album (ifYouLike = the input album), across everyone's repos, and return only recommendations by people the caller follows: keep a record only if its author (the owner of the repo it lives in) is the person named by one of the caller's own Follow records (Follow.person) — direct follows only, as the caller's Follow collection stands at call time. This follows lens is the only way recommendations are ever read; there is no everyone's-recommendations read. Records are returned as their authors wrote them (nothing is derived).",
  "served": "appview",
  "kind": "query",
  "returns": { "dataTypeId": "dt-album-rec", "list": true },
  "input": { "dataTypeId": "dt-album" }
}
{
  "id": "m-get-musician-recs",
  "name": "getMusicianRecommendations",
  "description": "Aggregate every user's Musician recommendation records for the given musician (ifYouLike = the input musician), across everyone's repos, and return only recommendations by people the caller follows: keep a record only if its author (the owner of the repo it lives in) is the person named by one of the caller's own Follow records (Follow.person) — direct follows only, as the caller's Follow collection stands at call time. This follows lens is the only way recommendations are ever read; there is no everyone's-recommendations read. Records are returned as their authors wrote them (nothing is derived).",
  "served": "appview",
  "kind": "query",
  "returns": { "dataTypeId": "dt-musician-rec", "list": true },
  "input": { "dataTypeId": "dt-musician" }
}
{
  "id": "m-get-book-recs",
  "name": "getBookRecommendations",
  "description": "Aggregate every user's Book recommendation records for the given book (ifYouLike = the input book), across everyone's repos, and return only recommendations by people the caller follows: keep a record only if its author (the owner of the repo it lives in) is the person named by one of the caller's own Follow records (Follow.person) — direct follows only, as the caller's Follow collection stands at call time. This follows lens is the only way recommendations are ever read; there is no everyone's-recommendations read. Records are returned as their authors wrote them (nothing is derived).",
  "served": "appview",
  "kind": "query",
  "returns": { "dataTypeId": "dt-book-rec", "list": true },
  "input": { "dataTypeId": "dt-book" }
}
{
  "id": "m-get-author-recs",
  "name": "getAuthorRecommendations",
  "description": "Aggregate every user's Author recommendation records for the given author (ifYouLike = the input author), across everyone's repos, and return only recommendations by people the caller follows: keep a record only if its author (the owner of the repo it lives in) is the person named by one of the caller's own Follow records (Follow.person) — direct follows only, as the caller's Follow collection stands at call time. This follows lens is the only way recommendations are ever read; there is no everyone's-recommendations read. Records are returned as their authors wrote them (nothing is derived).",
  "served": "appview",
  "kind": "query",
  "returns": { "dataTypeId": "dt-author-rec", "list": true },
  "input": { "dataTypeId": "dt-author" }
}
```

**What the document says, and does not say — the reading a spec reader or generator gets.**

*Structurally* (every slot except free text), each recommendation read is: a `list`
component bound to a requirement and to a method; the method is an aggregation
(`served:"appview"`) that takes one thing (`input`) and returns that kind's recommendation
records (`returns`). That is exactly the shape of example #6's `getReviewsForPlace` — "all
reviews of a given place, across everyone". A reader of the graph alone would conclude the
app shows **every** recommendation for a movie. The Follow type (`dt-follow`) is referenced
from the document in exactly eight places, all on the follows page: the four follow
requirements' `dataTypeIds`, the type's own `id`, and the three follows-page components'
bindings. **No edge, slot, or id connects any recommendation read, method, or component to
`dt-follow`.** Checked mechanically: a walk over the emitted JSON finds `dt-follow` nowhere
under `methods[]` except inside the description strings.

*In prose*, the lens is stated three times per kind: in the requirement's `description`
("… written by people I follow — gathered across everyone's repos, shown only from my
follows"), the component's `name` ("… written by people I follow"), and the method's
`description` (above, which also names the record property and the caller collection). It is
also in `app.description`. A human reading the whole file would not miss it. A generator that
reads only typed slots would build six "get all recommendations for X" endpoints and be
faithful to every declared slot while shipping a different product; a generator that feeds
the description to a model or a programmer as the endpoint's brief has, in the fuller wording
chosen here, everything it needs (which property, which collection, one hop, at call time).
Under the *minimal* wording the option quotes, it would have the intent but not the rule.

**Does anything in the engine notice the lens at all?** No. Checked in the source:
`served`, `derivesFrom`, and `description` are written by T16 and read by nothing else in
`src/engine` or `src/templates` (the only other mentions are comments); the worklist's seven
invariants dispatch on template ids alone; the generation gate (T19) checks unbound
requirements, unplaced components, and unreachable views; `holes()` checks app metadata,
cardinality, and topology. The emitted document's axis reading is the same as if the lens did
not exist: `served:"appview"` ticks the aggregation axis for all twelve methods, and nothing
distinguishes a scoped aggregation from a full one.

## 5. What a real builder would see

At the screen, **nothing changes under this option**: no question re-fires, no new event, no
question moves. The builder reaches the method question exactly as the original run did,
reads "how it is served (an aggregation across everyone, or a derivation)", picks
"aggregation", names the movie as the parameter, and — if it occurs to them — types "only
from people I follow" into the description box. The session then runs to emission with no
further mention of follows: the grouping, realization, drill-down, and placement questions
are the ordinary ones, and the gate reports a clean graph.

Whether a builder who knew nothing of the flow would understand it: they would find the
question **easy** and the outcome **misleading**. Easy, because "aggregation + description"
is the path of least resistance — the original run record already predicted a real builder
"would most likely pick aggregation and type the restriction into the free-text box". Misleading,
because nothing on the screen tells them the description is the *only* place the lens now
lives, that no later question will ask about it, and that the generated app's "recommendations
for this movie" endpoint is under no obligation to honor it. The word "across everyone" in the
prompt is the opposite of what they mean, and nothing lets them qualify it except prose. The
propagation draft (section 7) adds a sentence to the prompt saying where the scope goes; even
with it, the builder is trusting text they cannot see checked.

Two smaller legibility notes from the tail of the run, not specific to the option: (1) the
drill-down question on a recommendations list ("when someone selects an item in this list,
what happens?") gives no hint that the recommended thing already has a page it could open —
a builder would likely want that link and has to know the view's id to make it; (2) placing the
recommendation components on the detail pages required re-supplying each detail page's full
`componentIds` including the already-placed menu — a builder who listed only the two new
components would silently drop the menu from those six pages.

## 6. Consultations

Free and unlogged: `docs/driving.md`, the answer-shape catalog (`docs/replay-authoring.md`
§ *Answer shapes*), the original session file, and `sessions/drive.sh`.

Logged (all **before** the session — preparation the brief's method step 1 instructs, none
floor-driven; a real builder would do none of it):

0. `notes/decisions-queue.md` (the DQ-67 entry) and `examples/apps/22-if-you-like.md` (co-spec
   and both run records) — the option and the intent being expressed.
1. `notes/wizard-flow.md` § T16 and `schema/v0.md` › `methods[]` — to confirm what `served`,
   `input`, `derivesFrom`, and `description` mean and that the option's shape (appview + input
   + prose) violates no stated rule. **Legibility finding:** the T16 prompt names none of the
   slots, so a builder cannot learn from the screen that `description` exists as a slot at
   all, let alone that it is where the option puts the lens.
2. `src/engine/worklist.ts` (header), `src/engine/engine.ts` (explicit routes, sync, holes),
   `src/templates/t16-method.ts`, `t11-parameterizes.ts`, `t19-generation-gate.ts`,
   `t20-views.ts`, `t15-group.ts` — to answer the brief's question "does anything in the engine
   notice the lens" (section 4) and to know what T16's `input` would queue (it consumes a
   drill-down hit only if a list already exists, so nothing at that moment). Not needed to
   answer any question on the floor.
3. `src/engine/replay-06.test.ts` — #6's `getReviewsForPlace` as the nearest precedent for an
   appview method with an `input`, to check the answer shape before authoring six of them.

No consultation happened *during* the session; every floor was answered from the co-spec, the
original transcript, and the catalog.

## 7. Propagation drafted

`../appspec-wizard-trials/dq67-opt4/docs/proposed-flow-DQ-67-option-4.md`.

It replaces two bullets of `notes/wizard-flow.md` § **T16 — Author an appview-aggregation or
computed-derivation query method** › *Step 1 — declare the method*: the **description** bullet
(now "the home of a read's scope": a caller-relative restriction on an aggregation is stated
in words, naming the record property and the caller collection; the only place it lives;
read by nothing) and the **served** bullet (an aggregation returns existing records as
written, "all of them or a described subset"; the line becomes "aggregation collects/merges —
possibly fewer records, never new ones; computation derives"; `derivesFrom` stays paired with
`computed`). It also proposes one sentence appended to the T16 prompt so the screen says where
the scope goes. No other template section changes.

Beyond the flow doc, the option would need: a comment on `schema/v0.md`'s
`methods[].description?` and one clause on the `served:"appview"` line; the ruling entry in
`notes/decisions.md` carrying the accepted cost; and one clause in `docs/replay-authoring.md`'s
T16 answer shape. No change to any `src/` file.

## 8. Honest assessment of this trial's limits

- **It tests acceptance, not fidelity.** The engine accepted the option because it reads
  none of the fields the option relies on; emission proves the flow lets the sentence through,
  not that anything downstream would act on it. There is no generator yet, so "nothing
  generates it" remains a prediction, not an observation.
- **The description was written by a driver who had read the co-spec's decisions 8–10.** A
  real builder's sentence would be shorter and vaguer (the option's own quoted phrase); this
  trial did not measure how much of the lens survives a casual description.
- **One app, one lens shape.** Author-in-caller's-collection is the only caller-relative scope
  exercised; "not from people I block" or "only from the last week" were not driven, so the
  trial says nothing about whether prose scales to several stacked scopes on one method.
- **Coverage/axis effects were checked by reading source, not by a coverage tool** — the
  wizard repo has no axis-coverage computation to run; the claim that the twelve methods read
  identically on the aggregation axis rests on `served` being the only axis-bearing slot.
- **The drill-down decline is a co-spec gap, not a finding about the option**; a ruling that
  recommendations open the recommended thing's page would add six `parameterizes` edges and
  possibly change the placement round, and this trial did not exercise that.
- **The engine's silent acceptance cuts both ways.** Because nothing checks the description,
  the same session would have emitted with an empty description, or with one contradicting
  the requirement's — the trial cannot distinguish "the option works" from "the option is
  unobservable to the engine".
