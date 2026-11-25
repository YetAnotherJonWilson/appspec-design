# Lexicon Ledger

A standing ledger of which atproto Lexicon record-schema constructs AppSpec can express and which
it cannot, kept in the style of `notes/coverage-matrix.md`. Serves roadmap D. Checked by
`scripts/check-lexicon-ledger.sh`.

**Spec read:** 2026-09-08, from https://atproto.com/specs/lexicon (record key types from the linked
https://atproto.com/specs/record-key). **Lexicon language version:** the spec fixes the `lexicon`
field of every lexicon file at `1` (`lexicon: 1`).

**Classes.** *covered*: AppSpec has an equivalent, named in backticks in the AppSpec column as a
field kind or key that appears verbatim in `schema/v0.md`. *not yet forced*: AppSpec has no
equivalent and no worked example has needed one, so under the accrete-from-examples rule nothing
is added until an example forces it. *candidate for out of scope*: AppSpec has no equivalent and
the Note gives a one-line reason the user may want to rule the construct out for good (the ruling
itself is task 04; nothing here is ruled out).

**Reading the table.** One row per construct: the twelve field types from the spec's "Overview of
Types" table, the eleven string formats, every type-and-constraint pair from "Field Type
Definitions", and the record-level constructs (the four record key types, named definitions other
than `main`, and the `$type` field). The `union open` row is the spec's default union (`closed`
absent or `false`), listed on its own so that it can be ruled on without touching unions as a
whole. Query, procedure, subscription, permission-set, and `params` are not record-schema
constructs and are not listed.

Where the AppSpec column names a kind, the mapping comes from the `schema/v0.md` comment beginning
"Maps to lexicon at generation" under `dataTypes[].fields[]`.

## Lexicon to AppSpec

| Construct | Spec section | AppSpec equivalent | Class | Note |
|---|---|---|---|---|
| boolean | Overview of Types; Field Type Definitions › boolean | `yes-no` | covered | `yes-no` maps to `boolean`. The reserved `userEdited` field is also a `yes-no`. |
| integer | Overview of Types; Field Type Definitions › integer | `number` | covered | The schema comment says `number` maps to "integer/number"; the spec has no `number` type, only `integer`. Whether a non-whole `number` compiles to a valid lexicon is a task 02 (soundness) question; recorded, not resolved. |
| string | Overview of Types; Field Type Definitions › string | `text` | covered | `text` maps to a plain `string` with no format or length bounds. Also the emitted form of `date` (with a format), `enum` (with `knownValues`), and `id`. |
| bytes | Overview of Types; Field Type Definitions › bytes | — | out of scope | Out of scope, ruled 2026-09-11 (`notes/decisions.md` § 2026-09-11, task 04). Raw binary inside the record body. Uploaded files are `blob`; nothing a wizard user would name is an inline byte string. Named by roadmap D. |
| cid-link | Overview of Types; Field Type Definitions › cid-link | — | out of scope | Out of scope, ruled 2026-09-11 (`notes/decisions.md` § 2026-09-11, task 04). A bare content-hash link with no repository address. AppSpec points at records with `reference` (a strong ref carrying both address and hash); a hash alone is plumbing below the wizard's altitude. Named by roadmap D. |
| blob | Overview of Types; Field Type Definitions › blob | `blob` | covered | `blob` maps to a blob ref, reached through the T9-media upload branch. |
| array of object | Overview of Types; Field Type Definitions › array | `object-list` | covered | An array whose items are one-level objects. The item shape is emitted inline as the array's `items`; task 02 found the lexicon document schema rejects that (see `object-list` under "AppSpec to lexicon"). |
| array of ref to com.atproto.repo.strongRef | Overview of Types; Field Type Definitions › array | `list-of-reference` | covered | An array of strong refs. `refTarget` names the intended data type on the AppSpec side, but the lexicon carries no typed target: a strong ref may point at any record. |
| array of string | Overview of Types; Field Type Definitions › array | — | not yet forced | A plain list of scalars, such as a `tags` field; #8 parked user tags and modeled its taxonomy as an enum instead. A format on the items (a post's `langs` is an array of `language` strings) falls under that format's row as well. |
| array of integer | Overview of Types; Field Type Definitions › array | — | not yet forced | No equivalent. |
| array of boolean | Overview of Types; Field Type Definitions › array | — | not yet forced | No equivalent. |
| array of blob | Overview of Types; Field Type Definitions › array | — | not yet forced | No equivalent; `blob` is a single upload. |
| array of union | Overview of Types; Field Type Definitions › array | — | not yet forced | No equivalent; see the `union` row. The published examples are lists of rule objects (`app.bsky.feed.threadgate` `allow`, `app.bsky.feed.postgate` `embeddingRules`). |
| array of ref to a named definition | Overview of Types; Field Type Definitions › array | — | not yet forced | No equivalent; see `ref to a named definition`. The commonest published array (`descriptionFacets`, an array of `app.bsky.richtext.facet`). |
| object | Overview of Types; Field Type Definitions › object | `object-list` | covered | Emitted as the item shape of an `object-list` (one level deep) and as the fixed composites behind `external-id`, `provenance`, and `record-snapshot`. A single embedded object that is not in a list, and nesting deeper than one level, have no user-authorable kind. |
| token | Overview of Types; Field Type Definitions › token | — | not yet forced | A named symbol referenced by its full name. AppSpec's `enum` values are plain strings, not tokens. No example has bound a token-valued field. |
| ref to com.atproto.repo.strongRef | Overview of Types; Field Type Definitions › ref | `reference` | covered | `reference` emits a `ref` to `com.atproto.repo.strongRef`. `refTarget` names the intended data type on the AppSpec side, but the lexicon carries no typed target: a strong ref may point at any record. |
| ref to a named definition | Overview of Types; Field Type Definitions › ref | — | not yet forced | Embedding a locally defined object by name (`#replyRef`, `app.bsky.graph.defs#listPurpose`); AppSpec emits sub-objects inline, and task 02's four failing kinds show the lexicon document schema rejects that, so this row and `named definitions other than main` will be forced together. |
| union | Overview of Types; Field Type Definitions › union | — | not yet forced | A field holding one of several object shapes, listed in `refs`. No field kind expresses it; `schema/v0.md` notes unions are never projected from an existing lexicon unless a component binds one, and none has. (`bindings.union` on a component is a display-time merge of whole data types, not a lexicon union.) See `union open` and `union closed`. |
| unknown | Overview of Types; Field Type Definitions › unknown | — | out of scope | Out of scope, ruled 2026-09-11 (`notes/decisions.md` § 2026-09-11, task 04). Any object may appear here. There is nothing typed to author a form over or render a list from, so the wizard could neither ask about it nor show it. Named by roadmap D. |
| format at-identifier | String Formats › at-identifier | — | not yet forced | A handle or a DID. No field kind carries it. |
| format at-uri | String Formats › at-uri | — | not yet forced | No user-authorable field kind carries the format, so a user cannot make a field that holds a record address. Generation already emits it inside the reserved `provenance` composite (`sourceUri` is an `at-uri` string). The address inside a `reference`'s strong ref belongs to `com.atproto.repo.strongRef`, not to AppSpec's emission. |
| format cid | String Formats › cid | — | not yet forced | No field kind carries it. The hash inside a `reference`'s strong ref belongs to `com.atproto.repo.strongRef`. |
| format datetime | String Formats › datetime | `date` | covered | `schema/v0.md` maps the `date` kind to `string` + `format: datetime` (full-precision timestamp with timezone, per the spec). Ruled 2026-09-11 (`notes/decisions.md` § 2026-09-11, task 04): the mapping stands; a calendar date with no time is a plain `string` with no format; the once-deferred separate `datetime` kind is moot. |
| format did | String Formats › did | — | not yet forced | No user-authorable field kind carries the format, so a user cannot make a field that holds an account identifier. Generation already emits it inside the reserved `provenance` composite (`author` is a `did` string). |
| format handle | String Formats › handle | — | not yet forced | No field kind carries it. |
| format nsid | String Formats › nsid | — | not yet forced | No field kind carries it. (`lexicon.nsid` on a data type holds an NSID, but that is a document key naming the adopted lexicon, not a record field.) |
| format tid | String Formats › tid | — | not yet forced | No field kind carries it. The `id` kind's value is sourced from the writer's record key but is emitted as a plain `string`. |
| format record-key | String Formats › record-key | — | not yet forced | No field kind carries it. Same note as `format tid`. |
| format uri | String Formats › uri | — | not yet forced | No field kind carries it. A media file linked by URL is a plain `text` field by design (DQ-16's accepted tradeoff), so the format is not emitted. |
| format language | String Formats › language | — | not yet forced | A BCP 47 language tag. No field kind carries it. |
| boolean default | Field Type Definitions › boolean | — | not yet forced | The wizard authors no default values. |
| boolean const | Field Type Definitions › boolean | — | not yet forced | The wizard authors no constant values. |
| integer minimum | Field Type Definitions › integer | — | not yet forced | No bounds on `number`. |
| integer maximum | Field Type Definitions › integer | — | not yet forced | No bounds on `number`. |
| integer enum | Field Type Definitions › integer | — | not yet forced | A closed set of integers. AppSpec's `enum` kind is string-valued. |
| integer default | Field Type Definitions › integer | — | not yet forced | The wizard authors no default values. |
| integer const | Field Type Definitions › integer | — | not yet forced | The wizard authors no constant values. |
| string format | Field Type Definitions › string | `date` | covered | The only kind that emits a `format` is `date` (`datetime`); see the format rows above for each format. |
| string maxLength | Field Type Definitions › string | — | not yet forced | Length in UTF-8 bytes. No length bounds on `text`. |
| string minLength | Field Type Definitions › string | — | not yet forced | No length bounds on `text`. |
| string maxGraphemes | Field Type Definitions › string | — | not yet forced | Length in grapheme clusters. No length bounds on `text`. |
| string minGraphemes | Field Type Definitions › string | — | not yet forced | No length bounds on `text`. |
| string knownValues | Field Type Definitions › string | `enum` | covered | `enum` maps to `string` + `knownValues`, the user-supplied `values` list. |
| string enum | Field Type Definitions › string | — | not yet forced | The spec's `enum` is a closed set; its `knownValues` is a suggestion that does not restrict. AppSpec's closed `enum` kind emits `knownValues`, not `enum`, so the closedness is not carried into the lexicon. Whether that is the intended mapping is a task 02 (soundness) question; recorded, not resolved. |
| string default | Field Type Definitions › string | — | not yet forced | The wizard authors no default values. |
| string const | Field Type Definitions › string | — | not yet forced | The wizard authors no constant values. |
| bytes minLength | Field Type Definitions › bytes | — | out of scope | Out of scope, ruled 2026-09-11 (`notes/decisions.md` § 2026-09-11, task 04). Falls with `bytes`: a size bound on a construct with no equivalent. |
| bytes maxLength | Field Type Definitions › bytes | — | out of scope | Out of scope, ruled 2026-09-11 (`notes/decisions.md` § 2026-09-11, task 04). Falls with `bytes`: a size bound on a construct with no equivalent. |
| blob accept | Field Type Definitions › blob | `accept` | covered | The optional MIME-glob list on a `blob` field. |
| blob maxSize | Field Type Definitions › blob | `maxSize` | covered | The optional byte ceiling on a `blob` field. |
| array minLength | Field Type Definitions › array | — | not yet forced | No element-count bounds on either array kind. |
| array maxLength | Field Type Definitions › array | — | not yet forced | No element-count bounds on either array kind. |
| object properties | Field Type Definitions › object | `fields` | covered | A data type's `fields` are the record object's properties; an `object-list` item's nested `fields` are the sub-object's. |
| object required | Field Type Definitions › object | `required` | covered | Each field carries `required: boolean`; the required names are collected from it. |
| object nullable | Field Type Definitions › object | — | not yet forced | A property that may hold `null`. AppSpec expresses absence only by `required: false`. |
| union refs | Field Type Definitions › union | — | not yet forced | The member list of a union. No union is emitted; see the `union` row. |
| union closed | Field Type Definitions › union | — | not yet forced | Marks the member list as final. No union is emitted; a closed union is the form an example would most plausibly force first, since every member is a known shape. |
| union open | Field Type Definitions › union (default: `closed` absent or `false`) | — | not yet forced | Ruled not yet forced 2026-09-11 (`notes/decisions.md` § 2026-09-11, task 04): it matters first for consuming published lexicons (seven Bluesky fields), and the forcing example may split emit from consume. A union whose members may grow in later schema revisions, so a reader must accept shapes it has never seen. The wizard's data model is a closed set of typed kinds; an open union has no shape to author against. Named by roadmap D. A ruling against it would mean any union AppSpec emits is written `closed: true`; the `union` and `union closed` rows are unaffected. |
| record key tid | record › key (record-key spec) | `cardinality` | covered | `cardinality: "collection"` corresponds to the ordinary `tid` key (one record per write, timestamp-ordered). For an existing lexicon, a `tid` key is read as `collection` at T12. |
| record key nsid | record › key (record-key spec) | — | not yet forced | A record keyed by an NSID. No example has needed it. |
| record key literal | record › key (record-key spec) | `cardinality` | covered | `cardinality: "singleton"` corresponds to `literal:self` (one record per user). Only the `self` value is expressed; other literals have no equivalent. |
| record key any | record › key (record-key spec) | — | not yet forced | A user-chosen key string. No example has needed a content-chosen key; the framework sources `id` from the record key it assigns. |
| named definitions other than main | Lexicon Files (definitions; `#fragment` references) | — | not yet forced | AppSpec emits one record definition per data type; sub-objects are emitted inline, not as named definitions. Whether generation needs `#`-named definitions (for `record-snapshot`, say) is a task 02 question; recorded, not resolved. |
| $type field | Data model: `$type` on records, union variants, and blobs | — | not yet forced | Every record and blob carries `$type` at write time, which is the runtime's job and needs no schema construct. A `$type` discriminator on an embedded object or union member is needed only where a union is emitted, and none is. |

## Published lexicons sampled

Task 03 (`archive/tasks/03-published-lexicons-sample.md`). Every `app.bsky` lexicon whose `main` definition
is a `record`, in bluesky-social/atproto at one commit of `main`, top-level record properties only.
Per-field rows: `notes/lexicon-published-fields.md`. Checked by `scripts/check-lexicon-published.sh`.

**Commit:** `727701085829daf8e0440253346b5e70fc3810ad` (main, committed 2026-09-09). **Fetched:** 2026-09-10, via
raw.githubusercontent.com at that commit. The task named seventeen record lexicons as of 2026-09-08;
the tree at this commit holds nineteen (`app.bsky.actor.contentVisibilityDeclaration` and
`app.bsky.graph.referencelistoptout` in addition), and all nineteen are sampled.

The counts below were recomputed on 2026-09-10 on the split `array of …` and `ref to …` rows and the
least-covered rule (task 05): the "Covered" total was 63 and is now 34. The Candidate column reads 0
since the 2026-09-11 ruling (`notes/decisions.md` § 2026-09-11, task 04) reclassed `union open` as
not yet forced.

| NSID | Fields | Covered | Not yet forced | Candidate | No row |
|---|---|---|---|---|---|
| app.bsky.actor.contentVisibilityDeclaration | 1 | 1 | 0 | 0 | 0 |
| app.bsky.actor.profile | 10 | 5 | 5 | 0 | 0 |
| app.bsky.actor.status | 4 | 2 | 2 | 0 | 0 |
| app.bsky.feed.generator | 9 | 4 | 5 | 0 | 0 |
| app.bsky.feed.like | 3 | 3 | 0 | 0 | 0 |
| app.bsky.feed.post | 9 | 1 | 8 | 0 | 0 |
| app.bsky.feed.postgate | 4 | 1 | 3 | 0 | 0 |
| app.bsky.feed.repost | 3 | 3 | 0 | 0 | 0 |
| app.bsky.feed.threadgate | 4 | 1 | 3 | 0 | 0 |
| app.bsky.graph.block | 2 | 1 | 1 | 0 | 0 |
| app.bsky.graph.follow | 3 | 2 | 1 | 0 | 0 |
| app.bsky.graph.list | 7 | 2 | 5 | 0 | 0 |
| app.bsky.graph.listblock | 2 | 1 | 1 | 0 | 0 |
| app.bsky.graph.listitem | 3 | 1 | 2 | 0 | 0 |
| app.bsky.graph.referencelistoptout | 2 | 1 | 1 | 0 | 0 |
| app.bsky.graph.starterpack | 6 | 1 | 5 | 0 | 0 |
| app.bsky.graph.verification | 4 | 2 | 2 | 0 | 0 |
| app.bsky.labeler.service | 6 | 1 | 5 | 0 | 0 |
| app.bsky.notification.declaration | 1 | 1 | 0 | 0 | 0 |
| _all nineteen_ | 83 | 34 | 49 | 0 | 0 |

Constructs with no ledger row, once each:
- none

## AppSpec to lexicon

The soundness direction (task 02): every field kind in the `"type"` union of `schema/v0.md`'s
`dataTypes[].fields[]`, built as the "Maps to lexicon at generation" comment says, checked against
`@atproto/lexicon` 0.6.2 (read in place from `../atproto-app-builder/node_modules`). One sample per
kind under `notes/lexicon-samples/<kind>.json`; checked by `scripts/check-lexicon-samples.sh`, first
run 2026-09-10 and re-run 2026-09-11 after tasks 06 and 07: all 13 pass.

**What the script checks.** Two steps per sample, both always run. (1) Every lexicon document in
the file must parse as a valid lexicon document (`parseLexiconDoc`, the library's own document
schema) and load into a `Lexicons` instance; loading alone never checks a document's shape, so
the parse is what catches an invalid document. (2) The example record must validate against the
first document's id (`assertValidRecord`), after `jsonToLex` conversion, which is what a PDS does
to turn a JSON blob ref into the `BlobRef` the validator expects. A sample passes when neither step
reports an error.

**Naming.** Ids follow `place.starting.sample.<kind>`, except that an NSID's last segment allows
no hyphen, so the five hyphenated kinds use camel case (`yesNo`, `listOfReference`, `objectList`,
`externalId`, `recordSnapshot`). File names keep the kind name as written in the schema.

**Companion documents.** `reference` and `list-of-reference` carry the published
`com.atproto.repo.strongRef` document (copied verbatim) as well as their target type; a strong ref
resolves only when that document is loaded. `record-snapshot` carries its target type.

| Kind | Lexicon shape used | Sample file | Passes | Finding |
|---|---|---|---|---|
| text | `string` | `notes/lexicon-samples/text.json` | yes | |
| number | `integer` | `notes/lexicon-samples/number.json` | yes | Task 06: the comment's "integer/number" became `integer` (the spec has no `number` type) and the example value became the whole number `4`. Limitation: the atproto data model bans floating-point values, so a value with a fractional part (the earlier `4.5`) cannot be stored under this kind; a decimal kind, stored as a string, is added only when an example forces it. |
| yes-no | `boolean` | `notes/lexicon-samples/yes-no.json` | yes | Id is `place.starting.sample.yesNo`; see Naming above. |
| date | `string` + `format: datetime` | `notes/lexicon-samples/date.json` | yes | The bare date `2026-09-10` failed under the `datetime` format, which demands a full timestamp with a timezone; ruled 2026-09-11 (`notes/decisions.md` § 2026-09-11, task 04): the full-timestamp mapping stands (the sample value is now `2026-09-10T00:00:00Z`), and a calendar-only date is a plain `string` with no format. |
| reference | `ref` to `com.atproto.repo.strongRef` | `notes/lexicon-samples/reference.json` | yes | Task 06: the mapping comment now says generation ships or resolves the published `com.atproto.repo.strongRef` document alongside the app's lexicons, because the sample passes only with that document loaded (without it: "Lexicon not found: lex:com.atproto.repo.strongRef"). Sample unchanged. |
| list-of-reference | `array` of `ref` to `com.atproto.repo.strongRef` | `notes/lexicon-samples/list-of-reference.json` | yes | Task 06: same `strongRef` shipping clause as `reference`, stated once in the comment. Sample unchanged. Id is `place.starting.sample.listOfReference`. |
| enum | `string` + `knownValues` | `notes/lexicon-samples/enum.json` | yes | Passes, but the validator does not enforce `knownValues`: a value outside the list (`banana`, tried separately) also passes. The closed set the wizard authors is not carried into the lexicon; see the `string enum` row above. |
| id | `string` | `notes/lexicon-samples/id.json` | yes | |
| blob | `blob` with `accept` and `maxSize` | `notes/lexicon-samples/blob.json` | yes | The JSON form `{"$type":"blob","ref":{"$link":…},"mimeType","size"}` validates only after `jsonToLex` conversion (the script does this); the raw JSON object fails "should be a blob ref". This validator checks neither `accept` nor `maxSize`. |
| object-list | `array` of `ref` to `#<field>Item`, a named definition (`defs.stepsItem`, type `object`) in the same document | `notes/lexicon-samples/object-list.json` | yes | Task 06: the inline item object was rejected by the document schema (array `items` may not be an inline `object`), so the comment and sample now put the item object in a named definition reached by `ref`. Id is `place.starting.sample.objectList`. |
| external-id | `ref` to `#<field>`, a named definition (`defs.externalId`, type `object` {`authority`: string, `value`: string}) in the same document | `notes/lexicon-samples/external-id.json` | yes | Task 06: the inline object was rejected by the document schema (a property may not be an inline `object`), so the comment and sample now put it in a named definition reached by `ref`. Id is `place.starting.sample.externalId`. |
| provenance | `ref` to `#<field>`, a named definition (`defs.importedFrom`, type `object` {`sourceUri`: string at-uri, `author`: string did}) in the same document | `notes/lexicon-samples/provenance.json` | yes | Task 06: same fix as `external-id`; the definition is named after the reserved field, `#importedFrom`, which the validator accepts. |
| record-snapshot | `ref` to `#<field>`, a named definition (`defs.snapshot`, type `object` of the target's editable fields, all optional) in the same document | `notes/lexicon-samples/record-snapshot.json` | yes | Task 06: same fix as `external-id`. Confirms the `named definitions other than main` row above: generation emits one for every kind that carries an object. Id is `place.starting.sample.recordSnapshot`. |
