# ndisc to nplay, and nplay to nplay: the device sync plan

Started 2027-01-01. **Steps 1 to 8 are done for Android (nplay 0.21.0). The phone
app is not released: it has to be built. iOS is next: see "Step 9: nplay on an
iPhone".** Items marked *proposed* are suggestions not yet agreed. This note is about
moving data between devices. What the phone player should be like is in ndisc's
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
| Phone (Android) | Alice | Receives the discography, adds its own stars and playlists |
| iPhone (planned) | Bob | *Proposed:* the same, from the Mac |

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

**The music** goes its own way. The phone holds a chosen handful, put there by
step 8.

## Where it stands

| Piece | State on 2027-01-02 |
|---|---|
| ndisc writes the discography as a file (`catalogue.json`, about 0.5 MB) | Works |
| The file says where each album sits inside its named folder, its year, and whose discography it is | Built in ndisc 0.27.0, and read by nplay 0.14.0 |
| nplay shows its labels, collections and colours | Works. From nplay 0.14.0 also where the folders are somewhere else; tried with changed paths, and on a phone |
| Copy everything to a second computer and open it there | Worked once, by hand, where the music folders have the same paths |
| Stars kept by name, with the time of the last change | Built in nplay 0.10.0 |
| Mix tracklists as plain files | Built in nplay 0.9.0 |
| Merging two sets of marks | Built in nplay 0.16.0, with a file to save and load. Tried between two sets of folders on one computer, and loaded on a phone |
| Playlists that find their tracks by name | Built in nplay 0.15.0 |
| Playing on a phone with the screen off | Tried 2027-01-02 on two OnePlus phones, one with LineageOS and one with OnePlus's own system, with a bare test app: works. The same on an iPhone on 2027-01-03 |
| nplay on a phone | Built for Android, not released. From nplay 0.21.0 it has a layout of its own, with the discography apart from the music that is there |
| Syncing without copying by hand | Built in nplay 0.18.0 to 0.21.0, over a cable or home Wi-Fi: see "Step 8: a Phone window in nplay" |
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
3. **Solved for the phone: the file has no covers.** nplay's "Save for a phone"
   puts the discography, its cover marks and small covers in one file, about 45 MB.
   A computer without the folders still shows only a title for a release that isn't
   there. Releases with no folder at all are in the file from ndisc 0.28.0.
4. **A drive that isn't plugged in looks like missing music.** Its releases must
   show as "not here now", never as removed, and nothing may be deleted elsewhere
   because of it.
5. **A release's number is its row in one ndisc database.** The same number means
   another release in Bob's. It identifies a release only together with the
   discography it came from.
6. **The music copy can undo a mark.** Tracklists sit beside the audio, and the
   backup copy replaces whatever differs. Marks made on a receiving device need
   to come back before the next copy. (The backup keeps what it replaces.)
7. **Solved for Android: the desktop app assumes a desktop.** On a phone the shared
   files, tracklists and playlists are in nplay's own folder. Music is read from
   the phone's music folder.
8. **An album can show twice.** Albums are matched by folder name. Those that nplay
   puts on the phone keep theirs, but one copied by hand under another name appears
   as an album there and again in the discography, and the Phone window would copy
   it again. *Proposed:* match by artist and album name as well.

## What a phone build needs

| | Android | iOS |
|---|---|---|
| **Built on** | The main computer | The Mac only: it needs Xcode |
| **Already there** | The Android SDK; nview, built with Capacitor | nview, built with Capacitor |
| **Also needed for Tauri** | The NDK, Rust's Android targets and Java 21 (all there since 2027-01-02) | Rust's iOS targets. The Mac has Xcode but not these (checked 2027-01-02) |
| **Signing** | A key of our own. Losing it means no updates to the installed app, so it needs a backup | An Apple developer identity. With a free one the app stops after a week. The Mac's lasts a year at a time |
| **Music folders** | The phone's `Music` folder is read, and synced music goes into nplay's own folder | The app's own folder, shown in Files |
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
| **A cable** (step 8, built) | Needs no pairing and no network; the phone opens as a folder on Linux | The cable; a Mac doesn't open Android phones by itself |
| **Over the home network** (step 8, built) | No copying by hand; no account and no server; big enough for covers and albums | Only at home, with nplay open on both |
| **A cloud drive** | Works anywhere; little to build | Files are still saved and loaded by hand, and everything goes up to the internet and back |
| **Bluetooth** | Needs no network | Slow for covers and albums, and a lot to build |
| **Relay, encrypted** (kind 30078) | Works anywhere; suits small things such as stars | nplay needs a key; one event holds about 64 KB, so not the discography |
| **Read the published releases** (kind 31237) | Exists, and nview reads it | Public, so locked releases, unpublished ones and collections are missing |

**The folder came first** (steps 1 to 7). That settled what is in the files and how
they merge. Another way only has to carry the same files.

## Step 8: a Phone window in nplay

**Built 2027-01-02** (nplay 0.18.0 to 0.20.1). The phone is managed from nplay on the
computer, in a window of its own. That window decides *what* is on the phone. A
cable or the home Wi-Fi only carries it, and a connected cable is used first.

What has to move:

| What | Size | Direction | How often |
|---|---|---|---|
| Stars, tracklists, playlists | About 40 KB | Both ways | Often |
| Discography and small covers | About 45 MB | To the phone | When the collection changes |
| Albums | Typically about 100 MB each | To the phone | When something new is wanted |

### Why there

| | For | Against |
|---|---|---|
| **nplay on the computer** | Has the files, releases, playlists and stars, and reads ndisc's collections. A big screen, and the music is there | |
| **ndisc** | Has the releases and collections | Has no playlists or stars |
| **A separate tool** | | Would have to learn all of it again |
| **The phone itself** | Handy for removing an album when space runs low | A small screen, and it doesn't have the music to choose from |

ndisc can still help: a collection there, such as "On the phone", is one way of
choosing. The phone follows it from then on.

### How it is used

1. Find a release, track, playlist or collection in the Phone window, or press
   **Put on phone** on a cover in Home.
2. The Phone window lists what is on the phone, what will be added and what will be
   removed, and how much space that leaves.
3. Nothing moves until **Sync** is pressed. The same press carries stars,
   tracklists, playlists and the discography.

So "sync everything" and "only add or remove" are one window. It is a button, not
something in the background: easier to trust, and phones stop background work
anyway.

**Over Wi-Fi, the first time:**

1. Open **Sync** in nplay on the phone. It shows a code.
2. Open **Phone** in nplay on the computer, and type the code there.

After that, opening both windows is enough. Either side can forget the other. The
phone listens only while its Sync window is open.

### Rules

- **Removing only ever removes the phone's copy**, never the computer's.
- **nplay removes only music it put there itself.** It keeps a list on the phone of
  what it added. Music copied by hand is shown and left alone.
- **Synced music has a folder of its own**, `Android/media/uk.fizx.nplay/Music`, over
  the cable as well. Android lets nplay on the phone manage no other. Other players
  see the music too. **Uninstalling nplay on the phone deletes it.**
- **A playlist or collection is followed.** When it changes, the window shows what
  will be added and removed. One that can't be found on the computer, or is on a
  drive that isn't connected, keeps its music on the phone.
- **Albums keep their folder names**, so they match the discography and show once.
- **An album wanted twice is kept until nobody wants it.** If a playlist and a
  collection both bring a track, dropping one leaves it there.
- **What the phone did is fetched before anything is replaced or removed.**
- **The same merging as now** for stars, tracklists and playlists. Nothing is
  deleted because the other side lacks it, what is replaced is kept, and nplay asks
  only what it can't decide, on the computer.
- **All or nothing, for each file.** If the connection drops, no broken track is left
  behind, and the next Sync finishes the album.
- **One person's devices only.** Both must hold the same discography.
- **Saving to a file stays**, for when neither way is at hand.
- **What never travels** stays as above: no file paths, row numbers or ownership.

### The two ways to carry it

| | Cable | Home Wi-Fi |
|---|---|---|
| **Trust** | Whoever holds the unlocked phone | Paired once with a code; everything encrypted, and only a paired computer gets an answer |
| **Works from** | Linux only. **A Mac doesn't open Android phones by itself** | Any computer, in principle. Tried from Linux only |
| **Needs on the phone** | The phone unlocked and set to share files. nplay takes in what arrived when it is next opened | nplay's Sync window open |
| **Nostr key** | None | None: pairing makes keys of its own |

### How it was built, and tried

| | What | Built in | Tried |
|---|---|---|---|
| **8a** | See what is on the phone, add and remove releases over the cable | nplay 0.18.0 | On a phone: the copies were identical, showed once, and were removed without touching the 168 files already there |
| **8b** | The same Sync carries stars, tracklists, playlists and the discography | nplay 0.18.0 | Both ways on an emulator, and stars and the discography on a phone |
| **8c** | Choosing by playlist, collection or single track | nplay 0.19.0 | All of it on test data. On a phone, a playlist and a track were copied over the cable and arrived identical. Still to try there: a collection, changing or dropping a playlist, and any of it over Wi-Fi |
| **8d** | The same window over home Wi-Fi | nplay 0.20.0 | On a phone: two releases of about 1.5 GB together were added, one was played, and one removed. Stopping halfway and carrying on was tried on an emulator |

**Not tried:** a Mac or Windows computer, two computers managing one phone, and
pulling the cable out on purpose.

### What we found

- **The cable works, at 20 to 25 MB a second.** A copy that is cut off can leave half
  a file under its real name. So nplay copies under another name, and renames the
  file once it is whole.
- **Android keeps an app out of most folders.** nplay can read the phone's `Music`,
  but can't write a list or a cover there. Its own folder under `Android/media` needs
  no permission, and is visible over the cable too. That is where the two nplays
  leave files for each other.
- **The computer's firewall turns the phone away**, while a connection from the
  computer to the phone works, also with a VPN on. So the phone waits and the
  computer connects. Nobody has to open their firewall.
- **The computer finds the phone by looking through its own home network**, which
  took 3 seconds. Nothing has to be announced. Guest Wi-Fi that keeps devices apart
  would prevent it (not tried).
- **The code is typed, not scanned**, so no camera permission is needed. It is short,
  so it works once, and a new one is made after five wrong tries. What proves who is
  who afterwards is a pair of keys, not the code.
- **The whole discography hides the music that is there.** 17 albums were lost among
  about 2,100 covers. So on a phone the discography is a view of its own, from nplay
  0.21.0.

### To decide later

- **Asking for a release from the phone?** *Proposed:* tap one in the discography
  there, and the computer lists it under "To add" at the next Sync.
- **Smaller copies for the phone?** FLAC goes over as it is.
- **Two computers?** A phone can be paired with more than one. *Proposed:* only one
  manages its music for now.

## Step 9: nplay on an iPhone

**Proposed 2027-01-03.** nplay itself, as on Android: the same window, the same Rust,
and iOS's own player behind it. It is built on the Mac and put on the phone from there.
An App Store or TestFlight version isn't part of this.

### What the playback test showed

A bare app with six tracks, on an iPhone 13 with iOS 27.2:

- **It played on with the screen locked** for 46 minutes, and went to the next track by
  itself five times.
- **AAC, Apple Lossless, MP3 and FLAC** (44.1 and 192 kHz) all play. Those are nearly
  everything in Bob's library, where three tracks in four are `.m4a`.
- **The lock screen's buttons and its slider work.**
- **Each change of track cost 0.2 to 0.4 seconds.** The formats differed each time, which
  may be part of it. It would be heard in a mix that is split into tracks.
- **Pressing next to a 192 kHz FLAC took 1 to 2 seconds** to sound.

Not tried: headphone buttons, headphones being switched off, a phone call, and a
different cover for each track.

### What differs from Android

| | Android | iPhone |
|---|---|---|
| **The player** | `Player.kt` | A new one in Swift, answering the same requests from the window |
| **Music put there by the computer** | `Android/media/uk.fizx.nplay/Music` | A folder inside nplay's own. Kept out of the phone's backup, as the computer has it all |
| **Music put there by hand** | The phone's `Music` folder | nplay's folder, reached from Files on the phone or from the Finder over a cable |
| **Saving and loading a file** | A place the user picks, written by nplay | iOS's own windows for it, which work another way: `fetch` and `deliver` need a version of their own |
| **Keeping clear of the clock and the screen's edges** | `MainActivity.kt` | To be done again |
| **Sync over a cable** | From Linux | No. Wi-Fi only |
| **Free space** | Asked of the system | The same way as on a Mac; an app there may not run `df` |

**iOS can move an app's folder when the app is updated.** nplay finds tracks by their full
path, and on a phone it also files tracklists under it. So an update could leave the
library pointing at nothing, and tracklists without their tracks. On an iPhone those paths
have to start from nplay's own folder instead. This comes before anything is kept there
that matters.

**nplay knows a phone by the word "Android"**, in the window and in about fifteen places
in the Rust. Those become "a phone" where both do the same. What the two sides say to each other
over Wi-Fi stays as it is, so an iPhone needs nothing new from the computer, and Alice's
phone notices nothing.

### In parts

| | What | Done when |
|---|---|---|
| **9a** | nplay opens on the iPhone, clear of the edges, and finds a few albums copied there by hand | They show with the right names and covers, and still do after an update |
| **9b** | The player: the whole play order, the next track made ready early, lock screen and covers | The playback test is passed again by nplay, and two tracks of one album follow on without a gap that can be heard |
| **9c** | Discography, stars, tracklists and playlists: loaded from a file, and saved to one | A file from the Mac loads there, and what was changed on the phone comes back |
| **9d** | Sync over Wi-Fi with the Mac | A release is added, played and removed, and stars go both ways |

9b can be built beside 9a. 9d has never been tried from a Mac, with any phone. **macOS
asks whether nplay may reach devices on the home network**, and nplay there doesn't yet
say what it wants that for, which Apple asks of an app. A firewall on the Mac may ask as
well, so a first try that finds nothing may only be waiting for an answer. The iPhone
needs no such permission, as it waits and the computer connects.

### Rules

- **The rules of step 8 hold**, above all that removing only ever removes the phone's copy.
- **The iPhone holds Bob's discography**, as it syncs with the Mac.
- **Nothing changes on Android or Linux.** Whatever both phones share is tried on Android
  again before a release.
- **One version number** for all of them, as now.

### To decide

- **Which screens?** *Proposed:* the iPhone first. An iPad has the room for more of the
  desktop's layout, and can wait.
- **Who works on what, and when?** 9a touches the same lines as Android. *Proposed:* on a
  branch, brought into `main` a part at a time, while Alice isn't changing them.
- **Videos?** Bob has 27. *Proposed:* only their sound at first, if Android does no more.

## Steps

Steps 1 to 4 are useful on the computers, with or without a phone. All eight are
built, for Android.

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
   | iPhone 13, iOS 27.2 (2027-01-03) | 46:38 | all of it, over six tracks | 16 ms behind |

   OxygenOS was the harder test, as it is known for closing apps to save battery.
   Pause and play work from the lock screen on both. **Up to Android 12 the lock
   screen takes its buttons from the notification**, so each needs an icon: the
   test app had none at first, and showed no button there.
   Play and pause work from Bluetooth headphones too (OxygenOS). Their next and
   previous presses arrive, but a player has to say what they do. Not tried: other
   makes of phone, and headphones with the iPhone.
6. **nplay on the phone, receiving only**: the discography, small covers and a
   few albums. *Built 2027-01-02 for Android, not released.* It is nplay itself,
   with a layout for a narrow screen and Android's own player behind it. The
   discography, stars and tracklists were loaded on a phone from files copied there.
7. **The phone sends back** its stars, tracklists and playlists. *Built 2027-01-02,
   not released.* It saves the same "my listening" file. Tried in an emulator: the
   file was then compared with a copy of a real library, and showed exactly the
   changes made. Step 8 does the same without a file to carry.
8. **Without copying by hand**: a Phone window in nplay on the computer, over the
   cable and the home network. *Built 2027-01-02, nplay 0.18.0 to 0.21.0; the phone
   app is not released.* See above.
9. **nplay on an iPhone.** *Proposed 2027-01-03, nothing built but the playback
   test.* See above.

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

**Answered by steps 6 and 8 (2027-01-02)**

- **The phone is Alice's.** Looking at Bob's from it comes later: see "Two
  discographies".
- **The phone app is nplay itself**, not a smaller one beside it.
- **Small covers are sent with the files**, not fetched from Blossom, which has
  only the published ones.
- **Albums are put on the phone from nplay on the computer**: one at a time, or by a
  playlist, or by a collection made in ndisc.

**Still open**

- **Is the relay wanted later**, for stars while away from home? Then nplay would
  need a key, which it has never had. Phones sign only through the remote signer,
  which never gives the key out, and the tracklist design needs a secret that every
  device can have. A secret from pairing might serve.
- **Can the clocks be trusted?** "The latest change wins" depends on each
  device's clock. For a star the worst case is one click. Tracklists and
  playlists don't use clocks (nplay 0.16.0).

## Keeping this up to date

Change a row in "Where it stands" when a step is built, and move an answered
question into the text with its date. When a decision changes direction, add a
note under `history/portability/`.
