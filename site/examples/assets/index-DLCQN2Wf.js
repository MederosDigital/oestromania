const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./cycle-BVEWOf64.js","./cycle-BmKVV_na.css"])))=>i.map(i=>d[i]);
var Y=Object.defineProperty;var Q=(n,e,s)=>e in n?Y(n,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):n[e]=s;var P=(n,e,s)=>Q(n,typeof e!="symbol"?e+"":e,s);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))a(t);new MutationObserver(t=>{for(const c of t)if(c.type==="childList")for(const o of c.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function s(t){const c={};return t.integrity&&(c.integrity=t.integrity),t.referrerPolicy&&(c.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?c.credentials="include":t.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function a(t){if(t.ep)return;t.ep=!0;const c=s(t);fetch(t.href,c)}})();const Z="modulepreload",X=function(n,e){return new URL(n,e).href},F={},O=function(e,s,a){let t=Promise.resolve();if(s&&s.length>0){let o=function(b){return Promise.all(b.map(l=>Promise.resolve(l).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const m=document.getElementsByTagName("link"),p=document.querySelector("meta[property=csp-nonce]"),w=(p==null?void 0:p.nonce)||(p==null?void 0:p.getAttribute("nonce"));t=o(s.map(b=>{if(b=X(b,a),b in F)return;F[b]=!0;const l=b.endsWith(".css"),f=l?'[rel="stylesheet"]':"";if(!!a)for(let v=m.length-1;v>=0;v--){const d=m[v];if(d.href===b&&(!l||d.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${b}"]${f}`))return;const u=document.createElement("link");if(u.rel=l?"stylesheet":Z,l||(u.as="script"),u.crossOrigin="",u.href=b,w&&u.setAttribute("nonce",w),document.head.appendChild(u),l)return new Promise((v,d)=>{u.addEventListener("load",v),u.addEventListener("error",()=>d(new Error(`Unable to preload CSS for ${b}`)))})}))}function c(o){const m=new Event("vite:preloadError",{cancelable:!0});if(m.payload=o,window.dispatchEvent(m),!m.defaultPrevented)throw o}return t.then(o=>{for(const m of o||[])m.status==="rejected"&&c(m.reason);return e().catch(c)})};class C{__destroy_into_raw(){const e=this.__wbg_ptr;return this.__wbg_ptr=0,H.unregister(this),e}free(){const e=this.__destroy_into_raw();i.__wbg_world_free(e,0)}bodyPoints(){return i.world_bodyPoints(this.__wbg_ptr)>>>0}clothTriangles(){try{const t=i.__wbindgen_add_to_stack_pointer(-16)>>>0;i.world_clothTriangles(t,this.__wbg_ptr);var e=M().getInt32(t+0,!0),s=M().getInt32(t+4,!0),a=N(e,s).slice();return i.__wbindgen_export(e,s*4,4),a}finally{i.__wbindgen_add_to_stack_pointer(16)}}links(){try{const t=i.__wbindgen_add_to_stack_pointer(-16)>>>0;i.world_links(t,this.__wbg_ptr);var e=M().getInt32(t+0,!0),s=M().getInt32(t+4,!0),a=N(e,s).slice();return i.__wbindgen_export(e,s*4,4),a}finally{i.__wbindgen_add_to_stack_pointer(16)}}constructor(e){const s=i.world_new(e);return this.__wbg_ptr=s,H.register(this,this.__wbg_ptr,this),this}positions(){try{const t=i.__wbindgen_add_to_stack_pointer(-16)>>>0;i.world_positions(t,this.__wbg_ptr);var e=M().getInt32(t+0,!0),s=M().getInt32(t+4,!0),a=ee(e,s).slice();return i.__wbindgen_export(e,s*4,4),a}finally{i.__wbindgen_add_to_stack_pointer(16)}}setGravity(e){i.world_setGravity(this.__wbg_ptr,e)}setTone(e){i.world_setTone(this.__wbg_ptr,e)}setWind(e){i.world_setWind(this.__wbg_ptr,e)}shove(e,s){i.world_shove(this.__wbg_ptr,e,s)}spawnVillager(e){return i.world_spawnVillager(this.__wbg_ptr,e)!==0}step(){i.world_step(this.__wbg_ptr)}tick(){return i.world_tick(this.__wbg_ptr)>>>0}}Symbol.dispose&&(C.prototype[Symbol.dispose]=C.prototype.free);function J(){return{__proto__:null,"./loam_web_bg.js":{__proto__:null,__wbg___wbindgen_throw_4c88d8bf264fd984:function(e,s){throw new Error(te(e,s))},__wbindgen_init_externref_table:function(){const e=i.__wbindgen_externrefs;e.set(0,void 0),e.set(1024,void 0),e.set(1025,null),e.set(1026,!0),e.set(1027,!1)}}}}const H=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>i.__wbg_world_free(n,1));function ee(n,e){return n=n>>>0,ne().subarray(n/4,n/4+e)}function N(n,e){return n=n>>>0,se().subarray(n/4,n/4+e)}let x=null;function M(){return(x===null||x.buffer.detached===!0||x.buffer.detached===void 0&&x.buffer!==i.memory.buffer)&&(x=new DataView(i.memory.buffer)),x}let z=null;function ne(){return(z===null||z.byteLength===0)&&(z=new Float32Array(i.memory.buffer)),z}function te(n,e){return n=n>>>0,oe(ae().subarray(n,n+e))}let E=null;function se(){return(E===null||E.byteLength===0)&&(E=new Uint32Array(i.memory.buffer)),E}let L=null;function ae(){return(L===null||L.byteLength===0)&&(L=new Uint8Array(i.memory.buffer)),L}let R=new TextDecoder("utf-8",{ignoreBOM:!0});R.decode();const re=2146435072;let V=0;function oe(n){return V+=n.length,V>=re&&(R=new TextDecoder("utf-8",{ignoreBOM:!0}),R.decode(),V=n.length),R.decode(n)}let i;function ie(n,e){return i=n.exports,x=null,z=null,E=null,L=null,i.__wbindgen_start(),i}async function le(n,e){if(typeof Response=="function"&&n instanceof Response){if(!n.ok)throw new Error(`failed to fetch Wasm: ${n.status} ${n.statusText} fetching '${n.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(n,e)}catch(t){if(s(n.type)&&n.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",t);else throw t}const a=await n.arrayBuffer();return await WebAssembly.instantiate(a,e)}else{const a=await WebAssembly.instantiate(n,e);return a instanceof WebAssembly.Instance?{instance:a,module:n}:a}function s(a){switch(a){case"basic":case"cors":case"default":return!0}return!1}}let A;async function ce(n){return i!==void 0?i:(A===void 0&&(A=de(n),A.catch(()=>{A=void 0})),A)}async function de(n){n!==void 0&&(Object.getPrototypeOf(n)===Object.prototype?{module_or_path:n}=n:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),n===void 0&&(n=new URL(""+new URL("loam_web_bg-sWMkr7od.wasm",import.meta.url).href,import.meta.url));const e=J();(typeof n=="string"||typeof Request=="function"&&n instanceof Request||typeof URL=="function"&&n instanceof URL)&&(n=fetch(n));const{instance:s,module:a}=await le(await n,e);return ie(s)}const q="#b87b55",G="#4a5848",W=[.12,.11,.13,.05,.05,.07,.045,.03,.07,.045,.03,.09,.055,.035,.09,.055,.035];function B(n,e,s,a,t,c){const o=Math.atan2(s[1]-e[1],s[0]-e[0]),m=(p,w)=>{n.beginPath(),n.arc(e[0]-a*p,e[1]-a*p,a*w,o+Math.PI/2,o-Math.PI/2),n.arc(s[0]-t*p,s[1]-t*p,t*w,o-Math.PI/2,o+Math.PI/2),n.closePath(),n.fill()};n.fillStyle=c,m(0,1),n.fillStyle="#ffffff24",m(.25,.6)}class fe{constructor(){}static async world(e=41){return await ce(),new ue(e)}}class ue{constructor(e){P(this,"sim");P(this,"callbacks",new Set);this.sim=new C(e)}spawnVillager(e=!1){return this.sim.spawnVillager(e)}step(e=1/60){if(Math.abs(e-1/60)>1e-7)throw new RangeError("Loam uses a fixed 1/60 s step");const s=performance.now();this.sim.step();const a={tick:this.sim.tick(),points:this.sim.positions(),simMs:performance.now()-s};return this.callbacks.forEach(t=>t(a)),a}onFrame(e){return this.callbacks.add(e),()=>{this.callbacks.delete(e)}}draw(e,s,a=this.sim.positions()){const t=e.canvas.clientWidth,c=e.canvas.clientHeight,o=Math.min(c/(s>1?6:2.6),t/(s>1?8:3.2)),m=l=>{const f=a[l*3],k=a[l*3+1],u=a[l*3+2];return[t*(s>1?.16:.48)+(f+u*.34)*o,c*(s>1?.84:.88)-(k+u*.24)*o]};e.clearRect(0,0,t,c),e.strokeStyle="#d9d7cb",e.lineWidth=1;for(let l=-8;l<=10;l++)e.beginPath(),e.moveTo(t/2+l*o*.5,c*.88),e.lineTo(t/2+l*o*.2+t*.3,c*.25),e.stroke();const p=this.sim.clothTriangles();for(let l=0;l<p.length;l+=3){const f=m(p[l]),k=m(p[l+1]),u=m(p[l+2]);e.beginPath(),e.moveTo(f[0],f[1]),e.lineTo(k[0],k[1]),e.lineTo(u[0],u[1]),e.closePath(),e.fillStyle=l%2?"#779278a3":"#98ad88aa",e.fill(),e.strokeStyle="#4e705f35",e.lineWidth=.5,e.stroke()}const w=this.sim.links(),b=this.sim.bodyPoints();for(let l=0;l<s;l++){const f=Array.from({length:b},(d,r)=>m(l*b+r)),k=d=>a[(l*b+d)*3+2],u=[];for(let d=0;d<w.length;d+=2){const r=w[d],y=w[d+1];u.push({z:(k(r)+k(y))/2,a:r,b:y})}u.sort((d,r)=>d.z-r.z),e.lineJoin="round",e.lineWidth=.13*o,e.fillStyle=e.strokeStyle=q,e.beginPath();for(const d of[5,8,14,11])e.lineTo(f[d][0],f[d][1]);e.closePath(),e.fill(),e.stroke();for(const{a:d,b:r}of u)d<3&&[5,8,11,14].includes(r)||B(e,f[d],f[r],W[d]*o,W[r]*o,q);B(e,f[11],f[14],.1*o,.1*o,G);for(const[d,r]of[[11,12],[14,15]]){const y=[(f[d][0]+f[r][0])/2,(f[d][1]+f[r][1])/2];B(e,f[d],y,.095*o,.08*o,G)}const v=f[4];B(e,[v[0],v[1]-o*.07],[v[0],v[1]-o*.02],.1*o,.08*o,q)}}dispose(){this.callbacks.clear(),this.sim.free()}}const j=[{id:"cycle",number:"07",title:"Cadence. Until further notice.",category:"Motion",description:"One body. One bicycle. No finish line. Pedal into an endless staircase or a mountain range that has absolutely no reason to go this hard.",status:"live",code:!0,tag:"Logos · physical drivetrain · Wasm"},{id:"motion",number:"01",title:"A body, already alive.",category:"Motion",description:"Muscles hold a pose. A shove interrupts it. The same body finds its way back.",status:"live",code:!0,tag:"Verlet · muscle tone"},{id:"cloth",number:"02",title:"Let the wind in.",category:"Cloth",description:"A shoulder-pinned cape, real threads, and a breeze with a mind of its own.",status:"live",code:!0,tag:"XPBD · wind"},{id:"crowd",number:"03",title:"Twenty little lives.",category:"Motion",description:"Twenty articulated bodies on one browser thread. Same solver, different phases.",status:"live",code:!0,tag:"20 bodies · one thread"},{id:"theoframe",number:"04",title:"A doodle becomes an outfit.",category:"Theoframe",description:"Draw a little intention. Watch Easel cut, sew, and drape it into something you can wear. The first glimpse of Theoframe: a future beyond clothing.",status:"live",code:!1,tag:"Easel → Theoframe · live demo only"},{id:"material-lab",number:"05",title:"Every material has a breaking point.",category:"Destruction",description:"Glass, plasterboard, and timber, asked the same question by the same strike.",status:"planned",code:!1,tag:"Next · native port"},{id:"creature-response",number:"06",title:"One wound changes the walk.",category:"Living bodies",description:"An injury that reaches all the way from the surface to the next footstep.",status:"planned",code:!1,tag:"Next · native port"}],me=`import { Loam } from "../loam";

// Mount into any page containing <canvas id="loam"></canvas>.
const canvas = document.querySelector<HTMLCanvasElement>("#loam")!;
const ctx = canvas.getContext("2d")!;
const world = await Loam.world(41);
for (let i = 0; i < 1; i++) world.spawnVillager(false);
world.sim.setTone(0.8);

function resize() {
  const dpr = Math.min(devicePixelRatio, 2);
  canvas.width = canvas.clientWidth * dpr;
  canvas.height = canvas.clientHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
const observer = new ResizeObserver(resize);
observer.observe(canvas); // Give the canvas a CSS width and height.
canvas.addEventListener("pointerdown", () => world.sim.shove(0, 5));

let previous = performance.now(),
  accumulator = 0;
function frame(now: number) {
  accumulator += Math.min((now - previous) / 1000, 0.1);
  previous = now;
  while (accumulator >= 1 / 60) {
    world.step(1 / 60);
    accumulator -= 1 / 60;
  }
  world.draw(ctx, 1);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// On unmount: cancel the animation, observer.disconnect(), world.dispose().
`,pe=`import { Loam } from "../loam";

// Mount into any page containing <canvas id="loam"></canvas>.
const canvas = document.querySelector<HTMLCanvasElement>("#loam")!;
const ctx = canvas.getContext("2d")!;
const world = await Loam.world(41);
for (let i = 0; i < 1; i++) world.spawnVillager(true);
world.sim.setTone(0.8);
world.sim.setWind(3);

function resize() {
  const dpr = Math.min(devicePixelRatio, 2);
  canvas.width = canvas.clientWidth * dpr;
  canvas.height = canvas.clientHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
const observer = new ResizeObserver(resize);
observer.observe(canvas); // Give the canvas a CSS width and height.
canvas.addEventListener("pointerdown", () => world.sim.shove(0, 5));

let previous = performance.now(),
  accumulator = 0;
function frame(now: number) {
  accumulator += Math.min((now - previous) / 1000, 0.1);
  previous = now;
  while (accumulator >= 1 / 60) {
    world.step(1 / 60);
    accumulator -= 1 / 60;
  }
  world.draw(ctx, 1);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// On unmount: cancel the animation, observer.disconnect(), world.dispose().
`,he=`import { Loam } from "../loam";

// Mount into any page containing <canvas id="loam"></canvas>.
const canvas = document.querySelector<HTMLCanvasElement>("#loam")!;
const ctx = canvas.getContext("2d")!;
const world = await Loam.world(41);
for (let i = 0; i < 20; i++) world.spawnVillager(false);
world.sim.setTone(0.8);

function resize() {
  const dpr = Math.min(devicePixelRatio, 2);
  canvas.width = canvas.clientWidth * dpr;
  canvas.height = canvas.clientHeight * dpr;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
}
const observer = new ResizeObserver(resize);
observer.observe(canvas); // Give the canvas a CSS width and height.
canvas.addEventListener("pointerdown", () => world.sim.shove(0, 5));

let previous = performance.now(),
  accumulator = 0;
function frame(now: number) {
  accumulator += Math.min((now - previous) / 1000, 0.1);
  previous = now;
  while (accumulator >= 1 / 60) {
    world.step(1 / 60);
    accumulator -= 1 / 60;
  }
  world.draw(ctx, 20);
  requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
// On unmount: cancel the animation, observer.disconnect(), world.dispose().
`,be=`import init, { World } from "../pkg/loam_web";
export type Frame = { tick: number; points: Float32Array; simMs: number };
const SKIN = "#b87b55",
  CLOTH = "#4a5848";
/** Half the thickness of the body at each of its seventeen joints, metres. */
const GIRTH = [
  0.12, 0.11, 0.13, 0.05, 0.05, 0.07, 0.045, 0.03, 0.07, 0.045, 0.03, 0.09,
  0.055, 0.035, 0.09, 0.055, 0.035,
];
/** A rounded, tapering limb with its lit side up and to the left. */
function limb(
  ctx: CanvasRenderingContext2D,
  a: number[],
  b: number[],
  ra: number,
  rb: number,
  colour: string,
) {
  const turn = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const shape = (shift: number, thin: number) => {
    ctx.beginPath();
    ctx.arc(
      a[0] - ra * shift,
      a[1] - ra * shift,
      ra * thin,
      turn + Math.PI / 2,
      turn - Math.PI / 2,
    );
    ctx.arc(
      b[0] - rb * shift,
      b[1] - rb * shift,
      rb * thin,
      turn - Math.PI / 2,
      turn + Math.PI / 2,
    );
    ctx.closePath();
    ctx.fill();
  };
  ctx.fillStyle = colour;
  shape(0, 1);
  ctx.fillStyle = "#ffffff24";
  shape(0.25, 0.6);
}
export class Loam {
  private constructor() {}
  static async world(seed = 41) {
    await init();
    return new BrowserWorld(seed);
  }
}
export class BrowserWorld {
  readonly sim: World;
  private callbacks = new Set<(frame: Frame) => void>();
  constructor(seed: number) {
    this.sim = new World(seed);
  }
  spawnVillager(cape = false) {
    return this.sim.spawnVillager(cape);
  }
  step(dt = 1 / 60) {
    if (Math.abs(dt - 1 / 60) > 1e-7)
      throw new RangeError("Loam uses a fixed 1/60 s step");
    const start = performance.now();
    this.sim.step();
    const frame = {
      tick: this.sim.tick(),
      points: this.sim.positions(),
      simMs: performance.now() - start,
    };
    this.callbacks.forEach((cb) => cb(frame));
    return frame;
  }
  onFrame(cb: (frame: Frame) => void) {
    this.callbacks.add(cb);
    return () => {
      this.callbacks.delete(cb);
    };
  }
  draw(
    ctx: CanvasRenderingContext2D,
    count: number,
    points = this.sim.positions(),
  ) {
    const width = ctx.canvas.clientWidth,
      height = ctx.canvas.clientHeight;
    const scale = Math.min(
      height / (count > 1 ? 6 : 2.6),
      width / (count > 1 ? 8 : 3.2),
    );
    const project = (i: number) => {
      const x = points[i * 3],
        y = points[i * 3 + 1],
        z = points[i * 3 + 2];
      return [
        width * (count > 1 ? 0.16 : 0.48) + (x + z * 0.34) * scale,
        height * (count > 1 ? 0.84 : 0.88) - (y + z * 0.24) * scale,
      ];
    };
    ctx.clearRect(0, 0, width, height);
    ctx.strokeStyle = "#d9d7cb";
    ctx.lineWidth = 1;
    for (let i = -8; i <= 10; i++) {
      ctx.beginPath();
      ctx.moveTo(width / 2 + i * scale * 0.5, height * 0.88);
      ctx.lineTo(width / 2 + i * scale * 0.2 + width * 0.3, height * 0.25);
      ctx.stroke();
    }
    const tris = this.sim.clothTriangles();
    for (let i = 0; i < tris.length; i += 3) {
      const a = project(tris[i]),
        b = project(tris[i + 1]),
        c = project(tris[i + 2]);
      ctx.beginPath();
      ctx.moveTo(a[0], a[1]);
      ctx.lineTo(b[0], b[1]);
      ctx.lineTo(c[0], c[1]);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? "#779278a3" : "#98ad88aa";
      ctx.fill();
      ctx.strokeStyle = "#4e705f35";
      ctx.lineWidth = 0.5;
      ctx.stroke();
    }
    const links = this.sim.links(),
      n = this.sim.bodyPoints();
    for (let body = 0; body < count; body++) {
      const at = Array.from({ length: n }, (_, j) => project(body * n + j));
      const depth = (j: number) => points[(body * n + j) * 3 + 2];
      const parts: { z: number; a: number; b: number }[] = [];
      for (let j = 0; j < links.length; j += 2) {
        const a = links[j],
          b = links[j + 1];
        parts.push({ z: (depth(a) + depth(b)) / 2, a, b });
      }
      // The far side first, so that the near limbs pass in front.
      parts.sort((p, q) => p.z - q.z);
      // The trunk: shoulders to hips.
      ctx.lineJoin = "round";
      ctx.lineWidth = 0.13 * scale;
      ctx.fillStyle = ctx.strokeStyle = SKIN;
      ctx.beginPath();
      for (const j of [5, 8, 14, 11]) ctx.lineTo(at[j][0], at[j][1]);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      for (const { a, b } of parts) {
        // (the trunk already covers what reaches from it to a shoulder or a hip)
        if (a < 3 && [5, 8, 11, 14].includes(b)) continue;
        limb(ctx, at[a], at[b], GIRTH[a] * scale, GIRTH[b] * scale, SKIN);
      }
      // Shorts: the hips and the upper half of each thigh.
      limb(ctx, at[11], at[14], 0.1 * scale, 0.1 * scale, CLOTH);
      for (const [hip, knee] of [
        [11, 12],
        [14, 15],
      ]) {
        const half = [
          (at[hip][0] + at[knee][0]) / 2,
          (at[hip][1] + at[knee][1]) / 2,
        ];
        limb(ctx, at[hip], half, 0.095 * scale, 0.08 * scale, CLOTH);
      }
      const head = at[4];
      limb(
        ctx,
        [head[0], head[1] - scale * 0.07],
        [head[0], head[1] - scale * 0.02],
        0.1 * scale,
        0.08 * scale,
        SKIN,
      );
    }
  }
  dispose() {
    this.callbacks.clear();
    this.sim.free();
  }
}
`,ge=`//! Fixed-step browser adapter. The simulation is ProcBio's native Artic and XPBD Cloth.
use glam::{Mat4, Quat, Vec3, Vec3A};
use procbio::{
    body::{
        artic::{Artic, NP, Tone},
        rig::{self, Bone, Pose},
    },
    cloth::{self, Around, Cloth, solid::Solids},
};
use wasm_bindgen::prelude::*;

pub const DT: f32 = 1.0 / 60.0;
const MAX_BODIES: usize = 20;
struct Villager {
    body: Artic,
    origin: Vec3,
    cape: Option<Cloth>,
}

#[wasm_bindgen]
pub struct World {
    seed: u32,
    tick: u32,
    wind: f32,
    tone: f32,
    gravity: f32,
    bodies: Vec<Villager>,
}

#[wasm_bindgen]
impl World {
    #[wasm_bindgen(constructor)]
    pub fn new(seed: u32) -> Self {
        Self {
            seed,
            tick: 0,
            wind: 2.0,
            tone: 0.8,
            gravity: loam_core::EARTH_GRAVITY,
            bodies: vec![],
        }
    }
    #[wasm_bindgen(js_name = spawnVillager)]
    pub fn spawn_villager(&mut self, cape: bool) -> bool {
        if self.bodies.len() >= MAX_BODIES {
            return false;
        }
        let i = self.bodies.len();
        let origin = Vec3::new((i % 5) as f32 * 1.15, 0.0, (i / 5) as f32 * 1.2);
        let body = Artic::new(
            Mat4::from_translation(origin),
            &rig::solve(&Pose::default()),
        );
        let cape = cape.then(|| {
            let (x, tris) = cloth::sheet(9, 12, |u, v| {
                Vec3A::new(
                    origin.x - 0.30 + u as f32 * 0.075,
                    1.48 - v as f32 * 0.075,
                    origin.z + 0.16,
                )
            });
            let mut c = Cloth::new("cape", x, tris, 0.22, 0.008, 0.004);
            for u in 0..9 {
                c.hang(u, c.x[u as usize], c.x[u as usize]);
            }
            c
        });
        self.bodies.push(Villager { body, origin, cape });
        true
    }
    /// Exactly one 1/60 s tick; the host accumulates wall time, never variable solver steps.
    pub fn step(&mut self) {
        self.tick += 1;
        let t = self.tick as f32 * DT;
        for (i, v) in self.bodies.iter_mut().enumerate() {
            let phase = t * 2.5 + ((self.seed.wrapping_add(i as u32 * 73)) % 100) as f32 * 0.01;
            let mut p = Pose::default();
            p.set(
                Bone::LUpperArm,
                Quat::from_rotation_z(-0.20 + phase.sin() * 0.18),
            );
            p.set(
                Bone::RUpperArm,
                Quat::from_rotation_z(0.20 + phase.cos() * 0.18),
            );
            p.root.x = phase.sin() * 0.035;
            let root = Mat4::from_translation(v.origin);
            v.body.step(
                DT,
                root,
                &rig::solve(&p),
                &Tone::all(self.tone),
                self.gravity,
                &|p| p.y < 0.0,
            );
            if let Some(c) = &mut v.cape {
                let l = v.body.p[Bone::LUpperArm as usize];
                let r = v.body.p[Bone::RUpperArm as usize];
                for (u, h) in c.hooks.iter_mut().enumerate() {
                    h.a = (l.lerp(r, u as f32 / 8.0) + Vec3::Z * 0.16).into();
                    h.b = h.a;
                }
                let solids = Solids {
                    pull: Vec3A::new(0.0, -self.gravity, 0.0),
                    ..Default::default()
                };
                c.look();
                let around = Around {
                    body: None,
                    solids: &solids,
                    fingers: &[],
                    grips: [None; 2],
                    draught: Vec3A::new(self.wind * 0.2, 0.0, self.wind),
                    not: None,
                };
                for k in 0..4 {
                    c.step(DT / 4.0, k, &around);
                }
            }
        }
    }
    pub fn shove(&mut self, index: usize, strength: f32) {
        if !strength.is_finite() {
            return;
        }
        if let Some(v) = self.bodies.get_mut(index) {
            let at = v.body.p[Bone::Chest as usize];
            v.body.hit(at, Vec3::X, strength.clamp(-12.0, 12.0), 0.7);
        }
    }
    #[wasm_bindgen(js_name = setWind)]
    pub fn set_wind(&mut self, value: f32) {
        if value.is_finite() {
            self.wind = value.clamp(-8.0, 8.0);
        }
    }
    #[wasm_bindgen(js_name = setTone)]
    pub fn set_tone(&mut self, value: f32) {
        if value.is_finite() {
            self.tone = value.clamp(0.0, 1.0);
        }
    }
    #[wasm_bindgen(js_name = setGravity)]
    pub fn set_gravity(&mut self, value: f32) {
        if value.is_finite() {
            self.gravity = value.clamp(0.1, 25.0);
        }
    }
    pub fn tick(&self) -> u32 {
        self.tick
    }
    /// All body xyz positions in spawn order, followed by all cape xyz positions.
    pub fn positions(&self) -> Vec<f32> {
        self.bodies
            .iter()
            .flat_map(|v| v.body.p.iter().flat_map(|p| p.to_array()))
            .chain(
                self.bodies
                    .iter()
                    .filter_map(|v| v.cape.as_ref())
                    .flat_map(|c| c.x.iter().flat_map(|p| p.to_array())),
            )
            .collect()
    }
    #[wasm_bindgen(js_name = bodyPoints)]
    pub fn body_points(&self) -> usize {
        NP
    }
    pub fn links(&self) -> Vec<u32> {
        let mut edges: Vec<u32> = rig::ALL
            .iter()
            .filter_map(|b| b.parent().map(|p| [p as u32, *b as u32]))
            .flatten()
            .collect();
        edges.extend([Bone::Head as u32, rig::BONES as u32]);
        edges
    }
    #[wasm_bindgen(js_name = clothTriangles)]
    pub fn cloth_triangles(&self) -> Vec<u32> {
        let mut offset = (self.bodies.len() * NP) as u32;
        let mut out = vec![];
        for c in self.bodies.iter().filter_map(|v| v.cape.as_ref()) {
            out.extend(c.tris.iter().flat_map(|t| t.map(|k| k + offset)));
            offset += c.x.len() as u32;
        }
        out
    }
}

#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn repeatable_finite_motion_and_cloth_respond_to_input() {
        let run = |wind| {
            let mut w = World::new(41);
            w.spawn_villager(true);
            w.set_wind(wind);
            for i in 0..240 {
                if i == 60 {
                    w.shove(0, 5.0);
                }
                w.step();
            }
            w.positions()
        };
        let a = run(2.0);
        assert!(a.iter().all(|x| x.is_finite()));
        assert_eq!(a, run(2.0));
        assert_ne!(a, run(-2.0));
    }
    #[test]
    fn capacity_and_invalid_controls_are_bounded() {
        let mut w = World::new(1);
        for _ in 0..20 {
            assert!(w.spawn_villager(false));
        }
        assert!(!w.spawn_villager(false));
        w.set_wind(f32::NAN);
        w.set_tone(f32::INFINITY);
        w.set_gravity(f32::NAN);
        w.shove(usize::MAX, f32::NAN);
        w.step();
        assert!(w.positions().iter().all(|x| x.is_finite()));
        assert!(w.cloth_triangles().is_empty());
    }
}
`,ye=`import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

import { EffectComposer } from "three/addons/postprocessing/EffectComposer.js";
import { RenderPass } from "three/addons/postprocessing/RenderPass.js";
import { UnrealBloomPass } from "three/addons/postprocessing/UnrealBloomPass.js";
import { OutputPass } from "three/addons/postprocessing/OutputPass.js";
import "./cycle.css";

export async function mountCycle(host: HTMLElement): Promise<() => void> {
  host.innerHTML = \`<div class="cycle-shell"><div class="cycle-title"><div><span>LOAM / FIELD EXPERIMENT 07</span><h2>CADENCE <em>until further notice.</em></h2></div><div class="cycle-map"><button data-map="0" class="selected">The endless staircase</button><button data-map="1">Mountain fever</button></div></div><div class="cycle-view"><canvas aria-label="Third-person physical bicycle descent"></canvas><div class="cycle-loading" role="status"><span class="loader-ring"></span>Growing a rider. Fitting the insides.<small>Everything runs here. Give him a moment.</small></div><div class="cycle-hud"><div class="speed"><strong id="cycle-speed">0</strong><span>KM/H</span></div><div class="cycle-stat"><span>CADENCE</span><b id="cycle-rpm">0 RPM</b><span>RIDER → CRANK</span><b id="cycle-power">0 W</b></div></div><div class="cycle-condition"><span id="cycle-latch">GETTING A GRIP</span><p id="cycle-body">Head · left hand · right hand</p><div class="vital-line"><span id="cycle-pulse">♥ —</span><span id="cycle-blood">0 mL lost</span><span id="cycle-injury">No injuries. Yet.</span></div></div><div class="cycle-banner" hidden></div><div class="cycle-terrain-label">PROCEDURAL / NO FINISH LINE</div><div class="cycle-touch"><button data-drive="left" aria-label="Steer left">←</button><button data-drive="pedal">PEDAL</button><button data-drive="brake">BRAKE</button><button data-drive="right" aria-label="Steer right">→</button></div></div><div class="cycle-bottom"><div class="cycle-controls"><button id="cycle-pause">Pause</button><button id="cycle-reset">Start again ↻</button><button id="cycle-flex" aria-pressed="true">Unnecessary excess: ON</button><button id="cycle-camera">Reset camera</button><button id="cycle-mount">Replay captured mount</button><label>Distance<input id="cycle-distance" type="range" min="2.5" max="15" step=".1" value="5.8"></label><label>Overhead<input id="cycle-height" type="range" min=".15" max="1.3" step=".02" value=".55"></label></div><p><kbd>W / ↑</kbd> pedal <kbd>S / ↓</kbd> brake <kbd>A D / ← →</kbd> steer <kbd>Q E</kbd> lean · drag to orbit · wheel to zoom · <kbd>R</kbd> restart <kbd>F</kbd> flex <kbd>P</kbd> pause</p><details class="cycle-inspector"><summary>Tempt fate / rider rules</summary><div><button data-sever="13">Left foot</button><button data-sever="16">Right foot</button><button data-sever="11">Left leg</button><button data-sever="14">Right leg</button><button data-sever="7">Left hand</button><button data-sever="10">Right hand</button><button data-sever="4">Head</button><button id="cycle-launch">Bad idea: launch</button></div><p>Head attached + at least one hand attached = still riding. Feet and legs are optional. Blood loss alone cannot end this run. The living response is dampened while he’s cycling.</p><output id="cycle-debug"></output></details></div></div>\`;
  const shell = host.querySelector<HTMLElement>(".cycle-shell")!,
    view = host.querySelector<HTMLElement>(".cycle-view")!,
    canvas = view.querySelector("canvas")!;
  const loading = host.querySelector<HTMLElement>(".cycle-loading")!,
    banner = host.querySelector<HTMLElement>(".cycle-banner")!;
  const speed = host.querySelector("#cycle-speed")!,
    rpm = host.querySelector("#cycle-rpm")!,
    power = host.querySelector("#cycle-power")!;
  const renderer = new T.WebGLRenderer({
    canvas,
    antialias: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.85;
  renderer.outputColorSpace = T.SRGBColorSpace;
  const scene = new T.Scene();
  scene.background = new T.Color("#93b9bb");
  scene.fog = new T.FogExp2("#a4beb7", 0.008);
  const camera = new T.PerspectiveCamera(57, 1, 0.06, 500);
  camera.position.set(0, 4, 6);
  const sun = new T.DirectionalLight("#fff0c9", 2.3);
  sun.position.set(-15, 28, -12);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.left = -22;
  sun.shadow.camera.right = 22;
  sun.shadow.camera.top = 22;
  sun.shadow.camera.bottom = -22;
  sun.shadow.normalBias = 0.035;
  sun.shadow.bias = -0.0002;
  scene.add(sun, sun.target);
  scene.add(new T.HemisphereLight("#b9d9ec", "#514a39", 1.2));
  const sky = new T.Mesh(
    new T.SphereGeometry(400, 24, 12),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms: {
        zenith: { value: new T.Color("#476c8b") },
        horizon: { value: new T.Color("#bdc5bc") },
      },
      vertexShader:
        "varying vec3 direction; void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",
      fragmentShader:
        "varying vec3 direction;uniform vec3 zenith;uniform vec3 horizon;void main(){float h=clamp(normalize(direction).y,0.,1.);gl_FragColor=vec4(mix(horizon,zenith,pow(h,.45)),1.);}",
    }),
  );
  scene.add(sky);

  const composer = new EffectComposer(renderer);
  composer.addPass(new RenderPass(scene, camera));
  const bloom = new UnrealBloomPass(new T.Vector2(800, 500), 0.13, 0.4, 0.9);
  composer.addPass(bloom);
  composer.addPass(new OutputPass());
  const groundMaterial = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 1,
    flatShading: false,
  });
  const riderMaterial = new T.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.68,
    metalness: 0,
    side: T.DoubleSide,
  });
  const rider = new T.Mesh(new T.BufferGeometry(), riderMaterial);
  rider.frustumCulled = false;
  rider.castShadow = true;
  rider.receiveShadow = true;
  scene.add(rider);
  const bloodMaterial = new T.MeshStandardMaterial({
    color: "#5e000b",
    roughness: 0.25,
    metalness: 0.03,
    side: T.DoubleSide,
    transparent: true,
    opacity: 0.85,
    depthWrite: false,
  });
  const bloodStains = new T.InstancedMesh(
    new T.CircleGeometry(1, 7),
    bloodMaterial,
    1600,
  );
  bloodStains.frustumCulled = false;
  bloodStains.count = 0;
  scene.add(bloodStains);
  const particleMaterial = new T.PointsMaterial({
    color: "#a20818",
    size: 0.035,
    sizeAttenuation: true,
  });
  const particles = new T.Points(new T.BufferGeometry(), particleMaterial);
  particles.frustumCulled = false;
  scene.add(particles);
  const bikeRoot = new T.Group();
  scene.add(bikeRoot);
  let bike: T.Object3D | undefined;
  const bikeBones: Record<
    string,
    { node: T.Object3D; rest: T.Quaternion; axis: T.Vector3 }
  > = {};
  const assetURL = new URL(
    "cycle/roadbike.glb",
    new URL(import.meta.env.BASE_URL, location.href),
  );
  // Asset loader is replaceable: it consumes geometry + named pivots, while all mechanics stay in Wasm.
  new GLTFLoader().load(
    assetURL.href,
    (gltf) => {
      if (dead) return;
      bike = gltf.scene;
      bikeRoot.add(bike);
      bike.updateMatrixWorld(true);
      bike.traverse((o) => {
        if (o instanceof T.Mesh) {
          o.castShadow = true;
          o.receiveShadow = true;
        }
        if (
          [
            "front_wheel",
            "rear_wheel",
            "crank",
            "pedal_left",
            "pedal_right",
            "steer",
            "wheel_front",
            "wheel_rear",
            "steering",
          ].includes(o.name)
        ) {
          const q = new T.Quaternion();
          o.parent?.getWorldQuaternion(q);
          const axis = new T.Vector3(1, 0, 0);
          bikeBones[o.name] = { node: o, rest: o.quaternion.clone(), axis };
        }
      });
    },
    undefined,
    (error) => {
      loading.textContent = \`Bicycle asset could not load: \${String(error)}\`;
    },
  );
  const chunks = new Map<string, { group: T.Group; x: number; z: number }>(),
    pending = new Set<string>();
  const hazardMeshes = new Map<string, T.Object3D>();
  let worker: Worker | undefined,
    state = new Float32Array(28),
    ready = false,
    paused = false,
    dead = false,
    rich = true,
    mode = 0,
    epoch = 0;
  let yaw = 0.35,
    elevation = 0.55,
    distance = 5.8,
    drag: { x: number; y: number } | undefined,
    raf = 0,
    last = performance.now(),
    frames = 0,
    timer = 0,
    lastMS = 0;
  const follow = new T.Vector3(),
    target = new T.Vector3(),
    desired = new T.Vector3(),
    quat = new T.Quaternion(),
    dummy = new T.Object3D();
  const keys = new Set<string>(),
    touch = new Set<string>();
  function controls() {
    worker?.postMessage({
      type: "controls",
      pedal:
        keys.has("KeyW") || keys.has("ArrowUp") || touch.has("pedal") ? 1 : 0,
      brake:
        keys.has("KeyS") || keys.has("ArrowDown") || touch.has("brake") ? 1 : 0,
      steer:
        (keys.has("KeyD") || keys.has("ArrowRight") || touch.has("right")
          ? 1
          : 0) -
        (keys.has("KeyA") || keys.has("ArrowLeft") || touch.has("left")
          ? 1
          : 0),
      lean: (keys.has("KeyE") ? 1 : 0) - (keys.has("KeyQ") ? 1 : 0),
    });
  }
  function setGeometry(
    mesh: T.Mesh | T.Points,
    data: Float32Array,
    stride = 9,
  ) {
    const old = mesh.geometry;
    const g = new T.BufferGeometry();
    if (stride === 9) {
      const b = new T.InterleavedBuffer(data, 9);
      g.setAttribute("position", new T.InterleavedBufferAttribute(b, 3, 0));
      g.setAttribute("normal", new T.InterleavedBufferAttribute(b, 3, 3));
      g.setAttribute("color", new T.InterleavedBufferAttribute(b, 3, 6));
    } else {
      g.setAttribute("position", new T.BufferAttribute(data, 3));
    }
    g.computeBoundingSphere();
    mesh.geometry = g;
    old.dispose();
  }
  function disposeObject(o: T.Object3D) {
    o.traverse((n) => {
      if (n instanceof T.Mesh) {
        n.geometry.dispose();
        const materials = Array.isArray(n.material) ? n.material : [n.material];
        materials.forEach((m) => {
          if (m !== groundMaterial) m.dispose();
        });
      }
    });
    scene.remove(o);
  }
  function clearTerrain() {
    chunks.forEach((c) => disposeObject(c.group));
    chunks.clear();
    pending.clear();
    hazardMeshes.forEach((h) => disposeObject(h));
    hazardMeshes.clear();
  }
  function start() {
    epoch++;
    const own = epoch;
    worker?.terminate();
    clearTerrain();
    ready = false;
    state = new Float32Array(30);
    shell.dataset.tick = "0";
    loading.hidden = false;
    loading.innerHTML =
      '<span class="loader-ring"></span>Growing a rider. Fitting the insides.<small>The world is being made, right here.</small>';
    banner.hidden = true;
    worker = new Worker(new URL("./cycle.worker.ts", import.meta.url), {
      type: "module",
    });
    worker.onmessage = (event) => {
      if (dead || own !== epoch) return;
      const m = event.data;
      if (m.type === "ready") {
        ready = true;
        loading.hidden = true;
        controls();
        requestChunks(true);
      } else if (m.type === "frame") {
        state = m.state;
        shell.dataset.tick = String(state[0]);
        shell.dataset.crank = String(state[9]);
        shell.dataset.power = String(state[13]);
        shell.dataset.mount = String(state[28]);
        shell.dataset.attached = String(state[14]);
        shell.dataset.hands = String(state[19]);
        shell.dataset.legs = String(state[20]);
        shell.dataset.dead = String(state[15]);
        if (m.mesh.length) setGeometry(rider, m.mesh);
        if (m.particles.length) {
          const p = new Float32Array((m.particles.length / 4) * 3);
          for (let i = 0, j = 0; i < m.particles.length; i += 4) {
            p[j++] = m.particles[i];
            p[j++] = m.particles[i + 1];
            p[j++] = m.particles[i + 2];
          }
          setGeometry(particles, p, 3);
        } else {
          setGeometry(particles, new Float32Array(), 3);
        }
        drawStains(m.blood);
        updateHUD(m.error);
        requestChunks();
      } else if (m.type === "chunk") {
        pending.delete(m.key);
        addChunk(m);
      } else if (m.type === "timing") {
        lastMS = m.ms;
      } else if (m.type === "error") {
        loading.hidden = false;
        loading.textContent = \`The rider could not continue: \${m.message}\`;
      }
    };
    worker.onerror = (e) => {
      loading.hidden = false;
      loading.textContent = \`The simulation could not start: \${e.message}\`;
    };
    worker.postMessage({
      type: "init",
      seed: 41,
      mode,
      motionURL: new URL(
        "cycle/roadbike-mount-motion.json",
        new URL(import.meta.env.BASE_URL, location.href),
      ).href,
    });
    follow.set(0, 0, 0);
    keys.clear();
    touch.clear();
    paused = false;
    host.querySelector("#cycle-pause")!.textContent = "Pause";
  }
  function requestChunks(force = false) {
    if (!ready) return;
    const cx = Math.floor(state[1] / 24),
      cz = Math.floor(state[3] / 24);
    const radius = rich ? 5 : 3;
    const sideRadius = mode === 1 && rich ? 3 : 2;
    for (let z = cz - radius; z <= cz + 2; z++)
      for (let x = cx - sideRadius; x <= cx + sideRadius; x++) {
        if (mode === 0 && x !== -1 && x !== 0) continue;
        const key = \`\${x},\${z},\${rich}\`;
        if (!chunks.has(key) && !pending.has(key)) {
          pending.add(key);
          worker!.postMessage({
            type: "chunk",
            x,
            z,
            rich,
            detail: Math.abs(x - cx) <= 2 && Math.abs(z - cz) <= 3,
            key,
          });
        }
      }
    for (const [key, c] of chunks)
      if (
        force ||
        Math.abs(c.x - cx) > sideRadius + 1 ||
        Math.abs(c.z - cz) > radius + 3
      ) {
        disposeObject(c.group);
        chunks.delete(key);
      }
  }
  function drawStains(data: Float32Array) {
    bloodStains.count = Math.min(data.length / 5, 1600);
    for (let i = 0; i < bloodStains.count; i++) {
      const p = i * 5;
      dummy.position.set(data[p], data[p + 1], data[p + 2]);
      dummy.rotation.set(-Math.PI / 2, 0, data[p + 4] * 6.28);
      dummy.scale.set(data[p + 3], data[p + 3] * (0.8 + data[p + 4]), 1);
      dummy.updateMatrix();
      bloodStains.setMatrixAt(i, dummy.matrix);
    }
    bloodStains.instanceMatrix.needsUpdate = true;
  }
  const rockGeometry = new T.IcosahedronGeometry(1, 0),
    trunkGeometry = new T.CylinderGeometry(0.11, 0.17, 1, 5),
    treeGeometry = new T.ConeGeometry(0.8, 2.5, 6),
    grassGeometry = new T.ConeGeometry(0.08, 0.7, 3),
    columnGeometry = new T.BoxGeometry(0.8, 2, 0.8);
  function addInstances(
    parent: T.Group,
    geometry: T.BufferGeometry,
    rows: number[][],
    colour: string,
    offset: number,
  ) {
    if (!rows.length) return;
    const material = new T.MeshStandardMaterial({
      color: colour,
      roughness: 0.92,
      flatShading: true,
    });
    const inst = new T.InstancedMesh(geometry.clone(), material, rows.length);
    rows.forEach((r, i) => {
      dummy.position.set(r[0], r[1] + r[4] * offset, r[2]);
      dummy.scale.set(r[4], r[4], r[4]);
      dummy.rotation.set(0, (r[0] * r[2]) % 6.28, 0);
      if (geometry === rockGeometry) {
        dummy.scale.y *= 0.8;
        dummy.rotation.z = r[4] * 0.3;
      }
      dummy.updateMatrix();
      inst.setMatrixAt(i, dummy.matrix);
    });
    inst.castShadow = rich;
    inst.receiveShadow = true;
    parent.add(inst);
  }
  function addChunk(m: {
    key: string;
    x: number;
    z: number;
    rich: boolean;
    mesh: Float32Array;
    scenery: Float32Array;
    hazards: Float32Array;
  }) {
    if (m.rich !== rich) return;
    const group = new T.Group();
    const ground = new T.Mesh(new T.BufferGeometry(), groundMaterial);
    setGeometry(ground, m.mesh);
    ground.receiveShadow = true;
    group.add(ground);
    const rows = Array.from({ length: m.scenery.length / 5 }, (_, i) =>
      Array.from(m.scenery.slice(i * 5, i * 5 + 5)),
    );
    const select = (kind: number) => rows.filter((r) => r[3] === kind);
    addInstances(group, rockGeometry, select(0), "#606c61", 0.5);
    if (mode === 1) {
      addInstances(group, trunkGeometry, select(1), "#514433", 0.5);
      addInstances(group, treeGeometry, select(1), "#345b3d", 1.7);
      addInstances(group, grassGeometry, select(2), "#a9a15b", 0.35);
      addInstances(group, rockGeometry, select(3), "#8a8374", 0.35);
      if (rich) addInstances(group, columnGeometry, select(4), "#89877a", 1);
    }
    scene.add(group);
    chunks.set(m.key, { group, x: m.x, z: m.z });
    shell.dataset.chunks = String(chunks.size);
    for (let i = 0; i < m.hazards.length; i += 5) {
      const [x, y, z, kind, s] = Array.from(m.hazards.slice(i, i + 5));
      const key = \`\${x},\${z}\`;
      if (hazardMeshes.has(key)) continue;
      const h = hazard(kind, s);
      h.position.set(x, y, z);
      scene.add(h);
      hazardMeshes.set(key, h);
    }
  }
  function hazard(kind: number, size: number) {
    const g = new T.Group();
    const metal = new T.MeshStandardMaterial({
      color: kind === 0 ? "#bd6645" : "#535a5d",
      metalness: 0.65,
      roughness: 0.4,
    });
    if (kind === 0) {
      for (let i = 0; i < 4; i++) {
        const spike = new T.Mesh(new T.ConeGeometry(0.11, 0.95, 5), metal);
        spike.position.set(
          ((i % 2) - 0.5) * 0.5,
          0.48,
          Math.floor(i / 2) * 0.4 - 0.2,
        );
        g.add(spike);
      }
      const base = new T.Mesh(new T.BoxGeometry(0.95, 0.1, 0.9), metal);
      base.position.y = 0.05;
      g.add(base);
    } else if (kind === 1) {
      const disk = new T.Mesh(
        new T.CylinderGeometry(0.65, 0.65, 0.09, 24),
        metal,
      );
      disk.rotation.z = Math.PI / 2;
      disk.position.y = 0.75;
      g.add(disk);
      for (let i = 0; i < 16; i++) {
        const tooth = new T.Mesh(new T.ConeGeometry(0.09, 0.18, 3), metal);
        const a = (i / 16) * Math.PI * 2;
        tooth.position.set(0, 0.75 + Math.cos(a) * 0.67, Math.sin(a) * 0.67);
        tooth.rotation.x = a;
        g.add(tooth);
      }
      g.userData.saw = true;
    } else if (kind === 2) {
      const b = new T.Mesh(
        new T.CylinderGeometry(0.42, 0.45, 1.2, 10),
        new T.MeshStandardMaterial({
          color: "#bd703e",
          metalness: 0.4,
          roughness: 0.65,
        }),
      );
      b.position.y = 0.6;
      g.add(b);
    } else {
      const b = new T.Mesh(
        rockGeometry.clone(),
        new T.MeshStandardMaterial({
          color: "#686555",
          roughness: 1,
          flatShading: true,
        }),
      );
      b.position.y = 0.7;
      b.scale.set(1, 0.9, 1.2);
      g.add(b);
    }
    g.scale.setScalar(size);
    g.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.castShadow = true;
        o.receiveShadow = true;
      }
    });
    return g;
  }
  function updateHUD(error: string) {
    speed.textContent = String(Math.round(state[8] * 3.6));
    rpm.textContent = \`\${Math.round((state[10] * 60) / (2 * Math.PI))} RPM\`;
    power.textContent = \`\${Math.round(state[13])} W\`;
    host.querySelector("#cycle-latch")!.textContent =
      state[28] < 1
        ? "MOUNTING / CAPTURED FROM YOUR VIDEO"
        : state[14]
          ? "STILL HANGING ON"
          : state[15]
            ? "FINALLY STILL"
            : "OFF THE BIKE. STILL HERE.";
    host.querySelector("#cycle-body")!.textContent =
      \`Head \${state[21] ? "attached" : "gone"} · L hand \${state[19] & 1 ? "attached" : "gone"} · R hand \${state[19] & 2 ? "attached" : "gone"} · Legs \${state[20] === 3 ? "both" : state[20] ? "one" : "optional"}\`;
    host.querySelector("#cycle-pulse")!.textContent =
      \`♥ \${Math.round(state[26])} BPM\`;
    host.querySelector("#cycle-blood")!.textContent =
      \`\${Math.round(state[16])} mL lost\`;
    host.querySelector("#cycle-injury")!.textContent =
      \`\${state[22]} wounds · \${state[18]} fractures\`;
    host.querySelector("#cycle-debug")!.textContent =
      \`\${state[27]} anatomical cells · \${state[23]} released organs · \${lastMS.toFixed(1)} ms worker step\${error ? " · " + error : ""}\`;
    if (state[15]) {
      banner.hidden = false;
      banner.innerHTML =
        "<strong>At last. Completely still.</strong><span>Press R. He has places to be.</span>";
    }
  }
  function pause() {
    paused = !paused;
    worker?.postMessage({ type: "pause", paused });
    host.querySelector("#cycle-pause")!.textContent = paused
      ? "Resume"
      : "Pause";
  }
  function flex() {
    rich = !rich;
    host.querySelector("#cycle-flex")!.textContent =
      \`Unnecessary excess: \${rich ? "ON" : "OFF"}\`;
    host
      .querySelector("#cycle-flex")!
      .setAttribute("aria-pressed", String(rich));
    renderer.setPixelRatio(Math.min(devicePixelRatio, rich ? 1.5 : 1));
    sun.shadow.mapSize.set(rich ? 2048 : 1024, rich ? 2048 : 1024);
    sun.shadow.map?.dispose();
    sun.shadow.map = null;
    bloom.enabled = rich;
    scene.fog = new T.FogExp2("#a4beb7", rich ? 0.008 : 0.015);
    clearTerrain();
    requestChunks();
    resize();
  }
  const keydown = (e: KeyboardEvent) => {
    if (!shell.isConnected) return;
    if ((e.target as HTMLElement).tagName === "INPUT") return;
    const handled = [
      "KeyW",
      "KeyS",
      "KeyA",
      "KeyD",
      "KeyQ",
      "KeyE",
      "ArrowUp",
      "ArrowDown",
      "ArrowLeft",
      "ArrowRight",
      "KeyR",
      "KeyF",
      "KeyP",
    ];
    if (!handled.includes(e.code)) return;
    e.preventDefault();
    if (e.repeat) return;
    keys.add(e.code);
    if (e.code === "KeyR") start();
    if (e.code === "KeyF") flex();
    if (e.code === "KeyP") pause();
    controls();
  };
  const keyup = (e: KeyboardEvent) => {
    keys.delete(e.code);
    controls();
  };
  const blur = () => {
    keys.clear();
    touch.clear();
    controls();
  };
  window.addEventListener("keydown", keydown);
  window.addEventListener("keyup", keyup);
  window.addEventListener("blur", blur);
  host.querySelectorAll<HTMLButtonElement>("[data-drive]").forEach((b) => {
    b.onpointerdown = (e) => {
      e.preventDefault();
      b.setPointerCapture(e.pointerId);
      touch.add(b.dataset.drive!);
      controls();
    };
    b.onpointerup = b.onpointercancel = () => {
      touch.delete(b.dataset.drive!);
      controls();
    };
  });
  host.querySelectorAll<HTMLButtonElement>("[data-map]").forEach(
    (b) =>
      (b.onclick = () => {
        mode = +b.dataset.map!;
        host.querySelector("[data-map].selected")?.classList.remove("selected");
        b.classList.add("selected");
        start();
      }),
  );
  host.querySelector("#cycle-pause")!.addEventListener("click", pause);
  host.querySelector("#cycle-reset")!.addEventListener("click", start);
  host.querySelector("#cycle-flex")!.addEventListener("click", flex);
  host
    .querySelector("#cycle-mount")!
    .addEventListener("click", () => worker?.postMessage({ type: "mount" }));
  host.querySelector("#cycle-camera")!.addEventListener("click", () => {
    yaw = 0;
    elevation = 0.55;
    distance = 5.8;
  });
  host.querySelector<HTMLInputElement>("#cycle-distance")!.oninput = (e) =>
    (distance = +(e.target as HTMLInputElement).value);
  host.querySelector<HTMLInputElement>("#cycle-height")!.oninput = (e) =>
    (elevation = +(e.target as HTMLInputElement).value);
  host
    .querySelectorAll<HTMLButtonElement>("[data-sever]")
    .forEach(
      (b) =>
        (b.onclick = () =>
          worker?.postMessage({ type: "sever", bone: +b.dataset.sever! })),
    );
  host
    .querySelector("#cycle-launch")!
    .addEventListener("click", () => worker?.postMessage({ type: "launch" }));
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    drag = { x: e.clientX, y: e.clientY };
  };
  canvas.onpointermove = (e) => {
    if (!drag) return;
    yaw -= (e.clientX - drag.x) * 0.008;
    elevation = T.MathUtils.clamp(
      elevation + (e.clientY - drag.y) * 0.006,
      0.12,
      1.4,
    );
    drag = { x: e.clientX, y: e.clientY };
  };
  canvas.onpointerup = canvas.onpointercancel = () => (drag = undefined);
  canvas.onwheel = (e) => {
    e.preventDefault();
    distance = T.MathUtils.clamp(distance + e.deltaY * 0.008, 2.0, 18);
  };
  function resize() {
    renderer.setSize(view.clientWidth, view.clientHeight, false);
    composer.setSize(view.clientWidth, view.clientHeight);
    camera.aspect = view.clientWidth / view.clientHeight;
    camera.updateProjectionMatrix();
  }
  const observer = new ResizeObserver(resize);
  observer.observe(view);
  function animate(now: number) {
    if (dead) return;
    const dt = Math.min((now - last) / 1000, 0.06);
    last = now;
    timer += dt;
    frames++;
    if (ready) {
      bikeRoot.position.set(state[1], state[2], state[3]);
      quat.set(state[4], state[5], state[6], state[7]);
      bikeRoot.quaternion.copy(quat);
      for (const [name, b] of Object.entries(bikeBones)) {
        const angle = name.includes("wheel")
          ? -state[11]
          : name === "crank"
            ? -state[9]
            : name.includes("pedal")
              ? state[9]
              : 0;
        b.node.quaternion.copy(b.rest);
        if (name === "steer" || name === "steering")
          b.node.quaternion.multiply(
            new T.Quaternion().setFromAxisAngle(
              new T.Vector3(0, 1, 0),
              -(state[29] ?? 0) * 0.45,
            ),
          );
        if (angle)
          b.node.quaternion.premultiply(
            new T.Quaternion().setFromAxisAngle(b.axis, angle),
          );
      }
      target.set(state[1], state[2] + 0.95, state[3]);
      if (frames < 5 || follow.lengthSq() === 0) follow.copy(target);
      else follow.lerp(target, 1 - Math.exp(-dt * 6));
      const heading = new T.Vector3(0, 0, 1).applyQuaternion(quat);
      const baseYaw = Math.atan2(heading.x, heading.z) + yaw;
      desired
        .set(
          Math.sin(baseYaw) * Math.cos(elevation) * distance,
          Math.sin(elevation) * distance,
          Math.cos(baseYaw) * Math.cos(elevation) * distance,
        )
        .add(follow);
      camera.position.lerp(desired, 1 - Math.exp(-dt * 10));
      camera.lookAt(follow);
      sun.position.copy(follow).add(new T.Vector3(-15, 28, -12));
      sun.target.position.copy(follow);
      for (const [key, h] of hazardMeshes) {
        if (h.position.distanceTo(follow) > 210) {
          disposeObject(h);
          hazardMeshes.delete(key);
        } else if (h.userData.saw) h.rotation.x = now * 0.002;
      }
      sky.position.copy(camera.position);
    }
    composer.render();
    raf = requestAnimationFrame(animate);
  }
  raf = requestAnimationFrame(animate);
  resize();
  start();
  return () => {
    dead = true;
    worker?.terminate();
    cancelAnimationFrame(raf);
    observer.disconnect();
    window.removeEventListener("keydown", keydown);
    window.removeEventListener("keyup", keyup);
    window.removeEventListener("blur", blur);
    clearTerrain();
    scene.traverse((o) => {
      if (o instanceof T.Mesh) {
        o.geometry.dispose();
        (Array.isArray(o.material) ? o.material : [o.material]).forEach((m) =>
          m.dispose(),
        );
      }
    });
    particles.geometry.dispose();
    particleMaterial.dispose();
    bloodMaterial.dispose();
    composer.dispose();
    renderer.dispose();
  };
}
`,we=`/// <reference lib="webworker" />
import init, { Descent } from "../pkg-cycle/loam_cycle";
let world: Descent | undefined;
let paused = false,
  last = 0,
  accumulated = 0,
  ticks = 0,
  running = false;
let sentTicks = -1;
function packet(mesh = true) {
  if (!world) return;
  const state = world.state(),
    body = mesh ? world.mesh() : new Float32Array(),
    particles = world.particles(),
    blood = world.blood();
  self.postMessage(
    {
      type: "frame",
      state,
      mesh: body,
      particles,
      blood,
      error: world.error(),
    },
    { transfer: [state.buffer, body.buffer, particles.buffer, blood.buffer] },
  );
}
function frame() {
  if (!world || !running) return;
  try {
    const now = performance.now();
    accumulated += paused ? 0 : Math.min((now - last) / 1000, 0.05);
    last = now;
    const start = now;
    while (accumulated >= 1 / 60) {
      world.step();
      accumulated -= 1 / 60;
      ticks++;
    }
    if (!paused && ticks !== sentTicks) {
      packet(ticks % 2 === 0);
      sentTicks = ticks;
    }
    self.postMessage({ type: "timing", ms: performance.now() - start });
    setTimeout(frame, 8);
  } catch (error) {
    running = false;
    self.postMessage({ type: "error", message: String(error) });
  }
}
self.onmessage = async (event) => {
  const m = event.data;
  try {
    if (m.type === "init") {
      await init();
      world = new Descent(m.seed ?? 41, m.mode ?? 0);
      if (m.motionURL) {
        const response = await fetch(m.motionURL);
        if (response.ok) {
          const clip = await response.json();
          world.set_motion(
            new Float32Array(clip.positions.flat(2)),
            new Float32Array(clip.root_translation.flat()),
            clip.fps,
          );
        }
      }
      last = performance.now();
      running = true;
      self.postMessage({ type: "ready" });
      packet();
      frame();
    } else if (world) {
      if (m.type === "controls")
        world.controls(m.pedal, m.steer, m.lean, m.brake);
      if (m.type === "pause") {
        paused = m.paused;
        packet();
      }
      if (m.type === "sever") {
        world.sever(m.bone);
        packet();
      }
      if (m.type === "launch") world.launch();
      if (m.type === "mount") world.mount();
      if (m.type === "chunk") {
        const mesh = world.terrain(m.x, m.z, m.rich && m.detail !== false),
          scenery = world.scenery(m.x, m.z, m.rich && m.detail !== false);
        const hazards = new Float32Array(
          Array.from({ length: 3 }, (_, i) =>
            Array.from(world!.hazards(m.z * 3 + i)),
          ).flat(),
        );
        self.postMessage(
          {
            type: "chunk",
            key: m.key,
            x: m.x,
            z: m.z,
            rich: m.rich,
            mesh,
            scenery,
            hazards,
          },
          { transfer: [mesh.buffer, scenery.buffer, hazards.buffer] },
        );
      }
    }
  } catch (error) {
    self.postMessage({ type: "error", message: String(error) });
  }
};
`,ve=`//! Browser-only bicycle descent. Logos owns anatomy, wounds, life and native articulation.
//! The arcade immortality and attachment rules are local to this scenario.
mod bicycle;
mod terrain;
use bicycle::{Bicycle, STEP};
use glam::{Mat4, Quat, Vec2, Vec3};
use logos::{
    alive::{Alive, Around, Blow},
    humanoid::BodyRay,
    kin::{Carrier, Kin, Mark},
    kinematics::{
        artic::{Artic, Tone},
        rig::{self, BONES, Bone, Frames, Pose},
    },
    people::{HumanBuild, Surface, Villager},
    spill::{Spill, Spot},
    viscera::Insides,
    vital::smart::Harm,
};
use std::collections::BTreeSet;
use wasm_bindgen::prelude::*;
const DT: f32 = 1.0 / 60.0;
struct Fragment {
    surface: Surface,
    frame: Frames,
    origin: Mat4,
    shift: Vec3,
    velocity: Vec3,
    age: f32,
}
struct Drop {
    p: Vec3,
    v: Vec3,
    age: f32,
}
#[wasm_bindgen]
pub struct Descent {
    seed: u32,
    mode: u32,
    tick: u32,
    bike: Bicycle,
    villager: Villager,
    alive: Alive,
    body: Artic,
    pose: Pose,
    frames: Frames,
    surface: Surface,
    fragments: Vec<Fragment>,
    insides: Insides,
    spill: Spill,
    stains: Vec<[f32; 5]>,
    drops: Vec<Drop>,
    hit: BTreeSet<i32>,
    leaks: BTreeSet<usize>,
    effort: f32,
    steer: f32,
    lean: f32,
    brake: f32,
    attached: bool,
    dead: bool,
    handmask: u32,
    legmask: u32,
    head: bool,
    fractures: u32,
    immobile: u32,
    last_damage: f32,
    dirty: bool,
    last_error: String,
    motion: Vec<[Vec3; BONES]>,
    trajectory: Vec<Vec3>,
    motion_fps: f32,
    mount_clock: Option<f32>,
}
fn connected(v: &Villager, bone: Bone) -> bool {
    v.human.body.anatomy().is_some_and(|a| {
        a.cells()
            .iter()
            .any(|c| c.bone == bone && c.attached() && c.present())
    })
}
/// Scenario rule. In particular, neither feet nor legs occur in this predicate.
fn latched(head: bool, hands: u32) -> bool {
    head && hands != 0
}
#[wasm_bindgen]
impl Descent {
    #[wasm_bindgen(constructor)]
    pub fn new(seed: u32, mode: u32) -> Result<Self, JsValue> {
        #[cfg(target_arch = "wasm32")]
        console_error_panic_hook::set_once();
        let env = loam_core::Environment::new(
            seed as u64,
            9.81,
            loam_core::Climate {
                celsius: 19.0,
                rain: 0.15,
            },
            loam_core::Biosphere {
                light: 0.75,
                plants: 0.8,
                ground: [0.3, 0.35, 0.2],
                leaf: [0.2, 0.4, 0.1],
            },
        )
        .map_err(|e| JsValue::from_str(&e.to_string()))?;
        let mut kin = Kin::of(&env);
        kin.skin = [0.58, 0.38, 0.25];
        kin.second = kin.skin;
        kin.hair = [0.09, 0.06, 0.04];
        kin.bald = true;
        kin.mark = Mark::Bands;
        kin.ears = 0.0;
        kin.carrier = Carrier::IronHaem;
        kin.height = 1.0;
        kin.legs = 1.0;
        kin.build = 27.0;
        kin.face.skull_by = 0.0;
        kin.face.eyes = 0.02;
        kin.face.apart = 0.0;
        kin.face.slant = -0.03;
        kin.face.nose = 0.10;
        kin.face.brow = 0.004;
        kin.face.cheeks = 0.002;
        kin.face.mouth = -0.002;
        kin.face.lips = 0.08;
        kin.face.jaw = 0.06;
        kin.face.chin = 0.002;
        kin.face.long = 0.0;
        kin.face.head = 1.0;
        kin.face.neck = 0.0;
        kin.face.shoulders = 0.015;
        kin.face.chest = 0.04;
        kin.blood = [0.58, 0.015, 0.02];
        kin.meat = [0.78, 0.12, 0.1];
        let mut villager = Villager::born_with_build(
            42,
            &kin,
            HumanBuild {
                bmi: 27.0,
                muscle: 1.3,
                age: 39.0,
            },
        )
        .map_err(|e| JsValue::from_str(&e.to_string()))?;
        villager.undressed = true;
        let alive = Alive::new(&mut villager);
        let bike = Bicycle::new(seed, mode.min(1));
        let pose = Pose::default();
        let frames = villager.frames(&pose);
        let mut body = Artic::new(bike.frame(), &frames);
        body.anatomy(villager.human.body.native_build());
        let (surface, _) = villager.surface();
        let surface = prepare_human_surface(surface, &villager.rest());
        let mut s = Self {
            seed,
            mode: mode.min(1),
            tick: 0,
            bike,
            villager,
            alive,
            body,
            pose,
            frames,
            surface,
            fragments: vec![],
            insides: Insides::new(Vec3::ZERO),
            spill: Spill::new(Vec2::ZERO),
            stains: vec![],
            drops: vec![],
            hit: BTreeSet::new(),
            leaks: BTreeSet::new(),
            effort: 0.0,
            steer: 0.0,
            lean: 0.0,
            brake: 0.0,
            attached: true,
            dead: false,
            handmask: 3,
            legmask: 3,
            head: true,
            fractures: 0,
            immobile: 0,
            last_damage: -10.0,
            dirty: true,
            last_error: String::new(),
            motion: vec![],
            trajectory: vec![],
            motion_fps: 25.0,
            mount_clock: None,
        };
        s.pose = s.pedalling();
        s.frames = s.villager.frames(&s.pose);
        s.body = Artic::new(s.bike.frame(), &s.frames);
        s.body.anatomy(s.villager.human.body.native_build());
        Ok(s)
    }
    /// Joint targets recovered by local ExMR. The native Artic solver still owns motion.
    pub fn set_motion(&mut self, positions: &[f32], trajectory: &[f32], fps: f32) -> bool {
        if positions.is_empty()
            || !positions.len().is_multiple_of(BONES * 3)
            || positions.len() > 100_000
            || positions.iter().chain(trajectory).any(|p| !p.is_finite())
            || !fps.is_finite()
            || !(1.0..=120.0).contains(&fps)
        {
            return false;
        }
        self.motion = positions
            .chunks_exact(BONES * 3)
            .map(|f| std::array::from_fn(|i| Vec3::from_slice(&f[i * 3..i * 3 + 3])))
            .collect();
        self.trajectory = trajectory.chunks_exact(3).map(Vec3::from_slice).collect();
        self.motion_fps = fps;
        self.mount_clock = Some(0.0);
        self.pose = self.pedalling();
        self.frames = self.villager.frames(&self.pose);
        self.body = Artic::new(self.bike.frame(), &self.frames);
        self.body.anatomy(self.villager.human.body.native_build());
        true
    }
    pub fn mount(&mut self) {
        if self.attached && !self.motion.is_empty() {
            self.mount_clock = Some(0.0);
        }
    }
    pub fn controls(&mut self, pedal: f32, steer: f32, lean: f32, brake: f32) {
        let c = |v: f32, a, b| if v.is_finite() { v.clamp(a, b) } else { 0.0 };
        self.effort = c(pedal, 0.0, 1.0);
        self.steer = c(steer, -1.0, 1.0);
        self.lean = c(lean, -1.0, 1.0);
        self.brake = c(brake, 0.0, 1.0);
    }
    pub fn step(&mut self) {
        self.tick += 1;
        if let Some(t) = &mut self.mount_clock {
            *t += DT;
            if *t * self.motion_fps >= (self.motion.len().saturating_sub(1)) as f32 {
                self.mount_clock = None;
            }
        }
        let t = self.tick as f32 * DT;
        let blood = self.villager.vital.heart.lost as f32;
        self.alive.step(
            &mut self.villager,
            &Around {
                speed: 0.0,
                seconds: t,
                work: self.effort * 0.65,
                wind: self.bike.v.length(),
                bled: blood,
                dead: self.dead,
                down: !self.attached,
                far: 0,
                ..Default::default()
            },
            DT,
        );
        self.pose = self.pedalling();
        // Native tone assumes standing legs. This bicycle rule instead derives each
        // joint from retained tissue/structural quality, so losing legs cannot disable arms.
        let anatomy = self.villager.human.body.anatomy().unwrap();
        let tone = Tone(rig::ALL.map(|b| {
            let segment = anatomy.segment(b);
            if connected(&self.villager, b) {
                segment.frac().min(segment.joint).clamp(0.0, 1.0)
            } else {
                0.0
            }
        }));
        let vitality = (1.0 - self.villager.drained * 0.7).max(0.18);
        let available = tone.0.iter().copied().fold(0.0, f32::max) * vitality;
        for _ in 0..2 {
            let root = self.bike.frame();
            let f = self.villager.frames(&self.pose);
            let mut drive = 0.0;
            if self.attached && !self.dead && self.mount_clock.is_none() {
                // A muscle force acts on each crank lever. If legs are gone, the scenario's
                // hand-to-crank coupling transmits the surviving upper-body muscle effort instead.
                for side in 0..2 {
                    let angle = self.bike.crank + side as f32 * std::f32::consts::PI;
                    let lever = Vec3::new(0.0, angle.sin() * 0.16, angle.cos() * 0.16);
                    let tangent = Vec3::new(0.0, angle.cos(), -angle.sin());
                    let desired = self.bike.pedal(side, self.bike.crank + 0.35 * self.effort);
                    let actual = self.bike.pedal(side, self.bike.crank);
                    let foot = if side == 0 { Bone::LFoot } else { Bone::RFoot };
                    let force =
                        if self.legmask & (1 << side) != 0 && connected(&self.villager, foot) {
                            // Reaction of the simulated foot's compliant pedal constraint.
                            // The articulated muscles must actually move against the lever.
                            let moved = root.inverse().transform_point3(self.body.p[foot as usize]);
                            ((moved - actual) * 100_000.0).clamp_length_max(800.0 * available)
                        } else {
                            // Deliberate scenario exception: surviving arm effort is coupled
                            // through the grips to the crank when that leg no longer exists.
                            (desired - actual) * 3200.0 * available
                        };
                    drive += force.dot(tangent) * lever.length();
                    let carrier = if self.legmask & (1 << side) != 0 {
                        if side == 0 {
                            Bone::LThigh
                        } else {
                            Bone::RThigh
                        }
                    } else if self.handmask & 1 != 0 {
                        Bone::LUpperArm
                    } else {
                        Bone::RUpperArm
                    };
                    let i = carrier as usize;
                    let reaction = root.transform_vector3(force) * STEP * 0.00025;
                    self.body.q[i] += reaction;
                }
            }
            self.bike.mass = 14.0
                + if self.attached {
                    self.villager
                        .human
                        .body
                        .native_build()
                        .mass
                        .iter()
                        .sum::<f32>()
                } else {
                    0.0
                };
            self.bike.step(
                self.seed, self.mode, drive, self.steer, self.lean, self.brake,
            );
            if self.attached {
                // At least one hand stays pinned; the pelvis is the seat constraint. Feet are
                // not an attachment requirement and disappear with their real anatomical parts.
                let hands = [Bone::LHand, Bone::RHand];
                self.body.pins = std::array::from_fn(|i| {
                    if self.handmask & (1 << i) != 0 && self.mount_clock.is_none() {
                        Some((
                            hands[i] as usize,
                            self.bike.frame().transform_point3(Vec3::new(
                                if i == 0 { -0.18 } else { 0.18 },
                                0.94,
                                -0.40,
                            )),
                        ))
                    } else {
                        None
                    }
                });
                self.body.step(
                    STEP,
                    self.bike.frame(),
                    &f,
                    &tone.scaled(0.8 * vitality),
                    9.81,
                    &|p| p.y < terrain::height(self.seed, self.mode, p.x, p.z),
                );
                let hip = self
                    .bike
                    .frame()
                    .transform_point3(f.head[Bone::Pelvis as usize]);
                let shift = hip - self.body.p[0];
                self.body.p[0] += shift * 0.75;
                self.body.q[0] += shift * 0.75;
                for (side, bone) in [Bone::LFoot, Bone::RFoot].into_iter().enumerate() {
                    if self.mount_clock.is_none()
                        && self.legmask & (1 << side) != 0
                        && connected(&self.villager, bone)
                    {
                        let at = self
                            .bike
                            .frame()
                            .transform_point3(self.bike.pedal(side, self.bike.crank));
                        self.body.p[bone as usize] = self.body.p[bone as usize].lerp(at, 0.8);
                    }
                }
            } else {
                self.body.pins = [None; 2];
                self.body.step(
                    STEP,
                    Mat4::IDENTITY,
                    &self.frames,
                    &tone.scaled(0.18 * vitality),
                    9.81,
                    &|p| p.y < terrain::height(self.seed, self.mode, p.x, p.z),
                );
            }
        }
        let root = if self.attached {
            self.bike.frame()
        } else {
            Mat4::IDENTITY
        };
        let wanted = self.villager.frames(&self.pose);
        self.frames = self.body.frames(root, &wanted);
        self.pose = logos::alive::posed(&self.frames, &self.villager.rest());
        if self.bike.impact > 25.0 && t - self.last_damage > 0.5 && self.tick > 90 {
            let bone = if self.bike.impact > 180.0 {
                Bone::Chest
            } else if self.tick.is_multiple_of(2) {
                Bone::LShin
            } else {
                Bone::RShin
            };
            self.injure(bone, self.bike.impact * 2.0, 0);
        }
        self.collisions();
        self.bleed();
        for f in &mut self.fragments {
            f.age += DT;
            f.velocity.y -= 9.81 * DT;
            f.shift += f.velocity * DT;
            let origin = f
                .origin
                .transform_point3(f.surface.0.first().map_or(Vec3::ZERO, |p| p.at))
                + f.shift;
            let ground = terrain::height(self.seed, self.mode, origin.x, origin.z);
            if origin.y < ground + 0.04 {
                f.shift.y += ground + 0.04 - origin.y;
                f.velocity.y = f.velocity.y.abs() * 0.18;
                f.velocity.x *= 0.96;
                f.velocity.z *= 0.96;
            }
        }
        self.fragments.retain(|f| f.age < 35.0);
        if self.fragments.len() > 24 {
            self.fragments.remove(0);
        }
        let seed = self.seed;
        let mode = self.mode;
        if !self.insides.is_empty() {
            self.insides.step(DT, &self.frames, root, &|p| {
                terrain::height(seed, mode, p.x, p.z)
            });
        }
        self.spill.run(DT);
        if available < 0.025 && self.body.speed() < 0.04 {
            self.immobile += 1;
        } else {
            self.immobile = 0;
        }
        // Wounds and blood loss are never an early death trigger in this scenario.
        self.dead = self.immobile >= 120;
    }
    pub fn sever(&mut self, bone: u32) -> bool {
        let Some(b) = rig::ALL.get(bone as usize).copied() else {
            return false;
        };
        let before = self.villager.wounds();
        let result = self.villager.sever(&self.pose, b);
        if result.is_ok() {
            let _ = self.villager.human.body.detach_joint(b);
        }
        match result {
            Ok(_) => {
                self.villager.marked(before, 900.0, 0.0);
                self.alive.struck(
                    &mut self.villager,
                    Blow {
                        bone: b,
                        at: self.frames.rest[b as usize],
                        way: Vec3::X,
                        joules: 900.0,
                        harm: Harm::Prick,
                    },
                );
                self.changed();
                true
            }
            Err(e) => {
                self.last_error = e.to_string();
                false
            }
        }
    }
    /// A physical launch for crash testing. It does not directly create any wound.
    pub fn launch(&mut self) {
        self.bike.v += self.bike.forward() * 10.0 + Vec3::Y * 4.0;
        self.bike.omega += self.bike.q * Vec3::new(2.0, 0.0, 1.0);
    }
    pub fn terrain(&self, cx: i32, cz: i32, rich: bool) -> Vec<f32> {
        terrain::mesh(self.seed, self.mode, cx, cz, rich)
    }
    pub fn hazards(&self, cell: i32) -> Vec<f32> {
        terrain::hazards(self.seed, self.mode, cell)
    }
    /// Cosmetic placement data, generated in Wasm from the same seed and ground.
    pub fn scenery(&self, cx: i32, cz: i32, rich: bool) -> Vec<f32> {
        let mut out = vec![];
        let count = if rich { 96 } else { 16 };
        for i in 0..count {
            let x = (cx as f32 + terrain::random(self.seed ^ 9, cx * 101 + i, cz)) * terrain::TILE;
            let z = (cz as f32 + terrain::random(self.seed ^ 13, cx, cz * 101 + i)) * terrain::TILE;
            if (self.mode == 1 && Vec2::new(x, z).length() < 12.0)
                || (self.mode == 0 && x.abs() < 6.5)
            {
                continue;
            }
            let y = terrain::height(self.seed, self.mode, x, z);
            let kind = (terrain::random(self.seed ^ 27, i + cx, cz) * 5.0).floor();
            let scale = 0.4 + terrain::random(self.seed ^ 48, cx, i + cz) * 2.0;
            out.extend([x, y, z, kind, scale]);
        }
        out
    }
    pub fn height(&self, x: f32, z: f32) -> f32 {
        terrain::height(self.seed, self.mode, x, z)
    }
    pub fn error(&self) -> String {
        self.last_error.clone()
    }
    pub fn state(&self) -> Vec<f32> {
        let mut out = vec![
            self.tick as f32,
            self.bike.p.x,
            self.bike.p.y,
            self.bike.p.z,
        ];
        out.extend(self.bike.q.to_array());
        out.extend([
            self.bike.v.length(),
            self.bike.crank,
            self.bike.cadence,
            self.bike.wheel,
            self.bike.torque,
            self.bike.power,
            if self.attached { 1.0 } else { 0.0 },
            if self.dead { 1.0 } else { 0.0 },
            self.villager.vital.heart.lost as f32,
            self.alive.pain(),
            self.fractures as f32,
            self.handmask as f32,
            self.legmask as f32,
            if self.head { 1.0 } else { 0.0 },
            self.villager.wounds() as f32,
            self.insides.out().0 as f32,
            self.bike.contact as f32,
            self.body.speed(),
            self.villager.vital.heart.rate as f32,
            self.villager
                .human
                .body
                .anatomy()
                .map_or(0, |a| a.cells().len()) as f32,
        ]);
        out.push(self.mount_clock.map_or(1.0, |t| {
            t * self.motion_fps / (self.motion.len().max(1) - 1).max(1) as f32
        }));
        out.push(self.steer);
        out.push(self.villager.height());
        out
    }
    pub fn mesh(&mut self) -> Vec<f32> {
        if self.dirty {
            let (surface, _) = self.villager.surface();
            self.surface = prepare_human_surface(surface, &self.villager.rest());
            self.dirty = false;
        }
        let root = if self.attached {
            self.bike.frame()
        } else {
            Mat4::IDENTITY
        };
        let mut out = vec![];
        surface_mesh(&self.surface, &self.frames, root, Vec3::ZERO, &mut out);
        for f in &self.fragments {
            surface_mesh(&f.surface, &f.frame, f.origin, f.shift, &mut out);
        }
        if !self.insides.is_empty() {
            let seed = self.seed;
            let mode = self.mode;
            for p in self.insides.draw(&self.frames, root, &|p| {
                terrain::height(seed, mode, p.x, p.z)
            }) {
                out.extend(p.at.to_array());
                out.extend(p.normal.to_array());
                out.extend(p.colour);
            }
        }
        out
    }
    pub fn particles(&self) -> Vec<f32> {
        self.drops
            .iter()
            .flat_map(|d| [d.p.x, d.p.y, d.p.z, d.age])
            .collect()
    }
    pub fn blood(&self) -> Vec<f32> {
        self.stains.iter().flatten().copied().collect()
    }
}
impl Descent {
    fn pedalling(&self) -> Pose {
        let rest = self.villager.rest();
        let mut p = Pose {
            root: Vec3::new(0.0, 1.02, 0.275) - rest[0],
            root_rot: Quat::from_rotation_x(-0.32),
            ..Pose::default()
        };
        if !self.attached {
            return self.pose;
        }
        if let Some(clock) = self.mount_clock {
            let i = ((clock * self.motion_fps) as usize).min(self.motion.len() - 1);
            let cap = &self.motion[i];
            let source = self.trajectory.get(i).copied().unwrap_or(Vec3::ZERO);
            let end = self.trajectory.last().copied().unwrap_or(Vec3::ZERO);
            let hip = Vec3::new(0.0, 1.02, 0.275) + (source - end) * Vec3::new(1.0, 0.35, 1.0);
            p.root = hip - rest[0];
            let neck = cap[Bone::Neck as usize];
            p.root_rot = Quat::from_rotation_x(neck.z.atan2(neck.y).clamp(-0.9, 0.4));
            for (up, fore, end) in [
                (Bone::LUpperArm, Bone::LForearm, Bone::LHand),
                (Bone::RUpperArm, Bone::RForearm, Bone::RHand),
                (Bone::LThigh, Bone::LShin, Bone::LFoot),
                (Bone::RThigh, Bone::RShin, Bone::RFoot),
            ] {
                rig::two_bone_on(
                    &mut p,
                    up,
                    fore,
                    rest[end as usize],
                    hip + cap[end as usize],
                    cap[fore as usize],
                    &rest,
                );
            }
            return p;
        }
        // Living reflexes still run; only their visible deviation is damped while cycling.
        for i in 1..BONES {
            p.rot[i] = Quat::IDENTITY.slerp(self.alive.pose().rot[i], 0.12);
        }
        for (side, (upper, fore, hand)) in [
            (Bone::LUpperArm, Bone::LForearm, Bone::LHand),
            (Bone::RUpperArm, Bone::RForearm, Bone::RHand),
        ]
        .into_iter()
        .enumerate()
        {
            if self.handmask & (1 << side) != 0 {
                rig::two_bone_on(
                    &mut p,
                    upper,
                    fore,
                    rest[hand as usize],
                    Vec3::new(if side == 0 { -0.18 } else { 0.18 }, 0.94, -0.40),
                    Vec3::new(if side == 0 { -0.6 } else { 0.6 }, -0.3, -0.3),
                    &rest,
                );
            }
        }
        for (side, (thigh, shin, foot)) in [
            (Bone::LThigh, Bone::LShin, Bone::LFoot),
            (Bone::RThigh, Bone::RShin, Bone::RFoot),
        ]
        .into_iter()
        .enumerate()
        {
            if self.legmask & (1 << side) != 0 {
                rig::two_bone_on(
                    &mut p,
                    thigh,
                    shin,
                    rest[foot as usize],
                    self.bike.pedal(side, self.bike.crank + 0.35 * self.effort) + Vec3::Y * 0.04,
                    Vec3::NEG_Z,
                    &rest,
                );
            }
        }
        p
    }
    fn changed(&mut self) {
        let root = if self.attached {
            self.bike.frame()
        } else {
            Mat4::IDENTITY
        };
        let (_, loose) = self.villager.apart();
        for surface in loose {
            if !surface.0.is_empty() {
                self.fragments.push(Fragment {
                    surface,
                    frame: self.frames,
                    origin: root,
                    shift: Vec3::ZERO,
                    velocity: self.bike.v + Vec3::Y * 0.8,
                    age: 0.0,
                });
            }
        }
        self.villager.let_go();
        if let Some(given) = self.villager.opens() {
            self.villager.empties(&given);
            self.insides
                .take(given, &self.frames, root, self.bike.v * 0.2);
        }
        self.handmask = (u32::from(connected(&self.villager, Bone::LHand)))
            | (u32::from(connected(&self.villager, Bone::RHand)) << 1);
        self.legmask = (u32::from(connected(&self.villager, Bone::LFoot)))
            | (u32::from(connected(&self.villager, Bone::RFoot)) << 1);
        self.head = connected(&self.villager, Bone::Head);
        let should = latched(self.head, self.handmask);
        if self.attached && !should {
            // Preserve the world-space momentum when the seat/grip constraints release.
            for b in rig::ALL {
                let i = b as usize;
                self.frames.head[i] = root.transform_point3(self.frames.head[i]);
                self.frames.rot[i] = self.bike.q * self.frames.rot[i];
            }
            self.insides.orphaned();
        }
        self.attached = should;
        let mask = rig::ALL
            .iter()
            .filter(|b| !connected(&self.villager, **b))
            .fold(0u32, |m, b| m | 1 << (*b as u32));
        self.body.lose(mask);
        self.dirty = true;
        let new = self.villager.torn();
        for (i, (vessel, at)) in new.into_iter().enumerate() {
            let id = vessel as usize;
            if self.leaks.insert(id) {
                self.alive.opened(&mut self.villager, vessel, at);
                let bed = logos::gore::physiology::heart::BEDS
                    [(i + 2).min(logos::gore::physiology::heart::BEDS.len() - 1)];
                self.villager
                    .vital
                    .heart
                    .wound(bed, (vessel.wide() as f64).max(1.0), true);
            }
        }
    }
    fn injure(&mut self, bone: Bone, joules: f32, kind: u32) {
        self.last_damage = self.tick as f32 * DT;
        let before = self.villager.wounds();
        self.alive.struck(
            &mut self.villager,
            Blow {
                bone,
                at: self.frames.rest[bone as usize],
                way: Vec3::Y,
                joules,
                harm: if kind == 1 { Harm::Prick } else { Harm::Knock },
            },
        );
        let local = self.frames.head[bone as usize];
        let radius = (0.008 + joules.sqrt() * 0.0017).clamp(0.008, 0.095);
        let result = self.villager.shoot(
            &self.pose,
            &[BodyRay {
                from: local + Vec3::Y * 0.35,
                direction: Vec3::NEG_Y,
                radius,
                reach: 0.8,
            }],
        );
        if let Err(e) = result {
            self.last_error = e.to_string();
        }
        if joules > 450.0
            && !matches!(
                bone,
                Bone::Head | Bone::Chest | Bone::Abdomen | Bone::Pelvis | Bone::Neck
            )
            && let Ok(report) = self.villager.human.body.fracture_bone(bone, joules)
            && !report.affected_structures.is_empty()
        {
            self.fractures += 1;
        }
        if kind == 1 && joules > 700.0 {
            let _ = self.villager.sever(&self.pose, bone);
            let _ = self.villager.human.body.detach_joint(bone);
        }
        self.villager.marked(before, joules, 0.0);
        let bed = logos::gore::physiology::heart::BEDS[2];
        self.villager
            .vital
            .heart
            .wound(bed, (joules * 0.004).clamp(0.15, 6.0) as f64, false);
        self.changed();
    }
    fn collisions(&mut self) {
        if self.tick < 60 {
            return;
        }
        let cell = (self.bike.p.z / 8.0).floor() as i32;
        let root = if self.attached {
            self.bike.frame()
        } else {
            Mat4::IDENTITY
        };
        for i in cell - 1..=cell + 1 {
            if self.hit.contains(&i) {
                continue;
            }
            let h = terrain::hazards(self.seed, self.mode, i);
            if h.is_empty() {
                continue;
            }
            let centre = Vec3::new(h[0], h[1] + h[4] * 0.6, h[2]);
            let reach = h[4] * if h[3] == 1.0 { 1.0 } else { 0.7 };
            let mut contact = None;
            for b in rig::ALL {
                if !connected(&self.villager, b) {
                    continue;
                }
                let p = root.transform_point3(self.frames.head[b as usize]);
                let d = p.distance(centre);
                if d < reach + 0.14 {
                    contact = Some(b);
                    break;
                }
            }
            let frame = self.bike.p + Vec3::Y * 0.5;
            if frame.distance(centre) < reach + 0.55 {
                let n = (frame - centre).normalize_or(Vec3::Y);
                let speed = (-self.bike.v.dot(n)).max(0.0);
                if speed > 1.0 {
                    self.bike.v += n * speed * 1.25;
                    self.bike.omega += (frame - self.bike.p).cross(n) * speed;
                }
            }
            if let Some(b) = contact {
                let speed = self.bike.v.length().max(3.0);
                self.hit.insert(i);
                self.injure(b, 0.5 * 5.0 * speed * speed, if h[3] < 2.0 { 1 } else { 0 });
            }
        }
        if self.hit.len() > 512 {
            self.hit.clear();
        }
    }
    fn bleed(&mut self) {
        let seed = self.seed;
        let mode = self.mode;
        if self.tick.is_multiple_of(3) && self.villager.wounds() > 0 && self.drops.len() < 1600 {
            let root = if self.attached {
                self.bike.frame()
            } else {
                Mat4::IDENTITY
            };
            let bone = if self.legmask != 3 {
                Bone::Pelvis
            } else {
                Bone::Chest
            };
            let at = if let Some((at, _)) = self
                .villager
                .wound_sites()
                .get((self.tick / 3) as usize % self.villager.wounds().max(1))
            {
                root.transform_point3(self.villager.brought(*at, &self.frames).0)
            } else {
                root.transform_point3(self.frames.head[bone as usize])
            };
            let flow = self
                .villager
                .vital
                .heart
                .leaks
                .iter()
                .map(|l| l.mm2)
                .sum::<f64>() as f32;
            let n = (flow.sqrt() * 1.5).clamp(1.0, 12.0) as usize;
            for i in 0..n {
                let r = terrain::random(seed, self.tick as i32, i as i32);
                self.drops.push(Drop {
                    p: at,
                    v: self.bike.v + Vec3::new((r - 0.5) * 3.0, 0.4 + r, -1.0 + r),
                    age: 0.0,
                });
            }
        }
        for d in &mut self.drops {
            d.age += DT;
            d.v.y -= 9.81 * DT;
            d.p += d.v * DT;
            let y = terrain::height(seed, mode, d.p.x, d.p.z);
            if d.p.y <= y + 0.01 {
                d.age = 99.0;
                let width =
                    0.035 + 0.04 * terrain::random(seed, self.tick as i32, (d.p.x * 100.0) as i32);
                self.stains.push([
                    d.p.x,
                    y + 0.014,
                    d.p.z,
                    width,
                    terrain::random(seed, self.tick as i32, 31),
                ]);
                self.spill.fall(Spot {
                    at: Vec2::new(d.p.x, d.p.z),
                    wide: width,
                    deep: 0.2,
                    way: Vec2::new(d.v.x, d.v.z).normalize_or_zero(),
                    of: 1,
                    seed: self.tick,
                });
            }
        }
        self.drops.retain(|d| d.age < 5.0);
        if self.stains.len() > 1600 {
            self.stains.drain(..self.stains.len() - 1600);
        }
        let lost = self.villager.vital.heart.lost as f32;
        self.villager.drained = (lost / self.villager.vital.heart.whole() as f32).clamp(0.0, 1.0);
        if self.tick.is_multiple_of(60) && self.villager.wounds() > 0 {
            self.dirty = true;
        }
    }
}
/// Half the height over which the neck's skin passes from its own joints to the head's.
const NECK_BLEND: f32 = 0.05;
/// \`share\` of the way from what a point of skin follows to following \`joint\` alone.
fn toward(from: logos::interop::Binding, joint: u8, share: f32) -> logos::interop::Binding {
    let mut to = from;
    if share <= 0.0 {
        return to;
    }
    for w in &mut to.weights {
        *w *= 1.0 - share;
    }
    let k = (0..4).find(|&k| to.joints[k] == joint).unwrap_or_else(|| {
        (0..4).fold(0, |a, b| if to.weights[b] < to.weights[a] { b } else { a })
    });
    if to.joints[k] != joint {
        to.joints[k] = joint;
        to.weights[k] = 0.0;
    }
    to.weights[k] += share;
    let all: f32 = to.weights.iter().sum();
    for w in &mut to.weights {
        *w /= all;
    }
    to
}
/// A skull is rigid; skin above the neck follows its head joint, not the chest.
/// Average normals at shared skin corners while retaining sharp exposed-tissue walls.
fn prepare_human_surface(mut surface: Surface, rest: &[Vec3; BONES]) -> Surface {
    use logos::people::Part;
    let cut = (rest[Bone::Neck as usize].y + rest[Bone::Head as usize].y) * 0.5;
    let key = |p: Vec3| {
        [
            (p.x * 100000.0).round() as i32,
            (p.y * 100000.0).round() as i32,
            (p.z * 100000.0).round() as i32,
        ]
    };
    let mut normals = std::collections::BTreeMap::<[i32; 3], Vec3>::new();
    for p in &surface.0 {
        if p.part == Part::Skin {
            *normals.entry(key(p.at)).or_default() += p.normal;
        }
    }
    for p in &mut surface.0 {
        if p.part != Part::Flesh {
            let t = ((p.at.y - (cut - NECK_BLEND)) / (2.0 * NECK_BLEND)).clamp(0.0, 1.0);
            p.bind = toward(p.bind, Bone::Head as u8, t * t * (3.0 - 2.0 * t));
        }
        if p.part == Part::Skin
            && let Some(n) = normals.get(&key(p.at))
        {
            p.normal = n.normalize_or(p.normal);
        }
    }
    surface
}
fn surface_mesh(surface: &Surface, frames: &Frames, root: Mat4, shift: Vec3, out: &mut Vec<f32>) {
    for p in &surface.0 {
        let at = p.at;
        let world = root.transform_point3(p.bind.apply(at, frames)) + shift;
        let mut n = Vec3::ZERO;
        for (j, w) in p.bind.joints.iter().zip(p.bind.weights) {
            if w > 0.0 {
                n += frames.rot[*j as usize] * p.normal * w;
            }
        }
        n = root.transform_vector3(n).normalize_or(Vec3::Y);
        out.extend(world.to_array());
        out.extend(n.to_array());
        let colour = Vec3::from_array(p.colour).lerp(Vec3::new(0.22, 0.006, 0.01), p.wet * 0.65);
        out.extend(colour.to_array());
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn crashes_then_joint_release_remain_finite() {
        let mut d = Descent::new(41, 0).unwrap();
        d.controls(1.0, 0.0, 0.0, 0.0);
        for _ in 0..240 {
            d.step();
        }
        assert!(d.sever(Bone::LThigh as u32));
        assert!(d.state().iter().all(|x| x.is_finite()));
    }
    #[test]
    fn native_severing_obeys_bicycle_attachment_rules() {
        let mut d = Descent::new(41, 0).unwrap();
        assert!(
            (1.6..2.05).contains(&d.villager.height()),
            "human scale: {}",
            d.villager.height()
        );
        assert!(d.sever(Bone::LThigh as u32));
        assert!(d.sever(Bone::RThigh as u32));
        assert_eq!(d.legmask, 0);
        assert!(d.attached);
        d.controls(1.0, 0.0, 0.0, 0.0);
        for _ in 0..60 {
            d.step();
        }
        assert!(d.bike.crank > 0.6);
        assert!(!d.dead);
        assert!(d.sever(Bone::LHand as u32));
        assert!(d.attached);
        assert!(d.sever(Bone::RHand as u32));
        assert!(!d.attached);
    }
    #[test]
    fn the_neck_passes_smoothly_to_the_head() {
        let from = logos::interop::Binding {
            joints: [1, 2, 3, 4],
            weights: [0.4, 0.3, 0.2, 0.1],
        };
        for share in [0.0, 0.25, 0.5, 1.0] {
            let to = toward(from, 9, share);
            assert!((to.weights.iter().sum::<f32>() - 1.0).abs() < 1e-5);
            let head: f32 = (0..4)
                .filter(|&k| to.joints[k] == 9)
                .map(|k| to.weights[k])
                .sum();
            assert!(head >= share - 1e-5, "{share}: {head}");
        }
        assert_eq!(
            toward(from, 9, 1.0)
                .weights
                .iter()
                .filter(|w| **w > 0.0)
                .count(),
            1
        );
    }
    #[test]
    fn latch_does_not_consult_feet_or_legs() {
        assert!(latched(true, 1));
        assert!(latched(true, 2));
        assert!(latched(true, 3));
        assert!(!latched(false, 3));
        assert!(!latched(true, 0));
    }
}
`,ke=`use crate::terrain;
use glam::{Mat4, Quat, Vec3};
pub const STEP: f32 = 1.0 / 120.0;
pub const RADIUS: f32 = 0.312;
pub const GEAR: f32 = 2.5;
const MASS: f32 = 86.0;
const INERTIA: Vec3 = Vec3::new(29.0, 22.0, 10.0);
#[derive(Clone)]
pub struct Bicycle {
    pub mass: f32,
    pub p: Vec3,
    pub v: Vec3,
    pub q: Quat,
    pub omega: Vec3,
    pub crank: f32,
    pub cadence: f32,
    pub wheel: f32,
    pub spin: f32,
    pub contact: u32,
    pub torque: f32,
    pub power: f32,
    pub impact: f32,
}
impl Bicycle {
    pub fn new(seed: u32, mode: u32) -> Self {
        Self {
            mass: 86.0,
            p: Vec3::new(0.0, terrain::height(seed, mode, 0.0, 0.0) + 0.02, 0.0),
            v: Vec3::ZERO,
            q: Quat::IDENTITY,
            omega: Vec3::ZERO,
            crank: 0.6,
            cadence: 0.0,
            wheel: 0.0,
            spin: 0.0,
            contact: 0,
            torque: 0.0,
            power: 0.0,
            impact: 0.0,
        }
    }
    pub fn frame(&self) -> Mat4 {
        Mat4::from_rotation_translation(self.q, self.p)
    }
    pub fn forward(&self) -> Vec3 {
        self.q * Vec3::NEG_Z
    }
    pub fn pedal(&self, side: usize, angle: f32) -> Vec3 {
        let a = angle + side as f32 * std::f32::consts::PI;
        Vec3::new(
            if side == 0 { -0.17 } else { 0.17 },
            0.28 + a.sin() * 0.16,
            0.085 + a.cos() * 0.16,
        )
    }
    pub fn step(&mut self, seed: u32, mode: u32, drive: f32, steer: f32, lean: f32, brake: f32) {
        let mass = self.mass.clamp(12.0, 150.0);
        self.impact = 0.0;
        self.contact = 0;
        let up = self.q * Vec3::Y;
        let forward = self.forward();
        let side = self.q * Vec3::X;
        let mut force = Vec3::new(0.0, -9.81 * mass, 0.0);
        let mut torque = Vec3::ZERO;
        let mut chain = 0.0;
        for (i, z) in [0.465, -0.465].into_iter().enumerate() {
            let arm = self.q * Vec3::new(0.0, 0.31, z);
            let at = self.p + arm;
            let ground = terrain::height(seed, mode, at.x, at.z);
            let depth = (ground + RADIUS - at.y).clamp(0.0, 0.35);
            if depth > 0.0 {
                self.contact += 1;
                let normal = terrain::normal(seed, mode, at.x, at.z);
                let velocity = self.v + self.omega.cross(arm);
                let load = (depth * 24000.0 - velocity.dot(normal) * 1600.0).clamp(0.0, 14000.0);
                self.impact = self
                    .impact
                    .max((-velocity.dot(normal) - 2.0).max(0.0) * load * STEP);
                let yaw = if i == 1 { steer * 0.45 } else { 0.0 };
                let dir = (Quat::from_axis_angle(up, yaw) * forward)
                    .reject_from_normalized(normal)
                    .normalize_or(forward);
                let lateral = normal.cross(dir).normalize_or(side);
                let tire = if i == 0 {
                    (self.spin * RADIUS - velocity.dot(dir)) * 125.0
                } else {
                    -velocity.dot(dir) * 0.8
                };
                let longitudinal =
                    (tire - velocity.dot(dir) * brake * 150.0).clamp(-load * 0.9, load * 0.9);
                let f = normal * load + dir * longitudinal
                    - lateral * (velocity.dot(lateral) * 1200.0).clamp(-load * 0.95, load * 0.95);
                force += f;
                torque += arm.cross(f);
                if i == 0 {
                    chain = longitudinal * RADIUS * GEAR;
                }
            }
        }
        // Crank torque is supplied by the rider, and tire friction supplies its opposing load.
        self.torque = drive;
        let clutch = if self.cadence * GEAR > self.spin - 0.1 {
            1.0
        } else {
            0.0
        };
        self.cadence += ((drive - chain * clutch - self.cadence * 1.3) / 2.2) * STEP;
        self.cadence = self.cadence.clamp(-2.0, 18.0);
        self.spin +=
            ((self.cadence * GEAR - self.spin) * clutch * 24.0 - self.spin * brake * 9.0) * STEP;
        if self.contact > 0 && clutch == 0.0 {
            self.spin += (self.v.dot(forward) / RADIUS - self.spin) * 0.15;
        }
        self.crank += self.cadence * STEP;
        self.wheel += self.spin * STEP;
        self.power = (drive * self.cadence).max(0.0);
        // Active balance is limited torque, not a pose or a teleport. Lean transfers a real moment.
        if self.contact > 0 {
            let desired = Vec3::new(steer * -0.16, 1.0, lean * 0.12).normalize();
            torque += up.cross(desired) * 400.0 - self.omega * Vec3::new(35.0, 4.0, 50.0);
        }
        torque += side * lean * 65.0;
        force -= self.v * self.v.length() * 0.22;
        self.v += (force / mass) * STEP;
        self.v = self.v.clamp_length_max(48.0);
        self.p += self.v * STEP;
        let body_t = self.q.conjugate() * torque;
        self.omega += (self.q * (body_t / (INERTIA * (mass / MASS)))) * STEP;
        self.omega = self.omega.clamp_length_max(10.0);
        self.q = (Quat::from_scaled_axis(self.omega * STEP) * self.q).normalize();
    }
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test]
    fn drive_is_torque_and_requires_traction() {
        let mut b = Bicycle::new(41, 0);
        b.p.y += 100.0;
        for _ in 0..120 {
            b.step(41, 0, 70.0, 0.0, 0.0, 0.0);
        }
        assert!(b.crank > 0.6);
        assert!(b.v.z.abs() < 0.001);
        assert_eq!(b.contact, 0);
        assert!(b.q.is_finite());
    }
    #[test]
    fn wheels_react_to_ground() {
        let mut b = Bicycle::new(41, 0);
        for _ in 0..240 {
            b.step(41, 0, 30.0, 0.0, 0.0, 0.0);
        }
        assert!(b.p.is_finite());
        assert!(b.v.is_finite());
        assert!(b.spin.is_finite());
    }
}
`,_e={cycle:ye,motion:me,cloth:pe,crowd:he},Te=document.querySelector("#app");Te.innerHTML=`<header><a class="wordmark" href="#">loam</a><nav><a href="#examples">Examples</a><a href="#about">About the project ↗</a><span class="version">v0.1 / browser studies</span></nav></header>
<main><section class="intro"><div class="eyebrow"><span class="dot"></span> A living systems laboratory</div><h1>A little world.<br>A life of <em>its own.</em></h1><div class="intro-bottom"><p>Bodies that recover. Cloth that catches the wind.<br>Materials that remember what happened.<br>Small studies in a world that feels alive.</p><a href="#examples" class="explore">Explore the experiments <span>↓</span></a></div><div class="specimen" aria-hidden="true"><svg viewBox="0 0 380 320"><g fill="none" stroke="#6b7959" stroke-width="1"><ellipse cx="190" cy="245" rx="134" ry="38"/><ellipse cx="190" cy="245" rx="106" ry="28"/><path d="M56 245 190 24 324 245M83 267 190 24 296 267M190 24V283M56 245H324M113 150H267M151 88H229"/><path d="M113 150 296 267M267 150 83 267M151 88 267 150 56 245M229 88 113 150 324 245"/></g><g fill="#a8b592"><circle cx="190" cy="24" r="5"/><circle cx="113" cy="150" r="4"/><circle cx="267" cy="150" r="4"/><circle cx="190" cy="245" r="6"/></g><circle cx="190" cy="245" r="13" fill="none" stroke="#b87753"/></svg><span>Fig. 01 — Form, held by forces.</span></div></section>
<section id="examples"><div class="section-heading"><h2>Field notes & experiments <span>/ 07</span></h2><span>Run them. Poke them. See what happens.</span></div><div class="filters" role="group" aria-label="Filter examples">${["All studies","Motion","Cloth","Theoframe","Destruction","Living bodies"].map((n,e)=>`<button class="filter ${e===0?"active":""}" data-filter="${n}">${n}</button>`).join("")}</div><div class="grid">${j.map(n=>`<article class="card ${n.id}" data-category="${n.category}"><div class="card-top"><span>${n.number} / ${n.category}</span><span class="badge ${n.status}">${n.status==="live"?"● Live in browser":"In the nursery"}</span></div><div class="illustration" aria-hidden="true">${["cycle","motion","cloth","crowd","theoframe"].includes(n.id)?`<img src="./previews/${n.id}.png" alt="" loading="lazy">`:n.id==="material-lab"?'<svg viewBox="0 0 250 150"><g fill="#cfddd266" stroke="#8ba28c"><path d="M65 30 190 15 215 120 85 140Z"/><path d="m65 30 70 48-50 62m50-62 55-63m-55 63 80 42m-80-42 18 48m-18-48-45-12"/></g></svg>':'<svg viewBox="0 0 250 150"><g fill="none" stroke="#8c896a" stroke-width="5" stroke-linecap="round"><path d="m65 82 40-26 64 8 27 24m-90-30-2 58-20 16m80-66 11 40 23 9M65 82l-19-9-6-23-10 6-3 19 15 16 23-9m132 8 21-20"/></g><circle cx="104" cy="80" r="10" fill="#b77d5d55" stroke="#b77d5d"/></svg>'}</div><div class="card-copy"><div class="tag">${n.tag}</div><h3>${n.title}</h3><p>${n.description}</p><div class="card-actions">${n.status==="live"?`<button data-open="${n.id}">Enter experiment <span>↗</span></button>${n.code?`<button class="code-link" data-code="${n.id}">View code &lt;/&gt;</button>`:'<span class="demo-only">A little sorcery, just to try.</span>'}`:'<span class="upcoming">Growing toward the browser</span>'}</div></div></article>`).join("")}</div></section>
<section id="about" class="about"><span class="eyebrow">Made of small, honest things</span><h2>The simulation does the storytelling.</h2><p>Loam is a Rust library for living bodies and physical worlds. These browser studies run native body, cloth, anatomy and living-response systems through WebAssembly. The next studies are still growing.</p><a href="https://mederosdigital.github.io/oestromania/docs/" target="_blank" rel="noreferrer">Meet Loam ↗</a></section></main><footer><span class="wordmark">loam</span><span>Living systems. Open-ended possibilities.</span><span>Rust → Wasm → a little wonder.</span></footer>
<dialog id="experiment"><div class="dialog-head"><span id="demo-label"></span><button id="close" aria-label="Close experiment">Close ×</button></div><div id="demo-content"></div></dialog>`;const T=document.querySelector("#experiment");let g,I=0,S,_=0;function D(){_++,cancelAnimationFrame(I),S==null||S(),S=void 0,g==null||g.dispose(),g=void 0}document.querySelector("#close").addEventListener("click",()=>T.close());T.addEventListener("close",D);T.addEventListener("click",n=>{n.target===T&&T.close()});document.querySelectorAll("[data-filter]").forEach(n=>n.onclick=()=>{var e;(e=document.querySelector(".filter.active"))==null||e.classList.remove("active"),n.classList.add("active"),document.querySelectorAll(".card").forEach(s=>s.hidden=n.dataset.filter!=="All studies"&&s.dataset.category!==n.dataset.filter)});const h=document.querySelector("#demo-content");function $(n){D(),document.querySelector("#demo-label").textContent=`${j.find(a=>a.id===n).title} / code`,h.innerHTML='<div class="source-tabs" role="group" aria-label="Example source"><button data-source="example">Runnable example</button><button data-source="wrapper">TypeScript wrapper</button><button data-source="rust">Rust / Wasm adapter</button></div><pre><code></code></pre>';const e={example:_e[n],wrapper:n==="cycle"?we:be,rust:n==="cycle"?`${ve}

// bicycle.rs
${ke}`:ge},s=a=>{h.querySelector("code").textContent=e[a],h.querySelectorAll("[data-source]").forEach(t=>t.classList.toggle("active",t.dataset.source===a))};h.querySelectorAll("[data-source]").forEach(a=>a.onclick=()=>s(a.dataset.source)),s("example"),T.open||T.showModal()}document.querySelectorAll("[data-code]").forEach(n=>n.onclick=()=>$(n.dataset.code));async function U(n){D();const e=_,s=j.find(a=>a.id===n);document.querySelector("#demo-label").textContent=`${s.number} / ${s.title}`,h.innerHTML='<p class="loading" role="status">Waking up a little world…</p>',T.open||T.showModal();try{if(n==="cycle"){const{mountCycle:r}=await O(async()=>{const{mountCycle:y}=await import("./cycle-BVEWOf64.js");return{mountCycle:y}},__vite__mapDeps([0,1]),import.meta.url);if(e===_){const y=await r(h);e===_?S=y:y()}return}if(n==="theoframe"){const{mountTheoframe:r}=await O(async()=>{const{mountTheoframe:y}=await import("./theoframe-CuAnDzmO.js");return{mountTheoframe:y}},[],import.meta.url);if(e===_){const y=await r(h,()=>e===_);e===_?S=y:y()}return}const a=await fe.world(41);if(e!==_){a.dispose();return}g=a;const t=n==="crowd"?20:1;for(let r=0;r<t;r++)g.spawnVillager(n==="cloth");h.innerHTML=`<div class="playground"><canvas aria-label="Live ${s.category.toLowerCase()} simulation"></canvas><div class="canvas-label">${n==="cloth"?"Native XPBD cloth · 108 corners":"Native Verlet solver · "+t+" bod"+(t===1?"y":"ies")}<br><span id="stats">Starting…</span></div></div><div class="controls"><button id="shove">Give a little shove ↗</button><button id="pause">Pause</button><button id="reset">Reset seed 41</button><label>Muscle tone <input id="tone" type="range" min="0" max="1" value="0.8" step="0.05"></label>${n==="cloth"?'<label>Wind <input id="wind" type="range" min="-8" max="8" value="2" step="0.25"></label>':""}<label>Gravity <input id="gravity" type="range" min="0.1" max="25" value="9.81" step="0.1"></label></div><p class="demo-note">Fixed seed 41 · fixed 60 Hz step · single thread · Canvas 2D ${s.code?'· <button id="code-inline">Explore the code ↗</button>':""}</p>`;const c=h.querySelector("canvas"),o=c.getContext("2d"),m=()=>{const r=Math.min(devicePixelRatio,2);c.width=c.clientWidth*r,c.height=c.clientHeight*r,o.setTransform(r,0,0,r,0,0),g==null||g.draw(o,t)},p=new ResizeObserver(m);p.observe(c),S=()=>p.disconnect();let w=!1,b=performance.now(),l=0,f=0,k=0,u=0;h.querySelector("#shove").onclick=()=>{for(let r=0;r<t;r++)g.sim.shove(r,5)},h.querySelector("#pause").onclick=r=>{w=!w,r.target.textContent=w?"Resume":"Pause"},h.querySelector("#reset").onclick=()=>void U(n),h.querySelector("#tone").oninput=r=>g.sim.setTone(+r.target.value),h.querySelector("#gravity").oninput=r=>g.sim.setGravity(+r.target.value);const v=h.querySelector("#wind");v&&(v.oninput=()=>g.sim.setWind(+v.value)),h.querySelector("#code-inline").onclick=()=>$(n);const d=r=>{if(!g)return;const y=Math.min((r-b)/1e3,.1);if(b=r,!w)for(l+=y;l>=1/60;){const K=g.step();f+=K.simMs,k++,l-=1/60}g.draw(o,t),r-u>500&&(h.querySelector("#stats").textContent=`${g.sim.tick()} ticks · ${(f/Math.max(k,1)).toFixed(2)} ms / sim tick`,u=r),I=requestAnimationFrame(d)};I=requestAnimationFrame(d)}catch(a){if(e!==_)return;h.innerHTML='<p role="alert" class="loading"></p>',h.querySelector("p").textContent=`Could not start this experiment: ${a instanceof Error?a.message:String(a)}`}}document.querySelectorAll("[data-open]").forEach(n=>n.onclick=()=>void U(n.dataset.open));
