# DQ-66 trial — option 2: drop T10's asked-ledger, re-offer navigation when the view set grows

*Trial run 2026-08-26/27 by the option-trialist agent in the throwaway worktree
`../appspec-wizard-trials/dq66-opt2` (branch `trial/dq66-opt2`, commit `0925dd3`). Evidence
for the ruling, not a ruling. No recommendation, no ranking against the other options.*

**The story from scratch.** The "If you like…" app (#22) has six catalogs (movies, songs, …).
Each catalog is a list; clicking an item opens that thing's own detail page. Saying so in the
interview creates the six detail pages immediately, but the six catalog pages are only created
at the end of the round, in the placement pass. So for a moment the document holds *only* the
six detail pages — and that count trips the navigation question ("here's a menu linking all
your views — keep, change, or remove?"), which the flow asks **once, ever**. A menu between six
detail pages is meaningless, and declining it forfeited chrome navigation for good: the wall
DQ-66 records. Option 2 says: stop asking navigation once-ever; ask it again every time the
set of pages grows, each time proposing a menu over the pages that exist *now*, and let the
latest answer be the one that counts. This trial built exactly that and re-drove #22 through
it.

**Outcome in one line:** the navigation wall is passed — T10 fired three times (over six detail
pages: declined; over twelve pages after placement: a six-item menu; over thirteen after the
follows round: a seven-item menu superseding it) — and the run went on through three more
rounds before hitting the co-spec's *anticipated* pressure point 1 (the follows-filtered
recommendation lens) as a new `no-legal-answer` wall at T16. Typecheck clean, 156/156 tests
pass, zero replays disturbed.

---

## 1. Option tried

**As written** (`notes/decisions-queue.md`, DQ-66, option 2):

> **Drop T10's asked-ledger — re-offer navigation when the view set grows:** T10 becomes
> re-offerable (like T6's attach loop), each firing proposing a menu over the *current* views;
> the last firing is the binding one. Cost: re-answer/supersede semantics for a component that
> was already created whole (the nav component's config would need revision machinery the flow
> deliberately lacks).

**Literal reading taken:**

- T10 has no once-ever ledger key. It fires whenever the document has ≥2 views **and** the set
  of view ids differs from the set T10 last fired over. The session remembers that set (a new
  session field, `navViewSet` — session state, persisted with the document, never a document
  slot, the same home as the ledger it replaces).
- "The last firing is the binding one" was read as: every firing's answer is a whole answer
  over the current views and **supersedes** the previous one — a keep/customize **replaces** the
  nav component an earlier firing created (in place when the builder reuses the component id,
  so its existing placement on views is retained; otherwise the old node is swapped for the new
  and view references follow), and a **decline** at a later firing **removes** the earlier nav.
- "Like T6's attach loop" was read as the re-offer *idea* (a question that comes back), not
  T6's mechanism (a self-route on the same target). T6 re-offers after every attach; T10
  re-offers only when the view set changes, which is what the option's own title says.

**Alternatives not tried:**

- Keying the re-offer on the ledger itself, by making the view-set signature T10's invocation
  *target* (`T10:v-a|v-b|…`) — no session field, no engine change, but the presented question
  would carry a pipe-joined id list as its target, and every replay's `expect: { templateId:
  "T10" }` (target absent) would mismatch.
- A decline at a re-offer meaning "keep what I have" instead of "remove it." Under the prompt's
  own wording ("remove it") the removal reading seemed the literal one; the drive never
  exercised either (see § 8).
- Re-firing on any view-set *change* versus only on *growth*: the trial re-fires on any
  difference; views are never deleted in the current flow, so the two are the same today.
- Re-firing the nav's own T20 placement after a supersede (so the builder is asked where the
  revised nav goes). Not done: a replaced nav keeps its placement, and a *new* view takes the
  nav only if the builder names it in that view's own T20 answer (see § 5 — a legibility
  finding).

## 2. Change made

`git diff --stat` on `trial/dq66-opt2` (`bf7ffe5..0925dd3`):

```
 docs/proposed-flow-DQ-66-option-2.md |   103 +
 sessions/trial-22.json               | 10272 +++++
 src/engine/engine.ts                 |     4 +
 src/templates/support.ts             |     7 +
 src/templates/t10-nav.ts             |    63 +-
```

Engine-side the change is 74 lines across three files; the rest is the session transcript and
the propagation draft.

**Mechanism, in plain English.** Before, the navigation template's trigger said "two or more
views, no nav component yet, and I have not been asked before." Now it says "two or more views,
and the views are not the ones I last asked about." When answered, the template writes down
the view-id set it just asked about (`session.navViewSet`), so it will not ask again until that
set changes. Because the engine ledgers *every* answered question unconditionally, the template
also declares that its own answer **re-opens itself** — the existing DQ-53 `reopens` hook, which
deletes the ledger key right after the engine adds it — so the ledger never blocks a re-fire;
the view-set comparison is the only guard. On a keep/customize answer the template looks for an
existing nav component and replaces it (same id → in place, placement retained; different id →
swap the node and rename references in every view's `componentIds`); on a decline it removes
the existing nav and strips it from the views. No worklist or dispatch rule changed.

**Ripple list — everything touched beyond the rule the option names:**

1. `src/templates/support.ts` — `SessionState` gains `navViewSet?: string` (the view set T10 last
   fired over). New session state, because nothing in the document records "which views the
   navigation answer was about."
2. `src/engine/engine.ts` — `SerializedSession` gains the same field; `save()`/`load()` carry
   it. Persistence only; no dispatch or sync change.
3. `src/templates/t10-nav.ts` — trigger: dropped **both** the `!session.asked.has("T10:")`
   clause (the option's target) **and** the `!doc.components.some(isNavComponent)` clause (a
   nav already existing must not stop the re-offer, or "the last firing binds" cannot hold).
4. `src/templates/t10-nav.ts` — `reopens: () => [{ templateId: "T10" }]`: the first use of the
   DQ-53 re-open hook on the *answering* template itself (DQ-53's uses so far re-open other
   templates: T15's join re-opens T12, T6's `new` re-opens T7/T8). Without it the engine's
   sweep filters T10's fresh hit out as already-asked.
5. `src/templates/t10-nav.ts` — the supersede/remove logic in `mutate` (about 20 lines): the
   "revision machinery the flow deliberately lacks" that the option's own cost line names. It
   is bounded to the nav component and to T10's answers, but it is revision machinery.

Not touched: the worklist (`worklist.ts`), the DQ-50 invariants, T11, T20, T19, the driver, any
replay script, the schema types.

## 3. Typecheck / tests

- `npm run typecheck`: clean.
- `npm test`: **24 files, 156 tests, 156 passed, 0 failed** — identical to the baseline.
- Failing replays: none. **Why none fail is itself a finding:** in every committed fixture with
  chrome or drill-downs (#1, #2, #3, #6, #9, #10, #11, #12, #13, #18), T10 dispatches *after*
  the last view is minted, so the view set never grows after a T10 answer and the option is
  invisible to the suite. The converse holds too: the suite exercises **none** of the new
  paths (re-fire, supersede, remove) — the driven session below is the only coverage, and no
  unit test was added (the brief asks for the smallest honest change, not a test suite).

## 4. Re-drive

**Outcome: `wall: no-legal-answer` at T16** (`r-recs-movie`) — the co-spec's anticipated
pressure point 1, reached for the first time, *after* the DQ-66 wall was passed.

Session file: `../appspec-wizard-trials/dq66-opt2/sessions/trial-22.json` — 303 transcript
entries (298 answers, 4 events, 1 wall; **zero rejected answers**). Document at the wall:
5 answers, 27 requirements, 13 data types, 6 methods, 22 components, 13 views.

**Method.** The original transcript's 104 answers were replayed verbatim with a floor check
before every answer (a Python equivalent of `sessions/drive.sh`); the session reached the
exact state of the original wall (T10 on the floor over six detail views, six T20s pending).
From there every answer came from the co-spec.

**Rounds reached versus not:**

| Round | Intent | Status under option 2 |
|---|---|---|
| 1 | browse/filter/search the six catalogs (the original run) | **complete** — T10 fired at step 105 over the six detail views: **declined**. Six T20s (defer-placement; the last minted `v-movies … v-authors`). **T10 re-fired** at step 112 over twelve views: `customize`, a six-item menu (`c-nav`, landing `v-movies`). T20 re-fired for `c-nav`: placed on all twelve views. Quiescent, `readyToFinish: true`. |
| 2 | create a missing thing (six `do-data`, existing types) | **complete** — six forms, placed on the catalog views. **T10 did not re-fire** (view set unchanged) — the guard holds. |
| 3 | follows + Bluesky import (pressure point 2) | **complete** — `dt-follow` (`person: text!`), origin `seeded` one-time (see gaps); three components on a new `v-follows`. **T10 re-fired** at step 185 over thirteen views: `customize`, seven items, **superseding `c-nav` in place** — it stayed placed on all thirteen views (I had named it in `v-follows`'s T20), `bindings.viewIds` now seven, ledger holds no `T10:` key, `navViewSet` = the thirteen ids. No T20 re-fire (already placed). |
| 4 | add a recommendation (six `do-data`, six new `dt-rec-*` types, each `ifYouLike`/`youMightLike` references + optional `note`) | **complete** — six forms placed on the detail views; no T10 re-fire. |
| 5 | the follows-filtered lens (six `read`s; pressure point 1) | **walled at the first T16.** Each read attached its `dt-rec-*` type *and* `dt-follow` through the attach loop, then declined with `readServing: "aggregated"` (the co-spec's "gathered + filtered"). The six T16s queued; the first took the floor. |

Never reached: T15/T12/T20 for the lens components, `request-generation` / T19, `finish`.
Anticipated pressure point 3 (search/filter inside a list) never surfaced as a question — the
engine asked nothing about it in rounds 1–5, so it stayed beneath the spec's altitude, as the
original run had already treated it.

**The new wall, verbatim.** The floor as presented:

```
T16 · target r-recs-movie · answerId a5
"Is this an existing query of this app, or a new one? If new: name it, its kind, how it is
served (an aggregation across everyone, or a derivation), what it returns, and its caller
parameter if any. Default engine: the app's own — or pick a published engine by DID."
choices: getMovies, getSongs, getAlbums, getMusicians, getBooks, getAuthors, new, query,
         procedure, served: appview / computed / unset
```

`need` as declared:

> Recommendations on this movie, from people I follow: an aggregation across everyone's
> Movie-recommendation records (input: the movie on the page; returns: a list of dt-rec-movie)
> whose result is restricted to records authored by people in the READER'S OWN Follow records
> (dt-follow — attached to this read at T6). No presented option expresses that restriction.
> 'served: appview' (the co-spec's own framing: gathered across everyone) has no slot naming a
> scoping corpus — the mutate drops derivesFrom unless served is computed. 'served: computed'
> carries derivesFrom (#9's precedent named dt-follow there) but is defined (DQ-26/DQ-28) as
> deriving values present in no source record, and this method derives nothing — it returns
> existing recommendation records, filtered. Binding an existing query (getMovies …) returns
> the wrong type. Writing the follows filter only into the free-text description would leave
> the app's only lens (co-spec decision 3) invisible to the emitted document. This is the
> co-spec's anticipated pressure point 1, reached for the first time: under DQ-66 option 2
> the run passed the navigation wall and expressed rounds 2-4 (create-missing-thing, follows
> + Bluesky import, add-recommendation) before hitting it.

This wall is **independent of DQ-66** — any option that gets #22 past navigation should meet
it. It is the next queue entry #22 needs, whichever way DQ-66 is ruled.

**Co-spec gaps and interpretive calls (reported, not resolved):**

1. **Pressure point 2, answered rather than walled — flag for review.** `dt-follow`'s origin
   (T17) was answered `{kind: "seeded", sourceName: "Bluesky follows — a one-time, selective
   copy…", sourceRef: "app.bsky.graph.follow"}`, with `refresh`, `onConflict`, and
   `provenance` all absent. Reasoning: T17's own prompt asks "or is it a one-time import?",
   T17's doc says manual additions stay allowed alongside a seed (mixed origin), and absent
   `refresh`/`onConflict` is exactly decision 4's "no re-sync, no conflict review." The
   **selective** part ("pick all or some") has no origin vocabulary; it lives in the import
   affordance, realized as an `open` component (#15's fork-picker precedent). If the user
   reads "seeded" as "subscribe to a stream" (the DQ-66 entry's gloss), this is a wall that
   was driven past and should be re-declared.
2. **The detail page's own content.** The co-spec's requirement list has browse, create, the
   lens, add-recommendation, follows, import — but no "see the thing's details." The detail
   views therefore hold only the add-recommendation form and the nav (the lens list would join
   them). Not invented; a real detail page would presumably show the thing.
3. **Where the create form lives.** Placed on that kind's catalog view, from "search/browse
   first, create only when missing." The co-spec's view sketch does not say.
4. **Menu on every page, detail pages included** (`menuVisibleOn` omitted; `c-nav` placed on
   all thirteen views) — the inherited default; the co-spec only says catalogs are "reached by
   menu chrome."
5. **`person: text`** for the follow's `<identity — handle/DID>` — the field-type list has no
   identity kind; #9's Follow stores the followed DID as `text` (consulted precedent).
6. **Two intents instead of one** for round 4/5 (add a recommendation; see the lens) — a
   driver choice so the add-forms could complete before the anticipated wall; the co-spec
   lists them as separate requirements.
7. **T3's "(both)" escape** reads as read+act but is ruled read+`do-ui`; mixed rounds (3, 4/5)
   were classified by their dominant cell and given per-piece types at T3.5 (sanctioned by the
   answer-shape catalog). A real builder facing "follow, list, import" has an escape whose
   wording fits and whose meaning does not.

## 5. What a real builder would see

At the screen, the same prompt — "Here's a menu linking all your views — keep it, change it,
or remove it?" — appears **three times** in #22 under this option:

1. **After the drill-downs, over six detail pages.** The right move is "remove it," and the
   prompt gives no hint that the question will come back. This is the *same* confusion the
   original wall reported, just no longer fatal: a builder who declines is now safe, but does
   not know it, and one who "keeps" a menu between six detail pages gets a meaningless menu
   that the next firing will invite them to replace. Nothing in the prompt says "these are
   only your detail pages; your catalog pages come later."
2. **Right after placement, over twelve pages.** Reads naturally: "now that the pages exist,
   here's the menu."
3. **After the follows round, over thirteen pages.** Reads naturally *if* the builder
   understands it as "your pages changed — here's the updated menu." As presented it does
   not say a menu already exists, does not show the current one, and the answer must
   **re-supply the whole configuration** (all seven items) rather than "add Follows." A
   builder who knew nothing of the flow would likely grasp firings 2 and 3 from context;
   firing 1 is the one that needs a sentence of guidance (a `guidance` hint under the
   2026-08-14 rule would fit: "only some of your pages exist yet; you'll be asked again when
   more are made").

Two things the re-offer does **not** do that a builder would expect it to:

- **It does not place the revised menu on the new page.** The nav's placement rides T20: I had
  to remember to list `c-nav` in `v-follows`'s `componentIds` at the placement question,
  *before* T10 re-fired. A builder who forgets ships a follows page with no menu, silently —
  no question ever asks "should the menu show on this page too?"
- **It does not tell the builder the old menu is being replaced.** There is no new event, no
  "revise navigation" door — the question simply recurs. Whether that is a feature (nothing new
  to learn) or a trap (a keep-default at firing 3 would silently overwrite a customized menu
  with a derived-label default) depends on presentation the placeholder prompt does not have.

## 6. Consultations (allowed-but-logged)

1. **Before rounds 3–5 (preparation, quiescent floor):** read `t17-origin.ts` (origin kinds and
   the mixed-origin note), `t9-field.ts` (the field-type list), `t3-classify.ts` and
   `t3-5-granularity.ts` (fan-out semantics; per-piece types). Why: the co-spec's
   `<identity>` field and the import's origin needed the option sets before the floor showed
   them; the T3 prompt as presented does not say "(both)" means read+do-ui.
2. **At T9 for `dt-follow`:** consulted fixture `09-media-ratings.appspec.json` for the Follow
   type's field precedent (`subject: text`, the followed DID). Decisive for `person: text`.
   The T9 prompt lists types but nothing says how an identity is typed.
3. **Before the lens round, and at the T16 floor:** read `t16-method.ts` and the `QueryMethod`
   type. Decisive for the wall: that `derivesFrom` is **dropped unless `served: "computed"`**
   is in the mutate, not in the prompt — a real builder could not know an appview method
   cannot name a corpus.
4. **Implementation reads** (inherent to the trial, not driving): `t10-nav.ts`, `t20-views.ts`,
   `t11-parameterizes.ts`, `engine.ts`, `worklist.ts`, `support.ts`, `replay.ts`. The driver
   was also the implementer, so § 5's legibility reading is contaminated by design — the
   trialist knew exactly when and why T10 would recur.

## 7. Propagation drafted

`../appspec-wizard-trials/dq66-opt2/docs/proposed-flow-DQ-66-option-2.md` — replacement prose
for `notes/wizard-flow.md`:

- **§ T10** — the Trigger bullet (view-set comparison replaces the once-ever ledger); a new
  "Re-offer semantics — the last firing binds" bullet (supersede in place / swap / remove);
  the Mutation bullet's first sentence ("creates — or, at a re-offer, replaces or removes");
  a Status addendum naming #22's three firings.
- **§ Two layers**, the ledger paragraph — drop "a declined default (T10)" from the
  ledger-only list and add the carve-out (the session remembers a view-id set, not an
  invocation).
- **§ T20** Interplay and **§ T11** drill-down note — one clause each.

Also needed if ratified (not drafted): `notes/decisions.md` — the DQ-66 ruling; the finding-10
ledger ruling (2026-07-23) lists "T10's declined default menu" among ledger-only outcomes and
needs a carve-out; the DQ-61 entry's "like … a declined T10 default" example needs another
example. `docs/replay-authoring.md` (engine) — the **T10** answer-shape line gains the re-fire
and supersede rules. `schema/v0.md` — **nothing**: the nav component's shape, `viewIds`, and
the DQ-45 must-match rule are untouched; only *when* the component is written changes.

## 8. Honest assessment of this trial's limits

- **The suite is blind to the option.** 156/156 passing proves the change broke nothing the
  fixtures cover; it proves nothing about the new paths, which no fixture reaches. The driven
  session is the only exercise, and it exercised: first-firing decline (no nav to remove),
  first keep (create), one in-place supersede (same id). **Never exercised:** decline at a
  re-offer (the removal path), supersede under a *changed* component id (the swap path), a
  shrinking view set, a re-fire racing with pending chain items (both re-fires here landed
  on an empty queue, chainless), and the T19 gate's view of a replaced nav.
- **Emission was never reached**, so the emitted document's nav validity (items ⊆ `viewIds`,
  `viewIds` ⊆ views) after a supersede is unverified beyond inspection of the working
  document.
- **The first firing still happens too early.** Option 2 makes it harmless, not absent; the
  legibility cost in § 5 is real and untested with a real builder.
- **The follows-page placement gap** (§ 5) may be an artifact of the defer-placement idiom the
  driver followed rather than of the option; a builder who places as they go might hit it
  differently.
- **Pressure point 2 was driven past on the trialist's judgment** (§ 4, gap 1); if that
  reading is wrong, the transcript from step 155 on rests on a wall that should have stopped
  it — though nothing after it bears on DQ-66's own evidence, which was complete by step 185.
- **Driver = implementer**: the legibility reading is the least trustworthy part of this
  report, for the reason logged in § 6 item 4.
- One session, one app: the option's cost was measured on a session where the view set grew
  exactly twice after the first firing. Apps that mint views across many rounds would see
  T10 recur that many times, each answer re-supplying the whole menu.
