---
title: feed.v1 frozen
date: 2026-06-23
topic: feed.v1
change: new
sha: 077fe7a6
release: ndisc v0.1.4-beta.2
apps: [ndisc, glmps, nview]
kinds: [31239, 30000, 4550, 5]
after: [feed.v1/01-own-kind]
sources:
  - ndisc/schema/feed.v1.json
  - ndisc/CHANGELOG.md
---

## What changed

The contract was frozen on the day it was drafted, and hasn't changed since.
Optional tags that readers can ignore may still be added. Anything else means a
`feed.v2`.

## Why

It stayed a draft until ndisc could publish a note and read it back. Freezing it
then gave glmps and nview one fixed file to build against, and they adopted it
together.

## How it is kept honest

A test in ndisc fails if what it publishes stops matching the contract. glmps
and nview keep an exact copy, checked by its checksum.
