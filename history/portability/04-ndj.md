---
title: Tracklists in a plain file beside the mix
date: 2026-12-29
topic: portability
change: new
release: nplay v0.9.0
apps: [nplay]
kinds: []
after: []
sources:
  - nplay/schema/ndj-v1.md
  - nplay/CHANGELOG.md
---

## What changed

nplay reads and writes `.ndj` files. Each says which track is playing at which
point of a DJ mix. It is a text file beside the audio, with the same name.

## Why

A mix is one long file, so nothing in it says what is playing. The times are
marked by ear, and no scan could bring them back if they were lost.

## Choices made

- **A file, not a database entry.** It can be read, copied or corrected without
  nplay.
- **The audio is never changed.**
- **It looks like a lyrics file.** With every track timed, it works in players
  that show synced lyrics.
- **Names, not links.** It holds artist and title as written, so it makes sense
  to someone who has none of the tracks.
