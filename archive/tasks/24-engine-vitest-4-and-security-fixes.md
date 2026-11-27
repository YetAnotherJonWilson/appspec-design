# Task 24 — Clear the engine repo's security alerts: Vitest 4, and vite-node listed directly

Status: done 2026-11-27
Serves: upkeep of `../appspec-wizard`; no roadmap item

## Work

Background. On 2026-11-27 `npm audit` in `../appspec-wizard` reported six vulnerabilities, all
in tools used only for building and testing: two critical (tinypool, which Vitest 3 uses to
run tests in parallel), two high (nanoid, source-map-js), two moderate (postcss, and
`@vitest/mocker`). The critical two are fixed only by moving Vitest from 3 to 4, which npm
calls a breaking change. `npm run wizard` runs the headless driver through vite-node, which
the project never lists: it is installed only because Vitest 3 depends on it, and Vitest 4
does not. Ruled 2026-11-27 by the user: list vite-node directly, and the
bar is no high or critical alert left, not zero alerts.

1. Run `npm audit fix` (without `--force`). Then run `npm run check` and record in the report
   whether it passed. This step is not expected to break anything; if it does, stop and
   report, since the cause is then not Vitest 4.
2. In `package.json`, change `vitest` to `^4.1.12` and add `vite-node` at `^5.3.0` to
   `devDependencies` (5.3.0 is the newest that works with the project's Vite 7; 6.0.0 needs
   Vite 8). Run `npm install`.
3. Run `npm run check`. Fix what Vitest 4 breaks: `vitest.config.ts`, and test files only
   where Vitest 4 changed an API they use (an import, a renamed function or option, a
   changed mock call). Each such edit keeps what the test checks.
4. Run `npm audit --audit-level=high`: it passes, no high or critical alert left. List any
   moderate or low alert still reported in the report, and leave it.
5. Run `npm run wizard -- start <a file in a temporary folder>`: it prints the T0 question.
6. If `README.md` or `docs/driving.md` names the Vitest version or says where vite-node comes
   from, bring that line up to date.

## Needs

nobody

## After

none. It touches test files, `package.json` and the lockfile, so it does not run while any
other task in `../appspec-wizard` is running.

## Reading

The reviewer's result line and the report's list of test edits: under 150 words.

## Cost

Estimated: 25 minutes, 250k tokens. Actual: about 7 minutes, 157k tokens (8 agents: test-writer, worker x3, reviewer x4; the first three reviews failed only on a missing commit).

## Done check

In `../appspec-wizard`:

- `npm audit --audit-level=high` passes (no high or critical alert);
- `npm run check` passes: type check, unit tests with the 18 replay tests among them, the
  browser tests in all three browsers, and the import check;
- `npm run wizard -- start <temp file>` prints the T0 question;
- `package.json`'s diff is the `vitest` version and the added `vite-node` line, nothing else;
- every edited test file appears in the report with each edit and the Vitest 4 change that
  required it, and no edit removes or loosens an assertion.

## Scope

In `../appspec-wizard`: `package.json`, `package-lock.json`, `vitest.config.ts`; test files
(`*.test.ts` under `src/`) only for the edits Work step 3 allows; the version lines of
`README.md` and `docs/driving.md` Work step 6 names. Nothing else.

## Must not

Do not run `npm audit fix --force`. Do not upgrade Vite, TypeScript, Playwright or any other
package to a new major version, and add no package but vite-node. Do not edit engine or UI code
under `src/`, a fixture, or a replay script (`src/engine/replay-*.test.ts`); if one of them
needs a change, stop and report a wall. Do not remove, skip or loosen a test. Do not
swap vite-node for another runner. Do not edit anything in the design repo.
