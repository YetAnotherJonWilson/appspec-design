# DQ-67 trial — option 2: let `derivesFrom` ride on an `appview` method too

Worktree: `../appspec-wizard-trials/dq67-opt2`, branch `trial/dq67-opt2`, commit `2fdc4d1`
("trial: DQ-67 option 2") on top of base `4e7d013` (the DQ-66 engine changes). Trial run
2026-08-27. No recommendation and no ranking here — one option, what happened.

## 1. Option tried

The queue entry, verbatim:

> 2. **Let `derivesFrom` ride on an `appview` method too**, meaning "this aggregation also
> reads these caller-owned collections while filtering". Same `derivesFrom ["dt-follow"]` as
> #9, on a `served:"appview"` method. *Costs:* DQ-28 defined `derivesFrom` as a computed
> method's corpus and the schema comment says it pairs with `computed`; the line "aggregation
> collects, computation derives" blurs, and the slot would no longer say *what* the relation
> is (author-in-follows is implied, not stated) — a reader of the spec would have to guess how
> the follow list is used.

**The story from scratch.** The wizard has a question (the "method question", T16) where the
builder describes the server-side query that serves a read gathered across everyone's repos.
The query's answer form has a slot called `derivesFrom` — "which of the app's collections this
query reads over, beyond its one parameter". Until now that slot was only kept when the query
was declared a *derivation* (`served:"computed"` — something that computes new values, like
#9's collaborative-filtering recommender). For an *aggregation* (`served:"appview"` — collect
existing records and hand them back as written) the slot was silently dropped. Option 2 says:
keep the slot on aggregations too, and read it there as "the caller's own collections this
aggregation filters through". For #22 that lets the "recommendations for this movie, from
people I follow" query say `served:"appview"` (it is an aggregation) **and**
`derivesFrom:["dt-follow"]` (it filters through my Follow list).

**Literal reading taken.** Remove the one guard that dropped `derivesFrom` unless
`served:"computed"`; leave everything else about the slot as it is (a list of dataType ids,
static, no edge, no check that the ids exist or are owned). Update the type comments, the
question's prompt so a builder can see the slot exists for aggregations, and the answer-shape
catalog. Nothing declares *what relation* the filter uses (author-in-follows) — exactly the
cost the entry names — so that relation went into the method's free-text `description`.

**Alternatives not tried (readings of the same option).** (a) Validating that on an appview
method `derivesFrom` names only caller-owned single-writer collections (the entry's
"caller-owned" qualifier as a rule rather than a meaning) — not tried, since no validation
exists for the computed case either. (b) Leaving the prompt untouched (the purest "relax the
guard" change) — not tried, because a builder could then not learn the slot exists for an
aggregation from the screen; the prompt clause is the minimum the option needs to be
answerable without reading source. (c) Also putting `dt-movie-rec` into `derivesFrom` (the
whole corpus, #9-style) — not tried; the aggregated type is already `returns`.

## 2. Change made

`git diff --stat 4e7d013..2fdc4d1` on the branch:

```
 docs/proposed-flow-DQ-67-option-2.md |    94 +      (the propagation draft, §7)
 docs/replay-authoring.md             |     4 +-     (answer-shape catalog: T16 entry)
 sessions/drive-trial.sh              |    22 +      (harness: drive.sh + a floor printer)
 sessions/replay-trial-22.ts          |    49 +      (harness: replays the 273 answers)
 sessions/trial-22.appspec.json       |  1485 +      (the emitted AppSpec)
 sessions/trial-22.json               | 12528 +      (the session transcript)
 src/templates/t16-method.ts          |    15 +-     (THE change)
 src/types/appspec.ts                 |     6 +-     (comment only)
```

**Mechanism, in plain English.** In the method template's mutate step, the line that built
the new `methods[]` node kept `derivesFrom` only under the condition `served === "computed"`
(`src/templates/t16-method.ts`, old line 76). That condition is gone: if the answer carries
`derivesFrom`, the node carries it, whatever `served` says. The template's prompt gained one
sentence ("If it also reads over other collections — a derivation's corpus, or the caller's
own collections an aggregation filters through (e.g. only from people I follow) — name those
too.") and one note. The `T16NewAnswer.derivesFrom` and `MethodBase.derivesFrom` doc comments
now describe both readings. No engine, worklist, driver, or emission code changed — none of
them looked at the slot.

**Ripple list.** Rules or templates touched beyond the one the option names:

- **None in code.** The `computed`-only pairing lived in exactly one expression (T16's mutate)
  plus comments. No worklist invariant, engine validation, T19 gate item, driver check, or
  emission step references `derivesFrom` or the `served` pairing, so nothing else had to move.
- **Prose that carries the old rule and would have to change on ratification** (not edited in
  the design repo; drafted in §7): `notes/wizard-flow.md` T16's `derivesFrom` bullet ("only
  when `served:"computed"`"), its "served" bullet's line, and its "engine is implementation"
  bullet; `schema/v0.md`'s DQ-28 comment ("Pairs with `served:"computed"`"); DQ-28 itself in
  `decisions.md`. `docs/replay-authoring.md`'s T16 shape was updated in the worktree.
- **Not a ripple but worth knowing:** the `dataTypes[].origin.derivesFrom` slot (DQ-40, the
  write-side analog) is untouched and its "analog of methods[].derivesFrom" comment still
  holds under the widened meaning.

## 3. Typecheck / tests

- `npm run typecheck`: clean.
- `npm test`: **168 passed / 0 failed** (24 files) — identical to the baseline. No replay
  encoded the "drop `derivesFrom` on appview" rule: no fixture ever sent `derivesFrom` on an
  appview method, and #9's computed method is unaffected. So the tests neither confirm nor
  contradict the option; they only show nothing else depended on the guard.

## 4. Re-drive

**Outcome: `emitted`.** Session: `../appspec-wizard-trials/dq67-opt2/sessions/trial-22.json`
(317 transcript entries: 313 questions, 4 events, **0 rejected payloads**, no wall); emitted
document `sessions/trial-22.appspec.json` — 4 answers, 28 requirements, 13 data types,
**12 methods**, **28 components**, 13 views.

**Replay of the original.** The 273 answers of `sessions/22-if-you-like.json` (270 questions
+ 3 `new-line-of-thought` events) replayed with the floor checked before every one
(`sessions/replay-trial-22.ts` runs the same `runCli` code path as `npm run wizard`, one
file-backed step at a time, and aborts on a templateId/target mismatch). Every floor matched;
at step 273 the floor was the original wall's question — T16 on `r-see-movie-recs` — with the
document at the original's counts (4/28/13/6/16/13). The only presentational difference: the
prompt now carries the added clause.

**Past the wall (steps 274–317):**

- **T16 × 6** (steps 274–279): each recommendation read authored as a new query —
  `getMovieRecs` … `getAuthorRecs`, `served:"appview"`, `returns {dt-<kind>-rec, list}`,
  `input {dt-<kind>}` (the thing on the page), **`derivesFrom ["dt-follow"]`**, and a
  description stating the relation the slot does not: "keep only those whose author (the
  record's repo owner) appears in the caller's own Follow collection (Follow.person) — direct
  follows only, as they stand. The only reading lens." All six accepted; the emitted node for
  the movie one is exactly `served:"appview"` + `derivesFrom:["dt-follow"]` + `input` +
  `returns`. Bound to their reads (`methodIds`) and, once formed, to their list components'
  `bindings.methodIds`.
- **T2 re-offer** (280): `{done:true}` — the co-spec's four intents were all in.
- **T15 × 6** (281–286): per kind, two groups — `c-<kind>-recs` (the list, binding the read)
  and `c-add-<kind>-rec` (the form, binding the do-data). The six `r-add-*` T15s went stale as
  their requirements were bound, as in round 3.
- **T12 × 12** (287–298): `list` / `form`.
- **T11 × 6** (299–304): drill-down on each recommendations list — declined (`nothing`); see
  co-spec gaps.
- **T20 × 12** (305–316): eleven deferred, the twelfth placed `[c-<kind>-recs,
  c-add-<kind>-rec, c-nav]` on each of the six detail pages (order mirrors the catalog pages:
  list, form, menu). No page was added, so the menu question did not re-fire.
- Quiescent, `readyToFinish: true`, no holes. `request-generation` surfaced **no T19 items**
  (nothing unbound, unplaced, or unreachable). `finish` emitted.

**Pressure points reached versus not.** Pressure point 1 (the follows lens) is the one the
option addresses: passed with the method authored as above. Pressure points 2 (import origin)
and 3 (search inside a list) were already behind the wall and replayed unchanged. Nothing new
walled.

**Co-spec gaps hit.**

1. **What selecting a recommendation does** (T11 on each recs list, steps 299–304). The
   co-spec describes the recommendation list on a thing's page but never says a
   recommendation is clickable (e.g. opening the recommended thing's own page). Answered
   `nothing` — the non-inventing choice — so the round could proceed; the emitted lists have
   no drill-down. A user would probably expect to click through to "the thing you might
   like"; that is a product decision for the co-spec, not this trial.
2. **The relation itself is not in the vocabulary — by design of the option.** Nothing in the
   co-spec is missing here, but the reader of the emitted spec sees `derivesFrom:["dt-follow"]`
   and must take "author is in my Follow list" from the description. Recorded as the option's
   own cost, not a gap.

**Observation not tied to the option (pre-existing engine behavior, reported because it was
on the path):** T16 queues a T11 when the query has an `input` ("the parameter edge"), but no
such T11 ever reached the floor after the six method answers — the six T11s that did fire
(299–304) are the ordinary list-realization drill-down questions. The pending queue right
after the first T16 answer showed no T11 at all, so the engine's stale sweep appears to drop
it (the consuming component is not yet formed; the item is not route-justified). The emitted
spec still expresses the parameter path the round-1 way: each catalog list's drill-down
`parameterizes` its detail view, and the recs list on that view binds a method whose `input`
is that view's thing — the #6 shape. Whether a spec reader can connect the method's `input`
to the view parameter without a second edge is a question for the summarizer; it would be the
same under every option.

## 5. What a real builder would see

At the screen, the only thing that changes under this option is **one sentence in the method
question**: after "and its caller parameter if any", the prompt now says "If it also reads
over other collections — a derivation's corpus, or the caller's own collections an
aggregation filters through (e.g. only from people I follow) — name those too." No question
re-fires, no new event, nothing moves later. The six method questions, the component
grouping, realization, drill-down, and placement questions all look as they did for the six
catalogs in round 1.

Would a builder who knew nothing of the flow understand it? **Partly.** The sentence tells
them the app *can* say "only from people I follow" here and that the way to say it is to name
the Follow collection — that is the improvement over the wall, where nothing on screen
suggested the restriction was sayable at all. What the screen still cannot tell them: (a) the
choices list shows no per-slot fields (it never has — it lists prior methods, `new`, `query`,
`procedure`, and the served triple), so they still learn the slot's name and shape from the
answer-shape catalog, not the question; (b) naming the collection does not say *how* it is
used — the builder has to write "author is in my follows" into the description and trust that
the generator reads prose. A builder would likely find this natural ("it reads my follows")
but would have no way to know whether the filter is enforced or merely documented. And a spec
reader — the entry's own concern — sees `served:"appview", derivesFrom:["dt-follow"]` and has
to infer "filtered by follows" from the description; nothing distinguishes it from, say, "also
returns my own follows' records first".

One unrelated legibility note observed on the path: every T15 grouping question presented the
DQ-58 input/display wording ("Is <this input> part of <the thing it drives>, or its own
reusable piece…") even for a plain read + form pair with no input control; the answer-shape
catalog, not the prompt, is what made the groups answerable. Same as rounds 2–3, not this
option's doing.

## 6. Consultations

Free and unlogged: `docs/driving.md`, the answer-shape catalog in `docs/replay-authoring.md`,
the original session file, `sessions/drive.sh`, and the trial's own session file/document.

Logged:

0. **Before the session (grounding required by the trial brief, not floor-driven):** the DQ-67
   entry; the #22 co-spec and both run records; `notes/wizard-flow.md` § T16; the worklist
   header (`src/engine/worklist.ts`); `src/templates/t16-method.ts`; `src/types/appspec.ts`
   (MethodBase); `schema/v0.md`'s `methods[]` block (the DQ-28 comment); and a grep of the
   engine, driver, and tests for `derivesFrom`/`served` to find every place the pairing lived.
   Not a legibility finding — a trialist implementing the option must read the source. It does
   mean the trialist knew the slot's exact shape before the T16 floor, which a real builder
   would not.
1. **During the drive: none.** Every answer after step 273 came from the co-spec, the
   answer-shape catalog, and the original transcript's conventions (ids, view names, the
   list-form-menu page order). No engine or template source was read while a question was on
   the floor.

## 7. Propagation drafted

`../appspec-wizard-trials/dq67-opt2/docs/proposed-flow-DQ-67-option-2.md` — replacement prose
for `notes/wizard-flow.md` § T16: the heading's grounding tag, the **derivesFrom** bullet
(rewritten as one slot with two readings by species), one added sentence in the **served**
bullet, the prompt clause, and the "engine is implementation" bullet's corpus phrase. The
**Queues** bullet's "never for `derivesFrom` corpora" now covers both species unchanged.

**`schema/v0.md` — what would change (the DQ-28 definition of `methods[].derivesFrom`).**
Today's comment reads: "DATA CORPUS for a computed method (DQ-28, 2026-06-13). The dataType
ids a `served:"computed"` derivation reads OVER — distinct from `input` … Pairs with
`served:"computed"` (a derivation derives from its sources). Set by T16." Under option 2 it
would become, in substance: *data corpus the method reads over beyond `input`/`returns`; on a
`served:"computed"` derivation, the types it derives from (#9's `["dt-follow","dt-rating"]`);
on a `served:"appview"` aggregation, the caller-owned collections the aggregation filters
through while collecting existing records across repos (#22's `getMovieRecs` →
`["dt-follow"]`, with `input dt-movie`); names the collection only, not the relation; still a
pure static declaration with no `parameterizes` edge; does not change the A7 axis (only
`served:"appview"` ticks `topology:appview`, with or without `derivesFrom`).* The sentence
"Pairs with `served:"computed"`" is deleted. The full replacement text is in the proposed-flow
file's last section. `dataTypes[].origin.derivesFrom`'s comment needs no change.

**`decisions.md`:** a 2026-08-27 / DQ-67 entry amending DQ-28 (the slot's definition widened;
the computed pairing becomes one of two readings) and re-affirming DQ-21/DQ-26's line with the
clarification that filtering existing records through the caller's own collection stays on
the aggregation side.

## 8. Honest assessment of this trial's limits

- **It tests expressiveness, not enforcement.** The engine accepted the slot and emitted it;
  nothing in this repo generates or checks the filter, so whether a generator could act on
  `derivesFrom:["dt-follow"]` on an appview method — and how it would know the relation is
  author-in-`Follow.person` rather than something else — is untested and, under this option,
  untestable from the spec alone. The relation lives only in prose.
- **The guard was the whole rule.** Because no test, invariant, or gate ever referenced the
  pairing, "168 pass" says nothing about whether the widened meaning is coherent — only that
  nothing else leaned on the old one. A fixture asserting the emitted shape (an appview method
  with `derivesFrom`) does not exist; this session's `trial-22.appspec.json` is the first
  document with one.
- **One app, one relation.** "Author ∈ my follows" is the friendliest case: one caller-owned
  collection, one obvious relation. The entry's worry — "not from people I block", "only in
  one of my lists", two collections at once — was not exercised; with two ids in `derivesFrom`
  the slot would say even less about how each is used.
- **The trialist read the source before driving.** The T16 answer was written with full
  knowledge of the slot's shape, so the legibility reading in §5 is an inference from the
  prompt text, not an observation of a naive builder.
- **The driver's own two invalid-JSON payloads** (shell quoting at steps 275 and 316, refused
  by the CLI before the engine saw them, not in the transcript) are harness noise, not
  findings.
- **Co-spec gap 1 (clickable recommendations) was answered with the conservative decline**;
  a different product answer would add six drill-downs and possibly views, which could change
  the menu re-fire path and the gate — not explored.
