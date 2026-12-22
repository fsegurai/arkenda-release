---
label: "Media"
description: "Pictures, audio, video and other files live in your vault next to your notes. Everything here works on the device: nothing is sent to a service to be read, converted or recognised."
order: 11
tags: ["media","images","audio","video"]
---

# Media

Pictures, audio, video and other files live in your vault next to your notes. Everything here works on the
device: nothing is sent to a service to be read, converted or recognised.

## Adding files

- **Pick, drop or paste** a file into a note (**Attach a file…** in the editor and on the whiteboard takes any
  kind, recognised from its contents): a picture shows in place, audio and video get a player, and any
  other file (a PDF, a zip, a spreadsheet…) becomes a **card**. An upload shows its progress and can be cancelled;
  a file that cannot be added says why.
- **Pasting a picture** copied in another app (a screenshot, an image from a browser or a photo app) adds it to the
  note, on the desktop, the web and Android alike. On Android, Arkenda reads PNG, JPEG, WebP and GIF pictures of up
  to 16 MB from the clipboard.
- **Dropping files from your file manager** works in the desktop app too, onto a note or a whiteboard. On Linux
  the app reads the dropped files itself first, so a large video takes a moment before its upload appears; a file
  larger than this device keeps (2 GiB by default, up to 16 GiB in Settings ▸ Sync & data ▸ Media size limits) is not
  added.
- **Add a folder to the vault** (the desktop app): **Add a folder to the vault…** in the command palette opens the
  system's folder dialog and tells you what the folder holds before anything is stored: how many files, their total
  size and what is left out (hidden files and folders, links, empty files, files over the size limit, anything nested
  more than 8 levels deep; a folder with more than 2,000 files adds the first 2,000). You choose **One new note for the
  folder** (the default: named for the folder, linking every file, grouped under a heading for each subfolder) or, with
  a note open, to add the links to the end of **this note**. The files are then added one at a time, the same way a
  picked file is, so large files stream and the large-files-to-the-mirror setting applies to each one. Progress is in
  Settings ▸ Sync & data ▸ Transfers: **Cancel** on the running file stops the rest and keeps the files already added.
  A file that cannot be added is named in the closing message and the others carry on. Links inside the folder are
  never followed, and Arkenda can read only the files that were listed.
- **On a phone or tablet**, the insert menu also has **Take photo**, **Record video** and **Record audio**, which
  open the device's camera or recorder.
- **A voice memo** is recorded inside Arkenda, from quick capture's microphone button or **Voice memo** in the command
  palette (the web and the desktop app; see [the activity island](notch.md#voice-memo)). It is stored like an upload
  (the library, the trash, sync and playback work the same) and added to your inbox note as a line that plays it. A
  WebM memo shows a video player for now.
- **A screenshot** is taken from quick capture's camera button or **Screenshot** in the command palette (the desktop
  app on Linux and Windows; see [the activity island](notch.md#screenshot-desktop-app)), cropped to a region in Arkenda
  or kept whole, stored as a PNG like an upload, and added to your inbox note as a line that shows it; **Screenshot
  into this note** puts it at the cursor of the open note instead.
- **A screen recording** (off by default: Settings ▸ Workspace ▸ Capture ▸ Screen recording) is recorded inside
  Arkenda from quick capture's screen button or **Record screen** in the command palette (the desktop app on Linux and
  Windows; see [the activity island](notch.md#screen-recording-desktop-app)): VP8 WebM, at most 1920 px
  and 30 frames a second, stopped at 30 minutes or 492 MB so it still syncs. On Linux the app's own shell encodes the
  video (the page does little work); on Windows the page draws each frame onto a canvas, which uses some CPU while it
  records. A short **countdown** (3 s by default; Off or 5 s) runs in the island after you pick what to share, **Pause**
  and **Resume** are in the island while it records, and a **preview** (on by default) plays the recording before it is
  stored (see [the activity island](notch.md#screen-recording-desktop-app)). It is stored like an upload
  and added to your inbox note as a line that plays it. **When to use which:**
  the screen recording is for a quick capture straight into the inbox; for scenes, a microphone or a region of the
  screen, record with OBS Studio (Settings ▸ Workspace ▸ Capture). If one is recording when you start the other,
  Arkenda asks "Another recording is running. Start this one too?" first.
- **Video formats:** MP4, MOV, WebM and MKV (Matroska), found from the file's bytes, never its name. An MKV plays
  in the note where the app's web view can decode it (the Linux desktop app plays most; on Windows and Android it
  depends on the codecs inside); where it can't, the player says it can't be streamed here and offers **Open in
  system player**. On Android, a video or recording in a folder vault streams from the folder as you play and seek, however large it is: only the part you are watching is read, never the whole file. Arkenda 0.1.0 and 0.1.1 don't know MKV: they show such an embed as a broken picture and don't
  fetch its file from your other devices (an S3 mirror copies it as a plain file) until they are updated. An MKV added before this version stays a `.bin` file card.
- **Adding the same file again** inserts a new reference to the copy already stored; it is never stored twice.
- **Image compression on upload** (Settings ▸ Editor): **Balanced** (the default: at most 2560 px on the long
  edge), **High** (1600 px, smaller files) or **Off** (the photo as it is).
- **Location is removed from photos** on upload unless you turn off **Remove location from photos on upload**
  (Settings ▸ Editor, on each device). A compressed photo keeps no metadata at all.

## Cards: Open and Save

A file card shows the name, type and size. **Open** hands the file to an app of your device (a PDF viewer, for
example), and **Save** lets you choose where to put a copy. On the web, Save downloads it.

- A **PDF** card also has **Read** (see below), and on a computer or tablet **Open beside**.
- A **.csv** or **.json** card has **Preview**: a table or a tree, 100 rows at a time.
- A **.zip**, **.tar.gz**, **.tgz** or **.tar** card has **Contents**: the files inside, each with Preview and
  Save. Nothing inside an archive is ever run.

## Galleries, players and photos

- **Two or more pictures** in one paragraph (or on adjacent lines) become a gallery: a grid on a computer or
  tablet, a swipeable strip on a phone. A picture opens the viewer, which steps through its gallery; pinch or
  use the zoom buttons to look closer, and **Copy image** (⧉) puts the picture on the clipboard to paste into
  another app (on a phone too, where there is no right-click menu).
- **Timestamps:** write `[1:23]` (or `[1:02:03]`) in the text and it becomes a link that jumps the nearest player
  above it to that time. Each player has **Copy timestamp**.
- **Long videos in the browser:** a video or an audio file of any size plays and seeks straight from the files
  stored in this browser, a piece at a time, so the page never holds the whole file. The browser's offline worker
  does this wherever it is active; until it takes over (a private window, the first visit), a large MP4 (fragmented
  only) or WebM plays through the page instead, keeping at most about 64 MB buffered ahead of and behind the
  playhead, and a jump back to an earlier moment is fetched again from the stored file. A file kept only in your
  cloud mirror ("in the cloud") plays in the browser only once it is on this device: the browser app has no cloud
  mirror, so it shows "not on this device" until you download the file in the desktop app or sync it here.
- **Capture frame** on a video player saves the current frame as a picture just below the video.
- **Photo details** (in the viewer and the media library) show the date taken, the camera and, when the photo
  still has it, the location.

## Annotating and redacting a picture

**Annotate** (a picture's menu, or ✎ in the viewer) opens an editor with arrows, lines, ellipses, highlights, pen and
highlighter strokes, step markers, text labels, **Redact box**, **Blur region** and **Crop**, with rotate and flip.
Shapes have colours, widths and opacity; the **Objects** and **History** tabs list them and every edit, and undo and
redo work as for any edit. The same editor annotates the current frame of a video.

Choose how to keep the result:

- **Keep editable in the note** keeps the drawing in the note and leaves the picture unchanged. It is not available
  with crop, rotate or flip, which need a new file.
- **Save as copy** stores the edited picture as a new file in the media library.
- **Replace original** makes every note that uses the picture show the edited one. The original moves to the media
  trash, where you can restore it until you empty the trash.

**Redact boxes hide, they do not erase.** A redact box hides what it covers wherever Arkenda shows, prints or exports
the picture, but the original file still contains those pixels. **Save as copy** or **Replace original** makes a new
image without them. **Blur regions** only soften the picture on screen: the original is unchanged, and a reader that
does not know them shows it sharp, so use a redact box to hide something.

## Reading PDFs

**Read** opens a PDF in Arkenda's reader: zoom, a page field and **Bookmarks** (the PDF's own outline). On a
computer or tablet, **Open beside** shows it next to the note. Pages are drawn only as you reach them, so a large
PDF opens quickly. Password-protected PDFs are not supported yet.

Select text, then **Copy link to highlight** (or **Insert link in the note**, when beside a note): the link opens
the reader at that page with the passage marked. **Copy link to page** links to the page. The reader lists the
notes that link to the PDF and their highlights.

## A table of contents

A line with only `[toc]` shows the note's headings as links, and follows every edit. `[toc:2]` lists only the
first two levels. It is in the **/** menu as **Table of contents**. Exports to the web and Print keep it as a
list; the Markdown export keeps `[toc]` as written.

## The media library

**The media library** (**Media** in the desktop sidebar, under **More** on the phone, **Open the media library** in the palette, or Settings ▸ Sync & data ▸ Storage) lists every
stored file with where it is used ("Used in 2 places"). A file's **Used in N places** menu in a note opens the
library at that file, in its folder.

- **Folders.** On the desktop the folder tree is on the left (**Attachments** is the top level, with every file);
  on a tablet or phone, **Folders** opens it as a sheet. Breadcrumbs show where you are, and a folder shows its own
  files with its folders as tiles above them; **Subfolders too** adds the files of the folders inside. **New
  folder**, and a folder's menu (**⋯** next to the breadcrumbs, or right-click a folder): Open, New folder inside,
  Rename…, Move to…, Download as .zip and Remove folder…. See [Media folders](#media-folders).
- **Grid or list.** The list shows each file's folder, size, date and uses. The phone starts with the list.
- **Search** looks in every folder. **Filters:** type, notebook (the files that notes of one notebook use),
  **Unused** (with its total and Select all), **In the trash** and size. **Sort** by newest, name, largest or
  **Most used**.
- **Select files** with their checkboxes (on a phone, **Select** first) for the bulk bar: **Move to…**, **Download**
  (one file as itself, two or more as one `.zip` named after the folder) and **Delete**. On the desktop you can also
  drag files (or the ticked ones) onto a folder in the tree, a folder tile or a breadcrumb (on touch, Move to… only).
  Every move shows a notice with **Undo**.
- **A file's details** (click it; a sheet on touch): where it is used (each note or whiteboard opens at the
  reference), its type, size and date, its folder (**Change…**), the notebook rule of its folder, whether it syncs
  (images up to 10 MB, other files up to this device's sync limit, 500 MB by default, travel to your other devices;
  larger ones stay on this device), and
  the notebooks of the notes that use it. A file used by notes of several notebooks stays in one folder.
- **Delete** always asks first, and the file goes to this device's trash. A file still in use first lists the notes
  and whiteboards that use it; deleting it removes its embeds and links there. **Restore** brings back the file
  only: the removed embeds stay removed. A file you add again after deleting it is back in use, not in the trash.

## Media folders

Folders sort your files in the media library. **A folder is a label, not a place on disk:** every file stays
where it is (`attachments/<hash>.<ext>`), so moving a file to a folder changes no link and no note.

- **Folders nest.** A folder can hold files and other folders.
- **Removing a folder never deletes a file.** Its files and folders go up to the folder above it (or to the top).
- **A notebook can name a folder.** Media added to a note in that notebook goes to that folder. A notebook inside
  another follows its parent's folder unless it names its own.

**The notebook's media folder.** Right-click a notebook (on a phone, open it from Notes and long-press it) and choose
**Media folder…**; the menu shows the folder it uses now, or "(inherited)" when it follows a parent's. Pick a folder,
make one with **New folder**, or choose **No folder (Attachments)** to clear it, then **Save**. The dialog says when
the notebook follows a parent's folder. From then on, every file you add to a note there (pasted, dropped, picked,
inserted from the editor's media menu, added from the notch's shelf, put on a board, or a screenshot or voice memo
saved to your Inbox note) goes to that folder, **unless the file is already in a folder**:
a file belongs to one folder, so adding the same file to another notebook's note leaves it where it is. The library
shows the rule on the folder and in a file's details.

- **Files already there.** When the notebook's notes already use files, the dialog offers once, unticked, to put the
  files only this notebook's notes use in the new folder (files that other notebooks' notes use never move). Leave
  it unticked and only new files follow the rule.
- **Moving a note.** When you move a note to a notebook whose folder is a different one, Arkenda asks **Move its
  media too?** for the files only that note uses that are still in the old notebook's folder, and lists them.
  **Move its media too** puts them in the new folder; **Leave it** changes nothing. Either way the note's text is
  not touched. Moving a note to a notebook with no folder, or with the same one, asks nothing.

**How folders sync.** Folders, labels and notebook folders travel with the vault, like your statuses and snippets.
In a browser vault they sync with the vault itself. In a folder vault they live in `.arkenda/media-folders.json`
and, with sync on, reach your other devices too; a cloud mirror carries the file as well. Edits made on two devices
at once merge: a rename on one and a move on the other both survive. When both change the same thing (two names
for one folder, two folders for one file), one of them wins, the same on every device; no file is ever lost. If
`media-folders.json` is damaged, Arkenda keeps a `*.corrupt-<time>` copy and, with sync on, rewrites it from
your other devices' copy; if it goes missing (deleted, or not delivered yet by a sync tool), Arkenda writes it again
from that copy instead of treating your folders as deleted.

## The trash

**More ▸ Trash** groups what you deleted by kind: notes, whiteboards and media. Press and hold an item (or use
its menu) for Restore, Open, Select and Delete forever. On a phone, **Empty trash** is in the **⋯** menu at the top,
and with items selected **Restore** and **Delete forever** stay at the bottom of the screen.

- **The trash is per device.** Each device shows only what was moved to the trash on it.
- **Files in a browser vault** (phones, the web) are stored in one place that every browser vault on the device
  shares, so deleting a file forever cannot free its space while another vault might use it. It leaves the trash and
  no longer shows in the media library; if a note uses it again, it shows again.
- **Moving to the trash and restoring sync; deleting forever does not.** Delete forever cleans up this device
  only: a note leaves this device's trash and stays deleted (and hidden) on every device, and a file's space is
  freed on this device once no note uses it.

## Size limits

How large a file of audio, video or any other type can be is a choice per device, in **Settings ▸ Sync & data ▸ Media size limits** (the [sync guide](sync.md#media-size-limits) has the details):

- **Largest file this device keeps:** 2 GiB by default, up to 16 GiB. A larger file is not added, whether you pick, drop, paste, record or import it. The web app is also bound by the space the browser gives it.
- **Largest file this device syncs:** 500 MiB by default, from 100 MiB to 16 GiB. A file syncs only when it fits both devices' limits; otherwise it stays on the device that holds it.

Raising or lowering a limit applies to files you add from then on and never deletes anything. Images keep their own limits (50 MB kept, 10 MB synced).

## Storage

Every file stays on the device unless you choose otherwise. With an S3 mirror on the desktop app you can free the space
that large audio and video take, one file at a time or by rules; the file stays in the mirror and plays from it when you
open it. Pictures always stay.

### Free up space, file by file

In the Media Library (the file's details) and in the menu you get by right-clicking a file in a note, each audio or video
file shows where it is: **On this device**, **In the cloud** (only in the mirror), **Kept on this device** or **Uploading**.

- **Free up space** removes the file from this device, but only after the mirror's copy has been read back and checked. If
  the mirror does not hold it yet, it stays here. It is not offered while the file is uploading, and it is off for a file
  you keep.
- **Download to this device** brings a file that is only in the mirror back, and keeps it here.
- **Always keep on this device** keeps a file here for good: it is never freed, by hand or by the rules below. **Stop keeping
  on this device** takes that back. **Download for offline** in Settings ▸ Sync & data ▸ Cloud mirror ▸ Media keeps listing what is
  only in the mirror, and a file you download there is kept too.

### Free up space automatically

**Settings ▸ Sync & data ▸ Cloud mirror ▸ Media ▸ Free up space automatically** is off by default and replaces the old
**Load on demand** switch (a device that had it on keeps it on, with the numbers below). When it is on, after each mirror
pass Arkenda frees the local copy of:

- files **larger than** 50 MB, **100 MB** (the default), 500 MB or 1 GB that you have **not opened for** 7, 14, **30** (the
  default), 60 or 90 days; and
- where this device can read the disk's free space, the largest and longest-unopened files (never one opened in the last day)
  whenever the disk has **less than** 1, 2, **5** (the default) or 10 GB free, until it has that much again, or **never for
  disk space**.

Only files whose copy in the mirror was read back and checked are freed, never a file you keep on this device, and never a
picture. Arkenda starts counting when this version first runs on a device, so the first days free nothing, and a file
you open counts as opened. The times are kept on this device only: they are not synced and not in the vault.

### The playback cache

A file that is only in your mirror plays from the mirror, and Arkenda keeps what it played on this device, so playing or
seeking over the same part again downloads nothing. **Settings ▸ Sync & data ▸ Cloud mirror ▸ Playback cache** sets how much
it may keep (512 MB, **1 GB** by default, 2, 5 or 10 GB; the choice is for this device) and has **Clear cache**. When it is
full the parts you used longest ago go first. Everything in it is encrypted with a key that only this computer's keychain
holds, whether or not your mirror is encrypted, so nothing readable is left on the disk; without a keychain the cache is
off and Settings says so. Every part is checked again when it is read, and one that does not match is dropped and
downloaded again.

When a file has been played all the way through, it comes back to this device as a local copy, read from the cache
without downloading. It does not come back if it would not fit the disk, or if the automatic freeing above is on and the
copy would leave the disk below its free-space limit (it would only be freed again). A file brought back this way is not
one you keep: **Download for offline** (and **Always keep on this device**) are what keep a file for good, and also read
from the cache first.

### Large files straight to your mirror

On the desktop app with a cloud mirror, a large file you add can go to the mirror at once instead of waiting for the next
pass. Turn it on in **Settings ▸ Sync & data ▸ Cloud mirror ▸ Media ▸ Large files straight to the mirror** (off by
default; the choice is for this vault on this device, and it is not offered until a mirror is set up).

- **Files larger than**: 200 MB, 500 MB, 1 GB (the default), 2 GB, or every file except images.
- **Upload and keep** (the default) sends the file and keeps it on this device too.
- **Upload and free up space** also removes the file from this device, but only after the mirror's copy has been read back
  and checked (it shows as **Verifying** in the Transfers list). If the upload or the check fails, or you are offline, the
  file stays here and nothing is lost. A file you marked **Download for offline** is never removed.

The file is stored on this device first, and the upload then runs from that copy like any mirror upload: you can see it in
Transfers, pause it, and it continues after a restart. Pictures always stay on the device.

### Adding the same file again

If you add an audio, video or other file that is already in your vault, Arkenda notices it from its size and its first
megabyte, then reads the new copy once to check that every part is identical. When it is, the file is only linked: nothing
is copied, no free space is needed, nothing is uploaded again, and a note says "already in your vault". A copy that only
starts the same, or that cannot be read twice (a recording in progress), is stored as usual. If the vault's copy is not on
this device (it lives in your mirror), adding the file again brings it back here from the new copy.

### Previews stay with the file

When you add a video or an audio file, Arkenda makes its poster (a small picture) or its waveform right away, before the file
is uploaded or freed from this device, and keeps it apart from the file: it is not removed to make room, and it goes when
the file is deleted. A file that is only in your mirror, or that another device has not fetched yet, still shows its
preview, with a note saying it is not on this device. Pictures have no preview (they always stay here), and a file kept
encrypted on this device gets none, so nothing readable is stored beside it. Files added before this version get a
preview the first time you open them here.

## Posters and lengths from the system

Before Arkenda reads a video itself, it asks the system what it already knows: on Linux the thumbnail your file
manager made (`~/.cache/thumbnails`), on Windows the shell's thumbnail and the video's length and size, on Android
the media retriever's. Long videos then show their poster without Arkenda seeking into the file. What the system does
not know, Arkenda reads as before; it waits at most 5 seconds for the system's answer.

## Linux

On Linux, the desktop app's web view can't play the app's own media links, so a folder vault's audio and video
play from a small private web server inside the app instead. Any size plays and seeks, as on other systems.

- It starts the first time a window plays media, never at startup, and stops when the app closes.
- It listens on this computer only (`127.0.0.1`, a port the system picks), never on the network.
- Each window gets its own secret address, which stops working when that window reloads or closes. Without it
  the server answers nothing, and it only serves the media of the vault open in that window, checked against
  the vault's records like every other read.
- At most 32 connections at once; a player paused for more than two minutes reconnects when it resumes.

A browser vault's media, media sealed with **Encrypt media on this device**, and any file when that server can't
start still play inside the page: up to 64 MiB of any type, larger files only as fragmented MP4 or WebM.
Convert others, for example with `ffmpeg -i in.mp4 -c copy -movflags frag_keyframe+empty_moov out.mp4`.

When a file can't be streamed or decoded here, the message offers **Open in system player** for a folder vault's file on this
device: the app hands the vault's own file to your system's default player, without copying it.
