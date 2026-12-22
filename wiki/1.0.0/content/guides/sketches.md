---
label: "Live sketches"
description: "Run p5.js and three.js sketches written in a note: a Run button under the code block, a sandboxed frame, one sketch at a time. Off by default."
order: 23
tags: ["editor","sketches","p5","three","accessibility"]
---

# Live sketches

With **Live sketches** on, a fenced block whose language is `p5` or `three` gets a card under its code with a **Run**
button. The sketch runs only after you press it. It is an option that is off by default and is kept on this device
only: turn it on in **Settings ▸ Editor ▸ Live sketches**.

## Run and Stop

- **Run** starts the sketch in a frame under the block; the button becomes **Stop**, which removes the frame.
- One sketch runs at a time: pressing Run on another block stops the first one.
- A sketch pauses when its card scrolls out of view or the window is hidden, and continues when it is back. If the
  window stays hidden for 15 minutes the sketch is stopped to give its memory back.
- The line beside the button shows the frame rate, "Paused", or why a sketch stopped.
- Insert ▸ **p5.js sketch** and **three.js sketch** add a starter block.
- If the first line of a sketch is a `//` comment, it names the canvas for screen readers.

## Three examples

A bouncing circle with p5:

````markdown
```p5
// A circle bouncing between the walls
let x = 50;
let speed = 3;

function setup() {
  createCanvas(300, 150);
}

function draw() {
  background(245);
  x += speed;
  if (x < 20 || x > width - 20) speed = -speed;
  circle(x, height / 2, 40);
}
```
````

A pointer trail with p5:

````markdown
```p5
// A trail that follows the pointer
function setup() {
  createCanvas(300, 150);
  background(245);
}

function draw() {
  noStroke();
  fill(59, 130, 246, 80);
  circle(mouseX, mouseY, 16);
}
```
````

A turning cube with three:

````markdown
```three
// A blue cube that turns
import * as THREE from 'three';

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(320, 200);
document.body.append(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf5f5f5);
const camera = new THREE.PerspectiveCamera(50, 320 / 200, 0.1, 100);
camera.position.set(2, 2, 3);
camera.lookAt(0, 0, 0);
scene.add(new THREE.AmbientLight(0xffffff, 0.5), new THREE.DirectionalLight(0xffffff, 2));
const cube = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial({ color: 0x3b82f6 }));
scene.add(cube);

renderer.setAnimationLoop(() => {
  cube.rotation.y += 0.01;
  renderer.render(scene, camera);
});
```
````

## What the sandbox allows, and what it does not

A sketch is code, and notes sync between your devices, so it never runs by itself and it runs in a closed frame.

- **It cannot** reach the app, your vault, your notes, cookies or storage; use your camera or microphone, or load a script from anywhere. WebRTC, WebSocket, EventSource and `sendBeacon` are removed from the frame.
- **It can** draw, animate, run its own code and use the p5.js or three.js library that comes with Arkenda
  (nothing is downloaded; after the first run it also works offline).
- **One limit, said plainly:** a sketch cannot read anything over the network, but it can still send the frame to
  a page of an address the app already allows (an embed host such as YouTube or X, and on the desktop app any port of
  `127.0.0.1`, where the app's own media server answers). That sends a request; it cannot read the answer. Run only sketches you trust,
  as you would with any code, and keep the switch off if you do not use sketches.
- It has no memory or canvas-size limit of its own: a sketch that asks for too much can be stopped by the system.

## Not responding

The frame sends a heartbeat every second. If a sketch that is in view and running sends none for about 5 seconds
(for example a loop that never ends), the card says **Not responding. Stop it to close the sketch.** Press **Stop**
and the frame is removed. Where the system runs the frame on the same thread as the app, a loop that never ends
freezes the app too and nothing can recover it until the loop is closed or you quit; this is why the feature is off
by default. Motion settings (Settings ▸ Appearance ▸ Motion) do not stop a running sketch: only Stop does.

## Sizes

The libraries ship with the app, even where the feature stays off: p5.js is about 1.0 MB and three.js about 2.1 MB
(two files, not minified). They are read only when you press Run. p5.js is under the LGPL-2.1 and three.js under the
MIT licence; their notices are in Settings ▸ About.
