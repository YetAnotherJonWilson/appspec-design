# Digest — example #24 "Demand" board, re-drive after the DQ-68 ruling (2026-08-30)

Evidence: `../appspec-wizard/sessions/24-demand-sites.json` (the re-driven session, 130 transcript entries), `../appspec-wizard/sessions/archive/24-demand-sites.2026-08-29-dq68-wall.json` (the prior walled session), `examples/apps/24-demand-sites.md` (co-spec and run record § "Run record — re-drive 2026-08-30"), `notes/decisions-queue.md` (DQ-71). Claims below were checked against the transcript and working trees; typecheck and tests were re-run and confirmed (clean; 172 of 172 pass).

## 1. Outcome

**wall: no-legal-answer at the method question (T16), step 130**, on the read "the supporter count and list include the supporters of any request merged into it" (r12) — queued as **DQ-71**. Rounds 1 and 2 of the four co-spec rounds fully expressed and placed on pages; round 3's requirements data-bound, and its asks read (r13) — yesterday's wall — now bound to a real method; round 4 (the remembered default kind) never reached. No document emitted.

## 2. The story

"Demand" is a public board where people post a request for something they want to exist and others join it to show demand; owners post updates, mark requests fulfilled, and can merge duplicates or hand off ownership. Yesterday's drive walled at the method question (T16) for "see the asks aimed at my requests": the query vocabulary could not say "keep records that point at one of my own records". That gap was ruled today as DQ-68 (a query's scope may now name one of the caller's collections with no field, meaning the caller's records themselves, matched by identity). The ruled engine change was copied onto the wizard working tree, the walled session was archived, and its 128 accepted answers were replayed into a fresh session with the floor checked at every step — all 128 answers are byte-identical to the archive, verified. Step 129 then answered the asks read with the newly ratified form (`getAsksForMyRequests`, an aggregation from everyone, kept where the ask's `request` field points at one of the caller's own Request records), and the engine accepted it: DQ-68's wall is cleared on main exactly as its trial predicted. One step later the next queued read — the supporter count that must also include supporters of any request *merged into* the one on the page — reached its own method question, and no option could say "follow the merge link from the request the page selected". The driver declared a wall at step 130 rather than pick a misleading answer.

## 3. What got expressed

3 answers (intent statements); 13 requirements (6 reads, 7 user actions); 5 data types (Request, Support, Update, OwnershipGrant, Ask; 16 fields); **4 methods** — getBoard, getSupporters, getUpdates, and the new getAsksForMyRequests, the session's only new node versus the archive; 9 components; 3 pages (board, request page, my requests). Pressure points: 2 (asks aimed at my requests) **cleared** at step 129; 1 (counting across a merge) **walled** at step 130; 3–5 as in the first session's digest; 6 (session two) never reached, as were round 4, round 3's components, and the generation gate (T19).

## 4. Where it stopped and why

On the floor: **Author an appview/computed query method and bind it to its read** (T16) for r12. Options as presented: bind an existing query (getBoard, getSupporters, getUpdates, or the new getAsksForMyRequests) or make a new one; query or procedure; served as appview, computed, or unset; and a scope choice for every collection — now including DQ-68's "(the records themselves)" form for all five types. The `need`, verbatim:

> The read on the floor is 'on a request's page, the supporter count and list include the supporters of any request merged into it' (r12): the Support records across everyone's repos whose 'request' is the given request OR is a request whose 'mergedInto' points at the given request — existing records collected as they are, MORE of them, by following one reference link on Request. The lens is relative to the caller PARAMETER (the request on the page), not to the caller's own records. No presented option expresses it. Binding the existing getSupporters mis-declares: its description says 'pointing at the given request' and the bind-existing arm writes edges only, so the merge-following would live nowhere. A new served:appview method with input dt-request and returns dt-support is the same map as getSupporters; the defining difference — follow mergedInto — would live only in the free-text description (the 'honest plumbing, dishonest map' reading DQ-67 declined for #22). served:computed + derivesFrom [dt-support, dt-request] declares a derivation, but nothing is derived — the records come back unchanged (DQ-67: existing records, fewer or more of them, is still an aggregation). The scope slot — including DQ-68's ratified records-themselves form, which cleared r13 one step earlier in this same session — is caller-relative by definition ('one of YOUR OWN collections'); every 'scope in:' entry on the screen would declare a false match, because the merged-in requests belong to other people, not the caller. The need: a way for an aggregation to say its corpus follows a reference link from the input parameter (supports of X plus supports of any Request whose mergedInto is X) — a parameter-relative join, not a caller-relative scope — or a ruling that link-following stays in description prose. This is the co-spec's pressure point 1 ('if no honest slot exists: wall'). Queued as DQ-71 per the DQ-68 ruling (point 3: not folded in, its own decision).

In plain terms: DQ-68's new form answers "which records are *mine*" — it compares against the caller's own collections. This read's lens is about the *record on the page*: which requests were merged into it, whoever owns them. The merged-in requests belong to other people, so every caller-relative scope on the screen would state a false match; binding or cloning getSupporters hides the merge-following in prose or nowhere; "computed" would call a plain gather a derivation. The vocabulary has no parameter-relative slot at all — a different gap than yesterday's, foreseen by the co-spec as pressure point 1 and by every DQ-68 option trial.

## 5. Consultations and legibility findings

None in the two new steps. (The replay harness `sessions/replay-from-transcript.ts` re-entered previously accepted answers with the floor checked; that is tooling, not a mid-question consultation. The first session's one logged consultation — the page-placement answer shape — is in that session's digest.)

## 6. Anomalies

- None affecting the outcome. Zero rejected payloads across all 130 entries; all 128 replayed answers matched the archive exactly; the floor-match claim in the run record is consistent with the transcript.
- The copied engine change also grew `docs/replay-authoring.md` by 7 lines and the engine tests by 51 (all passing) — housekeeping, no effect on the run.
- The step 129 answer's free-text description restates the scope in words; since the lens now also lives in the structured `scope`, this is redundancy, not the prose-only drift DQ-67 rejected.

## 7. Files touched

- **../appspec-wizard** (all uncommitted): the four DQ-68 engine files copied from the trial (`src/templates/t16-method.ts`, `src/types/appspec.ts`, `src/engine/engine.test.ts`, `docs/replay-authoring.md`); `sessions/24-demand-sites.json` rewritten as the re-driven canonical session; the old session moved to `sessions/archive/24-demand-sites.2026-08-29-dq68-wall.json`; `sessions/replay-from-transcript.ts` added (the trial's floor-check harness, now generic).
- **appspec-design** (this repo): `examples/apps/24-demand-sites.md` gained the re-drive run record; `notes/decisions-queue.md` gained DQ-71. (Other modified files in the tree — wizard-flow, schema, decisions, README, archives — carry the DQ-68 ruling's propagation, done before this run, not by it.)

## 8. For the user

- Rule on whether a query's vocabulary can say "follow a reference link from the selected record" — the merge-crossing supporter count, with four laid-out options including leaving it in prose or changing the product (DQ-71).
- Both repos' changes from today — the copied engine change, the new session files, the run record, and the queue entry — sit uncommitted and await his commits.
