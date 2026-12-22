var t=`
:root {
  --ark-comment-hl: color-mix(in srgb, var(--ark-color-accent) 14%, transparent);
  --ark-comment-hl-overlap: color-mix(in srgb, var(--ark-color-accent) 26%, transparent);
  --ark-comment-hl-active: color-mix(in srgb, var(--ark-color-accent) 34%, transparent);
  --ark-comment-line: color-mix(in srgb, var(--ark-color-accent) 70%, transparent);
  --ark-comment-changed: var(--ark-color-warning);
}
:root[data-contrast='more'] {
  --ark-comment-hl: transparent;
  --ark-comment-hl-overlap: color-mix(in srgb, var(--ark-color-accent) 12%, transparent);
  --ark-comment-hl-active: color-mix(in srgb, var(--ark-color-accent) 22%, transparent);
  --ark-comment-line: var(--ark-color-accent);
}
::highlight(ark-comment) {
  background-color: var(--ark-comment-hl);
  text-decoration: underline solid var(--ark-comment-line);
  text-decoration-thickness: 2px;
}
::highlight(ark-comment-overlap) {
  background-color: var(--ark-comment-hl-overlap);
  text-decoration: underline double var(--ark-comment-line);
  text-decoration-thickness: 3px;
}
::highlight(ark-comment-changed) {
  text-decoration: underline dashed var(--ark-comment-changed);
  text-decoration-thickness: 2px;
}
::highlight(ark-comment-active) {
  background-color: var(--ark-comment-hl-active);
}
::highlight(ark-comment-resolved) {
  text-decoration: underline dotted var(--ark-color-text-subtle);
  text-decoration-thickness: 1px;
}
::highlight(ark-comment-pending) {
  background-color: var(--ark-color-selection);
}
.ark-comment-marker {
  position: absolute;
  z-index: 1;
  display: inline-flex;
  align-items: center;
  gap: 3px;
  height: 22px;
  padding: 0 6px;
  border: 1px solid var(--ark-color-border);
  border-radius: 999px;
  background: var(--ark-color-elevated);
  color: var(--ark-color-text-muted);
  font: 600 var(--ark-font-size-xs)/1 var(--ark-font-sans);
  cursor: pointer;
  user-select: none;
  transition: background-color var(--ark-motion-fast) var(--ark-ease-standard),
    border-color var(--ark-motion-fast) var(--ark-ease-standard);
}
.ark-comment-marker::after { content: attr(data-count); }
.ark-comment-marker svg { width: 12px; height: 12px; }
.ark-comment-marker:hover { background: var(--ark-color-bg-hover); color: var(--ark-color-text); }
.ark-comment-marker:focus-visible { outline: none; box-shadow: var(--ark-focus-ring); }
.ark-comment-marker[data-active] {
  border-color: var(--ark-color-accent);
  color: var(--ark-color-accent);
  background: var(--ark-color-accent-subtle);
}
.ark-comment-marker[data-changed] { border-color: var(--ark-comment-changed); color: var(--ark-comment-changed); }
.ark-comment-heading-add {
  position: absolute;
  z-index: 1;
  width: 26px;
  height: 26px;
  display: inline-grid;
  place-items: center;
  padding: 0;
  border: 1px solid var(--ark-color-border);
  border-radius: var(--ark-radius-md);
  background: var(--ark-color-elevated);
  color: var(--ark-color-text-muted);
  cursor: pointer;
  opacity: 0;
  transition: opacity var(--ark-motion-fast) var(--ark-ease-standard);
}
.ark-comment-heading-add[data-shown], .ark-comment-heading-add:hover, .ark-comment-heading-add:focus-visible {
  opacity: 1;
}
.ark-comment-heading-add:focus-visible { outline: none; box-shadow: var(--ark-focus-ring); }
.ark-comment-heading-add svg { width: 14px; height: 14px; }
.ark-comment-float {
  position: fixed;
  z-index: 1000;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 10px 0 8px;
  border: 1px solid var(--ark-color-border);
  border-radius: var(--ark-radius-md);
  background: var(--ark-color-elevated);
  box-shadow: var(--ark-shadow-popover);
  color: var(--ark-color-text);
  font: 500 var(--ark-font-size-sm)/1 var(--ark-font-sans);
  cursor: pointer;
  animation: ark-comment-float-in var(--ark-motion-base) var(--ark-ease-enter);
}
.ark-comment-float svg { width: 14px; height: 14px; color: var(--ark-color-accent); }
.ark-comment-float:hover { background: var(--ark-color-bg-hover); }
.ark-comment-float:focus-visible { outline: none; box-shadow: var(--ark-focus-ring); }
:root[data-touch] .ark-comment-float { height: 44px; padding: 0 14px 0 12px; }
@keyframes ark-comment-float-in {
  from { opacity: 0; transform: translateY(var(--ark-motion-shift)); }
}
:root[data-contrast='more'] .ark-comment-marker, :root[data-contrast='more'] .ark-comment-float {
  border-color: var(--ark-color-text);
}
/* A comment body's task boxes (read-only, as the preview's), formulas and diagrams (1.0.0 E7b). */
.ark-comment-body li:has(> .mx-lists-task) { list-style: none; margin-inline-start: calc(-1 * var(--ark-space-4)); }
.ark-comment-body .mx-lists-task {
  display: inline-block; inline-size: 0.9em; block-size: 0.9em; margin-inline-end: var(--ark-space-1);
  border: 1px solid var(--ark-color-border-strong); border-radius: var(--ark-radius-sm); vertical-align: -0.1em;
}
.ark-comment-body .mx-lists-task[aria-checked='true'] {
  border-color: var(--ark-color-accent); background: var(--ark-color-accent);
  box-shadow: inset 0 0 0 2px var(--ark-color-bg);
}
/* A comment's code blocks scroll inside the card, or wrap with the device's Wrap lines setting (1.0.0 E8a). */
.ark-comment-body { min-inline-size: 0; }
.ark-comment-body pre { max-inline-size: 100%; overflow-x: auto; }
.ark-comment-body--wrap pre, .ark-comment-body--wrap pre code { white-space: pre-wrap; overflow-wrap: anywhere; }
.ark-comment-body .ark-math-display { overflow-x: auto; margin: 4px 0; text-align: center; }
.ark-comment-body .mermaid { margin: 4px 0; font: 0.92em/1.4 var(--ark-font-mono); white-space: pre-wrap; }
.ark-comment-body img.ark-comment-diagram { display: block; max-inline-size: 100%; block-size: auto; margin: 4px 0; }
`;var n=/* @__PURE__ */ new WeakSet;function m(r){if(n.has(r))return;n.add(r);let a=r.defaultView;if(a?.CSSStyleSheet&&`adoptedStyleSheets`in r&&`replaceSync`in a.CSSStyleSheet.prototype){let e=new a.CSSStyleSheet;e.replaceSync(t),r.adoptedStyleSheets=[...r.adoptedStyleSheets,e];return}let o=r.createElement(`style`);o.textContent=t,r.head.append(o)}export{m as t};