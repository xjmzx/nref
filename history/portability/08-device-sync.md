---
title: From ndisc to nplay, and from nplay to nplay
date: 2027-01-01
topic: portability
change: direction
apps: [ndisc, nplay]
kinds: []
after: [portability/07-second-computer, portability/06-between-machines, portability/05-stars]
sources:
  - nref/docs/device-sync-plan.md
  - ndisc/schema/player-design-2026-09-30.md
---

## The aim

nplay on a phone: see the whole discography, play the part that is there, and
catch up from ndisc or from another nplay that is more recent.

**This is a plan. Nothing in it is built.**

## The idea

Treat it as two kinds of sync:

- **The discography** comes from ndisc, one way. The newer copy replaces the
  older, and another nplay may pass it on unchanged.
- **Stars, tracklists and playlists** belong to the listener. They go both ways
  and are merged one by one.

## Why

A discography can be written again from ndisc. A star or a time marked by ear
can't, so "the newest device wins" would lose work.

## Still undecided

- Whose discography the phone shows, when three computers each have one.
- Whether stars cross between computers that otherwise stay separate.
- Whether nplay may hold a key. Copying files needs none.
