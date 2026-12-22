---
label: "Whiteboard connectors"
description: "Connectors with a relationship kind, more connection points on every shape, and a route that goes around the elements in its way."
order: 29
tags: ["whiteboard","connectors","anchors","routing","kind"]
---

# Whiteboard connectors

A connector joins two shapes (or a shape and a point) and follows them when they move, resize or turn. Draw one with
the connector tool (`A`): drag from a shape to another. This page covers what a connector can say and how it is routed.

## Kinds

A connector can say how its two ends relate. Pick the **Kind** in the stroke section of the selection bar (the colour
swatch of the connector), or press `Alt+K` with the connector tool: with connectors selected it changes them, with none
selected it sets the kind of the next one you draw. `Alt+K` steps through none, depends on, references, contains and
custom.

| Kind | Look it starts with |
| --- | --- |
| Depends on | A solid line with an arrow at the end |
| References | A dashed line with an arrow at the end |
| Contains | A solid line with a diamond at the start and no arrow at the end |
| Custom | None: it only marks the connector; the label is yours |

The look is applied once, when you set the kind. You can restyle the line afterwards (colour, width, line style,
arrowheads) and it keeps your choice; setting the same kind again changes nothing. With no label of its own, a
connector with a kind shows the kind's name on the line (custom shows nothing); type a label to replace it. **Find in
the whiteboard** (`Ctrl+F`) finds a connector by its kind's name, and **Copy as Markdown** writes it after the ends:
`A → B (depends on)`.

Agents can set it too: the `connect` operation of `edit_whiteboard` takes `kind` (and applies its look to what the
call leaves out), and `whiteboard_guide` lists the kinds.

## Label, route and arrowheads

With a connector selected, double-click it or press `Enter` to edit its label (`Enter` keeps it, `Esc` undoes it).
Drag an end to reconnect it. `Alt+R` changes the route, `Alt+K` the kind and `Alt+A` the arrowhead (none, arrow,
dot or diamond).

## Connection points

Hover a shape with the connector tool and its connection points show; the end snaps to the nearest one.

- **Rectangles, sticky notes, text boxes, pictures and cards:** 16 points: the middle of each side, the four corners and
  the quarter points of each side.
- **Ellipses and diamonds:** the four side points and four more: the 45 degree points of an ellipse, the middle of each
  edge of a diamond.
- **Triangles, hexagons and stars:** their vertices and edge middles (a star: its tips and the points between them).
- **Cylinders, clouds and callouts:** the side points, the diagonal extremes or the corners, and a callout's tail.

A connection point belongs to the shape, not to a place on the board: it stays where it was set when the shape is
moved, resized or turned.

## Routing around other elements

The route mode of a connector is in the same section of the selection bar, or `Alt+R` cycles it: straight, elbow,
**elbow around obstacles** and curved. The last one draws the elbow so that it goes around the other shapes between
its ends, keeping a little room from them, and it works the route out again when an element moves, is added or is
deleted nearby. Where no clear path exists (an end walled in, or a very crowded area) it keeps the plain elbow. It
leaves out frames, strokes and lines, and the shapes it is bound to.

## Older versions

A connector with a kind, a connection point or a route that avoids other elements opens in an older Arkenda (0.5.x)
as an ordinary connector: the kind and the route are kept in the file and not lost when the older version edits the
board, its end binds to the nearest side of the shape, and the line is drawn as a plain elbow.
