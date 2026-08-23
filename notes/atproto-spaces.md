# atproto Spaces (permissioned data) — reference note

_Researched 2026-08-23 against the alpha. Everything here is alpha-state and will drift: the
hosted alpha PDS ships breaking changes on Thursdays, the implementation PR is a draft, and
`bsky.social` has no announced date. Re-verify the "verified live" items before building on them._

Companion to roadmap item **C6** (`notes/roadmap.md`) — private per-user settings stored in a
Space. This note is the protocol side; C6 is the product side.

## Sources

- Announcement: https://atproto.com/blog/atproto-spaces-alpha
- Specification (proposal 0016): https://github.com/bluesky-social/proposals/tree/main/0016-permissioned-data
- Implementation PR (branch `permissioned-data`, draft): https://github.com/bluesky-social/atproto/pull/5187 —
  lexicons at `lexicons/com/atproto/space/*.json` and `lexicons/com/atproto/simplespace/*.json` on that branch
- Demo app "Bulletin" (Next.js, node OAuth client): https://github.com/bluesky-social/bulletin — running at
  https://bulletin.my/
- Hosted alpha PDS: https://spaces-alpha.host.bsky.network/ (invite code required; handles
  `*.spaces-alpha.bsky.network`; self-host image `ghcr.io/bluesky-social/atproto:pds-spaces-alpha`)
- Daniel Holmgren's design diary: https://dholms.leaflet.pub/ — "To Encrypt or Not to Encrypt" (Feb 11),
  "Buckets" (Feb 26), "Your Bucket, My Data" (Mar 12), "Interlude: Spaces" (Mar 17, the rename from
  "bucket"), "The Big Picture" (Mar 20), "What's in a Name?" (May 8, URI design), "Modeling communities"
  (Jun 2), "Boring Auth" (Jun 5, the auth model), "Off the Record" (Jul 17, deniable signing + sync)

## What a Space is, in plain terms

A Space is an **access-control fence** around a set of records. It is not encryption: the spec says
"access control, not confidentiality," and encryption is explicitly out of scope (an app may layer it on).
Each member keeps a separate small repository per Space — a **permissioned repo** — on their **own PDS**,
next to their public repo. A Space is the aggregation of those per-member repos; nothing is co-located.

A Space is named by three parts: the **authority** (a DID — the user's own DID for personal data, or a
dedicated DID for a shared community), the **space type** (an NSID that resolves to a lexicon declaration),
and the **space key** (`skey`, like an rkey; `self` for the one-per-user case).

```
Space:  at://{authorityDid}/space/{spaceType}/{skey}
Record: at://{authorityDid}/space/{spaceType}/{skey}/{authorDid}/{collection}/{rkey}
```

The literal `space` segment is what distinguishes a permissioned URI from a public one. The announcement
names the one-member case directly: "useful for storing data like settings, drafts, bookmarks and other
private data that an app might want to store."

There is no relay or firehose for Space data. Apps pull directly from each member's PDS
(`listRepoOps` for incremental sync, `getRepo` for a full CAR backfill) and get best-effort write
notifications (`registerNotify` / `notifyWrite`). Commits are a multiset hash (LtHash) with a **deniable**
HMAC-based signature, so a leaked record cannot be cryptographically proven to be the author's.

## Identity — one account covers public and private

The spec: "a user's participation in permissioned data is tied to the same DID and signing key as its
public atproto identity." The DID document *may* carry `#atproto_space` (signing key) and
`#atproto_space_host` (service) entries; when absent they fall back to `#atproto` and `#atproto_pds`.
So one login, one DID, one PDS serves both the public repo and every Space the user holds a repo in.

Why the alpha made Jon create a new account: the only server running the Spaces code is the separate,
temporary alpha PDS. `bsky.social` does not serve the `com.atproto.space.*` routes yet. The alpha PDS
**will be deleted after the alpha**, has no backups, and may run destructive migrations — never migrate a
real account there; test only with a throwaway account.

## Authorization

Ordinary atproto OAuth plus a new scope family:

```
space:<spaceType>[?authority=self|<did>|*][&skey=<skey>][&collection=<nsid>...]
                 [&action=read|read_self|create|update|delete...][&manage=create|update|delete...]
```

- `authority` defaults to `self` — a bare `space:<type>` covers only the user's own Spaces of that type.
- Omitting `action` grants read + create + update + delete. `read_self` = only the holder's own repo.
- `manage` verbs govern the Space itself (create/update/delete the Space); omitted by default.
- Omitting `collection` uses the space type declaration's `collections` list — the PDS resolves the
  declaration **at token issuance**, so the type NSID must be resolvable (see "Space type declaration").
- Permission sets work too: Bulletin's scope is `atproto blob?... include:my.bulletin.permissions`, where
  the permission set contains a `"resource": "space"` permission.

For an app that only reads and writes the **logged-in user's own** records, the OAuth token is sufficient:
`getRecord`, `listRecords`, `putRecord`, `createRecord`, `deleteRecord`, `applyWrites`, `listSpaces` all
accept OAuth for the caller's own repo. Reading **other members'** repos needs the credential chain: the
user's PDS mints a **delegation token** (`com.atproto.space.getDelegationToken`), the app exchanges it at
the authority for a **space credential** (`com.atproto.space.getSpaceCredential`; DPoP-bound, ~2 h), and
presents that to each member's PDS. Spaces gated on app identity additionally need a **client attestation**
(a `private_key_jwt`-shaped assertion, so confidential clients only).

## Space management (`com.atproto.simplespace`)

Every PDS must serve this baseline. `createSpace` makes the caller the authority. Input (from the PR
lexicon): `type` (NSID, required), `skey` (optional, TID if omitted), `policy` (union:
`#publicPolicy` | `#memberListPolicy` | `#managingAppPolicy{managingApp}`), `appAccess` (union: `#open` |
`#allowList{allowed:[client_id]}`). Also `updateSpace`, `deleteSpace`, `getSpace`, `addMember`,
`removeMember`, `listMembers`. Bulletin uses `managingAppPolicy` (follower-gating via
`checkUserAccess`, served by the app); a personal settings Space wants `memberListPolicy` with no members
added (owner only) and `#open` app access.

## Space type declaration

A lexicon with `"type": "space"` as its `main` def:

```json
{ "lexicon": 1, "id": "my.bulletin.board",
  "defs": { "main": { "type": "space", "key": "literal:self", "name": "Bulletin Board",
    "description": "A personal board where followers can read and post notes.",
    "collections": ["my.bulletin.post", "my.bulletin.removal", "my.bulletin.position"] } } }
```

`name` is shown on the consent screen; `collections` is the default collection set for the scope. Bulletin
publishes its lexicons as `com.atproto.lexicon.schema` records under an authority DID reachable via a
`_lexicon.bulletin.my` DNS TXT record (`did=did:plc:...`). The old wizard's NSID domain `thelexfiles.com`
has **no** `_lexicon` record today.

## Record write / read shapes

```ts
// Bulletin (@atproto/lex-client):
const client = new Client(session)
await client.call(com.atproto.simplespace.createSpace, { type, skey: 'self', policy, appAccess })
await client.call(com.atproto.space.putRecord, { space, repo: session.did, collection, rkey, validate: false, record })
// @atproto/api@alpha exposes the same as agent.com.atproto.space.* and agent.com.atproto.simplespace.*
```

`space` is a `space-ref` string (`at://{did}/space/{type}/{skey}`); `repo` is the writer's DID. Blobs
upload through the normal `com.atproto.repo.uploadBlob` and are referenced from Space records.

## SDKs

npm dist-tag `alpha` = `0.0.0-spaces-alpha-<timestamp>` for `@atproto/api`, `@atproto/oauth-client-browser`,
`@atproto/oauth-client-node`, `@atproto/oauth-scopes`, `@atproto/space`, `@atproto/lex-client`,
`@atproto/lex-schema`. Pin a snapshot; breaking changes are expected. `@atproto/oauth-scopes@alpha` parses
`space:` scopes (`scopes/space-permission.js`).

## Verified live on 2026-08-23

- Jon's throwaway alpha account: `anotherjonwilson.spaces-alpha.bsky.network` = `did:plc:jzs5kplc6zm6lkm3srlzjveu`,
  PDS `https://spaces-alpha.host.bsky.network`. Its DID document has only the standard `#atproto` key and
  `#atproto_pds` service (the fallback case). It has a normal public repo (`describeRepo` works), resolves
  through `bsky.social`'s `resolveHandle`, and appears on the Bluesky AppView — so the old wizard could log
  in with it unchanged.
- The alpha PDS serves the Space routes (`com.atproto.space.listRepos` returns a real parameter error
  unauthenticated). `bsky.social` returns a generic 401 for any unknown method, so its support cannot be
  probed unauthenticated; the announcement's framing ("shared sandbox," alpha PDS to be deleted) implies it
  has none.
- Alpha PDS OAuth metadata: `scopes_supported` lists only `atproto` + `transition:*`; `space:` scopes are
  not advertised there but Bulletin uses them successfully against it.

## Old wizard touch points (`../atproto-app-builder`, for comparison only)

`src/shared/scopes.ts` (`APP_WIZARD_SCOPE = 'atproto repo:com.thelexfiles.appwizard.project'` +
`buildScopeFromNsids`), `src/app/auth/AuthService.ts` (`BrowserOAuthClient`, silent fallback to
`COMPAT_SCOPE = 'atproto transition:generic'` on scope rejection — would mask a `space:` refusal),
`src/app/services/ProjectService.ts` (`agent.com.atproto.repo.*`), `src/config/environment.ts` (handle
resolver `https://bsky.social`). Deps `@atproto/api ^0.19`, `@atproto/oauth-client-browser ^0.3`.

## Open risks (untested)

1. Does the alpha PDS refuse a `space:` scope whose type NSID lexicon is unresolvable? Mitigation: publish
   the declaration (`_lexicon` DNS + `com.atproto.lexicon.schema` record) or pass explicit `collection=`.
2. Do the alpha SDK snapshots break the existing `repo:` flow when swapped in?
3. `simplespace` on the alpha PDS may lag the spec (the PR marks the lexicons WIP; e.g. `policy` and
   `appAccess` are required in the lexicon but the spec says they default).
