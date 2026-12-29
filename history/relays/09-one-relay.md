---
title: Down to one relay
date: 2026-11-05
topic: relays
change: defaults
release: ndisc v0.6.0
apps: [ndisc, nplay, ntree, nsmpl, nview, glmps, nping]
kinds: [31237, 31238, 31239]
after: [relays/08-public-relays-dropped]
sources:
  - ndisc/CHANGELOG.md
  - ntree/CHANGELOG.md
  - nplay/CHANGELOG.md
  - ndisc/SUITE.md
---

## What changed

`relay.fizx.uk` closed. `relay.nfunc.xyz` is now the only default relay in every
app that reads or publishes the catalogue. A saved list that named the old relay
is corrected when the app opens.

## Why

The server it ran on was retired. The new relay had held a full copy since
October, so the catalogue wasn't lost.

## Still open

The catalogue is back to one copy on the network, as it was before October. If
this relay went down, readers would show nothing until it returned. ndisc could
publish everything again from its own database.

One relay is a necessity for now, not a preference. There were more servers
before and there may be again. A second relay would be a backup, and a few more
would be useful for testing things such as signing and private git repositories
over Nostr (Grasp).

This is why the aims in these notes shift: they follow the servers we have at
the time.
