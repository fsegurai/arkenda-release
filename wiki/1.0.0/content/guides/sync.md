---
label: "Sync between your devices"
description: "Arkenda syncs a vault between the devices you paired, with no account and no server of ours in the middle. Turn it on in Settings ▸ Sync & data (its guided setup names this device, turns sync on and…"
order: 9
tags: ["sync","devices","privacy"]
---

# Sync between your devices

Arkenda syncs a vault between the devices you paired, with no account and no server of ours in the middle. Turn
it on in **Settings ▸ Sync & data** (its **Set up sync** guide names this device, turns sync on and leads to
pairing), pair the other device with a code, and from then on the devices find each other
on their own. This page says how they reach each other and what each path can see.

## Settings ▸ Sync & data

One page holds everything about sync; the longer parts have a page of their own, opened from a row:

- **Sync status:** the status card (**Sync off · no devices paired**, or **Syncing with 2 devices · last synced 2 min
  ago**), the devices connected now with the path each one uses, and the **Sync this vault with my devices** switch.
  While nothing is paired, **Set up sync** guides you: name this device, turn on sync, pair a device.
- **Devices** (a page of its own): **This device** (name, ID, where its keys are kept), **Paired devices**,
  **Pair a device** (a code, a QR code with its steps, devices nearby on the network, incoming requests) and **Shared
  with you**.
- **What syncs where:** the vault (notes, notebooks, tags and attachments, with the statuses and snippets), appearance
  and shortcuts (they follow the vault when **Same look on every device** is on, in Settings ▸ Appearance), and what
  stays on this device: experiments, plugin profiles, the layout and the window.
- **Battery** (the Android app): **Save battery**.
- **Cloud mirror** (the apps) and **Storage**: each opens its own page with **Manage**.
- **LocalSend** (the apps): see [LocalSend](localsend.md).
- **Export** and **Import** of the vault.
- **Advanced**, a fold at the end: **Sync sources** (devices, an external folder, the cloud mirror, with their state
  and actions), **What this browser keeps** (partial sync), **Local network** (the desktop app), **Media on mobile
  data**, **Live presence**, **Connections over the internet** (the apps) and **Advanced** (your own relay and STUN
  servers, the short code lookup server).
- Before sync is on, each section is still shown, says why it is inactive and offers **Turn on sync**.
- Old links still land on the right place: `/settings/devices#lan` opens the Advanced fold.

## What a sync brings, and what came of it

When a device connects, the Sync status card shows what it brings to this device, and the device's row on
Devices shows the same in one line:

- **Before and during:** **Notes: 12 / 40** and **Attachments: 3 / 9**, with **Attachment data: 1.2 MB of 4 MB**,
  a progress bar, and what is arriving now (notes first, then attachments). The activity island shows the same
  numbers while the sync runs. Attachment sizes are known before their transfer starts (this device asks the other
  for them as it asks for the attachments; an older version of the app states each size only as its transfer
  starts). Notes are counted, never sized: a note has no size before it travels.
- **Notes changed: 3** shows next to the notes when the sync also changed notes this device already had: an edit
  made on the other device, or a note created there while both were connected.
- **After:** what was received, and every item that was not, with its reason: a note the other device no longer
  had, an attachment it does not have (it arrives once a device that has it connects), an attachment refused
  because it was damaged, too large or could not be stored, a change refused (outside what this device keeps, or
  from a read-only member), a connection that was lost, or a sync that stopped with an error.

The numbers count **what is missing on this device**, not the size of the other device's vault: the notes the other
device's copy of the vault adds here, and the attachments the notes reference that this device lacks. They come
from the messages a sync already exchanges (plus one short question about the attachments' sizes; no note is read to
count it), and they belong to one connection: a new connection with the device replaces them. The last summary of
each paired device is kept on this device only (never in the vault, never synced), so it shows again after a restart
until the next connection; turning sync off clears them, and removing a device clears its own. A device with nothing
to bring and nothing failed shows no line.

## The sync status

The status bar, the sync dot (phone and tablet) and the title bar show where sync stands, and the panel of the
indicator says what it means. The states you will meet most:

| State | What it means | What you can do |
| --- | --- | --- |
| **Synced** | Nothing is waiting to be exchanged. | — |
| **Syncing · 12 left** | A sync runs; the number is what is still to arrive or leave, notes and attachments. | — |
| **Offline** | Devices are paired but none is connected now. Your changes are kept and sent at the next connection. | **Retry now** dials every path at once. |
| **No device reachable** | Paired devices exist, but none answers. | Open Arkenda on another device, or check that it is online. |
| **Sync paused** | You paused sync (for 1 hour, until tomorrow, or until you resume). Other devices keep syncing with each other. | **Resume now**. |
| **Sync stopped**, **Update needed**, **Removed from sync** | Sync stopped with an error; the panel says which, in plain words. A paired device runs another version, or this device was removed on another device. | **Retry now** when a new try can help, else **Check devices**. |
| **Sync off**, **Sync on · no devices**, **This device only** | Sync is off, nothing is paired yet, or the vault was never synced. | **Turn on sync**, **Pair a device**. |

The panel of the status bar's indicator also names the path the sync runs on (**Sync path: on this network**,
**direct over the internet**, **through an internet relay**, **through the signaling relay**, **with a sync code**
or **through your mirror**), and keeps naming the last one between two syncs.

**A device that goes away leaves the count within seconds.** Connected devices send each other a tiny message when
they have had nothing else to send for 5 s, and a device that hears nothing from the other for 20 s takes it for
gone and closes the connection (it reconnects on its own when the other comes back). On battery or on mobile data
the wait is 60 s and the message goes every 15 s, so a phone's radio can sleep; each device tells the other which
wait it uses. The message is a few bytes and is never sent while a sync is exchanging anything else. A browser tab
in the background tells the other devices at once that it now waits 5 minutes (a hidden tab's timers may run only
once a minute), so it stays connected; when it is shown again it tells them its normal wait at once.

## Pairing a device, step by step

While a pairing code is shown, the Devices page lists the steps, the one to do now in bold:

1. On the other device, open **Settings ▸ Sync & data ▸ Devices** and choose **Pair a device ▸ Scan or paste a code from another device**.
2. Scan this QR code with it, or paste the code there.
3. Over the internet only: paste the answer code the other device shows, then choose **Connect**. (On the same
   Wi-Fi there is no answer code.)
4. On the same Wi-Fi: check that both screens show the same six digits, then confirm. Over the internet there are no
   digits to compare: the code itself carries a one-time secret that both devices must prove.

The device that enters the code shows the same steps from its side: **Show a code on this device** on a paired device, scan
or paste it and **Continue**, hand back the answer code if one appears, then (on the same Wi-Fi) compare the six digits.

### A short code instead of the QR

On the desktop and Android apps, a pairing code also comes with a **short code** of eight letters and digits, like
`K7Q2-9XMP`, shown big beside the QR code and the long code. On the new device (also the desktop or Android app),
open **Pair a device ▸ Scan or paste a code from another device** and type it in the eight boxes. Spaces, dashes and
lowercase are fine; the alphabet has no I, L, O or U, and an O is read as 0, an I or L as 1. Pasting a whole code
into any box fills them all.

- **How it finds the other device.** On the same network the new device looks for the code over the LAN first. If it
  does not find it there, it looks up a small sealed note that the showing device published for this code, which
  names the routes to reach it (a throwaway internet address made for this one code, never the device's own, and
  its LAN addresses), and connects to those. The note is readable only with the code, is cleared when the code ends,
  and lives for 5 minutes at most. By default it is kept on n0's public iroh server; to use your own, set
  **Settings ▸ Sync & data ▸ Advanced ▸ Advanced ▸ Short code lookup server** (an `https://` address of an
  `iroh-dns-server`; empty means n0's).
- **The short code is not a password.** It only finds the showing device. What proves that the right two devices are
  talking is the same as for a LAN pairing: the showing device shows **Allow** or **Deny**, and both screens show the
  same six digits. **Confirm on the new device only if the other device really shows these same six digits.** If the
  other device shows nothing, or different digits, choose **Codes differ**: someone else may have answered the
  code. Three denials or mismatches end the code on the showing device.
- **Where it works.** The desktop and Android apps show and take short codes. The web and iOS have no iroh, so
  they show and take the long code and the QR only; typing a short code there says so. An older Arkenda (0.5.x)
  never shows a short code, and the long code and the QR work with every version.
- **When it does not.** *No device is showing this code* means nothing answers to it: a typo, or the code ended; the
  same message appears when the lookup server cannot be reached. *Could not reach the device* means the code was
  found but the device did not answer. With no internet, an Android phone showing a code cannot be found (it does not
  announce itself on the network); a desktop shows a nameless announcement on the LAN and can be found there. In
  every case, use the QR code or the long code.

## A device's connection details

**Connection details**, in the **…** menu of each paired device on the Devices page, opens what this device knows about it:

- **Last sync:** connected now, or when it was last seen.
- **Path:** the one the connection uses now, or **Not connected**.
- **Ways to reach this device** (the same network, direct, an internet relay, your signaling relay, your mirror), each
  **Working**, **Not working**, **Not tried yet** or **Not available**, with the reason in plain words — no relay is
  set up, the device has not shared its address yet, the connection was lost, the two devices run versions that
  cannot sync — and when the next try is. A reason with no words of its own still shows its code: a failure is
  never hidden.
- **Test connection:** with the device connected, it measures a round trip (**Answered in 42 ms · on this
  network**); otherwise it tries every path now and says whether the device could be reached, the reasons staying
  in the list below it.

### Windows Firewall blocks this computer

The first time Arkenda installed from the website (not the Microsoft Store) listens for your devices, Windows
Defender Firewall asks whether to allow it. Closing or cancelling that window blocks Arkenda, and Windows does not
ask again: your other devices then cannot reach this computer, and their health says so. While sync is on, the
Devices page on Windows says **Windows Firewall blocks incoming connections to Arkenda** and offers:

- **Allow in firewall:** Windows asks once for an administrator's permission, then Arkenda removes its own block
  rules and adds one rule, **Arkenda**, that lets it receive connections on every network. If you cancel that
  prompt, nothing changes and you can try again.
- **Open Windows Firewall settings:** Windows' own **Allow an app through Windows Firewall** page, to tick Arkenda
  for **Private** (and **Public**, if you sync on such networks) yourself.

When Windows has no rule for Arkenda on the network you are on (you allowed it on Private networks only and joined a
Public one, for example), the page says **Windows Firewall has no rule that lets your other devices connect to Arkenda
on this network** instead, with the same two choices. Nothing shows when Windows Firewall is off for that network.

The Microsoft Store version needs none of this: its package declares the rules.

## The paths, in order

Each device tries the paths below for each paired device, from the top, and keeps the first one that works.
A session that is running is never dropped for a better path: a better one is taken when the current one fails,
or at the next session.

| Path | When it works | Where |
| --- | --- | --- |
| **Same network (LAN)** | Both devices on the same Wi-Fi or wired network. | The apps (desktop, Android). A browser can't use it. |
| **iroh, direct** | Over the internet, when the two networks let a direct connection through (hole punching). | The apps. |
| **iroh, through a relay** | Over the internet, when no direct connection gets through; see [Relays](#relays). | The apps. |
| **WebRTC through your signaling relay** | Only when you added a relay of your own (Settings ▸ Sync & data ▸ Advanced ▸ Advanced). | The apps and the browser. |
| **Your S3 mirror, store-and-forward** | When you set up a mirror and the other device is offline; see [The mirror](#the-s3-mirror). | The apps. |

- The apps try the same network first, iroh 3 s later, and your signaling relay 10 s after that, only for a
  device iroh may not reach. A browser has only the signaling relay (or a code), so it starts there.
- When a path fails, the device tries again after a random wait that grows up to 30 s, and starts over at once
  after a success, when the network comes back, when the device wakes or when the app comes to the front.
  On a phone with a low battery it waits longer.
- Settings ▸ Sync & data ▸ Devices shows the path each device is on, such as **Connected · on this network** or
  **through an internet relay**; the status card lists the devices connected now with theirs.
- A change that was half sent when the network dropped carries on from where it stopped: a note's text is merged,
  never sent twice, and a large file resumes from its last piece.

## Relays

- **iroh's relays are public, and on by default.** They are run by n0, the makers of iroh, and the apps use them
  only when two devices can't connect directly. A relay passes on encrypted traffic; it can't read it.
- **Router port mapping** (Settings ▸ Sync & data ▸ Advanced ▸ Connections over the internet, with **Allow router port mapping**) lets this device ask your router to
  open one port while sync runs, so more connections are direct. Off: no port is opened, and devices still
  connect, sometimes through a relay. It applies to this device only.
- **The short code lookup server** is optional too: by default a short code's sealed note is published on n0's
  public iroh server (`dns.iroh.link`) only while the code is shown. It sees that a note appeared and was read, and
  the two addresses that did it, but not what the note says.
- **Your own signaling relay** is optional. It only helps two devices find each other; the notes then travel over
  the direct WebRTC connection. The apps reach only the relays built into them.

## Pairing carries the route

Pairing proves the two devices trust each other, and it also hands over each device's iroh address. So two
devices paired once on the same Wi-Fi find each other later on different networks, with no relay of your own and
no new code. The address is only a hint: trust still comes from the pairing and from each session's handshake.

## The S3 mirror

When you set up an S3 mirror (your own bucket), it does two jobs:

- **A backup of your files** for a folder vault.
- **Store-and-forward:** each device also leaves its changes in the bucket, sealed and signed, in a hidden folder
  (`.arkenda-sync/`). A device that was offline reads them when it comes back and merges them, even when the
  device that wrote them is off by then. The log is compacted, so it doesn't grow without bound.

**Notes travel by one channel.** While sync runs, notes reach your other devices only through sync (live, or the
store-and-forward log); the file mirror then only backs them up and never pulls a note from the bucket over the
one you have. That keeps a note from arriving twice, with doubled text or a conflict copy.

### Set up a bucket

The mirror lives in **Settings ▸ Sync & data ▸ Cloud mirror** (choose **Manage**; the apps, for a folder vault). Fill in where the
bucket is and an access key that may read and write there, then **Set up the mirror**. The secret access key goes
once to your system's keychain and is never shown again. **Test the connection** tells you whether the bucket
answers and whether the provider enforces safe writes and deletes; if it ignores them (Backblaze B2 does), turn on
the conditional writes option and save.

| Provider | Endpoint | Region | Also |
| --- | --- | --- | --- |
| Amazon S3 | `https://s3.<region>.amazonaws.com` | your bucket's, for example `us-east-1` | A bucket name with dots or capitals needs path-style addresses. |
| Cloudflare R2 | `https://<account>.r2.cloudflarestorage.com` | `auto` | |
| Backblaze B2 | `https://s3.<region>.backblazeb2.com` | the one in the endpoint, for example `us-west-004` | Turn on "The provider ignores conditional writes". |
| Wasabi | `https://s3.<region>.wasabisys.com` | your bucket's, for example `us-east-1` | |
| MinIO (your own server) | `http://192.168.1.10:9000` or an `https` address | any, for example `us-east-1` | Turn on path-style addresses. `http` is accepted only for `localhost` and private-network addresses; link-local and cloud-metadata addresses (169.254.x.x) are always refused. |

Other S3-compatible services work the same way. The endpoint is only `scheme://host[:port]`: the bucket and the
folder in it go in their own fields.

**Turn it on.** Setting up does not start mirroring. **Mirror in the background** (on this device only) runs a pass
now and then one every 5 minutes. It is off until you turn it on (this switch, on the mirror page); pausing the mirror under **Sync sources** (Settings ▸ Sync & data ▸ Advanced) stops it for that vault.

**Encryption.** A new mirror is encrypted unless you turn it off: the bucket then keeps only encrypted objects and
names. Before anything is created, the page shows your **recovery code** and waits until you confirm that you saved
it ("I saved it: set up the mirror"). It is the only copy of the key, so nothing is set up, and no key is made, until
you confirm; closing the page first loses nothing. With encryption off the bucket keeps normal files and names, and
the page says so.

**A new device.** The key travels only as the recovery code; paired devices do not hand it over. On the new device
open the same vault and either set up the mirror with the same bucket and choose **Recovery code**, or, for a
mirror already set up, open **Encryption** and enter the code under **Use the recovery code**. A typo in the code is
refused, and a key you already hold is never replaced.

**The delete guard.** When a pass finds that more than 20% of the files (with at least 10 files) are gone on one
side, it holds the deletes back and says "Held back for safety". Nothing is deleted until you confirm with **Delete
them**; files deleted on this device go to the trash.

**Wi-Fi only (phones).** Turn on **Wi-Fi only** on the Cloud mirror page and passes nobody asked for wait while the
phone reports mobile data or a metered network; the page says "Waiting for Wi-Fi". **Sync now** still runs. If the
phone cannot tell what the network is, the pass runs.

**If the clock is off.** A server refuses requests signed with a clock that is far from its own. The page then
says "This device's clock differs from the server's. Correct the time and try again.", not that the credentials are
wrong.

**What stays in the bucket.** Removing the mirror only forgets it on this device: its settings, the secret access
key and the key. The objects already in the bucket, including the hidden `.arkenda-sync/` folder, are not deleted,
and Arkenda offers no automatic delete. With the recovery code the bucket can be opened again.

## LocalSend

**LocalSend** (Settings ▸ Sync & data, the desktop app and Android; off until you turn it on) exchanges notes, files
and texts with the [LocalSend](https://localsend.org) apps on the same network. It is not sync: nothing of your vault
goes out unless you send it, and nothing comes in unless you accept it. The [LocalSend guide](localsend.md) covers
receiving, sending, the PIN and what it sends where.

## Transfers

**Settings ▸ Sync & data ▸ Transfers** lists the audio, video and other large files this device is moving: uploads to and downloads from your S3 mirror, and files fetched from your other devices. It is a list of what is happening; it doesn't start anything by itself.

- **In progress:** each file with its size and a progress bar. **Pause** holds a mirror upload or download at its next piece and leaves it alone until you press **Resume**. **Cancel** stops a file that is coming from another device, and it isn't asked for again until the next connection. A button appears only where Arkenda can really do it, so a file can show none.
- **Failed:** a file that stopped with an error, with why. **Retry** runs the next mirror pass or asks your devices again. Arkenda also waits longer between tries when a destination keeps failing, so a mirror that is down isn't hammered.
- **Skipped for size:** files that stay where they are because they are over a size limit, with the reason ("Larger than this device's limit" or "Larger than the other device's limit") and a link to **Media size limits**.
- **Finished:** what moved lately; **Clear finished** empties it.

While files move, the activity island shows a **Transfers** entry with their combined progress; it opens this list. The list stays on this device (it never syncs and never enters your vault or the mirror), keeps the last week, and shows a transfer that was running when Arkenda closed as failed.

**A large upload to your S3 mirror continues after a restart.** Arkenda keeps, on this device only, the multipart upload it started, the parts already stored and the few encrypted bytes that straddle the last part (never a key). The next pass asks the bucket which parts it holds, checks that they are the ones Arkenda sent, and sends only the rest, so a 20 GiB video closed at 90 % does not start over. If the bucket no longer knows the upload, its parts differ, or the file changed in between, that file simply uploads again from the start. Pausing a transfer keeps its parts too. Uploads that a crashed run left in the bucket for over a week are cleaned up on a later pass. Where a mirror cannot resume (a provider that needs the emulated conditional writes), a restart still sends the file again.

## Media size limits

**Settings ▸ Sync & data ▸ Media size limits** sets, per device, how large a file of audio, video or any other type may be. Images keep their own limits (10 MB synced, 50 MB kept).

- **Largest file this device keeps:** 2 GiB (the default), 4, 8 or 16 GiB. A larger file is refused when you add it. Lowering the limit never removes a file you already keep.
- **Largest file this device syncs:** 100 MiB, 500 MiB (the default), 1, 2, 4, 8 or 16 GiB. A file over it stays on the device that holds it. A device never syncs more than it keeps.
- **A file syncs only when it fits both devices' limits.** Each device tells the other its sync limit when they connect, so a file over either one is never sent, and the **Skipped for size** list of Transfers says whose limit it was. A device on an older version counts as 500 MiB, which is what it has.
- **Files over 4 GiB** sync between two devices of this version, up to 16 GiB and within both limits: the devices first agree on the file's list of pieces, checked as a whole, and send nothing until it matches. With a device on an older version, a file of more than 4,096 MiB stays where it is, whatever the limits say.

The choices are not synced: each device has its own.

## Previews of audio and video

The poster of a video and the waveform of a sound travel with the file's entry, even when the file itself does not (it is
very large, or **Sync media on Wi-Fi only** holds it back), so the other device shows a preview of what it has not
fetched yet. They go to the S3 mirror beside the file's entry, encrypted like it. They are small and checked on arrival;
a device on an older version simply does not receive them, and its sync is unchanged.

## Media on mobile data

**Sync media on Wi-Fi only** (Settings ▸ Sync & data ▸ Advanced ▸ Media on mobile data) is a switch per device:

- **On:** audio and video travel only on Wi-Fi. On mobile data, or on a network the device can't name, they wait,
  and they leave as soon as the device is on Wi-Fi again.
- **Off:** they also use mobile data.
- Images and note text always travel. The switch applies to sync and to the S3 mirror.

## Sync in the background (phones)

**Save battery** (Settings ▸ Sync & data ▸ Battery) is a switch on the Android app only, for this
device only, and it is on until you turn it off. Desktop and browsers have no such switch: their sync runs as before.

- **On:** when Arkenda goes to the background, sync pauses: connections to your devices close, nothing is dialed,
  the internet endpoint (its relay connection and router port mapping) and the search for devices on this network
  (and the Wi-Fi lock it needs) stop, and the S3 mirror is no longer checked. Your edits are still saved on the
  phone and wait to be sent; changes not yet uploaded to your mirror are sent once on the way out. When you open
  Arkenda again, everything starts again and a sync runs at once. A pause in the middle of a transfer loses
  nothing and brings nothing twice: what was cut is sent at the next sync, a half-received file is never shown, and
  a large file goes on from where it stopped when you come back within 10 minutes. A pairing code still on screen keeps sync running until the code ends.
- **Off:** sync keeps running in the background for as long as Android lets the app run, which uses more battery.

## What stays end-to-end

- **Everything sync sends** (note changes, files, media, live or through the store-and-forward log) is encrypted on
  the device that sends it and decrypted only on your paired devices. No relay (iroh's or yours) and no bucket can
  read it.
- **The store-and-forward log** is sealed with the vault key and signed by the device that wrote it; a device
  opens frames only from devices it paired and hasn't removed, and skips a frame that was changed.
- **What others see:** a relay sees that two addresses talk, when and how much; your bucket sees file names under
  `.arkenda-sync/` (a vault id, a device id, a sequence number), sizes and times. The backed-up files are
  encrypted only when the mirror is (its **Encrypted** switch, with a recovery code); otherwise the bucket keeps
  normal files and names. The **Sync sources** (Settings ▸ Sync & data ▸ Advanced) list what this device contacts.
