---
title: Disc counts
date: 2026-06-20
topic: release.v2
change: additive
sha: 179fd563
release: ndisc v0.1.4-beta.2
apps: [ndisc, glmps, nview]
kinds: [31237]
after: [release.v2/08-tracks]
sources:
  - ndisc/CHANGELOG.md
---

## What changed

A new optional tag, `discs`, gives the number of discs. It is sent only when the
number is known.

## Why

It completes the pair with `tracks`. ndisc had begun fetching track and disc
counts from Discogs for physical releases, because the Discogs export file has
neither.
