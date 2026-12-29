---
title: Checking a cover without downloading it
date: 2026-11-13
topic: blossom
change: additive
release: ndisc v0.6.20
apps: [ndisc]
kinds: [31237]
after: [blossom/01-covers]
sources:
  - ndisc/CHANGELOG.md
---

## What changed

ndisc can list every published release whose cover on disk isn't the one it
published. From there, either copy can replace the other.

## Why

The two had drifted apart, for example where a cover was made smaller after it
was published. nplay shows the copy on disk and the web readers show the
published one, so the same release could look different.

## Why Blossom made it easy

The checksum is in the address. ndisc works out the checksum of the local file
and compares the two, so a match needs no download.
