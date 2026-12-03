# Stage 5 inventory: the personal page

Written 2026-11-30 for stage 5 of `notes/experiment-plan.md`: `builder/ui-spec.md` § 7, the
personal page. That is the dashboard (the signed-in person's own side, where their apps run
as them), the public page (the same person's page at `starting.place/@handle`, where anyone
sees their apps read-only), the switch between the two, arrange mode (where apps are placed
on either side), the page's background, and the record that stores each side's arrangement,
`place.starting.pageLayout`. It also adds the generate dialog's dashboard steps that stage 4
left out (experiment-log entry 40 point 1).

Code paths are in `../appspec-wizard-deploy` (written `wizard:`), design paths in this repo.
As of wizard `bab620f`, design `5a51013`. A **Gap** is a place no ruling or drawing gives
words or a look; the worker chooses and lists the choice. An **Open call** is a question the
spec leaves open, or that entry 54 reopened; each is listed in § 3 and is decided (by the
user or by me, in experiment-log entry 57) before workers start. This file decides none.

## 0. What the code has today

- **The dashboard** (`wizard:src/ui/dashboard/`, 420 lines): stage 3's shelf alone, under the
  landing's header (`wizard:src/ui/sheet.ts`, `header: "name"`). Heading "Not on your
  dashboard", line "nothing here can be placed yet", New app, Open a file, one tile per app
  newest first, the unfinished tile's lines, the typed-name delete confirm, the unreadable
  tile with Download as-is. No panes, no Arrange button, no switch, no status line, no
  library tile (entry 31). Delete removes the repo record only.
- **Addresses** (`wizard:src/ui/routes.ts`): `/`, `/build`, `/build/<key>`; everything else is
  the not-found page, whose words are entry 33's ("There is no page at this address." and
  "Go to the front page"), not ui-20's (see P1). No `/@handle`.
- **Records** (`wizard:src/net/scopes.ts`, `repo.ts`): the narrow sign-in scope already names
  `place.starting.pageLayout` (entry 31), so writing it needs no new permission. It names no
  `blob:` permission and no third record type. `Repo` lists, gets, creates, puts and deletes
  `place.starting.appDesign` records only. No lexicon file for `pageLayout` in
  `wizard:lexicons/`; `wizard:scripts/publish-lexicons.mjs` publishes the wizard's own
  lexicons to `@starting.place` (entry 39).
- **The saved record** (`wizard:src/engine/record.ts`, version 2): `generated` holds the last
  build's AppSpec, `address` (a host such as `grocery-test--anotherjonwilson.starting.place`
  since entry 55; an old `starting.place/apps/…` address counts as none), `at`, `published`
  and `naming`.
- **Generate** (`wizard:src/ui/generate-run.ts`, `generate-dialog.ts`, `finished-card.ts`):
  steps publish, build, deploy, download. No permission step, no "place on the dashboard"
  step, no listing; the finished card shows the address row alone and no main button
  (entries 40 point 1, 42).
- **Deployed apps** (`wizard:worker/apps.ts`, `src/net/app-address.ts`): each on its own
  subdomain, `{slug}--{handle's first label}.starting.place`, its label tied to the app's id
  (the working record's key) for good; R2 holds `sites/`, `files/`, `owners/`, `paths/`. Each
  app is a public browser sign-in client of its own, its client metadata served at
  `/client-metadata.json` on its host, scope `atproto` plus `repo:` for the types it writes
  (entries 52, 55). No delete route. No response header limits who may frame an app.
- **Generated apps** (`wizard:src/generator/`): sign in with full-page redirects
  (`templates/atproto.ts`), read the signed-in person's own repo, one exception reading the
  person's own singleton record (entry 51). **No viewer mode**: nothing reads a `subject`
  from the address, nothing reads another person's records without a session, write
  controls are always drawn. Nothing talks to a parent page.
- **Prior art for keyed apps** (§ 6 item 21): `../appspec-design/scripts/live-server-test/`
  (`page.html`, `worker.js`, `drive.mjs`), the hand-written OAuth test that proved a worker
  can sign the short proof for an app against real servers. Not in this clone; read only.

## 1. The subdomain change (entries 54 and 55) against § 7

§ 7 was written when every app ran under a path of the wizard's own origin. Its premise,
item "Across the page": "each app is the same static bundle a deployed app is, served from a
path under the wizard's origin, and told by the page who it runs for, through a session on
the dashboard and through a supplied subject on the public page." Item 9 point 1: "The page
holds one connection per app, kept in the browser and renewed quietly, and hands each pane
its own." Entry 54 found that one origin for all apps lets any app's code read the wizard's
and every other app's sign-in, and moved each deployed app to its own subdomain. What that
does to each part of § 7:

- **The public page: little.** Apps there run in viewer mode, with no session. A pane can be
  a frame showing `https://{label}.starting.place/?subject=did:plc:…` from another origin with
  no sign-in trouble. Two new needs: the app must tell the page how tall it is (a page
  cannot measure a frame from another origin, and § 7 item 14 point 1 and ui-14's "panels
  ending where their content ends" want each pane at its app's height), and the app's host
  must allow being framed by the wizard (today nothing forbids it, so anyone may frame it).
- **The dashboard: a lot.** A pane runs the app as the signed-in person, so it needs a
  sign-in. The page can no longer hand a session to an app sharing its storage. See open
  call O1 for the ways out. Two facts bound them: a person's server refuses to show its
  sign-in pages inside a frame (§ 6 item 21, "the server forbids loading its pages in a
  frame"), so any sign-in or consent from a pane is a popup or a full-page trip; and while
  apps live under `starting.place`, a frame of `x.starting.place` inside `starting.place` is
  the same site, so browsers do not split its storage off. If the apps move to a separate
  domain before a public launch (entry 54's recommendation), the frames become a different
  site: Safari and Firefox split or block a frame's storage, and a sign-in made in a popup at
  the app's own address lands in storage the frame cannot see. Whatever O1 picks should be
  tried under a second domain before that move.
- **Which copy the dashboard loads: reopened.** Item 6 point 6 makes deploy an optional extra
  and puts every built app on the dashboard; item 9 point 1 and § 6 item 23 give the
  dashboard's copy its own permission file, at an address made from the app's id, never its
  name. Today the only copy served is the deployed one, at an address made from its name
  (frozen to its id once taken). See O2.
- **The deployed address in § 7 item 5 point 1** (`/apps/{handle}/{app}`, following the
  handle): already replaced by entry 54 and listed in the plan's "Spec changes to bring
  back". A subdomain never follows a handle change (entry 54: "an address never changes once
  taken").
- **Viewer mode outside the page (item 5 point 4)** still comes for free:
  `grocery-test--alice.starting.place/?subject=alice.example.social` works once P2 lands.
- **Item 7 point 3** ("since the apps' sign-in works only under the wizard's origin"): no
  longer true; nothing to build, worth a line in the spec changes.

## 2. The pieces

Each piece names its spec lines, the drawings (Appendix B's § 7 rows), what exists and the
gaps. The ui-spec mockups for § 7 are ui-13, ui-15, ui-16, ui-19, ui-20, ui-21, ui-22, ui-25,
ui-31, with ui-27 and ui-28 for Generate's dashboard steps, ui-04 for the builder's way back
(built) and ui-17 / ui-23 for the two tours (stage six). Not § 7's: ui-26 and ui-29 (the
builder on a phone, built in stage 2).

### P1. The public page's address and shell (smallest; can ship alone)

- **Spec.** § 7 item 4 points 1 to 3 (ui-spec 2911-2937): `starting.place/@handle`, keyed by
  the DID with the handle looked up each time; `/@did:plc:…` redirects to the current
  handle's address, nothing shows the DID's address; the handle resolved from the account,
  never assigned. Point 2: one plain not-found page whether the page is off, never made, or
  the handle unknown. Point 3: a signed-in visitor sees what a stranger sees. Item 2
  (2814-2834): the masthead holds the name and the handle, the same to everyone; a visitor's
  view has no switch and no status line and keeps the footer door. Item 1 point 6 and item 4
  (2953-2960): the footer door "Made on AppSpec wizard · Make your own page"; a signed-in
  visitor's header is the wizard's name, their own handle and their menu with nothing between,
  the way to their own dashboard in that menu. Item 15 case 6 (3591-3598): the owner's server
  down gives "This page can't be reached right now", the not-found page's shape, no retry,
  the wizard's plain page with no picture. Item 14 points 4 and 6: on a phone the masthead
  stacks, the same column, the footer door at the end. Item 7 point 4: the visitor's browser
  fetches the public arrangement record first; off or no record is the not-found page.
- **Drawings.** `mockups/ui-20-public-page.html` scene 1 (`#s1-stranger`, `#s1-tomas`,
  `#s1-maya`) and scene 2 (`#s2-off`, `#s2-none`, `#s2-nohandle`): "There's no page at this
  address." with the address under it in the wizard's mono and the footer door. ui-19 scene
  4 (`#s4`) for "can't be reached". ui-16 phones 2 and 3; ui-25 for the 1024px switch.
- **Exists.** `routes.ts`; the not-found page (entry 33's words, which differ from ui-20's:
  "There is no page" against "There's no page", no address line, a "Go to the front page"
  link where ui-20 has the footer door); the handle menu (`header-account.ts`); the worker
  already hands `/@…` paths to the page.
- **Gaps.** Where "the name" in the masthead comes from (the person's Bluesky profile display
  name read from their repo, or the handle alone when there is none). The signed-in visitor's
  menu entry to their own dashboard (its words). Where the footer door leads (the landing at
  `/` is the likely answer; for a signed-in visitor that is their dashboard). How the
  visitor's browser resolves a handle: a public resolver such as Bluesky's
  `com.atproto.identity.resolveHandle`, or a small route on the wizard's worker using its
  `identity.ts` (item 7 point 1 wants no server of the wizard's for the page; resolution
  holds nothing). The page's look before backgrounds exist (P6): the first swatch, cream paper
  with dark text (item 7 point 6, "Before a person has chosen").
- **Open call.** O7: what the first, stand-alone version shows before the arrangement record
  and arrange mode exist.

### P2. Viewer mode in generated apps, and which apps qualify

- **Spec.** § 7 item 5 (2962-3019). Point 1: the app reads `subject` from its query, a DID or
  a handle; a handle is resolved first, one that does not resolve is "couldn't load"; with a
  subject the app runs with no session and no writes, reading that person's public records;
  with none it runs as usual; the bundle is the same everywhere, nothing written into it per
  page or person, asset links relative. Point 2: write controls are left out, not disabled;
  an app whose views split by audience shows its visitor view; a view mixing a list with an
  add form drops the form and lays out as if it were never there. Point 3: an app qualifies
  for the public page when, writes dropped, at least one view still shows something and every
  read it keeps is public; worked out from the AppSpec, nothing declared. Item 6 point 4: the
  reason sentence names the read ("Reads your private notes, so it can't show on the public
  page."). Point 4: nothing in the wizard offers a visitor link.
- **Drawings.** `mockups/ui-21-viewer-mode.html` scene 1 (`#s1-bands`, `#s1-prof`), scene 2
  (`#s2`, the four addresses), scene 3 (`#s3`, the reckoning table and the dimmed tile; the
  table is a drawing device).
- **Exists.** The generator's components (`templates/components.ts`, `view.ts`, `app.ts`),
  `ownRecordRead` (entry 51), the sign-in template, `deployedCopy` (the stripped copy the
  worker serves). Reads already go through one module, so a subject changes where they go.
- **Gaps.** How the app reads another person's records with no session: their PDS's public
  `com.atproto.repo.listRecords` / `getRecord` after resolving their DID to a PDS (plc
  directory, or `did:web`), blobs by `com.atproto.sync.getBlob` as today. What a viewer-mode
  app shows where it would have shown the sign-in screen. What "public" means while every
  type is public (no private types exist yet; item 12): every read of the owner's own records
  and the network reads the generator builds qualify, a read the generator leaves as a
  placeholder does not show anything, so whether an app made only of placeholders qualifies.
  The height message: the app posting its content height to its parent page whenever it
  changes (shape and name are the brief's, after O1). Whether the worker sends a header
  limiting framing of app hosts to the wizard's origin (`Content-Security-Policy:
  frame-ancestors`).
- **Touches.** Every replay fixture must still generate and pass `tsc` (entry 40 point 11).

### P3. The arrangement record

- **Spec.** § 7 item 7 (3116-3210). Point 1: one record per arrangement, under a wizard
  lexicon, holding only placement: per pane, which app (a reference to the person's own
  AppSpec record, or to a pool entry for a collected app) and where it sits, plus the
  background. Point 2: the dashboard's record is readable by anyone, and the person is told
  by a first-time notice the first time they open arrange mode (words in the spec), shown
  once per repo. Point 4: the public page's on/off is a field on the public record; no record
  is "off"; turning on creates it empty; turning off keeps the arrangement. Point 5: a pool
  record lists collected apps and carries the "already shown" flags of the three first-time
  notices and the builder tour. Point 6: a background field on each record, the first version
  writing one background to both; a color or a picture, the picture a file in the person's
  repo; light or dark text. Item 3 point 5 and item 4 point 5: where a pane sits is a slot
  in roadmap C9's rows and columns, each side its own layout, neither starting from the
  other's. § 3 item 5: the record type is apart from the working app's; the sign-in scope
  names both. Roadmap C11's data list (`notes/roadmap.md` 674-709) lists every field.
- **Drawings.** None (Appendix B: "the records themselves have nothing to draw").
- **Exists.** The collection name in `scopes.ts`; the `Repo` pattern with swap-by-hash puts
  (`repo.ts`), the fake repo (`fake.ts`); entry 1's layout tree for a view (rows of columns,
  a column holding one id, more rows or nothing, an optional width weight).
- **Gaps.** The lexicon file and its publishing (entry 39: published to `@starting.place`
  with the script, done with the user at hosting). Record keys (one fixed key per side, such
  as `dashboard` and `public`, so a visitor fetches one known address, is the obvious form).
  How a pane names an app: the appDesign record's key or its full `at://` address. Whether
  the record keeps one layout tree or three (desktop, tablet, phone), as a view does (item 3
  point 5 leaves it to C9's details; § 7 item 14 point 1 gives the phone one column in
  placed order). What a pane pointing at a deleted app does.
- **Open calls.** O3 (where the first-time flags live without a pool record), O5 (scope
  changes), O6 (the layout's form).

### P4. The dashboard at rest, the panes, the switch and the status line

- **Spec.** § 7 item 1 point 5 (2717-2723): a dashboard with nothing able to run opens
  already arranging. Item 2 (2809-2865): the switch, "Dashboard" and "Public page" with a
  sliding underline in the wizard's accent, just right of the wizard's name after a thin
  rule; the status line beside it, "Only you see this", "Public page · anyone can see this",
  "Public page · off · nobody can see this", ending in ›; pressing it opens a popover on
  desktop and a sheet on a phone with three rows, a "Public page" switch with the address
  under it, "Open my public page" (new tab) and "Copy link"; a turned-off public side shows
  "Turn on my public page" in place of the apps; the owner's public side is the visitor's
  page, rendered in viewer mode with no session, footer door included. Item 3 points 1 to 3
  (2867-2886): panes in the order placed, a new one last; always opens on the panes; an app
  opened alone becomes the only pane inside the page's chrome, masthead kept, a way back, no
  wizard header, from the dashboard only. Item 14 points 1 to 4 and 7: one column below
  1024px, each pane at its app's height, an app lays itself out by the pane's width; the
  phone header's segmented control and status line; an app opened alone on a phone under a
  one-line masthead. Item 6 point 6 and ui-28: "Open the dashboard" opens it with the app in
  view.
- **Drawings.** `mockups/ui-13-dashboard-modes.html` form A situations 1 and 3 (`#a1`,
  `#a3`), the Side control for the three header states and the status popover; ui-16 phones
  1, 4, 6, 7; ui-25 for the dashboard on the person's background at both widths. Not drawn:
  an app opened alone at desktop width (built after ui-16 phone 4); the panes in rows and
  columns (Appendix B: drawn and ruled before built, see O6).
- **Exists.** The shelf (it moves into arrange mode, P5); `sheet.ts`'s header; the handle
  menu.
- **Gaps.** What a pane shows while its app loads. The "Copy link" confirmation. How the
  dashboard brings "the app in view" (scroll and focus its pane).
- **Open calls.** O1 (how a pane runs as the person), O2 (which copy it loads), O6 (layout).

### P5. Arrange mode

- **Spec.** § 7 item 6 (3036-3114): Arrange in the wizard's header, then Done; the page
  draws back, each app gets a bar with a handle, "Edit in builder" (own apps) and a × that
  takes it off this page; a shelf rises from the bottom, titled "Not on your dashboard" or
  "Not on your public page", holding New app, Open a file, every app not on this page, and
  the way into the library at the end; the arranging controls in the wizard's dark style.
  Point 1: one arrange mode, working on whichever side the switch shows. Point 3: tiles most
  recently changed first. Point 4: on the public side a tile that can't run in viewer mode
  is dimmed, does not drop, and shows its reason on hover or tap (from P2's check). Point 5:
  changes held until Done; leaving another way asks "save your changes and continue",
  "continue without saving changes" or "cancel"; a Done that cannot save keeps everything,
  shows the warning banner "Your changes couldn't be saved. Press Done to try again." with
  the reason and "Stop without saving"; the network gone uses the same banner. Item 7 point
  2: the first-time notice over the shelf at the first arrange (words in the spec, "Got
  it"). Item 13 (3414-3463): the bar × asks nothing; the shelf × deletes an own app with the
  typed-name confirm (built). Item 14 point 5 (3496-3511): on a phone, drag a pane up or down,
  the shelf a sheet a third of the screen high with rows, an Add link per row, a pull bar
  that shrinks it to a strip. Item 1 point 2: the page door lands in arrange mode with the
  library open.
- **Drawings.** ui-13 form A situations 2, 4, 5 and 6 (`#a2`, `#a4`, `#a5`, `#a6`,
  `#a6-del`); ui-31 scenes 5 to 8 for the failing Done; ui-21 scene 3 for the dimmed tile;
  ui-16 phone 5; ui-15 scene 3 for the first-time notice's form. Not drawn: the leave
  question; keyboard moves of a pane and from the shelf (§ 4 item 4 point 1); the rows and
  columns; the shrunk strip; the "Untitled app" tile (built in stage 3).
- **Exists.** The shelf's tiles, delete confirm and file opening (`dashboard.ts`,
  `tiles.ts`); the builder's drag-and-drop and keyboard moves of components in a view's
  layout (stage 2 task F, entry 23; ui-29), a model for moving panes.
- **Gaps.** The leave question's look (an inline card in the shape of § 1 item 21's notices
  is the nearest ruled element). What "changed" means for an own app's tile order (the last
  save already orders the shelf).
- **Open calls.** O4 (the library), O6 (layout).

### P6. The page's background

- **Spec.** § 7 item 7 point 6 (3164-3210) and item 1 point 8: in arrange mode, a Background
  button left of Done with a small square showing the current background; a panel under it in
  the wizard's dark style; the page changes at once as a preview, held until Done; no Save,
  closes on a click outside. A color: eight swatches or the browser's color picker. A
  picture: one file from the device, filling the page, cropped, fixed while scrolling, shrunk
  in the browser before saving, stored in the person's repo as a public file, with the
  standing line "Saved to your repo, where anyone can see it.". Light or Dark text, the
  wizard choosing first. A new page starts on the first swatch, cream paper with dark text.
  One background written to both records. The words: "Page background", "One background,
  for your dashboard and your public page.", "Color", "Picture", "Choose a picture…" /
  "Choose a different picture…", "Text on the page", "Light", "Dark", and the two failure
  sentences. Each app keeps its own colors on its panel.
- **Drawings.** `mockups/ui-31-page-background.html` scenes 1 to 4 and 7. Not drawn: the
  panel on a phone (a sheet, as ui-16 phone 6); the unreadable picture (words ruled).
- **Exists.** Nothing. The theme tokens (`src/ui/styles/theme.css`).
- **Gaps.** The eight swatch colors (ui-31's are the drawing's; take them as drawn). How the
  wizard picks Light or Dark for a picture (average brightness of the shrunk picture is the
  plain way). The shrunk size and format.
- **Open call.** O5: saving a picture to the repo needs a `blob:` permission the sign-in
  scope does not name.

### P7. Generate's dashboard steps and the finished card's dashboard row

- **Spec.** § 7 item 6 point 6 (3104-3114): Generate always builds the app and puts it on the
  dashboard; deploy and download are optional extras; the finished card says the app is on
  the dashboard with "Open the dashboard" as its main button, plus the address when deployed;
  an Update also refreshes the dashboard copy. § 3 item 7 *The steps* (1622-1636): publish,
  build, permission, place on the dashboard, deploy, download, listing; permission is § 7
  item 9's consent popup and sits after build; placing is the UI writing the dashboard's
  arrangement record. § 7 item 9 points 2, 4, 5 (3284-3317): consent asked at Generate, the
  step waiting for a press of its button; refused, the row says so and the pane asks again;
  a permission added at an update may meet the server's old copy of the permission file for
  up to 10 minutes. § 1 items 7 and 11 as recast.
- **Drawings.** `mockups/ui-27-generate-dialog.html` scene 1 (`#s1-m1` to `#s1-m5`, the
  permission step waiting at `#s1-m3`), scene 2 (`#s2`, "On your dashboard" and the
  address), scene 5 (`#s5-deny`, `#s5-server`); `mockups/ui-28-finished-card.html` scene 2
  (`#s2-addr`, `#s2-dash`, `-changed`). The words are ruled as drawn.
- **Exists.** `generate-run.ts` (steps publish, build, deploy, download, each with a time
  limit, Retry and Stop), the dialog, the finished card with the address row only, entry
  42's words for the stage-4 cut ("The app will be built.", "Build the app").
- **Gaps.** Where a newly placed app lands in the layout (item 3 point 1: last). Whether an
  app already placed is placed again at an Update (no: it is already there). The time limit
  for the permission step (it waits for a person, so none, or a long one).
- **Open calls.** O1 and O2 decide what the permission step opens and what is placed; O8
  decides whether deploy stays optional.

### P8. Panes that cannot run

- **Spec.** § 7 item 15 (3523-3632): one shape, the pane in place at its size in the page's
  look, the app's name, one sentence, at most one action; on the public page only the name
  and "couldn't load" (item 4 point 4). Cases for own apps: 2 (the recorded version fails:
  "couldn't load"), 5 (a connection lost: "not connected" with Reconnect, or the banner "Your
  apps need to reconnect on this device" with Reconnect when several do), 8 (switched off
  after a year: not built, entry 40 point 5). Item 9 point 5: "needs a new permission" with a
  button, and the wait line "Your PDS hasn't caught up with this update yet. This will be
  ready in a few minutes.". Cases 1 and 4 are collected apps' (O4).
- **Drawings.** `mockups/ui-19-pane-errors.html` scenes 1 to 3 (`#s1-c2`, `#s1-c5`, `#s2`,
  `#s3`); ui-13 situation 7 (`#a7`) for the note above a running app. Not drawn: a phone;
  case 8.
- **Exists.** Nothing.
- **Gaps.** How the page learns that a pane's app failed or is not connected, from a frame on
  another origin: the app must say so by message (with P2's height message), or the page
  times out waiting for the first message.
- **Open call.** O1 decides most of this piece's shape: under some answers "not connected"
  is the app's own sign-in screen inside its pane.

### P9. Deleting an app takes its address down

- **Spec.** § 7 item 13 point 5 (3448-3463): deleting an own app unticks deploy, so its
  address under the wizard stops serving; the confirm's sentence (built) already says "it will
  stop working here". Point 3: when an app leaves, the page asks the person's server to revoke
  the app's connection, then forgets its own copy.
- **Exists.** The confirm and the record delete. The worker has no delete route; the label
  stays claimed (entry 55: a renamed app keeps its old label and blocks that name).
- **Gaps.** What happens to the label after a delete (freed for the same author, or kept). A
  pane on either side pointing at the deleted app is taken out of both records in the same
  act (item 13: "and so from both pages at once").
- **Open call.** O5: the delete route needs a third service method, so a scope change.

### Left out of stage 5 unless a call puts them in

- **The library and collecting** (§ 7 items 8, 10, 11, 17; item 9 points 2 to 4 for
  collecting; item 15 cases 1 and 4; the listing step of Generate): see O4.
- **Keyed apps** (§ 6 item 21; item 9 point 1's key and per-version permission files; item 15
  case 4): see O1.
- **Private data and Spaces** (item 12): no private type exists in the builder yet.
- **The landing tour and the builder tour** (items 1, 18): stage six.
- **The pool record** (item 7 point 5): needed only for collected apps, except for the flags
  (O3).
- **Known gaps from stage 4** that the plan lists as worth a task: a renamed app keeps its old
  address and blocks that name (55); two deploys at once unguarded (41, 55); list and table
  show a file field as its kind (51); nested Inlay components stay placeholders (51). P9
  touches the first.

## 3. Open calls

Each needs a decision before the pieces it names start. Options, not decisions.

**O1. How a dashboard pane runs as the signed-in person, now that each app has its own
origin.** (P4, P7, P8; § 7 item 9 point 1; the subdomain change, § 1 above.)
- (a) Each pane is a frame of the app at its own origin, and the app keeps its own sign-in
  there. A pane with no sign-in shows a Connect button that opens a popup at the app's own
  address (the server refuses frames); the page passes the person's DID so the popup signs in
  the right account; Generate's permission step opens the same popup from the dialog. Works
  under `starting.place` because the frames are the same site. Departs from item 9 point 1
  ("the page holds one connection per app … and hands each pane its own"): each app holds
  its own. Must be tried again before apps move to a separate domain, where Safari and
  Firefox split frame storage (the Storage Access API being the usual way through).
- (b) The wizard's page holds every app's sign-in, as item 9 point 1 rules, and each pane
  asks the page by message to make its requests; no token reaches app code. Survives a
  separate apps domain and keeps one place for the reconnect banner. Costs: the sign-in
  library keeps one session per account per origin (entry 54), so the page needs a store per
  app; each app's client file would need its return address at the wizard's origin (whether
  atproto allows a client file on one host with its return address on another must be
  checked); generated apps gain a second way to reach the PDS. The largest option.
- (c) No frames on the dashboard: each placed app is a card that opens the app at its own
  address in a new tab. Smallest; gives up "working apps in panes" (item 3), a ruling change.
- (d) Rejected by entry 54: apps back under paths of the wizard's origin.
- And, inside any of these: public sign-in clients as deployed apps have today (the server
  shows its consent screen at every sign-in and a sign-in lasts two weeks, § 6 item 21), or
  the keyed apps § 6 item 21 rules (the worker holds a private key and signs a short proof;
  needs hand-written OAuth code, the library not supporting it; prior art in
  `../appspec-design/scripts/live-server-test/`).

**O2. Which copy of an app the dashboard loads.** (P4, P7, P9; § 7 item 6 point 6, item 9
point 1, § 6 item 23.)
- (a) The deployed copy at its subdomain: Generate always deploys, and the deploy tick
  decides only whether the address is shown and shared. One client identity per app, not the
  two item 9 point 1 describes. Changes item 6 point 6's "deploy is optional".
- (b) A second copy per app at an address made from its id, never its name (§ 6 item 23),
  such as `{record key}--{four characters from the DID}.starting.place`, with its own client
  file; the deployed copy separate. As the spec rules; two uploads per Generate, and two
  sign-ins per app for a person who uses both.
- (c) Only deployed apps can be placed; an app built without the tick stays on the shelf.
  Changes item 6 point 6.

**O3. Where the "already shown" flags live** (the arrange-mode first-time notice now; later
the collecting notice and the builder tour), since the pool record is not built and the scope
names no third record type. (a) A field on the dashboard's arrangement record. (b) A third
record type now, with a scope change (O5). (c) The browser only, for this stage, against
"once per repo".

**O4. The library and collecting in stage 5.** (a) Out: no "Browse the library" tile; the
page door lands in arrange mode on the shelf; Generate has no listing extra. (b) In: needs
where listings are stored (the canonical library, `big-picture.md` § 4.9, not ruled for
hosting), the pool record, a second copy per collector or a shared one, version files kept
for pinning (today each label holds only its latest files), and the consent popup at Collect.
A stage of its own in size.

**O5. Scope changes, and when.** The narrow sign-in scope today names the two record types and
the two service methods. Stage 5 may need: `blob:image/*` for a background picture (P6); a
third service method for deleting an app's address (P9); a third record type (O3 b). Each
change makes every signed-in person approve the wizard once more, as stage 4 did. (a) Batch
every change into one release. (b) Leave pictures and the delete route for later; colors
only. (c) Make the changes as each piece lands.

**O6. The panes' layout.** Item 3 point 5 rules C9's rows and columns for both sides, and
Appendix B says they are drawn and ruled before being built; nothing is drawn. (a) Draw it
first with the user (a new mockup), the record and arrange mode waiting on it. (b) Build a
stand-in now, one column of panes in placed order at every width (item 14 point 1's phone
rule used everywhere), with the record's form ready for rows and columns later; a
departure from item 3 point 5, logged. (c) Reuse entry 1's layout tree and the builder's
layout editing (stage 2 task F) for panes without a drawing, as my call, logged.

**O7. What the first public page shows before arrange mode exists** (P1 shipped alone).
(a) Every app the person has deployed, read from their public `place.starting.appDesign`
records (each with a current `generated.address`), as cards linking to their addresses.
Needs nothing new in the repo; departs from item 7 point 4 (off until turned on) and from
"only what was placed", though every deployed address is already public. (b) Only what a
public `place.starting.pageLayout` record lists, the record written for the demonstration by
a script or by a minimal "Turn on my public page" that places every deployed app; honors
the on/off rule, needs P3 first. (c) Hold P1 until P3 and P2, and ship it with real panes.

**O8. Deploy as an extra.** Tied to O2: whether the generate dialog keeps deploy as an
optional tick (as ruled) or every Generate deploys.

## 4. Tests

The browser tests never reach a real PDS. Extend the fake repo (`fake.ts`) to hold
`place.starting.pageLayout` records, and add a fake public reader (resolve a handle, fetch a
public record or list, as a visitor's browser does) installed before load the same way. App
frames are served by the real worker code over the in-memory bucket inside Playwright routes,
as entry 55's tests do, at `*.localhost` hosts. A real sign-in in a pane, a real consent
popup and a real public page are tried by hand at the check-in with the user's test accounts,
locally and then hosted, in Safari and Firefox as well as Chrome (frame storage differs).
