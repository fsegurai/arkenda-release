---
label: "Surfaces"
description: "Where a plugin can show, and when to use each place. Declare every item in contributes first: the app shows titles from there before any code runs, and refuses an undeclared id (not-declared)."
order: 9
tags: ["plugins","api"]
---

# Surfaces

Where a plugin can show, and when to use each place. Declare every item in `contributes` first:
the app shows titles from there before any code runs, and refuses an undeclared id (`not-declared`).

| Contribution kind | Shows as | Call | Permission |
|-------------------|----------|------|------------|
| `commands` | A command in the palette, with an optional default hotkey | `commands.register` | `commands` |
| `insertItems` | A block in every insert menu of the editor | `editor.registerInsertItem` | `editor` |
| `toolbarItems` | A button on the editor toolbar | `editor.registerToolbarItem` | `editor` |
| `sidebarPanels` | A tool: a sidebar panel, or a chip in the status bar | `views.registerSidebarPanel` | `ui:panels` |
| `dashboardWidgets` | A widget on the dashboard or in the Widgets panel | `dashboard.registerWidget` | `ui:widgets` |
| `settingsTabs` | A tab of its own in its settings page | `settings.registerTab` | `ui:panels` |
| `views` | A full-page view: its own route and an entry in the sidebar's Views | `views.registerView` | `ui:views` |
| `markdownFeatures` | A fenced code block language it renders | `markdown.registerCodeBlock` | `markdown` |
| `themes` | A theme in the app's theme picker | `appearance.registerTheme` | `ui:themes` |
| `editorThemes` | An editor theme in the editor theme gallery and picker | `appearance.registerEditorTheme` | `ui:themes` |
| `syncSources` | A sync source in Settings ▸ Sync & devices (`syncing` category, API 1.1) | `sync.registerSource` | `sync` |

Users can rename your commands, toolbar buttons, panels and widgets, and hide or reorder commands
(Settings ▸ Customize). They find them by id, so **keep ids stable across versions**, and never rely
on your own title being shown.

## Commands

Use a command for anything a person may want from the keyboard. Its title and default hotkey come
from `contributes.commands`; the hotkey (`Mod-Shift-k`) is shown for approval when the plugin is
reviewed and bound only when free (the app's and the user's keys win; reserved keys never bind).

A command may edit the note: with the `editor` permission, its `run` can read the text the person selected (or the table or block at the
caret) with `ctx.editor.getSelection({ expand })` and replace it with `ctx.editor.replaceRange`, as one undo step. Both work only while
the command the person just ran is running, on the focused pane's note, never a background one. See [`ctx.editor`](api.md#editing-the-selection-ctxeditor).

![The command palette](images/palette.png)

## Insert items and toolbar items

Use an insert item for a block people add while writing; a toolbar item for a frequent action on
the editor toolbar. Both are data, checked when registered:

- `text`: the Markdown it inserts, up to 4 KB; `cursor`: where the caret goes (its end by default).
- `icon`: one of `PLUGIN_EDITOR_ICONS`; anything else is refused.
- Insert items only: `group` (one of `PLUGIN_INSERT_GROUPS`, `plugins` by default), up to 8
  `keywords` the menus' filter matches, and a `detail` (up to 120 characters) shown in the `/` menu.
- A toolbar item either inserts `text` or runs one of your `command`s.

```ts
await ctx.editor.registerInsertItem({
  id: 'meeting', text: '## Meeting\n\n- ', icon: 'format-calendar', group: 'basic', keywords: ['agenda'],
});
```

![The insert menu](images/insert-menu-slash.png)

## Tools: sidebar panels and status chips

Use a panel for something people keep open next to their note. A panel is a *tool*, and a tool shows
in one place at a time: the left sidebar, the right sidebar, the status bar or the note list. In the
status bar it is a chip whose click opens the same view in a popover (a bottom sheet on phones). In the note
list (`list`) it is a section above the notes, such as a saved search, with the same view as in a sidebar.

- `places`: distinct values among `left`, `right`, `status` and `list`; both sidebars without it.
- `defaultPlace`: one of `places`; `left` (else its first place) without it.
- `icon`: one of `PLUGIN_PANEL_ICONS`, for its tab.
- `order`: a whole number from 0 to 1000, its position among the sections of its sidebar (a person's order wins); without it, after the built-in sections, by plugin and panel id.
- `collapsible`: `true` (the default) or `false`, whether its header folds it.
- `display`: on the right sidebar, `tab` (the default: a tab of its own) or `stack` (stacked with the other panels in the Panels tab); the person switches it from the panel's header.

An invalid `order`, `collapsible` or `display` requested in code fails the registration, even when the manifest also sets that field.

A `list` section is ordered, folded and hidden like a sidebar section (Customize sidebars, Note list group), and
a person can move it to a sidebar if it allows one. Turning the plugin off removes the section and keeps where the
person put it. `list` is new in this version: an older Arkenda refuses a manifest, or a registration, that names a
place it does not know, so a plugin that offers `list` sets `minAppVersion` to this version.

The person moves a tool among its places, from its menu or in Settings ▸ Workspace ▸ Panels and
status bar; their choice wins. On the desktop, a tool that allows `status` can also go to Arkenda's
title bar: a host place you never declare.

```json
"sidebarPanels": [{ "id": "timer", "title": "Timer", "places": ["right", "status"], "defaultPlace": "status" }]
```

![A tool in the status bar](images/status-bar.png)
![A tool's popover](images/tool-popover.png)

## Widgets

Use a widget for a glanceable summary. It lives on the dashboard or in the Widgets panel (`aside`).

- `category`: one of `notes`, `tasks`, `time`, `focus`, `insights`, `other` (the default); the
  pickers group widgets by it.
- `places`: distinct values among `dashboard` and `aside`; the dashboard only without it.
- `defaultPlace`: one of `places`; `dashboard` (else its first place) without it.
- `defaultSize` and `minSize` (`{ w, h }`) at registration. The dashboard turns the width into a size class (S, M, L or Wide) and packs the cards by their real height.
- `isEmpty` (optional, a function; a signal fits) and `emptyHint` (one line, at most 120 characters): while `isEmpty()` is `true` the dashboard shows the widget as its title and the hint, without creating its component or `render`. Translate the hint as `plugins.<plugin id>.widgets.<widget id>.empty`.

![The dashboard](images/dashboard.png)
![The Widgets panel](images/widgets-panel.png)

Panels, widgets, settings tabs and full-page views show a `SandboxView`: headings, text (`muted` or `strong`), lists,
links to notes and tags, and buttons that call your `onAction`. Limits are in
[The sandbox](sandbox.md#limits).

```ts
{ blocks: [
  { kind: 'heading', text: 'Today' },
  { kind: 'text', text: '3 notes', tone: 'muted' },
  { kind: 'list', items: [{ kind: 'note', noteId: 'n1', label: 'Plan' }, { kind: 'tag', tag: 'work' }] },
  { kind: 'button', label: 'Refresh', action: 'refresh' },
] }
```

## Full-page views

Use a view for something that needs a whole page: a reading list, a board, a report. It has its own
route, `/view/<plugin id>/<view id>`, and an entry in the sidebar's **Views** that people treat like any
built-in view: show it in the sidebar or keep it under More, and reorder it (from the view's menu, the
More launcher or Customize sidebars). A new view starts under More, so it never pushes the app's own
views around.

- Declare it in `contributes.views`: `id` and `title` as for any item, `icon` (required: one of
  `PLUGIN_PANEL_ICONS`, shown on its entry) and an optional `description` (up to 200 characters), shown
  under the page's title. No other field is allowed. The manifest's values are the reviewed ones: the
  call cannot change the title or the description, and its `icon` only fills in when the manifest has none.
- Ask for the `ui:views` permission. `ui:panels` does not cover it.
- Register it with `ctx.views.registerView({ id, view })`. `view` is the same `SandboxView` a panel
  sends, and `handle.update(view)` and `onAction` work exactly as they do for a panel: the page is drawn
  by the app, as text, and never runs your markup or code.
- A view's content reaches the page only through the sandbox. Until your plugin has registered it, and
  whenever it is off, the page says so (`This view is not available`) and links to Settings ▸ Plugins,
  never a blank page. People's place for the entry is kept while the plugin is off and applies again when
  it comes back.
- Keep ids stable: the route and the stored place are by plugin id and view id.

```json
"views": [{ "id": "reading-list", "title": "Reading list", "icon": "note", "description": "What to read next." }]
```

```ts
const page = await ctx.views.registerView({
  id: 'reading-list',
  view: { blocks: [{ kind: 'heading', text: 'To read' }, { kind: 'button', label: 'Refresh', action: 'refresh' }] },
});
// Later: page.update({ blocks: [...] }). An `onAction('refresh')` handler runs when the button is pressed.
```

Built-in plugins register the same view with `ctx.views.registerView({ id, title, icon, component })`,
their own component in the page.

## Settings tabs

Use the declarative [settings](settings.md) first; add a tab only for something fields cannot
express (a status, a list of results).

![A plugin's settings page](images/settings-plugin-pomodoro.png)

## Markdown code blocks

`markdown.registerCodeBlock({ id, render })` renders fenced blocks whose language is a declared
`markdownFeatures` id (```` ```reading-time ````). `render(source)` returns HTML; the app sanitizes
it (no scripts, styles, frames, forms, event handlers or unsafe URLs) and hardens it like a note.
When rendering fails, the code block stays.

## Themes

A theme is token values only (`THEME_TOKENS`: colours, quoted font stacks, radii, line heights),
with an optional dark set. Anything outside the token grammar, or text below 4.5:1 contrast on the
background, is refused. A theme ships inside a plugin, or on its own, without code, in a `theme`
[theme package](package.md#theme-packages) that holds the same data.

### A theme's Contrast More palette

Contrast is a choice on every theme (Settings ▸ Appearance ▸ Contrast: System or More; System follows the system's
"more contrast" setting). While it is More, a theme draws its tuned high-contrast palette, so a theme does not need
a separate high-contrast variant of itself. `contrastTokens` holds only the tokens that change, in the same grammar as
`tokens`; the rest keep their standard value. A `both` theme gives the dark scheme's in `contrastDarkTokens` (when it
is left out, `contrastTokens` serve both schemes, as `tokens` do for `darkTokens`), and `contrastDarkTokens` is refused on
a theme that is not `both`. Text must still reach 4.5:1 on the background it ends up on: the contrast values are checked
over the scheme's standard ones. A theme without a Contrast More palette keeps its standard look under More.

The colour tokens include `--ark-color-info` (the state colour of an info callout or badge), beside `danger`,
`success` and `warning`.

```ts
ctx.appearance.registerTheme({
  id: 'calm-desk',
  mode: 'both',
  tokens: { '--ark-color-bg': '#fdf6e3', '--ark-color-text': '#3b3b3b', '--ark-color-border': '#ddd0b3' },
  darkTokens: { '--ark-color-bg': '#211a12', '--ark-color-text': '#ede0c8', '--ark-color-border': '#3a2f22' },
  contrastTokens: { '--ark-color-text': '#1f1608', '--ark-color-border': '#7a6644' },
  contrastDarkTokens: { '--ark-color-text': '#fff6e0', '--ark-color-border': '#a8926c' },
});
```

### A theme's layout

A theme may also name a `layout` (`PluginThemeLayout`): the layout it looks best with. It is data only,
never DOM, CSS selectors or components, and it is one of:

- the name of a built-in layout preset: `"focus"`, `"write"` or `"review"`;
- a layout: any of `zen` (boolean), `mode` (`"editor"`, `"split"`, `"preview"`), `readingWidth`
  (`"narrow"`, `"normal"`, `"wide"`, `"full"`), `aside` (the right sidebar open), `panel` (the right sidebar
  panel, `"<plugin id>/<panel id>"`, or `null` for the first) and `sections`, the sidebar arrangement by section id.

`sections` takes `places` (id to `"left"`, `"right"` or `"list"`), `order` (a list of ids for each place),
`collapsed` and `hidden` (lists of ids) and `display` (id to `"tab"` or `"stack"`, for the right sidebar). Only the
sections named in `order` or `places` are arranged: of those, the ones not in `collapsed` or `hidden` are shown
and unfolded. An id of a section that does not exist (a plugin that is off, a later version) is skipped. Lists and
maps hold at most 64 ids, an id is up to 128 characters of letters, digits and `._@/-`, and an unknown field
is refused (`invalid-params` for an installed plugin).

The layout is **offered, never applied on its own**. When the person picks the theme in Settings ▸ Appearance,
the page asks "This theme also arranges the sidebars" with **Apply layout** and **Keep mine**. Applying goes
through the layout presets, so **Restore previous layout** brings their own arrangement back; Keep mine changes
nothing. The choice is remembered for that theme on that device (it is not synced), so the page does not ask
again. Switching to another theme, or turning the theme's plugin off, does **not** undo an applied layout: they
keep what they have, and Restore previous layout (Settings ▸ Appearance and Settings ▸ Layout) is still there.

```ts
ctx.appearance.registerTheme({
  id: 'calm-desk',
  mode: 'both',
  tokens: { '--ark-color-bg': '#fdf6e3', '--ark-color-text': '#3b3b3b', '--ark-color-text-muted': '#55555f' },
  layout: {
    zen: false,
    mode: 'split',
    readingWidth: 'narrow',
    aside: true,
    panel: 'outline/outline',
    sections: {
      places: { tags: 'right' },
      order: { left: ['views', 'notebooks'], right: ['tags'] },
      collapsed: ['tags'],
      display: { tags: 'stack' },
    },
  },
});
```

For a preset, `layout: 'focus'` is all it takes.

## Editor themes

An editor theme colours the Markdown editor and the preview's code blocks. A theme plugin offers one the same
way it offers an app theme: install it from a zip or the marketplace, and its editor themes appear in
Settings ▸ Appearance ▸ Editor theme, in a section named after the plugin, next to the built-in ones. The person
picks one like any other, and may star it or find it under Recently used.

Declare each theme in `contributes.editorThemes` (an `id` and a short `title`, which is its name in the gallery),
declare the `ui:themes` permission, and register it with `ctx.appearance.registerEditorTheme`. A plugin registers at
most 16 editor themes.

A theme is **colours only**: a `mode` (`"light"` or `"dark"`; an editor theme has one scheme, so ship two for a
pair), the `ui` colours of the editor and the `syntax` colours of the code. Every colour is `#rgb`, `#rrggbb`,
`#rgba`, `#rrggbbaa`, `rgb()`, `rgba()`, `hsl()` or `hsla()`; anything else (a name, `url()`, any CSS) is refused,
and so is a field the list below does not name.

- `ui`, required: `background`, `foreground`, `selection`, `cursor`, `activeLine`. Optional:
  `selectionInactive`, `gutterBackground`, `gutterForeground`, `gutterActiveForeground`, `panelBackground`,
  `panelForeground`, `panelBorder`, `tooltipBackground`, `tooltipForeground`, `tooltipBorder`, `searchMatch`,
  `matchingBracket`.
- `syntax`, required: `comment`, `keyword`, `string`, `number`, `function`, `link`. Optional: `punctuation`,
  `operator`, `name`, `property`, `type`, `constant`, `tag`, `attribute`, `heading`, `deleted`, `inserted`, `invalid`.

What you leave out is derived from what you give, so a theme of eleven colours is complete. The editor keeps the
writing style (dimmed Markdown marks, heading sizes, the person's editor font): a theme sets colours, and the app
checks the text, the marks and the links for contrast at runtime, the same as for a built-in theme.

The theme's id is `<plugin id>:<theme id>`. The person's choice is stored by that id and kept when the plugin is turned
off or removed: the editor shows the GitHub theme meanwhile, and the theme applies again when the plugin does.

```json
{
  "id": "night-owl-editor",
  "name": "Night Owl editor theme",
  "version": "1.0.0",
  "permissions": ["ui:themes"],
  "contributes": { "editorThemes": [{ "id": "dusk", "title": "Dusk" }] }
}
```

```ts
export function activate(ctx) {
  return ctx.appearance.registerEditorTheme({
    id: 'dusk',
    mode: 'dark',
    ui: {
      background: '#14141f',
      foreground: '#e6e6f2',
      selection: '#3a3a66',
      cursor: '#ffcc66',
      activeLine: '#1d1d2e',
    },
    syntax: {
      comment: '#8a8aa8',
      keyword: '#ff79c6',
      string: '#7ee787',
      number: '#bd93f9',
      function: '#8be9fd',
      link: '#8be9fd',
    },
  });
}
```

For styling no editor theme can express (spacing, fonts, one component), use a
[CSS snippet](../guides/css-snippets.md): the free-form route, for the person's own use, where a plugin ships colours.

## Sync sources

From API 1.1 (`ctx.apiMinor >= 1`), a plugin of the `syncing` [category](manifest.md#taxonomy) with the
`sync` [permission](permissions.md) can offer a way to sync a vault (a server, a service, a protocol).
Declare it in `contributes.syncSources` (its title is the name people see), then register it
(`ctx.sync` exists only when the manifest declares `sync`; the grant is checked at every call):

```js
const source = await ctx.sync?.registerSource({
  id: 'my-server',
  needs: ['account'],
  async onControl(action) {
    if (action === 'start' || action === 'sync') await pushAndPull();
    if (action === 'stop') cancelPass();
    if (action === 'remove') await ctx.storage.delete('cursor');
  },
});
await source?.setStatus({ state: 'idle', lastSyncAt: Date.now() });
```

- **The user decides.** People add the source per vault in Settings ▸ Sync & devices, see its status
  and what it contacts, and pause or remove it there. The app calls `onControl` with `start` (added,
  or the app started with it added), `stop` (paused or taken out), `sync` (one pass now: "Sync now",
  or the app opened or came back to the foreground) and `remove` (forget what you kept for that vault).
- **Nothing in the background on phones.** Sync on `start` and `sync` only; keep no timers of your own.
- **No access of its own.** A source reads and changes notes only through `notes` (and the notebook
  or tag scope the user chose), and reaches only the `network.hosts` the user approved, which the app
  lists as what the source contacts. Registering a source grants nothing.
- **Revocation is immediate.** While `sync` is revoked, the app sends no control call and refuses
  `setStatus`; revoking `network` or `notes:*` refuses those calls at once as usual.
- `setStatus` takes `idle`, `syncing` or `error`, a line of at most 160 characters (`detail`) and
  `lastSyncAt`; `paused` and "not available here" are the app's.

## Not available to plugins yet

- **Built-in plugins only:** note actions, status bar items of their own, history providers, and
  CodeMirror or Marked extensions.
- **No plugin API yet:** sidebar views and map node kinds.
