---
label: "Keyboard shortcuts"
description: "Arkenda's default keys follow the conventions shared by Google Docs, Word, Confluence, Notion, Obsidian and VS Code. Almost every key below can be changed or removed in Settings ▸ Workspace ▸ Keyboard shortcuts, which also prints a cheat…"
order: 4
tags: ["keyboard","shortcuts"]
---

# Keyboard shortcuts

Arkenda's default keys follow the conventions shared by Google Docs, Word, Confluence, Notion,
Obsidian and VS Code. Almost every key below can be changed or removed in **Settings ▸ Workspace ▸ Keyboard shortcuts**,
which also prints a cheat sheet; a key you set always wins over the default, and that page always shows
the key that applies on the device you are using. A few are fixed: undo and redo, the task date, and F2
on a tab.

Keys are written for Windows and Linux. On macOS read ⌘ for Ctrl and ⌥ for Alt. On a phone or a tablet,
the bottom bar, swipes, press and hold, and the back button do these jobs: see
[Phones and tablets](phone-and-tablet.md).

## Desktop app and web

Browsers keep some keys for their own windows and tabs (`Ctrl+N`, `Ctrl+W`, `Ctrl+Shift+T`,
`Ctrl+1` … `Ctrl+9`), and a web page cannot take them. So the web uses an `Alt` form of those keys,
and "Go to tab" has no default key there (use the palette). Rows marked "same" are identical.

## App

| Action | Desktop app | Web |
| --- | --- | --- |
| Find a note (the palette) | `Ctrl+P` | same |
| Find a note, second key | `Ctrl+O` | same |
| Command palette (opens on `>`) | `Ctrl+Shift+P` | same |
| Search the text of every note | `Ctrl+Shift+F` | same |
| Collapse or expand the sidebar | `Ctrl+\` | same |
| Collapse or expand the note list | `Ctrl+Shift+\` | same |
| Show or hide the inspector (right sidebar) | `Ctrl+Alt+B` | same |
| Open or close Settings | `Ctrl+,` | same |
| New note | `Ctrl+N` | `Ctrl+Alt+N` |
| Quick capture (one line into the inbox note, see [the activity island](notch.md#quick-capture)) | none until you set one (suggested: `Ctrl+Alt+Space` on Windows, `Ctrl+Shift+Space` elsewhere); from any app too, with **Quick capture from any app** at the top of **Settings ▸ Workspace ▸ Keyboard shortcuts** (on by default) | same, inside Arkenda only |
| Today's note (opens or creates the note of the day) | `Ctrl+Alt+H` (none on a Mac keyboard: ⌘⌥H is macOS's) | same |
| Zoom the interface in / out / back to 100 % | `Ctrl+=` or `Ctrl++` / `Ctrl+-` / `Ctrl+0` | — (the browser zooms with its own keys) |
| Zen mode | `Ctrl+Alt+Z` | same |
| Switch edit and preview | `Ctrl+Alt+P` | same |
| Comment on the selection, the section or the note (see [Comments](comments.md)) | `Ctrl+Shift+M` | same |
| Next / previous comment thread, in the preview and the Comments panel | `Alt+↓` / `Alt+↑` | same |
| Next / previous comment thread, anywhere (the editor too, where `Alt+↑/↓` move lines) | `F8` / `Shift+F8` | same |
| Cycle the note's status | `Ctrl+Alt+S` | same |
| Context menu (part of Arkenda, with no switch) | `Shift+F10` | same |
| Terminal (desktop app only; off until you turn it on in Settings ▸ Workspace ▸ Terminal) | `` Ctrl+` `` | — |

## Tabs and panes

| Action | Desktop app | Web |
| --- | --- | --- |
| Close tab | `Ctrl+W` | `Ctrl+Alt+W` |
| Reopen closed tab | `Ctrl+Shift+T` | `Ctrl+Alt+Shift+T` |
| Next tab / previous tab | `Ctrl+Tab` / `Ctrl+Shift+Tab` | same |
| Move tab left / right | `Ctrl+Shift+PageUp` / `Ctrl+Shift+PageDown` | same |
| Go to tab 1 … 8 of the focused pane | `Ctrl+1` … `Ctrl+8` | none (the palette's "Go to tab") |
| Go to the last tab | `Ctrl+9` | none (the palette's "Go to the last tab") |
| Split right | `Ctrl+Alt+\` | same |
| Split down | `Ctrl+Alt+Shift+\` | same |
| Rename the tab's note | `F2` on the tab | same |

**Ctrl+Tab order** (Settings ▸ Editor ▸ Tabs, per device): **Linear**, the default, steps through the
focused pane's tabs in strip order. **Recent** steps through them most recently used first: hold Ctrl
and press Tab to go one tab further back (Shift+Tab one forward), and release Ctrl to stay on the tab
shown, which becomes the most recent. A quick Ctrl+Tab switches between the last two tabs; Esc while
Ctrl is still held goes back to the tab you started on. Each pane keeps its own order. The palette's
Next tab and Previous tab follow the same setting.

Maximize pane and Restore panes have no default key; they are in the tab's menu, the note's **…**
and the palette.

## Editor

| Action | Key |
| --- | --- |
| Undo / redo | `Ctrl+Z` / `Ctrl+Y` (`⌘⇧Z` on macOS) |
| Bold / italic | `Ctrl+B` / `Ctrl+I` |
| Strikethrough | `Ctrl+Shift+S` |
| Inline code | `Ctrl+E` |
| Insert link | `Ctrl+K` |
| Normal text | `Ctrl+Alt+0` |
| Heading 1 … 6 | `Ctrl+Alt+1` … `Ctrl+Alt+6` |
| Code block | `Ctrl+Alt+C` |
| Format the code block at the cursor | `Shift+Alt+F` |
| Bulleted / numbered / task list | `Ctrl+Shift+8` / `Ctrl+Shift+7` / `Ctrl+Shift+9` |
| Indent / outdent | `Ctrl+]` / `Ctrl+[` (Tab and Shift+Tab in lists) |
| Insert a block (the "/" menu) | `Ctrl+/` |
| Block actions | `Ctrl+Alt+/` |
| Task date | `Ctrl+Alt+D` |
| Find / replace | `Ctrl+F` / `Ctrl+H` (also `Ctrl+Alt+F`) |
| Focus the selection bar, or a table's bar | `Alt+F10` |

The editor keys are the same on the desktop app and the web.

Highlight, subscript, superscript, clear formatting, callouts and `[[` note links have no default
key: they are in the toolbar row, the selection bar and the palette, and you can give them one in
**Settings ▸ Workspace ▸ Keyboard shortcuts**. Clear formatting has none on purpose: its usual keys are taken (`Ctrl+\` is
the sidebar's, `Ctrl+Space` the editor's completion).

## Keys the Markdown editor gave up

`Ctrl+Shift+\` (jump to the matching bracket) and `Ctrl+Alt+\` (re-indent the selection) do nothing in
the editor: the panes use them.

## Whiteboard

These keys work while a whiteboard has the focus; anywhere else they do nothing. Each one is also in the
palette (type "Whiteboard") while a board is open, and each can be changed or removed in
**Settings ▸ Workspace ▸ Keyboard shortcuts**.

| Action | Key |
| --- | --- |
| Tools: select, hand, lasso, rectangle, ellipse, diamond, sticky note, text, frame, pen, highlighter, laser pointer, fill bucket, eraser, connector, media | `V`, `H`, `Q`, `R`, `O`, `D`, `S`, `T`, `F`, `P`, `M`, `L`, `B`, `E`, `A`, `I` |
| Triangle, hexagon, star, cylinder, cloud, callout, line, arrow and the database, server, browser and device presets | In the dock (the shapes and Insert buttons) and the palette; give one a key in **Settings ▸ Workspace ▸ Keyboard shortcuts** |
| Emoji and icon, shapes library, save selection to the library, board background | In the Insert menu, the selection bar and the palette (no key by default); give one a key in **Settings ▸ Workspace ▸ Keyboard shortcuts** |
| With the connector tool: change the route, the kind, the end and start arrowheads of the selected connectors (or the next one drawn) | `Alt+R`, `Alt+K`, `Alt+A`, `Alt+Shift+A` |
| Undo, redo | `Ctrl+Z`, `Ctrl+Shift+Z` or `Ctrl+Y` |
| Select all, duplicate | `Ctrl+A`, `Ctrl+D` |
| Group, ungroup | `Ctrl+G`, `Ctrl+Shift+G` |
| Lock or unlock | `Ctrl+Shift+L` |
| Bring to front, forward, backward, send to back | `Ctrl+Shift+]`, `Ctrl+]`, `Ctrl+[`, `Ctrl+Shift+[` |
| Copy style, paste style | `Ctrl+Alt+C`, `Ctrl+Alt+V` |
| Delete | `Delete` or `Backspace` |
| Grid | `G` |
| Zoom in, out, to 100 %, to fit, to the selection | `+`, `-`, `0`, `1`, `Shift+2` |
| Find in the whiteboard | `Ctrl+F` |
| Focus mode (the app's zen mode: the dock folds to a handle) | `Z` |
| Go to saved view 1 to 9 | `Alt+1` to `Alt+9` |
| Present: the frames (or saved views) as full-screen slides | `Alt+P` |
| Quick add: a sticky note at the pointer's double-click, or in the middle of the view with nothing selected | double-click on empty canvas, or `Enter` |
| Key list | `?` |

Align, distribute, snap to the grid, the **Outline** and **Views** panels, **Minimap**, **Colour by**, **Save view**, **Copy as Markdown**, **Export…**, **Export as JSON**, **Save as PDF** and
**Import JSON…** have no default key: they are in the palette, the toolbar and the export menu, and you can
give them one in **Settings ▸ Workspace ▸ Keyboard shortcuts**. Copy, cut and paste are the browser's own and cannot be changed.

**Emoji and icon** (Insert menu or the palette) opens a searchable list of emoji and bundled icons; `Enter` adds the
one you chose to the middle of the view, and its size and colour are the same controls as any shape's. **Save to
library** keeps the selection as a named shape (up to 100 shapes, 64 KB each, 2 MB in all) that follows the vault to
your other devices; **Library** in the Insert menu places one at the middle of the view as one undo step, and typing a
new name there renames it or deletes it. The colour pickers keep up to 24 swatches of your own (add the current
colour with **+**, drag to reorder, right-click or `Delete` to remove), stored with the library. **Background** cycles
the board between the device's grid, plain, dots, grid and graph paper; it is saved with the note, and **Export…** can
include it. A shape or sticky note can have a two-colour linear **gradient** (angle plus two colours) and a text
**padding** of 0 to 48 px, and a sticky note takes the five preset colours or any colour of your own.

**Navigating a big board.** **Outline** (the layers button at the top right, or the palette) lists the frames, then
the groups, then the other elements by type, in reading order, and follows your edits. A click goes to the item, a
double-click renames a frame, and each row has an eye (hide on this device) and a lock. Frames and groups are the
layers: hiding one hides what it holds. Hidden elements are not drawn, selected or erased, and they stay in the
board; the choice is remembered on this device for this board and is never saved in the note or synced.
**Export…** includes them unless **Visible layers only** is ticked. **Minimap** (the palette; on by default except on
a phone) shows where the view is; drag its rectangle to pan. **Colour by** (Status, Tag or None, per device) tints
the note cards with a coloured border and a legend. **Views** saves the current place (and the layers hidden in it)
under a name, up to 50, in the note's `board-views` property so they travel with the board; the first nine have
`Alt+1` to `Alt+9` (on the web, the browser may keep `Alt+number` for itself: use the panel). Moving to a view is
animated, and instant when Motion is Off. **Quick add** puts a sticky note where you double-click on empty canvas (or
in the middle of the view with `Enter` and nothing selected): `Enter` keeps it, `Esc` drops it, `Tab` keeps it and
opens the next one to its right, `Shift+Tab` one below.

**Presenting.** `Alt+P` (or **Present** in the palette) shows the board full screen with no toolbars: each frame is a
slide, in reading order (top to bottom, each row left to right), fitted to the screen with a small margin. A board with
saved views that also has frames asks first for **Frames** (the default, `1`) or **Saved views** (`2`); with only
views, the views are the slides; with neither, one slide shows the whole board. `→`, `Space`, `Page Down` or a click go
to the next slide, `←`, `Page Up` or `Shift`+click to the previous one, `Home` and `End` to the first and the last,
and a number then `Enter` to that slide. On a touch screen, swipe left or right, or tap the right or the left half.
`Esc` exits and the board is back as it was. The camera moves between slides with the Motion setting (instant when
Motion is Off). Hold `L` (or press the laser button in the bar) to point with the laser: its trail fades and
nothing is written to the board, which is read-only while you present. The counter and progress bar fade after two
seconds without movement and come back when you move.

**Save as PDF** (the export menu, or the palette) opens the print dialog on the board with one frame per page (or one
saved view per page; the whole board on one page when it has no frames), each page the frame's picture in the light
theme on a landscape sheet, with its title under it unless you untick **Titles under the pages**. The pictures are
vector, so the text stays sharp; choose **Save as PDF** in the print dialog to make the file.

**Find in the whiteboard** (`Ctrl+F` on a board) outlines every element whose text matches, ignoring case and
accents. `Enter` and `Shift+Enter` step to the next and the previous match and move the view to it; `Esc`
closes the bar.

**Copy as Markdown** (export menu, or the palette) puts an outline on the clipboard: each frame is a heading
with what it holds as bullets in reading order, connectors become "A → B" lines (with their kind, "A → B (depends on)") under **Connections**, and a
note card keeps its `[[link]]`. It follows the menu's choice: the whole board, the selection or one frame.

**JSON** writes `{ "board": 1, "elements": [...] }` for the same choice. **Import JSON…** adds the elements of
such a file at the centre of the view, with new ids, as one undo step (files up to 5 MB). A file that is not
valid is refused with the reason and nothing is added.

## Plugins

A plugin cannot take a key that a built-in action uses, nor `Ctrl+K`, `Ctrl+P`, `Ctrl+O`,
`Ctrl+Shift+P`, `Ctrl+Shift+F`, `Ctrl+\` and `Ctrl+Shift+\`.

## Layouts and AltGr

Shortcuts match the physical key when Alt, Shift or your keyboard layout changes the character typed,
so `Ctrl+\` works on layouts where `\` needs another key. A key pressed with AltGr is never a
shortcut: AltGr types characters.

See also [The editor](editor.md), [The desktop layout](desktop-layout.md) and [Phones and tablets](phone-and-tablet.md).
