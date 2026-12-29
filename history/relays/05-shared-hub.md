---
title: One relay everyone looks at
date: 2026-07-19
topic: relays
change: direction
apps: [ndisc, nplay, ntree, nsmpl, nview, glmps]
kinds: [31237, 10002]
after: [relays/01-own-relay]
sources:
  - ndisc/SUITE.md
---

## What was decided

Every app keeps the same relay, the hub, in its list. It is where one person's
releases can be found by another.

## Why

Without a shared place, an app would have to know which relays each person uses.
The hub avoids that for now.

## The idea it puts off

Nostr has a way to do this without a hub: each person publishes a list of their
own relays, kind 10002 (NIP-65), and apps look there. A relay for each person is
the long-term aim. It is **put off, not rejected**.

## Who decides what

The same discussion settled two roles. Relays are the truth about what is
published. ndisc is the truth about what a release event should look like.
