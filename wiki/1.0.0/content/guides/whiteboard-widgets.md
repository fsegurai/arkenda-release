---
label: "Whiteboard widgets, media and templates"
description: "PDF cards, live checklists, kanban boards and calendars on a whiteboard; crop, mask and annotate a picture; the insert menu, mind maps, templates and note links."
order: 28
tags: ["whiteboard","widgets","pdf","kanban","checklist","calendar","mind map","templates"]
---

# Whiteboard widgets, media and templates

## Insert menu

The **Insert** button of the dock (the last entry of its flyout, "Search everything to insert…"), or the command
palette's **Whiteboard: Insert…**, lists everything a board can add in one searchable menu: shapes, media, cards,
widgets, diagrams, a mind map, a comment on the selection (when comments are on) and the templates, each with a small
preview of what it places. The **Diagrams** group holds **Mermaid diagram** and four ready-made presets: **Database**,
**Server**, **Browser** and **Device**.

## Emoji, icons and your shape library

- **Insert an emoji or icon** (palette: **Whiteboard: Insert emoji or icon**) searches the **Icons** and **Emoji** lists; **Enter**
  places the one you picked in the middle of the view.
- **Save selection to library** keeps the selected shapes as a reusable shape, and **Insert from library** searches your
  saved shapes (type a name to rename or delete one). The library is the same on every device, and boards that already
  use a shape keep their own copies when you delete it. A shape can hold up to 500 elements and 64 KB, and the library
  up to 100 shapes and 2 MB.

## Widgets

Each widget is its own element type, so an older version of Arkenda opening the board keeps it as it is and shows a
placeholder.

- **PDF card:** one page of a PDF of your vault (or a file you add). The page is drawn only when the card is on screen.
  Use the arrows on the card to change the page, double-click it to open the PDF in the viewer at that page. Exported
  to SVG or PNG it is the page as a picture, or a labelled box when the page cannot be drawn.
- **Checklist:** items you tick on the board, one per line (`[ ] item`). **Checklist linked to a note** shows the tasks
  of a note instead; ticking one writes only that task's line in the note.
- **Kanban:** columns (`## Column`) and cards (`- card`). **Kanban linked to a note** shows the note's first kanban
  block; the arrows on a card move it between columns and
  rewrite only that block of the note.
- **Calendar:** a month or a week of the vault's events and tasks with a date, read-only. Click a day to open its
  entry, or to choose one when the day holds several.

On a published site, a checklist or kanban linked to a note the site does not publish, every calendar, and a PDF card
whose file is not published are drawn as neutral boxes.

## Pictures: crop, mask and annotate

Select a picture: the property bar offers **Crop image** and **Annotate image**, and, under Shape, a **Mask** (rounded
rectangle, circle, diamond, triangle, hexagon or star).

- **Crop:** drag the handles, or the inside of the crop to move it. Enter keeps it, Escape cancels, R resets it. The
  picture keeps its scale; only the box changes.
- **Mask:** clips the picture to the shape on the board and in every export.
- **Annotate:** draw with the pen or, with H, the highlighter; 1 to 6 pick a colour. The strokes belong to the picture,
  so they move and scale with it.

## Mind maps, templates and note links

- **Mind map:** Insert ▸ Mind map starts one. With a node selected, **Tab** adds a child and **Enter** a sibling, and
  the whole map is laid out again. **Delete** removes a node; a node with children asks first and removes the branch.
- **Templates:** flowchart, mind map, retrospective, kanban sketch, weekly plan and slides. A template is placed at
  the middle of the view as one undo step.
- **Show note links** (palette): dashed lines between note cards whose notes link to each other. They are computed
  from the vault, never saved, and a big board shows at most 200 lines.
