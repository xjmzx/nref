---
title: Where the feed may go
date: 2026-11-17
topic: feed.v1
change: direction
apps: [ndisc, glmps, nview, nplay]
kinds: [31239, 1, 30023]
after: [feed.v1/01-own-kind]
sources:
  - ndisc/docs/backlog.md
---

## Where it stands

The feed was a first try at publishing a note with a release attached, and the
four live notes are tests of it. **Nothing below is decided.**

## The ideas

- **Ordinary Nostr notes.** Move to kind 1, or kind 30023 for long ones.
- **A picture gallery.** A note can already carry several, but readers show only
  the first. This needs no contract change.
- **Formatted text.** The contract says a note is plain text, so this would
  change it.

## Why it matters

Kind 31239 is our own, so other Nostr apps don't know what to do with it. A
standard kind would reach them, but every reader we have expects 31239.
