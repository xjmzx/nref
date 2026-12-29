---
title: Some hosts never say a picture is gone
date: 2026-10-05
topic: blossom
change: fix
release: ndisc v0.5.0
apps: [ndisc]
kinds: [31237]
after: [blossom/01-covers]
sources:
  - ndisc/CHANGELOG.md
---

## What changed

Before moving any covers, ndisc asks each old host for pictures that cannot
exist and remembers what comes back. A cover that matches one of those is not
moved.

## Why

Some image hosts answer a request for a missing picture with a stock picture and
a normal "OK" reply. Without the check, ndisc could have saved the stock picture
as a release's cover.

## What it settled

A picture is identified by its contents, never by its address or by what the
host says it is.
