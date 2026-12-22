---
label: "Snippets"
description: "Snippets are blocks of text you write once and insert anywhere: with variables, fields to fill, a trigger you type, folders and an optional use as a note template. You manage them in Settings ▸ Editor ▸ Manage snippets."
order: 17
tags: ["editor","snippets","templates"]
---

# Snippets

A snippet is a block of Markdown you write once and insert anywhere: a meeting template, a signature, a table you
always use. Open **Settings ▸ Editor ▸ Manage snippets** to see them all.

## Where they live

Snippets are part of the vault: they sync with it. In a folder vault they are in `.arkenda/snippets.json`; in a
browser vault, in the vault's shared data. Each snippet keeps its name, text, trigger, folder, description and
whether it is a note template. Snippets saved by an earlier version are kept as they are and moved to the new format
the first time the vault is read.

Limits: 500 snippets, 100 folders (a name of up to 60 characters), a name of up to 80 characters, a description of up
to 160, a trigger of up to 32 (no spaces), 20 000 characters of text and 50 fields to fill.

## The manager

The list (left) has a search that reads names, triggers, folders, descriptions and text, folder chips, and ↑ / ↓
buttons (or Alt+↑ / Alt+↓ on a row) to change the order. The editor (right) has the name, trigger, folder,
description, the **Use as note template** switch, the text (variables and fields are highlighted), a live preview
with the cursor or the first field marked, and the list of fields. On a phone the list and the editor take turns.

## Variables

Write them in the text between double braces; they are replaced when the snippet is inserted.

| Variable | Gives |
|---|---|
| `{{date}}`, `{{time}}` | Today's date (`2026-10-07`) and the time (`14:05`) |
| `{{date+7d}}`, `{{date-1w}}`, `{{date+1m}}`, `{{date+1y}}` | The date moved by days (`d`), weeks (`w`), months (`m`) or years (`y`) |
| `{{time+2h}}`, `{{time-5m}}` | The time moved by hours (`h`) or minutes (`m`) |
| `{{date:dddd D MMMM YYYY}}` | A date in a format of your own (below) |
| `{{weekday}}`, `{{weekday+1d}}` | The name of the day |
| `{{title}}`, `{{notebook}}` | The note's title and its notebook's name |
| `{{selection}}` | The text selected when the snippet is inserted |
| `{{clipboard}}` | The clipboard's text (where the app cannot read the clipboard, a field to type it in) |
| `{{uuid}}` | A new random id |
| `{{cursor}}` | Where the cursor goes (after the last field, when there are fields) |
| `\{{` | A literal `{{` |

Format tokens: `YYYY YY MMMM MMM MM M dddd ddd DD D HH H hh h mm m ss s A a`; text in `[brackets]` is kept as typed.
Anything else between braces stays as typed.

## Fields to fill

- `{{field:Name}}` is a blank, `{{field:Name=default}}` starts with a default and `{{field:Name=A|B|C}}` is a list.
- When a snippet with fields is inserted, the first field's text is selected: type to replace it, **Tab** for the next
  field, **Shift+Tab** for the previous one, **Esc** to keep what is there. **Up** and **Down** change the choice of
  a list. After the last field the cursor goes to `{{cursor}}`.
- A name written twice is one field: type it once and the other places follow.
- On a phone a bar above the keyboard has **Previous**, **Next** and **Done**.

## Inserting

- **Trigger:** type the trigger (for example `;sig`) and press Space or Tab. A small hint appears when the word is a
  complete trigger. Undo (Ctrl/Cmd+Z) right after returns to what you typed, and the next Space is a plain space.
- **The `/` menu**, the **+** button and the toolbar's Insert menu: the snippets that match come first, with their folder.
  In the `/` menu the highlighted snippet's text shows under the list (not on a phone), and **Ctrl/Cmd+E** opens it in
  the manager.
- **The palette:** type `;` (then part of a name) in the command palette and choose a snippet, or run **Insert snippet…**
  from the commands.

## Snippet packs

A [snippet pack](../api/package.md#snippet-packs) is a set of snippets you install from the plugin market (Settings ▸
Plugins & labs). Its snippets show in the manager and in the insert menus with a **Pack** badge, and they are
read-only: choose **Copy to my snippets** to get one you can change.

## Commands

These are in the command palette (and in Settings ▸ Workspace ▸ Names, commands & menus and Settings ▸ Workspace ▸ Keyboard shortcuts, where you can rename them or give them keys):
**Insert snippet…**, **New note from template…**, **New snippet from selection** (with text selected in a note) and
**Manage snippets**.

## Note templates

Turn on **Use as note template** to offer a snippet as the starting text of a new note. Its variables are filled in
for the new note; fields start at their defaults. Run **New note from template…** from the command palette, choose a
template, and the note is created in the list you are in and opened. **New note** itself is unchanged: it makes a blank
note at once.

## Import and export

**Export JSON** saves `arkenda-snippets.json`. **Import JSON** reads that file (new ids are added, existing ones replaced) or a
VS Code snippet file: `${1:name}` becomes a field, `$0` the cursor, `$TM_SELECTED_TEXT` the selection,
`$CURRENT_YEAR` and its relatives a date, and the `prefix` becomes the trigger with a `;` before it.
