# Stage 4 brief, shared by every stage-4 task

You are one of several agents working in parallel, each in its own git worktree of the wizard
code (a TypeScript engine and a Vite browser UI, no UI framework). Work only in your worktree;
commit there with plain messages and no Co-Authored-By trailer, using `git -C <worktree>`.
Read the other repos, never write to them.

## Read first

- `notes/stage4-inventory.md` (appspec-design-deploy): every stage-4 piece, G1 to G5, with
  what the spec rules, the drawings, the old builder's code and the gaps. Your task's sections
  are your ground truth.
- `notes/experiment-log.md`: entry 40 settles stage 4's open calls; follow it. Also entries
  1 (layout tree), 14 (Firefox test crashes), 16 and 31.
- `builder/ui-spec.md` and `builder/generator-spec.md`: the lines your inventory sections
  cite, and the mockups they name. Take the look from the mockup's CSS with each raw value as
  a theme token (`src/ui/styles/theme.css`); never copy a mockup's script.
- In your worktree: `src/engine/record.ts`, `src/net/repo.ts`, `src/net/auth.ts`,
  `src/net/scopes.ts`, `src/net/fake.ts`, `worker/index.ts`, `src/ui/generate.ts`,
  `src/ui/finished-card.ts`, `e2e/support/helpers.ts`, and `fixtures/*.appspec.json`.

## The interfaces (entry 40), in `src/generator/` and `src/net/`

```ts
// src/generator/files.ts
export interface GeneratedFile { path: string; content: string | Uint8Array }

// src/generator/names.ts — one function for every record type name
export interface Naming { handle?: string; placeholder?: string } // handle when signed in
export function recordTypeName(spec: AppSpec, dataTypeId: string, naming: Naming): string;
export function newLexicons(spec: AppSpec, naming: Naming): { nsid: string; doc: object }[];

// src/generator/project.ts — G1
export function sourceProject(spec: AppSpec, naming: Naming): GeneratedFile[];

// src/generator/deployed.ts — G2 (wave 2)
export function deployedCopy(project: GeneratedFile[], base: string): Promise<GeneratedFile[]>;

// src/generator/breaking.ts — G3
export interface Breaking { dataTypeId: string; field?: string; change: "type-removed" | "renamed" | "field-removed" | "kind-changed" | "made-required" | "choice-removed"; sentence: string }
export function breakingChanges(next: AppSpec, last: AppSpec, naming: Naming): Breaking[];

// src/net/generate.ts — the network side; G4 writes the worker routes, G5 the fakes
export type StepResult<T> = { ok: true; value: T } | { ok: false; reason: string };
export interface Publisher { publish(nsid: string, doc: object): Promise<StepResult<{ uri: string }>> }
export interface Deployer { deploy(appId: string, slug: string, files: GeneratedFile[], scope: string): Promise<StepResult<{ address: string }>> }
```

The record's new field (G3), on `SavedRecord` beside `document` and `bookkeeping`, version 2:
`generated?: { spec: AppSpec; address?: string; at: string; published: string[] }`. The routes (G4):
`POST /api/publish` and `POST /api/deploy`, each with a service-auth bearer token for
`place.starting.publishLexicons` / `place.starting.deployApp`, audience
`did:web:<host>#wizard`. Code against these shapes even before they land; don't reshape
them without saying so in your report.

## Rules

- Every word the spec or a mockup gives is used as given. Where none is given, choose
  plainly, in the voice of the ruled cards, and list every choice in your report.
- Keep to your scope; put new code in new files. Keep edits to shared files (`main.ts`,
  `session.ts`, `record.ts`, `theme.css`, `index.html`, `package.json`) small and additive.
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
- No real network: no publish, deploy or DNS call to a real service; Wrangler's local
  storage and fakes only.

## Report (under 40 lines)

What you built and the files; every word and look choice you made; edits to shared files;
test results; what's left undone; doubts.
