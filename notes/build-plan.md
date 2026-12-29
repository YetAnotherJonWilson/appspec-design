# Build plan: the website, from the wizard to deployable

Started 2026-11-28 as an experiment in autonomous work, which ended 2026-12-03. The code lives
in `../appspec-wizard-deploy`, public at https://github.com/YetAnotherJonWilson/starting-place
(entry 57; push `main` there). The plans live here, in `notes/`. Since 2026-12-03 the code
follows this repo's rules: the user approves each commit and rules on design calls.

## Goal

A wizard ready to host on Cloudflare, the same platform as today's app builder; the user and I
host it together once it is ready. A person signs in
with their atproto account, describes an app start to finish, and it saves to their own
storage. They end on the finished card and can download the AppSpec.

Stretch goals, in order:
1. Generate: the finished AppSpec becomes app files to download, then a deployed app at
   `/apps/{handle}/{app}` on the wizard's own address, as § 7 item 5 already rules. That
   address settles hosting: the generated apps go on Cloudflare too, not Vercel.
2. The personal page (§ 7 and its mockups).

## Order

This follows ui-spec § 5 item 6's six stages. I've moved the landing up so a deployed site
has a front door.

| # | Milestone | What you can try at the check-in |
|---|---|---|
| 1 | The question path, start to finish | answer every question, watch the map fill in, reach the finished card (locally, no sign-in) |
| 2 | The builder's other parts | Back, skip, pause, change and delete, the incomplete list, edit as text, export and open a file, phone layout, notices |
| 3 | Sign-in, saving and the landing | the whole site running locally, with sign-in and saving to a test account; then we host it together |
| 4 | Generate (stretch) | download app files, then publish a running app |
| 5 | The personal page (stretch) | your apps on your page, the public page |

## How the work runs

- Work comes in small tasks taken from the settled spec sections and their mockups. A worker
  agent builds each task. A separate reviewer agent runs the checks and reads the diff
  against the spec. I merge. I'm using a lighter version of the full pipeline, with tests in
  Chromium on every task and all three browsers at each milestone. The full pipeline's
  overhead per task would eat the budget.
- The engine stays tested by its replay suite. Old builder code (sign-in, record saving, the
  Cloudflare worker, the lexicon publisher, the generator) is carried over where § 2 says to.
- Design calls the spec leaves open go in `notes/build-log.md`. Each entry gives the
  call, why I made it, and the options I passed over, so you can review them all afterward.
  The two biggest:
  - the view's layout tree and device sizes (roadmap C9 and C10), which stage 1 needs
  - the rest of the generator spec (items 2 to 12), which stretch goal 1 needs
- No real deploy or publish happens without the user; hosting is done together.
- Sign-in on the user's machine works differently from a hosted site. Locally the old builder
  serves at `http://127.0.0.1:8080` with a loopback client id; hosted, it uses a published
  client file. See `../atproto-app-builder/src/config/environment.ts`, its
  `.specs/done/scoped-atproto-permissions.md` and `.specs/active/atcute-oauth-spike.md`, and
  ui-spec § 3 item 9. If sign-in still fails after those, ask the user.

## Spec changes to bring back to the main repo

Rulings the user made during the experiment that change a ratified spec, not just fill a gap:
- Entry 49: an Inlay component's fields come from its template (DQ-19, DQ-56, ui-spec § 1 item 15).
- Entry 54: each deployed app on its own subdomain, `{slug}--{handle's first label}.starting.place` (ui-spec § 7 item 5's `/apps/{handle}/{app}` address; generator-spec item 5). A separate apps domain before a public launch.

## Where things stand and how to resume (updated 2026-12-03)

Stages 1 to 4 are built and hosted at https://starting.place (entries 39 to 55). The user
checked stage 4 live on 2026-11-30: publishing a new data type's lexicons, building,
deploying, signing in to a deployed app and saving a record there all work. Deployed apps
each live on their own subdomain, `{slug}--{handle's first label}.starting.place` (entries
54, 55); the hosting setup is in place.

Found and fixed live along the way: sign-in broken by the first deploy (47), the handle box's
memory and suggestions (48) and Firefox's password menu over them (50), Inlay fields from the
template (49), Inlay components and the person's own record in generated apps (51), write
permission only for what an app saves (52), an unchanged app showing as changed (53), shared
sign-ins between apps and the wizard (54).

Next: the order is set by `notes/triage.md` (since 2026-12-03). Built apps' look and more
built-in components come first; stage 5, the personal page, waits (its inventory and brief are
written; its eight open questions are not yet answered).

In flight (2026-12-16):
- F6, records from anyone on the network: the local HappyView trial worked
  (`notes/happyview.md`). HappyProto, its hosted service, hasn't answered; the user, 2026-12-15:
  assume no invite, so we host HappyView ourselves. Trial folders stay in
  `../worktrees/happyview-trial*`.
  - Touches: `src/generator/plan.ts`, `src/generator/templates/atproto.ts`,
    `src/generator/templates/components.ts`, `worker/apps.ts`.
- F1, more built-in components: the set is ruled (entry 63): image, search box, filter,
  calendar, in that order. Image and gallery are live (entries 64, 65); the search box is
  live (entry 66); the filter is live (entry 67); the calendar is live (entry 68).
  - Touches: `src/templates/t12-realization.ts`, `src/engine/validate.ts`, `src/generator/plan.ts`,
    `src/generator/templates/`, `src/ui/map/components.ts`.
- F20, a place to find, build and combine components: the Basecoat trial passed locally and
  on staging, where the user signed in to an app with a real account (2026-12-16). The trial ran
  there until B12's push to `staging` (0b18940, 2026-12-17) replaced it
  (`notes/component-builder.md`). Trial folders:
  `../worktrees/basecoat-trial` (branch `basecoat-trial`, uncommitted, never merged) and
  `../worktrees/basecoat-baseline` (detached at `staging`, for comparison). D1 to D7 ruled
  2026-12-17; the building order too, six pieces starting with Basecoat and tokens
  (`notes/component-builder.md`, "Building it"). B12, piece 1's first part, is done
  (build-log entry 75). The rest of piece 1 is built and reviewed by the user, and
  pushed to `staging` (entry 76), where the full browser tests passed and the user tried it, then to
  `main`, 2026-12-18. Piece 2, the `place.starting.component` record type, is written,
  reviewed and changed (`schema/component.md`, 2026-12-21). It is published at the end of piece 3,
  the starter set, which is next.
  - Touches: `lexicons/`, `src/templates/inlay-cards.ts`, `src/generator/inlay.ts`,
    `src/generator/templates/inlay.ts`, `src/generator/theme.ts`,
    `src/ui/lookups/inlay-components.ts`.
- The full browser tests run on GitHub on each push to `staging` (build-log entry 77). Both runs so
  far, with piece 1, passed 2026-12-18.
  - Nothing moves from `staging` to `main` until that run passes.
  - While working, run only the tests a change affects, with `--workers=2`.
  - Touches: `.github/workflows/browser-tests.yml`, `e2e/`.
- F15, staging: set up and tested (entry 69). Changes go to the `staging` branch first, are
  tested at staging.starting.place, then go to `main`. Wrangler needs Node 22.12 or later.
  - Touches: `wrangler.jsonc`, `src/net/app-address.ts`, `src/net/environment.ts`,
    `worker/index.ts`, `worker/apps.ts`.

The working method (stages 1 to 3):
- `notes/stage1-inventory.md` maps every question to its answer shape, drawing and gaps;
  `notes/stage1-brief.md` is the brief every parallel agent read first; stage 2 has its own
  pair (`stage2-inventory.md`, `stage2-brief.md`). Write a stage-3 pair the same way, then
  fan out in waves by dependency.
- One general-purpose agent per piece, each in its own worktree under
  `../worktrees/deploy-<id>` on branch `stage<N>/<id>` (make it with `git worktree add`, then
  symlink `node_modules` from `../appspec-wizard-deploy`). Agents commit on their branch; I
  list the commits, and merge into main of `../appspec-wizard-deploy` once the user approves,
  then remove the worktree.
- After parallel pieces, one integration agent merges and reconciles overlaps, and adds
  whole-app browser walks.
- Every design call and every word chosen for an undrawn card goes in `notes/build-log.md`;
  the user rules on the calls. The user approves every commit, in both repos. The code repo's
  `main` pushes to GitHub, and a push deploys (entries 57, 58): ask the user before pushing,
  and run the browser tests first.
- Checks: `npm run typecheck`, `npx vitest run`, `npx playwright test` (three browsers,
  about 6 minutes), `npm run check:imports`. Saved states for tests: `npm run states` from
  `e2e/states/*.answers.json`; `openAt(page, name)` in tests.
- Firefox page crashes in tests after an axe scan are the test tools, not the wizard (entry
  14). Wait inside the page with `waitForFunction` after steps that fetch.
- To look at the UI myself: headless Chromium screenshots of saved states (hand the state to
  the page as `window.__wizardStartFrom` before load).
- Commits: use `git -C <path> add/commit/merge` so the allow rules in the original repo's
  `.claude/settings.local.json` match; tell every agent the same.
- Run browser tests with `--workers=2` or `3` and a `UI_TEST_PORT` of its own per worktree
  when several agents test at once; the machine loads up and Firefox pages crash.
- Test rules for agents (the user, 2026-11-29): while working, typecheck, unit tests and the
  agent's own browser tests in Chromium; before handing back, the whole browser suite once in
  Chromium only. The three-browser suite runs once per batch of merges, on main, by me or the
  integration agent. No loops that wait on other agents' test runs; each has its own port.
  Tell every agent this in its brief.
