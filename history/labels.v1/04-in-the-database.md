---
title: The list moves into the database
date: 2026-11-20
topic: labels.v1
change: storage
release: ndisc v0.8.0
apps: [ndisc]
kinds: [31238]
after: [labels.v1/01-one-list]
sources:
  - ndisc/CHANGELOG.md
---

## What changed

ndisc keeps the label list in its catalogue database. Until then it was in the
app window's own browser storage.

## Why

Browser storage isn't a safe place for work done by hand. The list had been
restored by hand before. It also belonged to the app, not to a catalogue, so
opening another database showed the same labels.

## Why the contract didn't change

The published list is built from the same entries, so nothing had to be published
again.
