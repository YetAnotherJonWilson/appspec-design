# Task 13 — Set up the browser UI: an empty page in the theme, the run command and the check command

Status: draft
Serves: roadmap C4, big-picture part 4.4 "The wizard's user interface"; build step "the first path" (a path step), not the last task

## Work
Background. The wizard's browser UI is built in `../appspec-wizard`, in the engine's own
package, in a folder of its own (`builder/ui-spec.md` § 5 item 1). Nothing of it exists yet;
the package holds the engine, its tests and a command-line driver. This task is § 5 item 5
point 1: everything a later UI task needs in order to be run, tested and looked at. Read
§ 5 items 1, 2, 4 and 5, § 2 items 7 and 8, § 1 item 20 and § 4 items 3 to 5 first.

1. The UI's folder. One new folder under `src/` for the UI's code; its name and the names
   inside it are yours (§ 5 item 1).
2. An empty page in the theme. One HTML page that loads one stylesheet and one TypeScript
   entry file, written in vanilla TypeScript with no framework (§ 4 item 1). The page shows
   the theme's background and nothing else a person can use. The mockup is
   `mockups/ui-04-layout-d.html`, which Appendix B names as current for the theme (§ 1
   item 20): the block of custom properties at the top of its `<style>`, headed "theme: one
   file of tokens". Write the theme as one file that sets every one of those tokens, at the
   mockup's values (§ 2 item 8). Lift `styles/_reset.css` from `../atproto-app-builder`, and
   make the five-layer order (reset, base, layout, components, utilities) the stylesheet's
   first line (§ 2 item 8). The font is the system stack in the token block; no font file
   and no outside font request (§ 4 item 3 point 1). The dark theme only (§ 4 item 3
   point 4). Do not copy the mockup's `min-width: 1200px` on `body`: the page must not
   scroll sideways at 360px.
3. The run command. `npm run dev` starts the UI on the user's machine with Vite and prints an
   address to open (§ 5 item 4 point 3). Write the Vite config fresh (§ 2 item 7); it needs
   no proxy and no plugin yet.
4. The browser tests' setup. Playwright with three projects, Chromium, Firefox and WebKit,
   starting the dev server itself as the old builder's `playwright.config.ts` does (§ 2
   item 7). Every browser test runs at two widths, 360px and 1440px (§ 5 item 2 point 5).
   The axe scanner (`@axe-core/playwright`) is installed, with one shared helper a test calls
   to scan the page and fail on any finding (§ 5 item 2 point 4). One more shared helper
   reruns a test with reduced motion on.
5. The import check. A script that fails when any file under `src/engine/`, `src/templates/`,
   `src/types/` or `src/driver/` imports from the UI's folder (§ 5 item 1).
6. The check command. `npm run check` runs, and fails if any fails: the type check over the
   engine and the UI, with the engine's strict compiler settings kept (§ 2 item 7); `npm
   test`, which is every unit test, the engine's, the replay suite and any the UI's folder
   comes to hold; the browser tests in all three browsers; and the import check (§ 5 item 4
   point 1). `npm test` must not pick up the browser tests, and the browser tests must not
   pick up the unit tests.
7. `README.md`'s Commands and Structure sections gain the two commands and the folder.

Packages this task may add, all for development only: `vite`, `@playwright/test`,
`@axe-core/playwright`, `jsdom`. The task's worktree links `node_modules` from the main
checkout, so the install lands there; that is expected.

## Needs
nobody

## After
none

## Reading
The reviewer's result line and any _visible choice_ lines (the page's title is one, since no
ruling gives it): under 80 words.

## Cost
Estimated: 60 minutes, 600k tokens.   Actual: —

## Done check
In `../appspec-wizard`, `npm run check` exits 0. It runs these, and each is seen in its
output: `tsc --noEmit`; every engine test, the 18 replay tests among them; the browser tests in Chromium, Firefox and WebKit; the import check. The browser tests
check, in each browser and at both 360px and 1440px:
- the page loads at the address the dev server gives, with no error in the console;
- the page's background is the theme's `--color-bg`;
- the axe scan reports nothing;
- at 360px the page does not scroll sideways.

And outside the browser:
- the import check exits non-zero when run on a copy of the tree in which one engine file
  imports from the UI's folder, and exits 0 on the tree as it is;
- no file under the UI's folder holds a raw color, size or timing value outside the theme
  file and the lifted reset;
- `npm run dev` prints an address, and a request to it returns the page.

## Scope
In `../appspec-wizard`: one new folder under `src/` for the UI; a new HTML page; new config
files for Vite and Playwright and, if needed, Vitest; a new folder for the browser tests; a
new script for the import check; `package.json`, `package-lock.json`, `tsconfig.json`,
`.gitignore`, `README.md`. Nothing under `src/engine/`, `src/templates/`, `src/types/` or
`src/driver/`.

## Must not
Do not build any part of the workspace, the header, a card or a control; those are task 15
and later steps. Do not bring in the Cloudflare worker, its `wrangler.jsonc`, the Cloudflare
Vite plugin, the Lexicon Garden proxy, the sign-in client or any other code from
`../atproto-app-builder` beyond `styles/_reset.css`; each comes in a task of its own ahead of
the step that first uses it (§ 5 item 11). Do not add a package beyond the four named. Do
not add a second theme or follow the device's light or dark setting. Do not change a token's
value from the mockup's. Do not loosen `tsconfig.json`'s strict settings. Do not edit any
engine file or test. Do not copy the mockup's script or its knobs bar (§ 5 item 7).

One thing is not ruled, and this draft is not to be marked ready until the user has answered
it: whether "the tooling" that comes in with setup (`builder/ui-spec.md` § 5 item 11 point 3)
includes the Cloudflare worker, its config and its Vite plugin. § 5 item 5 point 1's own list
does not name them, so this draft leaves them out.
