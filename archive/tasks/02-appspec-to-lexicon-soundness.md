# Task 02 — Every AppSpec field kind compiles to a valid lexicon

Status: done 2026-09-10, reviewed by the user with the session
Serves: roadmap D, big-picture part 4.8 "Data types and lexicons"

## Work
Background. Roadmap D's grounding rule has two directions. Task 01 covers the first (what the
Lexicon specification allows that AppSpec does not express). This task covers the second, called
*soundness*: everything AppSpec can express must become a valid lexicon. `schema/v0.md` states
the intended mapping in a comment inside `dataTypes[].fields[]` that begins "Maps to lexicon at
generation" (for example: text becomes string, yes-no becomes boolean, enum becomes string with
knownValues). Nobody has yet checked those mappings against a real lexicon validator.

For each of the thirteen field kinds in the `"type"` union of `schema/v0.md`'s `fields[]` shape
(text, number, yes-no, date, reference, list-of-reference, enum, id, blob, object-list,
external-id, provenance, record-snapshot), write one file `notes/lexicon-samples/<kind>.json`
of the shape `{ "lexicons": [ ...lexicon documents... ], "record": { ...one example record... } }`.
The lexicon is a `record` type whose id follows the ratified naming scheme,
`place.starting.sample.<kind>`, with one field of that kind built exactly as the mapping comment
says. Kinds that point at another type (reference, list-of-reference, record-snapshot) add a
second small lexicon document to the same file's `lexicons` array as the target. Where the comment
leaves a choice ("number becomes integer/number"), use the option the comment names first and
write the choice in the ledger row's Finding column. The example record carries a value a
wizard-built app would plausibly write for that kind (for `number`, a value with a fractional
part; for `date`, a calendar date as the wizard's `date` kind means it).

Create `scripts/check-lexicon-samples.sh`. It runs node against the already-installed validator
`../atproto-app-builder/node_modules/@atproto/lexicon` (version 0.6.2; read it in place, install
nothing, change nothing there). For each sample file it loads every lexicon document into a
`Lexicons` instance and then validates the example record against the sample's main lexicon id.
A sample passes when neither step throws. The script exits non-zero listing every failing sample
with the validator's message, and exits 0 with one OK line otherwise.

Append to `notes/lexicon-ledger.md` a section headed `## AppSpec to lexicon` with one row per
kind and the columns: Kind | Lexicon shape used | Sample file | Passes | Finding. "Passes" is
yes or no as the script reports. "Finding" is one line: empty when the sample passes and the
mapping was unambiguous; otherwise what failed or what choice was made. Do not fix a failing
mapping by picking a different shape than the comment states; a failure is the finding.

## Needs
nobody

## After
task 01

## Reading
The rows whose Passes column is "no" and every non-empty Finding, about 100 words. If all pass,
the single OK line.

## Cost
Estimated: 25 minutes, 250k tokens.   Actual: 6 minutes, about 100k tokens (2026-09-10).

## Done check
`sh scripts/check-lexicon-samples.sh` runs to completion (its exit code is the result, recorded in
the Passes column; a non-zero exit is not a task failure). `sh scripts/check-lexicon-ledger.sh`
still exits 0. Reviewer checks yes/no: is there one sample file per kind, thirteen in all? Does
each row's Passes value match the script's output? Is every "no" row's Finding non-empty?

## Scope
`notes/lexicon-samples/` (new directory), `scripts/check-lexicon-samples.sh` (new), and the
`## AppSpec to lexicon` section of `notes/lexicon-ledger.md` only.

## Must not
Do not edit `schema/v0.md` or its mapping comment, even when a mapping fails; record the
failure. Do not choose a different lexicon shape than the comment states. Do not propose new
field kinds. Do not install packages or write anything under `../atproto-app-builder` or
`../appspec-wizard`; the validator is read in place. Do not edit task 01's `## Lexicon to
AppSpec` rows or its script. Do not edit `notes/wizard-flow.md`, `notes/decisions.md`,
`notes/open-questions.md`, or `notes/roadmap.md`.
