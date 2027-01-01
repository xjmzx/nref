# Changelog

No wire contract: nref reads the public NIPs and kind registry and publishes
nothing.

## Unreleased

- **Portability, three more notes:** opening the whole set-up on a second computer,
  the plan for syncing ndisc to nplay and nplay to nplay, and reading two
  discographies side by side. The plan itself is in `docs/device-sync-plan.md`.

## 0.3.0 — 2026-12-29

- **History covers all four contracts**: `labels.v1`, the list of record labels
  behind kind 31238 (7 notes), and `clip.v1`, audio clips, kind 1063 (6). It also
  covers data portability, up to nplay's `.ndj` tracklists (6).
- **Each change links to its cause.** A note shows what it grew out of and what
  it led to.
- **Tree section** (`0`): the changes as a branching timeline, from the first frozen
  contract to today. Pick one to light the way back to where it began. Zoom from
  the whole tree to readable titles, fill the screen (`f`), and colour it by thread
  or by groups of apps that share data.
- Corrected: the 11 published audio clips came from the sample web page, not from
  ntree or nsmpl.

## 0.2.0 — 2026-12-29

- **History section** (`3`): what changed in the suite's use of Nostr, and why.
  It covers `release.v2` (15 notes), `feed.v1` (9), Blossom (7) and relays
  (10), May to December 2026. Search it, or filter by topic, app and kind of
  change. A kind's page lists the changes that touched it.
- The n-suite kinds list adds 5 (deletions) and 4133 (the signer's approval
  requests), and names the apps that really read 31239: nplay, nview and glmps.
- `make check` now fails on private data in any file (addresses, emails, keys,
  home paths) and on a note that is missing its reason.

## 0.1.2 — 2026-11-24

### Added — update check on the version chip

The chip checks GitHub once a day for a newer published release (pre-release
tags never count). When one exists, a dot appears on the chip's corner;
clicking the chip opens a popover with the status, a link to the release page,
**Check now**, and a **Check daily** switch to turn it off. Notify-only:
nothing is downloaded or installed. Vendored from ndisc
(`src/lib/updateCheck.ts`, `src/components/VersionChip.tsx`,
`src/components/TickBox.tsx`); only `APP_REPO` differs.

## 0.1.1 — 2026-10-03

- The n-suite kinds list now mirrors SUITE.md: adds 4550 (NIP-72 sign-off)
  and 4 (legacy NIP-04, read-only in nchat), and names each kind's
  publishers and readers.

## 0.1.0 — 2026-10-03

- Kinds section: `registry-of-kinds/schema.yaml` merged with the NIPs README
  kind table; search, class/source/in-use/n-suite filters, tag-shape viewer.
- NIPs section: full-text search, series and status filters, rendered reader
  with in-app links between NIPs.
- Kind ↔ NIP cross-links with a shared back-stack.
- Reads two local git checkouts; `pull` fast-forwards both.
- Release workflow: .deb, .dmg and Windows installer on `v*` tags.
