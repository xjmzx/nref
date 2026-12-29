---
title: Some clips must not be published
date: 2026-12-09
topic: clip.v1
change: rule
release: ntree v0.5.0
apps: [ntree, ndisc]
kinds: [1063]
after: [clip.v1/01-standard-kind, portability/02-shared-files]
sources:
  - ntree/CHANGELOG.md
  - ndisc/CHANGELOG.md
---

## What changed

ntree refuses to publish a clip of a release that ndisc has locked. It checks
before uploading, and again when signing.

## Why

ndisc began to hold mixes that are for my own use and stay on the computer. ndisc
already refused to publish those releases, but ntree could still have published a
clip of one.

If ntree can't tell, it holds the clip back.
