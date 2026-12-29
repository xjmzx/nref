---
title: A note points at a release
date: 2026-06-23
topic: feed.v1
change: new
release: ndisc v0.1.4-beta.2
apps: [ndisc, glmps, nview]
kinds: [31239, 31237]
after: [feed.v1/01-own-kind, release.v2/01-first-contract]
sources:
  - ndisc/schema/current-feed-2026-06-23.md
  - ndisc/schema/feed.v1.json
---

## What changed

A note can name a release with an `a` tag. It copies nothing from it. The reader
looks up the artist, title, year and cover itself.

## Why

The contract sets the rule without spelling out the reason. The effect is that a
corrected title or a new cover shows up under old notes too, because there is no
second copy to go stale.

## The details

- The reference is optional, so a note can stand alone.
- If the release can't be found, the note is still shown and marked as such. It
  is never dropped.
