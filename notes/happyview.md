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

## Not known yet

- Whether one HappyView server can serve many apps, or each app needs its own (decides cost).
- Whether a query can sort (newest first, by a field): not mentioned in the pages read.
- How its own sign-in would sit beside the built apps' sign-in; built apps would use it for
  reads only.

## The plan: a small trial

At the user's word (2026-12-03), before F1 (built-in components):

1. Run HappyView locally (the single program or Docker, SQLite).
2. Give it one record type from a test app and one query ("the newest of these, from
   anyone"), with a script.
3. Have a built app's list read everyone's records through it, in place of the placeholder.
4. Answer the open questions above: many apps on one server, sorting, sign-in.
5. Report back: what the builder would need to write for each app, and whether to host it
   ourselves or use HappyProto.

The trial lives outside the website's code (a worktree or a scratch folder) until the user
says how to bring it in.
