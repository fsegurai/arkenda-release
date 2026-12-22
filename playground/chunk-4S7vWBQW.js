import{Pi as Oe,Qo as ie,Ys as k}from"./main-M2HRFGWF.js";import"./chunk-CyK4jim3.js";import"./chunk-6kdgAAPv.js";import"./chunk-B5fk5F2x.js";import"./chunk-Iegm1wtO.js";import"./chunk-DffwxdA0.js";import"./chunk-ZBMARP7n.js";import"./chunk-C0YNpoTs.js";import{t as i}from"./chunk-kJs9JaMn.js";import"./chunk-BxAKn4U8.js";import"./chunk-DPSGaivW.js";import"./chunk-C6QhcSr5.js";import"./chunk-BWrls83a.js";import{a as m,n as I$1}from"./chunk-CG6QhPPx.js";import"./chunk-DERTbgX7.js";import"./chunk-0eBht1KE.js";import"./chunk-X5_jMPnt.js";import"./chunk-BgANPNZu.js";import"./chunk-CT7seeKR.js";import"./chunk-CQZVlhCu.js";import"./chunk-CA09uffk.js";import"./chunk-CKf15kGR.js";import"./chunk-Dbc2FXGU.js";import"./chunk-CIfxldIk.js";import"./chunk-D6OHXQEl.js";import"./chunk-ghWrayzK.js";import"./chunk-CVuJb1Uw.js";import"./chunk-D0fHmERn.js";import"./chunk-DdtCJWkL.js";import"./chunk-CabIkCn2.js";import"./chunk-qI37q24Z.js";import"./chunk-Dkju2--Z.js";import"./chunk-D-RtgxWm.js";import"./chunk-B7-2RJCV.js";import"./chunk-CFYI6Y9X.js";import"./chunk-DWKK90X0.js";import"./chunk-Z8zrSNXN.js";import"./chunk-BcVJipCM.js";import"./chunk-MTJqsLoE.js";import"./chunk--WwHItoI.js";import"./chunk-B4Vmq-V0.js";import"./chunk-CHld2MPZ.js";import"./chunk-CMCuiZ5s.js";import"./chunk-BjRtqfIR.js";import"./chunk-Cgd1jUeC.js";import"./chunk-Bn76iBFe.js";import"./chunk-C3nwvl-5.js";import"./chunk-C08iyEnJ.js";import"./chunk-wP9-FkQF.js";import"./chunk-Bh8mkcN_.js";import"./chunk-B8Agmvpo.js";var n=class r{entries=/* @__PURE__ */ new Map;register(t,e){return this.entries.set(t,e),()=>{this.entries.get(t)===e&&this.entries.delete(t)}}has(t){return this.entries.has(t)}get(t){return this.entries.get(t)??null}static ɵfac=function(e){return new(e||r)};static ɵprov=ie({token:r,factory:r.ɵfac,providedIn:`root`})};var _=`vendor/p5/p5.min.js`;var P=`if (typeof setup === 'function' || typeof draw === 'function') new p5();`;var A=`vendor/three/three.core.js`;var I=`vendor/three/three.module.js`;var j=`vendor/three/OrbitControls.js`;var B=[`./three.core.js`];var q=[`three`];var N=[`three/addons/controls/OrbitControls.js`];function h(r,o,a=globalThis.fetch){let e=null;return()=>{if(!e){let s=new URL(r,o).href,c=a(s).then(l=>{if(!l.ok)throw new Error(`${r}: ${l.status}`);return l.text()});c.catch(()=>{e===c&&(e=null)}),e=c}return e}}function S(r,o=document.baseURI){let a=r.register(`p5`,{kind:`classic`,load:h(_,o),sketchSuffix:P}),e=r.register(`three-core`,{kind:`module`,load:h(A,o),importNames:B}),s=r.register(`three`,{kind:`module`,load:h(I,o),importNames:q,sends:[`three-core`,`three`,`three-orbit`]}),c=r.register(`three-orbit`,{kind:`module`,load:h(j,o),importNames:N});return()=>{a(),e(),s(),c()}}var b=`\`\`\`p5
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
\`\`\`
`;var y=`\`\`\`three
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const width = 320;
const height = 200;
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(width, height);
document.body.append(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf5f5f5);
const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
camera.position.set(2, 2, 3);
scene.add(new THREE.AmbientLight(0xffffff, 0.5), new THREE.DirectionalLight(0xffffff, 2));
const cube = new THREE.Mesh(new THREE.BoxGeometry(), new THREE.MeshStandardMaterial({ color: 0x3b82f6 }));
scene.add(cube);
const controls = new OrbitControls(camera, renderer.domElement);

renderer.setAnimationLoop(() => {
  cube.rotation.y += 0.01;
  controls.update();
  renderer.render(scene, camera);
});
\`\`\`
`;function W(r){for(let o of r.classList)if(o.startsWith(`language-`))return o.slice(9)||null;return null}function G(r){let o=/* @__PURE__ */ new Set,a=e=>{e instanceof HTMLPreElement&&!e.closest(`.ark-sketch`)&&o.add(e)};for(let e of r){a(e);for(let s of e.querySelectorAll(`pre`))a(s)}return[...o]}function V(r){let o=r.get(n),a=S(o),e=/* @__PURE__ */ new Set,s=/* @__PURE__ */ new WeakSet,c=null,l=null,p=!0,R=()=>(c??=import(`./chunk-1CXNX9HR.js`).then(t=>{let n=t.createSketchMounter(r);return p?l=n:n.dispose(),n}),c.catch(()=>{c=null}),c),m$1=t=>{e.delete(t),s.delete(t.element);try{t.dispose()}catch(n){k.warn(`editor`,`A sketch card could not be removed`,{},n)}},M=()=>{for(let t of e)t.element.isConnected||m$1(t)},H=t=>{M();let n=[];for(let d of G(t)){if(s.has(d))continue;let i=d.querySelector(`:scope > code`),u=i?W(i):null;i&&u&&o.has(u)&&n.push([d,u])}n.length!==0&&R().then(d=>{for(let[i,u]of n){if(!p||!i.isConnected||s.has(i))continue;s.add(i);let v=()=>i.querySelector(`:scope > code`)?.textContent??``;e.add({element:i,dispose:d.mount(i,u,v)})}}).catch(d=>k.warn(`editor`,`The sketch cards could not be loaded`,{},d))},C=r.get(i).add({id:`sketches`,attach:t=>({dispose:()=>{for(let n of e)t.contains(n.element)&&m$1(n)}}),afterRender:(t,n)=>H(n)}),f=r.get(Oe),O=r.get(I$1).register(()=>[{id:`sketch-p5`,title:f.translate(`sketches.insert.p5`),keywords:m(t=>f.translate(t),`sketches.keywords.p5`),group:`embeds`,detail:"```p5",text:b,cursor:b.indexOf(`createCanvas`)},{id:`sketch-three`,title:f.translate(`sketches.insert.three`),keywords:m(t=>f.translate(t),`sketches.keywords.three`),group:`embeds`,detail:"```three",text:y,cursor:y.indexOf(`const width`)}]);return()=>{p=!1,C(),O(),a();for(let t of e)m$1(t);l?.dispose(),l=null}}export{V as installSketches,n as t};