# Task 25 — A record of an engine failure says it is about the engine

Status: done 2026-11-27
Serves: roadmap C4, big-picture part 4.4 "The wizard's user interface"; build step "the first path" (a path step), not the last task

## Work

Background. A record of a refusal says `where`: `"document"` or `"answer"`
(`src/engine/problems.ts` in `../appspec-wizard`). Task 14's browser session turns an
ordinary error, a bug that carries no records, into one record, and set `where: "answer"`
for want of a ruling. Ruled 2026-11-27 (DQ-80, `notes/decisions.md` 2026-11-27 (sixth)): a
third kind, `"engine"`, the engine itself failed.

1. `Problem.where` in `src/engine/problems.ts` is `"document" | "answer" | "engine"`; its
   comment says what the third means.
2. `problemsOf` in `src/ui/session.ts` gives `where: "engine"` for an error that is not a
   `Refusal` with records. A `Refusal`'s records pass through as they do today.
3. `docs/driving.md`, where it lists the two values of `where` (line 81), names the third and
   says only the browser session gives it; the engine and the driver never do.

## Needs

nobody

## After

task 14

## Reading

The reviewer's result line: under 50 words.

## Cost

Estimated: 15 minutes, 150k tokens. Actual: about 3 minutes wall time, 70k tokens (the reviewer reported 6 minutes).

## Done check

In `../appspec-wizard`, `npm run check` exits 0. Task 14's throw test also checks that the
one record has `where: "engine"` and an empty path. A new test, named for this task, checks
that a refused answer's records through the session still say `"answer"` or `"document"`,
never `"engine"`.

## Scope

In `../appspec-wizard`: the `where` line and its comment in `src/engine/problems.ts`,
`problemsOf` in `src/ui/session.ts`, task 14's throw test in
`src/ui/14-browser-session-over-the-engine.test.ts`, the line of `docs/driving.md` that lists
`where`'s values, and new tests.

## Must not

Do not make the engine or the driver give `"engine"`; a bug still passes through them as the
error it is (task 23). Do not change any other record's `where`. Do not build the failure
strip or any screen. Do not add a package.
