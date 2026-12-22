---
label: "The editor"
description: "Write in Arkenda's Markdown editor: the editor, split and preview views, the toolbar and the slash menu, completion for links, alerts and code, find and replace, tabs and panes, the minimap, tables, pasted links, comments and note history."
order: 5
tags: ["editor","markdown","toolbar","find","tabs","tables","history"]
---

# The editor

A note is a Markdown file, and the editor shows it as Markdown: the marks (`#`, `**`, `[[`) stay visible but dimmed, so
what you see is what is saved. The preview shows the same note rendered. This page is the tour of the editor itself;
the syntax it writes is in the [Markdown reference](markdown.md) and the keys are in
[Keyboard shortcuts](keyboard-shortcuts.md).

## Editor, split and preview

![The note in split view: the Markdown on the left, the preview on the right, the view switch at the top right of the tab row.](../images/editor-modes.png)

The view switch sits at the right of the tab row, with three buttons: **Editor**, **Split** (the Markdown and the
preview side by side) and **Preview**. `Ctrl+Alt+P` (`Cmd+Alt+P` on a Mac) steps through the three. The choice is
remembered on this device.

- **Split** highlights the preview block that holds the editor's cursor and scrolls it into view; a click on a block in
  the preview moves the cursor to its line. **Settings ▸ Editor ▸ Preview and images ▸ Scroll the editor and the
  preview together** turns the scrolling together on or off.
- **Preview** has no formatting toolbar. Its own row has the view switch on the left and **Find**, **Export**,
  **Details** and **…** (the note's menu) on the right; in a narrow pane Find and Export move into **…**.
- **On a phone** there is no split. One button in the note's header switches to the other view. A note you open shows
  its preview, and a new note opens in the editor; this choice is for the note you are in and is not saved as the
  device's view. See [Phones and tablets](phone-and-tablet.md).

![The note on a phone: the preview fills the screen, with the status and notebook chips under the header, and a pencil button at the top that switches to the editor.](../images/editor-phone.png)

## The toolbar and the selection bar

![The formatting toolbar with the Text style menu open, listing Normal text, Headings 1 to 6, Quote and Code block with their keys.](../images/editor-toolbar.png)

On a computer or a tablet, the row under the tabs has undo and redo, **Normal text ▾** (the block style at the cursor),
bold, italic and **•••** (strikethrough, inline code, highlight, subscript, superscript, clear formatting), **Lists ▾**,
link, `[[` note link, image or file, table and emoji, **Callout ▾**, **+ Insert ▾**, your plugins' buttons, **⋯** and
**Details**. When the pane gets narrow, buttons fold from the right into **⋯**. A button's tooltip shows its key. Where
the device has an on-device speech engine, a microphone button (**Dictate**) is added at the end of the row.

Choose what the row shows, in which order, and what each dropdown lists in **Settings ▸ Editor ▸ Toolbar buttons**.
The row is described in more detail in [The desktop layout](desktop-layout.md#the-toolbar-row).

Select text and a smaller bar shows above it with the most used formatting; `Alt+F10` moves the focus into it. Turn it
off in **Settings ▸ Editor ▸ Options ▸ Show formatting on selection**
([The selection bar](desktop-layout.md#the-selection-bar)). **Comment** is a button of the same bar.

On a phone, the toolbar is a row above the on-screen keyboard while you type: a **/** button for the slash menu, the
buttons for the text or the list at the cursor, **All tools** (the whole toolbar in a sheet) and **Hide keyboard**.

## The slash menu and block actions

![The slash menu open under a "/", with a filter field and the Basic blocks: headings, quote, code block, table, divider.](../images/editor-slash.png)

Type `/` at the start of a line, or after a space, and a menu of blocks opens at the cursor. Keep typing to filter it,
move with `↑` and `↓`, and press `Enter` (or click) to insert; `Tab` goes to the next group and `Esc` closes the menu
and keeps what you typed. On a phone it opens as a sheet above the keyboard bar. The groups are **Recently used**,
**Basic**, **Lists**, **Media**, **Embeds**, **Plugins** and **Snippets** (your [snippets](snippets.md)). The same list
is behind **+ Insert** in the toolbar and `Ctrl+/`.

Point at a line on a computer and two handles show in its margin. **+** (**Add a block below**) opens the same menu.
**⋮⋮** (**Block actions**, also `Ctrl+Alt+/`) offers **Turn into**, **Duplicate**, **Move up**, **Move down**,
**Format code block** on a code block, **Copy link to heading** on a heading, and **Delete**.

## Completion

A list opens as you type these; `Enter` takes the highlighted entry and `Esc` closes the list. `Ctrl+Space` opens it
by hand.

![Typing [[Bu lists the note Budget and, below it, Create note "Bu".](../images/editor-wikilink.png)

- **Note links.** After `[[`, the titles of your notes, the ones you opened lately first. `#` after the title lists that
  note's headings, `#^` lists its lines (choosing **Link to this line** marks the line with an id), and `|` starts the
  alias. The last entry, **Create note "…"**, makes the note and keeps the link. A title with a character a link cannot
  hold is shown as **Can't be linked**.

![Typing [! at the start of a line lists the alert types: Note, Tip, Important, Warning, Caution and more, each with its colour.](../images/editor-alert.png)

- **Alerts.** `[!` at the start of a line (or of a quote) lists the eleven alert types. Choosing one writes
  `> [!TIP]`, for example, and puts the cursor on the alert's first line. The [Markdown reference](markdown.md#callouts-alerts)
  has the syntax.
- **Code.** After the opening fence of a code block, ```` ```t ```` lists the languages the preview highlights. Inside
  the block, the language's own completion appears (CSS properties, HTML tags, the names in scope for JavaScript…).
- **Emoji.** In a note, use the emoji button of the toolbar or **Emoji** in the slash menu (a phone uses its own
  keyboard's emoji). Typing `:` and a shortcode (`:ro`) completes in the small Markdown boxes, such as the comment box,
  not in the note itself.

## Find and replace

![The find bar open with the replace row, the Match case, Whole word and Regular expression buttons, the scope chips and a count "2 of 2".](../images/editor-find.png)

`Ctrl+F` opens find; `Ctrl+H` (or `Ctrl+Alt+F`) opens it with the replace row. With text selected, the selection
becomes the query. `Enter` and `Shift+Enter` go to the next and the previous match, and `Esc` closes the bar.

- **Match case** (`Alt+C`), **Match whole word** (`Alt+W`), **Use regular expression** (`Alt+R`), **Preserve case**
  (`Alt+P`) and **Find in selection** (`Alt+L`).
- The chips **All**, **Text**, **Headings**, **Code**, **Links** and **Tasks** limit the search to that part of the
  Markdown.
- **Replace** changes the current match and **Replace all** changes them all. With a regular expression, **Replace
  all** first lists the matches ("Replace N matches?") and waits for **Replace all** or **Cancel**.
- **Search in vault ↗** takes the query to the search of every note (`Ctrl+Shift+F`).

In the preview, Find searches the rendered text and cannot replace.

## Tabs and panes

![Two note panes side by side, each with its own tab row, view switch and toolbar.](../images/editor-panes.png)

Each open note is a tab. The tab's menu has **Split right**, **Split down**, **Maximize pane**, **Restore panes**,
**Pin tab**, **Move to the next pane**, **Rename…** and **Close tab**. Drag a tab onto another pane to move it there, or
to a pane's edge to split that side; a window holds up to four panes on the desktop and two on a tablet. `Ctrl+Alt+\`
splits right and `Ctrl+Alt+Shift+\` splits down. `Ctrl+W` closes a tab, `Ctrl+Shift+T` reopens it and `Ctrl+Tab`
moves to the next one (the web has `Alt` forms of some of these). Wrapping, pinned tabs and the `Ctrl+Tab` order are in
**Settings ▸ Editor ▸ Tabs**. The full list is in [Keyboard shortcuts](keyboard-shortcuts.md#tabs-and-panes), and the
layout in [The desktop layout](desktop-layout.md#split-panes).

## The Markdown map

![The editor with a narrow map of the whole note at its right edge, and a tip naming the section under the pointer.](../images/editor-minimap.png)

The map is a small picture of the whole note along the editor's right edge. Click it or drag on it to scroll the note;
the mouse wheel over it scrolls the editor, and pointing at it names the section under the pointer. It is on by default
where the window is wide, off on a phone, and it hides on its own when the editor pane is too narrow for it, as in a
split view. **Settings ▸ Editor ▸ Markdown map** turns it on or off, turns the section name off, and sets the width
(48 to 160 px).

## Tables

![The cursor in a table: a bar above it with buttons to insert and delete rows and columns, align, and tidy the table.](../images/editor-table.png)

While the cursor is in a Markdown table, a bar shows above it with buttons to insert and delete rows and
columns, to align a column left, centre or right, and **Tidy table**. `Tab` and `Shift+Tab` move between cells (and
tidy the table), and `Tab` in the last cell adds a row. Each change is one undo
step. Merged cells and captions belong to extended tables, see
[Tables: merged cells and captions](markdown.md#tables-merged-cells-and-captions).

In the preview, pointing at (or tapping) a cell shows a handle left of its row and one above its column with the same
actions, and a **+** after the last row and column adds one.

## Links and paste

- **Insert a link** with the toolbar's link button or `Ctrl+K`; `[[` links to a note.
- **Paste a file or a screenshot** and it is attached to the note, as with drag and drop: see [Media](media.md).
- **Paste a web link** and, with **Page titles for pasted links** on (Settings ▸ Editor; off by default), it becomes
  `[Page title](url)` once the title is read. The paste is two undo steps, so one `Ctrl+Z` gives back the plain link,
  and the hint beside it offers **Undo title** and, for a YouTube or X link while embeds are on, **Show as card**. On the
  desktop app the app contacts the site of each pasted link to read its title; in the browser only links to apps are
  named. `Ctrl+Shift+V` pastes the plain text, and so does any paste inside code or a link.

## Comments

Select text and choose **Comment** in the selection bar, or press `Ctrl+Shift+M`. Comments sit beside the note, not in
its Markdown. See [Comments](comments.md).

## History

The **History** plugin (on by default) keeps the earlier versions of the open note. Run **Show note history** in the command
palette (`Ctrl+Shift+P`) to show its panel, by default in the right sidebar (a section below the others; **Give History its own tab** puts it on a tab of its own). While you edit, a version of the earlier text is kept at most every ten minutes. Versions are grouped by day; choose one to compare it
with the current text, side by side if you like. **Copy** copies the version, **Restore this version** puts it back
(the text it replaces is kept as a version too, and **Undo** brings it back), and you can pick single lines to restore.
**Name this version** gives it a name you can filter by. With the **Git** plugin on in a folder vault that is a git repository, its commits are listed too, and a filter
picks **Arkenda versions** or **Commits**.

![The History panel in the right sidebar listing four versions of the note under Today, with the diff of the selected one against the current text and the Restore this version button.](../images/editor-history.png)
