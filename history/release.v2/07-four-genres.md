---
title: Four more genres
date: 2026-06-14
topic: release.v2
change: additive
version: v2.1.4
sha: dac8a702
release: ndisc v0.1.4-beta.1
apps: [ndisc, glmps, nview]
kinds: [31237]
after: [release.v2/02-genre-tag]
sources:
  - ndisc/schema/glmps-genre-expansion-2026-06-14.md
---

## What changed

`ambient`, `hip-hop`, `bass` and `house` were added, taking the list from 18
to 22.

## Why

The scope had to widen for the list to be useful with popular genres. `bass` is
meant broadly, covering dubstep, grime, garage and 2-step.

## What it exposed

`hip-hop` is one name with a hyphen, not a pair. The apps were turning every
hyphen into a slash, which would have shown it as hip/hop, so they now keep a
list of the real pairs.
