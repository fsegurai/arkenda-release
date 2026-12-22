---
label: "Introduction to whiteboards"
description: "What a whiteboard is, how to create one, the tools in the dock, the keyboard, touch and pen, export, and how older versions of Arkenda treat a board."
order: 26
tags: ["whiteboard","introduction","tools","keyboard","touch","pen","export"]
---

# Introduction to whiteboards

A whiteboard is a note you draw on: shapes, text, sticky notes, connectors, images and live cards on a canvas you can pan
and zoom. It is a note like any other. It lives in your vault, shows in the note list, syncs between your devices and has
a history. Nothing about it is stored anywhere else.

## Turn it on and create one

Whiteboards are on by default, with a switch at the end of **Settings ▸ Workspace** (**Whiteboard**; a device that turned it
off keeps it off). Then:

- In the sidebar, open **Whiteboards** and press **New whiteboard**.
- From the note list, **New ▸ Whiteboard**.
- From the command palette, **New whiteboard**.

If **Whiteboards** is missing from the sidebar it may be in **More**: the sidebar you already arranged stays as it was, and
a view added later starts in More until you pin it. The note list and the palette have it either way.

## The dock

The tools are in the dock at the bottom of the board. A small mark in the top corner of a button means it opens a flyout
of related tools; the button then shows the tool you used last. The letter at the bottom is the tool's key.

| Group | Tools |
| --- | --- |
| Select and move | Select (`V`), Hand (`H`), Lasso select (`Q`) |
| Draw | Shapes (`R` rectangle, `O` ellipse, `D` diamond, and triangle, hexagon, star, cylinder, cloud, callout, line and arrow, which have no key), Connector (`A`), Text (`T`), Sticky note (`S`), Pens (`P` pen, `M` highlighter, `L` laser, `B` fill bucket, `E` eraser), Frame (`F`) |
| Insert | The **+** menu: images (`I`), cards, widgets, diagrams, the mind map, templates and everything else you can put on a board |

Click a tool, then click or drag on the board. A selected element shows its handles and a bar above it with its colour,
stroke, text and actions. Undo and redo are at the top left, the layers, saved views and grid at the top right, and zoom at
the bottom right. **View as text** (above the board) shows the board as text you can read and edit; **View as board** comes
back.

Several tools, connectors, widgets and templates have their own guides: [Whiteboard connectors](whiteboard-connectors.md),
[Whiteboard layout, details and history](whiteboard-layout-and-details.md), [Whiteboard and Markdown](whiteboard-markdown.md)
and [Whiteboard widgets, media and templates](whiteboard-widgets.md).

## Keyboard

Press `?`, or the **?** button (bottom right; top right on a phone), to open the key list: Tools, Select & move, Edit,
Arrange and View, with the keys as they are set on your device. Tools without a key are in the insert menu and the command
palette, and **Settings ▸ Workspace ▸ Shortcuts** can give any of them a key. A few keys are fixed:

- `Tab` and `Shift+Tab` step through the elements; the arrows move the selection by 1, and `Shift` with an arrow by 10.
- `Enter` edits the selected text, or adds a note when nothing is selected. On a mind-map node, `Tab` adds a child and
  `Enter` a sibling.
- `Esc` clears the selection, or goes back to Select.
- Hold `Space` and drag (or drag with the middle button) to pan; the mouse wheel zooms.

## Finding your way around

- **Find in the whiteboard** (`Ctrl+F`) looks through the board's text.
- **Focus mode** (`Z`) turns on the app's zen mode and folds the dock to a handle; **Show or hide the tools** brings it back.
- **Present** (`Alt+P`) shows the frames or the saved views as full-screen slides; **Exit** or `Esc` leaves.
- The outline and layers, the saved views (`Alt+1` to `Alt+9` go to the first nine), the minimap and **Colour note cards
  by** (nothing, status or first tag) are described in [Whiteboard layout, details and history](whiteboard-layout-and-details.md).
- `G` cycles the grid (dots, lines, off) and the board's background can be changed (device, plain, dots, grid or graph
  paper); **Snap to grid** is in the palette.

## Touch and pen

- One finger draws or moves with the active tool; a second finger turns the gesture into a pan and a pinch zoom.
- With a pen, a resting palm is ignored while you draw.
- On a phone and on a touch screen the buttons are the app's 44 px targets, the key letters are hidden, and the dock scrolls
  sideways when it does not fit.

## High contrast

With **High contrast** on, the toolbars have outlined buttons, the selection frame and handles are drawn thicker, and the
active tool is marked with an outline as well as a colour. In Windows high-contrast themes the board takes the system colours.

## Export and import

The **Export** button (top right) saves the whole board, the selection, a frame or a region as **SVG** or **PNG**, copies the
board as a **Markdown** outline (**Copy as Markdown**), saves it as **JSON**, and writes a **PDF** with one frame, one saved
view or the whole board per page. It also imports JSON, Markdown, or a note as an outline (**Import JSON…**,
**Import Markdown…**, **Import a note as an outline…**).

## Older versions

A board is plain text in the note (an `arkenda-board` block), so it opens in any version of Arkenda and stays readable as
text. This version draws an element of a type it does not know (one a newer or another app wrote) as a dashed box,
**Unknown element (type)**, and keeps its line exactly as it was: saving the board never drops it or rewrites it. An older
version (0.5.x) also keeps the lines it does not understand when it saves the board; how it draws them, or whether it
shows them at all, depends on the version.

## Three different "kanbans"

A Kanban board over your notes, a `kanban` block in a note, and the Kanban widget on a whiteboard are three different
things that share no data. See [Kanban board](kanban-board.md).
