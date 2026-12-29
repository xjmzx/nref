---
title: Feed images can live on our own server
date: 2026-11-17
topic: feed.v1
change: storage
release: ndisc v0.7.4
apps: [ndisc]
kinds: [31239, 24242]
after: [blossom/01-covers, feed.v1/04-frozen]
sources:
  - ndisc/CHANGELOG.md
  - ndisc/docs/backlog.md
---

## What changed

ndisc can upload a note's pictures from the local box to my Blossom server, and
can move pictures that were hosted elsewhere.

## Why

It follows the covers and label pictures, which had already moved. It stays a
choice: a link to any image host still works.

## Why the contract didn't change

An `image` tag holds a web address, whichever server it points to. Moving a
picture changes the address, so ndisc keeps the note as a draft until it is
published again.
