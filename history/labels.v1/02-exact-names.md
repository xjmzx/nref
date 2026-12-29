---
title: Two letters that look the same
date: 2026-10-02
topic: labels.v1
change: fix
apps: [ndisc, glmps]
kinds: [31238, 31237]
after: [labels.v1/01-one-list]
sources:
  - ndisc/schema/labels.v1.json
  - ndisc/CHANGELOG.md
---

## What changed

The label list was published again with one letter corrected. It had *Planet µ*
with the micro sign, while the releases used the Greek letter mu. They look alike
but are different characters.

## Why

Names must match exactly, so a reader would not have found that label's picture.
The same pair of letters had already split one artist into two in September.

## The cost of matching by name

Labels have no number of their own, so the name is the only link. A name changed
in one place and not the other breaks it without any error. Since ndisc v0.10.0,
renaming a label changes the list and the releases together.
