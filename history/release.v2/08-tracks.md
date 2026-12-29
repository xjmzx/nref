---
title: Track counts, and a rule for new tags
date: 2026-06-18
topic: release.v2
change: additive
sha: bd76512c
release: ndisc v0.1.4-beta.2
apps: [ndisc, glmps, nview]
kinds: [31237]
after: [release.v2/02-genre-tag]
sources:
  - ndisc/schema/release.v2.json
  - ndisc/schema/README.md
---

## What changed

- A new optional tag, `tracks`, gives the number of tracks a release should have.
- The change policy now says that optional tags a reader can ignore don't need a
  new version.

## Why

ndisc wanted to show gaps: how many tracks are here, against how many there
should be. Only the expected total is published. How many files you hold stays on
your machine.

The policy had to catch up, because until then it only allowed new genres.

## What it set up

Every tag added since has used this rule: `discs`, `video` and `acquired`.
