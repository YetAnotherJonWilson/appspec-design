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

## Where things stand and how to resume (updated 2026-11-28)

Stage 1 is done and awaiting the user's look (`notes/experiment-log.md`, "Stage 1 status").
Next: stage 2, after the user says go.

The working method that worked in stage 1:
- `notes/stage1-inventory.md` maps every question to its answer shape, drawing and gaps;
  `notes/stage1-brief.md` is the brief every parallel agent read first. Write a stage-2
  inventory and brief the same way before fanning out.
- One general-purpose agent per piece, each in its own worktree under
  `../worktrees/deploy-<id>` on branch `stage<N>/<id>` (make it with `git worktree add`, then
  symlink `node_modules` from `../appspec-wizard-deploy`). Agents commit on their branch; I
  merge into main of `../appspec-wizard-deploy`, then remove the worktree.
- After parallel pieces, one integration agent merges and reconciles overlaps, and adds
  whole-app browser walks.
- Every design call and every word chosen for an undrawn card goes in `notes/experiment-log.md`
  (next entry: 18). Commit both repos freely; no remotes exist.
- Checks: `npm run typecheck`, `npx vitest run`, `npx playwright test` (three browsers,
  about 3 minutes), `npm run check:imports`. Saved states for tests: `npm run states` from
  `e2e/states/*.answers.json`; `openAt(page, name)` in tests.
- Firefox page crashes in tests after an axe scan are the test tools, not the wizard (entry
  14). Wait inside the page with `waitForFunction` after steps that fetch.
- To look at the UI myself: headless Chromium screenshots of saved states (hand the state to
  the page as `window.__wizardStartFrom` before load).

Stage 2's list (ui-spec § 5 item 6 point 1): Back, Skip for now and pause; changing and
deleting; the manual workflow (incl. layout editing, entry 1's tree); the incomplete list;
"Edit as text"; export and open a file; the phone layout; errors and notices (incl. the
failure strip for refused answers). Engine catch-up ahead of it per § 5 item 10: the document
door, deletion and the forgetting rule (§ 3 item 3); the saved record's shape and version
(§ 3 item 5) before export. Carry-over fixes from stage 1: data type lines spill outside
their box on the map; an open card can cover the components column; Back across questions;
T15's join and wire choices; an existing page as a detail page.
