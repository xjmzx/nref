---
title: The app that needs public relays
date: 2026-12-13
topic: relays
change: direction
apps: [nid]
kinds: [0]
after: [relays/05-shared-hub]
sources:
  - ndisc/SUITE.md
---

## What was decided

nid keeps several public relays in its lists, besides our own. nchat and nping
use public relays too, nchat because ours can't carry its messages and nping
because testing relays is its job.

## Why

Its job is to find one person's events wherever they are, and copy them from one
relay to another. With a single relay it would have nothing to compare.

A profile, kind 0, also has to be where other people's apps look for it. So nid
publishes profiles to a public relay by default.
