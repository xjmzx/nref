---
title: The first frozen contract
date: 2026-05-22
topic: release.v2
change: new
version: v1
sha: a22fb5cd
release: ndisc v0.1.1-beta.20
apps: [ndisc, glmps]
kinds: [31237, 5]
after: []
sources:
  - ndisc/schema/release.v1.json
  - ndisc/schema/README.md
---

## What changed

`release.v1` wrote down the event ndisc already published: kind 31237 for a
release, and kind 5 for its deletion. Only the `d` tag is required.

## Why

ndisc writes these events and glmps reads them, so both needed one description
to build against. It was written from ndisc's own code, because the code that
sends the event is the source of truth. A test in ndisc fails if its output
stops matching.

## What it set up

The contract is frozen, so a change in format means a new version, never an edit
to the old one. That rule led to `release.v2` three weeks later.
