---
title: A checksum before anything is built
date: 2026-07-21
topic: clip.v1
change: additive
sha: 9650699f
release: ndisc v0.2.0-beta.6
apps: [ndisc]
kinds: [1063]
after: [clip.v1/02-link-to-release]
sources:
  - ndisc/schema/clip.v1.json
  - ndisc/schema/clip-mapping-design-2026-07-17.md
  - ndisc/CHANGELOG.md
---

## What changed

`clip.v1` got a checksum, and a test in ndisc that fails if the file changes
without it. It isn't frozen: it can still change, on purpose.

## Why

ntree and nsmpl need something steady to build against. ndisc looks after the
contract although it never publishes a clip.

It is to be frozen once both apps publish clips this way.

## What it turned up

The design assumed ndisc keeps a list of each release's tracks. It keeps only the
number of tracks. Where the list should come from is undecided: ndisc could read
the folder, or ntree could pass on what it finds.
