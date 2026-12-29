# nref

A searchable reference for Nostr **event kinds** and **NIPs**, read straight
from two git checkouts you already have. Part of the n-suite (Tauri 2 · React).

| Section | Source |
|---|---|
| **Kinds** | [`registry-of-kinds`](https://github.com/nostr-protocol/registry-of-kinds)' `schema.yaml`, merged with the *Event Kinds* table in the NIPs README |
| **History** | the notes in [`history/`](history), one per change |
| **Tree** | the same notes, drawn as a branching timeline |
| **NIPs** | [`nips`](https://github.com/nostr-protocol/nips)' `01.md … 99.md` and the lettered `5A.md`, `EE.md`, … |

- **Kinds** — search by number, name, tag or NIP; filter by class (regular /
  replaceable / ephemeral / addressable), by which source lists the kind, by
  `in_use`, or to the kinds the n-suite itself uses. Each kind shows its tag
  grammar as the arrays it describes — `["e", <id>, <relay>?, reply | root?, <pubkey>?]`
  — with required and repeatable tags marked.
- **NIPs** — full-text search, filter by series and status, and read the spec
  rendered in the app. Links between NIPs stay inside the app.
- **History** — what changed in the n-suite's own use of Nostr, and why. It
  covers the contracts `release.v2` (kind 31237), `labels.v1` (31238), `feed.v1`
  (31239) and `clip.v1` (1063); Blossom, where the pictures are kept; the relays;
  and moving data between machines. Each change shows what it grew out of and
  what it led to, and a kind lists the changes that touched it.
- **Tree** — the History notes on a line of dates. The trunk starts at the first
  frozen contract; other topics branch above and below it. Picking a note lights
  the way back to where it began, and opens it underneath. *Fit* shows the whole
  tree, *titles* makes it readable, and it can fill the screen. Colour it by thread,
  or by groups of apps that share data.
- **Cross-links** — a kind links to the NIP that defines it and to every NIP
  that mentions it; a NIP lists its kinds.
- The footer shows which commit of each checkout you are looking at; **pull**
  runs `git pull --ff-only` in both.

Nothing is cached, stored or sent anywhere: no keys, no relays, no database.

## Setup

```
git clone https://github.com/nostr-protocol/nips ~/code/nostr/nips
git clone https://github.com/nostr-protocol/registry-of-kinds ~/code/nostr/registry-of-kinds
```

Those are the default locations. Checkouts elsewhere: click the repo's name in
the footer and pick the folder.

```
make deps     # once
make dev      # hot reload
make check    # private-data and notes check + typecheck + cargo check
make install  # Linux: binary + .desktop under ~/.local
```

## Keys

`/` or `Ctrl+K` search · `↑` `↓` move through results · `0` tree, `1` / `2` / `3` kinds, NIPs, history ·
in the tree: `+` `-` or `Ctrl`+scroll zoom, drag to move, `f` full screen ·
`Alt+←` back · click the wordmark to cycle the theme.
