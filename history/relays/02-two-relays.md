---
title: At least two relays
date: 2026-06-10
topic: relays
change: defaults
release: ndisc v0.1.3
apps: [ndisc]
kinds: [31237]
after: [relays/01-own-relay]
sources:
  - ndisc/CHANGELOG.md
---

## What changed

If ndisc's saved list had fewer than two relays when it opened, it was topped up
from the public pair, `nos.lol` and `relay.primal.net`.

## Why

An empty list, cleared by hand or damaged, left ndisc with nowhere to publish.

## What became of it

The minimum is one since ndisc v0.6.0, because there is only one default relay
left to fall back on.
