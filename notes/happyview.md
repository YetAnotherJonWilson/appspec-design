# HappyView: a candidate appview for built apps (triage F6)

## Why we need an appview

A built app can read the signed-in person's own records, and Bluesky profiles through
Bluesky's public appview (public.api.bsky.app). A component that shows records of a type from
anyone on the network gets a placeholder today: no one can ask every person's storage server
directly, because there is no list of them all. An appview is the server that fills that gap.
It watches the network's stream of new records, keeps a copy of the types it cares about from
every account, and answers questions like "the newest 20 recipes". Records from a known set of
people (F3) need no appview: the app reads each person's storage directly.

The heading "Bluesky appview" in the builder's tour, the mockups and ui-spec § 1 item 4 is
correct for profile reads; the user is leaving it as it is (2026-12-03).

## What HappyView is

From its website (https://happyview.dev/ and its docs), read on 2026-12-03, not yet tried:

- An open-source appview (MIT), maintained by the GitHub organization
  `gamesgamesgamesgamesgames` (https://github.com/gamesgamesgamesgamesgames/happyview).
  Version 3 is in alpha or beta (3.0.0-beta.3 the newest as of 2026-11-08).
- Record types to keep are given as lexicon files in a project. New records arrive through
  Jetstream; existing ones are gathered at setup (backfill: asks a relay which accounts hold a
  type, `com.atproto.sync.listReposByCollection`, then reads each account), on by default.
- Each question is a query lexicon, served at `/xrpc/<NSID>`, answered by a short Lua,
  JavaScript or TypeScript script (`db.records(collection)` with filters by account, a limit
  and paging). Writes ("procedures") go to the signed-in person's own storage through
  HappyView's own sign-in.
- Configured by hand or through an admin web interface with keys (lexicons, scripts,
  backfill, API clients), so the builder could set it up automatically.
- Hosting: a single program (macOS, Linux) or a Docker image, with SQLite or Postgres; or the
  hosted service HappyProto (https://happyproto.at, projects at `your-app.hpy.at`, three
  sizes from 512 MB memory and 5 GB storage, invite-only beta, no prices published).

## Trial results (2026-12-03)

A local trial ran HappyView 3.0.0-beta.40 (the macOS program, SQLite) with one record type,
`groceryItem` from the user's Grocery Test app, and one query, "the newest of these, from
anyone". A built app's list, changed by hand to read through HappyView instead of showing the
placeholder, showed both records from the network. Memory use was 69 to 175 MB, disk 6 MB;
gathering the existing records took 1 second (only two existed). The stable 2.x release has no
macOS program, and version 3 runs scripts only through plugins (the Lua interpreter and a
records library), fetched from HappyProto's plugin registry each time the server starts.

- Many apps on one server: yes. Each app gets its own client key, limited to its own address;
  reads without sign-in are allowed and rate-limited per visitor. All apps share the server's
  one project, redeployed whole on every change (at most 10,000 files). Up to 99 record types
  the server takes in only those types; from 100 on it takes in every new record on the
  network.
- Sorting: yes, by any field, newest or oldest first. Without an explicit sort it orders by
  the record's `createdAt` field, else by when HappyView first saw the record. Built apps save
  no `createdAt` today, so "newest" came out wrong in the trial (triage F5).
- Sign-in: none needed for reads; the built apps' own sign-in is unchanged. HappyView's
  sign-in matters only for writes through it, which built apps would not use.

What the builder would set up for each app: a copy of each record type's lexicon, with
backfill on; one query lexicon and a short Lua script per "from anyone" list; both added to
the server's shared project; one client key set to the app's address; and in the generated
app, the server's address and a fetch that turns the query's answer into the app's usual
records.

Trial files: `../worktrees/happyview-trial/` (program, source, plugins, scripts, generated
app, screenshot). The generator change is uncommitted on branch `happyview-trial` in
`../worktrees/happyview-trial-wizard/`; three generator tests there fail as expected, since
they check for the placeholder.

## Hosting (the user's rulings, 2026-12-03)

- Try a free or cheap hosted service first (HappyProto); self-host only if that service is
  unavailable, too expensive or does not suit the builder's use.
- If self-hosted, the server's owner account is starting.place's.
- 2026-12-15: HappyProto hasn't answered; assume no invite and self-host.

## Still open

- HappyProto's invite, prices and limits (invite-only beta, no prices published).
- Whether HappyProto's sizes hold many apps' record types in one project.
