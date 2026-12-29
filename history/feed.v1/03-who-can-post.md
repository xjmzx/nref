---
title: Who can appear in the feed
date: 2026-06-23
topic: feed.v1
change: new
release: ndisc v0.1.4-beta.2
apps: [ndisc, glmps, nview]
kinds: [31239, 30000, 4550]
after: [feed.v1/01-own-kind]
sources:
  - ndisc/schema/current-feed-2026-06-23.md
  - ndisc/schema/feed.v1.json
---

## What changed

Three rules decide what a reader shows:

- The owner's notes always appear.
- Other people's need their key on a list the owner publishes, kind 30000.
- Each of those notes also needs the owner's approval, kind 4550.

## Why

It is meant to be a small, curated feed. Everything rests on one owner key, so a
list or an approval signed by anyone else is ignored. Both use existing Nostr
standards, NIP-51 lists and NIP-72 approvals.

## Where it stands

The parts exist but aren't joined up. ndisc can publish the list and approve
notes, while glmps, nview and nplay ask relays only for the owner's own notes.
A contributor's note would show in ndisc and nowhere else.
