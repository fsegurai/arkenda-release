---
label: "What's new in 1.0.0"
description: "The release notes of Arkenda 1.0.0 (2026-12-22)."
order: 4
tags: ["changelog","release-notes"]
publishedAt: "2026-12-22"
updatedAt: "2026-12-22"
---

# What's new in 1.0.0

Released on 2026-12-22.

Arkenda 1.0 is the first release we call finished: a redesigned window, a settings area that is easier to find your way
around, heavy media that no longer has to live on every device, a first-party marketplace for plugins and a way to
publish notes as a website. Your notes, vaults and paired devices carry over as they are, and 1.0 still syncs with
devices that run 0.5.x. Coming from 0.5.x? Read [What changed in 1.0](guides/whats-new-in-1-0.md)
and [Upgrading from 0.5.x](#upgrading-from-05x) below.

### ✨ New

- **Daily notes** — **Today's note** (in the sidebar under Today, and in the command palette) opens the day's note,
  or creates it at the root of the vault the first time that day, titled with the date and starting with Focus, Log
  and Notes sections. Opening it again the same day takes you to the same note (a note in the trash doesn't count).
  The title's date format is set in **Settings ▸ Workspace ▸ Note list ▸ Daily notes**: `YYYYMMDD` by default, or `YYYY-MM-DD`,
  `DD-MM-YYYY`, `MM-DD-YYYY`, `DD.MM.YYYY` and `YYYY.MM.DD`.
- **Inbox** — a first place for what you capture before it has a home, first in the sidebar's Views.
- **Booklets** — a note that lists other notes, or single sections of them, in the order you choose, with a cover and
  placeholder prefixes; reorder by dragging, preview the cover and contents, and export the booklet to a PDF.
  See the [Booklets guide](guides/booklets.md).
- **Code blocks** — completion and highlighting inside fenced code (with language suggestions for the fence), a wrap
  toggle per block with a device default, **Format code block** for 26 languages (formatting runs in a worker), and a
  block header with the title, the language, diff counts and the actions.
- **Tags and notes by drag** — search through a long tag list with filters, folded nested tags and counts; on the
  desktop, drag a note from the list (or the board) onto a notebook in the sidebar to move it there.
- **Rename updates the links** — renaming a note offers to update the links that point to it, in one batch with the
  versions kept and an undo.
- **Smarter links** — pasting a link offers the format to insert, and YouTube links get their title (**Link titles**, off
  by default, in Settings ▸ Editor).
- **Comments reach more** — you can comment on a task or on a notebook too.
- **Sketches** — a p5.js or three.js sketch written in a note runs from a **Run** button in a sandboxed frame, one at
  a time. Off by default, in **Settings ▸ Editor**. See the [Sketches guide](guides/sketches.md).
- **Text in images** — search for and copy the words in your pictures, read on your own device with the system's text
  recognition; nothing is sent anywhere. Off by default, in **Settings ▸ Sync & data ▸ Storage**. See the [Text in images guide](guides/text-in-images.md).
- 🖥️ **Screen recording on Linux** — Quick capture records the screen through the desktop's own portal (with system
  sound if you turn it on) instead of the webview path. Off by default, in **Settings ▸ Workspace ▸ Capture**.
  See the [notch guide](guides/notch.md).
- 🖥️ 🧪 **Notes in GNOME's search** — with **Notes in the system search** on (Settings ▸ Plugins & labs ▸ Labs), GNOME's
  Activities search lists your notes, as KDE Plasma's already did. See the
  [desktop layout guide](guides/desktop-layout.md).
- 🖥️ **Terminal in a tab** — a terminal can open as an editor tab, not only in the bottom panel (off by default).
- **Portuguese (Brazil)** — Arkenda speaks `pt-BR`: the interface, the built-in plugins, the tray, Android, the Microsoft
  Store package, reading aloud and dictation follow the language you choose. The wiki stays in English.

### 🔧 Changes

#### The window, the sidebar and the tabs

- **A docked or hidden sidebar** — the 48 px icon rail is gone. The sidebar is docked, or hidden: rest the pointer on the
  window's left edge and it floats over the note as a card. Clicking a notebook opens its notes and never folds it; only
  its arrow does.
- **Sections you arrange** — the sidebar is a list of sections (Views, Notebooks, Statuses, Tags, and panels such as the
  vault map and the mini calendar), and so is the note list. **Customize sidebars…** shows, hides, reorders and moves
  them between the left sidebar, the right sidebar and the note list. Your 0.5.x arrangement is carried over once.
- **Details beside the note** — **Details** (tags, properties, dates, connections, attachments, file, version history)
  is a pane next to the note. A status bar holds the save state, status, notebook, cursor and word count, and the
  editor no longer draws its own "saved" line.
- **Tabs** — tab rows can wrap, pin and overflow into a **+N** list, and a terminal can be a tab.
- **A better image viewer** — a filmstrip, a slideshow, one panel for Info and Comments, and **Annotate**, which can save
  a copy or replace the original.
- **The right-click menu is part of the app** — it is core and has no switch. On a phone it opens on a long press of a
  link, an image, a tag or a status.

#### Settings

- **Seven pages and About** — **General**, **Appearance**, **Editor**, **Workspace**, **Sync & data**, **Vaults** and
  **Plugins & labs**, with a search that finds a setting by name. An old link such as `/settings/devices#lan` still
  opens the page the setting moved to. The table of what moved is in the
  [1.0 guide](guides/whats-new-in-1-0.md#settings).

#### Themes

- **Four app themes** — **Arkenda** (the default), **Glass**, **Nord** and **Sepia**, each in light and dark; the last
  three are built-in theme plugins. High contrast is no longer a theme: **Settings ▸ Appearance ▸ Contrast ▸ More**
  gives every theme a high-contrast palette. The editor theme stays its own choice, with recommendations for the app
  theme.

#### Phones and tablets

- 📱 **Navigation** — the bottom bar is Notes, Today, Dashboard, Search and More; **More** has three cards (Workspace,
  Sync & data, App). The **+** is split: the arrow, or a long press, lists the other creations, **Capture to Inbox**,
  **Today's note**, **New booklet** and **New whiteboard**.
- 📱 **A note's header** — a save icon (tap it for the version history) and a row of chips for the status, the notebook
  and the words. A tablet on its side starts with the sidebar hidden: swipe in from the left edge.

#### Graduated features

- **Kanban board and Whiteboards** — on by default; their switches are at the end of **Settings ▸ Workspace**.
- **Quick capture from any app** — on by default, with no default key; its switch is in **Settings ▸ Workspace ▸ Keyboard
  shortcuts**.
- **Vault map Universe look** — part of Arkenda, with no switch (the map starts in Simple).
- **Blame gutter** — an option of the Git plugin, off by default, in **Settings ▸ Plugins & labs ▸ Git**.
- **Activity notch outside the app** (desktop) and **Activity notification** (Android) — off by default, in
  **Settings ▸ General**.
- **Screen recording** — off by default, in **Settings ▸ Workspace ▸ Capture**.
- **S3 mirror** — off by default, in **Settings ▸ Sync & data ▸ Cloud mirror**.
- **Live sketches** — off by default, in **Settings ▸ Editor**.
- **Text in images** — off by default, in **Settings ▸ Sync & data ▸ Storage**.
- **Browser window** — off by default, in **Settings ▸ Workspace**, desktop only.
- **MCP server** — off by default, in **Settings ▸ Plugins & labs ▸ AI apps (MCP)**, desktop only.
- **Markdown extensions** — Tabs, Timelines, code block titles and marked lines, Accordions, Kanban blocks, Slides,
  lettered and Roman lists, and inserted, superscript and subscript text are on by default in
  **Settings ▸ Editor ▸ Markdown extensions**. YouTube and X cards stay off, because they contact other sites.
- **LocalSend** — off by default; its switch and its PIN are in **Settings ▸ Sync & data**.
- **Terminal** — off by default, in **Settings ▸ Workspace ▸ Terminal**, desktop only.
- **Link titles** — off by default, in **Settings ▸ Editor**.
- A device that turned a default-on feature off keeps it off; a feature keeps its id and the choice you made when it
  graduates.

### 🎞️ Heavy media

- **Big files are welcome** — a file of up to 16 GiB can be added and played. The largest file a device keeps (2 GiB by
  default) and the largest it syncs (500 MiB by default) are set in **Settings ▸ Sync & data ▸ Media size limits**.
  Adding streams the file instead of loading it whole, and hashing runs off the main thread.
- **Resumable transfers** — a queue lists what is uploading or downloading, and a transfer that stopped resumes where it
  was, to your mirror and between devices, including files over 4 GiB.
- **Files on demand** — **Free up space** removes a file from this device once the mirror's copy was read back and
  checked, **Download to this device** brings it back, and **Always keep on this device** pins it. **Free up space
  automatically** (off by default) frees large files you have not opened for a while, or when the disk runs low.
  It replaces **Load on demand**; a device that had that on keeps it on.
- **Large files straight to your mirror** — on the desktop, a file can go to your S3 mirror as it is added, with the
  folder picker streaming and **Add a folder** available.
- **Play from the mirror** — a file that is only in the mirror plays from it, and a playback cache keeps what you
  played (1 GB by default, set in **Settings ▸ Sync & data ▸ Cloud mirror ▸ Playback cache**), encrypted with a key held
  by the computer's keychain.
- **Previews first** — posters and lengths show before the whole file is there, the same file added twice is stored
  once, and Android can share any file into Arkenda.

### 🔒 Sync and security

- **A short code for pairing** — on the desktop and Android apps a pairing code also comes with eight letters and digits
  (like `K7Q2-9XMP`); the long code and the QR code still work. Pairing is a stepper with clearer messages, including
  when a device needs an update.
- **Shares reach the files too** — a shared notebook keeps its folder structure on the member's side, images and files
  reach the people you share with, a member reaches any of the owner's devices, and shares travel over the LAN and
  relays.
- **Device keys per installation** — the keychain keeps one account per installation. See
  [Upgrading from 0.5.x](#upgrading-from-05x).
- **Sync follows the phone** — in the background on a phone sync pauses (a **Save battery** switch), and a pause you
  choose holds uploads to the mirror; nothing is lost, and it resumes on its own.
- **Version stores close cleanly** — a removed browser vault's version history is deleted with it.

### 🧩 Plugins and the marketplace

- **A signed registry** — plugins are listed in a catalog and a revocation list signed with the registry's key, with
  release packages carrying their own signature; a plugin version that was revoked is disabled on every device.
- **Browse and install** — **Settings ▸ Plugins & labs** browses the catalog, installs, and updates a plugin with its
  changelog and the consent for any permission it did not have before. A zip or a folder installs locally (drop it onto
  the page), with the permissions shown before you enable it and your settings kept on an upgrade.
- **Snippet and theme packs** — themes and snippets install as packages, like plugins.
- **The marketplace is open** — the registry's key ships in the app, and the community site lists every plugin, theme
  and snippet pack with its permissions, in English, Spanish and Portuguese. An author submits a release by link; it is
  checked, signed and listed once approved. See [Publishing](api/package.md).
- **First-party plugins** — four to start with: a theme pack (Saltmarsh, Terracotta, Tidepool and Orchid Hour, each in
  light, dark and Contrast More, with matching editor themes), a snippet pack (meeting notes, 1:1, weekly review, daily
  journal, project brief, decision record), **Table extras** (sort a table by the column at the caret, transpose it,
  convert between CSV and tables) and **On this day** (a widget with what you wrote on today's date in earlier years).
  Their source is public and doubles as worked examples for plugin authors.
- **Plugins can edit the selection** — a plugin command with the `editor` permission reads the text you selected (or
  the table or block at the caret) and replaces it in one undo step, only when you run that command and only in the
  note you are looking at. See the [plugin API](api/api.md).
- **A plugin guide** — the published guide covers the manifest, permissions, the sandbox, the package and the versioning
  rules; the manifest and its schema are published with it.

### 🌐 Publish

- 🧩 🖥️ 📱 **Publish** — turns the notes, notebooks and booklets you choose into a static website and sends it to a
  GitHub or GitLab repository where Pages serves it. You sign in with a one-time code (the token stays in the keychain),
  preview what will change, and publish by hand in one commit; it notices if the branch moved. Off by default, in the
  desktop apps and on Android. See the [Publish guide](guides/publish.md).

### 🤖 MCP and the local API

- 🖥️ **MCP, set up in a click** — Settings shows a client's configuration to copy, tests the connection and keeps
  the launcher path stable across updates (it repairs clients that point at an old one). Every change an assistant makes
  still asks you first.
- **More MCP tools** — structure and daily notes, comments, media, time and version history, export and live updates,
  booklets and whiteboards (read and a validated write), and a `markdown_guide` that tells an assistant what Markdown
  Arkenda understands. See the [MCP guide](guides/mcp.md).
- 🧪 🖥️ **A local API** — a small REST API on `127.0.0.1` for scripts that do not speak MCP: off by default, a token
  for every call, read routes, and writes behind their own switch with a confirmation for each call, destructive ones
  asked every time. See the [Local API guide](guides/local-api.md).

### 🎨 Whiteboards

- **A larger whiteboard** — more shapes and pens (triangle, hexagon, star, cylinder, cloud, callout, free line and
  arrow, highlighter, laser, fill bucket), Markdown cards with a live preview, wikilinks and transclusion, PDF, checklist,
  kanban and calendar widgets, smarter connectors, frames as slides with present mode, a minimap, layers, saved views and
  an export that carries everything on the canvas or only a frame. See the
  [Whiteboard guide](guides/whiteboard.md).

### 🐛 Fixed

- **Git discard** — a status change between the snapshot and the discard refuses the whole discard instead of part of it.
- **Pairing** — leaving the QR scanner no longer lets a late pairing result land, and the pairing message names which
  device needs an update.
- **Short code** — a short code is refused when its key stretching is below the floor, so a weak one cannot be used.
- **Renamed links and versions** — a rename that updates links keeps every version, and a removed browser vault's
  version history no longer stays behind.

### 🗑️ Removed

- The sidebar's **icon rail**, replaced by the hidden sidebar.
- The **High contrast** theme plugin, replaced by **Contrast ▸ More** on every theme.
- The separate Layout, Panels, Widgets, Note list, Statuses, Capture, Window, Keyboard, Snippets, Devices, Storage,
  Experimental and Profiles pages of Settings, now parts of the seven pages above.
- The **Load on demand** switch, replaced by **Free up space automatically**.
- The webview recording path on Linux, replaced by the native one.

### ⬆️ Upgrading from 0.5.x

Nothing to do: 1.0 reads what 0.5.x wrote and syncs with devices that still run 0.5.x. Arkenda migrates a few things
the first time it runs, and removes the old forms only in the release after this one.

- **Device keys** — the keychain keeps one account per installation. Arkenda moves your keys itself, checks the
  result, and leaves the old shared records in the keychain, so going back to an older version still works. A later
  release deletes them.
- **Your layout** — the new section arrangement is stored under its own key, seeded once from your sidebar and panel
  choices; the old choices stay readable and are not rewritten. A dashboard layout from before 1.0 is converted once
  when it loads.
- **Settings links and choices** — an old settings link opens the page the setting moved to, and a stored "off" for the
  right-click menu, now core, is ignored.
- **Free up space** — a device that had **Load on demand** on keeps it on, with the numbers it had.
- **Pairing** — the long code and the QR code still pair; the short code is added.

---
