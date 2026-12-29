---
title: Feed notes get their own kind
date: 2026-06-23
topic: feed.v1
change: new
release: ndisc v0.1.4-beta.2
apps: [ndisc, glmps, nview]
kinds: [31239, 31238]
after: [labels.v1/01-one-list]
sources:
  - ndisc/schema/current-feed-2026-06-23.md
  - ndisc/schema/feed.v1.json
---

## What changed

A new kind of event, 31239, for a few words and pictures about a release. ndisc
publishes them from its Current view.

## Why

The first prototype used 31238, which ndisc already used for record labels. The
two could have shared it, told apart by their `d` tags. But the prototype's
readers asked for a kind and an author and nothing more, so labels would have
turned up as broken feed notes.

A separate kind removes the problem, and the labels didn't have to change.
