# Task 03 — Bluesky's record lexicons, measured against the ledger

Status: done 2026-09-10, reviewed by the user with the session
Serves: roadmap D, big-picture part 4.8 "Data types and lexicons"

## Work
Background. Roadmap D names two pressures the ledger serves. The second is *adoption*: a wizard
data type may adopt a lexicon already published on the network (DQ-19, `notes/decisions.md`
§ 2026-06-04), and the ledger should bound which published lexicons the wizard can express. This
task gathers the first evidence: it measures a fixed sample of real published lexicons against
the classes task 01 assigned. It reports counts; it draws no conclusion.

The sample is every lexicon whose primary type is `record` under the `app.bsky` namespace in
the bluesky-social/atproto repository, read from raw.githubusercontent.com at one commit of
`main` that the task resolves once (via the GitHub contents API) and records. As of 2026-09-08
there are seventeen: app.bsky.actor.profile, app.bsky.actor.status, app.bsky.feed.post,
app.bsky.feed.like, app.bsky.feed.repost, app.bsky.feed.generator, app.bsky.feed.threadgate,
app.bsky.feed.postgate, app.bsky.graph.follow, app.bsky.graph.block, app.bsky.graph.list,
app.bsky.graph.listitem, app.bsky.graph.listblock, app.bsky.graph.starterpack,
app.bsky.graph.verification, app.bsky.labeler.service, app.bsky.notification.declaration. If the
repository at that commit has more or fewer, use what it has and say so.

For each lexicon, walk the properties of the `main` definition's `record` object, top level only.
For each property write one row to a new file `notes/lexicon-published-fields.md` with the
columns: NSID | Field | Lexicon construct | Ledger row | Class. "Lexicon construct" is the type
plus what qualifies it (string format, array item type, ref target, union member count, whether
the union is closed). "Ledger row" names the row in `notes/lexicon-ledger.md` § "Lexicon to
AppSpec" that the construct falls under; "Class" copies that row's class verbatim. A construct
with no ledger row gets Ledger row "none" and Class "no row". Do not follow refs into other
files; the ref itself is the construct.

Append to `notes/lexicon-ledger.md` a section headed `## Published lexicons sampled`: the commit
hash and fetch date, then one row per NSID with the columns: NSID | Fields | Covered | Not yet
forced | Candidate | No row (all counts), then a closing list of every construct that produced
"no row", once each.

Create `scripts/check-lexicon-published.sh` (POSIX sh). It fails, one line per problem, if: the
section lacks a commit hash line; any of the sampled NSIDs lacks a summary row; any summary row's
Fields count differs from that NSID's row count in `notes/lexicon-published-fields.md`; any
per-field Class is not one of covered / not yet forced / candidate for out of scope / out of
scope / no row; any "no row" construct is missing from the closing list. Exits 0 with one OK line
otherwise.

## Needs
nobody

## After
task 01

## Reading
The summary table and the closing "no row" list, about 150 words. The per-field file is
reference.

## Cost
Estimated: 30 minutes, 300k tokens.   Actual: 5 minutes, about 80k tokens.

## Done check
`sh scripts/check-lexicon-published.sh` exits 0. `sh scripts/check-lexicon-ledger.sh` still exits
0. Reviewer checks yes/no: is the commit hash a full 40-character hash? Does the per-field file
have a row for every property of every sampled record?

## Scope
`notes/lexicon-published-fields.md` (new), `scripts/check-lexicon-published.sh` (new), and the
`## Published lexicons sampled` section of `notes/lexicon-ledger.md` only.

## Must not
Do not conclude which lexicons the wizard can or cannot adopt; report counts. Do not propose a
split between kinds the wizard can represent and kinds it can author, or any new field kind; if
the counts seem to call for one, the ledger's numbers are the whole report. Do not edit task 01's
`## Lexicon to AppSpec` rows or add rows to them; a missing row is reported as "no row". Do not
edit `schema/v0.md`, `notes/wizard-flow.md`, `notes/decisions.md`, `notes/open-questions.md`,
`notes/roadmap.md`, or anything in `../appspec-wizard` or `../atproto-app-builder`.
