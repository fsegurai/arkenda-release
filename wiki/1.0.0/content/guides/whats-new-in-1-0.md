---
label: "What changed in 1.0"
description: "For people coming from 0.5.x: where things moved in the redesigned shell, which settings changed place, what graduated or went away, and what happens to your data."
order: 1
tags: ["1.0","migration","settings","layout"]
keywords: ["0.5","moved","redesign","sidebar","settings","upgrade"]
---

# What changed in 1.0

Arkenda 1.0 redesigned the shell: the sidebars, Settings, the note's Details, tabs and the phone's navigation.
This page is for people who used 0.5.x and want to know where things went. It lists what moved, not every new
feature: those are in [What's new in 1.0.0](../changelog.md).

Your notes, vaults and paired devices carry over as they are, and 1.0 syncs with devices that still run 0.5.x
(see [Your data](#your-data)).

## The window

| Before (0.5.x) | Now (1.0) | More |
| --- | --- | --- |
| Collapsing the sidebar left a 48 px icon rail. | The sidebar is **docked** or **hidden**. Hidden has no rail: rest the pointer on the window's left edge and the sidebar floats over the note as a card. | [The sidebar, docked or hidden](desktop-layout.md#the-sidebar-docked-or-hidden) |
| The mini calendar could sit only on the dashboard or in the right sidebar. | It is a list of sections (Views, Notebooks, Statuses, Tags, and panels such as the vault map and the mini calendar). **Customize sidebars…**, at its foot, shows, hides, reorders and moves them between the left sidebar, the right sidebar and the note list. | [The sidebar, docked or hidden](desktop-layout.md#the-sidebar-docked-or-hidden) |
| Clicking a notebook opened it and also folded it. | Clicking a notebook opens its notes and never folds it; only its arrow folds the sub-notebooks. | [The sidebar, docked or hidden](desktop-layout.md#the-sidebar-docked-or-hidden) |
| Views listed All notes, Today and Media; the rest were under More. | Inbox is first, then All notes, Today, Today's note and Media. Kanban, Calendar, Todos, Whiteboards, the **Dashboard**, Pinned, Unfiled and Trash stay under **More** until you pin them. | [Views and More](desktop-layout.md#views-and-more) |
| The note list was one list. | The list has sections too (Pinned and Notes, and any a plugin adds), arranged in Customize sidebars. | [The desktop layout](desktop-layout.md) |
| Each panel of the right sidebar was its own tab. | Each panel can have its **own tab** or be **stacked** in the Panels tab. | [The desktop layout](desktop-layout.md) |
| Details was a band under the toolbar, and the editor drew its own "saved" line. | **Details** is a pane beside the note (tags, properties, dates, connections, attachments, file, version history). The status bar at the bottom holds the save state, status, notebook, cursor position and words, and Details does not repeat them. Preview mode has its own bar. | [The tab row](desktop-layout.md#the-tab-row) |
| The terminal lived in the bottom panel. | A terminal can open as an editor tab (**Settings ▸ Workspace ▸ Terminal**). Tab rows can wrap, pin and overflow into a **+N** list. | [The tab row](desktop-layout.md#the-tab-row) |
| The image viewer had previous and next, zoom, Info, Copy and Annotate. | It adds a filmstrip, a slideshow and one Info and Comments panel; **Annotate** can save a copy or replace the original. | [Media](media.md) |

## Themes

The app themes are **Arkenda** (the default), **Glass**, **Nord** and **Sepia**, each in a light and a dark
variant; the last three are built-in theme plugins. Choose one in **Settings ▸ Appearance ▸ Theme**. High
contrast is no longer a theme of its own: **Settings ▸ Appearance ▸ Contrast** (**More**) gives every theme a
high-contrast palette. The editor theme stays a separate choice, with recommendations for the app theme you use.

## Phones and tablets

| Before (0.5.x) | Now (1.0) |
| --- | --- |
| The bottom bar had Notes, Today, Search and More. | **Dashboard** has its own place: Notes, Today (while Todos or Calendar is on), Dashboard, Search and More. |
| The **+** made a note or a task, and a long press made the other one. | The **+** is split: the arrow beside it, or a long press, lists the other one, **Capture to Inbox**, **Today's note**, **New booklet** and **New whiteboard**. |
| **More** listed Kanban, Calendar, the dashboard, Devices and sync, the trash and Settings. | **More** has three cards: Workspace, Sync & data (Devices and sync, Vaults) and App (Settings). |
| A note's band held back, the title, the sync dot, the view button and **…**. | It adds a **save icon** (tap it for the version history), and a row of chips under the title shows the status, notebook and words. |
| On a tablet on its side the sidebar started as its icon rail. | It starts hidden; swipe in from the left edge. |

See [Phones and tablets](phone-and-tablet.md).

## Settings

Settings has **seven pages** and About: **General**, **Appearance**, **Editor**, **Workspace**, **Sync & data**,
**Vaults** and **Plugins & labs**. Search finds a setting by name, and an old link such as `/settings/devices#lan`
still opens the page the setting moved to.

| Before (0.5.x) | Now (1.0) |
| --- | --- |
| Settings ▸ Window | **Settings ▸ General** (title bar) |
| Settings ▸ Layout, Panels, Widgets, Note list, Statuses, Capture | **Settings ▸ Workspace**: Layout presets, Panels and status bar, Widgets, Note list, Statuses, Capture. Note list **rows** density is under **Appearance ▸ Density**. |
| Settings ▸ Keyboard, and Names, commands & menus | Pages under **Settings ▸ Workspace** (**Keyboard shortcuts**, **Names, commands and menus**) |
| Settings ▸ Snippets | **Settings ▸ Editor** (Snippets) |
| Settings ▸ Sync & devices, Connection, Storage, Data & storage | **Settings ▸ Sync & data**: sync, Devices (pairing), the cloud mirror, Storage, Export & import |
| Vaults in their own page | **Settings ▸ Vaults** (also in More on a phone) |
| Settings ▸ Plugins, Profiles and Experimental | **Settings ▸ Plugins & labs**: plugins, profiles and **Labs**, the experiments |

**Settings ▸ Editor ▸ Markdown extensions** is still the one place for every Markdown extension.

## Features that graduated

A graduated feature leaves **Labs** and keeps its id and the choice you made. In 1.0:

- **Core, with no switch:** the right-click menu (**Shift+F10**); a stored "off" from 0.5.x is ignored. On a phone it
  opens on a long press of a link, an image, a tag or a status.
- **Core, with no switch:** the Universe look of the vault map (the **Simple | Universe** switch on the map and **Vault map sky** in Appearance stay), and the blame gutter's option **Show blame in the editor gutter** in **Settings ▸ Plugins & labs ▸ Git** (off by default).
- **On by default:** the **Kanban board** and **Whiteboards** (switches at the end of **Settings ▸ Workspace**), and **Quick capture from any app** (**Settings ▸ Workspace ▸ Keyboard shortcuts**; there is still no default key).
- **Off by default:** the **activity notch outside the app** and, on Android, **Activity notification** (**Settings ▸ General**); **Screen recording** (**Settings ▸ Workspace ▸ Capture**); the **S3 mirror** (**Settings ▸ Sync & data ▸ Cloud mirror**); **Live sketches** (**Settings ▸ Editor**); **Text in images** (**Settings ▸ Sync & data ▸ Storage**); the **Browser window** (**Settings ▸ Workspace**, desktop only); and the **MCP server** (**Settings ▸ Plugins & labs ▸ AI apps (MCP)**, desktop only).
- **Terminal:** off by default, **Settings ▸ Workspace ▸ Terminal**, desktop only.
- **LocalSend:** off by default, **Settings ▸ Sync & data**.
- **Link titles:** off by default, **Settings ▸ Editor**.
- **Markdown extensions:** Tabs, Timelines, Code block titles and marked lines, Accordions, Kanban blocks, Slides,
  lettered and Roman lists, and inserted, superscript and subscript text are on by default. YouTube and X cards
  stay off, because they contact other sites.

Todos, Calendar, Editor themes and the maps blocks graduated in 0.5.2 and 0.5.3 and are on by default. A device that
turned a default-on feature off keeps it off.

## What was removed

- The sidebar's icon rail (replaced by the hidden sidebar).
- The **High contrast** theme plugin (replaced by **Contrast ▸ More** on every theme).
- The editor's own save line while the status bar shows the save state.
- A separate Vaults page and the separate Layout, Panels, Widgets, Note list, Statuses, Capture, Window, Keyboard,
  Snippets, Devices, Storage, Experimental and Profiles pages, now parts of the pages above.

## Your data

- **Notes, vaults and sync** keep formats that 0.5.x devices understand: 1.0 syncs with devices that still run 0.5.x.
- **Pairing:** the steps changed (a stepper, a short code on
  the desktop and Android apps, a clearer message when a device needs an update), and the long code and the QR code
  still work.
- **Your layout:** the new section arrangement is stored under its own key, seeded once from your 0.5.x sidebar
  and panel choices. The old choices stay readable and are not rewritten. A dashboard layout from before 1.0 is
  converted once when it loads.
- **Device keys:** the keychain now keeps one account per installation. Arkenda migrates your keys itself,
  checks the result, and leaves the old shared records in the keychain for now, so going back to an older version
  still works. A later release removes them.

## Where to go next

- [The desktop layout](desktop-layout.md), [Phones and tablets](phone-and-tablet.md) and
  [Keyboard shortcuts](keyboard-shortcuts.md).
- [Sync between your devices](sync.md) and [Folder vaults](file-vault.md).
- [Frequently asked questions](../general/faq.md).
