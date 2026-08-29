# Example #22 — "If you like…" (social recommendation catalog) — the first driven app

**Status: `complete` — emitted 2026-08-28 on the post-DQ-67 engine, by mechanical replay of the
DQ-67 option-1 trial path; see the run records at the bottom.**
Not a slate example: #22
is **C4 step 4's done-gate** — the first never-before-run app taken intent → emitted AppSpec through
the real engine via the headless driver (`../appspec-wizard/docs/driving.md`), and the door into
roadmap B. There is no fixture and no target coverage; the run's outcome (emitted / wall /
abandoned) is the deliverable either way. It runs under **block-on-Red**: a wall stops the run and
goes to `notes/decisions-queue.md` with the session transcript as context — never scripted around.

## Definition (agreed intent)

A **social recommendation catalog**. Users maintain a shared, community-built catalog of six kinds
of things — **movies, songs, albums, musicians, books, authors** — and publish recommendations of
the form **"if you like X, you might also like Y."** A user browses, filters, and searches the
catalog; opens a thing's page; and there sees the recommendations written by **people they follow**
— or adds their own. If the thing they want isn't in the catalog yet, they create it, and it becomes
visible to everyone. "People I follow" means people followed **in this app**, including people
**imported** — all or a chosen subset — from the user's follow list on another app (Bluesky).

## Settled product decisions (agreed one at a time; 2026-08-23 unless dated otherwise)

1. **Six separate types**, not one labeled type: Movie, Song, Album, Musician, Book, Author — each
   its own catalog. Future kinds (TV shows, visual artists…) are added later as ordinary new types
   through the wizard's forward flow, touching nothing existing (chosen over a single kind-labeled
   type precisely because additive extension is well-supported territory while editing an existing
   field's value list is still-stubbed evolution ground).
2. **Recommendations never cross kinds.** A recommendation links two things of the **same** kind
   (movie→movie, book→book…). With six separate types the rule is structural, not a promise.
3. **A recommendation is:** a link from one thing to another of the same kind, with an **optional
   note** saying why; authored by a user; **public** (anyone could read it). The "people I follow"
   restriction is purely the **reading lens** — the only lens; there is **no** everyone's-
   recommendations view. (Accepted consequence: a user who follows no one sees an empty
   recommendations panel until they follow or import someone.)
4. **The Bluesky import is a copy.** A one-time, selective act: browse your Bluesky follows, pick
   all or some, and those people become **ordinary in-app follows** — freely removable, and later
   changes on Bluesky don't flow in unless you import again (re-running the import is just using the
   same affordance twice). Explicitly **not** a live link: no re-sync, no conflict review, no
   `refresh`/`onConflict` machinery.
5. **Duplicates in the shared catalog are accepted.** Two people can each add "The Hobbit"; the
   catalog shows both, each collecting its own recommendations. The soft defense is the app's own
   flow — search/browse first, create only when missing. No dedupe/merge mechanism exists or may be
   invented mid-run.
6. **Optional external identifiers on things (agreed 2026-08-24).** Each thing type carries
   optional field(s) naming the thing in a public reference database: a TMDB id for movies,
   MusicBrainz UUIDs for songs/albums/musicians, and for books an ISBN plus an Open Library
   Work ID; authors get a Wikidata QID. The point is entity resolution across repos: an id
   from a shared authority means two records carrying the same id are provably the same
   thing, so grouping becomes exact match instead of fuzzy text — now or in any later
   iteration. For books the distinction matters: an ISBN names one *edition* (hardcover and
   paperback differ), while the Open Library Work ID is that catalog's grouping of all
   editions of one book — the work-level id. Decision 5 stands unchanged: duplicates are
   still accepted, no merge mechanism exists, and these are ordinary optional text fields
   the user fills by hand or leaves blank — the app does **not** query these databases
   (capture-time lookup is a separate roadmap idea, out of scope here).
7. **Drive it whole.** No trimming — the import, the six catalogs, browse/filter/search, and the
   follows-filtered recommendation lens all go into one driven session. An early wall is a valid
   outcome.

8. **"People I follow" means direct follows only (agreed 2026-08-27).** One hop: the people whose
   Follow records I own. Not the people they follow.
9. **The follows list is the app's own Follow records, as they stand at that moment (agreed
   2026-08-27).** The lens reads my Follow collection in this app; it does not re-read Bluesky.
10. **The follows lens is the only way recommendations are ever read (agreed 2026-08-27).** There
    is no "everyone's recommendations" view, hidden or otherwise.

## Data sketch (proposed fields — part of the sign-off)

Deliberately minimal, flat fields. **Creator names are plain text, not references** — a Song does
not link to a Musician record (that would import the dedupe problem into every field); the Musician
catalog is its own thing. **Identifier fields (decision 6) are all optional text** — an id is an
opaque token, not a quantity, even when it happens to look numeric.

- **Movie** — `title:text!`, `year:number?`, `director:text?`, `tmdbId:text?` (TMDB id)
- **Song** — `title:text!`, `artistName:text?`, `musicbrainzId:text?` (MusicBrainz recording UUID)
- **Album** — `title:text!`, `artistName:text?`, `year:number?`, `musicbrainzId:text?`
  (MusicBrainz release-group UUID — the album-as-work, grouping its editions/pressings)
- **Musician** — `name:text!`, `musicbrainzId:text?` (MusicBrainz artist UUID)
- **Book** — `title:text!`, `authorName:text?`, `isbn:text?` (edition-level),
  `openLibraryWorkId:text?` (work-level — groups all editions of the book)
- **Author** — `name:text!`, `wikidataId:text?` (Wikidata QID)
- **Recommendation (per kind — six parallel types)** — `ifYouLike:<ref to same-kind thing>!`,
  `youMightLike:<ref to same-kind thing>!`, `note:text?`. The author is the record's owner (its
  repo), which is what the follows lens filters on. A recommendation may reference things created
  by other users.
- **Follow** — `person:<identity — handle/DID>!`. One record per followed person, owned by the
  follower, single-writer. Imported and hand-added follows are the same type (the import is an
  ingestion path, not a different kind of follow).

## Provisional model sketch — pre-interview, NOT decided; the engine leads

*(Orientation only. Driving rules apply: do not plan the question order; answer each question as it
comes, from this co-spec. Ids illustrative.)*

- **Sharing topology (the #6 shape):** every thing and every recommendation is a record in its
  author's own repo; "the catalog everyone sees" and "recommendations on this thing" are
  **cross-repo aggregations** (appview-species reads, T16 territory). Creating a thing is an
  ordinary owned write that thereby becomes visible to all.
- **Requirements, roughly:** per kind — browse/search the shared catalog (read, gathered across
  everyone); create a missing thing (do-data); see follows-filtered recommendations on a thing's
  page (read, gathered + filtered); add a recommendation (do-data). Plus: manage follows (do-data +
  read); import follows from Bluesky (do-data, the copy affordance).
- **Views, roughly:** per-kind catalog views reached by menu chrome; a thing's detail view
  parameterized by the clicked list item (the T11 edge) holding the recommendations list + add
  form; a follows view holding the follow list, add form, and import affordance.

## Anticipated pressure points (candidate walls — report, never resolve mid-run)

1. **The follows-filtered lens (the genuinely new pressure).** "Recommendations on this thing, from
   people I follow" is an aggregation filtered through the *reader's own* follow records. Whether
   T16's query vocabulary can say "filter by authorship ∈ my Follow collection" is exactly what this
   run tests. If it can't: wall (`no-legal-answer` at T16, or `no-question-applies`), verbatim.
2. **The import's origin fit.** The Bluesky import is a selective, one-time copy from the user's
   own follow collection *in another app*. Neither `seeded` (subscribe to a stream) nor `community`
   (fork from the open peer network) is an exact fit. Answer T17 from the copy semantics agreed
   above; if no origin option honestly expresses it, that's a wall, not a shrug into the nearest
   enum value.
3. **Search/filter inside a catalog list.** Browse + filter + search is agreed intent; whether the
   component realization vocabulary (T12/T16) can express a searchable list, or search is
   implementation detail beneath the spec's altitude, gets decided by what the engine asks — not
   assumed either way.
4. **Scale, not shape:** six kinds × (catalog + creation + recommendations) is a long session of
   repeated structure. Repetition is the accepted cost of decision 1; boredom is not a wall.

## Run protocol

Per `../appspec-wizard/docs/driving.md`: file-backed CLI session (`npm run wizard`), one question at
a time, answers only from this co-spec — a choice this document does not settle is a **co-spec gap:
stop and ask the user**, never the dice. Outcome is exactly one of **emitted** (`.appspec.json` +
this file gains the run record), **wall** (structured outcome + queue entry with transcript), or
**abandoned**. Update `examples/queue.md`'s row and this status header as the run proceeds.

## Run record — driven session 2026-08-24: **wall** (DQ-66)

Session file (full transcript + structured wall outcome):
`../appspec-wizard/sessions/archive/22-if-you-like.2026-08-24-dq66-wall.json`.

The run expressed intent a1 (browse/filter/search the six catalogs) cleanly: six read
requirements (per-kind break-down), all six thing types modeled — `single-writer`
collections, `origin: manual`, fields per the data sketch with the identifier fields
authored as `external-id` (see the interpretive note below) — six appview aggregation
query methods, six `list` catalog components, and six drill-down detail views. It then
**walled at the navigation question (T10)**: the drill-down answers had just minted the six
detail views, which tripped T10's two-or-more-views trigger *before* the deferred placement
pass could mint the catalog views the menu actually needs — and T10 is asked once, ever.
`no-legal-answer` declared verbatim; queued as **DQ-66** with options. Never reached:
create-missing-thing, follows + Bluesky import (pressure point 2), the follows-filtered
lens (pressure point 1).

Two driving notes for review:

- **Interpretive call:** the data sketch types the identifier fields as `text?`, but they
  were authored as `external-id` fields (authorities: tmdb / musicbrainz / isbn /
  openlibrary / wikidata). Decision 6's stated purpose — "an id from a shared authority
  means two records carrying the same id are provably the same thing" — is verbatim the
  `external-id` kind's definition (DQ-25, and #9's "NOT plain text" precedent note), and
  the sketch's "text" reads as contrasting text-vs-number ("an id is an opaque token, not
  a quantity"), not text-vs-external-id. If that reading is wrong, the fields flatten to
  plain `text` on the re-run.
- **Engine robustness finding (not a wall):** the driver CLI accepts payloads that don't
  match the floor question's answer shape — an early mis-delivered field payload was
  silently accepted by the topology question (T13) and corrupted the document. The session
  was restarted clean with a check-the-floor-first discipline; the committed session file
  is the clean second run. A shape-validation guard in the driver would catch this class
  of mistake.

### Consultation log (retroactive — the first under the allowed-but-logged rule, `driving.md`)

Each entry is a legibility finding: a place the question's own presentation wasn't enough
and a real builder would have stumbled.

1. **Before the first intake round** — read the classification template's source (T3, the
   fan-out arm) to understand how one intent could classify into two requirement cells.
   Preparation, not floor-driven; the prompt alone would likely have sufficed once on the
   floor, but the driver read ahead rather than risk it.
2. **At topology (T13) and origin (T17) for the six thing types** — consulted the #6
   reviews-board and #9 media-ratings fixtures for precedent: that "everyone sees the
   shared catalog" is `single-writer` records plus an appview-served aggregation method,
   *not* a multi-writer topology. The T13 question as presented does not teach that the
   cross-repo aggregation lives on the method, not the topology — a real builder plausibly
   picks a "shared" topology here.
3. **At the field loop (T9)** — consulted `schema/v0.md` (DQ-25) and #9's fixture to
   choose `external-id` over plain `text` for the identifier fields. The T9 prompt names
   field types but not the convergence-key role that makes `external-id` the honest pick;
   the co-spec's own sketch said "text", so presentation alone would have produced flatter
   fields.
4. **At the navigation wall (T10)** — read the template's trigger source to confirm the
   asked-once ledger before declaring `no-legal-answer`. Decisive: nothing in the question
   as presented says it never re-offers, so a real builder would likely decline, finish,
   and ship six catalogs with no way to reach them — the legibility reading of DQ-66 is
   that this wall manifests as *silent* breakage for a real user.

## Run record — driven session 2026-08-27: **wall** (DQ-67)

Session file (full transcript + structured wall outcome):
`../appspec-wizard/sessions/22-if-you-like.json` — 274 transcript entries: 270 questions,
3 user events, **0 rejected payloads**, 1 wall. Driven on `main` with the uncommitted DQ-66
engine changes (worklist invariant 7, the re-firing menu question, the unreachable-page
gate item); the engine's own suite was green (168 tests) before the session started.

**Outcome.** The DQ-66 wall is gone: the session went past the navigation question, through
the create-a-missing-thing round and the follows-plus-import round, and into the
recommendations round — where it walled, as anticipated (pressure point 1), at the **method
question** (T16) for "on a movie's page, see the recommendations for it written by people I
follow". `no-legal-answer` declared verbatim; queued as **DQ-67**. The document at the wall:
4 answers, 28 requirements, 13 data types, 6 methods, 16 components, 13 views.

### What got expressed, by round

- **Round 1 — browse, filter, and search the six catalogs (answer a1).** The 104 answers of the
  2026-08-24 session replayed unchanged; the floor matched at every one, through the six
  drill-down answers. Then the engine presented a **different floor from last time**: the six
  placement questions (T20) came first — five deferred, the sixth naming one catalog page per
  kind (`v-movies` … `v-authors`) — and only then the **menu question (T10)**, proposing a menu
  over exactly the six catalog pages. The six detail pages minted by the drill-downs were left
  out, and the question said so in a guidance line ("Pages opened by selecting an item in a list
  (detail pages) are left out of the proposed menu — add one by hand under customize if you want
  it linked directly. Every page named here must already exist."). Answered `customize` with
  short labels (Movies, Songs, …); the placement question then re-fired for the new menu
  component, placed on all twelve pages. Quiescent at step 112: 6 requirements, 6 types, 6
  aggregation methods, 7 components (six catalog lists + the menu), 12 views.
- **Round 2 — create a missing thing (a2).** Six do-data requirements, each bound to its
  existing type (the attach loop's `existing` arm, then `nothing-else`); six create forms,
  each placed on its kind's catalog page beside the list and the menu. No page was added, so
  the menu question did **not** re-fire — correct under the ruling. Quiescent at step 153: 12
  requirements, 13 components.
- **Round 3 — follows and the one-time Bluesky import (a3).** Four requirements: follow a
  person by hand (do-data), remove a follow (do-data), import follows from Bluesky (do-data),
  see who I follow (read). One new type, **Follow** (`person: text!`, a collection,
  single-writer), with the origin question (T17) answered **`seeded`, one-time** —
  `sourceName` "my Bluesky follows (copied in, all or a chosen subset, once)", `sourceRef`
  `app.bsky.graph.follow`, no refresh, no provenance, no conflict rule. **Flagged for the
  user** (as all four DQ-66 trials flagged it): the question's own words offer "or is it a
  one-time import?", which fits the co-spec's copy semantics, but the type also holds
  hand-added follows, so "where do this type's records come from" has two answers and the
  origin slot takes one. Components: the follow list (binds *see who I follow* and *remove a
  follow*, realized `list`, no drill-down), the add-follow form, and the Bluesky import picker
  realized as **`open`** (accepted as terminal — no building block is a "pick some of my
  Bluesky follows and copy them" control). All three placed on a new **follows page**. That
  page is a new top-level page, so **the menu question re-fired** (below). Quiescent at step
  185: 16 requirements, 7 types, 16 components, 13 views.
- **Round 4 — the follows-filtered recommendation lens (a4).** Twelve requirements: per kind, a
  read ("on a movie's page, see the recommendations for it … written by people I follow") and
  a do-data ("add my own recommendation … with an optional note"). Six **Recommendation**
  types — `ifYouLike: reference!` and `youMightLike: reference!` to the same-kind thing, `note:
  text?`; collections, single-writer, manual origin — each read declared `aggregated` at the
  attach loop's decline, each do-data bound to its kind's recommendation type. Then the first
  method question, for the movie read: **wall** (step 273). The six recommendation methods
  were never authored and the twelve recommendation components never formed.

### The DQ-66 re-fire, as it looked in practice

When the follows page was placed (round 3's last placement answer), the menu question came
back on its own, with this prompt (verbatim):

> A page was added (follows — the people I follow, add one, or import from Bluesky), so the
> menu is offered again: your current menu with follows — the people I follow, add one, or
> import from Bluesky appended (movies — browse, filter, and search the movie catalog, songs —
> browse, filter, and search the song catalog, albums — browse, filter, and search the album
> catalog, musicians — browse, filter, and search the musician catalog, books — browse, filter,
> and search the book catalog, authors — browse, filter, and search the author catalog, follows
> — the people I follow, add one, or import from Bluesky) — keep it, change it, leave it as it
> is, or remove the menu? Declining keeps the current menu exactly as it is.

The `proposal` carried the six customized items **with their labels intact** (Movies … Authors)
and the follows page appended as a seventh item with no label. Answered `customize`, keeping
the component's id and adding the label "Follows". Verified in the document afterwards: the
menu's `viewIds` and `items` now list seven pages, and the menu component was placed on the
follows page by the answer itself — **no placement re-fire**, exactly as the ruling's
propagation note says.

How it read: **clearly.** The prompt says why it is being asked (a page was added), what is
proposed (the current menu plus that page), and what declining does — the three things the
first run's wall said a real builder could not learn from the screen. Two small legibility
notes: (1) the prompt is long because it spells out every page's full name and names the new
page three times — in an app with six catalog pages the sentence runs to seven lines; a
builder would more likely want "your menu, plus *follows*"; (2) a plain `keep` would have
taken the proposal as-is, whose new item has no label, so its menu entry would have derived
from the page's long name ("follows — the people I follow, add one, or import from Bluesky")
next to "Movies" and "Songs" — nothing on the screen says that, so a builder who kept would get
an oddly labeled seventh entry. Neither is a wall.

### The wall (verbatim)

Floor, as presented:

> **Author an appview/computed query method and bind it to its read** (T16, target
> `r-see-movie-recs`, answer `a4`)
> Is this an existing query of this app, or a new one? If new: name it, its kind, how it is
> served (an aggregation across everyone, or a derivation), what it returns, and its caller
> parameter if any. Default engine: the app's own — or pick a published engine by DID.
> Choices: getMovies, getSongs, getAlbums, getMusicians, getBooks, getAuthors, new, query,
> procedure, served: appview / computed / unset.

`need`, as declared:

> The read on the floor is 'on a movie's page, see the recommendations for it written by
> people I follow' — an aggregation of EXISTING Movie recommendation records across everyone's
> repos (input: the movie on the page), restricted to records whose author appears in the
> caller's own Follow collection (Follow.person). The co-spec makes this the app's only reading
> lens: there is no everyone's-recommendations read. No presented option expresses the
> restriction. served:appview is the aggregation marker — collect/merge existing records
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

### Interpretive readings (the co-spec does not settle these; same readings as the DQ-66 trials)

Checked against the co-spec first; it settles none of them, so the trials' readings were kept:

1. **"People I follow" = the people whose Follow records I own — one hop, no transitive
   follows.** The co-spec's "people followed in this app" was read as direct follows only.
2. **The create form sits on the catalog page** (list, then form, then menu), not on its own
   page — the co-spec's "search/browse first, create only when missing" flow put it beside the
   list.
3. **The follows page is a menu item.** The co-spec says "a follows view"; the run gave it a
   menu entry ("Follows") rather than reaching it some other way.
4. **`Follow.person` is a plain `text` field.** The data sketch says "identity — handle/DID";
   the field-type list has no identity type, and this was not made a wall.
5. **Unfollow is its own do-data requirement, bound to the list component.** The co-spec's
   "freely removable" was modeled as a separate requirement (*remove a follow*) living on the
   follow list, with *follow a person by hand* on its own form — the two-requirement shape the
   option-4 trial used, chosen here because one requirement cannot bind two components over one
   type (the DQ-64 no-overlap rule refused the option-3 shape).
6. **Origin of Follow = `seeded`, one-time** (flagged above).
7. **The identifier fields stay `external-id`** (the 2026-08-24 reading, unchanged).
8. **The menu is placed on every page, detail pages included**, and no landing page is set
   (the co-spec names none).

Not invented: no dedupe, no everyone's-recommendations read, no live Bluesky link, no
landing page.

### Consultation log (the allowed-but-logged rule, `driving.md`)

Free and unlogged: `driving.md`, the answer-shape catalog, the session file, and the previous
session's `drive.sh` harness.

0. **Before the session (preparation, not floor-driven; instructed by the run brief):** read
   the 2026-08-24 session transcript (to reuse its 104 answers), the option-3 trial transcript
   (`../appspec-wizard-trials/dq66-opt3/sessions/trial-22.json`, for round 2–4 answers grounded
   in the co-spec), and `notes/trials/dq-66/comparison.md` (for the readings the trials took).
   Not a legibility finding — a real builder would not be re-driving a session.
1. **At the method question (T16, `r-see-movie-recs`), before declaring the wall** — read
   `schema/v0.md`'s `methods[]` definition (`served`, `input`, `derivesFrom`) to confirm that
   no slot carries a caller-relative filter and that `derivesFrom` pairs with `computed` only.
   **Legibility finding:** the question as presented says only "how it is served (an
   aggregation across everyone, or a derivation)" and lists no slots at all, so a real builder
   cannot tell from the screen whether "only from people I follow" can be declared — they would
   most likely pick "aggregation" and type the restriction into the free-text box, which is
   exactly the reading this run declined to take.

No engine or template source was read during the session.

## Run record — driven session 2026-08-28: **emitted**

Session file: `../appspec-wizard/sessions/22-if-you-like.json` — 317 transcript entries:
313 questions, 4 user events (three new-line-of-thought, one request-generation),
**0 rejected payloads**, no wall. Emitted document:
`../appspec-wizard/sessions/22-if-you-like.appspec.json`. The walled 2026-08-27 session was
archived to `../appspec-wizard/sessions/archive/22-if-you-like.2026-08-27-dq67-wall.json`.

**What this run was.** After the user ruled DQ-67 as option 1 — a caller-relative `scope`
slot on aggregation methods ("keep only records whose author is in one of the caller's own
collections"; ruling at the bottom of `notes/decisions.md`, 2026-08-28) — the option-1
trial's engine changes were lifted onto the engine repo's main (`src/types/appspec.ts`,
`src/templates/t16-method.ts`, `src/engine/engine.test.ts`, `docs/replay-authoring.md`;
typecheck clean, 169 tests pass, replays included). #22 was then re-driven to emission on
main by replaying the option-1 trial's full 317-step transcript
(`../appspec-wizard-trials/dq67-opt1/sessions/trial-22.json`) into a fresh session, with
the floor asserted to match the trial at every question step. **This was a mechanical
replay of the already-agreed trial path, not a fresh interview — no new product decisions
were made.** Zero floor mismatches; the transcript and the emitted document are
byte-identical to the trial's (`trial-22.appspec.json`).

**Outcome.** Emitted: 4 answers, 28 requirements, 13 data types, 12 methods, 28
components, 13 views. All four co-spec rounds expressed. Pressure point 1 — the
follows-filtered lens, where the 2026-08-27 run walled — is expressed as six scoped
aggregation methods (steps 274–279): each `served: appview` with the kind's thing as
`input` and `scope: { by: "author", in: { dt-follow, person } }`, encoding co-spec
decisions 8–10 (direct follows only; the app's own Follow records; the only lens — no
unscoped recommendations method exists). Steps 280–316 formed the twelve recommendation
components (list + form per kind), their realizations, drill-downs, and placements; no
page was added, so the menu question did not re-fire. The generation gate
(request-generation, step 317) surfaced **no** items — nothing unbound, nothing unplaced,
no unreachable page — and finish emitted. Full detail: `notes/trials/dq-67/option-1.md`
§ 4.

**Carried over from the trial, noted-not-invented** (the DQ-67 ruling's "left open" list
carries them for the user): (1) the co-spec never says what selecting a recommendation
does — the drill-down question on each recommendations list was answered `nothing` rather
than invent a navigation; (2) no component shows a thing's own fields (title, year,
director…) on its detail page — implied by the co-spec's view sketch but asked for by no
requirement, and emission accepted the page as complete. Also carried: the scoped method's
`input` (the movie on the page) reaches the page only by sitting on it — co-location, the
same shape as #6's reviews-on-a-place page, precedent rather than a finding.

**Consultation log:** the trial's (`notes/trials/dq-67/option-1.md` § 6). This replay
consulted nothing new — every answer was the trial's, delivered against an asserted
matching floor.
