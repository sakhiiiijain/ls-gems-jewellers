"use client";
import { useEffect, useRef, useState } from "react";

/**
 * A necklace pressed into wet ivory plaster. Scrolling lays gold leaf along it;
 * a pointer presses more in by hand. Raw WebGL, one quad, idle when off-screen.
 */
const VERT = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;varying vec2 v;uniform sampler2D h,g;uniform vec2 px,l;uniform float a,k;
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
 vec4 r=fract(sin(vec4(0.,1.,57.,58.)+dot(i,vec2(1.,57.)))*43758.5453);return mix(mix(r.x,r.y,f.x),mix(r.z,r.w,f.x),f.y);}
float grain(vec2 u){vec2 q=u*vec2(a,1.);return n(q*260.)*.45+n(q*90.)*.35+n(q*22.)*.6;}
float H(vec2 u){return texture2D(h,u).r;}
void main(){
 float c=H(v),leaf=texture2D(g,v).r;
 float dx=H(v+vec2(px.x*1.5,0.))-H(v-vec2(px.x*1.5,0.)),dy=H(v+vec2(0.,px.y*1.5))-H(v-vec2(0.,px.y*1.5));
 float g0=grain(v),gx=grain(v+vec2(px.x*1.5,0.))-g0,gy=grain(v+vec2(0.,px.y*1.5))-g0;
 float on=smoothstep(.16,.42,c)*smoothstep(.12,.6,leaf+g0*.12-.08);
 vec3 N=normalize(vec3(-dx*5.2-gx*mix(.16,.07,on),-dy*5.2-gy*mix(.16,.07,on),1.));
 vec3 L=normalize(vec3((l-v)*vec2(a,1.)*1.1,.62));
 float d=max(dot(N,L),0.),flatd=L.z;
 float occ=1.-.2*smoothstep(.0,.3,H(v+(v-l)*.018)-c);
 float q=d/max(flatd,.35);
 vec3 clay=mix(min(vec3(.955,.93,.875)*(.62+.386*q)*occ,vec3(.975,.955,.91)),vec3(.20,.142,.108)*(.1+.9*q*q)*occ,k);
 vec3 R=reflect(-L,N);float s=pow(max(R.z,0.),16.);
 vec3 gold=mix(vec3(.30,.19,.07),vec3(.80,.62,.32),smoothstep(.1,.95,d))+vec3(1.,.88,.6)*s*.55;
 gl_FragColor=vec4(mix(clay,gold,on),1.);
}`;

type Pt = { x: number; y: number };

/** The haar: a double strand of beads falling to a petalled pendant. Returns the leaf path. */
function drawMotif(ctx: CanvasRenderingContext2D, w: number, h: number): Pt[] {
  ctx.fillStyle = "#000"; ctx.fillRect(0, 0, w, h);
  const narrow = w / h < 1.1;
  const cx = w / 2, u = Math.min(h, w * 0.8) / 100;
  const top = h * (narrow ? 0.1 : 0.04), drop = h * (narrow ? 0.5 : 0.56);
  const span = w * (narrow ? 0.46 : 0.4);
  const at = (t: number, off: number): Pt => { const k = t * 2 - 1; return { x: cx + k * (span - off * 0.35), y: top + (drop - off) * (1 - Math.pow(Math.abs(k), 2.3)) }; };
  const dome = (x: number, y: number, r: number, peak = 1) => {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    for (let i = 0; i <= 6; i++) { const q = i / 6; g.addColorStop(q, `rgba(255,255,255,${(peak * Math.sqrt(1 - q * q)).toFixed(3)})`); }
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill();
  };
  const petal = (x: number, y: number, ang: number, r0: number, len: number, wid: number) => {
    ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.translate(r0 + len / 2, 0); ctx.scale(len / 2, wid / 2);
    const g = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    g.addColorStop(0, "rgba(255,255,255,.55)"); g.addColorStop(0.62, "rgba(255,255,255,.72)"); g.addColorStop(0.8, "rgba(255,255,255,1)"); g.addColorStop(1, "rgba(255,255,255,0)");
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 1, 0, 7); ctx.fill(); ctx.restore();
  };
  const path: Pt[] = [];
  const strand = (off: number, r: number, gap: number, flowers: boolean) => {
    let last: Pt | null = null, count = 0;
    for (let i = 0; i <= 3000; i++) {
      const p = at(i / 3000, off);
      if (last && Math.hypot(p.x - last.x, p.y - last.y) < gap) continue;
      last = p; count++;
      if (flowers) path.push(p);
      if (flowers && count % 5 === 0 && Math.abs(p.x - cx) > u * 9) {
        for (let k = 0; k < 8; k++) petal(p.x, p.y, (k * Math.PI) / 4, r * 0.7, r * 2.1, r * 1.35);
        dome(p.x, p.y, r * 1.05);
      } else dome(p.x, p.y, r);
    }
  };
  strand(u * 9, u * 0.75, u * 1.75, false);
  strand(0, u * 1.35, u * 3.1, true);
  // Pendant
  const py = top + drop + u * 9;
  for (let k = 0; k < 16; k++) petal(cx, py, (k * Math.PI) / 8, u * 6.4, u * 5.2, u * 2.9);
  for (let k = 0; k < 24; k++) dome(cx + Math.cos((k * Math.PI) / 12) * u * 6.1, py + Math.sin((k * Math.PI) / 12) * u * 6.1, u * 0.62);
  for (let k = 0; k < 8; k++) petal(cx, py, (k * Math.PI) / 4 + 0.39, u * 1.6, u * 3.7, u * 2.3);
  dome(cx, py, u * 1.9);
  for (let k = -3; k <= 3; k++) {
    const x = cx + k * u * 3.4, y = py + u * (13.4 - Math.abs(k) * 1.55);
    dome(x, y, u * 0.55); dome(x, y + u * 1.5, u * 0.7);
    petal(x, y + u * 1.9, Math.PI / 2, 0, u * 4.4, u * 2.2);
  }
  path.push({ x: cx, y: py }, { x: cx, y: py + u * 14 });
  return path;
}

export function ClayRelief({ className }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const cv = ref.current!;
    const gl = cv.getContext("webgl", { antialias: false, alpha: false, powerPreference: "low-power" });
    if (!gl) { queueMicrotask(() => setFailed(true)); return; }
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prog = gl.createProgram()!;
    for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
      const s = gl.createShader(type)!; gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s);
    }
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) { queueMicrotask(() => setFailed(true)); return; }
    gl.useProgram(prog);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0); gl.bindAttribLocation(prog, 0, "p"); gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
    const uni = (n: string) => gl.getUniformLocation(prog, n);
    const tex = [0, 1].map((i) => {
      const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t);
      for (const [k, val] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]] as const) gl.texParameteri(gl.TEXTURE_2D, k, val);
      return t;
    });
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
    gl.uniform1i(uni("h"), 0); gl.uniform1i(uni("g"), 1);

    const relief = document.createElement("canvas"), leaf = document.createElement("canvas");
    const rc = relief.getContext("2d")!, lc = leaf.getContext("2d")!;
    const LEAF = 0.25;
    let path: Pt[] = [], laid = 0, w = 0, h = 0, raf = 0, visible = false, dirty = true;
    const light = { x: 0.24, y: 0.92 }, aim = { ...light };

    const press = (x: number, y: number, r: number, strength: number) => {
      const X = x * LEAF, Y = y * LEAF, R = r * LEAF, g = lc.createRadialGradient(X, Y, 0, X, Y, R);
      g.addColorStop(0, `rgba(255,255,255,${strength})`); g.addColorStop(0.55, `rgba(255,255,255,${strength * 0.7})`); g.addColorStop(1, "rgba(255,255,255,0)");
      lc.fillStyle = g; lc.fillRect(X - R, Y - R, R * 2, R * 2); dirty = true;
    };
    const resize = () => {
      const b = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 1.75);
      const nw = Math.round(b.width * dpr), nh = Math.round(b.height * dpr);
      if (!nw || !nh || (nw === w && Math.abs(nh - h) < 90)) return;
      w = nw; h = nh; cv.width = relief.width = w; cv.height = relief.height = h;
      leaf.width = Math.ceil(w * LEAF); leaf.height = Math.ceil(h * LEAF);
      lc.fillStyle = "#000"; lc.fillRect(0, 0, leaf.width, leaf.height);
      path = drawMotif(rc, w, h); laid = 0;
      gl.viewport(0, 0, w, h);
      gl.activeTexture(gl.TEXTURE0); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, relief);
      gl.uniform2f(uni("px"), 1 / w, 1 / h); gl.uniform1f(uni("a"), w / h); dirty = true;
    };
    const lay = () => {
      const b = cv.getBoundingClientRect();
      const t = still ? 1 : Math.max(0, Math.min(1, (innerHeight * 0.72 - b.top) / (b.height * 0.85)));
      const want = Math.floor(t * path.length);
      // Leaf travels from both clasps down to the pendant.
      const beads = path.length - 2;
      const step = still ? path.length : 2;
      for (let n = 0; n < step && laid < want; n++, laid++) {
        const r = Math.min(w, h) * 0.075;
        if (laid < beads) {
          const i = Math.floor(laid / 2);
          for (const p of [path[i], path[beads - 1 - i]]) press(p.x, p.y, r, 0.95);
        } else press(path[laid].x, path[laid].y, r * 3, 1);
      }
      return laid < want;
    };
    const L = uni("l"), K = uni("k"), root = document.documentElement;
    const frame = () => {
      raf = 0;
      const more = lay();
      light.x += (aim.x - light.x) * 0.07; light.y += (aim.y - light.y) * 0.07;
      const moving = Math.abs(aim.x - light.x) + Math.abs(aim.y - light.y) > 0.002;
      if (dirty) { gl.activeTexture(gl.TEXTURE1); gl.texImage2D(gl.TEXTURE_2D, 0, gl.LUMINANCE, gl.LUMINANCE, gl.UNSIGNED_BYTE, leaf); dirty = false; }
      gl.uniform2f(L, light.x, light.y); gl.uniform1f(K, root.dataset.theme === "dark" ? 1 : 0); gl.drawArrays(gl.TRIANGLES, 0, 3);
      if (visible && (more || moving)) wake();
    };
    const wake = () => { if (!raf && visible) raf = requestAnimationFrame(frame); };
    const move = (e: PointerEvent) => {
      const b = cv.getBoundingClientRect(), x = (e.clientX - b.left) / b.width, y = (e.clientY - b.top) / b.height;
      if (y < 0 || y > 1) return;
      if (!still) { aim.x = x; aim.y = 1 - y; }
      press(x * w, y * h, Math.min(w, h) * 0.09, 0.5); wake();
    };
    const lost = (e: Event) => { e.preventDefault(); setFailed(true); };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; if (visible) { resize(); wake(); } }, { rootMargin: "10%" });
    const ro = new ResizeObserver(() => { if (visible) { resize(); wake(); } });
    const theme = new MutationObserver(wake);
    io.observe(cv); ro.observe(cv); theme.observe(root, { attributeFilter: ["data-theme"] });
    const host = cv.parentElement!;
    host.addEventListener("pointermove", move); addEventListener("scroll", wake, { passive: true }); cv.addEventListener("webglcontextlost", lost);
    return () => {
      cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); theme.disconnect(); host.removeEventListener("pointermove", move);
      removeEventListener("scroll", wake); cv.removeEventListener("webglcontextlost", lost);
      tex.forEach((t) => gl.deleteTexture(t)); gl.deleteProgram(prog);
    };
  }, []);

  if (failed) return <div className={className} style={{ background: "linear-gradient(145deg,var(--color-clay),var(--color-plate))" }} />;
  return <canvas ref={ref} role="img" aria-label="A necklace pressed in relief into ivory plaster, gradually covered in gold leaf" className={className} />;
}
