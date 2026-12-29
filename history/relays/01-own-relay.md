---
title: Our own relay comes first
date: 2026-05-13
topic: relays
change: defaults
release: ndisc v0.1.0-beta
apps: [ndisc]
kinds: [31237]
after: []
sources:
  - ndisc/CHANGELOG.md
---

## What changed

ndisc began with three public relays: `relay.damus.io`, `nos.lol` and
`relay.primal.net`. Five days later our own, `relay.fizx.uk`, took the place of
damus, at the top of the list.

## Why

Written down in December 2026, looking back:

- `relay.damus.io` rejected many of our events and limited how fast we could
  send them. That is fair enough for a free public relay, but it didn't suit
  publishing a whole catalogue.
- We prefer to keep our own events on our own relay, and our own media on our
  own server, where we can.

The other two public relays stayed as a fallback.
