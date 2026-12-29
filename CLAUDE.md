# nref — notes for Claude

Reference browser for Nostr event kinds and NIPs. Tauri 2 · React. Scaffolded
from `nping`. See [`README.md`](README.md).

## Read SUITE.md first

[`../ndisc/SUITE.md`](https://github.com/xjmzx/ndisc/blob/main/SUITE.md) is
authoritative for anything shared across the suite (top-bar grammar, themes,
build conventions, platform traps).

## Build and verify

```
make dev      # hot reload
make check    # npm run build (tsc + vite) + cargo check
make build    # release
```

Release path is `tauri build`, which runs Vite. **Never `cargo build --release`**.

## How it is put together

- **Rust reads, the webview parses.** `src-tauri/src/lib.rs` has three
  commands: `load` (both checkouts as raw text + each repo's HEAD), `pull`
  (`git pull --ff-only`) and `pick_path` (native folder dialog). All parsing —
  YAML, the README tables, NIP headers, cross-links — is in `src/lib/data.ts`.
  Keep it that way: the raw files are the only source, nothing is cached.
- **A kind has three possible sources** and records which it came from:
  `schema.yaml`, the README's *Event Kinds* table, and `src/lib/suite.ts`. The
  first two overlap without either containing the other; that gap is a feature
  the UI shows, not noise to hide.
- **`src/lib/suite.ts` mirrors SUITE.md's wire-contract table by hand.** When
  the contract changes there, change it here.
- **History is Markdown in `history/<topic>/NN-name.md`**, one note per change,
  bundled at build time by `src/lib/history.ts`. Each has What changed and Why;
  where no reason was recorded, the note says so rather than guessing. Record
  doubts and unsettled directions too, marked as undecided. `after:`
  lists the notes a change grew out of (`[]` for a starting point). Name
  releases and contract checksums, **never commit hashes**: a history rewrite
  changes them all.
- **Tree draws the same notes; `src/lib/tree.ts` works out the positions.** A note
  hangs from the *first* id in `after:`, so put the main cause first; the others
  become dashed lines. A new topic goes below the trunk until it is given a
  place in `ABOVE` or `BELOW`, and is grey until it has a `--c-thread-*` colour.
  Those colours are checked for colour-blind readers *in stacking order*; check
  again before changing either. A new app belongs in `APP_GROUPS`.
- **nref holds the why.** Versions, tags and what is ahead or behind belong to
  gtrack.
- **Use js-yaml, not `yaml`.** schema.yaml is built on aliases, and the `yaml`
  package refuses a document past 100 of them by default.
- **`pull` is fast-forward only, on purpose.** These are the user's working
  checkouts; never merge, rebase, reset or stash from the app.

## Traps

- **This repo is public.** `make check` runs `scripts/check-notes.mjs`, which
  fails on addresses, emails, keys and home paths. Words that are private in
  themselves go in `private-words.local` (ignored by git), one per line. If the
  app ever needs personal content, the repo goes private first.
- **For an app that is still private** (nsign, nbridge), say only what nfunc.xyz
  already says.
- **No keys, no relays, no database**, and it should stay that way.
- **The webview must never navigate.** Every link in a rendered NIP goes
  through `NipDoc`'s `a` override: NIP links move inside the app, anchors
  scroll, the rest go to `openUrl`. Images are replaced by their alt text so
  reading a spec makes no network request.
- Debug builds use `nref.dev.json`, so `make dev` never re-points the
  installed app's checkouts.

## Not here

Machine-local paths belong in a machine-local `CLAUDE.md`. The only path in
the source is the default `~/code/nostr/<repo>`.
