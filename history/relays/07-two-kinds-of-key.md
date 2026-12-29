---
title: The signer needs two sorts of relay
date: 2026-10-01
topic: relays
change: direction
apps: [nsign, nbridge]
kinds: [24133, 4133]
after: [relays/05-shared-hub]
sources:
  - ndisc/SUITE.md
---

## What was decided

The remote signer's traffic is split by who is talking:

- **Apps and the signer** use kind 24133, over a relay open to any key that
  accepts only that kind.
- **The signer and its monitor** use kind 4133, over our main relay.

## Why

An app makes a new key each time someone logs in, so no list of allowed keys can
hold them. The signer and the monitor keep the same keys, so they fit the main
relay's list.

The main relay also stores events, so a monitor that was closed can catch up on
what it was asked.

## A later hope

Splitting the signing key into parts held in different places, as FROSTR does,
so that no one machine holds all of it. It needs more machines than we have, so
it isn't possible at the moment.
