# Task 07 — Apply the date ruling and reclass the seven published open-union fields

Status: done 2026-09-11, reviewed by the user with the session (done check passes; the one reservation applied by the session per the user's datetime ruling)
Serves: roadmap D, big-picture part 4.8 "Data types and lexicons"

## Work
Background. On 2026-09-11 the user ruled (`notes/decisions.md` § 2026-09-11, task 04) that the
`date` field kind keeps its mapping to `string` + `format: datetime` and stores a full timestamp;
a calendar date with no time is a plain `string` with no format; and no separate kind is added
until an example forces one. The same entry ruled `union open` *not yet forced* rather than a
candidate for out of scope. This task applies those two rulings to the files the ruling could not
touch, plus one stale sentence task 06 left.

1. `notes/lexicon-samples/date.json`: change the example record's `visitedOn` value from the bare
   date `2026-09-10` to the full timestamp `2026-09-10T00:00:00Z`. Nothing else in the file changes.
   `sh scripts/check-lexicon-samples.sh` must then report zero failures.
2. `notes/lexicon-ledger.md` § "AppSpec to lexicon", the `date` row: Passes to `yes`; Finding to one
   line saying the bare date failed under the `datetime` format, the ruling keeps the full-timestamp
   mapping, and a calendar-only date is a plain string with no format (cite the 2026-09-11 entry).
   In the same section's intro paragraph, replace "which reported 6 of 13 samples failed" with the
   current result and date ("re-run 2026-09-11 after tasks 06 and 07, all 13 pass").
3. `schema/v0.md`, the "Maps to lexicon at generation" comment: after `date→string+format datetime`
   add, in parentheses, "a full timestamp; a calendar date with no time is a plain string with no
   format, and gets no kind of its own until an example forces one". No other change to the comment.
4. `notes/lexicon-published-fields.md`: the seven per-field rows whose Ledger row is `union open`
   (profile labels, status embed, feed generator labels, post embed, post labels, list labels,
   labeler service labels): Class cell from "candidate for out of scope" to "not yet forced".
5. `notes/lexicon-ledger.md` § "Published lexicons sampled", the counts table: move each of those
   seven fields from the Candidate column to the Not yet forced column on its NSID's row (post moves
   2; profile, status, generator, list, labeler service move 1 each), and the `_all nineteen_` row
   to Not yet forced 49, Candidate 0. In the paragraph above the table, add one sentence: the
   Candidate column reads 0 since the 2026-09-11 ruling reclassed `union open`.

## Needs
nobody

## After
task 06

## Reading
The added clause in the mapping comment (about 30 words) and the rewritten `date` ledger row
(about 50 words). The user merges this task because it edits `schema/v0.md`, half of the canonical
pair.

## Cost
Estimated: 10 minutes, 80k tokens.   Actual: about 6 minutes, about 60k tokens.

## Done check
`sh scripts/check-lexicon-samples.sh` reports 0 of 13 samples failed. `sh scripts/check-lexicon-ledger.sh`
exits 0. `sh scripts/check-lexicon-published.sh` exits 0 (per-field classes and the counts table
agree). `grep -c "candidate for out of scope" notes/lexicon-published-fields.md` prints 0. Reviewer
checks yes/no: does the `date` sample differ from HEAD only in the `visitedOn` value? Does the
mapping comment's `date` clause say "plain string with no format"? Does the ledger's `date` row cite
the 2026-09-11 entry? Does the `_all nineteen_` row read 34 / 49 / 0 / 0?

## Scope
`notes/lexicon-samples/date.json` (one value); `schema/v0.md` (the one `date` clause inside the
"Maps to lexicon at generation" comment, nothing else in the file); `notes/lexicon-ledger.md` § "AppSpec
to lexicon" (the `date` row and the intro's failure count) and § "Published lexicons sampled" (the
counts table and one added sentence); `notes/lexicon-published-fields.md` (seven Class cells).

## Must not
Do not add a calendar-date kind or any new field kind. Do not change any sample other than
`date.json`, or any ledger row other than the `date` row and the seven counts-table rows. Do not
change any check script. Do not edit
`notes/wizard-flow.md`, `notes/decisions.md`, `notes/open-questions.md`, `notes/roadmap.md`, or
anything under `../appspec-wizard` or `../atproto-app-builder`.
