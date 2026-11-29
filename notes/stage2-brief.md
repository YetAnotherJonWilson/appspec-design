# Stage 2 brief, shared by every stage-2 task

You are one of several agents working in parallel, each in its own git worktree of the wizard
code (a TypeScript engine and a Vite browser UI). Work only in your worktree; commit there with
plain messages and no Co-Authored-By trailer. Read the other repos, never write to them.

## Read first

- `notes/stage2-inventory.md` (this repo): every stage-2 piece (E1 to E3, U1 to
  U9, the carry-over fixes): what the spec rules, its drawings, the code today and the gaps.
  Your task's sections are your ground truth. `notes/stage1-inventory.md` covers the cards.
- `notes/experiment-log.md` (this repo): design calls already made. Entry 16 settles stage 2's
  open calls; follow it. Also entry 1 (layout tree), 2 (card runs), 3 (undrawn cards), 8
  (saved states), 14 (Firefox test crashes).
- `builder/ui-spec.md`: the sections your task's inventory rows cite, and § 1 "Going back and
  changing", `notes/wizard-flow.md` (each template's behavior), `schema/v0.md`, and the
  mockups your rows name.
- In your worktree: `src/templates/cards.ts` (the card and control types, and `run`),
  `src/templates/t0`…`t6` (runs already built: copy their style), `src/ui/controls/` (one
  module per control kind, registered in `controls/index.ts`), `src/ui/card.ts`,
  `src/ui/workspace.ts`, `src/ui/text-cards.ts`, `src/engine/walk-run.ts`,
  `src/templates/runs.test.ts`, `e2e/26-*.spec.ts` and `e2e/support/helpers.ts` (the test
  pattern, and `openAt(page, name)` to start from a saved state), `scripts/make-states.ts`
  and `e2e/states/` (`npm run states` makes saved states from answer lists).

## Rules

- Every word on a card comes from the template's run, never from the UI.
- Where the spec and mockups give no words or look, choose plainly, in the voice of ui-09
  scenarios D to K, and list every such choice in your report. Do not change a ruled word.
- Keep to your scope. Others are editing other templates and map regions at the same time.
  Put new code in new files where you can: a template's run in its own template file, a
  control kind in its own `src/ui/controls/` module, a map region in its own module under
  `src/ui/map/`. Keep edits to shared files (`workspace.ts`, `card.ts`, `controls/index.ts`,
  `cards.ts`, `theme.css`, `index.html`, `engine.ts`) small and additive.
- When you add a control kind to `cards.ts`, add it to the union and its UI module. Don't
  reshape the existing kinds.
- Engine changes go through the engine's door once task A lands; never edit the document
  from the UI directly.
- Engine behavior changes only where your task names them. Keep the replay suite green. If a
  replay script must change, change it minimally and list it. Never edit a frozen fixture's
  expected document.
- Tests: a unit test per run (walk it, check the engine accepts the payload, in
  `runs.test.ts` or a file of your own). Browser tests start from a saved state of your own
  (unique file names, prefixed with your task letter), operate by keys alone, scan with axe at
  each state, and run at both widths. Use Chromium while you work, and run all three
  browsers once at the end.
- Done when `npm run typecheck`, `npx vitest run`, `npx playwright test` and
  `npm run check:imports` all pass.

## Report (under 40 lines)

What you built and the files; every word and look choice you made; any engine, replay or
test changes outside your new files; test results; what's left undone; doubts.
