---
label: "Git blame in the editor"
description: "See who last changed each line of a note, and how long ago, beside the line in the editor. An option of the Git plugin, off by default, for folder vaults that are git repositories."
order: 22
tags: ["git","editor","history","accessibility"]
---

# Git blame in the editor

On the desktop app, with the **Git** plugin on and a folder vault that is a git repository, Arkenda can show
who last changed each line of the open note and how long ago, in a narrow column beside the line numbers.

## Turn it on

1. Turn on the **Git** plugin and open a folder vault that is a git repository.
2. Go to Settings ▸ Extensions ▸ Git and turn on **Show blame in the editor gutter**. It is off by default and
   is kept with the vault's Git settings.
3. While the **Git blame gutter** experiment (Settings ▸ Experimental) is still listed there, it must be on
   too: it is the outer switch of the same feature.

If the vault is not a folder vault, git is not installed or the folder is not a repository, the Git settings
page says why the column has nothing to show.

## What you see

- The first line of each run of lines that one commit last changed shows a short age: `5m`, `3h`, `3d`, `2w`,
  `2mo`, `1y`.
- Hover the age for the author, the commit message and when it was.
- Lines you changed since the last commit read **now**, in italics.
- When you edit, the labels hide, and they come back about two seconds after you stop typing, once the note
  is saved. Arkenda waits for the save, so the lines always match the file.
- A very long file is cut: a **…** closes the labels, and the lines after it have no blame.
- A note git does not track yet (new, or in an ignored folder) has no labels.

## Without the mouse or the screen

The column is decoration for the eyes. To hear who changed a line, put the cursor on it and run
**Git: who changed this line** from the command palette: it reads out the author, the message and the age.
The Details pane of the note also shows **Last changed by**, whether or not the column is on. High contrast
and forced colours are followed.

## What it reads

It runs `git blame` on the open note's file, read only, one note at a time, on this device. Nothing leaves it.
Author names are those of the commits (the `.mailmap` file is not applied).
