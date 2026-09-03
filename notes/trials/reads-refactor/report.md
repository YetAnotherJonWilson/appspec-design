# Trial report — the reads refactor, implemented in the engine

Worktree: `appspec-wizard-trials/reads-refactor`, branch `trial/reads-refactor`, commit `bb456e3` ("trial: reads refactor") off engine main `84ed98a`. This is the implementation trial the 2026-09-01 ruling asked for (roadmap item F): the ratified target shape from `notes/reads-refactor.md`, built into the engine, checked against every fixture and replay, and probed with the one app the old schema provably could not describe. It is evidence for a go/no-go on landing, not a ruling.

## 1. Shape implemented

Everything the note marks ratified was built; nothing beyond it. Point by point, with the literal reading taken where the note left room:

1. **"Types stop carrying data topology; reads become declarations."** Built: the `topology` slot is deleted from the engine's `DataType`; a new top-level `reads[]` holds every read declaration.
2. **"Types keep shape and identity only."** Built: `fields`, `cardinality`, `source`/`lexicon`, `mergeIdentity`, `origin` all untouched.
3. **"Writes get no new construct."** Built: nothing was added on the write side; do-data requirements say everything, as before.
4. **"Every read declares returns / from / answeredBy."** Built: a `reads[]` entry carries `returns` (+ `input`/`scope` where authored), `from` (`"self"` is the unmarked default and is *never written* — a plain read of the user's own records produces **no entry at all**, which I took as the literal meaning of "plain reads stay as light as today"), and `answeredBy` (absent = the client; for network reads a contract, either `{contract:"declared", servedBy?}` — own deployment unless a DID names a fulfiller, runnable-default guarantee as before — or `{contract:"external", servedBy?, method?}` — someone else's API, only the call recorded). *Literal reading:* the note's external example shows `servedBy` + `method` filled; I made both **optional** on an external contract, because the mechanical translation of old `read-appview` fixtures has no values to put there (see §4). The alternative — requiring them — would have made the #5/#21 translations impossible without invention.
5. **"multi-writer-merge decomposes into from:{set} + mergeIdentity; the identity question's trigger becomes structural."** Built: T14 now fires for any type that is *written* (some do-data requirement carries it) and *read beyond self* (a reads entry with `from` set/network returns it, or a derivation-corpus entry names it beyond self). *Literal reading:* a **derived** read's `returns` does not count as "drawn from beyond self" — the derivation invents its output rather than fetching stored records — so #9's Media type does not trigger the question while its Rating type does. Alternative not tried: counting derived returns too.
6. **"derivesFrom entries carry their own from."** Built: the corpus is a list of `{dataTypeId, from}` pairs; `from` required on each entry.
7. **"The DQ-67/68 scope grammar transplants unchanged."** Built: the whole grammar, including the records-themselves form and its reference-typing rule, now rides network reads. One rule had to be re-based: the old "the scope's `in` collection must be one the caller owns" check read the topology enum (`single-writer`); the structural heir I implemented is *"refused when the type is never written by the app and some network read returns it"* — someone else's data, structurally. That re-basing is my construction, not the note's words.
8. **"The set grammar admits literal / configured / data-derived."** Built: `set: ["did:…"]` (non-empty), `set: "configured"`, and `set: {of: "input", field}` — the data-derived form requires the read to declare `input`, requires the input type to be modeled already (the DQ-60 no-forward-reference mirror), and follows exactly **one** declared field. Multi-hop paths are refused on purpose: DQ-71 is unruled, and admitting longer walks would prejudge it.

**Deferred (the note's own open items):** procedures — `methods[]` survives in the types holding only the never-exercised `ProcedureMethod`, and no template can author one anymore (the old T16 had a procedure arm; the new T16 authors reads only). Whether this is v1 or a v0 amendment was not decided by building; the trial simply changed the engine's transcription in place. Slot names chosen by the trial (the note left them open): the array is `reads[]`; the rename target for `methodIds` is **`readIds`** (on both requirements and component bindings); the revisit-method user event became **revisit-read**.

## 2. Change made

59 files, +2,185 / −754 (`git diff --stat` on the branch; the biggest single pieces: `src/types/appspec.ts` ±187, `src/templates/t16-read-declaration.ts` +215 new, `src/templates/t13-read-set.ts` +102 new, `src/engine/engine.test.ts` ±149, the composer session +881, `docs/proposed-flow-reads-refactor.md` +158).

**Mechanism in plain English.** The question "who writes this data?" — asked once per data type while modeling it — is gone. In its place, every *read* answers "whose records does this show?" at the end of its attach loop (the same seat where the old direct/aggregated/derived follow-up sat, so a read costs no extra question unless it is shared): *just this user's own* writes nothing at all; *a set of people* routes a new T13 that asks which of the three set forms and mints the read declaration; *everyone on the network* or *worked out from other data* routes the rewritten T16, which asks who answers the read (a contract this spec declares, or someone else's API) and mints the declaration. The merge-identity question (T14) stopped listening for an enum value and now watches the graph: the moment a type the app writes is first read beyond the user's own repo, it fires — usually immediately after the read declaration that crossed the line. Emission likewise swapped its "every type has a topology" completeness check for "every written-and-shared type has a merge identity".

**Ripple list — everything touched beyond what the note's map names:**

- **T6's follow-up answer** (`readServing` → `readFrom` with four values) — the map names T13/T14/T16; the routing answer lives on T6, so it changed too.
- **T8** no longer queues T13 — the modeling sub-flow is one seat shorter (T9 → T17 instead of T9 → T13 → T17), which re-sequenced *every* replay with a new type, not only the shared ones.
- **Worklist invariant 3** ("T13 before T9-enum's second beat") is dead — its premise (tombstones gated on topology) no longer exists. Removed, with the header comment updated; two worklist tests rewritten.
- **T9-enum's tombstone gate** re-based from the enum value to the structural condition *at answer time*. This exposes a genuine flow gap (see §5): the old flow knew merge-ness while modeling; the new flow learns it only at the first shared read, so an enum authored before that moment cannot take a tombstone and no late door exists. #2 survives only because its status enum happens to ride a revisit event after the shared reads.
- **T13 left the data-modeling "family"** (the invariant-5 floor) — it is a read question now, T16's peer; **T14 stays family**, which is what makes it cut ahead of pending attach-loop re-offers when it fires mid-round (visible in #6).
- **T17/T18/T10/T15** — comment-level or one-line touches (T18's minted type no longer sets `topology:"single-writer"`; T15's copy rule renames).
- **Engine:** a `T6→T13` explicit route; T13 added to the sweep-exempt set; `revisitMethod` → `revisitRead`; emission includes `reads[]`; the holes check.
- **Replay harness and driver:** the structural-compare sorts `reads[]` and `readIds`; the CLI's status counts reads; the event rename.
- **Worktree docs** (`replay-authoring.md` § answer shapes, dispatch rules; `driving.md` event list) — updated so the composer drive could be answered from the documented surface rather than from my head.

## 3. Typecheck / tests

`npm run typecheck`: clean. `npm test`: **171/171 passing, 24 files** — all 18 fixture replays, the engine/worklist/catalog/driver unit tests, and the harness tests.

No test fails in the final state. What *had* to change to get there, and why — every one an "expectations encode the old shape" case, none a behavioral break:

- **15 replays** (01, 02, 03, 05, 06, 08, 09, 10, 14, 15, 16, 17, 18, 20, 21): the per-type T13 step deleted (the family sequence shortened) — pure deletion sufficed for all self-only apps; `readServing` renamed to `readFrom` with the value map direct→self, aggregated→network, derived→derived.
- **replay-02**: the two T14 steps moved from the modeling rounds to the read rounds and two T13 set-question steps appeared — the decomposition's re-sequencing, predicted by the dispatch rules and confirmed by the harness on the first run.
- **replay-05/21**: the old "direct read of a read-appview type" became `readFrom:"network"` plus a new T16 step recording the external contract.
- **replay-06/09**: T16 answers reshaped to the new payload; **new T14 steps appeared** for Review, Place, and Rating (per-record) — questions the old flow never asked these apps (see §5).
- **replay-06**: `revisit-method` → `revisit-read`.
- **2 worklist unit tests** rewritten (retired invariant 3; the family-interior test now uses T14).
- One transient failure during the work was my own typo (a description string edited in the replay but not the fixture), fixed by keeping user prose verbatim.

## 4. Re-drive — fixture re-expression and the composer probe

### 4a. The fixtures, mechanically re-expressed

One documented rule per old form; every fixture re-emits identically (under the structural compare) from its re-expressed replay:

| Old form | Rule applied | Fixtures |
|---|---|---|
| `topology:"single-writer"` | delete the line; nothing else | all 15 that had it |
| `topology:"multi-writer-merge"` | delete; mint one reads node per read of the type, `from:{set:"configured"}`; `readIds` edges on requirement and component; `mergeIdentity` stays | #2 (both types) |
| `topology:"read-appview"`, genuinely external | delete; mint a reads node `from:"network"`, `answeredBy:{contract:"external"}`; edges | #5, #21 |
| `topology:"read-appview"`, records actually the user's own | delete; nothing minted — an honest self read (the note's own #9 correction, applied as documented there) | #9's Follow |
| `served:"appview"` method | becomes a reads node: `from:"network"`, `answeredBy:{contract:"declared"}`; `kind`/`served` dropped; id/name/description/input/returns kept | #6 (×2), #9 (×1) |
| `served:"computed"` + `servedBy` | becomes `derived:true` + per-entry-from `derivesFrom` + `answeredBy:{contract:"declared", servedBy}` | #9 (×1) |
| `methodIds` | renamed `readIds` | #6, #9 |
| new structural T14 answers | `mergeIdentity:"per-record"` added where the new trigger fires and the note's point-5 parenthetical supplies the answer ("each record distinct") | #6 Review + Place, #9 Rating |

**What a rule could not translate — findings, not inventions:**

- **#2's roster.** The old spec never says who the merge set is ("two known users" is prose). The faithful minimum is `set:"configured"` — the members arrive at deploy. The gap the note predicted is now a visible slot instead of silence; a literal DID list or data-derived membership would each have added information the document never carried.
- **#5/#21's service.** Old `read-appview` never said *whose* appview or *which* method. The external contract's `servedBy`/`method` slots exist but translation leaves them empty. Same pattern: the new shape has a home for the answer; the old documents do not contain it.
- **Minted ids.** Reads minted for formerly-direct shared reads needed ids the old documents lack; rule: `read-` + the requirement id (#2's `read-r3`/`read-r4`), `read-posts` for #5/#21. Translated methods keep their `m-*` ids.

### 4b. The Bluesky composer probe

Session: `sessions/trial-composer.json` (worktree); emitted document `sessions/trial-composer.appspec.json`. 23 answers, one user event (`request-generation`), zero rejected answers, **no wall — outcome: emitted.**

**The success criterion is met.** The emitted document holds exactly the shape v0 provably cannot express: **one** Post type (`source:"existing-lexicon"`, `app.bsky.feed.post`), written by a do-data requirement (the compose form, into the user's own repo — no construct needed) *and* read by a declared network read:

```jsonc
{ "id": "read-timeline",
  "returns": { "dataTypeId": "dt-post", "list": true },
  "from": "network",
  "answeredBy": { "contract": "external",
                  "servedBy": "did:web:api.bsky.app",
                  "method": "app.bsky.feed.getTimeline" } }
```

No type split, no fake owned method, no runnable-default obligation on a query only Bluesky can answer. The write/read overlap a generator needs for read-after-write freshness is visible as the shared `dt-post` between `r1.dataTypeIds` and `read-timeline.returns`.

**The one surprise (the drive's main finding):** after the external timeline read was declared, **T14 fired for Post** — the structural condition (written + read beyond self) is blind to *who answers* the read. The wizard asked whether two users should be able to "collaborate on the same post — see each other's via merge, update each other's". The intent settles the answer (each author's posts are their own): *no*, and the engine stamped `mergeIdentity:"per-record"` onto a foreign lexicon type. Nothing merges client-side anywhere in this app — the AppView answers the read — so the question is arguably moot for external contracts, and writing merge machinery onto someone else's lexicon is at least cosmetically wrong. The propagation draft flags a candidate refinement (exempt reads whose contract is external); the ruling is not mine to make.

**Intent gaps hit (noted, not invented; none blocked the drive):** the thought experiment says nothing about screens (I placed both components on one home view — the minimal reading), archetype (both halves named with equal weight → `mixed`), or which lexicon fields the compose form projects (I took `text` + `createdAt`, the lexicon's required fields per the #5 precedent). The AppView's DID and method name came from the note's own target-shape example, so they are the note's values, not mine.

## 5. What a real builder would see

- **Modeling a type gets one question shorter.** "Who writes this data?" is gone; a new type runs name → fields → origin. For the single-user apps (most of the slate) literally nothing else changes — no reads section appears in their documents at all.
- **Every read now ends its attach loop with "whose records does this show — just this user's own, a set of people you can list, everyone on the network, or something worked out from other data?"** Same seat as the old "read straight / gathered across everyone / worked out" question, and it reads *better*: it asks about the product ("whose records") instead of the mechanism ("how served"). A builder who knows nothing of the flow can answer it.
- **The sharing question moves.** In the shared grocery list, the old flow asked about sharing while the builder was still describing "add an item" (round 1, on the type); the new flow asks when the builder describes *seeing the shared list* (rounds 3–4, on the read) — and the collaborate question plus the reserved `id` field now appear two rounds after the type was modeled. Arguably more natural (sharing is about who sees what), but a builder who expects a type to be "finished" after modeling will watch it gain a field later.
- **A new question fires for aggregated types.** Reviews-board and media-ratings builders now get asked whether two users can "collaborate on the same Review/Place/Rating". The answer is an easy *no*, but it is a beat per shared type the old flow never spent — and on the composer it fires even though nothing in the app merges (the §4b finding). That is the legibility cost of the structural trigger's bluntness.
- **The set question is genuinely new and reads well:** "specific people I'll name / decided at setup / the app manages membership itself" — three product postures a builder can tell apart without knowing any schema.
- **A tombstone trap exists.** A builder who authors a lifecycle enum *before* declaring any shared read is never offered the merge-wins removal value, and there is no door back to it. No committed example hits this; a real builder could.

## 6. Consultations

The trialist and the driver were the same agent, so the drive is **not** blind — I had implemented the templates being asked minutes earlier. Expressiveness evidence (§4b's emitted shape) is unaffected; treat the legibility observations in §5 as an informed reading of the prompts, not as evidence an ordinary builder would sail through. Formally logged consultations beyond `docs/driving.md` + the answer-shape catalog: `notes/reads-refactor.md` (the intent source for the probe and the spec for the whole trial; the AppView DID/method values were taken from its target-shape example); engine and template sources throughout (as implementer, unavoidably); fixture #5's projection annotations for the post lexicon's required fields at the compose form's T12.

## 7. Propagation drafted

`docs/proposed-flow-reads-refactor.md` (worktree) — paste-ready replacement prose for the design repo's `notes/wizard-flow.md`: the T6 follow-up clause, T13 / T14 / T16 rewritten whole, plus the consequential edits (T8, T9-enum, the worklist's two-layers section, T18, emission completeness, vocabulary sweep). If the trial is accepted, the following would also need to move:

- **`schema/v0.md`** — delete `topology`; add the `reads[]` construct (Read / ReadFrom / ReadSet / AnsweredBy / per-entry-from derivesFrom, per `src/types/appspec.ts` on the branch); re-state `mergeIdentity`'s requiredness structurally; rename `methodIds` → `readIds`; shrink `methods[]` to the procedure door; move the DQ-67/68 scope onto reads. Whether that is a v0 amendment or a v1 is still the open sequencing question the note names.
- **`notes/decisions.md`** — the 2026-09-01 entry's "To apply" checklist; also worth recording: the trial-chosen slot names (`reads[]`, `readIds`, revisit-read), the external contract's `servedBy`/`method` being optional, the derived-returns-don't-trigger-T14 reading, and the two flagged trigger questions (external-contract exemption for T14; the tombstone late-door gap).
- **`notes/coverage-matrix.md`** — the topology axis vocabulary (named by the note's map; untouched by this trial, which owns only the engine worktree).
- **Fixtures/replays in the design repo's orbit** — the worktree's translations are the worked set to copy or re-derive.

## 8. Honest assessment of this trial's limits

- **DQ-71's unruled parts are untested.** The data-derived set form (`{of:"input", field}`) is implemented and validated, but **no session exercises it** — no fixture has invite-based membership, and the composer doesn't need it. The three-form T13 question has never been asked end-to-end with the third arm chosen; #2's successor example is where that happens.
- **Scopes on the new shape are untested in session.** The DQ-67/68 grammar transplants and its unit tests pass re-based, but #22/#24 exist only as session files, not replays, so no full session declared a scoped network read under the new template. Likewise scope-on-an-external-contract is *permitted* by the trial code (the note says "transplants onto network reads", unqualified) but never exercised — and it is semantically dubious (someone else's API won't honor this spec's scope).
- **Procedures were amputated, not resolved.** The old T16 could author a procedure (on faith, never exercised); the new one cannot. The type survives; the authoring door is closed until the note's open procedures question is settled.
- **The set-roster forms beyond "configured" never appear in any document.** Literal DID lists are validated but unexercised; "configured" carries all of #2.
- **The driver was the implementer.** Legibility findings are informed guesses; a driven run by someone who hasn't read the templates is the real test of the new prompts.
- **Coverage-matrix vocabulary, sessions 22/24/25, and the design repo's own docs** were out of scope (worktree-only); the 22/24 session files in the worktree still carry old-shape answers and would fail if replayed — they are historical records, not tests, and were left untouched.
- **The old→new translation was one-directional.** Nothing checks that no information was *lost* beyond inspection; the two known information gaps ran the other way (the new shape has slots the old documents cannot fill).
