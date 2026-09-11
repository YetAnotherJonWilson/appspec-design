# Task 05 — Split the ledger rows whose class depends on what qualifies the construct

Status: done 2026-09-10, reviewed by the user with the session
Serves: roadmap D, big-picture part 4.8 "Data types and lexicons"

## Work
Background. `notes/lexicon-ledger.md` § "Lexicon to AppSpec" (task 01) gives one class per
lexicon construct. For two constructs the class depends on what qualifies them, and task 01 put
that distinction in the Note column, where a mechanical copy cannot see it. The `array` row is
"covered" because AppSpec has an array of one-level objects (`object-list`) and an array of strong
refs (`list-of-reference`), but its note says an array of anything else has no equivalent. The
`ref` row is "covered" because `reference` emits a ref to `com.atproto.repo.strongRef`, but its
note says a ref to a locally named definition has no equivalent. Task 03 copied the class cell
verbatim, as instructed, so 15 published arrays of strings, refs, or unions and 3 refs to named
definitions were counted "covered" when the wizard cannot author any of them (task 03's second
reservation, reviewed 2026-09-10). Separately, task 03 gave each field one ledger row without
saying how to choose when a field carries several constructs, and the worker filed a field with a
length or count limit under its type's row, so 18 bounded fields counted "covered" although the
wizard sets no limits (task 03's first reservation). Both were ruled on 2026-09-10: split the rows,
and class a field by the least-covered construct it carries.

In `notes/lexicon-ledger.md` § "Lexicon to AppSpec", replace the four rows `array`, `array items`,
`ref`, and `ref ref` with rows split by qualifier, keeping every other row untouched:

- `array of object` — AppSpec `object-list`; covered.
- `array of ref to com.atproto.repo.strongRef` — AppSpec `list-of-reference`; covered.
- `array of string` — no equivalent; not yet forced. Note: a plain list of scalars, such as a
  `tags` field; #8 parked user tags and modeled its taxonomy as an enum instead.
- `array of integer`, `array of boolean`, `array of blob`, `array of union`, `array of ref to a
  named definition` — no equivalent; not yet forced, one row each.
- `array minLength` and `array maxLength` stay as they are.
- `ref to com.atproto.repo.strongRef` — AppSpec `reference`; covered.
- `ref to a named definition` — no equivalent; not yet forced. Note: embedding a locally defined
  object by name (`#replyRef`, `app.bsky.graph.defs#listPurpose`); AppSpec emits sub-objects
  inline, and task 02's four failing kinds show the lexicon document schema rejects that, so this
  row and `named definitions other than main` will be forced together.

Carry each replaced row's spec citation (the "Spec section" column) onto every row split from it.
Do not change any class other than by this split: every split row is either "covered" with the
equivalent the old row already named, or "not yet forced".

Update `scripts/check-lexicon-ledger.sh` so its construct list names the split rows instead of the
four replaced ones (the list is the hard-coded `constructs=` block; nothing else in the script
changes). The check that every listed construct has exactly one row then holds again.

Re-run task 03's classification over every row of `notes/lexicon-published-fields.md` with one
rule: a field falls under every ledger row its construct carries (its type, its format, each
bound, its item type, its ref target), and its Class is the least-covered of those rows' classes,
in the order covered < not yet forced < candidate for out of scope < out of scope. "Ledger row"
names the row that decided the class; when several rows tie, name the type's row. Copy the class
verbatim as before. So a post's `text` (string, maxLength, maxGraphemes) is "not yet forced" under
`string maxLength`, and `langs` (array of string, maxLength) is "not yet forced" under `array of
string`. Then recompute the counts in `notes/lexicon-ledger.md` § "Published lexicons sampled" (the
per-NSID rows and the `_all nineteen_` row) so `scripts/check-lexicon-published.sh` passes. Add one
sentence to that section, after the commit line, saying the counts were recomputed on the split
rows and the least-covered rule (task 05) and giving the old and new "Covered" totals.

## Needs
nobody

## After
task 03

## Reading
The split rows (about a dozen, 120 words) and the one sentence giving old and new Covered totals.

## Cost
Estimated: 25 minutes, 200k tokens.   Actual: 5 minutes, about 100k tokens (2026-09-10).

## Done check
`sh scripts/check-lexicon-ledger.sh` exits 0 and `sh scripts/check-lexicon-published.sh` exits 0.
Reviewer checks yes/no: do the rows `array`, `array items`, `ref`, and `ref ref` no longer exist,
and do the split rows named above all exist? Is every split row's class either "covered" with the
old row's equivalent or "not yet forced"? Is every row in `notes/lexicon-published-fields.md` whose
construct begins "array of" or "ref →" now pointed at a split row? Is every row whose construct
names a string or array maxLength, minLength, maxGraphemes, or minGraphemes classed "not yet forced" or worse? Does the
"Published lexicons sampled" section state the old and new Covered totals?

## Scope
The `array`, `array items`, `ref`, and `ref ref` rows of `notes/lexicon-ledger.md` § "Lexicon to
AppSpec" and their replacements; the `constructs=` list in `scripts/check-lexicon-ledger.sh`; the
"Ledger row" and "Class" cells of `notes/lexicon-published-fields.md`; the count rows and one added
sentence in `notes/lexicon-ledger.md` § "Published lexicons sampled".

## Must not
Do not change the class of any row other than the four being replaced, and do not class any split
row "candidate for out of scope" or "out of scope"; those rulings are task 04's. Do not touch the
`## AppSpec to lexicon` section, task 02's samples or script, or the "Lexicon construct" column of
`notes/lexicon-published-fields.md`. Do not propose new field kinds. Do not edit `schema/v0.md`, `notes/wizard-flow.md`,
`notes/decisions.md`, `notes/open-questions.md`, or `notes/roadmap.md`.
