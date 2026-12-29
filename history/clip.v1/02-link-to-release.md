---
title: A clip should say where it came from
date: 2026-07-17
topic: clip.v1
change: new
version: v1
sha: ede3d33f
release: ndisc v0.2.0-beta.5
apps: [ndisc, ntree, nsmpl]
kinds: [1063, 31237]
after: [clip.v1/01-standard-kind, release.v2/01-first-contract, portability/02-shared-files]
sources:
  - ndisc/schema/clip-mapping-design-2026-07-17.md
  - ndisc/schema/clip.v1.json
---

## What was decided

A contract for clips, `clip.v1`. A clip names the release it came from, the track
and disc number, and optionally a checksum of the original track's sound.

## Why

A published clip had a title and nothing else to say what it was cut from. So:

- ntree marked a clip as published only from its own memory on that machine.
- ndisc couldn't show which releases have clips.
- glmps couldn't offer a clip on a release's page.

## Choices made

- **The link is optional.** A clip of something unreleased is still valid.
- **One contract for both apps.** A tag says whether it is ntree's clip or
  nsmpl's sample.
- **The checksum is of the sound, not the file,** so correcting a track's tags
  doesn't break it.
