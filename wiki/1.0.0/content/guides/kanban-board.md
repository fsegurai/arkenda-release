---
label: "Kanban board"
description: "A board of your notes in columns by status: move a card with the mouse, the keyboard, a long press or Move to…, undo a move, narrow the board to a notebook, and use it on a phone."
order: 22
tags: ["notes","status","kanban","board","phone"]
---

# Kanban board

The **Kanban board** shows your notes in columns, one column per status. It is a different way to look at notes you
already have: a card is a note, and its column is the note's `status`. Nothing new is stored. A move writes the same
`status` line in the note's frontmatter that the note's own status control writes, and a note moved on the board
moves in the note list and everywhere else.

The board is on by default, with a switch at the end of **Settings ▸ Workspace** (**Kanban board**; a device that turned it off keeps it off). **Kanban** appears among
your views (in More on a phone, and in More on the desktop when you already arranged your sidebar) and in the command palette.

Three things share the word *kanban* and nothing else: this **board** of your notes by status, the ```` ```kanban ```` **block** inside one note (Settings ▸ Editor ▸ Markdown extensions), and the **Kanban widgets** you can place on a whiteboard.

## What it shows

- One column for each status in **Settings ▸ Workspace ▸ Statuses**, in that order, then **No status** last. An empty status keeps
  its column, so there is always somewhere to drop a card.
- A note whose status is not in the list gets a column of its own, with the status in italics.
- Every note outside the trash, as a card: its title, when it was updated and up to three tags. Selecting a card opens
  the note.
- Each column shows 20 cards and adds 20 more as you scroll to its end, or when you choose **Show more**. The number
  in the column header is always the full count.

## Moving a card

| How | What to do |
| --- | --- |
| Mouse | Drag the card to another column and let go. Escape cancels the drag. |
| Keyboard | Focus the card and press **Alt+Left** or **Alt+Right** to move it one column; the focus stays on the card. |
| Touch | Press and hold the card, then drag it. A sideways swipe scrolls the columns instead. |
| Move to… | Choose the **⋯** button on a card (or right-click it) and pick a status from the list; the current one is checked. **Clear status** moves it to No status. |
| Notebook | Drag a card onto a notebook in the sidebar to move the note to that notebook. Its status does not change. |

A card never moves until the note has been written. If the write is refused, the card stays where it is and the board
says so.

### Undo

After a move, a message at the bottom of the screen says **Moved “Title” to Done** with **Undo**; it stays for six
seconds. **Ctrl+Z** (**Cmd+Z** on a Mac) undoes the last move while the board has the focus and you are not typing in
a field. Undo writes the earlier status back, and does nothing if the note has changed since, so it never overwrites a
newer edit.

## Narrowing the board

The toolbar has two choices, both remembered on this device:

- **Notebook:** **All notebooks** first, then your notebooks. A notebook includes its sub-notebooks. A notebook that no
  longer exists reads as All notebooks.
- **Hide No status:** drops the No status column and its notes, which is useful in a large vault where most notes have
  no status yet.

While either is on, the count reads "9 of 42 notes".

## On a phone

On a phone the board shows one column per screen. Swipe sideways to go to the next column, or choose a chip at the top:
each chip is a column with its note count, and the one you are on is highlighted. The first time, a hint says **Hold a
card to move it**; choose **Got it** to dismiss it for good. The **⋯** button on every card opens **Move to…** as a
sheet, which needs no drag at all.

## High contrast and screen readers

While you drag, the column under the card gets a visible edge and a **Drop here** label in high contrast and in the
operating system's forced colours, so the target never relies on a tint alone. The column colours are only decoration:
every column also has its name and count. Moves made with the keyboard or the menu are announced with the new status.

## Not the same as

Three things in Arkenda are called kanban, and they are separate:

- **This board:** all your notes in columns by status, a view over the notes you already have.
- **The Markdown `kanban` block:** a board written inside one note, with a column for each heading and a card for each
  list item. See Settings ▸ Editor ▸ Markdown extensions.
- **The whiteboard's Kanban widget:** a board you draw on a whiteboard, with its own cards. It is part of that
  whiteboard.

They share no data: moving a card on one never changes the others.
