---
title: Designed, but not built
date: 2026-12-29
topic: clip.v1
change: direction
apps: [ntree, nsmpl, ndisc]
kinds: [1063]
after: [clip.v1/04-checksum-first]
sources:
  - ndisc/schema/clip.v1.json
  - ndisc/SUITE.md
  - ntree/CHANGELOG.md
---

## Where it stands

Five months after it was written, neither ntree nor nsmpl publishes clips the
`clip.v1` way. ndisc did its first part: its list of published releases gives
each one's Nostr address. **When the rest is built is undecided.**

## Why it stalled

No reason was recorded. It needs ntree, nsmpl and ndisc to change together, and
one question above is still open: where the list of tracks comes from.

## Is it needed?

Worth asking first. The apps have published no clips to the relay, so nobody is
waiting for the link.

## To settle if it goes ahead

- **Which file to publish.** The apps upload the full-quality clip. They also
  make a small copy that plays almost anywhere, which suits a web page better.
- **Where it is kept.** See *Audio clips are still on nostr.build*.
- **nsmpl leaves out a tag the contract requires,** the one that says a clip is a
  sample.
