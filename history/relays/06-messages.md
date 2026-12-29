---
title: Private messages can't use our relay
date: 2026-08-26
topic: relays
change: direction
apps: [nchat]
kinds: [1059]
after: [relays/05-shared-hub]
sources:
  - ndisc/SUITE.md
  - nchat/README.md
---

## What was found

nchat uses public relays: `relay.damus.io`, `nos.lol` and `relay.primal.net`. Our
own relay can't carry its messages, however it is set up today.

## Why

Our relay accepts events only from keys on its list. nchat wraps each message in
kind 1059, signed by a new throwaway key, so nobody can see who sent it. There
is never a known key to put on the list.

## What it would take

A relay that accepts kind 1059 from anyone. That isn't planned.
