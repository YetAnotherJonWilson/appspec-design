# The reads refactor — topology leaves the data type; every read declares itself

**Status: ratified 2026-09-01 (direction and constructs); implementation trial reported
2026-09-02 (`notes/trials/reads-refactor/report.md`, branch `trial/reads-refactor` in
`../appspec-wizard-trials/reads-refactor`, 171/171, composer probe emitted) and reviewed with the
user 2026-09-03 — the riders for a landing are settled (§ "Trial review", below). **GO, ruled
2026-09-03** after DQ-71 wrapped the same day: DQ-71's ruling (the follow slot, the
`list-of-reference` field kind, the widened revisit door, the role headers) is applied **on the
refactor branch** (`trial/reads-refactor`) rather than on v0 main, so the two land on engine main
together; `schema/v0.md` and `notes/wizard-flow.md` are propagated when that lands.** `schema/v0.md` and `notes/wizard-flow.md` remain canonical and
unchanged until that trial is evaluated and applied. Every schema snippet in this note is the
**proposed** shape — no `reads[]` construct exists anywhere yet. Ratified in
`notes/decisions.md` § 2026-09-01, where the ruling and its index line live; this note is the
working artifact: the target shape, the evidence, and the implementation map.

## Why (the forcing thought experiment)

A hypothetical app — a **Bluesky composer**: the user writes posts (records in the existing
`app.bsky.feed.post` lexicon, into their own repo) *and* reads the network timeline (from
Bluesky's AppView). No queued example; a thought experiment from the 2026-08-30 AppView
discussion. Today's schema cannot describe it: `dataTypes[].topology` holds exactly one value,
and Post needs `single-writer` (the compose form) and `read-appview` (the timeline) at once —
and `read-appview` types are read-only by definition, so a create requirement on one
contradicts the schema's own words. The two workarounds both lie: splitting Post into two
types sharing one NSID erases the fact that the app's writes appear in its reads (the
read-after-write patch a generator needs is exactly the fact the split hides); dressing
Bluesky's API up as an owned `served:"appview"` method triggers the runnable-default
guarantee on a query only Bluesky can answer.

The diagnosis: **atproto is radically asymmetric about writing and reading, and the schema
should inherit the asymmetry.** An app writes to exactly one place — the signed-in user's own
repo — so writes need no topology, no infrastructure, nothing beyond the do-data requirements
that already exist. All the variety lives in reads, and the old `topology` enum was a
per-type summary of facts that are really per-read. DQ-21 already moved owned aggregation
off the type and onto the query for exactly this reason; this refactor finishes the move.

## What is ratified

1. **The refactor happens.** Types stop carrying data topology; reads become declarations.
2. **Types keep shape and identity only** — `fields`, `cardinality`, `source`/`lexicon`,
   `mergeIdentity`, `origin`. The `topology` slot is deleted.
3. **Writes get no new construct.** Every write goes to the user's own repo; do-data
   requirements already say everything. (The co-editing trick was never in the write path —
   see the #2 translation below.)
4. **Every read declares three things:**
   - **what it returns** (the existing `returns` shape, plus `input`/`scope` where authored);
   - **whose repos it draws from** (`from`): the user's own repo (`self`, the unmarked
     default), a listable **set**, or the whole **network** (repos that cannot be
     enumerated — the rung where a standing service becomes physically unavoidable);
   - **who answers it** (`answeredBy`): absent = the client itself (legal for `self` and
     `set`); for `network`, a **contract** either `declared` (authored in this spec —
     `servedBy` may name an external fulfiller by DID, absent means the app's own
     deployment, the runnable-default guarantee applying as today) or `external` (someone
     else's API — the spec records the service and method name and generates only the call;
     no method is authored, per the DQ-19/#5 posture that the external service's
     aggregation is its business).
5. **`multi-writer-merge` decomposes** into `from:{set}` on reads plus `mergeIdentity` on
   the type. The identity question's trigger becomes structural — a type the app writes
   that some read draws from beyond `self` — instead of an enum value. (Reviews answer
   "each record distinct"; grocery items answer "same logical thing"; the question is T14's,
   re-triggered.)
6. **`derivesFrom` entries carry their own `from`**, since types no longer say where their
   records come from. A computed derivation's corpus is a list of (type, from) pairs.
7. **The DQ-67/68 scope grammar transplants unchanged** onto `from:"network"` reads — a
   scope was always a refinement of "which slice of the network corpus."
8. **The set grammar admits three forms, none prohibited:** a **literal list of identities**
   in the spec itself (DID-only, the `servedBy` reasoning — portable, verifiable; an
   instance-specific spec is the builder's legitimate choice); **configured at deploy** (the
   bare-URL-behind-`servedBy` pattern); and **derived from data** — membership records or a
   members field, and the derivation **must support starting at the read's `input` record
   and following declared fields** (the DQ-71 shape; see "membership" below). The
   data-derived form is the one real products with invite flows force; the other two are
   cheap siblings.

## The target shape (proposed — nothing here exists yet)

```jsonc
// dataTypes: shape + identity only. topology GONE; everything else untouched.
{ "id": "dt-post", "source": "existing-lexicon", "lexicon": { "nsid": "app.bsky.feed.post" },
  "cardinality": "collection", "fields": [ /* ... */ ] }

// reads[]: generalizes today's query methods so EVERY read is one.
// from:"self" is the unmarked default — plain reads stay as light as today.
"reads": [
  { "id": "read-my-posts",
    "returns": { "dataTypeId": "dt-post", "list": true },
    "from": "self" },                                  // own PDS; client-side; no service

  { "id": "read-items",                                // the shared-set case (#2)
    "returns": { "dataTypeId": "dt-item", "list": true },
    "input":   { "dataTypeId": "dt-list" },
    "from": { "set": { "of": "input", "field": "members" } } },  // data-derived membership
    // other set forms: { "set": ["did:plc:...", "did:plc:..."] } (literal)
    //                  { "set": "configured" }                   (deploy-time)

  { "id": "read-ratings-for-media",                    // the owned-aggregation case (#9)
    "returns": { "dataTypeId": "dt-rating", "list": true },
    "input":   { "dataTypeId": "dt-media" },
    "from": "network",
    "answeredBy": { "contract": "declared" } },        // servedBy absent = own deployment

  { "id": "read-timeline",                             // the external-API case (composer)
    "returns": { "dataTypeId": "dt-post", "list": true },
    "from": "network",
    "answeredBy": { "contract": "external",
                    "servedBy": "did:web:api.bsky.app",
                    "method": "app.bsky.feed.getTimeline" } },

  { "id": "read-recommendations",                      // the derivation case (#9)
    "returns": { "dataTypeId": "dt-media", "list": true },
    "derived": true,                                   // DQ-26's collect-vs-derive line survives
    "derivesFrom": [ { "dataTypeId": "dt-rating", "from": "network" },
                     { "dataTypeId": "dt-follow", "from": "self" } ],
    "answeredBy": { "contract": "declared", "servedBy": "did:plc:recommendengine0000000000000" } }
]
```

**Old vocabulary → new, the complete map:**

| Today | Under the refactor |
|---|---|
| `topology:"single-writer"` | nothing (reads of the type are `from:"self"`, the default) |
| `topology:"multi-writer-merge"` | `from:{set}` on the reads + `mergeIdentity` on the type |
| `topology:"read-appview"` | a read with `from:"network"`, `answeredBy.contract:"external"` |
| `served:"appview"` on a method | a read with `from:"network"`, `answeredBy.contract:"declared"` |
| `served:"computed"` | `derived:true` on the read |
| `servedBy` | unchanged, inside `answeredBy` |
| `scope` (DQ-67/68) | unchanged, on `from:"network"` reads |
| `mergeIdentity`, `origin`, tombstones, id field | unchanged, on the type |
| `bindings.methodIds` | binds read ids (mechanical rename) |

## Evidence — the three translations (2026-08-31 / 09-01)

Worked before ratification, against the real documents; details in the conversation, key
results here.

- **#9 media ratings (capstone; from its appspec.json).** Everything translates; the
  read-appview + appview + computed architecture stays fully visible as three `answeredBy`
  shapes. Two corrections surfaced: **the follow list was misdescribed** —
  `app.bsky.graph.follow` records are the user's own, written to their own repo, so the read
  is honestly `from:"self"` with no external service (the old schema entangled "someone
  else's format" with "someone else's service"); and `derivesFrom` had to grow its per-entry
  `from` (point 6) because the corpus location used to ride on the types.
- **#24 demand board (from its co-spec + both run records).** All six types drop
  `single-writer` and say nothing; the four aggregations become declared-contract network
  reads; the **DQ-68 records-themselves scope transplants verbatim**. The two known gaps
  carry over *unsolved and undisturbed*: the board's kind filter still lives in prose
  (finding 7 / DQ-69's need (c)), and **DQ-71 is not answered by the refactor** — it
  relocates ("what may a declared contract's corpus say?") but nothing it asks is settled.
- **#2 shared grocery list (from its appspec.json).** `multi-writer-merge` decomposes
  cleanly (point 5); the whole identity/tombstone machinery rides along untouched. The
  translation exposed that **today's spec never says who the merge set is** — "two known
  users" lives only in prose, so a generator literally cannot know whose repos to fetch;
  the explicit `from` slot surfaces the silent gap and gives its answer a home.

**Membership (the #2 correction, 2026-09-01).** The real product wants a user to create a
list and add members by invite — membership as data the app writes, owner-consented (the #24
decision-6 two-sided precedent: one-sided claims pollute), with the read's corpus derived
from it at runtime, starting at the opened list. That forces the input-relative half of
point 8's set grammar — the same missing expression as DQ-71's merge-crossing count. Two
independent product needs converging on "a corpus expression that starts at the input record
and follows declared fields" is the evidence that it is a real construct, not a patch.
Removal falls out free: the corpus is the consented membership as it stands, so a removed
member's stale records drop out of scope on the next merge. Still client-side (the set is
enumerable after one extra read) — the DQ-44 floor is safe.

## Explicitly open (not decided here)

- **DQ-71 stays queued** (the user's ruling, 2026-09-01). The refactor's input-relative
  corpus grammar is shaped to answer it, but the ruling is DQ-71's own, on its own entry.
- **The field-value filter** (#24 finding 7; DQ-69 need (c)) — untouched, still prose,
  still DQ-69's to rule.
- **Exact slot names and the procedures side** — `reads[]` vs a reshaped `methods[]`, what
  happens to `kind:"procedure"`, whether this is schema v1 or a v0 amendment: trial
  territory, to be settled by building.
- **#2's successor example** — a shared list with invite-based membership, exercising the
  data-derived set. Two candidate membership models, **both named, neither picked**: an
  owner-curated `members` field on the List record, or a two-sided Invite (owner's repo) +
  Accept (invitee's repo) record pair. The co-spec for that example decides.

## Implementation map (for the trial)

The blast radius, confirmed by the translations: `schema/v0.md` (`topology` +
`mergeIdentity` trigger, `methods[]` → the read construct, `derivesFrom` entries); wizard
flow **T13** ("who writes this data?" becomes a per-read "whose records does this show?",
asked only when a read isn't plainly `from:"self"` — plus the three-form set question:
specific people I'll name / decided at setup / the app manages membership itself), **T14**
(structural trigger), **T16** (absorbed into the read declaration); every fixture's
appspec.json; the replay suite; the engine's types and templates in `../appspec-wizard`;
`notes/coverage-matrix.md`'s topology axis vocabulary. `bindings.methodIds` renames. The
trial should re-express the fixtures mechanically per the map above and drive one fresh app
(the Bluesky composer is the natural probe — it is the one shape v0 cannot express at all).

## Trial review (2026-09-03) — the riders a landing carries

The user went over the trial report with the session on 2026-09-03. The trial is read as a go on
expressiveness and safety (nothing regressed; the composer shape is expressed cleanly); the landing
waits for DQ-71, whose forward-form re-trial maps its slot onto point 8 (`notes/trials/dq-71/
forward-form.md` § 9) and may add a rider. What was ruled:

**The three flagged wrinkles.**

1. **The identity question (T14) is exempt for reads answered by an external contract.** The
   structural trigger (a type the app writes, read beyond self) fired for the composer's Post even
   though Bluesky answers the read and the client merges nothing. Ruled: a read with
   `answeredBy.contract:"external"` does not count as "read beyond self" for T14's trigger. Merge
   identity matters only where the client itself reconciles copies fetched from several repos.
2. **The tombstone trap is recorded, not fixed here.** A lifecycle enum authored before the type's
   first shared read is never offered the merge-wins removal value, and no late door exists. Ruled:
   no new decision and no crafted app — this is one more value on an existing enum, the same door
   as #24's session two (the value-list edit, pressure point 6). Record it under OQ-flow-4's
   still-stubbed field-edit sliver at propagation, naming #24 session two as the forcing run; it
   becomes a queued decision when that run walls.
3. **Procedures stay a dormant door.** The rewritten T16 authors reads only; `kind:"procedure"`
   survives in the types, unauthored. No example in the 22 complete apps ever needed one; the old
   arm was never exercised. Ruled: no crafted app; record it in `open-questions.md` as a dormant
   door (the `widgets[]` precedent), to be reopened by the first idea-list app that needs one (the
   #26/#27 intake walkthroughs are the first place to look).

**The trialist's choices where the note left room — all accepted, one refined.**

4. **Silence has a defined meaning.** A read with no `reads[]` entry shows the **whole collection**
   of the user's own records of the type, answered by the client. An entry appears the moment a
   read declares anything beyond that — drawing from beyond self, an `input`, a scope, or (should
   DQ-69 rule that a field-value filter gets a slot) a filter. Plain reads stay as light as today;
   a generator reading no entry knows the type is shown whole. (The alternative — an explicit entry
   for every read, always — was considered and not taken: uniform, but every single-user app would
   grow a reads section repeating its requirement and component bindings.) *Context the user raised:*
   "some, not all, of the user's own records" is expressed today by the whole collection, a
   `parameterizes` selection (DQ-24), or a singleton; a filter by field value has no slot and lives
   in prose — a gap that predates the refactor (#24 finding 7, DQ-69 need (c)) and is DQ-69's to rule.
5. **`servedBy` and `method` are optional on an external contract** (the translated #5/#21 documents
   carry no values for them; the slots exist for documents that do).
6. **A derived read's `returns` does not count as "read beyond self"** for T14. A derivation's output
   is minted by the deriving service, not copies the client fetched; #9's Media converges on its
   `externalId` inside the derivation (DQ-25/26), and the old flow never asked #9 about Media either.
   If a derived type is also returned by an ordinary network read, that read triggers the question.
7. **Slot names as built:** the array is `reads[]`; `methodIds` → `readIds` on requirements and
   bindings; the DQ-60 fill event "revisit a method" → **"revisit a read"** (a rename; the
   fill-empty-`input`-only mechanics are unchanged).
8. **The caller-owned scope check is structural:** a scope's `in` collection is refused as
   "someone else's data" when the app **never writes** the type **and** some **network read returns**
   it. Both conditions are required: a type the app writes can have caller-owned records; and
   "never written" alone would wrongly refuse #22's follows lens, which scopes over the user's own
   Bluesky follow records — records this app does not write but the user owns, read from the user's
   own repo, not the network. The two-condition test is the stand-in for the deleted topology label;
   state it in the decision entry.

**Not yet ruled (the session's recommendation, from the report's § 8):** a scope on an external
contract is permitted by the trial code but semantically dubious (someone else's API will not honor
this spec's scope) — the session recommends refusing or warning on it until a forcing example says
otherwise; the user has not ruled. Also unexercised in any full session: the data-derived set form
and scopes on the new shape — trial-untested, carried as limits, not riders.

