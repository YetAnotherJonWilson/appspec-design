# Task 04 — The user rules on the out-of-scope candidates

Status: done 2026-09-11, reviewed by the user with the session (done check passes; scope: six ledger cells + one decisions entry)
Serves: roadmap D, big-picture part 4.8 "Data types and lexicons"

## Work

Background. After tasks 01 to 03, `notes/lexicon-ledger.md` holds three sections: the lexicon
constructs with AppSpec's equivalent and a class for each (task 01); whether each AppSpec field
kind validates as a lexicon (task 02); and how often Bluesky's own record lexicons use each
construct (task 03). Some constructs are classed "candidate for out of scope", meaning the
ledger's author thought the user may want to rule them out for good rather than wait for an
example to force them. Only the user makes that ruling. This task is that conversation.

The session presents, in plain English and without recommending, each row classed "candidate
for out of scope": what the construct is in one sentence, the Note column's reason, how many
sampled Bluesky fields use it (from the `## Published lexicons sampled` section), and any
finding from the `## AppSpec to lexicon` section that touches it. It then presents every
soundness row whose Passes column is "no", with its Finding, as a fact to note.

For each candidate the user rules one of two ways: **out of scope** (the construct stays outside
the wizard's vocabulary, the same boundary posture DQ-44 took for subscriptions) or **not yet
forced** (it waits for an example that needs it, like every other unforced construct). The
session records the rulings as one new dated entry in `notes/decisions.md` with its index line
(the user merges it, per the merge gate), and changes each ruled row's Class cell in the ledger
to "out of scope" citing that entry's heading, or to "not yet forced". Soundness findings are
noted in the same entry as facts; any change they call for in `schema/v0.md` becomes a separate
task, named in the entry's "To apply" list, not done here.

## Needs

the user with the session

## After

task 01, task 02, task 03, task 05

## Reading

The candidate rows with their reason, use count, and any related finding, plus the failing
soundness rows: about 250 words.

## Cost

Estimated: 20 minutes of conversation, 80k tokens. Actual: about 25 minutes of conversation across 2026-09-10/11, about 60k tokens.

## Done check

`sh scripts/check-lexicon-ledger.sh` exits 0 and its output reports zero rows classed "candidate
for out of scope". `sh scripts/check-accretion.sh` exits 0 (the new decisions entry has its index
line). Reviewer checks yes/no: does every "out of scope" row cite the new entry's heading? Does
the entry name each ruled construct once?

## Scope

The Class and Note cells of `notes/lexicon-ledger.md` § "Lexicon to AppSpec", and one new entry
plus one index line in `notes/decisions.md`.

## Must not

Do not recommend a ruling or present one option as the natural one. Do not edit `schema/v0.md`
or `notes/wizard-flow.md`; a ruling that changes them lists the change under "To apply" for a
later task. Do not rule on the deferred `datetime` kind (OQ-flow-2) or on splitting the field-kind
set into representable versus authorable kinds unless the user raises either himself. Do not
change any row the user did not rule on. Do not edit `notes/open-questions.md`, `notes/roadmap.md`,
or anything in `../appspec-wizard` or `../atproto-app-builder`.
