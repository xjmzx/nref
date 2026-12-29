---
title: The same album from two people
date: 2026-07-20
topic: portability
change: direction
apps: [ndisc]
kinds: [31237]
after: [release.v2/01-first-contract]
sources:
  - ndisc/schema/master-release-key-design-2026-07-19.md
  - ndisc/SUITE.md
---

## What was decided

Work out a shared key for an album from its artist and title. Two people who
catalogue the same album would get the same key without asking anyone.

## Why

A release event is one person's own entry. Nothing says that two entries are the
same album.

## Where it stands

ndisc can work out the key, and there are test cases for other apps to agree
with. **It isn't published on any release.** It would be an optional tag, so the
frozen contract allows it.

## Why it matters now

By December 2026 three of my own keys publish releases, one per computer, and
hundreds of albums appear under more than one. This key could tie them together.
