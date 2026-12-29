---
title: The public relays didn't keep the catalogue
date: 2026-10-02
topic: relays
change: defaults
release: ndisc v0.4.0
apps: [ndisc, nplay, ntree, nsmpl, nview, glmps]
kinds: [31237, 31238, 31239]
after: [relays/01-own-relay]
sources:
  - ndisc/CHANGELOG.md
  - nplay/CHANGELOG.md
  - nsmpl/CHANGELOG.md
  - nview/CHANGELOG.md
---

## What changed

`nos.lol` and `relay.primal.net` were dropped. A second relay of our own,
`relay.nfunc.xyz`, took their place with an exact copy of everything on the
first. ndisc changed first and the other apps followed within days.

## Why

On 2 October neither public relay held anything of ours older than two days. Ten
days earlier `nos.lol` had held every release. For a time `relay.fizx.uk` had
the only copy on the network.

Why they dropped it isn't known. A public relay makes no promise to keep
anything.

## What it settled

The catalogue lives on relays we run. The cost is reach: someone looking only at
public relays won't find it.

## Saved lists

A new default doesn't change a list already saved. ndisc and nsmpl left lists
people had chosen alone. nview removed the two public relays once, in November,
and leaves them if they are added back.
