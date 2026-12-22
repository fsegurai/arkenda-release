---
label: "Markdown reference"
description: "Every syntax Arkenda renders, each with its source and what it shows: Markdown basics, frontmatter, wikilinks and embeds, callouts, tasks, footnotes, math, diagrams, maps, timelines, spoilers, merged cells, smart typography and more; which ones are extensions you can turn off, and what each export does with them."
order: 6
tags: ["notes","markdown","reference","extensions","export"]
---

# Markdown reference

A note is a Markdown text, optionally starting with a block of frontmatter. This page lists every syntax Arkenda
shows in the preview, with the source you type and what it renders as. A note never changes because of how it is
shown: the file is always the Markdown you wrote, so a syntax your device does not render shows as the text you typed.

Three kinds of syntax are covered:

- **Built in:** CommonMark and GitHub Flavored Markdown (GFM), plus the links, callouts, tasks, footnotes and other
  syntax below that are always on.
- **Extensions:** optional syntax you can turn on or off in **Settings ▸ Editor ▸ Markdown extensions**. They are
  [listed in one table](#the-extensions-at-a-glance), with the default of each.
- **Plugins:** math, diagrams and emoji, added by built-in plugins (**Settings ▸ Plugins**).

## CommonMark and GFM

The usual Markdown works as everywhere else:

````markdown
# Heading 1
###### Heading 6

**bold**, *italic*, ~~strikethrough~~ and `inline code`

> A quote.

- A bullet
  - A nested bullet

1. A numbered item
2. Another

[A link](https://example.com) and ![alt text](https://example.com/picture.png)

---

| Left | Right |
| :--- | ----: |
| a    |     1 |
````

It renders as headings, styled text, a block quote, bullet and numbered lists, a link, an image, a horizontal rule
and a table. Fenced blocks (` ``` ` and `~~~`) and inline code are literal: nothing inside them is read as a link,
tag or task. `==highlighted==` text is shown with a marker; a line that is only `[toc]` becomes the note's table of
contents, linked to its headings (`[toc:2]` lists the first two levels).

## Frontmatter and properties

A note may start with one YAML block between two `---` lines. Write only the keys that are set:

````markdown
---
tags: [project, ideas]
status: in-progress
pinned: true
due: 2026-11-01
---
The body starts here.
````

Its keys are the note's properties. Arkenda reads `tags`, `pinned`, `status`,
`type`, `start`, `end`, `due`, `allDay`, `created` and `id` (the note's id, written by the app: never change it). Any
other key with a text, number, checkbox or list-of-text value is kept and shown as a custom property. Editing a note's
properties changes only those lines of the block; keys the app does not know stay untouched.

## Wikilinks and embeds

````markdown
See [[Meeting notes]], [[Meeting notes|the meeting]], [[Meeting notes#Decisions]]
or one line: [[Meeting notes#^budget]].

![[Meeting notes]]
![[diagram.png]]
````

- `[[Note]]` links to the note with that title; `[[Note|alias]]` shows the alias; `[[Note#Heading]]` links to a heading.
- `[[Note#^id]]` links to the line of that note that ends with ` ^id` (letters, digits and dashes).
- `![[Note]]` shows another note, or an attachment such as an image, in place.
- A `#tag` in the text (letters, digits, `_`, `-` and `/` for nesting, as in `#project/alpha`) is a tag when it follows
  a space, a `(` or the start of a line. The `tags` key of the frontmatter holds the same kind of value.

### Renaming a note

Links name a note by its title, so renaming a note would leave the links to its old title unresolved. When you rename
a note that other notes link to, Arkenda counts those links first and, after the rename, offers **Update links**:
"Renamed. 5 links in 3 notes still use the old title." Nothing is written until you choose it; let the message go to
keep the links as they are.

- **What changes:** only the target of each link and embed that named the old title, in any case: `[[Old]]`,
  `[[Old|alias]]`, `[[Old#Heading]]`, `[[Old#^id]]` and `![[Old]]` become `[[New title]]`, `[[New title|alias]]` and
  so on. The alias, the heading, the block id and the `!` stay, and so does everything else in the note. Links inside
  code are not links and are left alone. The new title is written as you typed it.
- **Who owns the old title:** when two notes share a title, the most recently updated one is the one the links reach.
  Renaming the other one offers nothing, and nothing is offered when the old title only changed in case.
- **One batch, with Undo:** the update is one batch. Each note's earlier text is first kept as a version (shown in the History panel),
  the note is written only after that, and a note edited while the update ran is read again,
  never overwritten. A note whose version cannot be kept is left as it is and reported. A message then says
  "Updated 5 links in 3 notes" with **Undo**, which puts every note of the batch back to its text before the update;
  a note you edited since is restored too, and its current text stays in its history.
- **Where it applies:** renaming from the note header, a tab, the title bar or the phone's note band, in the browser
  vault and in a folder vault alike. Links inside whiteboard cards are not rewritten. Renames made by an AI assistant
  through the local MCP server are silent: they offer nothing.

## Callouts (alerts)

````markdown
> [!TIP]
> Save often.
````

It renders as a coloured box with a title in the app's language. The types are `note`, `tip`,
`important`, `warning`, `caution`, `success`, `info`, `question`, `danger`, `example` and `quote`. The editor's `[!`
completion and insert menu write them for you.

## Tasks

````markdown
- [ ] Open task
- [x] Done task 📅 2026-11-01 ✅ 2026-10-30
````

A list item with a checkbox is a task, shown as a box you can tick in the preview. Tasks in code blocks are not tasks.
`📅 YYYY-MM-DD` (also `📆`, `🗓`) is the due date, `⏳ YYYY-MM-DD` (also `⌛`) the scheduled date and
`✅ YYYY-MM-DD` the done date.

## Footnotes

````markdown
This needs a source[^1].

[^1]: The footnote text.
````

The reference becomes a numbered link to the footnote text. A footnote reference is never read as a superscript.

## Math, diagrams and emoji (plugins)

These are added by built-in plugins, so they follow the plugin's switch in **Settings ▸ Plugins**.

<!-- generated:markdown-plugins -->
| Plugin | Syntax | What it does | Example |
|---|---|---|---|
| Math | `$formula$` | Inline math in LaTeX syntax, drawn with KaTeX. The dollar signs touch the formula. | `The area is $\pi r^2$.` |
| Math | `$$ ⏎ formula ⏎ $$` | A block of math on its own lines, centred. | `$$ ⏎ \int_0^1 x^2\,dx = \tfrac{1}{3} ⏎ $$` |
| Diagrams | ```` ```mermaid ```` | A Mermaid diagram (flowchart, sequence, Gantt and the other Mermaid types) drawn in the preview. | ```` ```mermaid ⏎ flowchart LR ⏎   A --> B ⏎ ``` ```` |
| Emoji | `:shortcode:` | A shortcode between colons is shown as the emoji it names. | `Shipped :rocket:` |
<!-- /generated:markdown-plugins -->

- **Math** is drawn with KaTeX: inline between single dollar signs touching the formula, or in a centred block on
  its own lines.
- **Diagrams** are [Mermaid](https://mermaid.js.org) diagrams (flowchart, sequence, Gantt and the other Mermaid
  types) drawn in the preview. Settings ▸ Editor ▸ Markdown extensions ▸ **Save diagrams** adds SVG and PNG buttons
  to each drawn diagram.
- **Emoji** shows a `:shortcode:` between colons as the emoji it names.

## The extensions at a glance

Every extension below can be turned on or off in **Settings ▸ Editor ▸ Markdown extensions** (the page also lists
a sample of each, an insert-menu entry for the blocks that have one, and a switch for keeping a choice on this device
only). Each one loads only while it is on. With one off, or on a device or app that does not know it, the syntax
shows as plain Markdown. The table is generated from Arkenda's own list of extensions, so it matches the app.

<!-- generated:markdown-extensions -->
| Extension | Group | Default | What it adds | Syntax |
|---|---|---|---|---|
| Spoilers | Blocks | On | A block whose body is hidden until the reader reveals it; `title:` names the hidden part. | ```` ```spoiler ⏎ title: Ending ⏎ --- ⏎ The butler did it. ⏎ ``` ```` |
| Tabs | Blocks | On | Tabbed content: each tab starts with a `label:` line and tabs are separated by `---`. | ```` ```tabs ⏎ label: One ⏎  ⏎ First tab ⏎ --- ⏎ label: Two ⏎  ⏎ Second tab ⏎ ``` ```` |
| Accordions | Blocks | On | A collapsible section with a `title:`, closed until the reader opens it. | ```` ```accordion ⏎ title: Details ⏎ --- ⏎ Opens and closes. ⏎ ``` ```` |
| Kanban blocks | Blocks | On | A board of columns (`## Column`) holding cards (`- Card`), with `@person` and `!priority` marks. | ```` ```kanban ⏎ ## To do ⏎ - Draft @ana !high ⏎  ⏎ ## Done ⏎ - Outline ⏎ ``` ```` |
| Slides | Blocks | On | A presentation: slides separated by `---` after a `title:` header, shown by the slide player. | ```` ```presentation ⏎ title: Review ⏎ --- ⏎ # First slide ⏎ --- ⏎ ## Second slide ⏎ ``` ```` |
| Code block titles and marked lines | Blocks | On | Code blocks with a `title="..."`, highlighted lines (`{2}` or `{1,3-4}`) and `showLineNumbers` after the language. | ```` ```ts title="app.ts" {2} showLineNumbers ⏎ const a = 1; ⏎ const b = 2; ⏎ ``` ```` |
| Lettered and Roman lists | Blocks | On | Lettered (`a.`) and Roman (`i.`) ordered lists besides the numbered ones. | `a. First ⏎ b. Second ⏎  ⏎ i. One ⏎ ii. Two` |
| YouTube and X cards | Blocks | Off | A video or post URL alone on a line becomes an embedded card (YouTube, X). | `https://www.youtube.com/watch?v=…` |
| Smart typography | Inline text | On | Straight quotes, `--`, `---` and `...` become curly quotes, dashes and an ellipsis when shown. | `"Quotes" -- dashes --- and...` |
| Inserted, superscript and subscript text | Inline text | On | Inserted text (`++text++`), superscript (`x^2^`) and subscript (`H~2~O`). | `++inserted++ x^2^ H~2~O` |
| Merged table cells | Tables | On | Tables with a `[Caption]` line before them and merged cells (`\|\|` joins a cell with the next one). | `[Sales] ⏎ \| Region \|\| Total \| ⏎ \| ------ \| --- \| ----- \| ⏎ \| North  \| Q1  \| 10    \|` |
| Timelines | Diagrams and maps | On | A vertical timeline: events separated by `---`, each with a `date:` and a `##` title. | ```` ```timeline ⏎ --- ⏎ date: "2026-01-01" ⏎  ⏎ ## Launch ⏎ ``` ```` |
| Maps | Diagrams and maps | On | A map block placed by `lat:` and `lon:` (and `zoom:`); it loads when the reader asks, by default. | ```` ```map ⏎ lat: 9.9281 ⏎ lon: -84.0907 ⏎ zoom: 12 ⏎ ``` ```` |
| Save diagrams | Diagrams and maps | On | A `mermaid` fenced block becomes a diagram in exported pages. | ```` ```mermaid ⏎ graph LR ⏎   A --> B ⏎ ``` ```` |
<!-- /generated:markdown-extensions -->

## Blocks

### Spoilers

````markdown
```spoiler
title: Ending
---
The butler did it.
```
````

A block whose text stays hidden until you click it or activate it with the keyboard. `title:` names the hidden part.

### Tabs

````markdown
```tabs
label: One

First tab
---
label: Two

Second tab
```
````

Sections shown as tabs, one at a time; each section starts with a `label:` line and sections are separated by `---`.
The selected tab is not saved.

### Accordions

````markdown
```accordion
title: Details
---
Opens and closes.
```
````

A titled block that opens and closes. Besides `title:`, a block can name `expanded:` (open at first), `group:` (opening
one closes the others of the group) and `variant:`.

### Kanban blocks

````markdown
```kanban
## To do
- Draft @ana !high

## Done
- Outline
```
````

A board inside a note: one column per `##` heading, one card per list item. A card can carry `@person`, a priority
such as `!high`, `due:` and `#tag`; a column heading can carry `{color: …, wip: 3, collapsed}`. The block shows as a
board, a table or a list. Cards cannot be moved in the preview, so the board never shows what the note does not say.
(The [Kanban board](kanban-board.md) view of your notes by status is a different feature.)

### Slides

````markdown
```presentation
title: Review
---
# First slide
---
## Second slide
```
````

A presentation: the first section holds the deck's `title:`, then slides separated by `---`, shown one at a time with
previous and next, an overview and full screen. It never plays by itself.

### Code block titles and marked lines

````markdown
```ts title="app.ts" {2} showLineNumbers
const a = 1;
const b = 2;
```
````

A code block with a title (`title="app.ts"` or `[app.ts]`), highlighted lines (`{1,4-6}`, also `mark=`, `ins=`,
`del=` and `focus=`), line numbers (`showLineNumbers`), `[!code …]` line comments and `::: code-group` tabs. Every
block gets a header row with its title (or the language's name). With the extension off, the extra words are ignored
and the block is plain code.

### Lettered and Roman lists

````markdown
a. First
b. Second

i. One
ii. Two
````

Ordered lists numbered with letters (`a.`, `A)`) or Roman numerals (`i.`, `IV.`); numbers that skip are kept as
written. With the extension off, such a list is a paragraph.

### YouTube and X cards (Embeds)

````markdown
https://www.youtube.com/watch?v=…
````

A YouTube video or a post on X linked alone on its paragraph or list item (a bare link, or `[text](url)` alone on its
line) shows as a card; a click plays the video or shows the post in a sandboxed frame. The note keeps the plain link.
This extension (listed as **YouTube and X cards**) is **off by default**, because it contacts video sites. A link inside a sentence or a table cell stays a link.

## Inline text

### Smart typography

````markdown
"Quotes" -- dashes --- and...
````

Curly quotes, en and em dashes (`--`, `---`) and an ellipsis (`...`) in the rendered note; the file keeps what you
typed. Code, math and diagrams are left alone. `(:name:)` symbol shortcodes such as `(:check:)` come with it.

### Inserted, superscript and subscript

````markdown
++inserted++ x^2^ H~2~O
````

Inserted text, superscript and subscript, with no spaces inside. `~~strike~~` stays strikethrough.

## Tables: merged cells and captions

````markdown
[Sales]
| Region || Total |
| ------ | --- | ----- |
| North  | Q1  | 10    |
````

A `[Caption]` line right above a table gives it a caption; `||` joins a cell with the next one (it spans two columns)
and a cell ending in `^^` merges into the cell above. Plain tables keep working. With the extension off, a merged
cell shows as an empty cell or `^^`.

## Diagrams and maps

### Timelines

````markdown
```timeline
---
date: "2026-01-01"

## Launch
```
````

Dated events along a line: events are separated by `---`, each with a `date:` and a `##` title. Dates and controls
follow the app's language.

### Maps

````markdown
```map
lat: 9.9281
lon: -84.0907
zoom: 12
```
````

A map of the place from OpenStreetMap. By default a map waits for a click (**Load map**) before it fetches any tile.
The [Maps guide](maps.md) covers several places, routes, areas, the picker and what a map sends.

## Comments

Comments sit beside a note, never inside its text: select text, a section or the whole note and write in the Comments
panel. There is no comment syntax to type, and a note's Markdown never contains its comments. The older typed comment
syntax (a `comments` fence and `:::comment`) is retired and shows as plain text. See [Comments](comments.md).

## What the exports do with each syntax

A note exports as a web page (HTML), as a PDF (printed from that page), as plain text, and a zip can carry the
note's own Markdown file, the files it links to and the notes it links to. The Markdown file is your note unchanged,
so every syntax is kept exactly as typed.

The HTML page is made by the same renderer as the preview, then made static: nothing active or remote stays in it.
The PDF is that page printed, and the plain-text export is that page without its markup (math as its source, a diagram
as a `[diagram]` placeholder). What the page shows for each syntax:

| Syntax | In the exported page |
|---|---|
| CommonMark and GFM, tables, code | Rendered, with code highlighted. |
| Wikilinks | A link to the exported page of the note, when that note is exported; otherwise text. |
| Callouts, tasks, footnotes, `==highlight==`, `[toc]` | Rendered; the table of contents links to the page's headings. |
| Frontmatter | Not shown in the body; the tags of the note appear in the page header. |
| Math | Rendered as MathML, which the browser draws without extra fonts. |
| Diagrams (Mermaid) | Drawn as inline SVG. The SVG and PNG buttons of **Save diagrams** are not in the page. |
| Emoji shortcodes | The emoji. |
| Maps | Not drawn (an export contacts no tile server): a map block's places are written as text, a heading and a list; a block that does not parse stays code. |
| Spoilers, tabs, accordions, kanban blocks, slides, timelines | Not rendered: the block stays a code block with its source. |
| Code block titles and marked lines | The block is plain code; the extra words are ignored. |
| Lettered and Roman lists, merged cells, inserted, superscript and subscript text, smart typography | Not applied: the characters show as typed (a lettered list is a paragraph). |
| Embeds (YouTube and X) | The link stays a plain link: exports, print and the editor are unchanged. |
| Comments | Not part of the note's Markdown; the page has a Comments section only when you choose to include comments. |

## For AI assistants

The MCP server's `markdown_guide` tool gives an assistant the same reference as data: the basics, every extension
with its purpose, its syntax and whether it is on in the open vault, and the syntax of the plugins you chose to share.
See [MCP server](mcp.md).
