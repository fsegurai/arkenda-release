---
label: "Daily notes and Today"
description: "Open today's note with one key, how its title and structure are made, how to change the title format, and the Today page with its week strip, events and tasks."
order: 7
tags: ["notes","daily","calendar","tasks"]
---

# Daily notes and Today

Two things share the idea of "today": **Today's note**, a note you keep for each day, and **Today**, a page that
gathers the day's events and tasks.

## Today's note

**Today's note** opens the note titled with today's date. If there is none yet, Arkenda creates it. Press it again
the same day and you land on the same note.

Open it from:

- the sidebar's **Today's note** view;
- the command palette (**Today's note**);
- the key **Ctrl+Alt+H**. On a Mac keyboard there is no default key (⌘⌥H is macOS's Hide Others); set one in
  **Settings ▸ Workspace ▸ Shortcuts**;
- on a phone, the create button's menu.

If the note cannot be opened, you get **Today's note could not be opened.** and, on the page, **Try again**.

### What a new daily note holds

The note is created at the top level of the vault (not in a notebook), titled with the date, and starts with three
sections: **Focus** (a bullet to fill), **Log** (a first bullet with the current time, such as `09:30`) and
**Notes**. The headings follow the app's language. When several live notes have the same title, the oldest one
opens; a note in the trash does not count.

The same structure is available as a note template, **Daily log**, for a note you create yourself.

### The title format

The title is today's date in local time. The default is `20260305` for 5 March 2026. Change it in **Settings ▸
Workspace ▸ Advanced ▸ Daily notes ▸ Title format**:

| Format | Example |
| --- | --- |
| `YYYYMMDD` (default) | `20260305` |
| `YYYY-MM-DD` | `2026-03-05` |
| `DD-MM-YYYY` | `05-03-2026` |
| `MM-DD-YYYY` | `03-05-2026` |
| `DD.MM.YYYY` | `05.03.2026` |
| `YYYY.MM.DD` | `2026.03.05` |

The settings page shows today's title in the chosen format. The choice applies to this device only, and no format
uses `/`, because a title becomes a file name in a folder vault. Notes made with an earlier format keep their titles:
Arkenda finds today's note by its title in the current format, so changing the format makes the next "Today's note"
create a new one.

AI assistants connected through [MCP](mcp.md) can read and create the daily note too (`get_daily_note`,
`create_daily_note`).

## The Today page

**Today** is one scroll for the day: a week strip, then the day's events and tasks. It is the phone's **Today** tab,
and a **Today** view in the sidebar. It shows while **Calendar** or **Todos** is on, and each part only if its feature
is on.

- **The week strip** shows seven days, with a dot under a day that has events or tasks. Tap a day to show it.
  Swipe the strip sideways for the next or previous week, or pull it down (or use **Show the month**) for the
  month; **Hide the month** brings the strip back.
- **Today** (the button beside the date) returns to the current day when you are looking at another.
- **Events** lists the day's events (**No events on this day.** when empty).
- **Tasks** (the Todos feature) lists what is overdue, due today and upcoming, with a quick add dated on the day shown. With a day
  picked, it lists the tasks due on it (**No tasks due on this day.**).

The page moves to the next day by itself at local midnight.
