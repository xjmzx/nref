---
title: Audio clips are still on nostr.build
date: 2026-12-29
topic: blossom
change: direction
apps: [ntree, nsmpl]
kinds: [1063, 24242]
after: [blossom/01-covers, clip.v1/01-standard-kind]
sources:
  - ntree/src/lib/tauri.ts
  - nsmpl/README.md
  - ndisc/SUITE.md
---

## Where it stands

The 11 clips on my relay are all stored at nostr.build. They came from the sample
web page in May 2026. ntree and nsmpl upload there too, though none of their
clips are on the relay. Every release, label and feed picture is on our own
server.

We would prefer to host them ourselves, like the pictures. **When they move is
undecided.**

## Why it matters

- The two apps use NIP-96 to upload. Nostr now marks it as not recommended, and
  points to Blossom instead.
- The clips depend on a host we don't run, as the covers did.

## When it could happen

Clips are due a wider change: the `clip.v1` contract, which links a clip to its
release, is designed but not built. Both apps have to change for that, so the
upload could move at the same time.
