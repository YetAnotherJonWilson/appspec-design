# DQ-66 trial — option 4: forward references in nav answers

Worktree `../appspec-wizard-trials/dq66-opt4`, branch `trial/dq66-opt4`, commit `a5a1669`
("trial: DQ-66 option 4"). Evidence for the ruling, not a ruling.

## 1. Option tried

The queue entry, verbatim:

> 4. **Sanction forward references in nav answers:** allow the menu to name view ids the
> defer-placement pass will mint later (validated at emission, not at answer time). Cost:
> breaks the "every domain value is a VIEW REFERENCE, never free text" invariant
> mid-session; the late-reference precedents (DQ-52/DQ-60) chose explicit doors over
> forward promises, so this would reverse that stance.

**The story, from scratch.** The navigation question ("here's a menu linking all your
pages — keep, change, or remove?") is asked as soon as the app has two or more pages. In
app #22, the first pages to exist were the six *detail* pages (one per catalog: the page
you land on when you click a movie, a song, …), created the moment the builder said
"clicking an item opens its page". The six *catalog* pages themselves — the ones a menu
should actually link — are only created at the very end of the round, in the placement
step ("which page does each piece go on?"). So the menu question arrived when the only
pages it could name were the wrong ones, and it is asked once, ever. Option 4 says: let
the builder answer the menu question by naming pages that *do not exist yet* — the ids
they will give those pages a few questions later at placement — and check the promise
was kept only when the finished app is emitted.

**Literal reading taken.** Three parts:

1. *Sanction* — T10 tells the builder, on the question itself, that a menu item may name
   a page that does not exist yet, and lists the pages that do exist next to that
   allowance. The engine already accepted any id (nothing in T10's mutate checks view
   existence — see finding 2 below), so "sanction" is a matter of saying so at the screen
   and in the answer-shape catalog, not of loosening a check.
2. *Not validated at answer time* — no check added at T10; the nav component is created
   whole at answer time exactly as today, with the promised ids in `bindings.viewIds`.
3. *Validated at emission* — the engine's emission blockers (`Engine.holes()`, the list
   behind `readyToFinish` and `finish`'s `incomplete-document` wall) gain one rule: every
   id in a nav component's `bindings.viewIds` must name a view in `views[]`.

**Alternatives not tried.** (a) Surfacing an unkept promise at the generation gate (T19)
as an item with an action ("create that page empty / drop the menu item"), instead of
only as an emission hole — the option names emission, so I did not. (b) Validating at
the *placement* step instead (a T20 that ends the pass with promises outstanding
re-asks). (c) A minted-on-promise reading, where naming a not-yet-existing view creates
it empty at T10 — that is a different mechanism (the view then exists, so nothing is
"forward"), not this option.

## 2. Change made

`git show --stat HEAD` on the branch (session files and harness scripts aside):

```
docs/proposed-flow-DQ-66-option-4.md      |   70 +   (the propagation draft, § 7)
docs/replay-authoring.md                  |    7 +-  (T10 answer-shape line)
src/engine/engine.test.ts                 |   24 +   (one new test)
src/engine/engine.ts                      |   16 +   (holes rule; guidance presented)
src/templates/t10-nav.ts                  |   19 +-  (guidance, notes, choices)
sessions/trial-22.json, trial-22-emit-check.json, trial-22-dangling-check.json,
sessions/trial-drive.py, trial-22-round4.py           (the re-drive and its harness)
```

**Mechanism, in plain English.** The navigation template now carries a structural hint
("Your menu may name pages that don't exist yet — the ones you'll create later when
placing components. Use the same page id there; a page named here but never created
blocks generation until it is.") and its choices list the pages that exist right now plus
the forward-reference allowance. Answering it works as before: the nav component is
created at once, with whatever page ids the answer named. Separately, the engine's list
of "what still blocks emission" — which the driver shows in `status` whenever the session
is quiescent, and which `finish` checks — gains one line per promised page id that no
page has yet. When the placement step later creates a page with that id, the line
disappears on its own; nothing else changes. If the promise is never kept, `finish`
refuses with an `incomplete-document` wall naming it.

**Ripple list** — what I had to touch beyond T10 itself:

1. `Engine.holes()` (`src/engine/engine.ts`) — the emission-time check is new code; no
   validator of nav view references existed anywhere before (T10's own note cites a
   "step-3 validator" for `items/pageOrder/links ⊆ viewIds` that was never written).
2. `Engine.present()` + the `AskedQuestion` shape — the engine **never surfaced a
   template's `guidance`** to the driver (T12's and T15's hints were invisible too), so a
   sanction written only there would have been unseen at the screen. Added `guidance` to
   the presented question. Not specific to this option, but this option is unreadable
   without it.
3. `docs/replay-authoring.md` § Answer shapes, T10 — the forward-reference sentence.
4. One engine test (`engine.test.ts`, "holds a nav forward reference as a hole until the
   placement pass mints the view").

Nothing in the worklist, T11, T19 or T20 was touched; the DQ-50 dispatch rules are
unchanged. No replay script or fixture needed editing.

## 3. Typecheck / tests

- `npm run typecheck`: clean.
- `npm test`: **157 passed, 0 failed** (baseline 156 + the one new test). Every replay
  (#1–#21) passes unchanged — the three chrome-nav replays (#11 menu, #12 forward-back,
  #13 direct) answer T10 with existing views only, so the emission rule finds nothing.

## 4. Re-drive

**Outcome: `wall: no-legal-answer` at T16 — the co-spec's anticipated pressure point 1,
reached after option 4 carried the session cleanly past the DQ-66 wall and through two
further rounds.** Session file: `../appspec-wizard-trials/dq66-opt4/sessions/trial-22.json`
(275 transcript entries; status `wall`).

What the session reached versus the original run (which stopped at step 105):

| Round | Content | Original run | This trial |
|---|---|---|---|
| 1 (a1) | browse/filter/search the six catalogs | walled at T10 (step 105) | T10 answered at step 105 with a `customize` menu naming **seven not-yet-existing views** (`v-movies` … `v-authors`, `v-follows`); six deferred placements; the nav's own T20 re-fire (step 112) minted the six catalog views and placed the nav on all twelve pages |
| 2 (a2) | create a missing thing (six `do-data` requirements, six `form` components) | never reached | expressed and placed (step 153) |
| 3 (a3) | follows: list / follow / unfollow / **Bluesky import** (pressure point 2) | never reached | expressed and placed (step 186); `v-follows` minted here, discharging the last forward reference — status showed `readyToFinish: true`, `holes: []` |
| 4 (a4) | recommendations: six `Recommendation` types modeled; the **follows-filtered lens** (pressure point 1) | never reached | all six types modeled (13 data types total); walled at the first T16 |

Document at the wall: 4 answers, 28 requirements, 13 data types, 6 methods, 16
components, 13 views.

**Two side checks** (scratch sessions replayed from the trial transcript, so the main
session's single outcome stays honest):

- `sessions/trial-22-emit-check.json` — replayed to the round-3 placement (step 186), then
  `request-generation` (the gate surfaced **no items**) and `finish` → **`emitted`**
  (`trial-22-emit-check.appspec.json`). The emitted nav's `bindings.viewIds` is
  `[v-movies, v-songs, v-albums, v-musicians, v-books, v-authors, v-follows]` and every one
  resolves to a view. This is the option's success path end to end.
- `sessions/trial-22-dangling-check.json` — replayed to the round-1 placement (step 112),
  where `v-follows` is still only a promise, then `request-generation` (**no gate item** —
  T19 knows nothing about the promise) and `finish` → **`wall: incomplete-document`**,
  holes: `nav component c-nav references view v-follows, which no view has (a forward
  reference the placement pass, T20, never minted)`. Nothing in the flow re-opens the nav
  at that point, so a builder who reaches the end with an unkept promise has no door: the
  session can only end there (see § 5).

**The new wall, verbatim.** Floor as presented (T16, target `r-recs-movie`, chain a4):

> *Is this an existing query of this app, or a new one? If new: name it, its kind, how it
> is served (an aggregation across everyone, or a derivation), what it returns, and its
> caller parameter if any. Default engine: the app's own — or pick a published engine by
> DID.* — choices: `getMovies`, `getSongs`, `getAlbums`, `getMusicians`, `getBooks`,
> `getAuthors`, `new`, `query`, `procedure`, `served: appview / computed / unset`.

`need` as declared:

> The follows-filtered lens (co-spec pressure point 1): 'recommendations on this movie,
> gathered across everyone, written by people I follow' — an appview aggregation of
> MovieRecommendation records referencing this movie, filtered to records whose owner is
> in the READER's own Follow collection (the only lens; there is no
> everyone's-recommendations view). T16's vocabulary cannot say the filter: served:appview
> is the honest species (collect/merge existing records) but has no slot for the query's
> dependency on the caller's dt-follow records — derivesFrom is written only under
> served:computed (the mutate drops it otherwise) and input is single-valued and already
> the drill-down parameter (dt-movie); served:computed would carry derivesFrom:[dt-follow]
> (#9's DQ-28 precedent) but mislabels a filtered aggregation as a derivation — the
> returned list holds only source records, and the flow's own line is 'aggregation
> collects/merges, computation derives'. Leaving the filter in description prose alone
> would silently lose the app's defining reading lens. No presented option expresses it;
> bind-existing (getMovies etc.) is the wrong query.

This wall is **not** about DQ-66; it is the co-spec's own first anticipated pressure
point, and it would arrive under any DQ-66 option that lets the session continue. It
belongs in its own queue entry (a T16 vocabulary question: can an *aggregation* declare a
caller-relative corpus dependency?), which this trial does not write.

**Pressure point 2 (the import's origin fit) — reached, no wall.** T17 for `dt-follow` was
answered `{kind: "seeded", sourceName: "my Bluesky follows — …", sourceRef:
"app.bsky.graph.follow"}` with every optional absent (absent `refresh` = one-time; no
provenance, no conflict rule). The reasoning, for review: the question's own wording
offers "seeded from an external source" and asks "or is it a one-time import?" — which is
the co-spec's copy semantics verbatim; the DQ-66 entry's gloss of `seeded` as "subscribe
to a stream" is the interviewer's, not the template's. The selective pick ("all or a
chosen subset") is the import affordance's runtime behaviour — realized as an `open`
terminal component (`c-follow-import`), the #15 fork-picker precedent from the answer
catalog. If the user reads `seeded` as dishonest for a copy, that is a T17 question, not
a DQ-66 one.

**Co-spec gaps and readings taken** (none stopped a round; each is flagged, not settled):

1. *Landing page* — the co-spec names none; `landingViewId` omitted (framework default:
   first menu item, Movies).
2. *Is the follows page a menu item?* — the co-spec says the catalog pages are "reached by
   menu chrome" and that a follows view exists, but not how it is reached. It is reachable
   by no drill-down, so a menu item is the only door; included as the seventh item.
3. *Where the create form sits* — the co-spec says "search/browse first, create only when
   missing" but not which page holds the form; placed on each kind's catalog page.
4. *Unfollow* — "freely removable" was modeled as its own `do-data` requirement
   (`r-unfollow`) grouped into the follow-list component (a list whose items can be
   removed — the #2 checklist-plus-form split); the co-spec's sketch has "manage follows"
   as one line.
5. *`Follow.person` field type* — the sketch says "identity — handle/DID"; the closed
   field-type set has no identity kind (text / number / yes-no / date / reference / enum /
   file-media / object-list / external-id). Authored as `text`. A vocabulary gap worth a
   note somewhere, not a wall.
6. *Recommendation author* — per the co-spec the author is the record's owner, so no
   author field was authored; the six `Recommendation` types carry `ifYouLike` and
   `youMightLike` (required references to the same-kind thing) and an optional `note`.

## 5. What a real builder would see

At the screen, under this option, the only question that changes is the navigation one,
and it changes in three visible ways:

- It now says, in its hint, that a menu may name pages that don't exist yet, and that the
  same id must be used at placement. Its choices list the pages that exist now (the six
  detail pages) and an explicit "…or a view id you will create at placement" line.
- After answering, the status view shows a hole per promised page ("nav component c-nav
  references view v-follows, which no view has …") until placement creates it. Nothing
  else reminds the builder; the placement question is worded exactly as before.
- If they reach the end with a promise unkept, `finish` refuses and names the promise.

Would a builder who knew nothing of the flow understand it? Partly. The *permission* is
legible now (it is on the question). The *obligation* is not: nothing at the placement
step says "you promised a page called v-follows — create it here", and the hole text
speaks the engine's language ("the placement pass, T20"). The failure mode is worse than
the original wall in one respect: there, the builder was stuck at a question they could
see; here, a mistyped or forgotten id (say `v-follow` at placement versus `v-follows` in
the menu) surfaces only at `finish`, and at that point **no question, event or gate item
re-opens the navigation** — the trial's dangling-check session ended in an
`incomplete-document` wall with nothing left to answer. In a real UI this is a dead end
unless the ratification adds a door (a T19 item, or the DQ-52/DQ-60-style
`revisit-nav` event that option 3 proposes — which this option as written does not
include). It is also the ordering the builder must hold in their head: they name pages
before they have seen the placement question that creates pages, so they are naming
things whose existence they have not yet been asked about. Fixture #11's builder, who
places first and then gets the menu, never faces that.

Two legibility findings that are independent of the option: (1) `guidance` was never
presented before this trial — every template's structural hint was invisible to the
driver and would have been to a builder; (2) the T16 question presents no way to say
"filtered by the reader's own records", and a builder would most likely put the follows
filter in the description prose and lose it silently.

## 6. Consultations

Beyond `driving.md`, the answer-shape catalog, and the session files:

1. **Before implementing** (no floor) — `src/templates/t10-nav.ts`, `t11-parameterizes.ts`,
   `t20-views.ts`, `src/engine/engine.ts` (answer path, `holes()`, `present()`),
   `src/engine/worklist.ts` header, `notes/wizard-flow.md` T20/T10/T11 sections, and the
   original session's wall — the brief's grounding step; also established that no
   answer-time check and no `guidance` presentation existed.
2. **At the T9 field question for `Follow.person`** — the field-type union in
   `src/types/appspec.ts` and a grep of fixtures #5/#15/#21 for handle/DID fields, to
   see whether an identity kind existed. Presentation alone (T9's choices) already showed
   it did not; the consultation confirmed there was no precedent field either.
3. **At the T16 floor for `r-recs-movie`** — fixture #9's `methods[]` (the DQ-28
   `derivesFrom: [dt-follow, dt-rating]` precedent) and `notes/wizard-flow.md` T16 (the
   aggregation-versus-derivation line, and `derivesFrom` being computed-only). Decisive
   for declaring the wall rather than shrugging into `served: "computed"`: the question as
   presented does not say `derivesFrom` is dropped under `appview`, nor state the
   collects/derives line — a real builder would have picked one and moved on.
4. **At the T17 floor for `dt-follow`** — the T17 template source's `mutate` (to confirm
   that absent `refresh` emits nothing and manual additions stay allowed alongside a
   seeded origin). The question's own wording covered the one-time reading; the
   consultation covered only the "can I still add follows by hand" worry.

## 7. Propagation drafted

`../appspec-wizard-trials/dq66-opt4/docs/proposed-flow-DQ-66-option-4.md`. It replaces, in
`notes/wizard-flow.md`: T10's *Response mode* bullet, T10's *Mutation* validation
sentence, adds a T10 *Forward references* bullet, extends T20's *Interplay* bullet, and
states that T19 is unchanged under the literal option (with the open question of a
"promised view never created" gate item). Outside the flow doc it would need: a
`decisions.md` entry recording the reversal of the DQ-52/DQ-60 stance for nav only and
why; no `schema/v0.md` shape change (`bindings.viewIds` / `bindings.nav` unchanged) but a
note that the `⊆ viewIds` validator is emission-time and that `viewIds ⊆ views[].id` is
checked there; the `replay-authoring.md` T10 line (drafted); and a `driving.md` line that
questions now carry a `guidance` field.

## 8. Honest assessment of this trial's limits

- **The option was exercised by one app, once.** #22's forward references were all kept,
  by the same driver that made them, with the placement ids chosen in the same sitting. The
  trial did not test a builder who forgets, mistypes, or changes their mind about a page
  name — only the scratch dangling-check shows what the flow does then (a dead end).
- **The emission path was proven in a side session, not the main one.** The main session
  walled at T16 (pressure point 1) before `finish`; the `emitted` outcome is from a
  replay of the same transcript to step 186. The two are the same answers, but the
  emitted spec is a three-round document, not the whole app.
- **No test of interaction with the other late-reference rules.** Under DQ-60 a method's
  `input` may not forward-reference an unmodeled type; this option makes nav the one place
  a forward reference is allowed. The trial did not probe whether that asymmetry confuses
  a session that hits both (e.g. a builder who now expects T16 to accept a promise too).
- **The T19 gate was not extended**, so "what the builder can do about an unkept promise"
  is untested beyond "nothing". Any ratification would have to decide that.
- **Only the menu branch was driven.** `forward-back` and `direct` accept forward
  references through the same `navViewIds` derivation, but no session exercised them.
- **The `guidance` presentation change is a side effect** whose consequences for other
  templates (T12, T15 now show their hints) were checked only by the replay suite passing.
- The T16 wall, the `seeded` reading for the import, and the `text` field for a handle are
  findings about the co-spec's pressure points and the vocabulary, not about DQ-66; they
  are reported here because the re-drive surfaced them, and they need their own queue
  entries if the user wants them pursued.
