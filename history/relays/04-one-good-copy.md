---
title: One current copy is enough
date: 2026-07-12
topic: relays
change: fix
release: ndisc v0.1.4-beta.8
apps: [ndisc]
kinds: [31237]
after: [relays/03-deletions]
sources:
  - ndisc/CHANGELOG.md
---

## What changed

A release needs publishing again only when no relay has its current version.
Before, one relay with an old copy was enough to flag it.

## Why

Readers ask every relay and keep the newest answer, so an old copy on one does no
harm. Primal's relay held 34 of 1,732 releases, and because of it ndisc offered
to publish almost everything again.

## Also fixed

- A relay that couldn't be reached was reported as empty. It is now an error.
- "Current" was judged by comparing clocks, which a slow relay could upset. It now
  means the relay holds the exact event ndisc last published.
