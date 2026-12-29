---
title: A list of where the files are
date: 2026-10-05
topic: blossom
change: additive
release: ndisc v0.5.0
apps: [ndisc]
kinds: [10063]
after: [blossom/01-covers]
sources:
  - ndisc/SUITE.md
  - ndisc/CHANGELOG.md
---

## What changed

ndisc can publish kind 10063, the list of Blossom servers holding my files, to my
relay. ndisc can also copy the covers to further servers, called mirrors.

## Why

A file has the same name on every Blossom server. If the server in a cover's
address is down, an app can take the name and ask the next server on the list.

## Still open

Neither half is in use yet, as of December 2026:

- The published list names one server, so there is no second place to look.
- None of our apps reads the list. NIP-B7 says apps should.

So if the server is down, pictures don't load. One server is a necessity for now,
not a preference. A second would be a backup, but only once the apps read the
list.
