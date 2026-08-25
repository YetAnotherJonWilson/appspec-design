# Example #22 — "If you like…" (social recommendation catalog) — the first driven app

**Status: `draft` — co-spec drafted 2026-08-23, awaiting user sign-off.** Not a slate example: #22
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
