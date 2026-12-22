---
label: "LocalSend"
description: "LocalSend sends notes and files to the LocalSend apps on your network, and receives texts, pictures and files from them. It is off by default; its switch and PIN are in Settings ▸ Sync & data, and every incoming transfer asks you first."
order: 10
tags: ["localsend","sharing","network","devices"]
---

# LocalSend

**LocalSend** exchanges notes, files and texts with the [LocalSend](https://localsend.org) apps on the same
network: phones, tablets and computers that run LocalSend, yours or someone else's. It is not sync: nothing of your
vault goes out unless you send it, and nothing comes in unless you accept it. For syncing your own devices, see
[Sync between your devices](sync.md).

LocalSend works in the **desktop** apps (Linux, Windows, macOS) and on **Android**. The web version does not have
it.

## Turn it on

LocalSend is **off by default**, on every device. Turn it on in **Settings ▸ Sync & data**, with the **LocalSend**
switch. The choice applies to this device only.

While it is on, Arkenda announces this device on your local network and listens on a port (53317, or another free one)
for transfers. Turn it off and the port closes. On Android 17 and later, Arkenda first asks for the local network
permission; if you refused it, allow it in the system settings, then turn LocalSend off and on.

## Receive

Every transfer asks first (**Receive with LocalSend?**), with the sender's name, its device, how many items and their
size. **Accept** asks where they go, as a share does: your Inbox, a new note, or the end of a note you pick.
**Decline**, Escape, or 60 seconds without an answer refuse it.

- A text becomes a new item or its lines; each file is stored like any attachment (its type is read from its bytes,
  and it keeps to the attachment size limits) on a line of its own.
- At most 20 items come at once, with at most 4 GB in all and 2 GB in one file; a text can be 64,000 characters long.
  One larger than it said, or than the limits, is refused.
- Files wait outside your vault until they are added, and are deleted then. A big file is read from where it waits a
  piece at a time as it is stored, so it is never held whole in memory. If adding it fails, it stays there; it is
  deleted after a few minutes or when LocalSend stops.

## Send

- **Send with LocalSend…** in a note's **…** menu, and **Send note with LocalSend…** in the command palette, send
  the note as `<title>.md`.
- A file attached to a note has a **LocalSend** button on its card.

Pick a device among those heard on the network (**Refresh** looks again); open LocalSend on the other device first. A
progress notice shows the items sent, then **Sent with LocalSend.** If the other device declines, is busy, or
refuses, Arkenda says so. When the other device asks for a PIN, Arkenda asks you for it once.

## A PIN

A PIN makes senders prove they know it before you are asked to accept. While LocalSend is on, set it in **Settings ▸
Sync & data** under the switch (**Set PIN…**, **Change PIN…**, **Clear PIN**), or with the **LocalSend PIN…** command
in the command palette. A PIN is 4 to 32 characters, without spaces, and is kept on this device only. The page says
whether one is set, never the PIN itself. After 3 wrong PINs from one device, that device is refused for a minute.

## Security

- Nothing is sent to your vault's other devices, to a server or to the internet: LocalSend talks only on your local
  network.
- Arkenda only sends to a device it heard on the network, and only to the certificate that device announced.
- Your device's certificate is made once and kept on this device. If its file is damaged, Arkenda makes it again from
  the same key at the next start, and other devices learn the new fingerprint when you are next heard.
- While LocalSend is on, a port is open on your local network, so turn it off on networks you do not trust.
- The LocalSend protocol publishes no license; Arkenda implements it from its public description.
