---
title: One picture for labels without art
date: 2026-11-18
topic: labels.v1
change: additive
release: ndisc v0.7.7
apps: [ndisc]
kinds: [31238]
after: [labels.v1/01-one-list]
sources:
  - ndisc/CHANGELOG.md
---

## What changed

ndisc can give every label that has no art the same stand-in picture, in one
step.

## Why

The reason isn't recorded. The effect is that small labels, often with one or two
releases, show something and not a gap.

## Worth knowing

- **Most of the growth is stand-ins.** In December 2026, 223 of the 578 labels in
  the main list share that picture.
- **The list doesn't say which they are.** To a reader, the stand-in is an
  ordinary picture. ndisc works it out: a picture shared by three or more labels
  counts as the stand-in.
