---
title: Marking releases that include video
date: 2026-06-22
topic: release.v2
change: additive
sha: 05dc139a
release: ndisc v0.1.4-beta.2
apps: [ndisc, glmps, nview]
kinds: [31237]
after: [release.v2/08-tracks]
sources:
  - ndisc/schema/video-incubation-2026-06.md
---

## What changed

A new optional tag, `video`, gives the number of video files in a release.

## Why

The aim was to find music releases that contain video. Making video a release
*type* was rejected, because a release has only one type and a music release
would have stopped being music. A separate tag lets it be both.

## The trade-off

Video is recognised by file extension, which is simple but can miscount an
audio-only file in a video format. Looking inside the files was put off.
