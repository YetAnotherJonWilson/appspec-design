# Project dashboard

One page on your own machine that shows where the work stands, every mockup, each scenario of
the site step by step, and how the site is built. It is read from this repo's notes and mockups, and from
the website repo beside it, each time it opens, so it cannot fall behind them. Nothing on it
is typed by hand: to change what the page says, change the note.

## Run it

```bash
node dashboard/serve.mjs
```

Then open http://localhost:4517. It needs Node 22 or later. Set `DASHBOARD_PORT` for another
port. One page, "How it's built", also needs two packages, installed once:

```bash
npm install --prefix dashboard
```

The server answers only this machine. It looks for the website's code in
`../appspec-wizard-deploy` or `../starting-place`; set `WEBSITE_REPO` if it is somewhere
else. The result of the website's browser tests comes from GitHub through the `gh`
command; without `gh`, that one box says so and the rest still shows.

## What it reads

| On the page                      | Read from                                   |
| -------------------------------- | ------------------------------------------- |
| Current status                   | `README.md`, "Current status"               |
| In flight                        | `notes/build-plan.md`, the "In flight" list |
| Triage                           | `notes/triage.md`                           |
| Roadmap                          | `notes/roadmap.md`                          |
| Build log                        | `notes/build-log.md`                        |
| What is live and what is waiting | git in both repos, and GitHub               |
| Mockups                          | `builder/ui-spec.md`, Appendix B            |
| Scenarios                        | `notes/scenarios.md`                        |
| The drawings themselves          | the files in `mockups/`, shown as they are  |
| Pictures of the real site        | `shots/` in the website repo                |
| How it's built                   | `docs/architecture.md` in the website repo  |

`read/` holds one reader per note and `page/` holds the page. When a note changes shape
and its reader cannot follow, the page says so in that note's place.

## Scenarios

A scenario is a walk through the site: one heading in `notes/scenarios.md` and a table under
it with one row per step. A step names a mockup and the tag that opens it at one screen, as
`` `ui-15-library.html#b2` ``, and the page shows that screen in a frame. To add a scenario,
add a heading and a table with the same five columns; to change a step, change its row.
Appendix B gives the tag for each screen, and on the page every tag in it is a link to try.

A frame shows the mockup file itself, cut down to its drawn screen where the page can find
one, or without its bar of notes and controls where the rest of the page is the screen, so a
mockup changed on disk is changed on the page at the next read.

## Pictures of the real site

A step the website already does names a picture in its last column, and the page shows it
beside the drawing. To take the pictures, in the website repo:

```bash
npm run shots
```

It takes about 20 seconds and needs no account: the site runs on your machine with a
made-up one. To take some of them, add part of a name: `npm run shots -- -g dashboard`.
Git ignores the pictures, so each machine takes its own. Under each one the page says when
it was taken and from which commit, and whether the website has newer commits.

A step counts as built when its picture can be taken. When it can't, the step is marked "Not
confirmed" and the Scenarios page says why. Until you first take the pictures, every step
that names one counts as built. To add a picture, add an entry to `e2e/shots/shots.ts` in the
website repo and put its name in the step.

## How the site is built

The website repo's own write-up, with its diagrams drawn. A box or a file's name opens that file
here. To change what the page says, change `docs/architecture.md` there, then run
`npm run check:docs` in that repo, which fails when the write-up names a file that is gone or gets
an address wrong.

The parts that work in flight touches are marked. They come from a "Touches:" line under each
item of the "In flight" list in `notes/build-plan.md`:

```
  - Touches: `src/net/environment.ts`, `worker/`.
```

A name ending in a slash is a folder and everything in it. The page warns when a line names
something the website doesn't have.

## Tests

```bash
node --test "dashboard/**/*.test.mjs"
```

```bash
scripts/check-scenarios.sh
```

The second holds `notes/scenarios.md` to the mockup catalog: it fails when a step cannot be
read or names a mockup that is not there, and notes a step that uses a replaced mockup. The
first also holds the steps to the pictures, once they have been taken.

What is built and what is planned: `notes/roadmap.md`, item H.
