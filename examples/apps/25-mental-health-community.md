# Example #25 — Mental health community (public, divided by concern; resources, ideas, "this helped me")

**Status: `in-progress` — re-driven whole to emission 2026-09-04 on the typed-inputs landing branch (`../appspec-wizard-trials/typed-inputs/sessions/25-mental-health-community.typed-inputs.json`; DQ-69 ruled 2026-09-04 with DQ-70: the division feed is one read with a typed `division` input starting from the saved default and fed live by the picker, a two-type return, the helped-count facet, and a declared sort); `complete` once the landing merges to engine main and the pair is propagated, with the coverage-matrix entry made then. Walled 2026-08-29 at the read question → DQ-69; co-spec agreed 2026-08-29, amended 2026-09-04.** Drafted from `examples/ideas/25-mental-health-community.md`
and settled with the user in a one-guess-at-a-time walkthrough the same day; the alternatives each
decision did not pick are kept so the reasoning stays visible. Not yet in `examples/queue.md`
(row written at `/wrap-up` 2026-08-29).

A **driven** example like #22 and #24: through the real engine in `../appspec-wizard` via the
headless driver, under **block-on-Red** (a wall stops the run and is recorded verbatim in this file;
never scripted around). No fixture, no target coverage; the outcome is the deliverable. A roadmap-B
app: any wall it hits is a finding. **It contains no caller-scoped read, so it does not wait on
DQ-68** — it is runnable while #24 is blocked.

## Definition (agreed intent)

A **public** community for people dealing with mental-health concerns, organized into
**divisions** — one per kind of concern. In a division people post **resources** (a book, an
article, a practice, a person, a service, an app — with a link and a line on why it helped) and
**ideas** (a thought, a thing that helped, a question for others). Anyone can mark a resource or an
idea **"this helped me"**; the count and who marked it show beside the post, so useful things rise.
Each person can set a **default division** so the app opens where they care about. No comments,
no moderation, no invites — the private counterpart (#26) is a separate app this one does not
reference.

**Why the user wanted it** (from the corrective reply): boards for mental-health resources exist
in centralized places; they should probably exist on a decentralized protocol too.

Stated to the wizard: *"People share mental-health resources and ideas, each in a division for one
kind of concern, and mark the ones that helped them."* — *"I can see what I have posted."* —
*"The app remembers which division I want to see first."*

## Settled product decisions (agreed 2026-08-29)

1. **Divisions are a fixed closed choice on every post — `division`, one of anxiety / depression /
   grief / recovery / neurodivergence / relationships / general** (the user kept the placeholder
   list). The same shape as #24's `kind`, with the same evolution caveat (adding a division later
   edits a value list, not yet a ratified evolution step — #24's session two is that forcing
   example; this app need not repeat it). *Alternative not picked:* divisions as records anyone
   can create. Not picked because the divisions are the app's structure, and an open list needs
   someone to own each one.

2. **Two post types, `Resource` and `Idea`, not one `Post` with a kind.** A resource has a title,
   a type, an optional link, and an optional "why it helped"; an idea is just text. *Alternative
   not picked:* one `Post` type with `kind: resource | idea` and an optional link, as #24 did for
   requests. Not picked because the two differ in fields, and because it lets the runs compare
   "one type with a kind" (#24) against "two types" (#25) for a similar need.

3. **A bare "this helped me" mark; no comments.** A `Helped` record in the marker's own repo,
   pointing at a resource or an idea, nothing else; one per person per post, enforced by the app;
   the post shows the count and who marked it. *Alternative not picked:* comments (a short text
   pointing at a post). The user flipped the draft — which had comments and no mark — to the mark
   and no comments: this board is for surfacing what helps, not for discussion.

4. **Resources carry a `type` — book / article / practice / person / service / app / other** (a
   closed choice; "person" covers a therapist or coach, "service" a hotline or clinic).
   *Alternative not picked:* an open text type. Not picked because the list is short and the
   division page benefits from grouping by it.

5. **No invites in this app.** The draft bridged to #26 with public invite posts; the user wanted
   invites to be *private, user-to-user* (click a name, send one — perhaps over Bluesky DMs). In
   this framework every record is a public one in its author's repo, so a private invite has no
   honest home in a public app; a Bluesky DM would be a procedure served by an outside engine —
   a slot the vocabulary names but no example has exercised, and no such published engine exists.
   Rather than make a first roadmap-B app the forcing example for external actions, **invites move
   to #26**, where inviting someone *is* adding them to the community. This app does not reference
   #26 at all. *Alternative not picked:* public invite posts in a division (the draft). Rejected by
   the user: not private.

6. **No moderation, no division owners, no membership.** Reading is open; writing is any
   logged-in user. *Alternative not picked:* per-division moderators who can hide posts. Not
   picked because nothing asks for it and it is a separate app's worth of behavior-by-reference.

7. **Four pages: divisions → division page → my posts; plus settings.** The **division page**
   shows that division's resources and ideas newest first, each with its "helped me" count, the
   names of who marked it, and the mark button; and the two post forms. **My posts** lists what I
   have posted. **Settings** holds the default division. **No post page** — a resource is a link
   and a line; there is nothing more to show on its own page (the user dropped it). Menu chrome
   (DQ-66): Divisions, My posts, Settings. *Alternative not picked:* one mixed feed across all
   divisions with a filter. Not picked because the divisions are the structure.
   **Amended 2026-09-04 (DQ-69 question 6):** the division page also carries a **division picker**,
   so the reader can switch division on the page; the page's *division* input then has both a
   starting source (the remembered default) and a live source (the picker) — the same shape as
   #24's switchable kind. The feed is declared **sorted by `createdAt`, newest first**, not in prose.

8. **The default division is an ordinary per-user singleton `Settings` record** with one field
   (DQ-32, the same shape as #24's `defaultKind` and #8's `defaultView`), driving which division
   the app opens on. Public in the user's repo. **Restated 2026-09-04:** the setting is the
   *starting source* of the division page's typed `division` input — a declared fact on the input,
   not a `parameterizes` connection from the settings form (that connection is the live, do-ui half).

9. **Nothing already decided or explicitly unwanted** beyond the above (user, 2026-08-29).

10. **Drive whole, aim to emit.** One session. Any wall stops it.

## Data sketch (agreed fields)

Field types from the schema's closed set. `!` required, `?` optional. Every type is a brand-new
lexicon; every record is written only by its owner.

- **Resource** — `title:text!`, `type:enum(book | article | practice | person | service | app | other)!`,
  `link:text?`, `why:text?`, `division:enum(anxiety | depression | grief | recovery | neurodivergence | relationships | general)!`,
  `createdAt:datetime!` (added 2026-09-04 — the author-stated time "newest first" sorts by; atproto
  records carry no timestamp of their own). Collection; public.
- **Idea** — `body:text!`, `division:enum(…)!`, `createdAt:datetime!` (added 2026-09-04). Collection; public.
- **Helped** — `resource:reference(Resource)?`, `idea:reference(Idea)?` (exactly one — app-level
  rule). Collection in the marker's repo; public.
- **Settings** — `defaultDivision:enum(…)!`. Singleton; owner-only written.

Not in the sketch, on purpose: no comments; no invites; no moderation records; no tags beyond
`division` and `type`.

## Provisional model sketch — pre-interview, NOT decided; the engine leads

*(Orientation only. Driving rules apply: answer each question as it comes, from this co-spec.)*

- **Topology (the #6 / #24 shape):** every record lives in its author's repo; a division's posts,
  and the marks on each post, are cross-repo aggregations (appview reads, the method question's
  territory). No read is scoped to the caller — "my posts" is read straight from my own records.
- **Requirements, roughly:** browse a division's resources and ideas with their helped counts
  and markers (read, gathered); post a resource / post an idea (do-data); mark a post helped
  (do-data); see my own posts (read, own records); set the default division (do-data, singleton),
  which drives the division page (the DQ-32 `parameterizes` edge).
- **Views, roughly:** divisions → division page (parameterized by the chosen division; opens on
  the default); my posts; settings; menu chrome.

## Anticipated pressure points (candidate walls — report, never resolve mid-run)

1. **A mark that points at one of two types.** `Helped` targets a Resource *or* an Idea. Two
   optional references with an app-level "exactly one" rule is the proposal; if the flow wants a
   single reference with a union target, or two Helped types, that is a finding.
2. **Count-and-list per row.** Each post on the division page shows its helped count *and* who
   marked it — an aggregation whose value is per item of a list, not per page. #24 shows a
   supporter list on a request page (one item); here it is one per row. Whether that is one
   method, one per type, or something the flow cannot say.
3. **The division page as one view parameterized by a field value**, opened on the remembered
   default (the DQ-32 edge from a settings singleton). #24's round 4 reached this in the DQ-68
   trials: the option-2 driver drew the wire from a do-data form, which the flow prose reserves for
   do-ui inputs (flagged for separate queuing); the option-3 driver found no door. Expect the same
   fork here — report which reading the floor allows.
4. **Two post types on one page, newest first, interleaved.** Whether a view can list two
   components as one stream or only side by side (the same family as #24's board).

## Run protocol

As #24: driven through the headless driver (`../appspec-wizard/docs/driving.md`), block-on-Red,
consultation allowed-but-logged. One session, aim to emit. Run records append below this line.

## Run record — driven session 2026-08-29: **wall** (pressure points 2 + 4 → **DQ-69**, promoted 2026-08-29)

Session file (full transcript + structured wall outcome):
`../appspec-wizard/sessions/25-mental-health-community.json` — 47 transcript entries: 46 questions,
**0 user events**, **0 rejected payloads**, 1 wall (step 47). No document was emitted. Engine at
`main` `0ca910a`. No corrupted attempt this time: recovery snapshots were taken before each
first-of-its-kind payload and deleted unused.

**What this run was.** The second driven session of an idea-list app (roadmap B), and the first that
does not touch a caller-scoped read: a fresh interview through the real engine, block-on-Red, answering
only from the co-spec above, entering intent in the three "Stated to the wizard" rounds. The engine led;
nothing was pre-planned. Only round 1 was entered; the wall came before the round's first grouping
question, so rounds 2 (my posts) and 3 (the remembered default division) were never reached.

**Outcome.** Walled at the **method question (T16)** for the app's main read — *browse a division: its
resources and ideas, newest first, each with its "this helped me" count and the names of who marked
it* (r1) — with `no-legal-answer` declared verbatim (below). The document at the wall: **1 answer, 4
requirements, 3 data types (Resource, Idea, Helped), 0 methods, 0 components, 0 views.** All four
requirements are data-bound (r1 to all three types; r2 Resource; r3 Idea; r4 Helped); none has a
component, because the method question fires ahead of the round's grouping questions.

Plain story of the wall. The division page is the whole app: one list, newest first, mixing two
kinds of post (resources and ideas), showing beside each post how many people marked it "helped me"
and who they were. Every post and every mark lives in its author's own repo, so the page is gathered
across everyone — an appview query, which the flow models as a *method*. The method question asks
"what does it return?", and the answer slot names exactly one record type. Resources and ideas are two
types. Naming either one misdescribes half the rows; leaving it blank is allowed but says nothing. The
count beside each post is a value no record holds (it is "how many Helped records point at this
post"), and nothing in the method's vocabulary says "each row also carries this". And the one
parameter the page takes — which division — is a value of a field, while the method's parameter
slot takes a record type (the same gap #24's board reported as a finding). The flow does have a
"one list over several types" idea (the DQ-31 union render), but the schema restricts it to lists of
the reader's *own* records, not a cross-repo gather, so it cannot carry this page.

How the four anticipated pressure points played out:

1. **A mark that points at one of two types — passed without a question.** Helped was authored as
   the co-spec proposed: two optional `reference` fields, `resource → Resource` and `idea → Idea`.
   The add-a-field question listed "reference to Resource" and "reference to Idea" among its choices,
   so nothing had to be guessed (finding 2). Nothing asked about the "exactly one of the two" rule; it
   lives only in r4's description. Not a wall; a fit note — the rule has no slot.
2. **Count-and-list per row — walled** (part (b) of the need). The read reached its method question
   and the vocabulary has no way to say "each returned post carries an aggregate over the Helped
   records pointing at it". Whether it is one method or one per type never became askable: one T16
   fires per read, so "one per type" is unreachable from this floor.
3. **The division page parameterized by a field value, opened on the default — not reached** as a
   view (round 3 was never entered, so no Settings singleton and no DQ-32 edge). Its filter half
   surfaced at the wall as need (c): the method's `input` takes a record type, and the division is an
   enum value.
4. **Two post types on one page, interleaved — walled** (part (a) of the need), and one question
   earlier than the co-spec expected: at the method's return type, before any view or component
   question could ask whether one list may hold two components. The schema's DQ-31 union (one
   component over several member types) is the component-side answer, but it is by its own words a
   display-time union over the caller's own single-writer collections, not an appview aggregation.

### The wall (verbatim)

Floor, as presented (transcript step 47; target `r1`, answer `a1`):

> **Author an appview/computed query method and bind it to its read** (T16)
> Is this an existing query of this app, or a new one? If new: name it, its kind, how it is served (an aggregation across everyone, or a derivation), what it returns, and its caller parameter if any. If it is an aggregation: does it gather from everyone, or only from records whose author (or one of their fields) is in one of YOUR OWN collections — and if so, which collection and which field of it holds the allowed values? Default engine: the app's own — or pick a published engine by DID.
> Guidance: An aggregation's scope (only from people in my Follow list, only things in my Blocked list, …) is a declaration, not a filter you build: name the caller-owned collection and its field, and the engine keeps only records whose author (or named field) is one of that field's values for whoever is asking. The parameter (a movie, a place) is still the one caller parameter; the scope is about the caller's own records, not a parameter. Leave it out to gather from everyone.
> Choices: new, query, procedure, served: appview / computed / unset, scope in: dt-resource.title, scope in: dt-resource.type, scope in: dt-resource.link, scope in: dt-resource.why, scope in: dt-resource.division, scope in: dt-idea.body, scope in: dt-idea.division, scope in: dt-helped.resource, scope in: dt-helped.idea
> Groups: Shared collections (everyone contributes; gathered from everyone): dt-resource.title, dt-resource.type, dt-resource.link, dt-resource.why, dt-resource.division, dt-idea.body, dt-idea.division, dt-helped.resource, dt-helped.idea

`need`, as declared:

> The read on the floor is 'Browse a division: its resources and ideas, newest first, each with its "this helped me" count and the names of who marked it' (r1) — the app's main page. It is an aggregation across everyone's repos (every Resource, Idea and Helped record lives in its author's repo) that returns ONE list mixing TWO record types (Resource and Idea, interleaved newest first), keeps only the posts whose 'division' field equals the division the reader chose, and attaches to EACH returned post a value present in no record: how many Helped records point at it and who wrote them. No presented option expresses it. The authoring arm's 'returns' slot is {dataTypeId, list} — exactly one type — so returning Resource mis-declares every Idea row and vice versa; a query with 'returns' absent is legal but leaves the read's output undeclared (the component's render derives from 'returns'), which carries the read's defining shape into free text. One T16 fires per read, so 'one method per type' is not reachable from this floor either (the bind-existing arm needs a prior method, and there is none). served:'computed' would be honest about the count (a derived value) but still returns one type and would mis-declare the plain collect of the posts. The component-side union render (DQ-31, T12's union:{memberTypeIds, renderBy}) is by the schema's own words a display-time union over the caller's OWN single-writer collections, not a cross-repo aggregation — so it cannot take the served:'appview' half of this read. The per-division filter has no slot at all: 'input' takes a record type as the one caller parameter, and this read's parameter is an enum value of a field (division), the same gap #24's board reported as a finding. The need: (a) a way for an aggregation's return to name a closed set of record types (a union return, the server-side counterpart of DQ-31's client-side union) — e.g. returns:{dataTypeIds:[...], list:true}; (b) a way to say that each returned row carries an aggregate over a second type pointing at it (the Helped count and its authors) — a per-row derived facet, not a second read; and (c), lesser and already known from #24, a parameter that is a field value rather than a record. Or a ruling that a mixed-type division feed must be modeled as one read per type (two T16s, two components side by side — which the co-spec's pressure point 4 names as the alternative) and the count as its own read, with the co-spec's 'one stream' surrendered. Pressure points 2 and 4 of the co-spec, together; first exercise of a two-type aggregated read in any driven run (#22's and #24's aggregations each return one type).

### Interpretive readings (the co-spec does not settle these; recorded, not invented)

1. **Round 1 was broken into four requirements**: one read (the division browse, r1) and three
   do-data (post a resource r2, post an idea r3, mark helped r4) — the co-spec's "requirements,
   roughly" list, taken literally. The alternative granularity — one read per post type, plus a
   separate read for the counts — is exactly what the wall's fallback ruling would force; it was not
   taken because the co-spec's pressure point 4 names "one stream" as the intent.
2. **The browse read involves all three types** (Resource, Idea, Helped): the marks are part of what
   the page shows, so Helped was attached to r1 rather than modeled as a separate read.
3. **Every type is a single-writer collection with manual origin** — the #6/#22/#24 reading, carried
   free from #24's run record; no consultation was needed for it.
4. **The archetype is `mixed`** (people post and mark; people browse for what helped others).
5. **Not invented:** no "exactly one of resource/idea" slot on Helped (the rule stays in r4's
   text); no dedupe of marks beyond r4's text; no landing page, no menu, no Settings (never reached).

### Consultation log (the allowed-but-logged rule, `driving.md`)

Free and unlogged: `driving.md`, the answer-shape catalog, this session's file, #24's and #22's run
records and #22's `drive.sh` harness (all named free by the run brief).

1. **At the method question (T16, `r1`), before declaring the wall** — read `schema/v0.md`'s
   `methods[]` block (`served`, `returns`, `input`, `derivesFrom`), its `components[].bindings`
   block (`methodIds`, `union`), the T16 template's source (`src/templates/t16-method.ts`: its
   answer type, the `existing` arm, what it refuses), the one fixture that uses a union render
   (`fixtures/08-interests-calendar.appspec.json`), and the engine's `holes()` (`src/engine/engine.ts`,
   what emission refuses). **Why the presentation wasn't enough:** the prompt says "what it returns"
   without saying it must be one type; the catalog's `returns?:{dataTypeId, list}` implies one type
   but is optional, and neither says whether a returns-less query is refused at emission, whether a
   read may bind two methods, or whether the DQ-31 union render may sit on an aggregation. All four
   answers were needed to know that no legal payload was honest. **Legibility finding:** a real
   builder at this screen would see "what it returns", answer "resources and ideas", and have no
   place to put the second one — the screen gives no hint that a return is single-typed.

No other engine or template source, no other fixture, and no design-repo note beyond this co-spec was
read. Everything before T16 was answered from the questions as presented plus the catalog.

### Findings

1. **The wall is a two-type aggregation with a per-row aggregate — the vocabulary has neither.** Plain
   story: the division page lists resources and ideas together, newest first, with a helped count and
   marker names beside each. The method vocabulary returns one record type, has no "each row also
   carries" slot, and takes a record type (not a field value) as its parameter; the schema's union
   render is reserved for the reader's own records. The minimal extensions are named in the need: a
   union return, a per-row aggregate facet, a field-value parameter. The alternative ruling is also
   named: one read per type, counts as their own read, and the "one stream" the user asked for is
   given up. Which is the user's to decide. Note the wall came at the method question, *before* any
   component or view question — so pressure point 4's "can a view hold two components as one
   stream?" was never asked; the return type blocked first.
2. **"Reference to <type>" now appears among the field-type choices.** #24's finding 4 said the
   add-a-field question offered no way to point at one of the app's own types. At `0ca910a`, once
   Resource and Idea existed, Helped's field question listed "reference to Resource" and "reference to
   Idea" beside the eight base types. Either the choices were added between runs or #24's field
   questions were read before the referenced type existed; either way the gap does not reproduce here.
3. **The field loop is still interrupted after the first field** (#24's finding 3, reproduced three
   times): after `title`, `body`, and `resource`, the engine asked "who writes this data?" and "where
   do records come from?" before returning to "add a field". The printed `pending` list showed those
   two questions queued *after* the next field question, and they fired *before* it (#24's finding 8,
   reproduced) — the floor-check-before-answer discipline caught it each time.
4. **The enum values question fires immediately after its field**, with the field question's
   pending entry still listed; harmless, but a builder listing fields sees the list interrupted by
   "what are the possible states?" every time a choice field is added (four times here).
5. **The "exactly one of two references" rule has no slot** (pressure point 1): Helped's two optional
   references were accepted without comment, and nothing asked whether both may be empty or both set.
   A fit note, not a wall — the co-spec put the rule at app level on purpose — but it is the third app
   (after #24's conditional fields) whose cross-field rule lives only in requirement text.
6. **Co-spec granularity shaped the wall's location, not its existence.** Had round 1 been broken
   into separate reads per post type, the wall would have moved to the view question ("can one list
   interleave two components?") or to the count. The pressure points anticipated both routes; the
   run took the one the co-spec's "one stream" wording implied. A reviewer should read the wall as
   "the flow has no two-type feed", not "the driver picked the wrong granularity".

**Never reached:** the grouping (T15), realization (T12), drill-down (T11), placement (T20) and menu
(T10) questions for round 1; rounds 2 (my posts) and 3 (the Settings singleton and the DQ-32
`parameterizes` edge); the generation gate; emission.

## Run record — re-drive whole 2026-09-04 on the typed-inputs landing branch: **emitted** (DQ-69/70 applied)

Branch `land/typed-inputs` (worktree `../appspec-wizard-trials/typed-inputs`, commit `86886dd`;
report `notes/trials/typed-inputs/landing.md`). Session
`sessions/25-mental-health-community.typed-inputs.json` (+ `.appspec.json`): 105 entries, zero
rejected answers, **no wall — emitted**: 4 types, **1 read**, 8 components, 3 views, a three-item
menu.

- **Re-expression.** The 2026-08-29 session's steps 1–46 re-expressed mechanically (the per-type
  topology steps dropped; `readServing: aggregated` → `readFrom: network`), plus the co-spec
  amendment: `createdAt` (a required date) on Resource and on Idea. Floor matched at all 45 answers.
- **The old wall cleared in one answer.** The feed read returns Resource and Idea as one list,
  takes a `division` input (one value of Resource.division), carries the "this helped me" facet
  (count and authors of Helped records pointing at the row), and sorts by `createdAt` descending.
- **Rounds.** Round 1 as the option-1 trial drove it (the feed a plain list, one Division view).
  Round 2 (my posts): a self read over both types, union-rendered by `createdAt` (a reading; the
  co-spec names no ordering). Round 3 (the remembered default): the Settings singleton, then the
  revisit door set the feed input's starting source to `Settings.defaultDivision`; the settings
  form is a plain group. Round 4 (the picker, from the amendment's sentence): a do-ui control
  declaring its own `division` input from the same saved field, wired live into the feed.
- **Co-spec gaps and readings.** The picker has no "stated to the wizard" sentence (driven from the
  amendment's own words, as a fourth round); "my posts" names no ordering (`createdAt` taken); the
  picker realized as `open` with the driver's description; the division input is typed on
  Resource's field though Idea's has the same values (no rule ties a field-value input to the
  returned types — see the report § 7).
- **Pressure points.** 1 passed as before (the exactly-one-target rule still in prose); 2 → the
  facet; 3 → the typed input with both sources; 4 → the multi-type return.
