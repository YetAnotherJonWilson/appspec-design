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
| boolean | Overview of Types; Field Type Definitions › boolean | `yes-no` | covered | `yes-no` maps to `boolean`. The reserved `_userEdited` field is also a `yes-no`. |
| integer | Overview of Types; Field Type Definitions › integer | `number` | covered | The schema comment says `number` maps to "integer/number"; the spec has no `number` type, only `integer`. Whether a non-whole `number` compiles to a valid lexicon is a task 02 (soundness) question; recorded, not resolved. |
| string | Overview of Types; Field Type Definitions › string | `text` | covered | `text` maps to a plain `string` with no format or length bounds. Also the emitted form of `date` (with a format), `enum` (with `knownValues`), and `id`. |
| bytes | Overview of Types; Field Type Definitions › bytes | — | candidate for out of scope | Raw binary inside the record body. Uploaded files are `blob`; nothing a wizard user would name is an inline byte string. Named by roadmap D. |
| cid-link | Overview of Types; Field Type Definitions › cid-link | — | candidate for out of scope | A bare content-hash link with no repository address. AppSpec points at records with `reference` (a strong ref carrying both address and hash); a hash alone is plumbing below the wizard's altitude. Named by roadmap D. |
| blob | Overview of Types; Field Type Definitions › blob | `blob` | covered | `blob` maps to a blob ref, reached through the T9-media upload branch. |
| array | Overview of Types; Field Type Definitions › array | `object-list`, `list-of-reference` | covered | AppSpec's only array kinds are `object-list` (an array of one-level objects) and `list-of-reference` (an array of strong refs), so a plain list of scalars — a `tags` field, an array of strings — has no equivalent. #8 parked user tags and modeled its taxonomy as an enum instead. |
| object | Overview of Types; Field Type Definitions › object | `object-list` | covered | Emitted as the item shape of an `object-list` (one level deep) and as the fixed composites behind `external-id`, `provenance`, and `record-snapshot`. A single embedded object that is not in a list, and nesting deeper than one level, have no user-authorable kind. |
| token | Overview of Types; Field Type Definitions › token | — | not yet forced | A named symbol referenced by its full name. AppSpec's `enum` values are plain strings, not tokens. No example has bound a token-valued field. |
| ref | Overview of Types; Field Type Definitions › ref | `reference` | covered | `reference` and `list-of-reference` emit a `ref` to `com.atproto.repo.strongRef`. The spec's other use of `ref` — embedding a locally defined object by name — has no equivalent; AppSpec emits sub-objects inline. |
| union | Overview of Types; Field Type Definitions › union | — | not yet forced | A field holding one of several object shapes, listed in `refs`. No field kind expresses it; `schema/v0.md` notes unions are never projected from an existing lexicon unless a component binds one, and none has. (`bindings.union` on a component is a display-time merge of whole data types, not a lexicon union.) See `union open` and `union closed`. |
| unknown | Overview of Types; Field Type Definitions › unknown | — | candidate for out of scope | Any object may appear here. There is nothing typed to author a form over or render a list from, so the wizard could neither ask about it nor show it. Named by roadmap D. |
| format at-identifier | String Formats › at-identifier | — | not yet forced | A handle or a DID. No field kind carries it. |
| format at-uri | String Formats › at-uri | — | not yet forced | No user-authorable field kind carries the format, so a user cannot make a field that holds a record address. Generation already emits it inside the reserved `provenance` composite (`sourceUri` is an `at-uri` string). The address inside a `reference`'s strong ref belongs to `com.atproto.repo.strongRef`, not to AppSpec's emission. |
| format cid | String Formats › cid | — | not yet forced | No field kind carries it. The hash inside a `reference`'s strong ref belongs to `com.atproto.repo.strongRef`. |
| format datetime | String Formats › datetime | `date` | covered | `schema/v0.md` maps the `date` kind to `string` + `format: datetime` today (full-precision timestamp with timezone, per the spec). A separate `datetime` field kind is deferred under `notes/wizard-flow.md` § "OQ-flow-2"; that deferral stands and is not resolved here. |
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
| bytes minLength | Field Type Definitions › bytes | — | candidate for out of scope | Falls with `bytes`: a size bound on a construct with no equivalent. |
| bytes maxLength | Field Type Definitions › bytes | — | candidate for out of scope | Falls with `bytes`: a size bound on a construct with no equivalent. |
| blob accept | Field Type Definitions › blob | `accept` | covered | The optional MIME-glob list on a `blob` field. |
| blob maxSize | Field Type Definitions › blob | `maxSize` | covered | The optional byte ceiling on a `blob` field. |
| array items | Field Type Definitions › array | `object-list`, `list-of-reference` | covered | Items are fixed by the kind: a one-level object (`object-list`) or a strong ref (`list-of-reference`). Any other item type — string, integer, blob, union — has no equivalent (see the `array` row). |
| array minLength | Field Type Definitions › array | — | not yet forced | No element-count bounds on either array kind. |
| array maxLength | Field Type Definitions › array | — | not yet forced | No element-count bounds on either array kind. |
| object properties | Field Type Definitions › object | `fields` | covered | A data type's `fields` are the record object's properties; an `object-list` item's nested `fields` are the sub-object's. |
| object required | Field Type Definitions › object | `required` | covered | Each field carries `required: boolean`; the required names are collected from it. |
| object nullable | Field Type Definitions › object | — | not yet forced | A property that may hold `null`. AppSpec expresses absence only by `required: false`. |
| ref ref | Field Type Definitions › ref | `reference` | covered | The emitted `ref` value is always `com.atproto.repo.strongRef`. `refTarget` names the intended data type on the AppSpec side, but the lexicon carries no typed target: a strong ref may point at any record. |
| union refs | Field Type Definitions › union | — | not yet forced | The member list of a union. No union is emitted; see the `union` row. |
| union closed | Field Type Definitions › union | — | not yet forced | Marks the member list as final. No union is emitted; a closed union is the form an example would most plausibly force first, since every member is a known shape. |
| union open | Field Type Definitions › union (default: `closed` absent or `false`) | — | candidate for out of scope | A union whose members may grow in later schema revisions, so a reader must accept shapes it has never seen. The wizard's data model is a closed set of typed kinds; an open union has no shape to author against. Named by roadmap D. A ruling against it would mean any union AppSpec emits is written `closed: true`; the `union` and `union closed` rows are unaffected. |
| record key tid | record › key (record-key spec) | `cardinality` | covered | `cardinality: "collection"` corresponds to the ordinary `tid` key (one record per write, timestamp-ordered). For an existing lexicon, a `tid` key is read as `collection` at T12. |
| record key nsid | record › key (record-key spec) | — | not yet forced | A record keyed by an NSID. No example has needed it. |
| record key literal | record › key (record-key spec) | `cardinality` | covered | `cardinality: "singleton"` corresponds to `literal:self` (one record per user). Only the `self` value is expressed; other literals have no equivalent. |
| record key any | record › key (record-key spec) | — | not yet forced | A user-chosen key string. No example has needed a content-chosen key; the framework sources `id` from the record key it assigns. |
| named definitions other than main | Lexicon Files (definitions; `#fragment` references) | — | not yet forced | AppSpec emits one record definition per data type; sub-objects are emitted inline, not as named definitions. Whether generation needs `#`-named definitions (for `record-snapshot`, say) is a task 02 question; recorded, not resolved. |
| $type field | Data model: `$type` on records, union variants, and blobs | — | not yet forced | Every record and blob carries `$type` at write time, which is the runtime's job and needs no schema construct. A `$type` discriminator on an embedded object or union member is needed only where a union is emitted, and none is. |
