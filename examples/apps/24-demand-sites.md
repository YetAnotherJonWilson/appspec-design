# Example #24 — "Demand" board (people register what they want; makers see the demand)

**Status: `in-progress` — round 4 re-driven to emission 2026-09-04 on the typed-inputs landing branch (`../appspec-wizard-trials/typed-inputs/sessions/24-demand-sites.typed-inputs.json`; DQ-69/70 applied: the board read's `kind` input starts from `Settings.defaultKind`, no live wire — no switcher is in any intent sentence); canonical once the landing merges to engine main and the pair is propagated; session two (the value-list edit) next. Co-spec agreed 2026-08-29; walls: 2026-08-29 → DQ-68, 2026-08-30 → DQ-71; DQ-70 raised 2026-09-03, ruled 2026-09-04.** Drafted from `examples/ideas/24-demand-sites.md` (the
first idea-list app, roadmap B) and corrected by the user in one reply; the alternatives each
decision did not pick are kept so the reasoning stays visible. Queued in `examples/queue.md`; run record below.


Like #22 and #23 this is a **driven** example: it goes through the real engine in `../appspec-wizard`
via the headless driver, under **block-on-Red** (a wall stops the run and goes to
`notes/decisions-queue.md` with the transcript; never scripted around). No fixture, no target
coverage; the outcome — emitted, wall, or abandoned — is the deliverable. It is the first app not
designed to exercise a gap, so *any* wall it hits is a roadmap-B finding.

## Definition (agreed intent, from the idea file)

A **demand board**. People post **requests** for something they want to exist or happen, and others
who want the same thing **join** the request, so whoever could make it happen can see how much
demand there is. One app, three **kinds** of request: **performer(s)** — comedian, musician/band,
magician, or other — asked to come and perform somewhere; an **app** someone should build; a
**product** someone should make or offer. Supporters of a performer request say **where they are**
(a comedian wants 300 people in Minneapolis, not 300 people somewhere); supporters of app and
product requests just add themselves. The **poster owns** the request and posts its updates; the
performer/developer/maker has no special role — it is a public board. Two things are wanted on top:
two similar requests can be **merged** (by asking the owner), and a request's owner can **grant
ownership or co-ownership** to another user, typically the actual performer. Each person can set a
**default kind** so the app opens on the board they care about. New kinds must be addable later
without breaking existing requests; the user chose **one Request type with a `kind` field** over a
type per kind, knowing that editing that field's value list is not yet a ratified evolution step.

Stated to the wizard: *"People post requests for a performer, an app, or a product, and others join
a request to show demand; performer supporters say where they are."* — *"I own the requests I
posted: I post updates on them, mark them fulfilled, and can hand them to someone else."* —
*"I can ask the owner of a similar request to merge it with mine, or ask for ownership of one."* —
*"The app remembers which kind I want to see first."*

## Settled product decisions (agreed 2026-08-29)

1. **One `Request` type, `kind` a closed choice of performer / app / product** (agreed). Performer
   sub-type (comedian / musician-band / magician / other) is a **second, optional choice field**
   that only means something when kind is performer. *Alternative not picked:* fold the sub-types
   into `kind` itself (performer-comedian, performer-band, …). Rejected: it multiplies the list the
   user wants to keep short and addable, and makes "show me all performer requests" a
   multi-value filter. The "only when performer" rule is app-level validation, beneath the spec
   (the schema already says so for sibling-enum constraints).

2. **A request is fully described by plain fields — title, a free-text description, kind, sub-type,
   and a status of open / fulfilled**. The target is named in the title
   ("Comedian X in Minneapolis"), not a record. *Alternative not picked:* a separate Performer /
   Maker catalog type that requests point at, as #22's catalogs do. Rejected: the idea file says
   the target has no role, and a catalog would bring #22's dedupe problem for no gain.

3. **"Me too" is a bare join: a `Support` record in the supporter's own repo, pointing at the
   request, with a location on performer requests and nothing else.** One support per person per
   request, enforced by the app. *Alternative not picked:* an optional "I would attend / pay /
   use" choice on the support. The user chose the bare count.

4. **Who joined is public.** A support is a record in the supporter's repo, readable by anyone;
   the request page shows the count and the list. *Alternative not picked:* count only. Not
   picked because hiding the list is not expressible without the C6 Spaces work, and a performer
   showing a venue "these people" is stronger than "this number."

5. **Owner updates are a separate `Update` type** — a short text, pointing at the request, in the
   writer's repo. *Alternative not picked:* a list-of-updates field on the Request itself. Not
   picked because a co-owner (decision 7) must be able to post updates too, and they cannot write
   into the original owner's record; separate records let the app show updates from the owner and
   from anyone the owner granted. Fulfilment is the owner flipping `status`, not an update.

6. **Merging is recorded in both records, plus an ask.** *(Amended 2026-08-30, mid-DQ-71;
   originally a one-sided link, agreed 2026-08-29.)* The owner of the request being absorbed sets
   `mergedInto` on their own request, and the absorbing request's owner accepts by adding that
   request to a `mergedFrom` list on theirs — each owner writes only their own record, so a merge
   appears in both. The app shows the absorbed request as merged and counts its supporters toward
   the absorbing request. The user's two reasons for both sides (2026-08-30): a one-sided claim
   lets anyone attach their request — and its supporters — to any target without the target
   owner's consent, polluting the count; and the absorbing record's own `mergedFrom` list lets a
   page (or a plain client) find the merged-in requests by following the record's own links,
   instead of searching everyone's records for claims pointing at it. The *ask* is unchanged: an
   `Ask` record in the asker's repo pointing at the target request (kind: merge, naming the
   asker's own request; or kind: ownership); the target's owner sees asks aimed at any of their
   requests and acts by hand. **The counting rule (settled 2026-09-02):** the count follows
   `mergedFrom` links **through chains** — when A was merged into B and B into C, C's count
   includes A's supporters — and a link counts only when **both sides recorded it** (B's
   `mergedFrom` lists A *and* A's `mergedInto` points at B), so extending a chain needs both
   owners' consent and the whole chain is verifiable by reading the two signed records at each
   link. Supporters are **deduplicated by identity** (someone who supported A and B counts once),
   and the count is **computed at read time** from live records. *Alternatives not picked:* the
   one-sided link (superseded by this amendment); one hop only (a person who supported A wanted
   the same thing C now represents); `mergedFrom` alone as authoritative (an owner in the chain
   could list requests that never consented, and later absorbers would inherit the inflation); a
   snapshot folded in at merge time (the count would stop being recomputable from live records —
   withdrawn supports would still count — and accepting a merge would need a new
   compute-and-write-on-action construct); no ask record — people ask out of band — which stays
   the fallback if the ask record proves to be a wall.

7. **Ownership is granted, never moved.** A record cannot change repos, so "transfer" means the
   owner writes an `OwnershipGrant` naming the grantee, and the app treats the grantee's updates
   and status changes as official. Co-ownership is a grant; sole transfer is a grant plus the
   original owner stepping back. *Alternative not picked:* copy the request into the grantee's
   repo and merge the old one into it (decisions 6 as the transfer mechanism). Rejected as the
   first cut: it loses nothing the grant does not, and the grant is one record with no copying.

8. **Four views.** A **board** listing open requests, filtered to one kind (the remembered
   default kind, switchable); a **request page** (detail, supporters + count, updates, join form,
   ask form); **my requests** (my own requests, asks aimed at them, grant form); **settings**
   (the default kind). *Alternative not picked:* one page per kind as three top-level boards.
   Not picked because the kind is a field, so one board with a filter is the honest shape — and
   how the flow expresses "filter this list by a field value" is itself a thing to find out.

9. **Two driven sessions: emit first, then try to add a fourth kind.** Session one drives the
   whole app as above and expects to emit. Session two re-enters the emitted spec to add a kind
   (say, **event** — "we want festival X to come here") and expects to **wall**, because editing
   an existing field's value list is a stubbed evolution step (only field addition, DQ-52, is
   ratified). That wall is the forcing example the user chose decision 1 knowing about.
   *Alternative not picked:* leave evolution untested in this run. Not picked because roadmap B's
   purpose is to find exactly this kind of gap with a real app rather than a designed one.

10. **Default kind is an ordinary per-user singleton `Settings` record** with one field (agreed;
    DQ-32, the same shape as #8's `defaultView`). Public in the user's repo; privacy does not
    matter for a category preference. **Restated 2026-09-04 (DQ-70):** the board's read declares a
    typed `kind` input (one value of `Request.kind`); the setting's `defaultKind` is that input's
    *starting source*; the board's kind switch, if authored as a do-ui control, is its *live source*
    via the existing `parameterizes` connection. The 2026-09-03 emission's form→board edge is the
    shape this replaces.

How 6 and 7 fit together: 6 is about **two requests becoming one** (each owner records the merge
on their own side); 7 is about **one request gaining a second official voice** (the
owner writes a grant). They touch different records and never conflict; the single `Ask` type
serves both, with its `kind` saying which is being asked for.

## Data sketch (proposed fields — part of the sign-off)

Field types from the schema's closed set. `!` required, `?` optional. Every type is a brand-new
lexicon; nothing adopted from the network. Every record is written only by its owner.

- **Request** — `title:text!`, `description:text?`, `kind:enum(performer | app | product)!`,
  `performerType:enum(comedian | musician-band | magician | other)?`,
  `status:enum(open | fulfilled)!`, `mergedInto:reference(Request)?`,
  `mergedFrom:list-of-reference(Request)?` (added 2026-08-30 with decision 6's amendment;
  whether the field menu offers a list of references is a re-trial finding). Collection; public.
- **Support** — `request:reference(Request)!` (cross-repo, as #6's Review→Place), `location:text?`
  (performer requests only — app-level rule). Collection in the supporter's repo; public.
- **Update** — `request:reference(Request)!`, `body:text!`. Collection in the writer's repo.
- **Ask** — `request:reference(Request)!` (the request the ask is aimed at),
  `kind:enum(merge | ownership)!`, `fromRequest:reference(Request)?` (merge asks: the asker's
  own request), `note:text?`. Collection in the asker's repo.
- **OwnershipGrant** — `request:reference(Request)!` (the owner's own), `grantee:<identity>!`.
  Collection in the owner's repo.
- **Settings** — `defaultKind:enum(performer | app | product)!`. Singleton; owner-only written.

Not in the sketch, on purpose: no performer/maker catalog; no private data; no dates or venues on
a request (the title carries them); no accept/decline record for an ask — acting is the answer.

## Provisional model sketch — pre-interview, NOT decided; the engine leads

*(Orientation only. Driving rules apply: answer each question as it comes, from this co-spec.)*

- **Topology (the #6 / #22 shape):** every record lives in its author's repo; "the board," "who
  supports this request," "updates on this request," and "asks aimed at my requests" are
  cross-repo aggregations (appview reads, T16 territory). The board is one aggregation over
  Request filtered to a kind; the last one is an aggregation **scoped to the caller** — asks whose
  `request` is in my own Request collection — which is DQ-67's `in` scope, never yet exercised.
- **Requirements, roughly:** browse the board by kind (read, gathered); post a request (do-data);
  join a request, with location on performer requests (do-data); see a request's supporters and updates (read,
  gathered); post an update / mark fulfilled / set mergedInto (do-data on own records); ask to
  merge or for ownership (do-data); see asks on my requests (read, gathered, caller-scoped); grant
  ownership (do-data); set default kind (do-data, singleton).
- **Views, roughly:** board → request page (drill-down, parameterized by the clicked item);
  my requests; settings; menu chrome (T10 now ruled by DQ-66).

## Anticipated pressure points (candidate walls — report, never resolve mid-run)

1. **Counting across a merge.** "Supporters of this request, including those of any request
   merged into it" is a read that follows a link. Whether that is a plain aggregation with a scope,
   or crosses DQ-21/DQ-26's collect-vs-derive line into a computed method, is for the engine to
   say. If no honest slot exists: wall.
2. **Asks aimed at my requests — DQ-67's `in` scope, first exercise.** The grammar is minimal by
   design (one scope, positive, exercised for `by:"author"` only). This is the forcing example
   OQ9 was waiting for; a wall here is expected territory, not a surprise.
3. **Filtering the board by a field value** (kind), and by location for performers. #22 put
   "browse, filter, search" in the method description as beneath the spec's altitude; this app
   has a filter that *is* the app's structure (the default-kind preference drives it — the
   `parameterizes` edge from DQ-32). Whether that stays description or needs a slot is a finding.
4. **Cross-record conditional fields.** `location` on a Support only makes sense when the
   referenced Request is a performer request; `performerType` only when kind is performer. Both
   should be app-level validation with nothing to say in the spec — if the flow insists on saying
   something, report it.
5. **Co-ownership is behavior by reference.** "Treat the grantee's updates as official" is the app
   reading a grant and adjusting what it shows — implementation, per the meta-pattern boundary. If
   the flow has nowhere to put the grant's *purpose*, that is a fit finding, not a wall.
6. **Session two (decision 9): the value-list edit.** Expected wall; the transcript up to it is the
   deliverable.

## Run protocol

As #22: driven through the headless driver (`../appspec-wizard/docs/driving.md`), block-on-Red,
consultation allowed-but-logged. Session one aims to emit; session two re-enters to add a kind and
aims to wall. Run records append below this line.

## Run record — driven session 2026-08-29: **wall** (pressure point 2 → **DQ-68**, promoted 2026-08-29)

Session file (full transcript + structured wall outcome):
`../appspec-wizard/sessions/24-demand-sites.json` — 129 transcript entries: 126 questions, 2 user
events (both `new-line-of-thought`), **0 rejected payloads**, 1 wall (step 129). No document was
emitted. A first attempt, abandoned at step 52 after a mis-shaped placement answer corrupted the
document (finding 2 below), is kept as evidence at
`../appspec-wizard/sessions/24-demand-sites.attempt1-t20-shape.json`; the clean session replayed its
first 51 answers against an asserted matching floor, then continued fresh.

**What this run was.** The first driven session of the first idea-list app (roadmap B): a fresh
interview through the real engine on `main`, block-on-Red, answering only from the co-spec above, with
intent entered in the four "Stated to the wizard" rounds. The engine led; nothing was pre-planned. Three
of the four rounds were entered; the fourth (the remembered default kind) was never reached.

**Outcome.** Walled at the **method question (T16)** for *see the asks aimed at my requests* — the
caller-scoped read the co-spec flagged as pressure point 2 — with `no-legal-answer` declared verbatim
(below). The document at the wall: **3 answers, 13 requirements, 5 data types (Request, Support, Update,
OwnershipGrant, Ask), 3 methods (getBoard, getSupporters, getUpdates), 9 components, 3 views** (board,
request page, my requests) plus a two-item menu. Rounds 1 and 2 are complete and were placed; round 3's
four requirements are all data-bound but none has a component — their formation was queued behind the
method questions.

How the six anticipated pressure points played out:

1. **Counting across a merge — not reached.** The read *the supporter count and list include the
   supporters of any request merged into it* (r12) was declared, bound to Support **and** Request (it
   follows `mergedInto`), and marked gathered-across-everyone; its method question was queued behind
   the asks read's and never fired. Whether it has an honest slot is still open. (A driving note: r12
   was listed before r13 in the break-down, but method questions fire in the order the attach loops
   *close*, and r12's second attachment pushed its close after r13's.)
2. **Asks aimed at my requests — walled**, as expected territory. See the wall below.
3. **Filtering the board by a field value — expressed as description, not a slot.** The board's method
   (`getBoard`) is a plain everyone's aggregation returning Request; the one-kind-at-a-time filter, the
   open-only filter, and the exclusion of merged requests are sentences in its description. The method's
   `input` takes a record type ("a movie, a place"), not an enum value, and `scope` is about the caller's
   own collections — so nothing on the screen takes "kind". The default-kind preference driving it (the
   DQ-32 `parameterizes` edge) was in round 4, not reached. The location filter for performers was
   never asked about — supporters carry `location` as a plain optional field.
4. **Cross-record conditional fields — nothing said, as hoped.** `performerType` (only when kind is
   performer) and `location` (only on performer requests) were authored as plain optional fields; no
   question asked about the condition, which lives only in the requirement text.
5. **Co-ownership by reference — fit finding, no wall.** The grant's *purpose* ("the app treats the
   grantee's updates and status changes as official") has two homes, both free text: the grant
   requirement's description (r8) and `getUpdates`'s description. The type itself has none — the naming
   question takes only an id and a name.
6. **Session two — not started**; it needs an emitted document to re-enter.

### The wall (verbatim)

Floor, as presented (transcript step 129; target `r13`, answer `a3`):

> **Author an appview/computed query method and bind it to its read** (T16)
> Is this an existing query of this app, or a new one? If new: name it, its kind, how it is served (an aggregation across everyone, or a derivation), what it returns, and its caller parameter if any. If it is an aggregation: does it gather from everyone, or only from records whose author (or one of their fields) is in one of YOUR OWN collections — and if so, which collection and which field of it holds the allowed values? Default engine: the app's own — or pick a published engine by DID.
> Guidance: An aggregation's scope (only from people in my Follow list, only things in my Blocked list, …) is a declaration, not a filter you build: name the caller-owned collection and its field, and the engine keeps only records whose author (or named field) is one of that field's values for whoever is asking. The parameter (a movie, a place) is still the one caller parameter; the scope is about the caller's own records, not a parameter. Leave it out to gather from everyone.
> Choices: getBoard, getSupporters, getUpdates, new, query, procedure, served: appview / computed / unset, scope in: dt-ownership-grant.request, scope in: dt-ownership-grant.grantee, scope in: dt-request.title, scope in: dt-request.description, scope in: dt-request.kind, scope in: dt-request.performerType, scope in: dt-request.status, scope in: dt-request.mergedInto, scope in: dt-support.request, scope in: dt-support.location, scope in: dt-update.request, scope in: dt-update.body, scope in: dt-ask.request, scope in: dt-ask.kind, scope in: dt-ask.fromRequest, scope in: dt-ask.note
> Groups: Your own collections (lists each person keeps for themself — e.g. who you follow): dt-ownership-grant.request, dt-ownership-grant.grantee; Shared collections (everyone contributes; gathered from everyone): dt-request.title, dt-request.description, dt-request.kind, dt-request.performerType, dt-request.status, dt-request.mergedInto, dt-support.request, dt-support.location, dt-update.request, dt-update.body, dt-ask.request, dt-ask.kind, dt-ask.fromRequest, dt-ask.note

`need`, as declared:

> The read on the floor is 'see the asks aimed at my requests (merge asks and ownership asks), so I can act on them by hand' — an aggregation of EXISTING Ask records across everyone's repos, kept only where the Ask's 'request' field points at one of the CALLER's own Request records (the caller's Request collection, matched by record identity). The co-spec (decision 6) makes this the owner's only way to see asks; there is no everyone's-asks read. No presented option expresses it. served:appview gathers from everyone; its scope slot is the DQ-67 grammar — by:'author' or by:{field}, in:{dataTypeId, field} — which keeps records whose author or named field is a VALUE OF A FIELD of one of the caller's own records; the screen says so ('which collection and which field of it holds the allowed values') and lists every field of every type as a 'scope in:' choice. by:{field:'request'} is fine for the Ask side, but no field of Request holds a Request record's own identity (there is no id/uri field; the reference points at the record, not at a field), so no in.field is honest — every listed field (title, description, kind, performerType, status, mergedInto) would mis-declare the match. scope in dt-ownership-grant.request (the only collection the screen labels 'your own') is a different set: requests I was granted, not requests I posted. served:computed + derivesFrom would mis-declare a plain collect as a derivation (nothing is derived; the records are returned as they are). Binding an existing query (getBoard/getSupporters/getUpdates) is the wrong return type. Writing 'aimed at my requests' into the free-text description carries the read's defining lens outside the vocabulary, the reading DQ-67 declined. The need: a way for an aggregation's caller-relative scope to name the caller's own COLLECTION AS A SET OF RECORDS (match by record identity/reference) rather than a field's values — e.g. in:{dataTypeId} with field absent meaning 'the records themselves' — or a ruling that the 'in' scope stays field-only and this read lives elsewhere. First exercise of DQ-67's in-scope on a field-to-record match; #22's follows lens matched author DIDs against a text field, so no fixture covers it. A second read queued behind this one (r12, the supporter count following mergedInto) has not yet reached its method question.

### Interpretive readings (the co-spec does not settle these; recorded, not invented)

1. **The post-a-request form sits on the board page**, beside the list (#22's create-form precedent);
   the co-spec's view list names no page for it.
2. **The post-an-update form sits on the request page**, beside the updates list — the owner visits
   their request's page to write there; the co-spec names no page for it either.
3. **`OwnershipGrant.grantee` is a plain `text` field** (the sketch says `<identity>`; the field-type
   list has no identity type — #22's `Follow.person` reading).
4. **Mark-fulfilled lives on the my-requests list**: one list component binds *see my own requests*
   (r5, read straight from my own records) and *mark fulfilled* (r7) — #22's follow-list shape.
5. **The board is the landing page** and the menu (Board, My requests) sits on every page including
   the request page.
6. **Every type is a single-writer collection with manual origin** — the topology question's
   "single-writer (just me, in my own repo)" plus an everyone's aggregation on the method is the
   #6/#22 shape for "a public board"; no consultation was needed this time because #22's run record
   (free) already carried that reading.
7. **Not invented:** no dedupe of supports (app-level rule), no detail block for a request's own
   fields (finding 6), no landing page other than the board, no acting on an ask beyond the owner's
   own do-data requirements.

### Consultation log (the allowed-but-logged rule, `driving.md`)

Free and unlogged: `driving.md`, the answer-shape catalog, this session's file, #22's run records and
its `drive.sh` harness (both named free by the run brief).

1. **At the placement question (T20, `c-supporters`), after the first attempt's answer had corrupted
   the document** — read #22's session transcript (`sessions/22-if-you-like.json`) to learn the shape
   of a `views[]` entry (`{id, name, componentIds}`). **Legibility finding (driver-side):** the
   catalog's T20 line says the last placement "supplies all views with full, ordered `componentIds`"
   but never names the entry's keys; a real builder has a form here, so the gap is in the driver's
   stand-in for the UI, not the question — but the *silent acceptance* of the wrong shape is an engine
   robustness gap (finding 2).

No engine or template source, no fixture, and no design-repo note beyond this co-spec was read. The wall
was declared from the question's own presentation alone.

### Findings

1. **The wall is the DQ-67 grammar's `in` half meeting a record-identity match.** Plain story: the
   owner of a request needs to see the asks other people aimed at it. An ask is a record in the asker's
   repo pointing at the request. So the read is "all asks, kept only where the pointed-at request is one
   of *mine*". The engine's scope feature (from #22, DQ-67) can say "keep records whose author, or some
   field, is one of the values of a *field* in one of my own collections" — it matched people's DIDs
   against a `person` text field. Here the thing to match is the *request record itself*, and a record
   has no field holding its own identity; every field the screen offered (title, kind, status, …) would
   be a lie. The minimal extension is obvious (let `in` name a collection with no field, meaning "the
   records themselves"); whether that is the ruling is the user's. Decision 6's stated fallback — no
   ask record, people ask out of band — would also have avoided the read entirely.
2. **The driver still accepts a payload of the wrong shape, and this time it corrupted the document.**
   The first attempt's final placement answer used `viewId`/`name` for each view instead of `id`/`name`.
   The engine accepted it, created a view with **no id** holding the request page's components, left the
   real request page empty, and never created the board page; the menu question then proposed a menu
   with one empty item and named the detail page in its prompt. #22 reported this class of gap
   (2026-08-24); it is now reproduced with a different question. The fix is the same: validate the
   payload against the floor's answer shape and refuse. The session was restarted clean by replaying
   the 51 good answers (each floor asserted) — the same recovery #22 used.
3. **The field loop is interrupted after the first field.** After a new type's first field, the
   engine asks "who writes this data?" (topology) and "where do records come from?" (origin), *then*
   returns to "add a field" — for every one of the five types. A builder mid-way through listing a
   thing's fields is pulled off to two unrelated questions and back. Not wrong, but the seams show; a
   real user would likely wonder whether the field list had closed.
4. **"A reference to another of this app's things" is not among the field-type choices.** The
   add-a-field question lists text, number, yes-no, date, enum, file/media, a list, and "a reference
   to an external catalog" — nothing for pointing at one of the app's own types — yet the engine
   accepts `reference` with a target. Six of this app's fields are such references (every Support,
   Update, Ask and OwnershipGrant points at a Request; a Request may point at the one it merged into).
   A builder reading the choices would not find the option.
5. **The scope choices are grouped by a heuristic that mislabels the collection this app needed.**
   At the first method question every field sat under "Shared collections (everyone contributes)". By
   the third, OwnershipGrant had moved to "Your own collections" while Request, Support, Update and Ask
   stayed "shared" — apparently a type becomes "shared" once some aggregation method returns it. For
   the wall, the caller's *own Request records* are exactly the own-collection wanted, and the screen
   says they are shared. The header is a sort, not a filter, so it did not block anything, but it
   points a builder away from the right collection.
6. **A request's page shows nothing of the request itself** — again. Selecting a board item opens a
   "request page" that holds the supporters list, the join form, the updates list, the update form
   and the menu, but no block with the request's title, description, kind, or status. The co-spec's
   view list says "detail", but none of the four intent statements asks for it, and the drill-down
   question only asks *whether* a page opens, never *what of the item it shows*. #22 carried the same
   note; two apps in a row makes it a flow finding rather than a co-spec omission.
7. **The board's defining filter lives in free text** (pressure point 3). Not a wall — the co-spec
   said either outcome is a finding — but worth holding beside finding 1: the method vocabulary has
   `input` (one record-typed parameter), `returns`, and a caller-relative `scope`; a filter on a plain
   field value has no slot, so "one kind at a time" and "open only" are description sentences no
   generator will read.
8. **Driver note: the printed `pending` list is not the dispatch order.** The drill-down question for
   a list fired before the placement questions listed ahead of it, and the topology/origin questions
   fired before the field re-offer listed ahead of them. Chaining answers by the pending list would
   have mis-delivered; the floor-check-before-answer discipline (#22's `drive.sh`) caught every case.

**Never reached:** round 4 (the Settings singleton and the default-kind `parameterizes` edge, DQ-32);
round 3's components (the ask form, the merged marking, the asks list on the my-requests page); the
merge-count method (pressure point 1); the generation gate; session two (pressure point 6).

## Run record — re-drive 2026-08-30: **wall** (pressure point 1 → **DQ-71**, queued 2026-08-30)

The DQ-68 ruling (option 1, ratified 2026-08-30: a scope's `in` may name a collection with no
field, meaning the caller's records themselves, with the reference-typing refusal) was applied
to the engine: `trial/dq68-opt1` commit `129f93b`'s four engine files copied onto the
working tree (typecheck clean, 172/172). The walled 2026-08-29 session moved to
`sessions/archive/24-demand-sites.2026-08-29-dq68-wall.json`; its 128 accepted answers were
replayed into a fresh canonical `sessions/24-demand-sites.json`
(`sessions/replay-from-transcript.ts`, the option-1 trial's floor-check harness, now generic)
— floor matched at every step.

- **Step 129 (T16 / r13, the asks read):** the ratified records-themselves form accepted in one
  answer — `getAsksForMyRequests`, `served:"appview"`, returns `dt-ask` list, no `input`,
  `scope: { by: { field: "request" }, in: { dataTypeId: "dt-request" } }`. The wall DQ-68
  cleared is cleared on main, exactly as the option-1 trial predicted.
- **Step 130 (T16 / r12, the merge-count read):** **wall**, `no-legal-answer` — pressure
  point 1, as every DQ-68 trial foresaw. "Supporters of this request, plus of any request
  merged into it" is relative to the query's `input` parameter (the request on the page), not
  to the caller's own records; no scope (the records-themselves form included) can say it, and
  binding `getSupporters`, a new prose-described method, or `computed` each mis-declares. The
  verbatim need is in the session's `wall` block. Queued as **DQ-71** per the DQ-68 ruling's
  point 3 (its own decision, not folded in).

**Still never reached:** round 4 (the Settings singleton and the default-kind `parameterizes`
edge, DQ-32); round 3's components (the ask form, the merged marking, the asks list on the
my-requests page); the generation gate; session two (pressure point 6).

## Run record — re-drive 2026-09-03 on the reads-refactor branch: **emitted** (DQ-71 applied)

Branch `trial/reads-refactor` (worktree `../appspec-wizard-trials/reads-refactor`, commit
`98ed803` — the reads refactor plus DQ-71's ruling: the `inputFollows` slot on the read
declaration, the `list-of-reference` field kind, the widened revisit door, the two role headers;
report `notes/trials/reads-refactor/dq71-landing.md`). Session
`sessions/24-demand-sites.refactor.json` (+ `.appspec.json`): 161 entries, zero rejected
answers, **no wall — emitted.**

- **Re-expression.** The 2026-08-30 session's 129 accepted answers were re-expressed to the new
  shape mechanically (`sessions/reexpress-transcript.ts`: per-type T13 steps dropped,
  `readServing`→`readFrom`, method answers → read declarations, step 129's DQ-68 scope as a scoped
  declared-contract network read), floor-checked at every step, with one content change:
  Request's field set includes **`mergedFrom` as a `list-of-reference` to Request** (co-spec
  decision 6, the literal field). Four structural merge-identity answers (`collaborate: false`)
  were inserted where the refactor's trigger fires.
- **The old step 130 (the merge-count read, r12):** the driver **bound the existing supporters
  read** (no twin), then fired **revisit-read** on it and, at step 139, set
  `inputFollows: { field: "mergedFrom", transitive: true, reciprocal: "mergedInto", dedupeBy: "author" }`
  and reworded its description to state the crossing rule. The emitted document has **one**
  supporters read carrying the slot; the supporters component binds r4 + r12 and that read only.
- **Rounds 3 and 4 completed** (the ask form, the merged marking, the asks list on my requests;
  the Settings singleton and the default-kind wire); **DQ-70 reproduced** (the settings form
  accepted as the wire's input end — not fixed; round 4 is canonical only after DQ-70's ruling);
  the unlabeled settings menu item recurred (T10 wrinkle). Generation gate clean.
- **Canonical when:** the branch lands on engine main and the pair is propagated; then session
  two (pressure point 6, the value-list edit — expected wall) is runnable against this emission.

## Run record — round 4 re-driven 2026-09-04 on the typed-inputs landing branch: **emitted** (DQ-69/70 applied)

Branch `land/typed-inputs` (worktree `../appspec-wizard-trials/typed-inputs`, commit `86886dd` —
typed inputs with a live source and a starting source, the multi-type return, the per-row facet,
the declared sort, the fixed-value candidate rule; report `notes/trials/typed-inputs/landing.md`).
Session `sessions/24-demand-sites.typed-inputs.json` (+ `.appspec.json`): 162 entries, zero
rejected answers, **no wall — emitted.**

- **Re-expression.** The 2026-09-03 session's rounds 1–3 (141 entries) re-expressed mechanically;
  the two reads that took a record parameter (getSupporters, getUpdates) now carry it as a named
  `request` input. Floor matched at every step.
- **Round 4.** The Settings singleton as before; the moment it existed the engine offered to
  revisit the board read, and the answer gave it a `kind` input (one value of Request.kind) with
  `Settings.defaultKind` as its starting source. The settings form is a **plain group**; **no
  `parameterizes` edge** is in the document. Decision 10 as restated is now what the document says.
- **DQ-70 refused, not reproduced.** The 2026-09-03 answer that wired the settings form as the
  live source now comes back refused, with a sentence naming the starting source as the fix.
- **Co-spec gap.** Decisions 8 and 10 call the kind "switchable", but no intent sentence names a
  switcher, so none was authored: the kind input has a starting source only. The open-only and
  not-merged filters stay in the description (unruled). The settings menu item is again unlabeled
  (the T10 wrinkle).
- **Canonical when:** the landing merges to engine main and the pair is propagated; then session
  two (pressure point 6, the value-list edit — expected wall) runs against this emission.
