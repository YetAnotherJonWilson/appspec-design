# Example #24 — "Demand" board (people register what they want; makers see the demand)

**Status: `pre-spec` — agreed 2026-08-29.** Drafted from `examples/ideas/24-demand-sites.md` (the
first idea-list app, roadmap B) and corrected by the user in one reply; the alternatives each
decision did not pick are kept so the reasoning stays visible. Queued in `examples/queue.md`; not
yet run.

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

6. **Merging is a link, plus an ask.** The owner of the request being absorbed sets
   `mergedInto` on their own request; the app then shows it as merged and counts its supporters
   toward the absorbing request. The *ask* is an `Ask` record in the asker's repo pointing at the
   target request (kind: merge, naming the asker's own request; or kind: ownership). The target's
   owner sees asks aimed at any of their requests and acts by hand. *Alternative not picked:*
   no ask record — people ask out of band and the owner just sets the link. That would also
   run, and if the ask record proves to be a wall the fallback is exactly this alternative.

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
    matter for a category preference.

How 6 and 7 fit together: 6 is about **two requests becoming one** (the absorbed request's owner
sets a link on their own record); 7 is about **one request gaining a second official voice** (the
owner writes a grant). They touch different records and never conflict; the single `Ask` type
serves both, with its `kind` saying which is being asked for.

## Data sketch (proposed fields — part of the sign-off)

Field types from the schema's closed set. `!` required, `?` optional. Every type is a brand-new
lexicon; nothing adopted from the network. Every record is written only by its owner.

- **Request** — `title:text!`, `description:text?`, `kind:enum(performer | app | product)!`,
  `performerType:enum(comedian | musician-band | magician | other)?`,
  `status:enum(open | fulfilled)!`, `mergedInto:reference(Request)?`. Collection; public.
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
