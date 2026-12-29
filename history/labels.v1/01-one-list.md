---
title: One list of label pictures
date: 2026-05-24
topic: labels.v1
change: new
release: ndisc v0.1.2-beta.2
apps: [ndisc, glmps]
kinds: [31238, 31237]
after: [release.v2/01-first-contract]
sources:
  - ndisc/schema/labels.v1.json
---

## What changed

ndisc began publishing a list of record labels with a picture for each, as kind
31238. glmps looks up a release's label in the list and shows its picture.

It came two days after `release.v1` was frozen, and hangs off one part of it: the
`label` tag on a release.

## Why

A label's picture belongs to the label, not to each release on it. With one list,
a picture is set once and every release on that label uses it.

## Choices made

- **One event holds the whole list,** and publishing again replaces it. Each
  person has their own list.
- **Labels are found by name.** The name in the list must match the release's
  `label` tag exactly.
- **Room to grow.** Readers must ignore details they don't know, so more can be
  added later.

## Which came first

This contract was drafted on the reading side. glmps could read the list before
ndisc could publish it, and ndisc copied the contract from there. ndisc has been
its home since.
