# Project dashboard

One page on your own machine that shows where the work stands. It is read from this repo's
notes, and from the website repo beside it, each time it opens, so it cannot fall behind
them. Nothing on it is typed by hand: to change what the page says, change the note.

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

`read/` holds one reader per note and `page/` holds the page. When a note changes shape
and its reader cannot follow, the page says so in that note's place.

## Tests

```bash
node --test "dashboard/**/*.test.mjs"
```

What is built and what is planned: `notes/roadmap.md`, item H.
