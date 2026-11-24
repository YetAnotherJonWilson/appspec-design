# Generator spec (roadmap C12)

_Started 2026-11-24. Written with the user one topic at a time, before any task is drafted
from it._

The generator is the software that turns a finished AppSpec into a running app: source files,
a ZIP download of them, and a deployed copy under the wizard's origin. What a person sees of it
is ruled in `builder/ui-spec.md` (§ 1 item 11, § 7); this file specifies the work behind those
screens. Background and starting points in the old builder: `notes/roadmap.md` § C12.

**Where we are:** `in progress`. The scope list is agreed; no item is discussed yet. The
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
   generator's output is kept.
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
