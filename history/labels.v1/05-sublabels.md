---
title: A label can have a parent
date: 2026-11-26
topic: labels.v1
change: additive
release: ndisc v0.10.4
apps: [ndisc]
kinds: [31238]
after: [labels.v1/01-one-list]
sources:
  - ndisc/docs/sublabels-design-2026-11-26.md
  - ndisc/schema/labels.v1.json
  - ndisc/CHANGELOG.md
---

## What changed

An entry can name its parent label, such as *Clone Aqualung Series* under
*Clone*. An entry with a parent may leave out its picture.

## Why

Labels run series and imprints, and the list had no way to say that two names
belong together.

## Choices made

- **You set it, ndisc never guesses.** Similar names can mislead: *Clone Records*
  is not a series of *Clone*.
- **One level only.** A label is a parent or a sublabel, never both. Every real
  case so far fits, and deeper trees would need more work in every reader.
- **Only the sublabel holds the link.** A parent doesn't list its sublabels, so
  the two can't disagree.

## Why it stayed v1

The first version told readers to ignore details they don't know. Readers that
didn't know about parents showed what they had shown before.

## What was turned down

A separate event for label families, and a second list inside the same event.
Both would have kept facts about one label in two places.
