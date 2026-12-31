var N=Object.defineProperty;var H=(n,e,s)=>e in n?N(n,e,{enumerable:!0,configurable:!0,writable:!0,value:s}):n[e]=s;var C=(n,e,s)=>H(n,typeof e!="symbol"?e+"":e,s);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const t of document.querySelectorAll('link[rel="modulepreload"]'))i(t);new MutationObserver(t=>{for(const a of t)if(a.type==="childList")for(const d of a.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&i(d)}).observe(document,{childList:!0,subtree:!0});function s(t){const a={};return t.integrity&&(a.integrity=t.integrity),t.referrerPolicy&&(a.referrerPolicy=t.referrerPolicy),t.crossOrigin==="use-credentials"?a.credentials="include":t.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(t){if(t.ep)return;t.ep=!0;const a=s(t);fetch(t.href,a)}})();const U="modulepreload",G=function(n,e){return new URL(n,e).href},$={},X=function(e,s,i){let t=Promise.resolve();if(s&&s.length>0){let d=function(p){return Promise.all(p.map(r=>Promise.resolve(r).then(w=>({status:"fulfilled",value:w}),w=>({status:"rejected",reason:w}))))};const u=document.getElementsByTagName("link"),b=document.querySelector("meta[property=csp-nonce]"),g=(b==null?void 0:b.nonce)||(b==null?void 0:b.getAttribute("nonce"));t=d(s.map(p=>{if(p=G(p,i),p in $)return;$[p]=!0;const r=p.endsWith(".css"),w=r?'[rel="stylesheet"]':"";if(!!i)for(let v=u.length-1;v>=0;v--){const _=u[v];if(_.href===p&&(!r||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${p}"]${w}`))return;const c=document.createElement("link");if(c.rel=r?"stylesheet":U,r||(c.as="script"),c.crossOrigin="",c.href=p,g&&c.setAttribute("nonce",g),document.head.appendChild(c),r)return new Promise((v,_)=>{c.addEventListener("load",v),c.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${p}`)))})}))}function a(d){const u=new Event("vite:preloadError",{cancelable:!0});if(u.payload=d,window.dispatchEvent(u),!u.defaultPrevented)throw d}return t.then(d=>{for(const u of d||[])u.status==="rejected"&&a(u.reason);return e().catch(a)})};class q{__destroy_into_raw(){const e=this.__wbg_ptr;return this.__wbg_ptr=0,F.unregister(this),e}free(){const e=this.__destroy_into_raw();o.__wbg_world_free(e,0)}bodyPoints(){return o.world_bodyPoints(this.__wbg_ptr)>>>0}clothTriangles(){try{const t=o.__wbindgen_add_to_stack_pointer(-16)>>>0;o.world_clothTriangles(t,this.__wbg_ptr);var e=S().getInt32(t+0,!0),s=S().getInt32(t+4,!0),i=B(e,s).slice();return o.__wbindgen_export(e,s*4,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}links(){try{const t=o.__wbindgen_add_to_stack_pointer(-16)>>>0;o.world_links(t,this.__wbg_ptr);var e=S().getInt32(t+0,!0),s=S().getInt32(t+4,!0),i=B(e,s).slice();return o.__wbindgen_export(e,s*4,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}constructor(e){const s=o.world_new(e);return this.__wbg_ptr=s,F.register(this,this.__wbg_ptr,this),this}positions(){try{const t=o.__wbindgen_add_to_stack_pointer(-16)>>>0;o.world_positions(t,this.__wbg_ptr);var e=S().getInt32(t+0,!0),s=S().getInt32(t+4,!0),i=Y(e,s).slice();return o.__wbindgen_export(e,s*4,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}setGravity(e){o.world_setGravity(this.__wbg_ptr,e)}setTone(e){o.world_setTone(this.__wbg_ptr,e)}setWind(e){o.world_setWind(this.__wbg_ptr,e)}shove(e,s){o.world_shove(this.__wbg_ptr,e,s)}spawnVillager(e){return o.world_spawnVillager(this.__wbg_ptr,e)!==0}step(){o.world_step(this.__wbg_ptr)}tick(){return o.world_tick(this.__wbg_ptr)>>>0}}Symbol.dispose&&(q.prototype[Symbol.dispose]=q.prototype.free);function Q(){return{__proto__:null,"./loam_web_bg.js":{__proto__:null,__wbg___wbindgen_throw_4c88d8bf264fd984:function(e,s){throw new Error(K(e,s))},__wbindgen_init_externref_table:function(){const e=o.__wbindgen_externrefs;e.set(0,void 0),e.set(1024,void 0),e.set(1025,null),e.set(1026,!0),e.set(1027,!1)}}}}const F=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry(n=>o.__wbg_world_free(n,1));function Y(n,e){return n=n>>>0,Z().subarray(n/4,n/4+e)}function B(n,e){return n=n>>>0,J().subarray(n/4,n/4+e)}let x=null;function S(){return(x===null||x.buffer.detached===!0||x.buffer.detached===void 0&&x.buffer!==o.memory.buffer)&&(x=new DataView(o.memory.buffer)),x}let L=null;function Z(){return(L===null||L.byteLength===0)&&(L=new Float32Array(o.memory.buffer)),L}function K(n,e){return n=n>>>0,te(ee().subarray(n,n+e))}let E=null;function J(){return(E===null||E.byteLength===0)&&(E=new Uint32Array(o.memory.buffer)),E}let P=null;function ee(){return(P===null||P.byteLength===0)&&(P=new Uint8Array(o.memory.buffer)),P}let W=new TextDecoder("utf-8",{ignoreBOM:!0});W.decode();const ne=2146435072;let R=0;function te(n){return R+=n.length,R>=ne&&(W=new TextDecoder("utf-8",{ignoreBOM:!0}),W.decode(),R=n.length),W.decode(n)}let o;function se(n,e){return o=n.exports,x=null,L=null,E=null,P=null,o.__wbindgen_start(),o}async function ie(n,e){if(typeof Response=="function"&&n instanceof Response){if(!n.ok)throw new Error(`failed to fetch Wasm: ${n.status} ${n.statusText} fetching '${n.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(n,e)}catch(t){if(s(n.type)&&n.headers.get("Content-Type")!=="application/wasm")console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",t);else throw t}const i=await n.arrayBuffer();return await WebAssembly.instantiate(i,e)}else{const i=await WebAssembly.instantiate(n,e);return i instanceof WebAssembly.Instance?{instance:i,module:n}:i}function s(i){switch(i){case"basic":case"cors":case"default":return!0}return!1}}let T;async function re(n){return o!==void 0?o:(T===void 0&&(T=oe(n),T.catch(()=>{T=void 0})),T)}async function oe(n){n!==void 0&&(Object.getPrototypeOf(n)===Object.prototype?{module_or_path:n}=n:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),n===void 0&&(n=new URL(""+new URL("loam_web_bg-sWMkr7od.wasm",import.meta.url).href,import.meta.url));const e=Q();(typeof n=="string"||typeof Request=="function"&&n instanceof Request||typeof URL=="function"&&n instanceof URL)&&(n=fetch(n));const{instance:s,module:i}=await ie(await n,e);return se(s)}class ae{constructor(){}static async world(e=41){return await re(),new le(e)}}class le{constructor(e){C(this,"sim");C(this,"callbacks",new Set);this.sim=new q(e)}spawnVillager(e=!1){return this.sim.spawnVillager(e)}step(e=1/60){if(Math.abs(e-1/60)>1e-7)throw new RangeError("Loam uses a fixed 1/60 s step");const s=performance.now();this.sim.step();const i={tick:this.sim.tick(),points:this.sim.positions(),simMs:performance.now()-s};return this.callbacks.forEach(t=>t(i)),i}onFrame(e){return this.callbacks.add(e),()=>{this.callbacks.delete(e)}}draw(e,s,i=this.sim.positions()){const t=e.canvas.clientWidth,a=e.canvas.clientHeight,d=Math.min(a/(s>1?6:2.6),t/(s>1?8:3.2)),u=r=>{const w=i[r*3],f=i[r*3+1],c=i[r*3+2];return[t*(s>1?.16:.48)+(w+c*.34)*d,a*(s>1?.84:.88)-(f+c*.24)*d]};e.clearRect(0,0,t,a),e.strokeStyle="#d9d7cb",e.lineWidth=1;for(let r=-8;r<=10;r++)e.beginPath(),e.moveTo(t/2+r*d*.5,a*.88),e.lineTo(t/2+r*d*.2+t*.3,a*.25),e.stroke();const b=this.sim.clothTriangles();for(let r=0;r<b.length;r+=3){const w=u(b[r]),f=u(b[r+1]),c=u(b[r+2]);e.beginPath(),e.moveTo(w[0],w[1]),e.lineTo(f[0],f[1]),e.lineTo(c[0],c[1]),e.closePath(),e.fillStyle=r%2?"#779278a3":"#98ad88aa",e.fill(),e.strokeStyle="#4e705f35",e.lineWidth=.5,e.stroke()}const g=this.sim.links(),p=this.sim.bodyPoints();for(let r=0;r<s;r++){e.lineCap="round",e.strokeStyle="#313c30",e.lineWidth=s>1?3:7;for(let f=0;f<g.length;f+=2){const c=u(r*p+g[f]),v=u(r*p+g[f+1]);e.beginPath(),e.moveTo(...c),e.lineTo(...v),e.stroke()}const w=u(r*p+4);e.fillStyle="#c27d54",e.beginPath(),e.arc(w[0],w[1]-d*.04,d*.085,0,Math.PI*2),e.fill(),e.fillStyle="#eeece4";for(let f=0;f<17;f++){const c=u(r*p+f);e.beginPath(),e.arc(c[0],c[1],s>1?1.5:2.3,0,Math.PI*2),e.fill()}}}dispose(){this.callbacks.clear(),this.sim.free()}}const j=[{id:"motion",number:"01",title:"A body, already alive.",category:"Motion",description:"Muscles hold a pose. A shove interrupts it. The same body finds its way back.",status:"live",code:!0,tag:"Verlet · muscle tone"},{id:"cloth",number:"02",title:"Let the wind in.",category:"Cloth",description:"A shoulder-pinned cape, real threads, and a breeze with a mind of its own.",status:"live",code:!0,tag:"XPBD · wind"},{id:"crowd",number:"03",title:"Twenty little lives.",category:"Motion",description:"Twenty articulated bodies on one browser thread. Same solver, different phases.",status:"live",code:!0,tag:"20 bodies · one thread"},{id:"theoframe",number:"04",title:"A doodle becomes an outfit.",category:"Theoframe",description:"Draw a little intention. Watch Easel cut, sew, and drape it into something you can wear. The first glimpse of Theoframe: a future beyond clothing.",status:"live",code:!1,tag:"Easel → Theoframe · live demo only"},{id:"material-lab",number:"05",title:"Every material has a breaking point.",category:"Destruction",description:"Glass, plasterboard, and timber, asked the same question by the same strike.",status:"planned",code:!1,tag:"Next · native port"},{id:"creature-response",number:"06",title:"One wound changes the walk.",category:"Living bodies",description:"An injury that reaches all the way from the surface to the next footstep.",status:"planned",code:!1,tag:"Next · native port"}],ce=`import { Loam } from "../loam";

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
`,de=`import { Loam } from "../loam";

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
`,ue=`import { Loam } from "../loam";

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
`,pe=`import init, { World } from "../pkg/loam_web";
export type Frame = { tick: number; points: Float32Array; simMs: number };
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
      ctx.lineCap = "round";
      ctx.strokeStyle = "#313c30";
      ctx.lineWidth = count > 1 ? 3 : 7;
      for (let j = 0; j < links.length; j += 2) {
        const a = project(body * n + links[j]),
          b = project(body * n + links[j + 1]);
        ctx.beginPath();
        ctx.moveTo(...(a as [number, number]));
        ctx.lineTo(...(b as [number, number]));
        ctx.stroke();
      }
      const head = project(body * n + 4);
      ctx.fillStyle = "#c27d54";
      ctx.beginPath();
      ctx.arc(head[0], head[1] - scale * 0.04, scale * 0.085, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = "#eeece4";
      for (let j = 0; j < 17; j++) {
        const p = project(body * n + j);
        ctx.beginPath();
        ctx.arc(p[0], p[1], count > 1 ? 1.5 : 2.3, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }
  dispose() {
    this.callbacks.clear();
    this.sim.free();
  }
}
`,me=`//! Fixed-step browser adapter. The simulation is ProcBio's native Artic and XPBD Cloth.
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
`,fe={motion:ce,cloth:de,crowd:ue},he=document.querySelector("#app");he.innerHTML=`<header><a class="wordmark" href="#">loam</a><nav><a href="#examples">Examples</a><a href="#about">About the project ↗</a><span class="version">v0.1 / browser studies</span></nav></header>
<main><section class="intro"><div class="eyebrow"><span class="dot"></span> A living systems laboratory</div><h1>A little world.<br>A life of <em>its own.</em></h1><div class="intro-bottom"><p>Bodies that recover. Cloth that catches the wind.<br>Materials that remember what happened.<br>Small studies in a world that feels alive.</p><a href="#examples" class="explore">Explore the experiments <span>↓</span></a></div><div class="specimen" aria-hidden="true"><svg viewBox="0 0 380 320"><g fill="none" stroke="#6b7959" stroke-width="1"><ellipse cx="190" cy="245" rx="134" ry="38"/><ellipse cx="190" cy="245" rx="106" ry="28"/><path d="M56 245 190 24 324 245M83 267 190 24 296 267M190 24V283M56 245H324M113 150H267M151 88H229"/><path d="M113 150 296 267M267 150 83 267M151 88 267 150 56 245M229 88 113 150 324 245"/></g><g fill="#a8b592"><circle cx="190" cy="24" r="5"/><circle cx="113" cy="150" r="4"/><circle cx="267" cy="150" r="4"/><circle cx="190" cy="245" r="6"/></g><circle cx="190" cy="245" r="13" fill="none" stroke="#b87753"/></svg><span>Fig. 01 — Form, held by forces.</span></div></section>
<section id="examples"><div class="section-heading"><h2>Field notes & experiments <span>/ 06</span></h2><span>Run them. Poke them. See what happens.</span></div><div class="filters" role="group" aria-label="Filter examples">${["All studies","Motion","Cloth","Theoframe","Destruction","Living bodies"].map((n,e)=>`<button class="filter ${e===0?"active":""}" data-filter="${n}">${n}</button>`).join("")}</div><div class="grid">${j.map(n=>`<article class="card ${n.id}" data-category="${n.category}"><div class="card-top"><span>${n.number} / ${n.category}</span><span class="badge ${n.status}">${n.status==="live"?"● Live in browser":"In the nursery"}</span></div><div class="illustration" aria-hidden="true">${["motion","cloth","crowd","theoframe"].includes(n.id)?`<img src="./previews/${n.id}.png" alt="" loading="lazy">`:n.id==="material-lab"?'<svg viewBox="0 0 250 150"><g fill="#cfddd266" stroke="#8ba28c"><path d="M65 30 190 15 215 120 85 140Z"/><path d="m65 30 70 48-50 62m50-62 55-63m-55 63 80 42m-80-42 18 48m-18-48-45-12"/></g></svg>':'<svg viewBox="0 0 250 150"><g fill="none" stroke="#8c896a" stroke-width="5" stroke-linecap="round"><path d="m65 82 40-26 64 8 27 24m-90-30-2 58-20 16m80-66 11 40 23 9M65 82l-19-9-6-23-10 6-3 19 15 16 23-9m132 8 21-20"/></g><circle cx="104" cy="80" r="10" fill="#b77d5d55" stroke="#b77d5d"/></svg>'}</div><div class="card-copy"><div class="tag">${n.tag}</div><h3>${n.title}</h3><p>${n.description}</p><div class="card-actions">${n.status==="live"?`<button data-open="${n.id}">Enter experiment <span>↗</span></button>${n.code?`<button class="code-link" data-code="${n.id}">View code &lt;/&gt;</button>`:'<span class="demo-only">A little sorcery, just to try.</span>'}`:'<span class="upcoming">Growing toward the browser</span>'}</div></div></article>`).join("")}</div></section>
<section id="about" class="about"><span class="eyebrow">Made of small, honest things</span><h2>The simulation does the storytelling.</h2><p>Loam is a Rust library for living bodies and physical worlds. These first browser studies run its native motion and cloth solvers through WebAssembly, drawn on a simple canvas. The next studies are still growing.</p><a href="https://mederosdigital.github.io/oestromania/docs/" target="_blank" rel="noreferrer">Meet Loam ↗</a></section></main><footer><span class="wordmark">loam</span><span>Living systems. Open-ended possibilities.</span><span>Rust → Wasm → a little wonder.</span></footer>
<dialog id="experiment"><div class="dialog-head"><span id="demo-label"></span><button id="close" aria-label="Close experiment">Close ×</button></div><div id="demo-content"></div></dialog>`;const y=document.querySelector("#experiment");let h,V=0,M,k=0;function z(){k++,cancelAnimationFrame(V),M==null||M(),M=void 0,h==null||h.dispose(),h=void 0}document.querySelector("#close").addEventListener("click",()=>y.close());y.addEventListener("close",z);y.addEventListener("click",n=>{n.target===y&&y.close()});document.querySelectorAll("[data-filter]").forEach(n=>n.onclick=()=>{var e;(e=document.querySelector(".filter.active"))==null||e.classList.remove("active"),n.classList.add("active"),document.querySelectorAll(".card").forEach(s=>s.hidden=n.dataset.filter!=="All studies"&&s.dataset.category!==n.dataset.filter)});const m=document.querySelector("#demo-content");function O(n){z(),document.querySelector("#demo-label").textContent=`${j.find(i=>i.id===n).title} / code`,m.innerHTML='<div class="source-tabs" role="group" aria-label="Example source"><button data-source="example">Runnable example</button><button data-source="wrapper">TypeScript wrapper</button><button data-source="rust">Rust / Wasm adapter</button></div><pre><code></code></pre>';const e={example:fe[n],wrapper:pe,rust:me},s=i=>{m.querySelector("code").textContent=e[i],m.querySelectorAll("[data-source]").forEach(t=>t.classList.toggle("active",t.dataset.source===i))};m.querySelectorAll("[data-source]").forEach(i=>i.onclick=()=>s(i.dataset.source)),s("example"),y.open||y.showModal()}document.querySelectorAll("[data-code]").forEach(n=>n.onclick=()=>O(n.dataset.code));async function D(n){z();const e=k,s=j.find(i=>i.id===n);document.querySelector("#demo-label").textContent=`${s.number} / ${s.title}`,m.innerHTML='<p class="loading" role="status">Waking up a little world…</p>',y.open||y.showModal();try{if(n==="theoframe"){const{mountTheoframe:l}=await X(async()=>{const{mountTheoframe:A}=await import("./theoframe-CuAnDzmO.js");return{mountTheoframe:A}},[],import.meta.url);if(e===k){const A=await l(m,()=>e===k);e===k?M=A:A()}return}const i=await ae.world(41);if(e!==k){i.dispose();return}h=i;const t=n==="crowd"?20:1;for(let l=0;l<t;l++)h.spawnVillager(n==="cloth");m.innerHTML=`<div class="playground"><canvas aria-label="Live ${s.category.toLowerCase()} simulation"></canvas><div class="canvas-label">${n==="cloth"?"Native XPBD cloth · 108 corners":"Native Verlet solver · "+t+" bod"+(t===1?"y":"ies")}<br><span id="stats">Starting…</span></div></div><div class="controls"><button id="shove">Give a little shove ↗</button><button id="pause">Pause</button><button id="reset">Reset seed 41</button><label>Muscle tone <input id="tone" type="range" min="0" max="1" value="0.8" step="0.05"></label>${n==="cloth"?'<label>Wind <input id="wind" type="range" min="-8" max="8" value="2" step="0.25"></label>':""}<label>Gravity <input id="gravity" type="range" min="0.1" max="25" value="9.81" step="0.1"></label></div><p class="demo-note">Fixed seed 41 · fixed 60 Hz step · single thread · Canvas 2D ${s.code?'· <button id="code-inline">Explore the code ↗</button>':""}</p>`;const a=m.querySelector("canvas"),d=a.getContext("2d"),u=()=>{const l=Math.min(devicePixelRatio,2);a.width=a.clientWidth*l,a.height=a.clientHeight*l,d.setTransform(l,0,0,l,0,0),h==null||h.draw(d,t)},b=new ResizeObserver(u);b.observe(a),M=()=>b.disconnect();let g=!1,p=performance.now(),r=0,w=0,f=0,c=0;m.querySelector("#shove").onclick=()=>{for(let l=0;l<t;l++)h.sim.shove(l,5)},m.querySelector("#pause").onclick=l=>{g=!g,l.target.textContent=g?"Resume":"Pause"},m.querySelector("#reset").onclick=()=>void D(n),m.querySelector("#tone").oninput=l=>h.sim.setTone(+l.target.value),m.querySelector("#gravity").oninput=l=>h.sim.setGravity(+l.target.value);const v=m.querySelector("#wind");v&&(v.oninput=()=>h.sim.setWind(+v.value)),m.querySelector("#code-inline").onclick=()=>O(n);const _=l=>{if(!h)return;const A=Math.min((l-p)/1e3,.1);if(p=l,!g)for(r+=A;r>=1/60;){const I=h.step();w+=I.simMs,f++,r-=1/60}h.draw(d,t),l-c>500&&(m.querySelector("#stats").textContent=`${h.sim.tick()} ticks · ${(w/Math.max(f,1)).toFixed(2)} ms / sim tick`,c=l),V=requestAnimationFrame(_)};V=requestAnimationFrame(_)}catch(i){if(e!==k)return;m.innerHTML='<p role="alert" class="loading"></p>',m.querySelector("p").textContent=`Could not start this experiment: ${i instanceof Error?i.message:String(i)}`}}document.querySelectorAll("[data-open]").forEach(n=>n.onclick=()=>void D(n.dataset.open));
