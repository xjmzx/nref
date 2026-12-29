---
title: Covers move to our own server
date: 2026-10-05
topic: blossom
change: storage
release: ndisc v0.5.0
apps: [ndisc, glmps, nview]
kinds: [31237]
after: [release.v2/01-first-contract]
sources:
  - ndisc/CHANGELOG.md
  - ndisc/SUITE.md
---

## What changed

ndisc can upload a release's cover from the local box to my Blossom server, and
can move covers that were hosted elsewhere. All 1,902 covers moved that day, and
the published releases were published again with their new addresses.

## Why

- We prefer to host our own media. The covers began on nostr.build, before we
  used Blossom, and storage space isn't a problem.
- Before this, each cover was uploaded to an image host by hand and its address
  pasted in.
- A Blossom server names each file by its SHA-256 checksum. Anyone who downloads
  a cover can check it is the picture that was published.

## Why the contract didn't change

A release's `image` tag holds a web address, whichever server it points to.
Readers follow it as before.

## Choices made

- **The published picture moved, not the local file.** The two can differ, so
  readers saw the same picture at a new address.
- **Moving a cover doesn't publish the release.** That stays a separate step.
- **Nothing was deleted from the old host,** and ndisc keeps each old address.
- **There is no default server.** A Blossom server takes uploads only from keys
  it knows, so each person has to name their own.

## Worth knowing

Publishing doesn't upload a cover. A release published with a pasted link keeps
that link until its cover is moved.
