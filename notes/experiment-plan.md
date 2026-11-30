# Experiment: finish the wizard to deployable

Started 2026-11-28. Two clones with no remotes: `../appspec-wizard-deploy` (the code) and
`../appspec-design-deploy` (this repo, the plans). I run both, make commits, and make the
design calls the spec leaves open.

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
- Design calls the spec leaves open go in `notes/experiment-log.md`. Each entry gives the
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

## Where things stand and how to resume (updated 2026-11-29)

Stages 1 to 3 are built. The user has tried stage 3 locally with a real account: signing in,
saving, returning and reopening work (`notes/stage3-inventory.md`, `stage3-brief.md`;
experiment-log entries 31 to 37, with the "Stage 3 status" note). Since that look: the order
card (entries 32, 34) and two fixes for a deleted data type's question (36, 37), merged.

Since then (entry 38): a question already asked comes back when the person asks for it; the
user re-checked entries 37 and 38 and found them fixed. Three browsers on main: 995 of 996
passed; the one, Firefox's sign-out test, crashed the page under the test tools (entries 14
and 33's known Firefox crash) and passed 9 of 10 alone.

Hosted at https://starting.place with the user (entry 39); `place.starting.appDesign` published.

Next, in order:
1. The user signs in on the hosted address and saves an app. The first try (2026-11-30, about
   12:45 a.m.) failed at Bluesky with `invalid_client_metadata`, though the hosted
   `client-metadata.json` has the same shape as the old builder's working one. Likely cause:
   servers still sent to the domain's old DigitalOcean DNS (an address that does not answer);
   the domain has since been deleted at DigitalOcean. If it still fails after about 1:30 a.m.,
   look into the file itself. Stage 4 does not wait on this.
2. Stage 4: `notes/stage4-inventory.md`, `stage4-brief.md`, calls in experiment-log entry 40.
   Wave 1 done (entries 41 to 44): G4 merged into main; G1, G3, G5 held on their branches.
   Wave 2 running: G2 (the deployed copy) in `../worktrees/deploy-g2` from `stage4/g1`, port
   5245; the integration of G1, G3, G5 in `../worktrees/deploy-int4`, port 5246. Then merge
   G2 and wire `deployedCopy` into the build step. A real deploy waits on the user: ask them,
   when stage 4 is ready to host, to create the R2 bucket and set the three worker secrets
   listed in entry 41 (the commands are there).

The working method (stages 1 to 3):
- `notes/stage1-inventory.md` maps every question to its answer shape, drawing and gaps;
  `notes/stage1-brief.md` is the brief every parallel agent read first; stage 2 has its own
  pair (`stage2-inventory.md`, `stage2-brief.md`). Write a stage-3 pair the same way, then
  fan out in waves by dependency.
- One general-purpose agent per piece, each in its own worktree under
  `../worktrees/deploy-<id>` on branch `stage<N>/<id>` (make it with `git worktree add`, then
  symlink `node_modules` from `../appspec-wizard-deploy`). Agents commit on their branch; I
  merge into main of `../appspec-wizard-deploy`, then remove the worktree.
- After parallel pieces, one integration agent merges and reconciles overlaps, and adds
  whole-app browser walks.
- Every design call and every word chosen for an undrawn card goes in `notes/experiment-log.md`
  (next entry: 31). Commit both repos freely; no remotes exist.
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
