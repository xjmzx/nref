---
title: Clips use a standard kind
date: 2026-05-08
topic: clip.v1
change: new
release: nsmpl v0.3.0-beta.2
apps: [nsmpl, ntree]
kinds: [1063]
after: []
sources:
  - nsmpl/README.md
  - ntree/CHANGELOG.md
  - ndisc/schema/clip.v1.json
---

## What changed

nsmpl uploads a short piece of audio and publishes its address as kind 1063.
ntree did the same from late May.

## Why

Kind 1063 (NIP-94) is Nostr's own kind for describing a file, and a clip is one
file. Releases, labels and feed notes needed kinds of their own, but clips
didn't.

## What follows from it

Each clip stands alone. A release can be published again at the same address, but
a clip can't: to correct one, delete it and publish another.

## What is really out there

My relay holds 11 clips, all from May 2026. They came from the sample web page,
not from ntree or nsmpl. As of December 2026 neither app's clips are on the
relay.
