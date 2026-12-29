---
title: Your own data on every machine
date: 2026-12-29
topic: portability
change: direction
apps: [nplay]
kinds: [30078]
after: [portability/04-ndj, portability/05-stars, portability/01-named-folders]
sources:
  - nplay/docs/ndj-sync-design-2026-12-29.md
---

## The idea

Mark a mix on one computer and find the marks on another. The tracklist would
travel through my relay as kind 30078, private data an app stores for its own
user, encrypted so only its owner can read it.

**This is a proposal. Only the stars it depends on are built.**

## Why

The mix is large and hardly changes, and each computer already has a copy. The
tracklist is tiny and changes with every mark, so only that needs to travel.

## What travels

| | Travels |
|---|---|
| What was said: this track comes in here, I starred this | Yes, by name |
| What it means here: this library has that track | No, each machine works it out |
| Where it is: a path, a database row | Never |

## The large question

nplay holds no key, on purpose. Sending anything would need one. The other way is
for ndisc, which has a key, to carry the files, but then every computer needs
ndisc.

## Also open

- Is it needed? If marks are rarely made on two machines, copying the files by
  hand is enough.
- Publishing a tracklist for others is separate. It would need a kind of its own,
  and none was found.
