---
title: A genre tag (v2)
date: 2026-06-10
topic: release.v2
change: new
version: v2.0
sha: 24485014
release: ndisc v0.1.3
apps: [ndisc, glmps, nview]
kinds: [31237]
after: [release.v2/01-first-contract]
sources:
  - ndisc/schema/v2-proposal.md
  - ndisc/schema/v2-proposal-glmps-reply.md
---

## What changed

One new optional tag, `genre`, repeated up to three times. The order is the
priority: the first is the main genre. It started with 18 genres.

## Why

- **glmps had a genre filter with nothing in it.** It read `t` tags, which ndisc
  never published.
- **One repeated tag, not three named ones.** Readers already loop over tags,
  and more slots later need no new name. That paid off in November, when three
  slots became five.
- **No second format for old readers.** Copying genres into `t` tags was
  considered and dropped. An old reader ignores a tag it doesn't know, and ndisc
  could never tell when the copy was safe to remove.

## What it replaced

`release.v1`, which stays in the repo as history. An event with no genre is
identical in both.
