---
title: Still not frozen
date: 2026-12-29
topic: labels.v1
change: direction
apps: [ndisc, glmps, nview]
kinds: [31238]
after: [labels.v1/01-one-list]
sources:
  - ndisc/schema/labels.v1.json
  - ndisc/schema/README.md
---

## Where it stands

`labels.v1` is still marked as open to change, with no checksum. The plan in May
was to freeze it once ndisc published it. ndisc published it that same day.

**Whether to freeze it is undecided.**

## Why it matters

- **For freezing:** two readers depend on it, and it has changed once in seven
  months.
- **For waiting:** being open made adding parents simple. Country, founding year
  and website have been suggested as later details.

## Also open

- **Everything is in one event.** The main list is about 75 KB for 578 labels.
  Relays limit how large an event can be, and we haven't recorded where ours
  stops.
- **Each key has its own list.** Labels published from the Mac are in a separate
  list from those published on Linux, and the two can differ.
