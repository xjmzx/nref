---
title: Label pictures follow the covers
date: 2026-10-05
topic: blossom
change: storage
release: ndisc v0.5.1
apps: [ndisc, glmps, nview]
kinds: [31238]
after: [blossom/01-covers, labels.v1/01-one-list]
sources:
  - ndisc/CHANGELOG.md
---

## What changed

Record label pictures can move to the Blossom server too. Labels that share a
picture move together.

## Why

They had the same problem as the covers: the pictures were on someone else's
server.

## Why the contract didn't change

The label list, `labels.v1`, still holds one picture address per label. All the
labels are in one event, so publishing it once updated every address.

## What came next

Pictures in feed notes followed in November, as a choice. See the `feed.v1`
notes.
