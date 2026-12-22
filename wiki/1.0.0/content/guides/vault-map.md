---
label: "Vault map"
description: "The map of your notes and their links: Simple and Universe looks, 2D and 3D, galaxies and zoom levels, the activity window and how recently a note was edited, the sky, High contrast and low power."
order: 24
tags: ["notes","links","graph","map","universe","accessibility"]
---

# Vault map

The **vault map** draws your notes as dots and their links as lines. It reads only what the vault already knows
(titles, tags, notebooks, status, dates, links), never the text of a note, and nothing leaves your device. Open it
from the command palette (**Open vault map**) or its button; the full map is a tab. The map in the sidebar is a
small, local one around the open note.

## Using the map

Drag to move the map, scroll or pinch to zoom, drag a note to pin it, click a note to open it (**Ctrl** or **Cmd** and
click, or the middle button, opens it in a new tab), and double-click a pinned note to unpin it. The arrow keys move
between notes, **Enter** opens the selected one, **/** searches, **Escape** clears, **+** and **-** zoom and **0**
fits the map. The **Map | List** switch shows the same notes as a list.

The toolbar and **Colours and filters** also let you:

- switch between the whole **Vault** and the **Local** map around the open note, and lock the local map to one note;
- colour by **Notebook**, **Tag**, **Type** or **Status**, and filter by the same; notes the filters leave out are
  dimmed or hidden (**Notes left out by the filters**);
- choose what the map shows (notes, tags, notebooks, tasks, attachments, events, whiteboards, unresolved links) and
  which links it draws, and size notes by **Links** or **Recent edits**;
- **Focus** on a note to see what is within a number of links of it (its **Depth**), or draw a **Path** between two
  notes (shift-click a note to select it);
- limit the map to notes created or edited between two dates (**Dates**, **Timeline**).

## Look: Simple or Universe

The Universe look is part of Arkenda, with no switch to turn it on; the map starts in **Simple**. The **Vault map sky**
setting is in Settings ▸ Appearance.

In the toolbar, **Look** has two choices:

- **Simple** is the graph: dots and lines, coloured by group. It is what you see until you choose otherwise.
- **Universe** draws the same notes as a sky: each group is a **galaxy**, each note a **star** (bigger with more
  links), each link a line, and the galaxies carry their names.

The choice is yours alone on each device, and it is kept on that device. Turning Universe on changes nothing in
your notes. The sidebar's small map always stays Simple.

## 2D and 3D

**2D / 3D** switches the view. In 3D each galaxy sits at its own depth, you turn the map by dragging or with the arrow
keys, and a search flies to the note. 3D needs WebGL 2 on a graphics card; without it the map shows 2D and says why.
On a phone the map always starts in 2D.

## Zoom levels

Zooming changes what the Universe shows, so a big vault stays readable:

| Zoom | What you see |
| --- | --- |
| Far out | The galaxies and the bridges between them, with their names. |
| In the middle | The brightest stars (the notes with the most links) and the rest as dust. |
| Close | Every star, with its constellation lines. |

## Activity window and how recently a note was edited

A star's **rim** says how recently its note was edited. The key on the map (the **Key** button on a phone) names
each tier in words next to its ring:

| Tier | Words | Ring |
| --- | --- | --- |
| Edited in the last day | **Edited today** | thick |
| Edited within the window | **Edited in the last 30 days** (the number is your window) | thin |
| Anything older | **Older** | none |

The **window** is **7**, **30** or **90 days**; choose it in the key. A warm haze marks places where many notes changed
lately, and a star edited today pulses gently while the map is on screen and you are using it.

The same words are given without colour or the ring:

- the **hover card** (and the card for the star you reach with the keyboard) ends with a line such as
  "Edited today · 2 hours ago · thick ring";
- the **List** view (the **Map | List** switch) adds, on each row in the Universe look, a badge ("Today", "Last 30 days",
  "Older") and how long ago, and a screen reader reads the full words, so the list is the way to hear every note's age;
- on a phone, tapping a star shows a card at the bottom with its age.

## The sky

**Settings ▸ Appearance ▸ Vault map sky** sets the colours of the Universe on this device:

- **System** follows the app: the dark sky in a dark theme, the star chart in a light one.
- **Dark sky**: a night blue with white stars and an amber rim.
- **Star chart**: a pale sheet with ink stars and an orange rim.

The row shows a preview with a made-up constellation, never your notes.

## High contrast and forced colours

With **Settings ▸ Appearance ▸ Contrast ▸ More**, or when the system asks for more contrast, the Universe drops the
glow and the haze: a solid background, dashed galaxy outlines, one shape for each galaxy, and plain text-coloured
rings. Under a Windows contrast theme (forced colours) the map is drawn the same way in the system's colours, and the
key, the cards and the sky choices use the system's colours too. The sky setting is ignored in both.

## Motion and low power

- **Motion**: the pulse and the fly-to follow **Settings ▸ Appearance ▸ Motion**. Under **Subtle** or **Off** the rims
  stay still and the map moves to a note at once.
- **Resting**: the pulse runs only while the map is on screen, and stops about ten seconds after you last touched it
  until you move, scroll or press a key on the map again. A map in another tab costs nothing.
- **Low power**: when the device asks to save data, or the battery is low and not charging, opening the 3D map asks
  first. **Use 2D (30 fps, no glow)** keeps the battery going longer; **Keep 3D** continues.
- **Big vaults**: from about 1,500 notes or 6,000 links the Universe is drawn in 2D on the canvas and the pulse is off.
