---
title: nplay shows the feed
date: 2026-06-30
topic: feed.v1
change: new reader
release: nplay v0.1.0-beta.2
apps: [nplay]
kinds: [31239]
after: [feed.v1/04-frozen]
sources:
  - nplay/CHANGELOG.md
---

## What changed

nplay gained a Current view that reads the feed. It can't write to it: nplay
holds no key and publishes nothing.

## Why

People may use only some of the apps. Someone who plays music with nplay, and
never publishes a discography with ndisc, may still want to follow a feed that
isn't their own.

This is the thinking behind it, written down in December 2026. Whether it is the
right call is still open.

## Was it necessary?

That question is one of the reasons these notes exist: to look back at each step
and ask what it grew out of, and whether it still earns its place.

## How far it goes today

nplay follows one feed, mine, on one relay, and both are fixed in the code. The
unsettled parts are in *Could someone follow another person's feed?*

## Worth knowing

nplay took a copy of the shared code that reads the feed, but not the contract
file or its checksum. That is probably why a later fix passed it by. See
*Deleting a note no longer hides it for good*.
