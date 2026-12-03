# Stage 3 brief, shared by every stage-3 task

You are one of several agents working in parallel, each in its own git worktree of the wizard
code (a TypeScript engine and a Vite browser UI, no UI framework). Work only in your worktree;
commit there with plain messages and no Co-Authored-By trailer, using `git -C <worktree>`.
Read the other repos, never write to them.

## Read first

- `notes/stage3-inventory.md` (appspec-design-deploy): every stage-3 piece, N1 to N6, with
  what the spec rules, the drawings, the old builder's code and the gaps. Your task's sections
  are your ground truth.
- `notes/experiment-log.md`: entry 31 settles stage 3's open calls; follow it. Also entries
  14 (Firefox test crashes) and 16 (the saved record).
- `builder/ui-spec.md`: the lines your inventory sections cite, and the mockups they name.
  Take the look from the mockup's CSS with each raw value as a theme token
  (`src/ui/styles/theme.css`); never copy a mockup's script.
- In your worktree: `src/ui/main.ts`, `src/ui/session.ts`, `src/ui/header.ts`,
  `src/ui/files.ts`, `src/ui/notices.ts`, `src/engine/record.ts`, `e2e/support/helpers.ts`
  and an `e2e/*-stage2-*` or recent spec for the test pattern.

## The two interfaces (entry 31), in `src/net/`

```ts
// src/net/auth.ts
export interface Account { did: string; handle: string; repo: Repo }
export interface Auth {
  /** At page load: the account if a session exists or a sign-in just returned; the failure if it returned badly. */
  restore(): Promise<{ account?: Account; failed?: "refused" | "return-failed" }>;
  /** Starts sign-in; the page leaves for the PDS. Rejects with "not-found" for a handle that does not resolve. `returnTo` is a path. */
  signIn(handle: string, returnTo: string): Promise<void>;
  signOut(): Promise<void>;
}
// src/net/repo.ts
export interface StoredApp { key: string; cid: string; record: SavedRecord; createdAt: string; updatedAt: string }
export interface AppSummary { key: string; cid: string; updatedAt: string; record?: SavedRecord; unreadable?: string }
export type SaveResult = { ok: true; cid: string } | { ok: false; why: "changed-elsewhere" | "too-large" | "network" | "refused"; reason: string };
export interface Repo {
  list(): Promise<AppSummary[]>;               // newest first, every page
  get(key: string): Promise<StoredApp | "missing" | { unreadable: string }>;
  create(record: SavedRecord): Promise<{ key: string; cid: string }>;
  put(key: string, record: SavedRecord, swapCid?: string): Promise<SaveResult>;
  delete(key: string): Promise<void>;
}
```

`src/net/fake.ts` holds the in-memory fakes; a test sets `window.__wizardFakeRepo` (an object
of stored apps, a handle, and switches for each failure) before load and the page uses the
fakes. Task N1 writes `auth.ts` and the real Auth; N2 writes `repo.ts`, the real Repo and
the fakes. Code against these shapes even before they land; don't reshape them without
saying so in your report.

## Rules

- Every word the spec or a mockup gives is used as given. Where none is given, choose
  plainly, in the voice of the ruled cards, and list every choice in your report.
- Keep to your scope; put new code in new files. Keep edits to shared files (`main.ts`,
  `header.ts`, `session.ts`, `theme.css`, `index.html`) small and additive.
- Never edit the document from the UI; the engine and `session.ts` own it. Keep the replay
  suite green; don't touch the engine unless your task says so.
- Tests: unit tests for logic (vitest); browser tests start from a saved state or the root,
  with the fake repo, operate by keys alone, scan with axe at each state, and run at both
  widths. While you work, run only your own browser tests, in Chromium. Before reporting,
  run the whole suite once in Chromium only (`--project=chromium --workers=3`, with
  `UI_TEST_PORT` set to your task's port). Never Firefox or WebKit; never a loop that waits
  on other test runs.
- Done when `npm run typecheck`, `npx vitest run`, the Chromium browser suite and
  `npm run check:imports` all pass.

## Report (under 40 lines)

What you built and the files; every word and look choice you made; edits to shared files;
test results; what's left undone; doubts.
