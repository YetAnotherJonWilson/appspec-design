# Project dashboard

One page on your own machine that shows where the work stands, every mockup, and each
scenario of the site step by step. It is read from this repo's notes and mockups, and from
the website repo beside it, each time it opens, so it cannot fall behind them. Nothing on it
is typed by hand: to change what the page says, change the note.

## Run it

```bash
node dashboard/serve.mjs
```

Then open http://localhost:4517. It needs Node 22 or later and no packages. Set
`DASHBOARD_PORT` for another port.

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

## Tests

```bash
node --test "dashboard/**/*.test.mjs"
```

```bash
scripts/check-scenarios.sh
```

The second holds `notes/scenarios.md` to the mockup catalog: it fails when a step cannot be
read or names a mockup that is not there, and notes a step that uses a replaced mockup.

What is built and what is planned: `notes/roadmap.md`, item H.
