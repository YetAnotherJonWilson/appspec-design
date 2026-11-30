# Stage 4 inventory: Generate

Written 2026-11-30 for stage 4 of `notes/experiment-plan.md`: everything behind the Generate
button (§ 5 item 6 point 1's stage four), up to "download app files, then publish a running
app". Calls I made for this stage are `notes/experiment-log.md` entry 40; read it with this.

Code paths are in `../appspec-wizard-deploy` (written `wizard:`), old builder paths in
`../atproto-app-builder` (written `old:`), design paths in this repo. As of wizard `5fc98b8`,
design `9cd7989`. A **Gap** is a place no ruling or drawing gives words or a look; the worker
chooses and lists the choice.

Not in stage 4 (entry 40 point 1): placing the app on the dashboard as a running pane, the
permission step and its popup, the dashboard apps' signing key and per-app permission files,
the listing and its picture. They need the page's panes and the arrangement record, which
are stage 5. The dialog shows only the steps that run.

## 0. What the code has today

- Generate (`wizard:src/ui/generate.ts`) downloads the emitted AppSpec, a stand-in from
  entry 16; disabled, it opens the incomplete list (`wizard:src/ui/incomplete.ts`). The
  finished card (`wizard:src/ui/finished-card.ts`, words in `src/templates/finished.ts`) has
  Generate as its main button.
- `Engine.emit(author?)` (`wizard:src/engine/engine.ts` 897) refuses an incomplete document
  and writes the author into `app`; the schema's `app` has `description?` but emit does not
  take it.
- The saved record (`wizard:src/engine/record.ts`, `RECORD_VERSION = 1`) is `{ version,
  document, bookkeeping }`; no last generated AppSpec, address or time.
- New data types carry no record type name in the document; the name is derived at
  generation. The signed-out person's placeholder segment (§ 1 item 11) is not built.
- The worker (`wizard:worker/index.ts`) serves the two client-metadata documents, the Lexicon
  Garden proxy and the files; no publish route, no deploy route, no storage binding
  (`wizard:wrangler.jsonc`). Sign-in's narrow scope is `wizard:src/net/scopes.ts`.
- No generator, no Sucrase, no ZIP writer.

## 1. The pieces

### G1. The generator: AppSpec to a source project

- **Spec.** `builder/generator-spec.md` § 1 points 1 to 3 (ruled): TypeScript, one file per
  view and per component; the project's file list; what is carried from `old:src/generator/`
  and how. Items 2, 6, 10 and 11 of its scope list are entry 40's calls. The lexicon mapping
  is `schema/v0.md`'s "Maps to lexicon at generation" comment (about line 385), checked
  against `notes/lexicon-samples/` (`notes/lexicon-ledger.md`); `reference` needs
  `com.atproto.repo.strongRef` shipped beside the app's lexicons.
- **Names.** § 3 item 6 *Publishing*: a signed-in author's new type is
  `place.starting.<handle labels reversed>.temp.<name>`; § 1 item 11: signed out,
  `place.starting.<segment>.unpublished.<name>`. An adopted type keeps its `lexicon.nsid`.
  One function makes them; the comparison and the publish route use the same one.
- **Old code.** `old:src/generator/index.ts` (the file list), `config/`, `templates/`,
  `app/` (Main, Router, Store, UI), `atproto/` (Auth, Session, Api, Types), `Lexicon.ts`,
  `Readme.ts`, `views/ViewPage.ts` and `components/` as reference for item 2. Its output
  fails `tsc` (7 errors on a two-view sample); ours must pass.
- **Traps.** Imports of the app's own files end in `.js`; no `import.meta.env`; only
  strippable TypeScript (no enums, no namespaces, no parameter properties); the views follow
  the layout tree's three sizes (entry 1; `wizard:src/engine/layout-tree.ts`).
- **Missing.** All of it.

### G2. The deployed copy

- **Spec.** `builder/generator-spec.md` § 1 points 1 and 2: the same source with types
  stripped by Sucrase in the browser, loaded only at Generate; `index.html` loading `main.js`
  with an import map; packed atproto library files, the same for every app, made by the
  wizard's own build, each listing its exports. § 2 item 12 (ui-spec 1159-1162).
- **Missing.** Sucrase, the packing script, the deployed file list. The generated app's
  sign-in at its own address is entry 40 point 6.

### G3. The comparison, the record's new fields, emit's description, the placeholder

- **Spec.** § 3 item 7 *The comparison*: a pure function over two AppSpecs, run in the
  browser before the confirm; the working record gains the last generated AppSpec, the
  deployed address and the time, written when a build succeeds; an app never generated shows
  no warning. *How the UI asks*: emit takes the description with the author. What counts as
  breaking is generator-spec item 7 (entry 40 point 7). § 1 item 11 and § 6 item 15: the
  placeholder segment, sixteen lowercase letters and digits, the first a letter, drawn once
  for the app when a signed-out person makes its first new type, kept in the document; the
  notice at that first type (**Gap**, not drawn).
- **Old code.** None.
- **Missing.** All of it; the record version goes to 2 with its first upgrade step.

### G4. The worker: publish, deploy and serving the apps

- **Spec.** § 3 item 6 *Publishing and the caller check* (ui-spec 1566-1583): one POST, a
  service-auth token from the person's PDS addressed to the worker and naming the method,
  checked against the DID document's key, the handle resolved back to the DID, only names
  under the handle's segments; the DNS record covering the longer name. § 2 item 4 carries
  the old publisher. § 6 item 20: publishing is safe to repeat. § 6 item 19: files served
  until nobody opens the app for 12 months. § 7 item 5 point 1: `/apps/{handle}/{app}`.
  § 6 item 23: the files the dashboard loads are addressed by an id unique to the app (the
  dashboard is stage 5; the deployed address is by name).
- **Old code.** `old:worker/index.ts` 58-185 (publish: writes each lexicon into the
  builder's account with an app password, then the DNS record; DigitalOcean's API).
- **Missing.** All of it. The account is `@starting.place` (entry 39); DNS is Cloudflare's.
  The real secrets, the storage bucket and the DNS token come from the user (entry 40
  point 5); local runs use Wrangler's local storage and a fake DNS.

### G5. The generate dialog

- **Spec.** § 1 item 11 (ui-spec 357-470) and item 13's two run states (538-562); § 3 item 7
  *The steps* and *Progress*; § 6 item 15 (the author, the signed-out person). Drawn in
  `mockups/ui-22-library-contents.html` scene 4 (the first screen),
  `mockups/ui-27-generate-dialog.html` scenes 1 to 8 (running, done, signed out, failed,
  opened again, stopped; scenes 5 and 7 are stage 5's permission and dashboard), and the
  Update form and the breaking-records warning in `mockups/ui-02-incomplete.html`. Words on
  screen are ruled with the drawings.
- **After it.** The finished card says what the dialog said in its item 7 form; the button
  reads Update from the end of the build step.
- **Old code.** `old:src/app/views/panels/GeneratePanel.ts`'s confirm dialog;
  `old:src/app/export/ZipExporter.ts` (JSZip).
- **Missing.** All of it.

## 2. Gaps listed for the workers

1. The notice at a signed-out person's first new type (§ 1 item 11): not drawn; words from
   the ruling, in the voice of the ruled notices (`wizard:src/ui/notices.ts`).
2. The time limit per step (§ 1 item 13 leaves it to the build): entry 40 point 8.
3. The words of the steps stage 4 leaves out, and of the build step without the dashboard:
   entry 40 point 1.
4. A private type: entry 40 point 6.
