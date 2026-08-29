# Idea #NN — <name> — <one-sentence pitch>

**Status: `idea`** — cleaned up from the original note on <date>. Not yet a co-spec; nothing here
is agreed for a run. When a co-spec is drafted from this file it lands in `examples/apps/`, and this
file is not edited afterwards — it stays the "as found" record.

Write everything below in everyday product language. No wizard vocabulary (types, components,
views, scopes, methods) — the point of this phase is to see whether the system fits apps that were
not shaped to fit it. Leave a heading blank rather than guessing; a blank becomes a question when the
co-spec is drafted.

## What it is

One paragraph. What the app is for, said the way you would say it to a friend. What people publish
or keep, and what they get out of it.

## A person using it

A few sentences walking through what someone actually sees and does: they open the app, they see
…, they tap …, they add …. This is the most useful section — the real shape of the app lives here.
If there are two different kinds of people (a maker and a reader, a host and a guest), walk through
each.

## What it keeps track of

A rough list of the things the app stores, as nouns. "Movies, recommendations, who I follow." No
fields, no structure.

## Who can see it

For each thing the app keeps, one of three:

- **Public** — anyone can read it. This is what every app so far assumes: a record on a PDS is
  readable by anyone who knows where to look. If nothing here says otherwise, everything is public.
- **Private to the person** — only the person who made it can ever read it. Not possible on a
  public PDS; needs atproto Spaces (roadmap C6, example #23).
- **Shared with a limited group** — readable by a chosen set of people and nobody else. Also needs
  Spaces, with the group as the Space's members.

Naming either private kind makes this a **Spaces test app**: say so at the top, and say who the
group is and who decides its membership. If you do not know yet, say so.

## Already decided / explicitly not wanted

Anything settled over the years — a feature you know you want it to have, a feature you have ruled
out, a way you know you do not want it to work. Short bullets. If the idea involves people sharing
or handing over control of something, say who should be able to change it — a record lives in its
maker's repo and cannot be edited by anyone else, so that answer shapes the design most.

## Why I wanted it

Optional, one or two lines. The itch it scratches. Cheap to write and often settles an ambiguity
later.

## Original note (verbatim)

Paste the raw note from the ideas folder here, exactly as it was, however cryptic. This is the
honest starting point for judging later whether the system served the idea or bent it.
