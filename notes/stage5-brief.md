# Stage 5 brief, shared by every stage-5 task

You are one of several agents working in parallel, each in its own git worktree of the wizard
code (a TypeScript engine and a Vite browser UI, no UI framework). Work only in your worktree;
commit there with plain messages and no Co-Authored-By trailer, using `git -C <worktree>`.
Read the other repos, never write to them.

Stage 5 is the personal page, `builder/ui-spec.md` § 7: the dashboard (the signed-in person's
own side, where their apps run as them), the public page (`starting.place/@handle`, where
anyone sees their apps read-only), the switch between the two, arrange mode, the page's
background, the record that stores each side's arrangement, and the generate dialog's
dashboard steps.

## Read first

- `notes/stage5-inventory.md` (appspec-design-deploy): every stage-5 piece, P1 to P9, with
  what the spec rules, the drawings, what exists and the gaps. Your task's sections are your
  ground truth. Its § 1 says what moving each deployed app to its own subdomain (entries 54
  and 55) changes in § 7; read it whatever your piece.
- `notes/experiment-log.md`: entry 57 settles stage 5's open calls (O1 to O8 in the
  inventory); follow it. Also entries 1 (the layout tree), 14 (Firefox test crashes), 31
  (the record types and the sign-in scope), 40 and 42 (stage 4's cut of the generate
  dialog), 51 and 52 (what generated apps read and ask for), 54 and 55 (subdomains).
- `builder/ui-spec.md`: the lines your inventory sections cite, and the mockups they name.
  Take the look from the mockup's CSS with each raw value as a theme token
  (`src/ui/styles/theme.css`); never copy a mockup's script. Arranging controls are in the
  wizard's dark style; the page under them is in the page's own look (§ 7 item 6).
- In your worktree: `src/ui/main.ts`, `src/ui/routes.ts`, `src/ui/sheet.ts`,
  `src/ui/header-account.ts`, `src/ui/dashboard/`, `src/net/repo.ts`, `src/net/scopes.ts`,
  `src/net/fake.ts`, `src/net/app-address.ts`, `src/engine/record.ts`, `worker/index.ts`,
  `worker/apps.ts`, `e2e/support/helpers.ts`, and `e2e/n6-dashboard.spec.ts` or
  `e2e/g5-generate.spec.ts` for the test pattern. Generator pieces: `src/generator/` and
  `fixtures/*.appspec.json`.

## The interfaces

Code against these shapes even before they land; don't reshape them without saying so in
your report. Lines marked *after entry 57* are filled in from the open calls before fan-out.

```ts
// src/net/page-layout.ts — P3. The arrangement record, place.starting.pageLayout.
export type Side = "dashboard" | "public";            // also the record key
export interface Pane { id: string; app: string }     // app: the place.starting.appDesign record key
export interface Background { color?: string; picture?: BlobRef; text: "light" | "dark" } // BlobRef: @atproto/api
export interface PageLayout {
  side: Side;
  on?: boolean;                 // the public record only; no record means off (§ 7 item 7 point 4)
  panes: Pane[];                // placed order (§ 7 item 3 point 1)
  layout?: unknown;             // rows and columns: after entry 57 (O6)
  background?: Background;      // absent: the first swatch, cream paper, dark text
  shown?: { arrangeNotice?: boolean }; // after entry 57 (O3)
  updatedAt: string;
}
export interface Layouts {      // the signed-in person's own; on Account beside repo
  get(side: Side): Promise<{ layout: PageLayout; cid: string } | "missing">;
  put(side: Side, layout: PageLayout, swapCid?: string): Promise<SaveResult>; // SaveResult from repo.ts
}

// src/net/public-reader.ts — P1. What a visitor's browser reads, no session.
export interface Person { did: string; handle: string; pds: string; name?: string }
export interface PublicReader {
  /** A handle or a DID; "not-found" for a handle that doesn't resolve or a DID with no PDS. */
  person(handleOrDid: string): Promise<Person | "not-found" | "unreachable">;
  record(p: Person, collection: string, rkey: string): Promise<unknown | "missing" | "unreachable">;
  records(p: Person, collection: string): Promise<{ rkey: string; value: unknown }[] | "unreachable">;
}

// src/generator/public-check.ts — P2. § 7 item 5 point 3 and item 6 point 4.
export function publicCheck(spec: AppSpec): { ok: true } | { ok: false; reason: string };

// The pane messages — P2 sends them from a generated app, P4 and P8 listen.
// From an app in a frame to its parent page, only when window.parent !== window:
//   { appspecPane: 1, kind: "height", height: number }   whenever the content height changes
//   more kinds after entry 57 (O1): "not-connected", "failed"
// The page checks event.origin against the frame's own origin and ignores anything else.

// src/ui/page/pane-address.ts — P4. The frame address for an app.
//   public side: `https://{host}/?subject={did}`  (§ 7 item 5 point 1, the DID always)
//   dashboard:   after entry 57 (O1, O2)
```

`src/net/fake.ts` gains `pageLayout` records on the fake account, and a fake public reader set
by a test as `window.__wizardFakePublic` (people by handle and DID, their records, switches
for "unreachable"), chosen before load as the fake repo is. P1 writes the reader and its
fake; P3 writes `Layouts` and its fake.

## The pieces and waves

One worktree per piece, `../worktrees/deploy-<id>` on branch `stage5/<id>`. Each wave starts
once the one before it is merged. Sizes are rough: lines of code with tests, and one agent's
run.

**Wave 1, no dependencies between them.**
- **P1, the public page's address and shell** (inventory P1). `/@handle` and `/@did:…` (the
  redirect), the real and fake `PublicReader`, the masthead (name and handle), the footer
  door, the not-found page reworded to ui-20 (address under it, footer door; update the
  stage-3 tests that pin entry 33's words), "This page can't be reached right now", the
  stranger's and the signed-in visitor's headers, the phone column. What it shows in the
  body is entry 57's O7. **The smallest piece and the one that can ship alone**: under O7 (a)
  it reads the person's public `place.starting.appDesign` records and shows each deployed app
  as a card (its name, its description, its address as a link), so after one merge and one
  deploy `starting.place/@anotherjonwilson.bsky.social` shows the user's apps to anyone.
  About 600 to 900 lines; one agent, a few hours. P4 later turns the cards into panes.
- **P2, viewer mode in generated apps** (inventory P2). The `subject` parameter, handle
  resolution, public reads from the subject's PDS, write controls left out, the audience
  view, "couldn't load" for a handle that won't resolve; `publicCheck` and its reason
  sentences; the height message. Every fixture still generates and passes `tsc`. About 800
  lines; one agent.
- **P3, the arrangement record** (inventory P3). The lexicon file in `lexicons/`, the
  `PageLayout` type and its checks, `Layouts` real and fake, the line in
  `scripts/publish-lexicons.mjs` (not run: publishing is done with the user), and any scope
  change entry 57 makes. About 400 lines; one agent.
- **P9, deleting an app takes its address down** (inventory P9), if entry 57 keeps it in:
  the worker's delete route with its service method, the dashboard's delete calling it, the
  label freed or kept as entry 57 says. About 300 lines; one agent.

**Wave 2.**
- **P4, the panes, the switch and the status line** (inventory P4; needs P1, P2, P3). One
  renderer for an arrangement as panes, used by the dashboard, the owner's public side and
  `/@handle` (which replaces P1's cards with frames at `?subject=`); the header's switch and
  status line with its popover and phone sheet; "Turn on my public page"; an app opened
  alone; "Open the dashboard" with the app in view; a dashboard with nothing to run opening
  in arrange mode (until P5, the stage-3 shelf). The dashboard's frames as entry 57's O1
  says. About 1200 lines; one agent.
- **P7, Generate's dashboard steps** (inventory P7; needs P3). The permission step (as O1
  says), the "place on the dashboard" step writing the dashboard record, ui-27's and ui-28's
  ruled words for the dashboard row and "Open the dashboard", entry 42's stage-4 words
  replaced. About 600 lines; one agent.

**Wave 3.**
- **P5, arrange mode** (inventory P5; needs P4). Arrange and Done, the bars, the shelf rising
  from the bottom (the stage-3 shelf moves here), dragging and keyboard moves, the dimmed
  tile on the public side, held changes, the leave question, the failing Done's banner, the
  first-time notice, the phone sheet with Add. Exposes the held changes as
  `ArrangeDraft` (below) for P6. About 1500 lines; one agent, the largest piece.
- **P6, the background** (inventory P6; needs P3, and P5's draft interface, so it can run
  beside P5). The Background button and panel, swatches, the color picker, a picture shrunk
  and saved (if entry 57 allows the `blob:` permission), Light and Dark, the two failure
  sentences, the phone sheet; the page drawing its background on both sides and at
  `/@handle`. About 700 lines; one agent.
- **P8, panes that cannot run** (inventory P8; needs P4). The pane note in the page's look,
  the public "couldn't load", "not connected" and Reconnect, the reconnect banner, "needs a
  new permission", as far as entry 57's O1 leaves them the page's to draw. About 500 lines.

```ts
// src/ui/page/arrange-draft.ts — P5 writes it, P6 uses it.
export interface ArrangeDraft {
  readonly side: Side;
  layout(): PageLayout;                      // the side's arrangement with the changes in hand
  change(fn: (l: PageLayout) => PageLayout): void; // a change held until Done
  setBackground(b: Background): void;        // written to both sides at Done (§ 7 item 7 point 6)
  onDone(fn: () => Promise<{ ok: true } | { ok: false; reason: string }>): void; // a step Done awaits, the picture upload
}
```

**Wave 4.** One integration agent merges and reconciles the overlaps, adds whole-site walks
(a signed-in person builds an app, Generate places it, the dashboard runs it, arranges it onto
the public page, sets a background, and a stranger opens `/@handle`), and runs the
three-browser suite. Then hosting with the user: the `pageLayout` lexicon published, any scope
change, the deploy, and a real sign-in in a pane and a real public page checked in Safari and
Firefox as well as Chrome.

## Rules

- Every word the spec or a mockup gives is used as given. Where none is given, choose
  plainly, in the voice of the ruled cards, and list every choice in your report.
- Keep to your scope; put new code in new files (the page's in `src/ui/page/`). Keep edits to
  shared files (`main.ts`, `routes.ts`, `sheet.ts`, `session.ts`, `record.ts`, `scopes.ts`,
  `theme.css`, `index.html`, `package.json`, `worker/index.ts`) small and additive.
- Never edit the document from the UI; the engine and `session.ts` own it. Keep the replay
  suite green; don't touch the engine unless your task says so.
- A frame's message is trusted only from the frame's own origin; app code never gets the
  wizard's sign-in or another app's.
- Tests: unit tests for logic (vitest); browser tests start from a saved state or the root,
  with the fake repo and the fake public reader, operate by keys alone, scan with axe at each
  state, and run at both widths. App frames are served by the real worker code over the
  in-memory bucket inside Playwright routes, as entry 55's tests do. While you work, run
  only your own browser tests, in Chromium. Before reporting, run the whole suite once in
  Chromium only (`--project=chromium --workers=3`, with `UI_TEST_PORT` set to your task's
  port). Never Firefox or WebKit; never a loop that waits on other test runs.
- Done when `npm run typecheck`, `npx vitest run`, the Chromium browser suite and
  `npm run check:imports` all pass.
- No real network: no publish, deploy, sign-in or DNS call to a real service; Wrangler's
  local storage and fakes only.

## Report (under 40 lines)

What you built and the files; every word and look choice you made; edits to shared files;
test results; what's left undone; doubts.
