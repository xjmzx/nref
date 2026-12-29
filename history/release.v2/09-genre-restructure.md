---
title: 35 genres, regrouped
date: 2026-06-20
topic: release.v2
change: additive
sha: 99a9b269
release: ndisc v0.1.4-beta.2
apps: [ndisc, glmps, nview]
kinds: [31237]
after: [release.v2/03-flat-genres, release.v2/07-four-genres]
sources:
  - ndisc/schema/README.md
  - ndisc/CHANGELOG.md
---

## What changed

The list grew from 22 to 35, in four colour groups. The four paired genres were
retired: `classical-folk`, `dnb-jungle`, `drone-noise` and `footwork-trap`.

## Why

Pairs were left over from before genres could be combined. Separate genres say
the same thing more precisely.

## Why it stayed v2

Retired names moved to a `deprecated` list. ndisc no longer publishes them, but
readers still accept them, so old events keep working. ndisc converted its own
releases and marked them to be published again.
