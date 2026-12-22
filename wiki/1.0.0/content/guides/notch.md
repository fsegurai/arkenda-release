---
label: "The activity island"
description: "The activity island is a small dark pill at the top centre of Arkenda's window. It shows what Arkenda is doing right now — a sync, a focus timer, an export — what asks for you — a device that wants to pair — and what…"
order: 14
tags: ["desktop","quick-capture","island"]
---

# The activity island

The activity island is a small dark pill at the top centre of Arkenda's window. It shows what Arkenda is
doing right now — a sync, a focus timer, an export — what asks for you — a device that wants to pair —
and what is next today — an event about to start. You act on it without looking for the right pane. When
nothing runs, it is not there. The tasks due today or overdue never open the island: they are a small count
badge beside the search field (see [Next up](#next-up)). Under it opens [quick capture](#quick-capture), a
one-line field that files what you type in your inbox note.

## Where it is

| Where | The island |
| --- | --- |
| The desktop app with Arkenda's title bar | In the bar's centre, in place of the search field. Search stays one click away, as the magnifier beside it, and with its key. |
| The desktop app with the system's title bar, the web, a tablet | At the top edge of the window, centred. |
| A phone | Nothing in the window. On Android, the same activities can show as an ongoing notification: see [On Android: a notification](#on-android-a-notification). |
| Outside Arkenda (the desktop app on Windows, Linux with X11, and KDE Plasma or wlroots with Wayland; off by default) | At the top centre of the screen, over other apps: see [The notch outside the app](#the-notch-outside-the-app-desktop-app). While it is shown, the island in the app is hidden. |

If you hide the search field from the title bar (**Settings ▸ General ▸ Title bar items**), or the bar is too
narrow and folds it, the island moves to the top edge of the window.

## What it shows

When several things run, the most urgent one shows, and **+N** says how many others there are:

1. a **failure** (a sync or a job that went wrong), with its reason;
2. a **recording** (a [voice memo](#voice-memo)), with the time elapsed;
3. a **request** that waits for you (a device asking to pair), and an event that starts within 5 minutes;
4. a **timer** (the focus timer of the Pomodoro plugin), counting down;
5. a **sync** (and the first sync of a vault, with how many notes are done);
6. a **job**: an export, an import, an S3 mirror pass, a git commit, pull, push or backup;
7. **Next up**: today's next event, once it is less than an hour away.

A sync, a mirror pass or a git run that takes less than a second does not show at all. Something that finishes well
shows a check for two seconds, then the island shrinks.

## Opening it

Point at the pill, click or tap it, or reach it with **Tab**: the island opens and lists everything that
runs, each with its buttons:

| Activity | Buttons |
| --- | --- |
| Sync, first sync | **Devices and sync** opens the settings page, where sync is paused or resumed. |
| Focus timer | **Pause** or **Resume**, **+5 min** (the phase ends five minutes later; also "Add 5 minutes" in the timer's own menu), and **Stop** (the timer's reset). |
| Export, import | **Cancel** while it runs; **Dismiss** after a failure (the page in **Settings ▸ Sync & data** says what went wrong). |
| Git (the Git plugin) | Nothing while it runs (git cannot be stopped from Arkenda); after a failure, git's reason, **Details** (the source control panel) and **Dismiss**. |
| S3 mirror | **Details** opens **Settings ▸ Sync & data ▸ Storage**. |
| Pairing request | **Accept** (the codes match), **Decline**, **Codes differ** (the same as in **Settings ▸ Sync & data ▸ Devices**), and **Review** (**Settings ▸ Sync & data ▸ Devices**). |
| Next up | Each event and task of its list opens its note (a task at its line); **Today** opens Today. |
| Voice memo | **Stop** (files it) and **Discard**; after a failed save, **Retry** and **Discard**. |

**Escape**, or moving the pointer away, closes it.

An export or an import started in **Settings ▸ Sync & data** keeps going when you leave the page: it stays in the island
with its progress and **Cancel**, and the page shows it again when you come back. An import asks you to review what it
adds once it has read the file, wherever you are; moving to another page closes that question without importing.

## Next up

With **Todos** or **Calendar** on (both are by default; their switches are in **Settings ▸ Workspace**), the island tells you
what is next today, from the same events and tasks as **Today**:

- **Next event in 12 min** in the island once today's next event (one with a time; all-day events stay on
  Today) is less than an hour away. Within 5 minutes it moves ahead of a running focus timer. It is the only
  thing of Next up that opens the island.
- The open tasks due today or overdue are a small **count badge** (☐ 3), never the island: in the desktop
  app's title bar right after the search field (the search field stays a search field); where the island sits
  at the top edge of the window (the web, a tablet, a hidden or folded search field), beside where the island
  shows. It has no badge on a phone. Its name for a screen reader is "Tasks due: 3"; it shows a count only.

The island's event shows only when nothing else runs, and the island counts it among the others when something
does. Open it, or click the badge (or reach it with **Tab** and press **Enter**), for the same list: today's
next events with their times, then the overdue tasks and today's, each opening its note. With both turned
off, neither is there, and none of their code loads.

## Incoming requests

When a device asks to pair with this one over the network (the desktop app, **Visible on this network**), the
island shows **Pairing request** with a dot, ahead of a timer, wherever you are. Open it to see the device's name,
on a line of its own, and the 6-digit code, large and apart from any text, so a device's name cannot pass for
it: accept only if the other device shows the same code, or choose **Codes differ**. The request is the same one
**Settings ▸ Sync & data ▸ Devices** shows; answering it in either place answers both. A button answers only the request it
is shown with: if that request was withdrawn or another one came in the meantime, the click does nothing.

There is nothing to accept for shared notes (you join a share by entering its code on your device), and sync
never stops on a conflict that needs you (devices merge their changes; a note changed on disk asks in its own
editor), so neither shows here.

## Quick capture

Jot a line without opening a note. Quick capture opens a one-line field at the top centre, under the island:

- **Its key**, once you set one: **Settings ▸ Workspace ▸ Keyboard shortcuts ▸ App ▸ Quick capture** has none until you choose it, and
  offers **Use Ctrl+Shift+Space** (**Use Ctrl+Alt+Space** on Windows, **⇧⌘Space** on a Mac); any other key works too, checked against the other
  shortcuts like every key there. Some systems keep `Ctrl+Space`-like keys for switching the input method: pick
  another one if nothing opens.
- **The command palette**: **Quick capture** (it shows your key, when it has one). On a phone, which has no keys and
  no island, this is the way in, and the field opens at the top of the screen.

Type the line and press **Enter**: it is added at the end of your **inbox note**, the same note Today's quick add
writes to (named "Inbox" unless you chose another on Todos, this device only; it is created with your line when it
does not exist yet). A line is added as a list item (`- your line`); a line you write as a list item or a task
(`- [ ] call the venue`) is kept as you wrote it, so a task shows in Todos and Today. Nothing else in the note
changes. The island then shows **✓ Captured** for two seconds (a phone shows a short message at the bottom), and
the keyboard goes back to where it was.

**Escape**, the **×** button or **Enter** on an empty line close the field and write nothing. Clicking elsewhere
closes an empty field; a line you typed stays until you press Enter or Escape. If saving fails, the field stays open
with your line and says so.

### Voice memo

Say it instead of typing it. Quick capture's **microphone** button, or **Voice memo** in the command palette, records
from your microphone inside Arkenda (the browser or the system asks you to allow the microphone the first time):

- While it records, quick capture shows a red dot, the time elapsed, **Stop and save** and **Discard**, and so does the
  island (**Voice memo 0:12**), wherever you go in the app. **Escape** or **×** close the field; the recording goes on
  in the island. On a phone-sized window, which has no island, the field stays open until you stop or discard.
- **Stop and save** stores the recording with your other media (the media library lists it, the same recording is
  never stored twice) and adds one line at the end of your inbox note, `- ![Voice memo 14:32](attachments/…)`, which
  plays in the preview. The island shows **✓ Captured**.
- **Discard** writes nothing. If saving fails, the recording stays in memory with **Retry** and **Discard** in the
  field and in the island; it is never dropped without telling you.
- A memo stops by itself after **30 minutes**, or at 499 MB (just under the largest audio file that syncs to your
  other devices), and is saved. If the microphone is unplugged, what was recorded so far is saved.
- The microphone is released as soon as the recording stops, is discarded or fails, and when you leave or close the
  page (a recording that has not been saved then is lost).
- If the microphone is refused, missing or used by another app, the field says so.

Where it works: the web (a browser with `MediaRecorder`) and the desktop app on Linux and Windows. In the desktop app,
Arkenda allows its own microphone request only right after you click to record, from its own pages; it never grants
the camera, and screen capture only to the screen recording below. When a recording ends, the desktop webview forgets the grant (Linux), and Windows never
saves it, so a later request from the page is asked again and refused. While a recording runs, the page already holds
the microphone. Not yet on the phone app. Recordings are WebM (Opus) where the browser can
make them (Chromium, the Linux desktop app), else MP4.

### Screenshot (desktop app)

Capture the screen into a note. Quick capture's **camera** button, or **Screenshot** in the command palette, takes a
screenshot of the whole screen (every monitor):

- **Linux with Wayland**: the system's own screenshot window opens and asks you every time (the desktop portal); it
  may also let you pick a window or an area there. Closing it takes nothing and says nothing.
- **Linux with X11** and **Windows**: Arkenda's window steps aside for a moment while the screen is read, then comes
  back.

The screenshot then opens over the whole window, where you choose what to keep:

- **Drag** to select a region, or use the keyboard: the first **arrow key** selects the middle of the screen, the
  arrow keys move the region, **Shift**+arrows resize it, and with **Alt** they move one pixel at a time. **Tab**
  stays inside the overlay.
- **Enter** or **Save region** keeps the region (Enter keeps the whole screen when nothing is selected), **Whole
  screen** keeps all of it, and **Escape** or **Cancel** keep nothing: nothing is stored.

What you keep is stored with your other media as a PNG (the media library lists it, the same picture is never stored
twice) and one line is added at the end of your inbox note, `- ![Screenshot 14:32](attachments/…)`; the island shows
**✓ Captured**. With a note open and its editor focused, **Screenshot into this note** in the command palette puts the
picture at the cursor instead, as an inserted file does (if that note was closed meanwhile, the inbox note gets it).
If saving fails, the picture stays in memory with **Retry** and **Discard** in the island; it is never dropped without
telling you, and a new screenshot waits until you choose.

If the system offers no way to capture the screen (no portal, no X server), refuses it, or the screen is larger than
64 megapixels, a message says so. Screenshots are offered in the desktop app on Linux and Windows only: not on the
web, the phone or (on hold) macOS. Arkenda reads only the file the portal answered for this screenshot, and deletes it
afterwards only when the portal saved it in the temporary folder; a copy your system keeps in your pictures stays.

### Screen recording (desktop app)

Turn on **Settings ▸ Workspace ▸ Capture ▸ Screen recording** (this device only, off by default). Quick capture then has a
**screen** button, and the command palette **Record screen** (and, on Linux, **Record screen with system sound**).
The same card says where recordings go and, on Linux, has **Record system
sound** (this device only, off by default): with it on, **Record screen** and the screen button record the sound too;
**Record screen with system sound** always does, whatever the setting says. The same card has **Countdown** (**Off**,
**3 s** or **5 s**; 3 s by default) and **Preview before saving** (on by default), also per device.

- The system asks which screen or window to share, every time (on Linux the desktop portal's window; on Windows the
  webview's own). Closing it records nothing and says so. While it is open the island shows **Screen · Choose what to
  record…** with **Cancel**, which drops the request and saves nothing.
- Once you have picked, the island counts down (**Recording in 3**, 2, 1) with **Cancel**. It is the island, not a
  number over Arkenda's window, so it also shows on the system notch when that is on: you see it while another app is
  in front, where you are about to record. **Esc** (while Arkenda has the focus) or **Cancel** stops it and saves
  nothing. Nothing is recorded during the countdown: the first frame of the video is the first one after it. A screen
  reader hears "Recording in 3" and then "Recording". With **Countdown** set to **Off** it records at once. With
  Motion Off the number still changes; only the dot stops pulsing.
- While it records, the island shows a red dot, the time elapsed and the size so far (**Screen · 12.4 MB**), with
  **Pause**, **Stop** and **Discard**, wherever you go in the app. Stopping the share from the system (its own **Stop
  sharing**) stops the recording too, and saves it.
- **Pause** keeps nothing until **Resume**: the dot turns amber and the island says **Paused** with the time recorded
  and the size, and **Resume**, **Stop** and **Discard**. The video jumps straight from before the pause to after it,
  with no gap or frozen picture. The elapsed time and the 30-minute limit count recorded time only. On Linux the app's
  recorder drops what the pause skips and closes the gap in the file; on Windows the page's recorder pauses. There is no
  keyboard shortcut for it.
- **Stop** opens a **preview** (when **Preview before saving** is on) that plays the video from the recording itself, with
  its length, size and format, before anything is stored. **Save to Inbox** stores it, **Save and open the note** also
  opens the inbox note, and **Discard** asks "Discard this recording?" once. **Esc** or closing the preview saves it to
  the Inbox, so a recording is never lost by accident. With the preview off, **Stop** stores it at once.
- Saving stores the recording with your other media (the media library lists it) and adds one line at the end of
  your inbox note, `- ![Screen recording 14:32](attachments/…)`, which plays in the preview. The island shows
  **✓ Captured**. **Discard** writes nothing. If saving fails, the recording stays in memory with **Retry** and
  **Discard** in the island.
- A recording stops by itself after **30 minutes** of recorded time, or at 492 MB (8 MB under the largest video that syncs to your other
  devices), and is saved. It is a WebM (VP8) of at most 1920 pixels on its longer side and 30 frames a second, at about
  15 MB a minute.
- The screen is released as soon as the recording stops, is discarded or fails, and when you leave or close the page
  (a recording that has not been saved then is lost).
- If the screen is refused, the share is cancelled, or the system cannot capture the screen, a message says which.
- On Linux, if you resize the shared window or move it to another monitor while it records, the picture stays the size
  the file started with (it is scaled, with black bars when the shape changed); the recording does not stop.
- If Arkenda crashes (or the computer loses power) while it records on Linux, the unfinished file stays in the app's
  cache folder until the next start, which deletes it; it is never added to your media, so what was recorded is lost.
- If OBS Studio is recording, or you start OBS while the screen recording runs, Arkenda asks "Another recording is
  running. Start this one too?" before the second one starts.
- **Record screen with system sound** (Linux) also records what your computer plays, as an Opus track in the same
  file. It needs PipeWire's PulseAudio layer (`pipewire-pulse`, present on most desktops); without it the picture is
  still recorded and a message says the sound was not.

How it records: on **Linux**, Arkenda records the screen itself, outside the page. It asks the desktop's ScreenCast
portal for the screen or window you pick and encodes it with GStreamer into a WebM in the app's cache folder, which
is copied into your media when you stop, then deleted (also when you discard, when the window closes or when the app
quits). It needs GStreamer's PipeWire plugin (`gst-plugin-pipewire` on Arch, `gstreamer1.0-pipewire` on Debian and Ubuntu; the
AppImage carries it); without it a message names what is missing. A hidden or minimized window does not slow it
down. On **Windows**, the page draws each frame of the shared screen onto a hidden canvas and records the canvas;
drawing costs some CPU, and the frame rate may drop while Arkenda's window is hidden or minimized.

Arkenda allows its own screen request only within 2 minutes of your click (the time you may spend in the system's
window), once, from its own pages: on Linux the click arms the native recorder, on Windows WebView2's
`ScreenCaptureStarting` event (written against its sources, not yet run on Windows). Any other screen request is
refused. Offered in the desktop app on Linux and Windows only: not on the web, the phone (Android would need a native
screen capture plugin) or (on hold) macOS.

### From any app (desktop app)

**Quick capture from any app** (**Settings ▸ Workspace ▸ Keyboard shortcuts**, this device only) is on by default, but quick
capture has no key until you give it one. Give it a key and the key also works while another app has the focus. It brings Arkenda's main window forward and
opens quick capture there. The key is registered with the system only while both are on, and released as soon as
either goes off, the main window reloads or closes, or Arkenda quits.

Arkenda gives the key to the system in one of three ways, chosen once per launch:

- **A key grab** on Windows and on X11: the system hands the key to Arkenda wherever the focus is.
- **The desktop's shortcut portal** on a Wayland desktop that offers it (KDE Plasma, GNOME): the desktop shows its
  own dialog to confirm the key and may bind another one. If Arkenda has the key already, a changed key asks the
  desktop to open its shortcut settings (where the portal can) so you can pick it there. The dialog opens in front
  of Arkenda and names the shortcut in your language.
- **A grab through XWayland** on a Wayland desktop without the portal (a wlroots compositor such as Sway or Hyprland,
  say): the key reaches Arkenda only while an X11 app has the focus. That is a limit of those desktops, not of the
  key: from a Wayland-native app it does nothing there.

**Settings ▸ Workspace ▸ Keyboard shortcuts** says under quick capture's row which one is in use and what it did:

- the key works from other apps;
- your desktop is waiting for you to confirm it in its dialog;
- your desktop bound another key than yours (the row shows which; change it in the desktop's shortcut settings);
- your desktop has no key bound to it;
- the key only works while an X11 app has the focus (the XWayland grab);
- the key cannot work from other apps: it has no `Ctrl`, `⌘` or `Alt` (a function key is the exception), the
  desktop's portal has no name for it, or another app or the system already holds it (try another one).

The row also warns, without refusing, about a key with only the `Super` key (the desktop often keeps those for
itself) and, on Windows, about any `Win` combination, since Windows keeps most of them. Windows suggests
`Ctrl+Alt+Space` and the other systems `Ctrl+Shift+Space`, which some input-method setups use to switch language.

On Wayland GNOME may refuse to bring a window forward that no one asked for. Arkenda hands it the press's activation
token so the window rises; if it still does not, GNOME shows its own "Arkenda is ready" notice. A press while the
vault is still opening waits for it (up to 10 seconds) and then opens quick capture; a vault that did not open says
"Open your vault to capture".

## The notch outside the app (desktop app)

Turn on **Settings ▸ General ▸ Activity notch outside the app** (this device only, off by default; its switch is at the end of the page) to see the
island while another app has the focus: a small dark pill at the top centre of the screen Arkenda's main window is
on, a few pixels below its top edge (below a top panel on Linux).

- It shows the same thing as the island in the app (the most urgent activity and **+N** for the others) and is not
  there while nothing runs. **While it is shown, the island inside Arkenda hides** (the top-edge pill and the one in
  the title bar), so the same activity is not drawn twice; the search field stays whole. It comes back as soon as the
  notch is not shown: when it is off, when the notch could not be made (GNOME with Wayland), when a
  full-screen app hides it, or when it closed. A screen reader still hears the activity: the name of the most urgent
  one is announced politely when it changes, and **Tab** reaches the hidden pill, which shows itself while it has the
  focus and opens the same list as always.
- **Point at it** and rest a moment (about a third of a second): it opens with the same list and buttons as the
  island in the app, and **Quick capture**, which brings Arkenda's main window forward and opens
  [quick capture](#quick-capture) there. Move the pointer away and it closes. A line of a list (an event, a task)
  opens its note in the main window, which comes forward; the other buttons (Pause, Stop, Cancel…) act without
  bringing it forward. Its list does not repeat the activity the pill already names: that activity's row only adds
  what the pill lacks (the other device, its reason, a code, an end time, its buttons).
- **Clicks go through it** while it is closed: the app under it gets them. It never takes the keyboard.
- **While you drag a window** it gets out of the way (Windows 11 opens its Snap layouts bar at the same place) and
  comes back when you let go. On Windows this works for every app's windows; on Linux with X11 for Arkenda's own
  only; on Linux with Wayland it stays where it is.
- **While a full-screen window is in front** (a game, a video, a presentation) it is hidden, and shown again when
  that window leaves full screen. Windows asks the system whether a full-screen app is running; Linux with X11 looks
  at whether the active window is full screen. On Linux with Wayland nothing tells Arkenda, so the notch stays where
  the desktop puts it.
- **Which monitor:** by default it follows the main window to another monitor, and moves when monitors are added,
  removed or rearranged. **Settings ▸ General ▸ Advanced ▸ Activity island ▸ Monitor for the activity notch** (shown
  only where the notch exists; this device only) can instead keep it on the **primary monitor**. On Wayland the
  desktop places the notch: it opens on the main window's monitor and stays there until the notch is turned off
  and on again; "primary" there leaves the choice to the desktop.
- **When it cannot be shown** on a Wayland session (no gtk-layer-shell, or a desktop without layer support such as
  GNOME), turning it on says why **once on this device**, not at every start; the switch's description says where
  the notch works, and the island inside Arkenda stays.
- A notch with nothing to show stays hidden; after ten minutes of that it is closed and opens again with the next
  activity (a hidden notch takes no drop, so nothing is lost).
- **Privacy:** closed, it shows no note text, as in the app. A note's title reaches it only while it is open and
  **Hide note titles in the activity island** is off; it then shows, as in the app, only while you point at its line.
  A request's details (a pairing's device name and code) reach it with every update, so opening it does not resize
  it twice; they are drawn only while it is open.
  Where the system allows it (Windows) it is left out of screenshots and screen recordings.
- It closes when you turn it off, and with Arkenda's main window.

**Where it works:** the desktop app on **Windows**, on **Linux with X11**, and on **Linux with Wayland** on **KDE
Plasma** and **wlroots desktops** (Sway, Hyprland, labwc, river…) when the **gtk-layer-shell** package is installed.
A Wayland app cannot place its own window or keep it above the others; those desktops offer a layer for panels and
overlays (`wlr-layer-shell`), which the notch uses. **GNOME** does not offer it, so on GNOME with Wayland nothing is
shown and the island inside Arkenda stays. Not on the web, a phone or (on hold) macOS.

**On Linux with Wayland, install gtk-layer-shell** (the GTK 3 library, version 0.6 or later; Arkenda loads it only
when the notch is turned on, and starts without it):

| Distribution | Command |
| --- | --- |
| Arch, Manjaro, CachyOS | `sudo pacman -S gtk-layer-shell` |
| Debian, Ubuntu | `sudo apt install libgtk-layer-shell0` |
| Fedora | `sudo dnf install gtk-layer-shell` |

Then turn the notch off and on again. If it cannot be shown, turning it on says why: **needs gtk-layer-shell**
(the library is missing), **this desktop doesn't support it** (GNOME, or another compositor without the layer
protocol), or that it could not be shown. On Wayland the notch opens when the pointer rests on it, from the pointer
events the compositor sends it (no app can read the pointer's position there), and only the pill takes clicks while
it is closed.

### The drop shelf

**Drag files onto the notch** (from a file manager or the desktop) to file them without switching to Arkenda. While
the drag is over it, the notch turns into two drop targets:

- **Open note:** the files are added to the note open in Arkenda's main window when you drop them (switching tabs
  while they are saved does not move them): at the cursor when its editor is open (as a drop in the editor would),
  otherwise as the note's last lines. Shown only while a note is open. A note you can only read (a shared note you
  were given to read, or a file Arkenda can no longer write) is never changed: the files go into a new note, and the
  island says so.
- **New note:** a new note holds the files, titled after the first file's name (or **Dropped files**), created
  where quick capture creates the inbox note. Control and text-direction characters are left out of the title, and
  a long name is cut to the 200 characters a title takes.

Images show as images, audio and video as players and any other file as a card, as for any upload, with the same
size limits; a file already in the vault gets another reference to the one stored copy. The island shows
**Dropped files · Saving…**, then **Captured**; if they could not be saved, it keeps them with **Retry** and
**Discard**. The main window is not brought forward. Folders, links and anything that is not a file are ignored.

**When it takes a drop:**

- Only while the notch is shown, that is while something runs (a sync, a timer, a recording…). With nothing
  running the notch is hidden and cannot receive a drop.
- **Windows and Linux with X11:** closed, the notch lets the pointer through, so hold the dragged files on the pill
  for about a third of a second: it opens, and the next move of the pointer reaches it (the drop targets then show).
- **Linux with Wayland** (KDE, wlroots): the pill takes the drag at once.
- Drop on one of the two targets: a drop beside them does nothing. The files are read within a minute of the drop
  (they must still be the same files); after that, drop them again.
- On Wayland, holding the dragged files still over the notch for more than a second and a half hides the targets
  until the pointer moves again (Arkenda cannot see the pointer there, so it ends a drag it no longer hears from).

**What it can do:** it is a second, small window that loads only the island (no editor, no vault, no sync). It gets
its own permissions, which let it receive the activities, report its size, send a click on one of them back to the
main window, and ask for quick capture; nothing else: no files, no vault, no keys, no network. Files dropped on it
never reach its page: Arkenda keeps them for the main window, which reads and stores them as it does its own drops. A click runs only if
the activity it was shown with is still the same one (as in the app).

## On Android: a notification

Turn on **Settings ▸ General ▸ Activity notification** (the Android app, this device only, off by default) to see what Arkenda is doing while you
use other apps, as one ongoing notification.

- The first time you turn it on, Android 13 and later ask whether Arkenda may post notifications. Arkenda asks
  once: if you refuse, one note says so and points at the **Activity notification** row, and you can allow
  notifications for Arkenda later (the notification then shows without turning the switch off and on).
- **The row tells you where it stands.** Under the switch, a line says **Notifications are allowed**, or
  **Android is blocking Arkenda's notifications** (red), or, on Android 16, **Live Updates are off for Arkenda**
  (amber: the notification shows, but not the status-bar chip). When something is blocked or off, **Open
  notification settings** goes straight to Arkenda's page in Android's settings. The line is read again when you
  come back to Arkenda from there.
- It shows the most urgent activity, ranked as the island ranks them: a focus timer counting down, a recording
  counting up, an export or another job with its progress bar, a sync, a request. Nothing is there while nothing
  runs; it goes away when the last activity ends and when you turn the switch off.
- **Several activities at once:** collapsed, the notification shows the top one and **and 2 more**. Expanded, it
  lists every running activity, one line each (its kind and value), up to five. The buttons are always those of the
  top activity; tap the notification to open Arkenda and reach the others.
- On **Android 12 and later**, up to **two buttons** act on it without opening Arkenda: **Pause** or **Resume**,
  **Stop**, **Discard**, **Cancel**, each with its own small icon. On the lock screen, a button asks you to unlock
  first. A button runs only if it belongs to the activity the notification shows (a newer one under the same name
  is left alone). Buttons that need Arkenda on screen (Accept a pairing, Review, Details) are not there: **tap the
  notification** to open Arkenda. **Below Android 12** there are no buttons at all, because Android cannot make
  them ask to unlock first there: tap the notification to open Arkenda instead.
- **If Arkenda is swiped away or killed**, Android may leave the notification until Arkenda opens again, because
  Arkenda has no background service to keep it right. Pressing one of its buttons then removes it and shows a short
  message ("Arkenda was closed, so this activity already ended"); the next start removes it too. A recording in
  progress is kept by Arkenda's own recovery rules, not by the notification.
- **On Android 16** it asks to be shown as a **Live Update**: a chip in the status bar with the time or the
  percent. Android decides whether it shows (it can be turned off per app in the system settings; the row says
  when it is).
- **On the lock screen** you choose, in the row: **The activity, without titles** (the default: its kind and time,
  and its buttons once you unlock), **Only that Arkenda is busy** ("Arkenda: 2 activities", no buttons), or
  **Nothing**. If your phone is set to show all notification content on the lock screen, Android shows the full
  notification whatever you choose between the first two.
- It is updated at most once a second (Android limits how often an app updates a notification); the timer's
  and the recording's time are drawn by Android itself.
- **Screen readers** hear the notification in words ("Voice memo, recording") rather than the bare digits.
- **Privacy:** it never shows a note's title (not even the note a focus timer is for), whatever **Hide note
  titles in the activity island** says, because a lock screen that shows all notification content would show it
  too. It never shows a pairing's device name or code either: only the activity's name ("Focus", "Export"), its
  time or progress, and its value, in any of the three lock-screen choices.

The notification is drawn by Arkenda's own Android plugin; the look is the system's. Only the most urgent activity shows: with two at once (a
recording and an export), the second is counted as **+1** and you reach it in the app's own island. Not on iOS (on hold).

## Privacy

The closed island never shows the text of a note: only names, counts, times and percentages ("Next event
in 12 min", "Pairing request"); the tasks-due badge shows a count only. The open island shows a note's title (the note a focus timer is for,
an event's) or a task's text only while you point at its line. To never
show titles, turn on **Settings ▸ General ▸ Privacy ▸ Hide note titles in the activity island** (this
device only). The [Android notification](#on-android-a-notification) never shows titles,
whatever this switch says.

## For plugins

An in-process plugin shows its own activity with `ctx.activities.publish` (plugin API 1.2): a `timer` or a
`job`, with up to three buttons that call the plugin's own flows. Sandboxed plugins do not get it. See
`PluginLiveActivity` in [the plugin API](../api/api.md).
