# ndisc to nplay, and nplay to nplay: the device sync plan

Started 2027-01-01. **A plan: steps 1 to 4 are built, and the phone
test of step 5 is done.** Items marked
*proposed* are suggestions not yet agreed. This note is about moving data between
devices. What the phone player should be like is in ndisc's
[`player-design-2026-09-30.md`](https://github.com/xjmzx/ndisc/blob/main/schema/player-design-2026-09-30.md),
and how two sets of tracklist marks are merged is in nplay's
[`ndj-sync-design-2026-12-29.md`](https://github.com/xjmzx/nplay/blob/main/docs/ndj-sync-design-2026-12-29.md).

## The goal

nplay on a phone that:

1. shows the whole discography, as ndisc has it;
2. plays the part of it that is on the phone;
3. can take a newer update from ndisc, or from another nplay that has one.

## Who and what: Alice and Bob

**A discography belongs to a person, not to a computer or a shop** (decided
2027-01-01). For testing there are two people, each with a key:

- **Alice** has Linux and likes Bandcamp.
- **Bob** has a Mac and likes Apple Music.

Both are really me: one collection in two halves, split because the computers and
their software differ. Either could own any mix of devices, and buy music
anywhere.

| Device | Whose | Its part |
|---|---|---|
| Main computer (Linux) | Alice | Her discography is edited here |
| Backup computer (Linux) | Alice | A copy. Receives only, never publishes |
| Mac | Bob | His discography is edited here |
| Phone (not built) | One person's; *proposed:* Alice first | Receives the discography, adds its own stars and playlists |

Windows has a third, small discography and is left aside for now.

| | Rule |
|---|---|
| **Between one person's devices** | Everything can sync, private things included |
| **One person looking at another's** | Reads what is published, and nothing else |
| **Stars, tracklists and playlists** | Personal: they never cross from one person to the other |

**The test that matters most** is one person on two kinds of computer, such as
Alice with a Mac as well: one discography, different folders.

## Two kinds of sync

They need different rules, so they are kept apart.

| | ndisc → nplay | nplay ↔ nplay |
|---|---|---|
| **Carries** | The discography: releases, labels, collections, cover marks | What the listener did: stars, mix tracklists, playlists |
| **Direction** | One way. nplay never changes it | Both ways |
| **Two versions** | The newer replaces the older, whole | Merged item by item |
| **If lost** | ndisc writes it again | Gone: no scan brings it back |

**"The newest device wins" is right for the first and wrong for the second.** A
phone with one new star would otherwise erase an evening of marking on the
computer.

**Getting the discography from another nplay (proposed).** An nplay may pass on
the copy it holds, unchanged and still carrying ndisc's own date. The receiver
takes it only if it comes from the same discography and is newer. So a phone can
catch up from any device that is ahead, and ndisc is still the only writer. Two
different discographies are never merged this way.

**What never travels:** file paths, database row numbers, and whether a track is
owned. Each device works those out for itself.

**The music** is copied separately, as now. The phone holds a chosen handful.

## Where it stands

| Piece | State on 2027-01-01 |
|---|---|
| ndisc writes the discography as a file (`catalogue.json`, about 0.5 MB) | Works |
| The file says where each album sits inside its named folder, its year, and whose discography it is | Built in ndisc 0.27.0, and read by nplay 0.14.0 |
| nplay shows its labels, collections and colours | Works. From nplay 0.14.0 also where the folders are somewhere else; tried with changed paths, not yet on a second device |
| Copy everything to a second computer and open it there | Worked once, by hand, where the music folders have the same paths |
| Stars kept by name, with the time of the last change | Built in nplay 0.10.0 |
| Mix tracklists as plain files | Built in nplay 0.9.0 |
| Merging two sets of marks | Built in nplay 0.16.0, with a file to save and load. Tried between two sets of folders on one computer, not yet on a second device |
| Playlists that find their tracks by name | Built in nplay 0.15.0 |
| Playing on a phone with the screen off | Tried 2027-01-02 on two OnePlus phones, one with LineageOS and one with OnePlus's own system, with a bare test app: works |
| nplay on a phone | Not started |
| A reader that shows more than one discography | Not started; the releases it needs are published |

## What is in the way

1. **Solved in nplay 0.14.0: albums were found by full path.** Now nplay also
   looks for the path *inside* the library folder, in whichever of its own folders
   has it. Nobody has to say which folder is which: `Artist/Album` is evidence
   enough, and where two albums fit, nplay picks neither.
   **Folders differ in more than where they are.** Bob's Mac has its own set: music,
   mixes and an Apple Music library on an external drive, each with its own clip
   folders. So each device says where its named folders are, in its own
   `roots.json`, and a name it doesn't have means "not on this device". **Names
   need not match between devices** (decided 2027-01-01). Nor does a matching name
   prove anything: Alice and Bob both have a `music`, with different music in it.
   **Helped by (agreed 2027-01-01):** a copy of every computer's `roots.json` in
   the private synced folder, named for the computer. Then each layout can be
   looked up from any of them. It is a copy to read, not one the apps use: each
   app keeps reading its own computer's file.
2. **Solved in nplay 0.14.0: only albums with files were shown.** The rest can now
   be shown as not on this device.
3. **The file has no covers.** On a device without the folders, a release that
   isn't there has only its title. Releases with no folder at all are in the file
   from ndisc 0.28.0.
4. **A drive that isn't plugged in looks like missing music.** Its releases must
   show as "not here now", never as removed, and nothing may be deleted elsewhere
   because of it.
5. **A release's number is its row in one ndisc database.** The same number means
   another release in Bob's. It identifies a release only together with the
   discography it came from.
6. **The music copy can undo a mark.** Tracklists sit beside the audio, and the
   backup copy replaces whatever differs. Marks made on a receiving device need
   to come back before the next copy. (The backup keeps what it replaces.)
7. **The desktop app assumes a desktop.** nplay finds the shared files through the
   home folder, which a phone app doesn't have. It expects to read any folder,
   which a phone allows only for folders the user picks.

## What a phone build needs

| | Android | iOS |
|---|---|---|
| **Built on** | The main computer | The Mac only: it needs Xcode |
| **Already there** | The Android SDK; nview, built with Capacitor | nview, built with Capacitor |
| **Also needed for Tauri** | The NDK, Rust's Android targets and Java 21 (all there since 2027-01-02) | Rust's iOS targets, if the Mac lacks them (not checked) |
| **Signing** | A key of our own. Losing it means no updates to the installed app, so it needs a backup | An Apple developer identity. With a free one the app stops after a week and has to be installed again |
| **Music folders** | The user picks a folder | The app's own folder, shown in Files |
| **Playing with the screen locked** | A foreground media service, with lock-screen controls | The background audio mode, with lock-screen controls |

**The main choice was Tauri or Capacitor** (decided below: Tauri). Tauri could reuse nplay's Rust: reading
tags, the library and the audio decoding. Whether its sound output works well on
a phone, and in the background, is untested. Capacitor is known from nview, but
the playing would be written again.

**What step 5 showed (2027-01-02).** Android's own player, in a background media
service, is enough to play a file. So nplay's Rust sound output isn't needed on
Android, and wasn't tried. Either choice would use the same small piece of Android
code. What is left to weigh is the rest: Tauri reuses nplay's tag reading, library
and merging, Capacitor is known from nview. iOS hasn't been tried.

**Tauri was then tried (2027-01-02), and nplay runs.** nplay 0.16.0 itself, with a
few lines changed, on the OxygenOS phone: it found all 143 tracks there in 0.8
seconds, as 16 albums, with the right names, years and covers, and showed them in
its own window. What it also showed:

- **Ordinary file paths work for music and covers**, with Android's permission to
  read them. The folder picker isn't needed for that.
- **Files beside the music don't.** Reading and writing an `.ndj` there was
  refused. So a phone keeps its tracklists in nplay's own data, which is how "my
  listening" brings them anyway.
- **nplay's own sound output doesn't start** there. It isn't needed: see step 5.
- The window fits better than expected, but the header is cut off at the right
  and its buttons sit under the system's bars.

**Decided 2027-01-02: Tauri.** The code that merges tracklists then exists once, and
is the same on every device.

## How it could travel

| | For | Against |
|---|---|---|
| **A folder of files**, copied like the music | Needs no key and no server; works today | Someone has to copy it |
| **Over the home network** | No copying by hand | Only at home; each app needs to find and trust the other |
| **Relay, encrypted** (kind 30078) | Works anywhere; suits small things such as stars | nplay needs a key; one event holds about 64 KB, so not the discography |
| **Read the published releases** (kind 31237) | Exists, and nview reads it | Public, so locked releases, unpublished ones and collections are missing |

**Proposed: the folder first.** Settle what is in the files and how they merge,
and any of the others can carry the same files later.

## Steps (proposed)

Steps 1 to 4 are useful on the computers, with or without a phone.

1. **Make the discography file portable** (ndisc). *Built 2027-01-01, ndisc
   0.27.0.* It has the year, each release's folder name and inner path, an
   identifier for the discography, and a date that moves only when the contents
   change. Only added to: today's readers keep working.
2. **See it all, play what's here** (nplay). *Built 2027-01-01, nplay 0.14.0 and
   ndisc 0.28.0.* Albums are found by the path inside their folder, and releases
   without music here can be shown, marked as not on this device.
3. **Playlists by name** (nplay). *Built 2027-01-01, nplay 0.15.0.* A track is
   found by its path, or else by artist, title and length. It helps on one
   computer too: playlists made before files were replaced find their tracks again.
   The old list is kept as it was.
4. **Save and load "my listening"** (nplay). *Built 2027-01-01, nplay 0.16.0.*
   Stars, tracklists and chosen playlists in one file, shown before it is loaded
   and then merged. Something missing from the file is never deleted. Where nplay
   can't tell which tracklist is right it asks, and a playlist changed on both
   devices is kept twice. A file from another person's discography is refused.
   The rules are in nplay's
   [`my-listening.md`](https://github.com/xjmzx/nplay/blob/main/docs/my-listening.md).
5. **A bare phone test** (Android first): one file, playing with the screen
   locked. *Done 2027-01-02, on two OnePlus phones.* A mix from a folder the user
   picked was played with the screen off, the cable out and the battery settings
   as they come:

   | | Screen off | Sound played | Worst 2 seconds |
   |---|---|---|---|
   | LineageOS, Android 15 | 11:23 | 11:23 | 11 ms behind |
   | OxygenOS 12.1, Android 12 | 35:19 | 35:19 | 14 ms behind |

   OxygenOS was the harder test, as it is known for closing apps to save battery.
   Pause and play work from the lock screen on both. **Up to Android 12 the lock
   screen takes its buttons from the notification**, so each needs an icon: the
   test app had none at first, and showed no button there.
   Play and pause work from Bluetooth headphones too (OxygenOS). Their next and
   previous presses arrive, but a player has to say what they do. Not tried: other
   makes of phone, and iOS.
6. **nplay on the phone, receiving only**: the discography, small covers and a
   few albums.
7. **The phone sends back** its stars and playlists.
8. **Without copying by hand**: the home network or the relay. Then iOS.

## Two discographies, and who can read them

Raised 2027-01-01, as an exploration beside the sync and not a part of it. Alice's
and Bob's discographies are already online. A website or a phone could show either
one, or compare them.

**What is published** (counted on our relay, 2027-01-01):

| | Alice | Bob |
|---|---|---|
| Releases | 2,063 | 1,483 |
| Name Apple Music as a source | 695 | 1,325 |
| Name Bandcamp as a source | 147 | 137 |
| Name no source | 602 | 19 |

**574 albums are in both**, by artist and title. 1,489 are only in Alice's and 909
only in Bob's. Different spellings are missed, so the true overlap is probably
somewhat larger.

- **Bob's is the Apple Music discography**, as intended: nine in ten.
- **Alice's comes from everywhere.** More of it names Apple Music than Bandcamp,
  and Record Store comes second with 434.
- **To keep a test to Bandcamp and Apple Music, filter by source in the reader.**
  No release has to move or be published again.

**What works today**

- Every release says whose it is, and most name their sources. So "what is on
  Bandcamp", "in both" and "only here" can all be answered from the relay, with
  no change to what is published.
- A glmps page for a single release looks up whoever published it.

**What doesn't**

- glmps and nview have one owner's key written into the code. Their lists, labels
  and feed all follow it.
- ndisc's collections aren't published. A reader can group by source, but not by
  collection.
- Nothing published ties the two entries for one album together. A reader has to
  match names, or ndisc would have to publish its shared album key.

**A small first step (proposed):** give one reader a list of two owners instead
of one, and a switch: Alice, Bob, both. "Both" draws an album once and says who has
it. It only reads, so nothing can be lost, and it tests the matching that a phone
showing more than one discography would need. The two glmps sites could then open
on a different one each.

**Decided 2027-01-01**

- **It may be public that one person holds both keys.** This is testing.
- **Made-up data could come later,** if a test should not use a real collection. It
  would only protect new identities: what is already published can't be reliably
  taken back.
- **The keys are for testing, but are treated as permanent.** A lost key means
  publishing that discography again and changing every reader.

**To decide**

- Should collections be published? That is a contract change, and a locked
  collection must stay out of it.

## Questions

**To answer before step 6**

- **Whose phone is it first?** *Proposed:* Alice's. Looking at Bob's from it comes
  later: see "Two discographies".
- **Is the phone app nplay itself, or a smaller one beside it?** The goal above
  says nplay. The player note leans to something simpler than the desktop app,
  and leaves open adding it to nview.
- **What puts albums on the phone?** *Proposed:* a collection in ndisc, such as
  "On the phone".
- **Small covers:** sent with the files, or fetched from Blossom? Only published
  releases have one there.

**To answer before step 8**

- **May nplay hold a key?** It never has. Copying files needs none.
- **How would a phone use it?** Phones sign only through the remote signer, which
  never gives the key out. The tracklist design needs a secret that every device
  can have.
- **Can the clocks be trusted?** "The latest change wins" depends on each
  device's clock. For a star the worst case is one click. Tracklists and
  playlists don't use clocks (nplay 0.16.0).
- **How often is anything changed on two devices?** If hardly ever, step 7 may be
  enough.

## Keeping this up to date

Change a row in "Where it stands" when a step is built, and move an answered
question into the text with its date. When a decision changes direction, add a
note under `history/portability/`.
