# Process efficiency — working note (discussion in progress)

_Started 2026-09-05. A working note for one discussion; fold into `notes/roadmap.md` § A (and
delete this file) when the discussion concludes. Read this whole file before resuming — it holds
the brief, the evidence, the proposal so far, and where the conversation stopped._

## The brief (the user's words, 2026-09-05, condensed)

We keep roadmap items unblocked so something runs in the background while waiting on a ruling,
a question, or a co-spec. That works, but:

1. We have much more capacity per week (time and tokens) than we use.
2. We usually have one background task; a better-designed system could run more.
3. The user still absorbs a lot of information before ruling, and is the bottleneck while
   nothing else runs.

The main thing to avoid: creating tasks for the sake of running more background tasks. So the
system must be **audited** as it is built. The DQ tooling (option trials, the summarizer, the
red-preparer) may not be saving time or tokens: it runs in the background (good), but takes a
long time, uses a lot of tokens, and the reports come back (1) very long, as much reading as
before they existed, (2) thick with jargon, (3) so they do not clarify or summarize — and
summarizing should be their main job.

Goal: a system that uses more capacity per week, has more tasks ready to run without the user's
input, and **lowers** what the user must read to rule — without wasting tokens or handing back
long, confusing reports. Design it *and* build the tools to audit it. The user's lean: start
from the roadmap — not editing it yet, but discussing how to edit and break it down so it becomes
the starting point of the new system.

## Evidence gathered (2026-09-05)

- To rule on DQ-69 the user was handed ~17,000 words: the queue entry with its prepared block
  (~4,000), three option reports (~10,800), the comparison (~2,200). Over an hour of reading.
- Trial and landing reports run 3,100–4,800 words each (`notes/trials/`). Summarizer
  comparisons run 2,100–3,000 words — not summaries.
- Today's landing agent: ~25 minutes, ~390,000 tokens, a 4,700-word report. The propagation
  agent: ~21 minutes, ~356,000 tokens — but its brief demanded a **30-line reply leading with
  what to check**, and that reply was usable as-is. One data point that the format fix works.
- Roadmap D (the lexicon-coverage audit) has been runnable, needing nobody, since July, and
  nothing surfaced it. The roadmap's "blocked on" line finds the next thing but is too coarse
  to keep several agents busy.

## Proposal so far (Claude's, not yet agreed)

**Card plus record.** Every agent produces two outputs. The *record* is the long report, filed
under `notes/trials/`, read only when a question needs it. The *card* is at most one screen,
plain English: what is being decided, the recommended answer with one reason, what it costs if
wrong. If a card cannot fit a screen, the question is not ready for the user and goes back to
the session to narrow.

**The unit format for the roadmap.** Each item breaks into units (one agent run, or one
conversation with the user, with a clear finish). Each unit carries four fields:

- *Who it needs*: nobody / the user alone / the user with the session. Only "nobody" runs in
  the background.
- *What the user must read* to unblock or accept it, in words — the number to drive down.
- *Expected cost*: agent minutes and tokens, estimated before, recorded after.
- *Done check*: the mechanical test that says it is finished, so the audit can score it.

The roadmap keeps its prose (the why) and gains a short unit table per item; sessions scan the
tables for work.

**Audit tooling.** A run ledger, one row per agent run: date, agent, task, tokens, minutes,
words of output, words the user actually read, and whether the ruling changed because of it.
Kill rule: an agent whose output the user keeps having to re-ask about is rewritten or dropped.

**Proposed order.** (1) Walk the roadmap and break each item into units, on paper first.
(2) Rewrite all five agents' report contract to card plus record. (3) Start the ledger; backfill
today's runs. (4) Build the co-spec proposer (roadmap A role 1) — co-specs are the other place
the user is the bottleneck.

## The roadmap walk (first pass, for reaction)

- **A (the agent pipeline)** — the system itself; first. Units: the report-contract rewrite
  (nobody; the user accepts the card format once); the run ledger (nobody); the co-spec
  proposer (nobody to build; the user reacts to its first draft, #27); the co-spec reviewer
  (nobody; done when it catches a known flaw in an old co-spec).
- **D (lexicon-coverage audit)** — one unit, nobody, a ledger; the user reads only the
  out-of-scope rows. Runnable today.
- **B (the app-list phase)** — intake walkthroughs, user-with-session, one per idea; the
  proposer shrinks each from a conversation to a correction. #26 and #27 first.
- **C4 step 5 (the browser UI)** — the largest pool of nobody-work; idle only because it waits
  on the user's go-ahead. Splits into scaffold, one screen per template, the DQ-71 controls.
- **C5, C7, C8, F, G** — each needs a forcing example, i.e. a co-spec, i.e. the user. Research
  notes are mostly written. G is no longer blocked by the refactor.
- **C6 (Spaces)** — one user-alone unit: react to #23 (yes / no / replace with #26); then
  steps 2–5 are nobody-work.

What the walk showed: nearly every background-capable unit waits on one of three small things
from the user — the UI go-ahead, a reaction to #23, the first co-spec correction. The nobody
units that can start today are in A and D. Audit tooling comes before scaling.

## Where the conversation stopped

Two questions were put to the user and not yet answered:

1. Does the unit format carry what he needs to decide quickly?
2. Does the C4 UI go-ahead belong on this session's plate or later?

The user chose to clear context and resume the discussion fresh from this note.

## Standing feedback that applies to this work (from memory, restated)

Short answers by default; one-item explanations under ~120 words. Plain language; gloss every
term; no repo-coined jargon; "ask" is a verb. Reports must summarize, not narrate. No
multiple-choice dialogs. The user commits.
