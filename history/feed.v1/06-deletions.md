---
title: Deleting a note no longer hides it for good
date: 2026-07-12
topic: feed.v1
change: fix
release: ndisc v0.1.4-beta.8
apps: [ndisc, glmps, nview]
kinds: [5, 31239, 31237]
after: [feed.v1/04-frozen, relays/03-deletions]
sources:
  - ndisc/schema/feed.v1.json
  - ndisc/CHANGELOG.md
---

## What changed

A deletion now hides only what was published before it. Until then it hid
everything at that address, for good.

## Why

Publishing something again reuses its address. So anything deleted once could
never come back: the new version was thrown away on arrival.

It was found through releases, not notes. ndisc's library had been unpublished
and published again in bulk, leaving a deletion behind every release. glmps would
have dropped the whole catalogue.

## What it settled

This is how Nostr defines deletion in NIP-09. The contract didn't change, only
how the apps read it.

## Still open

As of nplay v0.10.0, nplay still has the old behaviour, so a note that was
deleted and published again doesn't show there. It was found in December 2026
and left as it is for now.
