---
title: Up to five genres per release
date: 2026-11-05
topic: release.v2
change: relaxation
sha: 03f312cf
release: ndisc v0.6.0
apps: [ndisc, glmps, nview]
kinds: [31237]
after: [release.v2/12-renames]
sources:
  - ndisc/CHANGELOG.md
---

## What changed

- A release can carry five genres instead of three.
- `minimal`, `abstract` and `world` were added, taking the list to 41.

## Why

The three genres widen the scope, so the list is useful with popular genres.
The reason for a limit of five, rather than another number, isn't recorded.

## Why it stayed v2

It loosens a limit. A reader that still stops at three keeps the first three,
which are the most important because order is priority.
