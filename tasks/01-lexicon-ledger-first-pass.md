# Task 01 — Lexicon construct ledger, first pass

Status: done — marked ready 2026-09-08 by the user; worker finished 2026-09-08; reviewed 2026-09-09, four reservations ruled (union split kept; byte limits fall with bytes; at-uri and did reclassed not yet forced; record keys stay covered)
Serves: roadmap D, big-picture part 4.8 "Data types and lexicons"

## Work
Background. A *lexicon* is the published schema for a data type on the AT Protocol network.
The atproto Lexicon specification (https://atproto.com/specs/lexicon) lists every construct a
lexicon may use: field types, string formats, per-type constraints, and record-level settings
such as the record key. AppSpec is this project's document format; its data types live in
`schema/v0.md` under the `dataTypes[].fields[]` shape, where the `"type"` union lists the field
kinds and a comment beginning "Maps to lexicon at generation" says what each kind becomes in a
lexicon. Today nobody has written down which lexicon constructs AppSpec can express and which it
cannot. This task writes that down as a ledger, in the style of `notes/coverage-matrix.md`.

Create `notes/lexicon-ledger.md`. Open with a short header: the date the spec was read, the
spec's Lexicon language version (the `lexicon: 1` value), and one sentence each for the three
classes below. Then a section headed `## Lexicon to AppSpec` holding one table row per construct,
with the columns: Construct | Spec section | AppSpec equivalent | Class | Note.

Rows to include, one each:
- The record-schema field types from the spec's "Overview of Types" table: boolean, integer,
  string, bytes, cid-link, blob, array, object, token, ref, union, unknown (12 rows).
- Each string format the spec lists under "String Formats": at-identifier, at-uri, cid,
  datetime, did, handle, nsid, tid, record-key, uri, language (11 rows).
- Each constraint the spec lists under a field type's definition, one row per type-and-constraint
  pair (for example "integer minimum", "string maxGraphemes", "string knownValues", "array
  maxLength", "object nullable", "union closed", "blob accept"). Read the spec's "Field Type
  Definitions" for the full list; do not work from memory.
- The record-level constructs: each record key type (tid, nsid, literal, any), named definitions
  other than `main` inside one lexicon file, and the `$type` field on objects and union members.

Class is exactly one of: **covered** (AppSpec has an equivalent; name the field kind or key in
backticks, and that literal must appear in `schema/v0.md`), **not yet forced** (no equivalent, and
no worked example has needed one; this is the default whenever there is no equivalent, per the
accrete-from-examples rule), or **candidate for out of scope** (no equivalent, and there is a
one-line reason in the Note column why the user may want to rule it out for good). The roadmap
already names open unions, `unknown`, `bytes`, and `cid-link` as candidates; record them so.

Two rows the roadmap calls out must be present and specific: the `array` row must say that
AppSpec's only array kinds are `object-list` and `list-of-reference`, so a plain list of scalars
(a `tags` field, an array of strings) has no equivalent; the `datetime` format row must state what
`schema/v0.md` maps the `date` kind to today and cite the standing deferral in
`notes/wizard-flow.md` § "OQ-flow-2".

Create `scripts/check-lexicon-ledger.sh` (POSIX sh, in the style of `scripts/check-accretion.sh`).
It holds the construct names as a literal list, one per line, and fails (exit non-zero, one line
per problem) if: any listed construct has no row under `## Lexicon to AppSpec`; any row's class
is not one of covered / not yet forced / candidate for out of scope / out of scope; any
"covered" row's backticked equivalent does not occur verbatim in `schema/v0.md`; any "out of
scope" row does not cite a `## 20YY-MM-DD` heading that exists in `notes/decisions.md` (this last
check is empty on this pass; task 04 fills it). Prints one OK line otherwise.

## Needs
nobody

## After
none

## Reading
The rows classed "candidate for out of scope", with their Note column: about 150 words. The
rest of the ledger is reference.

## Cost
Estimated: 25 minutes, 250k tokens.   Actual: 20 minutes, 95k tokens.

## Done check
`sh scripts/check-lexicon-ledger.sh` exits 0. In addition, a reviewer checks yes/no: does the
ledger header state the spec read date and Lexicon version? Do the `array` and `datetime` rows
say what the Work section requires? Are the four roadmap-named constructs classed "candidate for
out of scope"?

## Scope
`notes/lexicon-ledger.md` (new), `scripts/check-lexicon-ledger.sh` (new).

## Must not
Do not class anything "out of scope"; only the user rules that (task 04). Only "candidate for
out of scope" is available here. Do not resolve or lean on OQ-flow-2 (the deferred `datetime`
kind); record the deferral. Do not propose new field kinds or any change to the closed field-kind
set. Do not include the query, procedure, subscription, or permission-set primary types, or the
`params` type: they are not record-schema constructs (queries are roadmap G; subscriptions were
ruled out by DQ-44). Do not edit `schema/v0.md`, `notes/wizard-flow.md`, `notes/decisions.md`,
`notes/open-questions.md`, `notes/roadmap.md`, `notes/coverage-matrix.md`, or anything in
`../appspec-wizard` or `../atproto-app-builder`.
