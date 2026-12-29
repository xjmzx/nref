---
title: A star that outlives a scan
date: 2026-12-29
topic: portability
change: storage
release: nplay v0.10.0
apps: [nplay]
kinds: []
after: [portability/04-ndj]
sources:
  - nplay/docs/ndj-sync-design-2026-12-29.md
  - nplay/CHANGELOG.md
---

## What changed

A track in a mix can be starred as "of interest", whether or not it is in the
library. nplay keeps the star by artist and title, with the mix it came from.

## Why

Stars were first tied to a file's place on disk, so moving the file lost them. A
name still means something after the file moves, or on a machine without it.

## One mark, not two

A starred track you don't have is one you want. nplay works that out from the
library, so there is no separate mark for it.
