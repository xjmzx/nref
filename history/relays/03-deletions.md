---
title: A relay may ignore a deletion
date: 2026-07-11
topic: relays
change: fix
release: ndisc v0.1.4-beta.8
apps: [ndisc]
kinds: [5, 31237]
after: [release.v2/01-first-contract, relays/01-own-relay]
sources:
  - ndisc/CHANGELOG.md
  - ndisc/SUITE.md
---

## What changed

When ndisc unpublishes a release, the deletion now names the exact event as well
as the release's address. ndisc also gained **Reconcile relays**, which asks each
relay what it really holds and compares that with the catalogue.

## Why

Our relay's software, nostr-rs-relay, only acts on a deletion that names the
event. It had stored 2,528 deletions without acting on them, and was still
serving 770 releases that had been unpublished.

## What it settled

- **Ask the relay.** Sending a deletion doesn't mean it was carried out.
- **Readers filter too.** Primal's relay doesn't act on deletions either, so
  readers hide deleted releases themselves.
