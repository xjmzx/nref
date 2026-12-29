---
title: Audio clips are still on nostr.build
date: 2026-12-29
topic: blossom
change: direction
apps: [ntree, nsmpl]
kinds: [1063, 24242]
sources:
  - ntree/src/lib/tauri.ts
  - nsmpl/README.md
  - ndisc/SUITE.md
---

## Where it stands

ntree and nsmpl upload clips to nostr.build, then publish their address to my
relay as kind 1063. All 11 published clips are there. Every release, label and
feed picture is on our own server.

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
