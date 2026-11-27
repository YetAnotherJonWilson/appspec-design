# Generator spec (roadmap C12)

_Started 2026-11-24. Written with the user one topic at a time, before any task is drafted
from it._

The generator is the software that turns a finished AppSpec into a running app: source files,
a ZIP download of them, and a deployed copy under the wizard's origin. What a person sees of it
is ruled in `builder/ui-spec.md` (§ 1 item 11, § 7); this file specifies the work behind those
screens. Background and starting points in the old builder: `notes/roadmap.md` § C12.

**Where we are:** `in progress`. The scope list is agreed; item 1 is ruled in three
points; items 2 to 12 are not discussed. The
round-by-round history lives in `notes/decisions.md`. The spec closes only when its list is
checked off and the user says so.

Settled points are written as plain statements; open points are written as questions.

## Already ruled elsewhere

Not reopened here; each is quoted from the ruling it names.

- The generator receives the finished AppSpec and nothing else (`builder/ui-spec.md` § 3 item 7).
- It exposes four calls, publish, build, deploy and listing, each safe to repeat, taking the
  AppSpec plus what earlier calls returned; the build returns a reference to its output; it
  holds no run state, the UI sequencing the steps and keeping their results (§ 3 item 7).
- The breaking-records comparison is a pure function over two AppSpecs that the UI runs in the
  browser; its rules are this spec's (§ 3 item 7; item 7 below).
- A deployed app's address is `/apps/{handle}/{app}` under the wizard's origin (§ 7 item 5
  point 1).
- How long an app's files are served, and what happens to a deleted app's files (§ 6 item 19).
- The apps' permission files, the per-version permission file, the signing route and who may
  call it (§ 6 items 21, 23 and 24).
- The address of an app's permission file and of the files the dashboard loads for it is made
  from an id unique to the app, never from its name (§ 6 item 23); the form of the id is item 5
  below.
- The lexicon publisher is carried over from the old builder as code; the generator calls it
  (§ 2 item 4).

## Scope list

**Drafted 2026-11-24; accepted as drafted by the user the same day.** Every item _not
discussed_ unless marked.

1. What a generated app is: its files, what it is built with, and how much of the old
   generator's output is kept. _Ruled in three points, 2026-11-26._
2. How each part of the AppSpec (data types, components, views, reads) becomes a part of the
   app.
3. Where the generator runs: in the browser, as the old one did, or on a server.
4. The ZIP download: what is in it, and whether it runs somewhere other than the wizard's
   hosting.
5. Deploying: what hosts the files, what it costs, how an Update replaces a build, and the
   form of the app's id in addresses.
6. How a generated app signs in and runs, both at its own address and inside a person's page.
7. What exactly counts as a change that breaks records already written.
8. How progress and failures are reported to the UI, step by step.
9. Whether the GitHub export survives.
10. Whether a person chooses a design framework at generation (roadmap C1).
11. How a generated app is tested.
12. The order it is built in, alongside the builder's first three stages.

## 1. What a generated app is

1. A generated app is written in TypeScript, each view and component as code of its own
   (ruled 2026-11-26). The one source serves both outputs:
   - The ZIP holds the source as a normal project, with `package.json`, `tsconfig.json` and
     the Vite config, which a developer installs and builds with the usual tools.
   - The deployed copy is the same source with its types stripped. The generator does the
     stripping in the browser with Sucrase; nothing is installed and no server builds.
   - The source imports the atproto libraries by their normal names. A developer's copy gets
     them from npm. The deployed copy gets them from packed files the wizard ships, the same
     for every app, which a block in `index.html` (an import map) ties to those names.

   What this asks of the templates, each checked against the old generator's output
   2026-11-26:
   - an import of one of the app's own files ends in `.js`;
   - no line depends on something only Vite provides, as the old `environment.ts` does with
     `import.meta.env`;
   - only TypeScript that can be stripped without rewriting code;
   - each packed library file lists the names it exports, since the libraries are published
     in the older module format.

   Found the same day, for item 11: the old generator's output fails TypeScript's own type
   check (7 errors in a two-view sample), which Vite never runs.

2. The files (ruled 2026-11-26). There are two lists, one for each output.

   The source project, which the ZIP holds, has every kind of file the old generator writes,
   and one more:
   - `package.json`, `tsconfig.json`, `vite.config.ts`, `vitest.config.ts`;
   - `index.html`, `styles.css`;
   - `src/main.ts`, `src/router.ts`, `src/store.ts`, `src/ui.ts`;
   - `src/config/environment.ts` and the files under `src/atproto/` (sign-in, session,
     records, types), their contents item 6's;
   - one file for each view under `src/views/` and each component under `src/components/`;
   - `lexicons/`, `README.md`;
   - `tests/store.test.ts`, kept until item 11 rules on tests;
   - `.env.example`, and the part of `vite.config.ts` that writes the sign-in permission
     file, kept until item 4 rules on hosting somewhere else;
   - `appspec.json`, new: the AppSpec the app was generated from. It shows nothing that is
     not already readable, since the design is kept in its author's repo (`builder/ui-spec.md`
     § 6 item 19).

   The deployed copy has only what a browser loads:
   - `index.html`, differing from the project's in two places: it loads `main.js`, and it
     carries the import map;
   - `styles.css`;
   - the files under `src/` with their types stripped;
   - the packed library files.

   The build and test settings, the tests, `README.md`, `.env.example`, `lexicons/` and
   `appspec.json` are not deployed. The generator writes `index.html` once for each list.

3. What is carried from the old generator's code (`../atproto-app-builder/src/generator/`,
   about 3,450 lines), sorted by what each file reads (ruled 2026-11-26). The old generator
   reads the old builder's saved state; this one reads the AppSpec.
   - Files that read nothing of the design, or only the app's name or its permissions:
     `config/`, `templates/IndexHtml.ts`, `templates/Styles.ts`, `app/UI.ts`, `app/Main.ts`,
     `app/Router.ts`, `atproto/Auth.ts`, `tests/StoreTest.ts`. Carried as code, with the
     changes point 1 asks of the templates and their type errors fixed. Item 10 may replace
     the stylesheet and the screen helpers; item 6 may change sign-in.
   - Files that read the data types: `app/Store.ts`, `atproto/Types.ts`, `atproto/Api.ts`,
     `atproto/Session.ts`, `Lexicon.ts`, `Readme.ts`. The structure is carried and the input
     side rewritten for the AppSpec's data types. The lexicon file is rewritten to the
     mapping in `schema/v0.md`.
   - Files that read components, views and requirements: `index.ts`, `views/ViewPage.ts`,
     `components/`. Not carried as code; item 2 decides how each part of the AppSpec becomes
     code, with these as reference.
   - The Inlay code (`src/generator/inlay/`, and `src/inlay/` apart from `discovery.ts`):
     decided with item 2.
   - The exporters (`src/app/export/`): the ZIP writer with item 4, the GitHub exporter with
     item 9.
   - A test under the old `tests/generator/` or `tests/inlay/` goes where the code it tests
     goes.
