# atproto Spaces (permissioned data) — reference note

_Researched 2026-08-23 against the alpha; re-read 2026-11-19 against the implementation branch
(commit `b5fd12f`), the reference server's `main` (commit `d9cdc54`), the Bulletin demo (commit
`7a5b729`) and requests to the two servers made without signing in; tested 2026-11-21 with a
signed-in account on each server ("Verified live on 2026-11-21"). Sections marked "August
reading" were not re-read. Everything here is alpha-state and will drift: the implementation PR
is still a draft and was last changed the day of this re-read, and `bsky.social` has no announced
date. Re-verify the "verified live" items before building on them._

Companion to roadmap item **C6** (`notes/roadmap.md`) — private per-user settings stored in a
Space. This note is the protocol side; C6 is the product side.

## Sources

All six answered on 2026-11-19.

- Announcement: https://atproto.com/blog/atproto-spaces-alpha
- Specification (proposal 0016): https://github.com/bluesky-social/proposals/tree/main/0016-permissioned-data
- Implementation PR (branch `permissioned-data`, draft, open): https://github.com/bluesky-social/atproto/pull/5187 —
  lexicons on that branch at `lexicons/com/atproto/space/*.json`, plus one folder per policy:
  `personalspace/`, `memberspace/`, `managedspace/`
- Demo app "Bulletin" (Next.js, node OAuth client): https://github.com/bluesky-social/bulletin — running at
  https://bulletin.my/
- Hosted alpha PDS: https://spaces-alpha.host.bsky.network/ (invite code required; handles
  `*.spaces-alpha.bsky.network`; self-host image `ghcr.io/bluesky-social/atproto:pds-spaces-alpha`)
- Daniel Holmgren's design diary: https://dholms.leaflet.pub/ — "To Encrypt or Not to Encrypt" (Feb 11),
  "Buckets" (Feb 26), "Your Bucket, My Data" (Mar 12), "Interlude: Spaces" (Mar 17, the rename from
  "bucket"), "The Big Picture" (Mar 20), "What's in a Name?" (May 8, URI design), "Modeling communities"
  (Jun 2), "Boring Auth" (Jun 5, the auth model), "Off the Record" (Jul 17, deniable signing + sync);
  entries after July not read

## What a Space is, in plain terms

A Space is an **access-control fence** around a set of records. It is not encryption: the spec says
"access control, not confidentiality," and encryption is explicitly out of scope (an app may layer it on).
Each writer keeps a separate small repository per Space — a **permissioned repo** — on their **own PDS**,
next to their public repo. A Space is the aggregation of those per-writer repos; nothing is co-located.

A Space is named by three parts: the **authority** (a DID — the user's own DID for personal data, or a
dedicated DID for a shared community), the **space type** (an NSID that resolves to a lexicon declaration),
and the **space key** (`skey`, like an rkey; `self` for the one-per-user case).

```
Space:  at://{spaceDid}/space/{spaceType}/{skey}
Record: at://{spaceDid}/space/{spaceType}/{skey}/{authorDid}/{collection}/{rkey}
```

The literal `space` segment is what distinguishes a permissioned URI from a public one. The announcement
names the one-member case directly: "useful for storing data like settings, drafts, bookmarks and other
private data that an app might want to store."

There is no relay or firehose for Space data. Apps pull directly from each writer's PDS
(`listRepoOps` for incremental sync, `getRepo` for a full download as a STAR file) and find the
writers through the Space's host (`listWriters`). Write notifications: a syncing service registers
an endpoint when it calls `authorizeSpaceSync`, the host confirms it (`confirmRegistration`), repo
hosts tell the Space's host of each write (`notifyRepoUpdate`), and the host tells the registered
endpoints (`notifySpaceUpdate`). A Space repo commits to its records with a set hash (LtHash) and
carries **no signature**: the repo's host authenticates each response to a syncer with a
per-request MAC, so a leaked record cannot be cryptographically proven to be the author's.

## Identity — one account covers public and private (August reading)

The spec: "a user's participation in permissioned data is tied to the same DID and signing key as its
public atproto identity." The DID document *may* carry `#atproto_space` (signing key) and
`#atproto_space_host` (service) entries; when absent they fall back to `#atproto` and `#atproto_pds`.
So one login, one DID, one PDS serves both the public repo and every Space the user holds a repo in.

Why the alpha made Jon create a new account: the only server running the Spaces code is the separate,
temporary alpha PDS. `bsky.social` does not serve the `com.atproto.space.*` routes yet. The alpha PDS
**will be deleted after the alpha**, has no backups, and may run destructive migrations — never migrate a
real account there; test only with a throwaway account.

## Authorization

Ordinary atproto OAuth plus a new scope family (`packages/oauth/oauth-scopes/src/scopes/space-permission.ts`):

```
space:<spaceType|*>[?authority=self|<did>|*][&skey=<skey>|*][&collection=<nsid>|*...]
                   [&action=read_self|read|create|update|delete...][&manage=create|update|delete...]
```

- `authority` defaults to `self` — a bare `space:<type>` covers only the user's own Spaces of that
  type. The server replaces `self` with the user's DID when it issues the token.
- `skey` defaults to `*`.
- Omitting `action` grants read + create + update + delete. `read_self` = only the holder's own repo;
  `read` includes it.
- `manage` verbs govern the Space itself (create/update/delete the Space); omitted by default.
- Omitting `collection` uses the space type declaration's `collections` list. The PDS resolves the
  declaration at sign-in whether or not `collection` is given, so the type NSID must be resolvable
  (see "Space type declaration"). Tested 2026-11-21 with a type that has no declaration and an
  explicit `collection=`: the alpha PDS accepted the pushed request, then sent the browser straight
  back with `invalid_scope`, "Unable to retrieve space declarations", before any sign-in or consent
  screen.
- Permission sets work too: Bulletin's scope is `atproto blob?... include:my.bulletin.permissions`, where
  the permission set contains a `"resource": "space"` permission.

The token response's `scope` holds only concrete permissions: the server expands every `include:`
into the permissions of its set before answering.

For an app that only reads and writes the **logged-in user's own** records, the OAuth token is sufficient:
the record routes accept "auth as the repo's account". Reading **other writers'** repos needs the
credential chain: the user's PDS mints a **delegation token** (`com.atproto.space.getDelegationToken`),
the app exchanges it at the Space's host for a **space credential**
(`com.atproto.space.authorizeSpaceSync`; bound to a P-256 key the app names, at most 1 hour), and
presents that to each writer's PDS with an HTTP message signature. Spaces gated on app identity
additionally need a **client attestation**.

## How an app tells whether a server has Spaces

Read in the code on 2026-11-19; confirmed 2026-11-21 with a signed-in account on each kind of
server. Ruled on in `builder/ui-spec.md` § 6 item 22.

- At sign-in a server without Spaces **silently drops** a `space:` scope: it keeps only the scopes
  it can parse and signs the person in with the rest
  (`packages/oauth/oauth-provider/src/request/request-manager.ts` on `main`: "An app requesting a
  not yet supported list of scopes will need to re-authenticate the user once the scopes are
  supported"). A `"resource": "space"` permission inside a permission set is dropped the same way,
  `main` building only `repo` and `rpc` permissions from a set.
- So the granted scope, which the token response reports, contains a `space:` permission only when
  the server has Spaces and the person allowed it. Bulletin reads its own abilities this way
  (`session.getTokenInfo()` then `ScopePermissions.allowsSpace`, in `lib/auth/bulletin-capabilities.ts`).
- A missing `space:` permission has two possible causes the list cannot tell apart: no Spaces on
  the server, or the person removed that permission on the consent screen, which the server's
  code allows.
- A dropped scope does not come back by itself: after the server gains Spaces the person must
  authorize the app again.
- A signed-in request to a Space route does not settle it. `com.atproto.space.listSpaces` on a
  server with Spaces answers 200 only when the token holds a `space:` permission, and otherwise
  403 `Missing required scope "space:…"`. A server without Spaces treats the route as unknown and
  tries to forward it to its AppView, which the token has no `rpc:` permission for: 403
  `Missing required scope "rpc:com.atproto.space.listSpaces?aud=…"`, or 400 `No service configured`
  where no AppView is set. The two 403s differ only in the scope the message names. Seen
  2026-11-21: `bsky.social`'s 403 names `rpc:com.atproto.space.listSpaces?aud=did:web:api.bsky.app%23bsky_appview`;
  the alpha PDS's names `space:*?authority=*&action=read_self`, and it gives that 403 to a token
  holding a permission for one space type only, so listing every Space needs the wider permission.

## Space management (`com.atproto.space`)

`createSpace` makes the caller the authority. Input: `spaceType` (NSID, required), `skey` (optional,
a TID if omitted), `policy` (required; a union every PDS must support in full):

- `com.atproto.personalspace.policy` — no fields. "Personal data that only the space authority and
  authorized apps can read, such as bookmarks or drafts." This is the one a personal settings Space
  wants.
- `com.atproto.memberspace.policy` — access by member list: `publicRead`, `publicWrite`,
  `allowedApps` (OAuth client ids), `publishPolicy`, `publishMembers`. Members, each with `read` and
  `write`, are kept with `com.atproto.memberspace.putMembers`, `removeMembers`, `listMembers`.
- `com.atproto.managedspace.policy` — `managingApp`, `publishPolicy`. The Space's host asks the app
  through `com.atproto.managedspace.checkAccess`. Bulletin uses this one (followers read, mutuals
  post).

Also `updateSpace` (replaces the policy), `deleteSpace`, `getSpace`, `listSpaces`, `removeWriter`,
and for account migration `exportSpaceMeta`, `importSpaceMeta`, `importRepo`. Errors on create:
`SpaceAlreadyExists`, `UnsupportedPolicy`.

## Space type declaration

A lexicon with `"type": "space"` as its `main` def (Bulletin's, today):

```json
{ "lexicon": 1, "id": "my.bulletin.board",
  "defs": { "main": { "type": "space", "key": "literal:self", "name": "Bulletin Board",
    "description": "A personal board where followers can read and post notes.",
    "collections": ["my.bulletin.post", "my.bulletin.removal", "my.bulletin.position"] } } }
```

`collections` is the default collection set for the scope. Bulletin publishes its lexicons as
`com.atproto.lexicon.schema` records under an authority DID reachable via a
`_lexicon.bulletin.my` DNS TXT record (`did=did:plc:...`). The old wizard's NSID domain `thelexfiles.com`
had **no** `_lexicon` record in August. The record was read again 2026-11-21: `name`, where the
August reading had `title`.

Measured 2026-11-21 with a declaration published through the old builder's publish route
(`com.thelexfiles.livetest.temp.prefs`, a new `_lexicon` DNS name):

- The alpha PDS was asked under a second after publishing, before the DNS name resolved, and
  refused sign-in ("Unable to retrieve space declarations") on every try for 14 minutes. At 31
  minutes the first try succeeded. The zone's SOA allows a miss to be cached for 1800 seconds.
- Public resolvers answered the new name somewhere between 0 and 23 seconds after publishing.
- Sign-in succeeded with `title` in the declaration, and with no lexicon published for the one
  collection it lists. The consent screen showed "Spaces: Access permissioned spaces", not the
  declaration's own words.
- Not measured: a first lookup made after the name resolves, expected to succeed at once.

## Record write / read shapes

```ts
// Bulletin (@atproto/lex-client):
const client = new Client(session)
await client.call(com.atproto.space.createSpace, { spaceType, skey: 'self', policy })
await client.call(com.atproto.space.putRecord, { space, repo: session.did, collection, rkey, validate: false, record })
```

`space` is a `space-ref` string (`at://{did}/space/{type}/{skey}`); `repo` is the writer's DID. The
record routes: `getRecord`, `listRecords`, `createRecord`, `putRecord`, `deleteRecord`, `applyWrites`,
`clearRecords`, and for blobs `getBlob` and `listBlobs`. Blobs upload through the normal
`com.atproto.repo.uploadBlob` and are referenced from Space records (August reading).

## SDKs

npm dist-tag `alpha` = `0.0.0-spaces-alpha-<timestamp>`, `20261117141222` on 2026-11-19, for
`@atproto/api`, `@atproto/oauth-client-browser`, `@atproto/space` and `@atproto/lex-client`; Bulletin
pins `20261112204144` across the `@atproto/*` packages it uses, `@atproto/oauth-scopes` and
`@atproto/lex-schema` among them. Pin a snapshot; breaking changes are expected.
`@atproto/oauth-scopes@alpha` parses `space:` scopes.

## Verified live on 2026-11-21, signed in

The test `builder/ui-spec.md` § 6 items 21 to 24 owed, run from `scripts/live-server-test/` with
a throwaway account on the alpha PDS and one on `bsky.social`; the folder is kept on the user's
machine and ignored by git. The app asked for `space:my.bulletin.board`, Bulletin's published type.

- `bsky.social` signs the person in with the `space:` scope dropped: the consent screen lists the
  other permissions and the token response's `scope` holds them alone.
- The alpha PDS shows "Spaces: Access permissioned spaces" on its consent screen and grants
  `space:my.bulletin.board?authority=<the person's DID>&collection=my.bulletin.position&collection=my.bulletin.post&collection=my.bulletin.removal`:
  `authority=self` replaced by the DID and the declaration's collections written out.
- An app that asked for a `space:` scope before reconnects with no consent screen on the alpha
  PDS, as an app with `repo:` scopes alone does: the written-out form does not make the server
  take the next request for a new one.

## Verified live on 2026-11-19, without signing in

- The alpha PDS serves the Space routes: `com.atproto.space.listWriters` answers 400 naming its
  missing `space` parameter. `com.atproto.space.listSpaces` answers 401 `AuthMissing`, as does any
  route the server does not have.
- `bsky.social` answers 401 `AuthMissing` to `com.atproto.space.listSpaces`, as it does to any
  unknown method, so its support cannot be told without signing in.
- Alpha PDS OAuth metadata: `scopes_supported` lists only `atproto` + `transition:*`, so `space:`
  scopes are not advertised there; `token_endpoint_auth_methods_supported` is `none` and
  `private_key_jwt`.

## Verified live on 2026-08-23, not re-checked

A throwaway account on the alpha PDS, `https://spaces-alpha.host.bsky.network`. Its DID document has only the standard `#atproto` key and
`#atproto_pds` service (the fallback case). It has a normal public repo (`describeRepo` works), resolves
through `bsky.social`'s `resolveHandle`, and appears on the Bluesky AppView — so the old wizard could log
in with it unchanged.

## Old wizard touch points (`../atproto-app-builder`, for comparison only)

`src/shared/scopes.ts` (`APP_WIZARD_SCOPE = 'atproto repo:com.thelexfiles.appwizard.project'` +
`buildScopeFromNsids`), `src/app/auth/AuthService.ts` (`BrowserOAuthClient`, silent fallback to
`COMPAT_SCOPE = 'atproto transition:generic'` on scope rejection — would mask a `space:` refusal),
`src/app/services/ProjectService.ts` (`agent.com.atproto.repo.*`), `src/config/environment.ts` (handle
resolver `https://bsky.social`). Deps `@atproto/api ^0.19`, `@atproto/oauth-client-browser ^0.3`.

## Open risks (untested)

1. Do the alpha SDK snapshots break the existing `repo:` flow when swapped in?
2. The alpha PDS may run an older or newer cut of the branch than the one read here.
