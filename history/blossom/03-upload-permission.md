---
title: Each upload is signed
date: 2026-10-05
topic: blossom
change: additive
release: ndisc v0.5.0
apps: [ndisc]
kinds: [24242]
after: [blossom/01-covers]
sources:
  - ndisc/SUITE.md
  - ndisc/CHANGELOG.md
---

## What changed

ndisc signs a kind 24242 event for each upload and sends it to the Blossom server
with the file. The event covers one file and expires after five minutes.

## Why

This is how Blossom checks who is uploading. The server compares the key that
signed with the keys it allows, so it needs no account or password.

## Not on a relay

This event goes only to the Blossom server. It is a permission slip, and
nothing about it needs to be public.
