import{f as ul,n as Br,s as fa}from"./chunk-CBksddp0.js";import{a as j,i as P,n as D,r as F$1,t as A}from"./chunk-CnX7Fw2X.js";import{i as W,n as I}from"./chunk-zR5p6W6i.js";import{_t as xe}from"./chunk-DBT1D8Rg.js";import{l as ye$1}from"./chunk-C_3Wzlmd.js";import{r as u}from"./chunk-D7uRlqHG.js";import"./chunk-CJjAoakq.js";import{c as z,n as A$1}from"./chunk-B5fk5F2x.js";import{i as x,n as l}from"./chunk-Iegm1wtO.js";import{h as I$1}from"./chunk-kJs9JaMn.js";import{a as bt,c as xt}from"./chunk-C38wTzkG.js";import{t as A$2}from"./chunk-Bm2j4Apo.js";import{r as J$1,u as Z$1}from"./chunk-hhsMbapA.js";import{r as n}from"./chunk-wt6ED1TA.js";import{r as ne$1}from"./chunk-CFYI6Y9X.js";import{Pi as Oe,Xs as r,br as a,ls as mn,xa as Fp,xr as c}from"./main-M2HRFGWF.js";async function fe(n,t,r){try{let e=await xe(n,new Blob([t.bytes],{type:t.type}),r);return{type:e.type,bytes:new Uint8Array(await e.arrayBuffer())}}catch(e){return console.warn(`An annotated picture could not be drawn for the export`,e),null}}var U=50;function Z(n){let t=n.split(/\r\n|\r|\n/).find(r=>r.trim()!==``);return t!==void 0&&/^ {0,3}#[ \t]+\S/.test(t)}var F=n=>`booklet-entry-${n+1}`;var ee=n=>`b${n+1}-`;function te(n,t){return t?`${n.title} \u203A ${t.text}`:n.title}async function re(n,t,r){let{target:e,heading:o,block:a$1}=a(n);if(!e||a$1!==null)return null;let i=await t.resolveEmbed(e);if(!i||i.trashed)return null;let l=i.body;if(o!==null){let c=j(l).find(d=>d.text.toLowerCase()===o.toLowerCase()),s=c?A(l,c.slug):null;if(!s)return null;l=s.markdown}return D(l,r).markdown}async function oe(n,t,r){let e=await t.note(n.note);if(!e)return{ok:!1,skip:{noteId:n.note,title:null,reason:`missing`}};if(e.trashed)return{ok:!1,skip:{noteId:n.note,title:e.title,reason:`trashed`}};let o=e.body,a=null;if(n.heading!==void 0){if(a=A(e.body,n.heading),!a)return{ok:!1,skip:{noteId:n.note,title:e.title,reason:`heading`,heading:n.heading}};o=a.markdown}else Z(o)||(o=`# ${e.title.replace(/\s+/g,` `).trim()}

${o}`);let i=D(o,r),l=/* @__PURE__ */ new Map;for(let d of F$1(i.markdown).slice(0,U))l.has(d)||l.set(d,await re(d,t,r));let c=0,s=P(i.markdown,d=>c++<U?l.get(d)??null:null);return{ok:!0,note:e,label:te(e,a),markdown:s,dropped:i.dropped}}async function ye(n$1,t,r){let{placeholders:e}=n$1.options,o=[],a=[],i=0;for(let d of n$1.entries.slice(0,500)){let g=await oe(d,r,e);if(!g.ok){o.push(g.skip);continue}i+=g.dropped;let Q=await r.render(g.markdown,ee(a.length));a.push({label:g.label,html:Q.html})}let l=n$1.options.cover?.trim()?(await r.render(n$1.options.cover,`cover-`)).html:``,c=a.length?`<nav class="booklet-toc" aria-label="${n(r.contentsLabel)}"><h2>${n(r.contentsLabel)}</h2><ol>${a.map((d,g)=>`<li><a href="#${F(g)}">${n(d.label)}</a></li>`).join(``)}</ol></nav>`:``;return{html:[`<section class="booklet-cover"><h1>${n(t)}</h1><p class="booklet-date">${n(r.date)}</p>${l?`<div class="booklet-cover-text">${l}</div>`:``}</section>`,c,...a.map((d,g)=>`<section class="booklet-entry" id="${F(g)}"><article>${d.html}</article></section>`)].filter(Boolean).join(`
`),skipped:o,dropped:i,entries:a.length}}var K=`
  --bg: #ffffff; --bg-subtle: #f5f6f8; --text: #1f2328; --muted: #59636e; --subtle: #6e7781;
  --border: #d1d9e0; --accent: #3554d1; --success: #1a7f37; --warning: #9a6700; --danger: #c4314b;
  --danger-subtle: #ffebe9; color-scheme: light;
  --callout-note: #3b5bdb; --callout-tip: #1a7f37; --callout-important: #8250df; --callout-warning: #9a6700; --callout-caution: #cf222e; --callout-success: #0f766e; --callout-info: #0369a1; --callout-question: #bf3989; --callout-danger: #c2410c; --callout-example: #4d7c0f; --callout-quote: #57606a;`;var G=`
  --bg: #16181d; --bg-subtle: #1f232a; --text: #e6e8eb; --muted: #a3abb5; --subtle: #8b949e;
  --border: #353b45; --accent: #8ea4ff; --success: #56d364; --warning: #e3b341; --danger: #ff7b8a;
  --danger-subtle: #3d1d22; color-scheme: dark;
  --callout-note: #748ffc; --callout-tip: #3fb950; --callout-important: #b392f0; --callout-warning: #e3b341; --callout-caution: #ff7b72; --callout-success: #2dd4bf; --callout-info: #38bdf8; --callout-question: #f778ba; --callout-danger: #fb923c; --callout-example: #a3e635; --callout-quote: #9198a1;`;function V(n){return`${n===`auto`?`:root {${K}}
@media (prefers-color-scheme: dark) { :root {${G}} }`:`:root {${n===`dark`?G:K}}`}
*, *::before, *::after { box-sizing: border-box; }
html { -webkit-text-size-adjust: 100%; }
body { margin: 0; background: var(--bg); color: var(--text);
  font: 16px/1.6 system-ui, -apple-system, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif; }
main { max-width: 46rem; margin: 0 auto; padding: 2rem 1rem 4rem; }
a { color: var(--accent); }
header.page { margin-block-end: 1.5rem; }
header.page h1 { margin: 0.25rem 0; font-size: 2rem; line-height: 1.25; }
.home { font-size: 0.875rem; }
.tags { display: flex; flex-wrap: wrap; gap: 0.375rem; margin: 0.5rem 0 0; padding: 0; list-style: none; }
.tags li { padding: 0 0.5rem; border: 1px solid var(--border); border-radius: 999px; color: var(--muted);
  font-size: 0.8125rem; }
nav.toc { margin-block-end: 1.5rem; padding: 0.75rem 1rem; border: 1px solid var(--border); border-radius: 6px;
  background: var(--bg-subtle); font-size: 0.9375rem; }
nav.toc ol, nav.index ul { margin: 0.25rem 0; padding-inline-start: 1.25rem; }
nav.mx-toc { margin-block: 1rem; padding: 0.5rem 0.75rem; border: 1px solid var(--border); border-radius: 6px;
  background: var(--bg-subtle); font-size: 0.9375rem; }
nav.mx-toc .mx-toc-title { margin: 0; color: var(--muted); font-weight: 600; }
nav.mx-toc ul { margin: 0.25rem 0; padding-inline-start: 1.25rem; }
nav.index h2 { margin-block: 1.5rem 0.5rem; font-size: 1.125rem; }
footer.generator { margin-block-start: 3rem; padding-block-start: 1rem; border-block-start: 1px solid var(--border);
  color: var(--subtle); font-size: 0.8125rem; }
article :is(h1, h2, h3, h4, h5, h6) { line-height: 1.3; margin-block: 1.5em 0.5em; }
article img, article svg { max-width: 100%; height: auto; }
article :is(pre, code, kbd) { font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace;
  font-size: 0.875em; }
article :not(pre) > code { padding: 0.1em 0.35em; border-radius: 4px; background: var(--bg-subtle); }
mark { padding-inline: 0.15em; border-radius: 3px; background: color-mix(in srgb, var(--warning) 30%, transparent); color: inherit; }
article pre { overflow-x: auto; padding: 0.75rem 1rem; border: 1px solid var(--border); border-radius: 6px;
  background: var(--bg-subtle); line-height: 1.45; }
article table { display: block; overflow-x: auto; border-collapse: collapse; }
article :is(th, td) { padding: 0.375rem 0.75rem; border: 1px solid var(--border); }
article th { background: var(--bg-subtle); }
article blockquote { margin-inline: 0; padding-inline-start: 1rem; border-inline-start: 3px solid var(--border);
  color: var(--muted); }
article hr { border: 0; border-block-start: 1px solid var(--border); }
article li:has(> .mx-lists-task) { list-style: none; }
.mx-lists-task { display: inline-block; width: 0.9em; height: 0.9em; margin-inline: -1.3em 0.4em;
  vertical-align: -0.1em; border: 1.5px solid var(--muted); border-radius: 3px; }
.mx-lists-task[aria-checked="true"] { border-color: var(--accent); background: var(--accent); }
.wikilink-unresolved, .remote-image, .attachment-missing { color: var(--muted); }
.attachment-missing, .remote-image { font-style: italic; }
.mermaid { margin-block: 1rem; text-align: center; }
.mermaid-error { color: var(--danger); font-family: ui-monospace, monospace; font-size: 0.875rem; }
math[display="block"] { margin-block: 1rem; overflow-x: auto; }
.token:is(.comment, .prolog, .doctype, .cdata) { color: var(--subtle); font-style: italic; }
.token:is(.punctuation, .operator) { color: var(--muted); }
.token:is(.keyword, .atrule, .important, .selector, .rule) { color: var(--accent); }
.token:is(.string, .char, .attr-value, .inserted, .regex, .url) { color: var(--success); }
.token:is(.number, .boolean, .constant, .symbol, .property, .variable) { color: var(--warning); }
.token:is(.function, .class-name, .tag, .builtin, .attr-name) { color: var(--danger); }
.token.deleted { background: var(--danger-subtle); }
.token:is(.bold, .important) { font-weight: 600; }
.token.italic { font-style: italic; }
.mx-alert { --alert-color: var(--callout-note); padding: 0.5rem 1rem; border-inline-start: 3px solid var(--alert-color);
  border-radius: 4px; background: var(--bg-subtle); }
.mx-alert > :last-child { margin-block-end: 0; }
.mx-alert--tip { --alert-color: var(--callout-tip); }
.mx-alert--important { --alert-color: var(--callout-important); }
.mx-alert--warning { --alert-color: var(--callout-warning); }
.mx-alert--caution { --alert-color: var(--callout-caution); }
.mx-alert--success { --alert-color: var(--callout-success); }
.mx-alert--info { --alert-color: var(--callout-info); }
.mx-alert--question { --alert-color: var(--callout-question); }
.mx-alert--danger { --alert-color: var(--callout-danger); }
.mx-alert--example { --alert-color: var(--callout-example); }
.mx-alert--quote { --alert-color: var(--callout-quote); }
.mx-alert-title { display: flex; align-items: center; gap: 0.25rem; margin-block-end: 0.25rem;
  color: var(--alert-color); font-weight: 600; }
.mx-alert-icon { display: none; }
.mx-footnote-heading { position: absolute; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden;
  clip: rect(0 0 0 0); clip-path: inset(50%); white-space: nowrap; border: 0; }
.mx-footnote { margin-block-start: 2rem; padding-block-start: 0.75rem;
  border-block-start: 1px solid var(--border); color: var(--muted); font-size: 0.875rem; }
@media print {
  nav.toc, .home { display: none; }
  main { max-width: none; }
  @page { margin: 18mm 16mm; }
  pre, table, img, figure, blockquote, .katex-display, svg { break-inside: avoid; }
  h1, h2, h3, h4, h5, h6 { break-after: avoid; }
  pre { white-space: pre-wrap; overflow-wrap: anywhere; }
  a[href^="http"]::after { content: " (" attr(href) ")"; font-size: 0.85em; color: var(--muted); overflow-wrap: anywhere; }
}
`}function ve(){return`
.booklet-cover { padding-block-start: 12rem; text-align: center; }
.booklet-cover h1 { font-size: 2.5rem; line-height: 1.2; margin: 0 0 0.5rem; }
.booklet-date { margin: 0 0 2rem; color: var(--muted); }
.booklet-cover-text { text-align: start; max-width: 34rem; margin-inline: auto; }
.booklet-cover-text img { max-width: 100%; height: auto; }
.booklet-toc { break-before: page; margin-block: 2rem; }
.booklet-toc h2 { margin: 0 0 0.75rem; font-size: 1.5rem; }
.booklet-toc ol { margin: 0; padding-inline-start: 1.5rem; line-height: 1.9; }
.booklet-entry { break-before: page; margin-block-start: 3rem; }
.booklet-entry article > :first-child { margin-block-start: 0; }
.wikilink, .wikilink-unresolved { color: inherit; }
.mx-alert { border: 1px solid var(--alert-color); border-inline-start-width: 4px; break-inside: avoid; }
.mx-alert-title { font-weight: 700; }
@media print {
  @page { size: A4; margin: 16mm 15mm 18mm; }
  body { font-size: 10.5pt; line-height: 1.45; }
  main { padding: 0; }
  .booklet-cover { padding-block-start: 55mm; }
  .booklet-entry { margin-block-start: 0; }
  footer.generator { display: none; }
  a { text-decoration: none; }
  table { font-size: 9pt; }
  tr { break-inside: avoid; }
}
`}function ne(n){return[`default-src 'none'`,`img-src 'self' data:${n?` https: http:`:``}`,`style-src 'unsafe-inline'`,`base-uri 'none'`,`form-action 'none'`].join(`; `)}function Me(n$2,t){if(!n$2.length)return``;let r=Math.min(...n$2.map(a=>a.level)),e=``,o=0;for(let a of n$2){let i=a.level-r+1;i>o?e+=`<ol><li>`.repeat(i-o):e+=`</li>${`</ol></li>`.repeat(o-i)}<li>`,o=i,e+=`<a href="#${n(a.id)}">${n(a.text)}</a>`}return e+=`</li></ol>`.repeat(o),`<nav class="toc" aria-label="${n(t)}">${e}</nav>`}function Se(n$3){let{options:t}=n$3,r=t.theme===`auto`?``:` data-theme="${t.theme}"`;return`<!doctype html>
<html lang="${n(t.lang)}"${r}>
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${ne(t.allowRemoteImages)}">
<meta name="referrer" content="no-referrer">
<meta name="viewport" content="width=device-width, initial-scale=1">
${t.noindex?`<meta name="robots" content="noindex">
`:``}<meta name="generator" content="Arkenda">
<title>${n(n$3.title)}</title>
<style>${V(t.theme)}${n$3.styles??``}</style>
</head>
<body>
<main>
${n$3.body}
<footer class="generator">${n(n$3.generator)}</footer>
</main>
</body>
</html>
`}var ae=/^ark-attachment-([0-9a-f]{64})-([a-z]+)$/;var ie=`script, iframe, frame, frameset, object, embed, applet, portal, link, meta, base, form, input, button, textarea, select, template, noscript`;var le=/* @__PURE__ */ new Set([`src`,`srcset`,`poster`,`data`,`background`,`action`,`formaction`,`href`,`xlink:href`]);var se=/^(?:https?:|mailto:|#|[^:]*$)/i;var X=/@import|url\(\s*['"]?(?!#)/i;function ce(n$4){return{name:`wikilink`,level:`inline`,start:t=>{let r=t.indexOf(`[[`);return r>=0?r:void 0},tokenizer:t=>{let r=c.exec(t);if(!r)return;let[e,o]=r[1].split(`|`,2),a=o?.trim()||e.trim();return{type:`wikilink`,raw:r[0],target:e.split(`#`,2)[0].trim(),label:a}},renderer:t=>{let{target:r,label:e}=t,o=r?n$4(r):null;return o===null?`<span class="wikilink wikilink-unresolved">${n(e)}</span>`:`<a class="wikilink" href="${n(o)}">${n(e)}</a>`}}}var de=n=>`name`in n&&n.name===`wikilink`;var Y=class n{constructor(t,r,e,o,a,i){this._injector=t;this._markdown=r;this._document=e;this._toggles=o;this._mermaid=a;this._theme=i}_injector;_markdown;_document;_toggles;_mermaid;_theme;_light=null;static async create(t,r){let e=Fp([ul],t),o=e.get(ne$1),a=await z(e.get(A$1),o.markdownFeatures().map(s=>s.value)),i=o.markdownExtensions().map(s=>s.value).filter(s=>!de(s));if(e.get(ye$1).enabled(`md-map`)()){let s=e.get(Oe);i.push(I$1((d,g)=>s.translate(d,g)))}let l=s=>({[fa]:{extensions:[...i,ce(s)]},katex:a.math,emoji:a.emoji,mermaid:a.diagrams?{loader:a.diagrams,lazy:!1}:!1}),c=r===`dark`?{theme:`dark`,darkMode:!0,securityLevel:`strict`}:{theme:`default`,darkMode:!1,securityLevel:`strict`};return new n(e,e.get(Br),e.get(mn),l,c,r)}async render(t,r){let e=this._toggles(c=>r.link(c)),o=await this._markdown.parse(t,{plugins:e,frontMatter:!0,katexOptions:{output:`mathml`}}),i=this._document.implementation.createHTMLDocument(``).createElement(`div`);i.innerHTML=o,x(i);let l=this._document.createElement(`div`);l.setAttribute(`aria-hidden`,`true`),l.style.cssText=`position:fixed;left:-10000px;top:0;width:760px;visibility:hidden;pointer-events:none`,l.append(...[...i.childNodes].map(c=>this._document.adoptNode(c))),this._document.body.append(l);try{await this._markdown.render(l,{plugins:e,mermaidOptions:this._mermaid}).catch(s=>{console.error(s)}),await this.embedAttachments(l,r,Z$1(t)),r.boards&&await this.embedBoards(l,r.boards.privacy),this.settleRemoteMedia(l,r.allowRemoteImages);let c=this.anchorHeadings(l,r.idPrefix??``);return me(l,c,r.contentsLabel??``),r.idPrefix&&ge(l,r.idPrefix,new Set(c.map(s=>s.id))),pe(l),{html:l.innerHTML,headings:c}}finally{l.remove()}}destroy(){this._light?.then(t=>t?.close()),this._light=null,this._injector.destroy()}async embedAttachments(t,r,e){for(let o of Array.from(t.querySelectorAll(`img.ark-attachment`))){let a=Array.from(o.classList,g=>ae.exec(g)).find(Boolean),i=a?`attachments/${a[1]}.${a[2]}`:null,l=a?e.get(a[1]??``):void 0,s=(i&&l&&r.annotated?await r.annotated(i,l).catch(()=>null):null)??(i&&!J$1(l)?await r.image(i):null);if(s){o.removeAttribute(`class`),o.setAttribute(`src`,s);continue}let d=t.ownerDocument.createElement(`span`);d.className=`attachment-missing`,d.setAttribute(`role`,`img`),d.textContent=r.missingImage(o.alt),o.replaceWith(d)}}async embedBoards(t,r$1){let e=this._injector.get(Oe),o=(a,i)=>e.translate(a,i);for(let a of Array.from(t.querySelectorAll(`pre > code.language-arkenda-board`))){let i=a.parentElement;if(i)try{this._light??=W(this._document,this._theme===`dark`?`dark`:`light`);let l=await this._light,c=await I(a.textContent??``,r(r({injector:this._injector,document:this._document,t:o},l?{host:l.host}:{}),r$1?{privacy:r$1}:{}));if(!c)continue;let s=t.ownerDocument.createElement(`img`);s.setAttribute(`src`,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(c.svg)}`),s.setAttribute(`alt`,o(`whiteboard.export.picture`)),s.setAttribute(`width`,String(c.width)),s.setAttribute(`height`,String(c.height));let d=t.ownerDocument.createElement(`figure`);d.className=`board`,d.append(s),i.replaceWith(d)}catch(l){console.error(l)}}}settleRemoteMedia(t,r){for(let e of Array.from(t.querySelectorAll(`.remote-blocked`))){let o=(e.dataset.remoteSrc??``).trim();if(e instanceof HTMLImageElement){if(r&&/^https?:\/\//i.test(o)){e.removeAttribute(`data-remote-src`),e.classList.remove(`remote-blocked`),e.classList.length||e.removeAttribute(`class`),e.setAttribute(`src`,o),e.setAttribute(`referrerpolicy`,`no-referrer`),e.setAttribute(`loading`,`lazy`);continue}if(e.alt){let a=t.ownerDocument.createElement(`span`);a.className=`remote-image`,a.textContent=e.alt,e.replaceWith(a);continue}}e.remove()}}anchorHeadings(t,r){let e=/* @__PURE__ */ new Set;return Array.from(t.querySelectorAll(`h1, h2, h3, h4, h5, h6`)).filter(o=>!o.closest(`svg`)).map(o=>{let a=(o.textContent??``).trim(),i=u(a,`section`),l=i;for(let s=2;e.has(l);s++)l=`${i}-${s}`;e.add(l);let c=`${r}${l}`;return o.id=c,{id:c,text:a,level:Number(o.tagName.slice(1))}})}};function me(n,t,r){let e=n.querySelectorAll(`nav.${bt}`);if(!e.length)return;let o=A$2(),a=/* @__PURE__ */ new Map;for(let i of t)a.set(o(i.text.replace(/\s+/g,` `)),i.id);for(let i of e){r&&i.setAttribute(`aria-label`,r);let l=i.querySelector(`:scope > .${xt}`);l&&(l.textContent=r);for(let c of i.querySelectorAll(`a[href^="#"]`)){let s=a.get(J(c.getAttribute(`href`)?.slice(1)??``));s&&c.setAttribute(`href`,`#${s}`)}}}function ge(n,t,r){let e=/* @__PURE__ */ new Set;for(let o of n.querySelectorAll(`[id]`))o.closest(`svg`)||r.has(o.id)||(e.add(o.id),o.id=`${t}${o.id}`);for(let o of n.querySelectorAll(`a[href^="#"]`)){let a=J(o.getAttribute(`href`)?.slice(1)??``);e.has(a)&&o.setAttribute(`href`,`#${t}${a}`)}}function J(n){try{return decodeURIComponent(n)}catch{return n}}function pe(n){for(let t of Array.from(n.querySelectorAll(ie)))t.remove();for(let t of Array.from(n.querySelectorAll(`style`)))X.test(t.textContent??``)&&t.remove();for(let t of Array.from(n.querySelectorAll(`*`))){let r=!!t.closest(`svg`),e=t.localName===`a`;for(let{name:o,value:a}of Array.from(t.attributes)){let i=o.toLowerCase(),l$1=Array.from(a,s=>s.charCodeAt(0)>32?s:``).join(``);(i.startsWith(`on`)||i===`style`&&(X.test(a)||/expression\(/i.test(a))||i.startsWith(`data-`)&&!r||le.has(i)&&(e&&(i===`href`||i===`xlink:href`)?!se.test(l$1):l(a)&&!(t.localName===`img`&&i===`src`&&/^https?:/i.test(l$1)))||/^(?:javascript|vbscript):/i.test(l$1))&&t.removeAttribute(o)}}}export{fe as a,ye as c,Y as i,Se as n,ne as o,V as r,ve as s,Me as t};