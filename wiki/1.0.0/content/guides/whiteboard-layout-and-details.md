---
label: "Whiteboard layout, details and history"
description: "Arrange connected elements as a tree, a mind map or a flowchart; give elements tags, properties and times; keep several boards in one note; recover unsaved changes after a crash; compare two versions of a board visually and restore one element."
order: 30
tags: ["whiteboard","layout","arrange","tags","properties","history","diff","boards","recovery"]
---

# Whiteboard layout, details and history

## Several boards in one note

A whiteboard note can hold more than one board. With two or more, **tabs** (1, 2, 3…) appear at the top left; each board
has its own elements, saved views, background and hidden layers, and Export, Present, Outline and Find work on the
board you are on.

- **Add a board** adds an empty board after the last one and opens it. **Remove this board** asks first and takes out
  only that board: the others and the text around them stay as they are (the note's history has the old version).
  **Next board** and **Previous board** go between them. All four are in the command palette, keyless: Settings ▸ Workspace ▸ Shortcuts can give each a key.
- **In the file:** each board is its own `arkenda-board` block in the note. Board 1 keeps the properties an older
  Arkenda reads (`board-views`, `board-background`); board 2 and later use `board-views-2`, `board-background-2` and so on.
  Saving a board rewrites only its own block.
- **Older versions of Arkenda** read the first board and keep every other block byte for byte, so nothing is lost when they
  open or save the note. They do not show the other boards.
- **The MCP tools** (read and edit a whiteboard) take an optional `board` number (1 is the first board, and what you get without it; a board the note does not hold is refused). The other boards are kept byte for byte.

## Outline, layers, saved views and the minimap

- **Outline and layers** (top right) lists the board's **Frames**, **Groups** and **Elements**. Double-click a name to
  rename it, and use **Show**/**Hide** and **Lock**/**Unlock** on a row. A hidden layer is only hidden on this device
  (the board file and your other devices do not change), hiding a frame or group hides what it holds, and **Show all**
  brings everything back.
- **Saved views** (**Views**, top right) remember a place on the board. **Save view** stores the current one, a row
  takes you there, and **Remembers the hidden layers** says that the view also restores which layers were hidden. `Alt+1`
  to `Alt+9` go to the first nine views, and **Present** can show them as slides.
- **Show the minimap** shows the whole board in a corner; press or drag on it to move around.
- **Colour note cards by** colours the note cards on the board by **Status** or **First tag** (or **Nothing**); only
  note cards are coloured, and a tag has the same colour on every board.

These are in the command palette too (for example **Whiteboard: Show or hide the outline and layers**).

## Recovering unsaved changes

Edits to a board are also kept on this device a moment after you make them, and cleared once the note is saved. If
Arkenda stopped before the save (a crash, a power cut), the next time that board opens it says "Unsaved changes from
… were found on this device" with what they would change (added, removed, moved, changed), and offers:

- **Recover unsaved changes**: puts them on the board as one edit (one Undo brings the board back as it was saved) and
  saves them.
- **Discard**: forgets them.

Nothing is applied without your choice, and a board never waits for this to open. The copy is per device (never
synced), one per board, up to 5 MB, and it is dropped after 30 days. Changes made by another device after yours
are never overwritten: a copy older than the note's last save is ignored.

## Arrange

**Arrange** (the board's command palette, keyless: Settings ▸ Workspace ▸ Shortcuts can give each a key) lays out the elements
that connectors join:

- **Arrange as a tree** puts each parent above its children.
- **Arrange as a mind map** puts the root in the middle with its branches balanced on both sides.
- **Arrange as a flowchart** puts the steps in layers from the first to the last, and keeps working when the connectors
  form a loop.

It works on the selection when two or more elements are selected, else on the whole board. Only elements a connector
joins move; an element with no connector, a locked or hidden one stays where it is. The top-left corner of the arranged
elements stays where it was, frames carry what they hold, and the connectors are routed again afterwards (the ones that
go around elements included). The elements glide to their places (instantly with Motion off), and the whole arrangement
is one undo step. A board of more than 1,000 connected elements is not arranged: a message says so.

## Details: tags, properties and times

**Details** (the board's command palette) opens a panel for the selection:

- **Tags:** up to 20 per element, each up to 40 characters (letters, digits, `_`, `/` and `-`). A tag added with the
  panel applies to every selected element. A note search for `#tag` finds the board by the tags of its elements (they
  are not the note's own tags), **Find in the whiteboard** matches tags and property values, and **Colour note cards by ▸ First tag** uses the
  element's first tag.
- **Properties:** up to 20 key and value pairs of text (key up to 40 characters, value up to 500), for one element at a
  time.
- **Times:** when the element was created and last changed. The change time is set once per edit (one drag or one
  typing session), never by only looking at or moving around the board, and importing elements keeps the times they came
  with.

An older version of Arkenda opening the board keeps every tag, property and time as it is, and does not show them.
An agent can set tags and properties with `edit_whiteboard` (see the MCP guide).

## Comparing versions of a board

In History, comparing a version of a whiteboard note opens a visual comparison instead of text lines:

- The two boards sit **Side by side**, or as an **Overlay** (the current board with what was removed drawn dashed in red and
  the old place of what moved).
- Added elements are green, removed ones red, and moved or changed ones amber. A summary says how many ("3 added, 1
  removed, 4 changed") and lists each change; click one to zoom to its element.
- **Restore this element** brings one element back as the version had it (a removed one is added again) as one undoable
  edit of the board, after the current text is kept as a version. The rest of the board is not touched.
- **Text comparison** switches to the lines of the note's text. A board of a newer format shows the text comparison.
