---
label: "Whiteboard and Markdown"
description: "Put formatted Markdown, a note's heading or block, and a Mermaid diagram on a whiteboard; type [[ to link notes in a text, a sticky or a card; turn an outline into a connected tree."
order: 16
tags: ["whiteboard","markdown","links","mermaid"]
---

# Whiteboard and Markdown

A whiteboard can hold more than boxes and arrows: its cards read and draw Markdown the way a note's preview does.

- **Markdown card** (Insert ▸ Markdown card): double-click to write Markdown, up to 20,000 characters (Ctrl or Cmd
  plus Enter finishes). It shows headings, lists, tasks, tables and highlighted code, drawn like a note's preview;
  scripts and raw HTML never run. Exported to SVG or PNG it is a still picture of its text, with no live parts.
- **Links in text:** type `[[` in a text, a sticky or a Markdown card to choose a note by title. The link shows
  underlined; click it (Ctrl or Cmd plus click while editing) to open the note. These links count as backlinks of the
  note, like the links of a note.
- **Transclusion** (Insert ▸ Transclude a note section): type `[[Note#Heading]]` or `[[Note#^block]]`. The board
  shows that heading's section or that block, live; click its title to open the note. A note or a section that is
  gone shows a "Not found" box. On a published site, the section of a note the site does not publish
  is replaced by "Linked content is not shown".
- **Import Markdown…** (Export menu): a Markdown file, or **Import a note as an outline…**, turns headings and nested
  lists into a tree from left to right, with a box per heading or item and a connector from each parent to its
  children. **Frame each top-level heading** adds a frame around each tree. One import is one undo step, and it takes
  up to 500 headings and items and 1 MB of text.
- **Mermaid diagram** (Insert ▸ Mermaid diagram): double-click to write the diagram. It is drawn by the Diagrams
  plugin and exports as a picture; a mistake shows Mermaid's message. With the plugin off, the element shows its
  source and a hint.

## Editing a note from the board

A **note card**, and a transclusion, can be edited where it sits: double-click it (or press Enter on it) and write
Markdown; Ctrl or Cmd plus Enter, or clicking away, saves, and Escape cancels. Typing `[[` completes with note titles.
Click the title strip to open the note instead.

- **Where it is saved:** in the note itself, through its own save, not in the board. A note card edits the note's whole
  text; a transclusion edits only the heading section or the block it shows, and the rest of the note, its properties
  included, stays exactly as it was. A block keeps its `^id`: an edit that removes it is not saved, and the editor
  stays open on what you wrote.
- **Undo:** the board's Undo does not undo it. The note has its own history (the History panel), and a toast says so
  after each save.
- **If the note changed meanwhile:** nothing is overwritten. "The note changed" offers **Keep mine** (your text is
  written over the note as it is now, as a new version, so the other one stays in the history) or **Back to editing**
  (Cancel, Escape or a click outside: the editor opens again with your text, nothing is dropped). For a transclusion, a
  change in another part of the note is no conflict.
- **Reload:** the editor has a **Reload** button over its top-right corner. It shows the note as it is now, and asks
  first when that would drop text you typed (**Back to editing** keeps it).
- **When it only opens the note:** a read-only board, a locked card, while presenting, a trashed note, a part too long to edit here
  (100,000 characters), or a note that mixes line endings.

An older version of Arkenda opening the board keeps these elements as they are and shows a placeholder.
