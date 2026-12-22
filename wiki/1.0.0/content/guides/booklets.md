---
label: "Booklets"
description: "A booklet is a note that lists other notes, or single sections of them, in the order you choose, with a cover and placeholder prefixes. Create one, add notes or sections, order them by dragging, preview the cover and the contents, and export it to a PDF."
order: 19
tags: ["notes","booklets","export"]
---

# Booklets

A booklet lists notes, or single sections of notes, in the order you choose, so they can be put together as one
document. It is a note like any other: it syncs, shows in search and the note list, and its text stays yours.
The notes it lists are not copied or changed.

## Create a booklet

- Run **New booklet** in the command palette, or choose **New booklet** (the book button) in the note list's
  header. Type a title and choose **Create**: the booklet opens.
- On any note, open its **…** menu and choose **Add to booklet…**. Pick one of your booklets and the note is added
  at the end of it, with a short message ("Added to …"). With no booklet yet, the chooser offers to create one with
  this note in it.

## Add notes or sections

In the booklet, choose **Add notes or sections**:

1. Type in the search field to find notes by title. A short, scattered part of the title is enough (`mrc` finds
   "Mercado Nishiki").
2. Tick the notes you want. To take only part of a note, open the arrow beside it, which lists its headings, and
   tick the sections: a section is a heading with what is under it, sub-headings included.
3. The footer counts what you ticked ("4 selected"). Choose **Add**: the entries go to the end of the list in the
   order you ticked them.

A note may appear more than once, for instance whole and then again as one of its sections.

## Order the entries

The left side lists the entries in the order the export will use.

- **Drag** a row by its handle, with the mouse, a pen or a finger.
- Or use **Move up** and **Move down** on each row, which work with the keyboard.
- **Remove** takes an entry out of the booklet only. The note itself is not touched.

A section reads "Note › Heading". If a listed note is no longer there (deleted, or in the trash), its row stays as a
warning with **Remove** only; the booklet keeps it so you can restore the note, and the export will skip it and say so.

## Preview and options

On the right, **Preview** shows the cover (the title, today's date and your cover text) and the contents (the
entries' titles, in order, leaving out a note that is missing). **Options** has:

- **Placeholder prefixes.** A callout whose first line starts with one of these (by default "Imagen pendiente" and
  "Video sugerido") is a note to yourself, and the export will drop it. Add one with the field and **Enter**; remove
  one with its **×**. A booklet holds up to 20 prefixes of 80 characters.
- **Cover (Markdown).** Free text for the cover, up to 4,000 characters, with the preview following as you type. It
  shows text and images of your vault; an image from the web is never loaded.

On a phone, or in a narrow pane, the same screen is three tabs: **List**, **Options** and **Preview** (the cover text
is in **Options**, with a live preview under it), and the picker opens from the bottom.

## Export to PDF

Choose **Export PDF** in the booklet's header. Arkenda builds one document and opens the print dialog, where **Save
as PDF** makes the file (on Android, the system's print dialog). PDF is the only export format. Booklets have no
switch: they are always available on every platform, but a device that cannot print to a PDF says so ("This device
cannot print to a PDF."). The button is off while the booklet has nothing to export. The document is always light, A4,
and has:

- **A cover:** the title, today's date and your cover text, with its images.
- **The contents:** on its own page, the entries' titles in order, each a link to its page. Page numbers are not shown: the print
  engines of the webviews do not number the pages of a link reliably.
- **One page per entry:** a whole note, or a section (a heading with everything under it, sub-headings included).
  Each note's headings are numbered apart, so two notes that both have an "Introducción" never mix up.
- **Callouts as boxes**, with their label. A callout whose first line starts with one of the **placeholder
  prefixes** is a note to yourself and is **left out**.
- **Clean text:** the note's frontmatter is never printed, `[[wikilinks]]` print as the text they show (`[[x|alias]]`
  as `alias`), and an embed (`![[Note]]`) on a line of its own prints that note's text, one level deep (what that
  note embeds shows as text). At most 50 embeds of one entry are expanded; the rest show as text. A note without a
  title heading of its own gets its title in front.

An entry whose note is missing or in the trash, or whose heading the note no longer has, is **skipped**, and a message
under the header names what was left out. On Android the system print engine takes pages up to 32 MiB: a booklet over
that is built again with smaller pictures, and you are told when that happened; one still too large is refused, with
a message to remove some entries.

AI assistants can open the same print dialog with the `export_booklet` tool of the [MCP server](mcp.md), after your
confirmation.

## View as text

**View as text** shows the note's own text, and **View as booklet** brings you back. The list is written as a plain
list of links, so a device with an older Arkenda shows an ordinary note whose `[[links]]` still work:

```markdown
<!-- arkenda-booklet:list -->
- [[Honmachi — Introducción]]
- [[Templos]]
<!-- /arkenda-booklet:list -->
```

Below it a block marked `arkenda-booklet` holds the order, the options and the cover. Edit the list or the block by
hand only if you know the format: a line Arkenda cannot read is kept as it is and reported, never dropped.

## Limits and protection

- A booklet holds up to 500 entries. A change that would go over a limit is not saved, and you are told why.
- A booklet saved by a newer Arkenda is **read-only** here, with a notice, so nothing is lost. The same happens when
  the header of its block cannot be read, when the note is in the trash, and while the note is in a conflict: resolve
  the conflict in **View as text**.
