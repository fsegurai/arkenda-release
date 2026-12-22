---
label: "Sync between your devices"
description: "Arkenda syncs a vault between the devices you paired, with no account and no server of ours in the middle. Turn it on in Settings ▸ Sync & devices ▸ Overview (its guided setup names this device, turns sync on and…"
order: 5
tags: ["sync","devices","privacy"]
---

# Sync between your devices

Arkenda syncs a vault between the devices you paired, with no account and no server of ours in the middle. Turn
it on in **Settings ▸ Sync & devices ▸ Overview** (its guided setup names this device, turns sync on and leads to
pairing), pair the other device with a code, and from then on the devices find each other
on their own. This page says how they reach each other and what each path can see.

## Settings ▸ Sync & devices

- **Overview:** the status card (**Sync off · no devices paired**, or **Syncing with 2 devices · last synced 2 min
  ago**), the devices connected now with the path each one uses, and the Sync switch. While nothing is paired, a
  guided setup: name this device, turn on sync, pair a device. Then every sync source (devices, an external folder,
  the cloud mirror) with its state and actions, and **What syncs where** (the vault, with statuses and snippets;
  appearance and shortcuts when **Same look on every device** is on; what stays on this device: experiments,
  profiles, layout and the window).
- **Devices:** this device (name, ID, where its keys are kept), the paired devices with their paths and a
  **Health** panel each, and pairing (a code, a QR code with its steps, devices nearby on the network, incoming
  requests).
- **Connection:** what this device keeps (partial sync), what is shared with you, the local network, connections
  over the internet, media on mobile data, live presence, and Advanced (relays, STUN, the short code lookup server).
- **Cloud mirror** (the apps): the S3 bucket, its encryption and recovery code, and media offload and removal.
- Before sync is on, each page still shows its sections, says why they are inactive and offers **Turn on sync**.
- Old links still land on the right page: `/settings/devices#lan` opens Connection, `/settings/storage#bucket` opens
  Cloud mirror.

## What a sync brings, and what came of it

When a device connects, the Overview's status card shows what it brings to this device, and the device's row on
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

The status bar, the sync dot (phone and tablet), the title bar and the Overview say the same thing, in one of four
states:

| State | What it means | What you can do |
| --- | --- | --- |
| **Up to date** (or **2 devices connected**) | Nothing is waiting to be exchanged. | — |
| **Syncing · 12 left** | A sync runs; the number is what is still to arrive or leave, notes and attachments. | — |
| **Offline · will sync when connected** | Devices are paired but none is connected now. Your changes are kept and sent at the next connection. | **Retry now** dials every path at once. |
| **Needs your attention** | Sync stopped with an error; the panel says which, in plain words. | **Retry now** when a new try can help, else **Check devices**. |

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

1. On the other device, open **Settings ▸ Sync & devices ▸ Devices** and choose **Enter or scan a code**.
2. Scan this QR code with it, or paste the code there.
3. Over the internet only: paste the answer code the other device shows, then choose **Connect**. (On the same
   Wi-Fi there is no answer code.)
4. Check that both screens show the same six digits, then confirm.

The device that enters the code shows the same steps from its side: **Show pairing code** on a paired device, scan
or paste it and **Continue**, hand back the answer code if one appears, then compare the six digits.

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
  **Settings ▸ Sync & devices ▸ Connection ▸ Advanced ▸ Short code lookup server** (an `https://` address of an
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

## A device's health

**Health**, next to each paired device on the Devices page, opens what this device knows about it:

- **Last sync:** connected now, or when it was last seen.
- **Path:** the one the connection uses now, or **Not connected**.
- **Every way to reach it** (the same network, direct, an internet relay, your signaling relay, your mirror), each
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
| **WebRTC through your signaling relay** | Only when you added a relay of your own (Settings ▸ Sync & devices ▸ Connection ▸ Advanced). | The apps and the browser. |
| **Your S3 mirror, store-and-forward** | When you set up a mirror and the other device is offline; see [The mirror](#the-s3-mirror). | The apps. |

- The apps try the same network first, iroh 3 s later, and your signaling relay 10 s after that, only for a
  device iroh may not reach. A browser has only the signaling relay (or a code), so it starts there.
- When a path fails, the device tries again after a random wait that grows up to 30 s, and starts over at once
  after a success, when the network comes back, when the device wakes or when the app comes to the front.
  On a phone with a low battery it waits longer.
- Settings ▸ Sync & devices ▸ Devices shows the path each device is on, such as **Connected · on this network** or
  **through an internet relay**; the Overview lists the devices connected now with theirs.
- A change that was half sent when the network dropped carries on from where it stopped: a note's text is merged,
  never sent twice, and a large file resumes from its last piece.

## Relays

- **iroh's relays are public, and on by default.** They are run by n0, the makers of iroh, and the apps use them
  only when two devices can't connect directly. A relay passes on encrypted traffic; it can't read it.
- **Router port mapping** (Settings ▸ Sync & devices ▸ Connection ▸ Connections over the internet) lets this device ask your router to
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

The mirror lives in **Settings ▸ Sync & data ▸ Cloud mirror** (the apps, for a folder vault). Fill in where the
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
now and then one every 5 minutes. It is the "S3 mirror" experiment, off until you turn it on; a pause in Settings ▸
Sync & devices stops it for that vault.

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

**LocalSend** (Settings ▸ Sync & data, the desktop app and Android; off until you turn it on) exchanges notes, files and texts with the
[LocalSend](https://localsend.org) apps on the same network: phones, tablets and computers that run LocalSend, yours
or someone else's. It is not sync: nothing of your vault goes out unless you send it, and nothing comes in unless you
accept it.

- **While it is on**, Arkenda announces this device on your local network and listens on a port (53317, or another
  free one) for transfers. Turn it off and the port closes. On Android 17 it first asks for the local network
  permission.
- **Receiving:** every transfer asks first, with the sender's name, its device, how many items and their size.
  **Accept** asks where they go, as a share does (your Inbox, a new note, or the end of a note you pick): a text as
  a new item or its lines, each file stored like any attachment
  (its type is read from its bytes, and it keeps to the attachment size limits) on a line of its own. **Decline**,
  Escape or 60 seconds without an answer refuse it. At most 20 items come at once; one larger than it said, or than
  the limits, is refused. Files wait outside your vault until they are added, and are deleted then. A big file is
  read from where it waits a piece at a time as it is stored, so it is never held whole in memory; if adding it
  fails, it stays there (it is deleted after a few minutes or when LocalSend stops).
- **A PIN:** the row under LocalSend's switch in Settings ▸ Sync & data (while it is on) and the **LocalSend PIN…** command set,
  change or clear a PIN senders must give before you are asked (4 to 32 characters, kept on this device only; the
  card says whether one is set, never the PIN). Too many wrong PINs from one device are refused for a while.
- **Sending:** **Send with LocalSend…** in a note's **…** menu and the palette sends the note as `<title>.md`; a
  file attached to a note has a **LocalSend** button on its card. Pick a device among those heard on the network
  (**Refresh** looks again). Arkenda only talks to a device it heard, and only to the certificate that device
  announced. When the other device asks for a PIN, Arkenda asks you for it once.
- **Your device's identity:** the certificate other devices pin is made once and kept on this device. If its file is
  damaged, Arkenda makes it again from the same key at the next start (other devices learn the new fingerprint when
  you are next heard); a damaged key makes both again.
- The LocalSend protocol publishes no license; Arkenda implements it from its public description.

## Media on mobile data

**Sync media on Wi-Fi only** (Settings ▸ Sync & devices ▸ Connection ▸ Media on mobile data) is a switch per device:

- **On:** audio and video travel only on Wi-Fi. On mobile data, or on a network the device can't name, they wait,
  and they leave as soon as the device is on Wi-Fi again.
- **Off:** they also use mobile data.
- Images and note text always travel. The switch applies to sync and to the S3 mirror.

## Sync in the background (phones)

**Save battery** (Settings ▸ Sync & devices ▸ Connection ▸ Battery) is a switch on the Android app only, for this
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
  normal files and names. The Overview's sync sources (Settings ▸ Sync & devices) list what this device contacts.
