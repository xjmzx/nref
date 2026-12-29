---
title: Where a release came from
date: 2026-12-10
topic: release.v2
change: additive
sha: b2e25248
release: ndisc v0.19.0
apps: [ndisc, glmps, nview]
kinds: [31237]
after: [release.v2/08-tracks]
sources:
  - ndisc/docs/multi-source-design-2026-12-09.md
  - ndisc/CHANGELOG.md
---

## What changed

A new optional tag, `acquired`, repeated up to five times. Each one has the name
of a source, the colour of its dot, and whether the copy is partial.

## Why

- **Several, not one.** The same album can be bought on Bandcamp and on Apple
  Music. Allowing one source meant choosing between two true answers.
- **The name and colour are published.** People name their own sources, so
  readers draw what they are given and keep no list of shops.
- **Readers couldn't see it before.** They had only the `source` link, which is
  mostly a Discogs reference.

## The trade-off

- It makes public where things were acquired. The design note lists that as a
  privacy choice.
- Releases show their sources only after they are published again. Until then,
  readers fall back to the `source` link.
