# Published lexicons, field by field

Reference file for task 03 (`archive/tasks/03-published-lexicons-sample.md`). One row per top-level
property of the `record` object in the `main` definition of every `app.bsky` lexicon whose
primary type is `record`, read from bluesky-social/atproto at commit
`727701085829daf8e0440253346b5e70fc3810ad` on 2026-09-10. Summary counts are in
`notes/lexicon-ledger.md` § "Published lexicons sampled". Checked by
`scripts/check-lexicon-published.sh`.

**How a row is filled.** "Lexicon construct" is the property's type plus everything that qualifies
it in the file: string format, `knownValues`, length and size bounds, array item type and count
bounds, ref target, union member list and whether the union is `closed`. Refs are not followed;
the ref itself is the construct. "Ledger row" names the row in `notes/lexicon-ledger.md`
§ "Lexicon to AppSpec" the property falls under, and "Class" copies that row's class verbatim.
The row is the type's row, except where a qualifier has a more specific row of its own: a string
with a `format` goes to that format's row, a string with `knownValues` to `string knownValues`,
and a union without `closed: true` to `union open` (the ledger lists the open union as its own
row). Length, size and count bounds (`minLength`, `maxLength`, `maxGraphemes`, `minimum`, array
`maxLength`) also have ledger rows, but a property may carry several at once, so they are written
in the construct cell and do not move the row. A construct with no ledger row gets "none" and
"no row".

| NSID | Field | Lexicon construct | Ledger row | Class |
|---|---|---|---|---|
| app.bsky.actor.contentVisibilityDeclaration | hideFromAlgorithmicRecommendations | boolean | boolean | covered |
| app.bsky.actor.profile | displayName | string, maxLength 640, maxGraphemes 64 | string maxLength | not yet forced |
| app.bsky.actor.profile | description | string, maxLength 2560, maxGraphemes 256 | string maxLength | not yet forced |
| app.bsky.actor.profile | pronouns | string, maxLength 200, maxGraphemes 20 | string maxLength | not yet forced |
| app.bsky.actor.profile | website | string, format uri | format uri | not yet forced |
| app.bsky.actor.profile | avatar | blob, accept [image/png, image/jpeg], maxSize 1000000 | blob | covered |
| app.bsky.actor.profile | banner | blob, accept [image/png, image/jpeg], maxSize 1000000 | blob | covered |
| app.bsky.actor.profile | labels | union, open, 1 member: com.atproto.label.defs#selfLabels | union open | candidate for out of scope |
| app.bsky.actor.profile | joinedViaStarterPack | ref → com.atproto.repo.strongRef | ref to com.atproto.repo.strongRef | covered |
| app.bsky.actor.profile | pinnedPost | ref → com.atproto.repo.strongRef | ref to com.atproto.repo.strongRef | covered |
| app.bsky.actor.profile | createdAt | string, format datetime | format datetime | covered |
| app.bsky.actor.status | status | string, knownValues [app.bsky.actor.status#live] | string knownValues | covered |
| app.bsky.actor.status | embed | union, open, 1 member: app.bsky.embed.external | union open | candidate for out of scope |
| app.bsky.actor.status | durationMinutes | integer, minimum 1 | integer minimum | not yet forced |
| app.bsky.actor.status | createdAt | string, format datetime | format datetime | covered |
| app.bsky.feed.generator | did | string, format did | format did | not yet forced |
| app.bsky.feed.generator | displayName | string, maxLength 240, maxGraphemes 24 | string maxLength | not yet forced |
| app.bsky.feed.generator | description | string, maxLength 3000, maxGraphemes 300 | string maxLength | not yet forced |
| app.bsky.feed.generator | descriptionFacets | array of ref → app.bsky.richtext.facet | array of ref to a named definition | not yet forced |
| app.bsky.feed.generator | avatar | blob, accept [image/png, image/jpeg], maxSize 1000000 | blob | covered |
| app.bsky.feed.generator | acceptsInteractions | boolean | boolean | covered |
| app.bsky.feed.generator | labels | union, open, 1 member: com.atproto.label.defs#selfLabels | union open | candidate for out of scope |
| app.bsky.feed.generator | contentMode | string, knownValues [app.bsky.feed.defs#contentModeUnspecified, app.bsky.feed.defs#contentModeVideo] | string knownValues | covered |
| app.bsky.feed.generator | createdAt | string, format datetime | format datetime | covered |
| app.bsky.feed.like | subject | ref → com.atproto.repo.strongRef | ref to com.atproto.repo.strongRef | covered |
| app.bsky.feed.like | createdAt | string, format datetime | format datetime | covered |
| app.bsky.feed.like | via | ref → com.atproto.repo.strongRef | ref to com.atproto.repo.strongRef | covered |
| app.bsky.feed.post | text | string, maxLength 3000, maxGraphemes 300 | string maxLength | not yet forced |
| app.bsky.feed.post | entities | array of ref → #entity | array of ref to a named definition | not yet forced |
| app.bsky.feed.post | facets | array of ref → app.bsky.richtext.facet | array of ref to a named definition | not yet forced |
| app.bsky.feed.post | reply | ref → #replyRef | ref to a named definition | not yet forced |
| app.bsky.feed.post | embed | union, open, 6 members: app.bsky.embed.images, app.bsky.embed.video, app.bsky.embed.gallery, app.bsky.embed.external, app.bsky.embed.record, app.bsky.embed.recordWithMedia | union open | candidate for out of scope |
| app.bsky.feed.post | langs | array of string (format language), maxLength 3 | array of string | not yet forced |
| app.bsky.feed.post | labels | union, open, 1 member: com.atproto.label.defs#selfLabels | union open | candidate for out of scope |
| app.bsky.feed.post | tags | array of string (maxLength 640, maxGraphemes 64), maxLength 8 | array of string | not yet forced |
| app.bsky.feed.post | createdAt | string, format datetime | format datetime | covered |
| app.bsky.feed.postgate | createdAt | string, format datetime | format datetime | covered |
| app.bsky.feed.postgate | post | string, format at-uri | format at-uri | not yet forced |
| app.bsky.feed.postgate | detachedEmbeddingUris | array of string (format at-uri), maxLength 50 | array of string | not yet forced |
| app.bsky.feed.postgate | embeddingRules | array of union (open, 1 member: #disableRule), maxLength 5 | array of union | not yet forced |
| app.bsky.feed.repost | subject | ref → com.atproto.repo.strongRef | ref to com.atproto.repo.strongRef | covered |
| app.bsky.feed.repost | createdAt | string, format datetime | format datetime | covered |
| app.bsky.feed.repost | via | ref → com.atproto.repo.strongRef | ref to com.atproto.repo.strongRef | covered |
| app.bsky.feed.threadgate | post | string, format at-uri | format at-uri | not yet forced |
| app.bsky.feed.threadgate | allow | array of union (open, 4 members: #mentionRule, #followerRule, #followingRule, #listRule), maxLength 5 | array of union | not yet forced |
| app.bsky.feed.threadgate | createdAt | string, format datetime | format datetime | covered |
| app.bsky.feed.threadgate | hiddenReplies | array of string (format at-uri), maxLength 300 | array of string | not yet forced |
| app.bsky.graph.block | subject | string, format did | format did | not yet forced |
| app.bsky.graph.block | createdAt | string, format datetime | format datetime | covered |
| app.bsky.graph.follow | subject | string, format did | format did | not yet forced |
| app.bsky.graph.follow | createdAt | string, format datetime | format datetime | covered |
| app.bsky.graph.follow | via | ref → com.atproto.repo.strongRef | ref to com.atproto.repo.strongRef | covered |
| app.bsky.graph.list | purpose | ref → app.bsky.graph.defs#listPurpose | ref to a named definition | not yet forced |
| app.bsky.graph.list | name | string, minLength 1, maxLength 64 | string minLength | not yet forced |
| app.bsky.graph.list | description | string, maxLength 3000, maxGraphemes 300 | string maxLength | not yet forced |
| app.bsky.graph.list | descriptionFacets | array of ref → app.bsky.richtext.facet | array of ref to a named definition | not yet forced |
| app.bsky.graph.list | avatar | blob, accept [image/png, image/jpeg], maxSize 1000000 | blob | covered |
| app.bsky.graph.list | labels | union, open, 1 member: com.atproto.label.defs#selfLabels | union open | candidate for out of scope |
| app.bsky.graph.list | createdAt | string, format datetime | format datetime | covered |
| app.bsky.graph.listblock | subject | string, format at-uri | format at-uri | not yet forced |
| app.bsky.graph.listblock | createdAt | string, format datetime | format datetime | covered |
| app.bsky.graph.listitem | subject | string, format did | format did | not yet forced |
| app.bsky.graph.listitem | list | string, format at-uri | format at-uri | not yet forced |
| app.bsky.graph.listitem | createdAt | string, format datetime | format datetime | covered |
| app.bsky.graph.referencelistoptout | subject | string, format at-uri | format at-uri | not yet forced |
| app.bsky.graph.referencelistoptout | createdAt | string, format datetime | format datetime | covered |
| app.bsky.graph.starterpack | name | string, minLength 1, maxLength 500, maxGraphemes 50 | string minLength | not yet forced |
| app.bsky.graph.starterpack | description | string, maxLength 3000, maxGraphemes 300 | string maxLength | not yet forced |
| app.bsky.graph.starterpack | descriptionFacets | array of ref → app.bsky.richtext.facet | array of ref to a named definition | not yet forced |
| app.bsky.graph.starterpack | list | string, format at-uri | format at-uri | not yet forced |
| app.bsky.graph.starterpack | feeds | array of ref → #feedItem, maxLength 3 | array of ref to a named definition | not yet forced |
| app.bsky.graph.starterpack | createdAt | string, format datetime | format datetime | covered |
| app.bsky.graph.verification | subject | string, format did | format did | not yet forced |
| app.bsky.graph.verification | handle | string, format handle | format handle | not yet forced |
| app.bsky.graph.verification | displayName | string | string | covered |
| app.bsky.graph.verification | createdAt | string, format datetime | format datetime | covered |
| app.bsky.labeler.service | policies | ref → app.bsky.labeler.defs#labelerPolicies | ref to a named definition | not yet forced |
| app.bsky.labeler.service | labels | union, open, 1 member: com.atproto.label.defs#selfLabels | union open | candidate for out of scope |
| app.bsky.labeler.service | createdAt | string, format datetime | format datetime | covered |
| app.bsky.labeler.service | reasonTypes | array of ref → com.atproto.moderation.defs#reasonType | array of ref to a named definition | not yet forced |
| app.bsky.labeler.service | subjectTypes | array of ref → com.atproto.moderation.defs#subjectType | array of ref to a named definition | not yet forced |
| app.bsky.labeler.service | subjectCollections | array of string (format nsid) | array of string | not yet forced |
| app.bsky.notification.declaration | allowSubscriptions | string, knownValues [followers, mutuals, none] | string knownValues | covered |
