---
label: "The desktop layout"
description: "On a window wider than 1023 px (the desktop app, and the web app on a large screen; a tablet shares most of it), Arkenda shows four panes side by side: the sidebar on the left, the note list, the note with its tabs…"
order: 2
tags: ["desktop","layout","windows"]
---

# The desktop layout

On a window wider than 1023 px (the desktop app, and the web app on a large screen; a tablet
shares most of it), Arkenda shows four panes side by side: the **sidebar** on the left, the **note
list**, the **note** with its tabs and toolbar, and the **inspector** on the right (Outline,
Backlinks and plugin panels). A window 721 to 1023 px wide used with a mouse or a trackpad keeps
this layout too. Phones, and tablets held upright, have their own: see
[Phones and tablets](phone-and-tablet.md).

Keys below are written for Windows and Linux; on macOS read ⌘ for Ctrl. The full list is in
[Keyboard shortcuts](keyboard-shortcuts.md), and every key can be changed in **Settings ▸
Keyboard**.

## Panes, and collapsing them

Each pane can be resized by dragging its edge. Widths are remembered on this device.

| Pane | Starts at | Narrowest |
| --- | --- | --- |
| Sidebar | 220 px | 180 px |
| Note list | 280 px | 220 px |
| Inspector | 260 px | 240 px |

### The sidebar, docked or hidden

The sidebar is either **docked** (a pane with its own width) or **hidden** (no width at all). It has no
icon rail any more: when it is hidden the note takes the space.

- **Hide** it with the « button on its edge (shown on hover and focus), `Ctrl+\`, the status bar's sidebar toggle,
  the title bar's sidebar button, or by dragging it narrower than 180 px.
- **The card:** while it is hidden, rest the pointer on the window's left edge (the first few pixels) and the whole
  sidebar floats over the content as a card, without moving it. The card stays while it or a menu opened from it
  has the focus, and closes when the pointer leaves it, on Esc, on a click outside, or after you choose
  something. On a touch screen, swipe in from the left edge, or use the title bar's button.
- **Dock it again** with the pin on the card, `Ctrl+\` again, or the status bar's or the title bar's toggle.
- **On its own:** a window narrower than 1100 px, and a touch-first device (a tablet on its side), start with the
  sidebar hidden. Widening the window never docks a sidebar you hid yourself.
- **Focus:** hiding moves the focus to the toggle that brings it back; the card gives it back to where it was.
- **Sections:** the sidebar is a list of sections: **Views**, **Notebooks**, **Statuses** and **Tags**, plus any
  panel you move there (the vault map and the mini calendar, for instance). **Customize sidebars…** (the button at the
  foot of the sidebar; also in **Settings ▸ Workspace ▸ Panels and status bar ▸ Sidebars**) opens one list for
  both sidebars and the note list: show or hide a section, move it to the other side, change its order, and for the
  right sidebar choose **Own tab** or **Stacked** in the Panels tab. Only Views stays where it is. The choices
  belong to this device.
- **Notebooks:** clicking a notebook opens its notes and never folds it; only the arrow expands or collapses its
  sub-notebooks (with the keyboard, Enter opens and Left and Right fold).
- **Move notes by dragging:** on the desktop, drag a note from the list onto a notebook in the sidebar to move it there; with notes selected, drag one of them to move them all. Touch screens and the keyboard use **Move to notebook…** instead. If a note cannot be moved, the move stops and says how many were moved before it. On the Kanban board, dragging a card onto a notebook in the sidebar moves its note there too and leaves its status as it is; dropped on a lane, it changes the status as before.

### Views and More

- **Views in the sidebar:** the Views list shows the views you pinned. By default these are **Inbox** (always first),
  **All notes**, **Today** (while Todos or Calendar is on, as they are by default), **Today's note**, **Media**, and
  the views of the features that are on (Kanban, Calendar, Todos, Whiteboards).
- **More** opens a launcher with every other view: Dashboard, Pinned, Unfiled and Trash by default, the views of
  plugins that add one, and any view you unpinned. A view added later starts there too. Its second group, **In the
  sidebar**, lists the pinned ones.
- **Pin or unpin:** the pin on a tile in More keeps that view in the sidebar or sends it back to More.
  A pinned view's menu in the sidebar (right-click, `Shift+F10` or the Menu key) has **Move to More**,
  and the Views list in **Customize sidebars** has a checkbox per view. Pins belong to this device and are never
  synced; the order (**Move up**, **Move down**, or Alt+Up and Alt+Down in Customize sidebars) applies to the pinned views.
- **Keyboard:** in More, the arrow keys move between the tiles, Home and End go to the first and the
  last, Tab reaches the tile's pin, and Esc closes it and puts the focus back on More.
- **Where you are:** a view you opened from More marks **More** as the current place ("More, Calendar
  is open").
- The phone and the tablet keep their own navigation: the bottom bar and More; see [Phones and tablets](phone-and-tablet.md).

### The note list

- **Collapse** with the « button in the list's header, `Ctrl+Shift+\`, the status bar's list toggle,
  or by dragging it narrower than 220 px.
- **Collapsed**, it is gone, and a **☰ All notes · N** button at the start of the tab row (or at the
  top of a list page) names the list you are in.
- **Peek:** click that button, or rest the pointer on it for 300 ms: the list slides in over the
  content. Choosing a note opens it and closes the list, with the focus in the editor.
- **Restore** with the pin in the peek, `Ctrl+Shift+\` again, or the status bar's toggle.
- The list never collapses on its own.

### The inspector

`Ctrl+Alt+B` or the status bar shows and hides it. On the desktop it hides on its own while the window
is narrower than 1200 px; on a tablet it stays as you left it.

## The tab row

The open note is the active tab of its pane's tab row, and that row is the note's only header:

- **Left:** ☰ All notes (while the list is collapsed), then the tabs. Tabs shrink before the row
  scrolls.
- **Right:** who else is here, **Find**, the edit/preview switch, pin, delete, **…** (the note's
  menu) and zen. In a narrow pane, Find and zen fold away first, then pin and delete (both are also
  in **…**).

**Rename** a note in its tab: double-click it, press F2 on it, or choose **Rename…** in the tab's
menu or in **…**. Enter saves, Esc cancels.

Choosing a tab moves the focus into its note. Closing one gives the focus to the next tab.

**Tab rows.** With **Wrap tabs onto more rows** on (Settings ▸ Editor ▸ Tabs), tabs that do not fit continue on a new
row, up to **Max rows**; the rest go behind a **+N** button that lists every tab. **Pinned tabs** can lead the
row (the default) or have a thinner row of their own, and **Pinned tab labels** shows them as their name or
only their icon.

**Terminal tabs.** In the desktop app (the terminal is off until you turn it on in Settings ▸ Workspace), a terminal can open as a tab of the editor instead of the bottom panel:
**Settings ▸ Workspace ▸ Terminal ▸ Where and when ▸ New terminals open in** (**Tab** or **Bottom panel**).
Closing a terminal tab that runs a program asks first (turn that off with **Ask before ending a running
program**).

Ctrl+Tab goes to the next tab, or to the one you used before it when **Ctrl+Tab order** is
**Recent** (Settings ▸ Editor ▸ Tabs; see [Keyboard shortcuts](keyboard-shortcuts.md)).

The note's **Details** are closed by default; open them from the toolbar's **Details** button (the preview
bar has one too). Details is a pane beside the note with its tags, properties, dates, connections, attachments, file
and version history. What the status bar already shows (the save state, status, notebook, cursor position and
words) is not repeated there. Your choice is remembered.

## The toolbar row

One row under the tabs, left to right:

- undo and redo;
- **Normal text ▾**: the paragraph or heading at the cursor, and the menu to change it;
- **B**, **I**, and **•••** (strikethrough, inline code, highlight, subscript, superscript, clear
  formatting);
- **Lists ▾**: bullets, numbers, tasks, indent, outdent;
- link, `[[` note link, image or file, table, emoji;
- **Callout ▾**: the eleven kinds; with text selected, it wraps the selection;
- **+ Insert ▾**: everything the "/" menu offers;
- your plugins' buttons, then **⋯** and **Details**.

When the pane gets narrow, buttons fold from the right into **⋯** (plugin buttons first). The
buttons you hid, the order you chose and renamed buttons in **Settings ▸ Editor** still apply.
Tooltips show each button's key, or its Markdown when it has none.

Highlight writes `==text==`; subscript and superscript write `<sub>…</sub>` and `<sup>…</sup>`.

The text's size and line height in **Settings ▸ Editor** apply to the note's text and to its preview.

In split view (editor and preview side by side), the preview block that holds the editor's cursor is softly highlighted and
scrolls into view when it is out of sight; click a block in the preview to move the editor's cursor to its line. Both follow
**Settings ▸ Editor ▸ Preview and images ▸ Scroll the editor and the preview together**, and the scrolling is instant when
motion is off.

## Code blocks

In the editor, the code inside a fenced block is highlighted by its language, and the language's own completion appears
while you type in it (CSS properties and values, HTML tags, the names in scope for JavaScript…). Blocks with no
language, or one the editor does not know, stay plain text.

A fenced code block in the preview has a header row. With **Code block titles and marked lines** on (Settings ▸ Editor ▸ Markdown extensions, on by default; the code
block syntax: titles, marked lines, diffs and code groups), it shows:

- the block's **title** (```ts title="app.ts"``` or ```ts [app.ts]```), or, when it has none, the **language's name**
  ("TypeScript", not "ts"); a language Arkenda does not list stays without a name;
- the language as a small label beside a custom title;
- for a diff (lines marked `[!code ++]` and `[!code --]`, or a `diff` block), the **count of added and removed
  lines** (+2 −1);
- three small buttons at the right of the row, always visible:

- **Format code**, only on blocks of a language that can be formatted (see below);
- **Wrap lines**: wraps the long lines of that block, or goes back to scrolling. The default for every block
  is **Settings ▸ Editor ▸ Preview and images ▸ Wrap long lines in code blocks** (this device only); the button changes
  it for one block until the preview renders it again;
- **Copy code**.

In a code group the tabs are the header, with the open tab's buttons at the end of the same row (and its language beside the tab's title); a tab written as a
language (`[sh]`) shows the language's name. With the code block syntax off, a block has no header: the same three buttons
sit at its top right (they show when you point at the block, and always on a touch screen).

Formatting rewrites the code between the fences and nothing else: the fences and the language stay as you
wrote them, and the whole change is one step for **Undo**. It is also in the block's **⋮⋮ ▸ Format code
block** menu, in the command palette (**Format code block**), and on **Shift+Alt+F** while the cursor is in the
block (you can change the key in **Settings ▸ Workspace ▸ Keyboard shortcuts**). Nothing is written when the note is read-only,
when the code is not valid for its language (a notice says so), when the block changed while it was being
formatted (or the preview still showed older code), or when the formatted code has a line that would close its
own block. Blocks inside a quote or a list (fences with something before them) are not formatted.

Formatting runs in the background, off the editor's own thread, and a language's formatter is loaded the
first time you format a block of that language, so opening a note costs nothing extra. It follows the editor's
indentation (two spaces by default).

| Languages (fence names) | Formatted by |
| --- | --- |
| JavaScript (`js`, `javascript`, `jsx`), JSON, TypeScript (`ts`, `typescript`, `tsx`), CSS, SCSS, HTML (`html`, `markup`), YAML (`yaml`, `yml`), Markdown (`md`, `markdown`), GraphQL | Prettier |
| XML and SVG (`xml`, `svg`), PHP | Prettier plugins |
| SQL | sql-formatter |
| C, C++, C#, Java, Go, Rust, Kotlin, Swift, Dart, Scala, PowerShell, nginx | Indentation only: each line is indented by how deeply its brackets are nested; lines are never joined or split, and a block whose brackets do not match is left alone |

Any other language (Python, Bash, Ruby, Lua, R, LaTeX, Makefile, TOML, INI, Dockerfile, Diff, Mermaid…)
shows no Format button.

## The selection bar

Select text and, after a moment, a small bar appears above it with the most used formatting: the
block style, bold, italic, strikethrough, code, link and `[[`, Callout and **•••**. It hides while you
type, on Esc, and when the selection goes. `Alt+F10` moves the focus into it (without a selection,
the same key reaches a table's bar); the arrow keys move between its buttons.

The bar is drawn on its own rounded surface, with no square box around it. Turn it off in
**Settings ▸ Editor ▸ Options ▸ Show formatting on selection**. On a phone it is a pill below the
selection (see [Phones and tablets](phone-and-tablet.md)).

## Split panes

A window can hold up to **four** note panes on the desktop and **two** side by side on a tablet.

- **Split right** (`Ctrl+Alt+\`) and **Split down** (`Ctrl+Alt+Shift+\`) copy the current tab into a
  new pane. Both are in the tab's menu, in the note's **…** and in the palette.
- **Drag a tab** onto another pane: near an edge it splits that side; in the middle it moves the tab
  into that pane. **Move to the next pane** in the tab's menu moves it without dragging.
- **Resize** by dragging the line between panes, or focus it and use the arrow keys.
  Double-click it to make both sides equal.
- **Maximize pane** shows one pane alone; **Restore panes** brings the others back.
- Closing a pane's last tab closes the pane, and the focus moves to its neighbour.

The layout and its sizes are remembered on this device. A window too small for the whole layout
shows part of it without changing what is saved.

## The palette

One palette finds notes, runs commands and opens tags. The prefix you type picks what it searches,
and the chips under the field do the same:

| Type | Searches | Opened by |
| --- | --- | --- |
| text | notes: titles first, then the text, then **Create note** | `Ctrl+P`, `Ctrl+O`, the sidebar's **Search** row |
| `>` | commands | `Ctrl+Shift+P` |
| `#` | tags; choosing one opens its notes | — |

`Ctrl+Shift+F` opens it on the full text of every note only. Backspace on an empty field goes back to
the notes.

The **Whiteboards** chip has no prefix: it searches the same way as the notes, but only whiteboards (their
titles, and the text on their stickies, shapes, frames and connector labels), with the recent ones listed
first when the field is empty. Choosing a result opens the board. Choose **Notes** (or type `>`, `#` or `;`)
to leave it. On a phone, the search page has the same **Whiteboards** chip.

On the desktop app, `Ctrl+1` … `Ctrl+8` go to that tab of the focused pane, and `Ctrl+9` to its last.
On the web, browsers keep those keys, so use the palette's **Go to tab** commands.

## Density

**Settings ▸ Appearance ▸ Density** sets one scale for rows, bands and bars: 24/32/40 px at
comfortable, 20/28/36 compact and 28/36/44 spacious. The note list keeps its own row height setting.
The note's tab row and toolbar row are bars of the same scale, and a toolbar button is a band less 4 px
(28 px comfortable, 24 compact, 32 spacious). On a touch screen (a tablet, upright or on its side) they
are 44 px at any density, for fingers.

**Settings ▸ Appearance ▸ Vault map sky** sets the colours of the vault map's Universe look on this device: System, Dark sky or Star chart (see [Vault map](vault-map.md#the-sky)).

## Settings

Settings opens as a large window over the app: what you were doing stays where it is, dimmed behind it. Close it
with **×**, **Esc** or the same key that opens it (`Ctrl+,`); the note you had open is just as you left it. The
browser's back button closes it too. Menus, questions and messages that a page opens show above it.

Inside it, Settings has two columns on a computer: the section menu on the left (pinned, with its own scroll: General, Appearance,
Editor, Workspace, Sync & data, Vaults and Plugins & labs, with About at its foot) and the page on the right, which scrolls on its own. Moving between sections changes
only the page.

- **The page's header** (its title and one line) is its only introduction. Where a page has defaults, the header has
  one **Reset this page**, which asks first and says what goes back and what stays.
- **Cards** hold the settings: a heading and an optional line, then rows with the label and hint on the left and
  the control on the right. Help sits under **How it works** at the end of a card, after the controls.
- **Badges** (On/Off, Desktop only, Experimental) look the same on every page.
- The search above the menu finds a setting by its name or its keywords and opens its page scrolled to it; a setting
  that this device does not have is shown greyed with where it is available.
- `/settings` opens General over the view you are on (over the start page when Arkenda starts there). Links to a
  page (`/settings/appearance`) keep working, and old links (`/settings#theme`, `/settings/devices#lan`, …) open the
  page the setting moved to.
- **Settings ▸ Editor ▸ Markdown extensions** is the one place for every Markdown extension (spoilers, tabs,
  merged table cells, maps, slides…), all of them graduated and on by default, except the YouTube and X cards (which contact other sites), grouped as
  blocks, inline text, tables, and diagrams and maps. Each row has its switch, a sample of the syntax it adds and what
  it shows, the entry it adds to **+ Insert**, and **Only on this device**. Your choices follow the vault, so your
  other devices get them; with **Only on this device** checked, this device keeps its own choice for this vault
  (the box works once the vault is open). The page searches names, descriptions and syntax, and has **Turn all on**
  and **Back to defaults** (which asks first and resets the vault's choices for all your devices). Each extension
  loads only while it is on. Settings ▸ Plugins & labs ▸ Labs no longer lists them; a card there leads to the page. A device that turned one off keeps it off.
- The typed comment syntax (the **Comments** extension: a ```` ```comments ```` block or `:::comment{…}…:::`
  in the text) was retired in 0.5.3. Notes that use it show it as plain text: the block as a code block, the
  inline comment as written. Nothing in the note changes. Comments on a selection of the note are in [Comments](comments.md).
- A narrow window keeps a menu button above the page instead of the left column.

## Media

Pictures, audio, video and other files go into a note by picking, dropping (from your file manager too) or
pasting them. A PDF card's
**Open beside** shows the reader next to the note. The palette opens the media library (**Open the media
library**) and the trash. See [Media](media.md) for upload, cards, galleries, annotation, the PDF reader,
`[toc]`, the trash and storage.

## The activity island

While something runs (a sync, the focus timer, an export or an import), the centre of Arkenda's title bar
shows it instead of the search field, with its buttons when you point at it; with the system's title bar it
sits at the top edge of the window. See [The activity island](notch.md). **Settings ▸ General ▸ Activity notch outside the app** (off by default) shows it outside the window
too, at the top centre of the screen (Windows, Linux with X11, and KDE or wlroots with Wayland): see
[The notch outside the app](notch.md#the-notch-outside-the-app-desktop-app). Files dragged onto it go
into the open note or a new note: see [The drop shelf](notch.md#the-drop-shelf).

## The window effect

In the desktop app, **Settings ▸ Appearance ▸ Window effect** (shown once **Window blur** above it is on;
off by default) has two choices, **None** and **Blur**: Blur lets the desktop show, blurred
by the system where it can, through the chrome: the sidebar, the tab and toolbar rows, the status bar and
the inspector. The note's text stays opaque. The **Translucent** choice (see-through without blur) was
removed in 0.4.0; a device that had it shows None, the app turns the effect off as it starts, and later
launches open an ordinary opaque window. Blur is kept.

While the effect is on, floating surfaces (menus, peeks, the selection bar and the palette) are
glass: they blur what is under them. With the effect off, when the system asks for reduced
transparency, and always on the web, they are opaque.

On Linux, see [Window effect on Linux](window-effect-linux.md) for what works on each desktop and
how to get a real blur.

## The browser window

In the desktop app, **Settings ▸ Workspace ▸ Browser window** (under the Terminal; off by default: its switch is on that page) holds **Open web links in**: **System browser** (as before) or **Browser window**. With **Browser window** chosen, a plain click on a web link (in a note's preview, in Settings ▸ About…) opens it in a browser tab, or in one Arkenda window when no tab takes it. Ctrl+click (Cmd+click on macOS), a middle click and mail links always use your system browser.

A browser tab shows the page inside the pane, with Back, Forward, Reload, the address bar and **Pop out**. Press **Escape** in the address bar to give the keyboard back to the page. The window has a **Page** menu: **Back** (Alt+←), **Forward** (Alt+→), **Reload** (Ctrl+R), **Open in system browser** (Ctrl+Shift+O) and **Close** (Ctrl+W). Its title follows the page, it follows the app's light or dark theme, and it remembers its size and place.

The pages there are kept apart from your notes: they cannot call the app, they keep their cookies and storage in a folder of their own (shared by the tabs, the pop-out and its pop-ups, so a sign-in survives **Pop out**), and they load only `http` and `https` addresses. Downloads and permission requests (camera, microphone, location, notifications) are refused; a quiet line under the address bar says what the page asked for, once for each page load, and you can dismiss it. A link that asks for a new window (a sign-in, a payment) opens in a pop-up with the same rules, and a page cannot keep more than 12 pop-ups open at once. Each open page is a full browser engine (roughly 100–300 MB of memory, plus what the site runs); closing the tab or window frees it.

**Addresses on your own computer or network** (`localhost`, `192.168.…`, `.local` names) ask once for each host: "Open this address?". Your answer is remembered on this device, and the app refuses such an address even when a page redirects to it. Public pages open without asking. The names `localhost`, `.local`, `.lan`, `.internal`, `.home.arpa` and `.localdomain`, and any name without a dot, count as local. Limits: Arkenda reads the address as written, so a public name that points to a private address (DNS rebinding) is not covered; NAT64 and 6to4 addresses count as public; and only page navigations are gated, not the requests a page makes (fetch, images) to local addresses.

If a page's process dies, its pane shows "This page stopped working. Reload to try again." with **Reload** and **Open in your browser**.

**Clear browsing data** (Settings ▸ Workspace ▸ Browser window) removes the cookies, cache and site storage of the pages you opened here and the back and forward history of the open tabs, closes the open pages and the window first, and signs you out of those sites. Your notes and the links in them stay. If the system still holds the data folder, Arkenda tries again for a few seconds and then says it could not remove everything; close the pages and try again.

On macOS the embedded pages share the app's own web storage (there is no separate data folder there), so **Clear browsing data** is not available on that system. Linux and Windows keep their own folder.

Turning it off closes the window and its pages, and links go back to your system browser. The window and its pop-ups close with the last Arkenda window. Changing **Open web links in** in one Arkenda window applies to every open one.

## Opening Arkenda from elsewhere

One Arkenda runs at a time: starting it again brings the open window forward instead of opening a
second copy.

- **Note links:** an `arkenda://note/<id>` link (the address MCP clients get for a note) opens that note in Arkenda from
  another app or the browser. The installed packages register the link: `.deb`, `.rpm`, the Windows
  installers and the Microsoft Store package; the `.AppImage` registers it the first time it starts.
- **Markdown files:** open a `.md` file with Arkenda (double-click, or Open with) to edit it. A file inside
  the open folder vault opens as its note. Any other file is edited in place: it stays where it is and is not
  part of the vault (no sync, search or backlinks). Edits save to the file after a short pause, and if another
  app changed it meanwhile, Arkenda asks whether to reload that version or keep yours. Files up to 8 MB.
- **New note and Quick capture:** on Linux, right-click Arkenda in the launcher or the taskbar. From a
  terminal, `arkenda --new-note` and `arkenda --quick-capture` do the same, with Arkenda open or not. The tray
  icon's menu has them too (below).
- **Show in folder:** a note's menu opens your file manager with the note's file selected (folder vaults).
- **Share as file** (Windows, and browsers that can share files): a note's menu and the palette hand the note to
  another app through the system's share sheet (on Windows, Windows' own share window), as `<title>.md`; a file attached to a note has a **Share** button on
  its card. Where the window cannot share files (Linux has no share sheet), the action is not offered.
- **Notes in the system search** (an experiment, KDE Plasma and GNOME): with Settings ▸ Plugins & labs ▸ Labs ▸ Notes in the
  system search on, KDE's search (KRunner, Alt+Space) finds your notes by any word of the title, by an alias (the `aliases`
  property) or by a tag (`#tag`), the most recently edited first among equals, accents and capitals ignored. Each result shows its notebook and
  tags and an icon for a note or a whiteboard; Enter opens it in Arkenda, and its Copy link button copies
  `arkenda://note/<id>`. "New note “…”" starts a note titled with the words you typed, and "Search Arkenda for “…”"
  opens Arkenda's search on them. GNOME's search (Activities) lists your notes the same way, up to 20, and opens the
  one you pick; "show all results" opens Arkenda's search on the same words. While it is on, other programs of your session can read the titles,
  aliases, tags and notebook names (never the text). On GNOME it needs the `.deb` or
  `.rpm` package, which installs the search provider's file in the system folder; the AppImage cannot install it, so
  GNOME ignores it there. After installing, log out and back in (or restart the Shell) once, and turn Arkenda on in GNOME Settings ▸ Search (the package installs it switched off). Arkenda does not start by
  itself for a search: notes are listed only while it is running. While it is on, other programs on your computer can
  also read your notes' titles through it.

## Reading aloud

**Read aloud** (in the palette, and in a note's **…** menu) reads the text you selected, or the whole note when
nothing is selected, with your system's own voice in the app's language. The front matter, code blocks and the
Markdown marks are left out; a link reads as its text and a picture as its description.

- A small bar at the bottom of the window shows how far it is (**Reading aloud · 3 of 40**), with **Pause** (it
  stops at the sentence it was reading and starts that sentence again when you press **Play**) and **Stop**.
  **Escape** stops too.
- Only voices on your device are used: nothing you read is sent to a speech service. Without a voice for the app's
  language, Arkenda says so; add one in your system's speech settings.
- **Linux:** Arkenda reads with speech-dispatcher (`spd-say`) where it is installed, else with the voices the
  window's engine has; with neither, Read aloud is not offered. **Windows:** the voices of Windows' own speech
  settings. **The web:** the voices of your browser that run on your device.

## Working with the system

- **The system tray** (Linux and Windows): Arkenda's icon in the tray (Windows' notification area; on Linux KDE
  Plasma's tray, or GNOME's with the AppIndicator extension) has **New note**, **Quick capture**, **Show Arkenda** and
  **Quit**. New note and Quick capture bring the window forward and do what the palette's commands do; Quit closes
  every window, each saving first. On Windows a click on the icon shows the window; on Linux a click opens the menu.
  It is on by default; turn it off in Settings ▸ General ▸ **Show Arkenda in the system tray** (this device only,
  at once).
- **Close to the tray:** shown while the tray is on, off by default. When it is on, closing the main window does
  not quit Arkenda: your edits are saved and the window hides in the tray. **Show Arkenda** (or opening Arkenda
  again) brings it back; **Quit** ends the app. On Linux it needs a desktop with a tray (KDE Plasma, or GNOME with
  the AppIndicator extension); without one, closing quits as usual. Other windows always close.
- **Start with the system** (Linux and Windows): Settings ▸ General ▸ **Start Arkenda with the system** opens Arkenda
  when you sign in (an entry in your autostart folder on Linux, the Run key on Windows). It is off until you turn it
  on, and the switch shows what the system has; if the system refuses the change, Arkenda says so.
- **Notifications** (Linux): the Pomodoro plugin's notifications show as your desktop's own; **Open** brings Arkenda
  forward. Elsewhere they show as before.
- **Taskbar** (Linux launchers that read it, such as KDE Plasma's, and Windows): an import, export or sync shows its
  progress on Arkenda's icon, and the icon counts the tasks that are due.
- **Staying awake** (Linux): while Arkenda records, imports, exports or syncs a lot, the computer does not suspend or
  go idle; it may again as soon as the work ends or the window closes.
- **Network and battery** (Linux): sync and the media policy see a metered connection, a low battery and power saver,
  as they do on Android, and wait for a better moment for large media.
- **Trash:** a note deleted forever from a folder vault moves its file to the system's trash (Linux and Windows), so
  you can still restore it there.
