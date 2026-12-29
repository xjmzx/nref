---
title: Apps share files, not a database
date: 2026-07-14
topic: portability
change: new
release: ndisc v0.1.4-beta.8
apps: [ndisc, ntree, nsmpl, nplay]
kinds: [31237]
after: [release.v2/01-first-contract]
sources:
  - ndisc/CHANGELOG.md
  - nsmpl/CHANGELOG.md
---

## What changed

ndisc writes a plain file listing what it has published, for other apps on the
same computer. A second one, with the whole catalogue, followed a week later.

## Why

ntree needed to know which releases are published. Reading ndisc's database would
have tied it to how ndisc stores things.

## What it settled

Each app looks after its own data and hands out a copy. If the file is missing,
the other app loses one feature and nothing breaks.
