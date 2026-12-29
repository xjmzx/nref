# nref as the suite's schematics — plan

Recorded 2026-12-13. **Built so far:** the History section (2026-12-29), which
was not in this plan; it covers the four
contracts, Blossom, the relays and data portability. Items marked *proposed* are
suggestions not yet agreed.

## Direction

nref grows from a reference for Nostr kinds and NIPs into a reference for how
the suite itself is put together: the technologies it stands on, what each app
is made of, and how the pieces connect. gtrack takes on grasp (git over Nostr)
beside GitHub; its half is in gtrack's `BACKLOG.md`.

"Schematics" describes the direction. No rename has been decided.

## Which app holds what (agreed 2026-12-13)

**gtrack answers "where is it, and is it current?" nref answers "how is it
built, and why?"** A fact that changes when something is pushed or tagged
belongs to gtrack. One that changes when a design changes belongs to nref.

| Subject | Home | The other app |
|---|---|---|
| Hosted on GitHub, grasp or both; npub address | gtrack | nref shows it, read-only |
| Version, latest tag, ahead / behind | gtrack | nref shows the version |
| Platforms each app is built for | nref, from the release workflow | — |
| Whether a release's files exist | gtrack (already in its backlog) | — |
| What is installed on this machine | open | — |
| Blossom, relay, grasp: version and setup | nref | — |
| Kinds by app, contracts, manifests | nref, from `SUITE.md` and `schema/` | — |
| Languages, frameworks, dependencies, licences | nref | — |
| UI line art, data-flow diagram | nref | — |

## Sections

1. **Kinds** and **NIPs** — as now.
2. **Technologies** — one page each, with the upstream link, the version in
   use, and notes on setup.
   - Storage: [Blossom](https://github.com/hzrd149/blossom) is the protocol;
     the server the suite runs is
     [blossom-server](https://github.com/hzrd149/blossom-server), which has no
     tagged releases, so its "version" is a commit.
   - Relay: [nostr-rs-relay](https://github.com/scsibug/nostr-rs-relay).
   - Git hosting: [grasp](https://ngit.dev/protocol/grasp) is the protocol and
     ngit the client. Record the client version, the server software and its
     version, and which apps are hosted there.
3. **Applications** — which apps are in the suite, their role, where each is
   hosted, its version, and the systems and architectures it is built for.
4. **Events by app** — the kinds each app publishes and reads. The same data as
   the suite filter in Kinds, turned round to start from the app.
5. **Codebase** — per app: languages, frameworks, dependencies and their
   licences, and a diagram of the UI.
6. **Licensing** — what each repo carries today, what is planned, and why.
7. **Suite notes** — contracts and published manifests, and a diagram of
   relays, file hosting and applications showing what passes between them.

## How it gets its content (proposed)

nref's rule today is that raw files are the only source and nothing is cached.
Keeping it decides most of this:

- **Read what already exists.** Versions and dependencies come from
  `package.json`, `Cargo.toml` and the lockfiles; build targets from
  `release.yml`; licences from `LICENSE` files and the packages' own metadata.
  A typed-in version is wrong after the next release.
- **`SUITE.md` stays the authority** for the roster, the wire contract and
  design decisions. nref renders it and does not restate it. Once nref reads
  it, `src/lib/suite.ts` — a hand copy that has to be kept in step — can go.
- **Write by hand only what no file says:** setup notes, the licensing
  rationale, the data-flow diagram. Markdown and SVG, not code.
- **No keys, no relays, no database**, still. Grasp hosting is read from a
  checkout's remote, not looked up on a relay.

## Constraints

- **This repo is public.** No server address, SSH user or port in the setup
  notes. Anything that needs one is machine-local, so nref needs a notes
  folder outside the repo that it can also read.
- **The line art is machine-local too.** The sheets and wireframes name local
  paths and library contents. Either nref reads them from their folder, or
  they are redrawn with sample content before any are committed.
- **The line art dates from 2026-10-03.** Several apps have moved on since,
  and nref, gtrack, nwave and the Linux nbridge were never drawn. Show the
  date beside each drawing.

## Order (proposed)

1. Applications and Codebase, read from the checkouts. All derived, and the
   most useful when deciding on licences.
2. Read `SUITE.md`: events by app, suite notes; retire `suite.ts`.
3. Technologies, hand-written.
4. UI line art and the data-flow diagram.
5. Licensing, when that decision is picked up again.

## History as a tree (first version, 2026-12-29)

Show the changes as a visual tree or timeline, and not only a list, leading up to
today. **The purpose is to look back and ask whether each step was necessary,**
such as nplay showing the feed. The Tree section draws it from the user's sketch:
dates along the top, a trunk, branches above and below, and the note underneath.

- Each note names what it grew out of in its `after:` line, and the app shows
  both directions. The causes were filled in on 2026-12-29 from the notes, not
  from a record made at the time, so expect to correct some.
- The first frozen contract, `release.v1` (22 May 2026), is the main root: most
  notes lead back to it. There are four smaller starting points: our own relay,
  clips, folders with names, and `.ndj` tracklists.
- Some notes have more than one cause, so it is not strictly a tree.
- Blossom and the relays are not contracts. They run alongside, and join the
  branches where a change crossed over, such as label pictures moving server.

### When it grows (open, 2026-12-29)

The timeline will get longer and branch further. At 60 notes the whole tree still
fits one screen. Every note takes its own step to the right and every side branch
its own row, so *fit* gets tighter with each one. Nothing is decided; ideas:

- fold a finished stretch, such as a quarter or a year, into one step;
- fold a thread to a single line, and open it when wanted;
- show a chosen range of dates;
- let a branch that ended give up its row sooner.

## Open

- How nref learns what gtrack knows: read each checkout's remote itself
  (simple, a little duplicated), or read a file gtrack exports.
- Which apps it covers: the `n*` suite only, or also the tools (gtrack, nshot,
  the u-suite).
- Where the hand-written notes live: `ndisc/docs`, here, or the local folder.
