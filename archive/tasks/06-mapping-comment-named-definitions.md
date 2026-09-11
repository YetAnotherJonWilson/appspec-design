# Task 06 — Fix the schema's lexicon mapping for the four object kinds, number, and references

Status: done 2026-09-11, reviewed by the user with the session (both reservations ruled; the comment block shortened at the user's direction)
Serves: roadmap D, big-picture part 4.8 "Data types and lexicons"

## Work
Background. `schema/v0.md` carries a comment inside `dataTypes[].fields[]` beginning "Maps to
lexicon at generation" that says what lexicon shape each AppSpec field kind becomes. Task 02
built one sample per kind exactly as that comment says and ran them through the real validator
(`@atproto/lexicon` 0.6.2). Its ledger section, `notes/lexicon-ledger.md` § "AppSpec to lexicon",
records six failures. The user ruled on 2026-09-10 (task 02's review) that four of them are fixed
by changing the comment, one is a wording fix, and one (`date`) waits on a ruling task 04 will
make. This task applies the ruled fixes; it does not touch `date`.

1. The four object-carrying kinds: `object-list`, `external-id`, `provenance`, `record-snapshot`.
   The comment says each writes its object inline. The lexicon document schema rejects an inline
   object as an array item or as a property; the object must be a named definition in the same
   lexicon file (`defs.<name>`, type `object`) that the field reaches by `ref` (`#<name>`). Task
   02 checked that the same objects pass in that form. Rewrite the comment's mapping for these
   four kinds to say: a named definition in the same lexicon document, referenced by `ref`
   (`object-list` → `array` of `ref` to `#<field>Item`; the other three → `ref` to `#<field>`),
   and name the definition-naming rule once. Then rewrite the four samples in
   `notes/lexicon-samples/` to that form and confirm they pass.

2. `number`. The comment says "integer/number". The Lexicon specification has no `number` type and
   the atproto data model bans floating-point values outright, recommending strings when integers
   will not do. Change the comment to say `number→integer (whole numbers only; the data model has
   no float; a decimal kind, stored as a string, is added only when an example forces it)`.
   Change the sample's example value to a whole number so the sample passes, and rewrite the
   ledger row's Finding to record the decimal limitation as the finding.

3. `reference` and `list-of-reference`. Both pass only when the published
   `com.atproto.repo.strongRef` document is loaded alongside. Add to the comment, once, that
   generation ships or resolves that document with the app's lexicons. No sample change.

For every kind touched, update its row in `notes/lexicon-ledger.md` § "AppSpec to lexicon": the
"Lexicon shape used" cell to the new shape, "Passes" to what the script now reports, and
"Finding" to one line saying what changed and why (cite this task). Leave the `date` row and
sample exactly as they are; its failure stays the finding until task 04's ruling.

The comment edit is small: the mapping sentence and at most three added clauses. Do not restate
the ratified decisions the comment already cites; do not reflow the surrounding comment.

## Needs
nobody

## After
task 05

## Reading
The rewritten mapping sentence in `schema/v0.md` (about 120 words) and the five changed ledger
rows (about 100 words). The user merges this task because it edits `schema/v0.md`, half of the
canonical pair.

## Cost
Estimated: 20 minutes, 150k tokens.   Actual: about 8 minutes, about 70k tokens (2026-09-10).

## Done check
`sh scripts/check-lexicon-samples.sh` reports exactly one failing sample, `date`, and no other.
`sh scripts/check-lexicon-ledger.sh` exits 0. Reviewer checks yes/no: does the mapping comment say
"named definition" (or `defs`) and `ref` for each of `object-list`, `external-id`, `provenance`,
`record-snapshot`? Does it say `integer` for `number` with no "/number" alternative? Does it
mention shipping or resolving `com.atproto.repo.strongRef`? Do the five changed ledger rows'
Passes cells match the script's output? Is the `date` sample byte-identical to before?

## Scope
The "Maps to lexicon at generation" comment in `schema/v0.md` (the one comment block, nothing else
in the file); the five sample files `object-list.json`, `external-id.json`, `provenance.json`,
`record-snapshot.json`, `number.json` under `notes/lexicon-samples/`; the six rows for those
kinds plus `reference` and `list-of-reference` in `notes/lexicon-ledger.md` § "AppSpec to
lexicon".

## Must not
Do not change the `date` mapping, the `date` sample, or the `date` ledger row; the ruling on what
a date-only value becomes is task 04's, and applying it is a later task named in that ruling's
"To apply" list. Do not add a decimal kind or any new field kind. Do not change
`scripts/check-lexicon-samples.sh`. Do not edit anything in `schema/v0.md` outside the one
comment block, and do not edit `notes/wizard-flow.md`, `notes/decisions.md`,
`notes/open-questions.md`, or `notes/roadmap.md`. Do not install packages or write anything under
`../atproto-app-builder` or `../appspec-wizard`.
