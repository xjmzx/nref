---
title: Could someone follow another person's feed?
date: 2026-12-29
topic: feed.v1
change: direction
apps: [ndisc, nplay, nview, glmps]
kinds: [31239, 31237]
after: [feed.v1/05-nplay, feed.v1/03-who-can-post]
sources:
  - ndisc/schema/feed.v1.json
  - ndisc/SUITE.md
  - nplay/CHANGELOG.md
---

## The idea

People may use only some of the apps. Someone could play music with nplay, never
publish with ndisc, and follow a feed that isn't their own. **Nothing here is
decided, and nothing is planned.**

## What works today

**Publishing as someone else works.** ndisc, ntree and nsmpl can each remove
their key and take another, and ndisc then publishes releases and feed notes
under the new one.

**Following someone else doesn't.** nplay, nview and glmps have the owner's key
written into their code. Changing the key in ndisc doesn't change what they
show.

## Why it isn't settled

- **A feed belongs to a key, not a relay.** The first idea was to subscribe to
  someone's relay. A relay can carry many people's notes, so a reader needs to
  know both who and where.
- **Where would other feeds live?** My relay accepts only approved keys, so other
  people would need approval or a relay of their own.
- **The contract names one owner.** Each feed would need its own owner as the
  root of trust.
- **Is nplay the right app?** nview is already the one for browsing and reacting.
  nplay makes more sense if a note leads to something you can play.
- **Is there anyone to follow?** The feed holds four test notes, all mine.

## If a key is changed

- What the old key published stays under the old key. The new one can't edit or
  delete it.
- ndisc doesn't record which key published a release, so it may still show the
  old ones as published.
- Each app keeps its own copy of the key, so each has to be changed.
- The suite's rule is one key per person. Switching between several is noted as
  something to want later, not a plan.

## What to settle first

The kind of note. If the feed moves to ordinary Nostr notes, people could follow
accounts that already exist, and most of this gets simpler.
