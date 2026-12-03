# Stage 3 inventory: sign-in, saving and the landing

Written 2026-11-29 for stage 3 of `notes/experiment-plan.md`: § 5 item 6 point 1's stage three
(sign-in and saving to a person's repo), with the landing's opening card moved up so a hosted
site has a front door, and the least of the dashboard that sign-in needs to land on. Not in
stage 3: the tour and its example page (stage six), the generate dialog's publish and deploy
(stage 4), the page's panes, the public page, the library and the arrangement record
(stage 5), the builder tour.

Code paths are in `../appspec-wizard-deploy` (written `wizard:`), old builder paths in
`../atproto-app-builder` (written `old:`), design paths in this repo. As of wizard `5e515ab`,
design `a0275bd`. A **Gap** is a place no ruling or drawing gives words or a look; the worker
chooses and lists the choice. Calls I made for this stage are `notes/experiment-log.md` entry 31.

## 0. What the code has today

No sign-in, no atproto packages, no network beyond the `/lexicon-garden` dev proxy
(`wizard:vite.config.ts`). The snapshot lives in memory only (`wizard:src/ui/session.ts`:
`start`, `resume`, `open`, `snapshot`). The saved record's shape exists:
`wizard:src/engine/record.ts` (`RECORD_VERSION = 1`, `{ version, document, bookkeeping }`,
`saveRecord`, `recordOf`, `loadRecord`/`openRecord`, an empty upgrade chain). No
localStorage anywhere. The header (`wizard:src/ui/header.ts`) has ☰ with Export, Open a file,
Edit as text and the workflow switch (`MenuEntry` at line 23); no Sign in, no saved mark, no
Dashboard link. `wizard:src/ui/main.ts` starts the workspace straight away; there is no
routing, no landing, no `public/`, no worker, no wrangler config.

## 1. The pieces

### N1. Sign-in client, environment switch, the worker

- **Spec.** § 2 item 1 (ui-spec 950-967): carry `old:src/app/auth/AuthService.ts`, with
  `old:src/shared/scopes.ts` and the worker's client-metadata route; both fixes recur
  unchanged (capture the return parameters at module load, before anything strips the URL;
  retry with the broad scope through a second client when the PDS rejects the narrow one).
  § 2 item 12 and § 3 item 9 *The environment switch* (1815-1826): development keeps the
  loopback client; production derives every value from the page's origin (redirect = origin,
  client id = the worker's metadata route), no env-file overrides; the root is the one
  redirect address and the return path rides in the OAuth state. § 3 item 9 *Hosting*
  (1779-1786): one Cloudflare worker serves the files with single-page fallback and its
  routes. § 3 item 6 *Sign-in* (1557-1559).
- **Old code.** `@atproto/oauth-client-browser` ^0.3.41 and `@atproto/api` ^0.19.3.
  `AuthService.ts` 14-27 (capture), 52-68 (restore), 70-109 (fallback). `environment.ts`:
  loopback client id `http://localhost?redirect_uri=…&scope=…` with redirect
  `http://127.0.0.1:8080`; hosted `${origin}/client-metadata.json` and
  `/client-metadata-compat.json`; handle resolver `https://bsky.social`. Worker
  `old:worker/index.ts` 50-56 and 81-101 builds both metadata documents from the request's
  origin; `/lexicon-garden/*` proxy adds CORS; everything else `env.ASSETS.fetch`.
  `old:wrangler.jsonc`: assets binding `ASSETS`, `not_found_handling:
  "single-page-application"`, `nodejs_compat`. `@cloudflare/vite-plugin` runs the worker in
  Vite. Tests `old:tests/auth/AuthService.test.ts`.
- **Not carried.** `/api/publish` and its secrets (stage 4, and § 3 item 6 rules it grows a
  sign-in check). The old `returnTo: location.href` (read back by nothing) is replaced by the
  ruled return path in the state.
- **Traps.** The dev page must be opened at `http://127.0.0.1:8080`, the redirect's origin, or
  the session stored in IndexedDB is not found on return. The broad-scope retry is unproven
  against a real server (the return is handled by the narrow client).
- **Missing.** All of it. The narrow scope names the new record types (entry 31).

### N2. The repo record service and saving

- **Spec.** § 2 item 2 (968-997): carry `old:src/app/services/ProjectService.ts` reworked:
  list, get, put, delete; the record holds the saved record, not a JSON string; the
  match-by-name create path goes; the version check comes in; the 500 KB refusal carries.
  The debounced save: the idea only. § 3 item 5 (1494-1543): the whole snapshot as one record;
  a signed-in person's app in the repo only, no local copy; a person not signed in keeps one
  app in localStorage under one key, no expiry; the put carries the content hash it expects
  (atproto `swapRecord`), a refusal is "Changed elsewhere", Reload fetches, Overwrite saves
  without the hash. § 1 item 10 (331-355): saving a moment after the last edit, one write per
  burst; a new app's record written the moment the builder opens; an opened file or a moved-in
  browser app saved at once; Save to PDS in ☰ saves now; the mark's words "Saving…", "Saved",
  "Unable to save", "Changed elsewhere", "Saved in this browser"; the mark is a button opening
  a popover with the reason and actions; "Unable to save": the reason as returned and Retry,
  the mark stays until a save succeeds; "Changed elsewhere": the popover opens by itself with
  Reload and Overwrite; a record over 500 KB refused with the size as the reason. § 1 item 13
  (517-530): the network gone gives the banner "Can't reach the server" with Try now, the
  mark "Unable to save", the pending save runs when the network returns; the browser's own
  leave-page prompt while the mark reads "Saving…", "Unable to save" or "Changed elsewhere".
  A record that is missing, too large, malformed or newer does not open (§ 1 item 13, 530-536).
- **Old code.** Collection `com.thelexfiles.appwizard.project`; server-assigned key via
  `createRecord`; 1500 ms debounce (`old:src/app/services/PdsSaveController.ts` 20, 47-55);
  size check 111-115; `listRecords` limit 100, no paging (32-59).
- **Missing.** The service, the save controller, the localStorage store, the mark's state.

### N3. Addresses

- **Spec.** § 3 item 9 *The builder's address* and *The browser's back* (1787-1814): the
  root serves the landing for a person not signed in and the dashboard for one signed in;
  `/build/<key>` per app (the record key); `/build` with no key for a person not signed in.
  Opening the builder pushes one history entry; nothing inside the builder touches history;
  the Dashboard link is a plain link to the root. A key with no record shows § 7 item 4
  point 2's not-found page; a record that will not read shows a page of that shape with its
  reason, Download as-is and a link to the dashboard (§ 1 item 13). A person not signed in at
  `/build/<key>` meets the sign-in card alone, "Sign in to open this app." and Sign in as its
  one button; after sign-in the address is tried again. A path the worker does not know falls
  through to the page and shows the not-found page.
- **Not-found page.** § 7 item 4 point 2 (2928-2931): says only that there is no page at this
  address, with the footer door. **Gap**: its words and look; the footer line's words (stage
  six draws them).
- **Missing.** Any routing.

### N4. The landing's cards

- **Spec.** § 1 item 1 (55-85) and § 7 item 1 (2655-2690). The opening card: "Where would you
  like to begin?", doors "Build my page from existing apps" and "Create an app", the app door's
  hint "Put it on your page, or download it and deploy it elsewhere"; no "Question 1" label;
  fine print "Already have a page or an app? Sign in. Saved an app as a file? Open it here."
  ("Sign in" in the highlight color, "Open it here" plain underlined). The app door: the text
  card "What would you like to build?", labeled Question 1, the placeholder rotating through
  six example sentences (drawn in ui-14 / ui-17 `#qtext`), then the sign-in card. A signed-in
  arrival never sees the landing. Drawn: `mockups/ui-17-tour-owner-header.html` scene 9
  (`#qdoors`, `#dpage`, `#dapp`, `#qtext`; the look), ruled as drawn.
- **Our cut (entry 31).** No tour and no example page yet: the cards sit over a plain muted
  backdrop. The header shows the tool's name and Sign in at the right.
- **Missing.** All of it.

### N5. The sign-in card and the signed-in header

- **Spec.** § 1 item 2 (86-157). The app door's card: "Sign in to save your app in your own
  repo."; hint "Or continue without signing in, and your app is saved locally in this
  browser's storage."; one box "Your handle"; under it "New to atproto? Make an account
  first."; bottom row ← at the left, "Continue without signing in", Sign in. The page door's
  card: "Sign in to build your page." / "Your page lives in your own repo, so it starts with
  a sign-in."; bottom row ← and Sign in only. The fine print's and the header's Sign in: **Gap**
  which heading (entry 31). The returning visitor (browser holds an app, not signed in): the
  card at once over the muted workspace with that app behind it, hint "Or continue without
  signing in, and keep working on the app saved in this browser.", no ←; Continue opens the
  workspace with no framing or name cards. Opened from a file at the opening card: the card
  over the file's app with the returning-visitor hint, ← kept, back to the opening card. The
  three failures, each the card back with the handle in the box and one sentence under it
  (`mockups/ui-08-landing-tour.html` 456-458): "We could not find that handle. Check the
  spelling and try again." / "You did not approve the wizard on your PDS, so nothing was
  saved. Try again, or continue without signing in." / "Something went wrong coming back from
  your PDS. Try again, or continue without signing in." The line under the heading larger
  and brighter than fine print. Look: ui-17 scene 9.
- **What follows.** App door signed in: the builder at once, the framing and name cards first,
  the held answer in Answers. Continue without: the same two cards. Page door: the dashboard.
  Fine print or header: the dashboard. Returning visitor signs in: the browser app is saved to
  the repo at once, no warning, the browser copy cleared; the dashboard opens with it on the
  shelf. A file opened while signed in: a new app in the repo, saved at once. Not signed in,
  opening a file from ☰ replaces the one browser app: an inline confirm says so and offers
  Export first (**Gap**, not drawn).
- **Header.** § 1 *Across every screen* (33-50) and § 2 item 1: the handle at the right, or
  Sign in, which reads "signing in" with a spinner while under way; the handle opens a small
  menu whose last entry is Sign out; Save to PDS in ☰, disabled with "Needs a sign-in" hover
  text (**Gap**: exact words; § 1 says "a short text … saying that it needs a sign-in") for a
  person not signed in, shown under the entry on touch screens; the far left "← Dashboard /"
  before the app name, signed in only (§ 7 item 1 point 3, drawn in `mockups/ui-04-layout-d.html`).
  The mark beside the app name: `mockups/ui-11-notices.html` (`#mark`, `#pop`) draws it and
  "Unable to save"; "Changed elsewhere" and "Saved in this browser" are **Gaps**.
- **Missing.** All of it. The header today: `wizard:src/ui/header.ts`.

### N6. The dashboard, as little as sign-in needs

- **Spec.** § 7 item 1 point 5 (2717-2723): a dashboard with nothing that can run opens
  already arranging, the shelf showing New app, Open a file and the library. Nothing can run
  before stage 4, so every stage-3 dashboard is this. § 1 item 3 (159-180): one tile per app,
  a thumbnail of its diagram and "Last saved …"; New app first, Open a file second, then the
  person's apps, most recently changed first; a tile or its "Edit in builder" opens the
  builder; a × deletes after a confirm (§ 7 item 14 point 5 gives the confirm's words); an
  unfinished app's tile says what is left and offers "Continue in builder"; a record that
  will not open shows its reason in place with Download as-is, its × still deletes (§ 1 item
  13). New app opens the builder on a new app with the framing and name cards first. Drawn:
  `mockups/ui-13-dashboard-modes.html` form A, situation 4.
- **Our cut (entry 31).** The shelf alone, under the header; no panes, no library entry, no
  Arrange button, no page switch.
- **Missing.** All of it.

## 2. Tests

The browser tests never reach a real PDS. Sign-in and the repo sit behind two small
interfaces (entry 31) with an in-memory fake chosen before load (`window.__wizardFakeRepo`),
so every flow above is walked in three browsers with a fake account. The real sign-in and a
real save are tried by hand at the check-in with the user's test account, at
`http://127.0.0.1:8080` and then hosted.
