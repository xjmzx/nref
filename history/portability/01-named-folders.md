---
title: A path means nothing on another machine
date: 2026-06-16
topic: portability
change: direction
apps: [ndisc, ntree, nsmpl, nplay]
kinds: []
after: []
sources:
  - ndisc/schema/terrain-roots-design-2026-06-16.md
  - ndisc/schema/clip-mapping-design-2026-07-17.md
  - ndisc/CHANGELOG.md
---

## What was found

ndisc remembers where a release is by its full path. The same music on another
computer has a different path, so the record there points at nothing.

## The idea

Give each main folder a name, and store every location relative to it. The names
go in one small file per machine, which all the apps read.

## Why it matters

It is the first time the notes separate what is true everywhere from what is true
on one machine. Later ideas about moving data rest on that.

## How far it got

The shared file exists, and all four apps now read it. ndisc still stores full
paths.
