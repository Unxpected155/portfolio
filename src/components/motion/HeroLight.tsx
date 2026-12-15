"use client";

/**
 * HeroLight: the curtains of light from the intro, living behind the night hero.
 *
 * The same fractal-noise sheet as StoneIntro hangs from a cream flare at the top
 * of the hero. Scrolling is the one variable: as the hero leaves the screen the
 * sheet curls (same fan rig as the intro) into a ring and dims. The pointer
 * drags the light in a small eddy. Rendered at full resolution (stepping down only
 * if the device can't keep up), paused off
 * screen, in a hidden tab or with the global pause; reduced motion draws one
 * still frame.
 */

import { useEffect, useRef } from "react";
import { ScrollTrigger } from "@/lib/gsap";
import { useMotionPaused } from "@/lib/motionPause";

const TAU = Math.PI * 2;
const clamp01 = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const sm = (t: number) => t * t * (3 - 2 * t);

// The intro's coordinate rig, first two passes only: hanging sheet → fan → ring.
function rig(m: number, aspect: number) {
  const zoom = Math.max(1, 0.92 / Math.max(aspect, 0.1));
  const w = aspect * zoom;
  const h = zoom;
  const s1 = sm(clamp01(m));
  const s2 = sm(clamp01(m - 1));
  let phi = Math.max(0.02, s1 * TAU);
  const rho0 = ((1 - s1) * w) / phi;
  const ay = lerp((h / 2) * (1 - s1) + rho0, -0.05, s2);
  const beta = -Math.PI / 2 + s2 * Math.PI * 0.5;
  phi = lerp(phi, TAU * 0.92, s2);
  const kv = lerp(1 / h, 2.4, s1);
  const closed = sm(clamp01((phi / TAU - 0.9) / 0.1));
  return { zoom, ay, beta, phi, rho0, kv, edge: clamp01(s1 * 4) * (1 - closed), closed };
}

const VERT = `attribute vec2 aPos; void main(){ gl_Position = vec4(aPos, 0.0, 1.0); }`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uZoom;
uniform float uTime;
uniform vec2 uApex;
uniform float uBeta;
uniform float uPhi;
uniform float uRho0;
uniform float uKv;
uniform float uEdge;
uniform float uClosed;
uniform vec3 uPtr;
uniform float uExposure;
uniform float uGrain;
#define PI 3.14159265
#define TAU 6.28318531
const vec3 BG = vec3(0.043, 0.043, 0.043);
const vec3 BLUE = vec3(0.2, 0.19, 0.19);
const vec3 VIOLET = vec3(0.478, 0.078, 0.149);
const vec3 GRANA = vec3(0.773, 0.106, 0.196);
const vec3 CREAM = vec3(0.98, 0.965, 0.945);
const vec3 ROSE = vec3(0.941, 0.639, 0.678);

float hash(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float pnoise(vec2 p, float per){
  vec2 i = floor(p); vec2 f = fract(p); vec2 w = f * f * (3.0 - 2.0 * f);
  float x0 = mod(i.x, per); float x1 = mod(i.x + 1.0, per);
  return mix(mix(hash(vec2(x0, i.y)), hash(vec2(x1, i.y)), w.x), mix(hash(vec2(x0, i.y + 1.0)), hash(vec2(x1, i.y + 1.0)), w.x), w.y);
}
float fbm(vec2 p, float per){ float s = 0.0; float a = 0.5; for (int i = 0; i < 4; i++){ s += a * pnoise(p, per); p = p * 2.0 + vec2(0.0, 17.3); per *= 2.0; a *= 0.5; } return s / 0.9375; }
mat2 rot(float a){ float c = cos(a); float s = sin(a); return mat2(c, s, -s, c); }

vec3 sheet(float u, float v, float t){
  float X = u * 20.0;
  float w = fbm(vec2(X * 0.5, v * 1.3 - t * 0.12), 10.0);
  float n = fbm(vec2(X + (w - 0.5) * 5.0, v * 1.6 - t * 0.22), 20.0);
  float ribbons = pow(1.0 - abs(n * 2.0 - 1.0), 5.0);
  float blob = pnoise(vec2(X * 0.25, v * 2.2 - t * 0.18), 5.0);
  float len = 0.5 + 0.42 * pnoise(vec2(X * 0.5, 3.7 + t * 0.03), 10.0);
  float body = smoothstep(len + 0.08, len - 0.42, v) * smoothstep(-0.02, 0.07, v);
  float I = ribbons * body * (0.3 + 1.25 * blob);
  float hue = pnoise(vec2(X * 0.5, v * 0.7 + t * 0.04 + 9.0), 10.0);
  vec3 c = mix(BLUE, VIOLET, smoothstep(0.22, 0.58, hue));
  c = mix(c, GRANA, smoothstep(0.6, 0.9, hue) * 0.85);
  vec3 col = c * I * 1.7;
  float fringe = smoothstep(0.42, 0.62, I) * smoothstep(1.0, 0.68, I);
  col += mix(ROSE, CREAM, smoothstep(0.3, 0.7, hue)) * fringe * 0.4;
  col += vec3(1.0, 0.96, 0.93) * smoothstep(0.72, 1.25, I) * 1.0;
  float across = mix(1.0 - 0.7 * smoothstep(0.0, 0.5, abs(u - 0.5)), 1.0, uClosed);
  col += CREAM * 0.7 * (exp(-abs(v) * 6.5) * 0.6 + exp(-abs(v) * 30.0) * 1.3) * across;
  return col;
}

void main(){
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 a = p * uZoom;
  float t = uTime;
  vec2 pd = a - uPtr.xy;
  float pr = dot(pd, pd);
  vec2 aw = uPtr.xy + rot(uPtr.z * 1.5 * exp(-pr * 14.0)) * pd * (1.0 - uPtr.z * 0.22 * exp(-pr * 24.0));
  vec2 d = aw - uApex;
  float rho = length(d);
  float ang = mod(atan(d.y, d.x) - uBeta + PI, TAU) - PI;
  float v = (rho - uRho0) * uKv;
  float u = ang / uPhi + 0.5;
  float mask = mix(1.0, smoothstep(0.0, 0.07, u) * smoothstep(1.0, 0.93, u), uEdge);
  vec3 light = sheet(u, v, t) * mask + GRANA * exp(-pr * 60.0) * uPtr.z * 0.12;
  light = 1.0 - exp(-light * uExposure);
  vec3 col = BG + light;
  col *= 1.0 - 0.35 * smoothstep(0.4, 1.3, length(p * vec2(0.9, 1.0)));
  col += (hash(gl_FragCoord.xy + fract(t * 7.0) * 311.0) - 0.5) * uGrain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);
}
`;

const UNIFORMS = ["uRes", "uZoom", "uTime", "uApex", "uBeta", "uPhi", "uRho0", "uKv", "uEdge", "uClosed", "uPtr", "uExposure", "uGrain"] as const;

export function HeroLight({ className }: { className?: string }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const paused = useMotionPaused();
  const pausedRef = useRef(paused);
  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    // Start after the page has loaded and the browser is idle, so the shader never
    // competes with the first paint of the headline (the page's LCP).
    let cancelled = false;
    let cleanup: (() => void) | void;
    const begin = () => {
      if (!cancelled) cleanup = setup();
    };
    const idle = () =>
      typeof window.requestIdleCallback === "function" ? window.requestIdleCallback(begin, { timeout: 1500 }) : setTimeout(begin, 300);
    if (document.readyState === "complete") idle();
    else window.addEventListener("load", idle, { once: true });
    return () => {
      cancelled = true;
      window.removeEventListener("load", idle);
      cleanup?.();
    };

    function setup(): (() => void) | void {
      const canvas = canvasRef.current;
      const section = canvas?.closest("section");
      if (!canvas || !section) return;
      const gl = canvas.getContext("webgl", { antialias: false, depth: false, stencil: false, alpha: false }) as WebGLRenderingContext | null;
      if (!gl) {
        canvas.dataset.failed = "";
        return;
      }
      const prog = gl.createProgram();
      if (!prog) return;
      for (const [type, src] of [
        [gl.VERTEX_SHADER, VERT],
        [gl.FRAGMENT_SHADER, FRAG],
      ] as const) {
        const sh = gl.createShader(type);
        if (!sh) return;
        gl.shaderSource(sh, src);
        gl.compileShader(sh);
        if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
          canvas.dataset.failed = "";
          return;
        }
        gl.attachShader(prog, sh);
        gl.deleteShader(sh);
      }
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        canvas.dataset.failed = "";
        return;
      }
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const aPos = gl.getAttribLocation(prog, "aPos");
      gl.enableVertexAttribArray(aPos);
      gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
      gl.useProgram(prog);
      const U = {} as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;
      for (const n of UNIFORMS) U[n] = gl.getUniformLocation(prog, n);

      const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const small = window.matchMedia("(max-width: 1023px)").matches;
      // Render scale. Start sharp; if the first frames are slow, step down once.
      // (A low scale gets stretched by the browser and reads as pixelated.)
      let quality = small ? 0.8 : 1;
      const floor = small ? 0.55 : 0.7;
      let probeFrames = 0;
      let probeTime = 0;

      // scroll: 0 while the hero fills the screen, 1 once it has left
      let scroll = 0;
      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom top",
        onUpdate: (self) => (scroll = self.progress),
      });

      let target: { x: number; y: number } | null = null;
      const onMove = (e: PointerEvent) => {
        const r = section.getBoundingClientRect();
        target = { x: ((e.clientX - r.left) / r.width) * 2 - 1, y: ((e.clientY - r.top) / r.height) * 2 - 1 };
      };
      const onLeave = () => (target = null);
      section.addEventListener("pointermove", onMove);
      section.addEventListener("pointerdown", onMove);
      section.addEventListener("pointerleave", onLeave);

      // The header turns solid once the night hero has scrolled out from under it.
      const header = document.querySelector<HTMLElement>(".site-header");
      const solid = () => {
        if (!header) return;
        const under = section.getBoundingClientRect().bottom > header.offsetHeight;
        if (under) delete header.dataset.solid;
        else header.dataset.solid = "";
        // over the hero but scrolled: a tinted glass bar, so the copy never runs under bare type
        if (under && window.scrollY > 8) header.dataset.tint = "";
        else delete header.dataset.tint;
      };
      solid();
      window.addEventListener("scroll", solid, { passive: true });

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(canvas);

      let raf = 0;
      let last = performance.now();
      let clock = 3;
      let shownScroll = 0;
      let frameSkip = 0;
      const ptr = { on: 0, nx: 0, ny: 0 };

      const draw = (dt: number) => {
        const dpr = Math.min(1.5, window.devicePixelRatio || 1);
        const cw = Math.max(1, Math.round(canvas.clientWidth * dpr * quality));
        const ch = Math.max(1, Math.round(canvas.clientHeight * dpr * quality));
        if (canvas.width !== cw || canvas.height !== ch) {
          canvas.width = cw;
          canvas.height = ch;
        }
        const aspect = cw / ch;
        const k = (r: number) => 1 - Math.exp(-dt * r);
        shownScroll += (scroll - shownScroll) * (still ? 1 : k(6));
        ptr.on += ((target && !still ? 1 : 0) - ptr.on) * k(4);
        ptr.nx += ((target ? target.x : 0) - ptr.nx) * k(target ? 6 : 1.5);
        ptr.ny += ((target ? target.y : 0) - ptr.ny) * k(target ? 6 : 1.5);
        // resting: a sheet just starting to fan open; leaving: it curls into a ring
        const r = rig(0.18 + shownScroll * 1.25, aspect);
        gl.viewport(0, 0, cw, ch);
        gl.uniform2f(U.uRes, cw, ch);
        gl.uniform1f(U.uZoom, r.zoom);
        gl.uniform1f(U.uTime, clock);
        gl.uniform2f(U.uApex, small ? 0 : aspect * r.zoom * 0.22, r.ay);
        gl.uniform1f(U.uBeta, r.beta);
        gl.uniform1f(U.uPhi, r.phi);
        gl.uniform1f(U.uRho0, r.rho0);
        gl.uniform1f(U.uKv, r.kv);
        gl.uniform1f(U.uEdge, r.edge);
        gl.uniform1f(U.uClosed, r.closed);
        gl.uniform3f(U.uPtr, ptr.nx * aspect * r.zoom * 0.5, -ptr.ny * r.zoom * 0.5, ptr.on);
        gl.uniform1f(U.uExposure, 0.95 * (1 - shownScroll * 0.55));
        // grain is per render pixel: fade it out as the scale drops so it never turns blocky
        gl.uniform1f(U.uGrain, still ? 0 : 0.03 * clamp01((quality - 0.5) * 2));
        gl.drawArrays(gl.TRIANGLES, 0, 3);
      };

      const frame = (now: number) => {
        raf = requestAnimationFrame(frame);
        const dt = Math.min(0.064, (now - last) / 1000);
        last = now;
        // hidden, or covered by the intro: nothing to show, nothing to draw
      if (!visible || document.hidden || document.documentElement.dataset.intro === "1") return;
        // phones: every other frame is enough for slow light
        if (small && (frameSkip ^= 1)) return;
        if (!pausedRef.current) clock += dt * (small ? 2 : 1);
        draw(small ? dt * 2 : dt);
        // measure ~40 frames (skipping warm-up); too slow → drop to the floor scale
        if (quality > floor && probeFrames < 50) {
          probeFrames++;
          if (probeFrames > 10) probeTime += dt;
          if (probeFrames === 50 && probeTime / 40 > (small ? 0.045 : 0.024)) quality = floor;
        }
      };

      if (still) {
        draw(1);
        canvas.dataset.ready = "";
        const redraw = () => draw(1);
        window.addEventListener("resize", redraw);
        return () => {
          window.removeEventListener("resize", redraw);
          window.removeEventListener("scroll", solid);
          if (header) {
          delete header.dataset.solid;
          delete header.dataset.tint;
        }
          st.kill();
          io.disconnect();
          section.removeEventListener("pointermove", onMove);
          section.removeEventListener("pointerdown", onMove);
          section.removeEventListener("pointerleave", onLeave);
        };
      }
      draw(0.016); // one frame right away, so the light is there when the intro lifts
      canvas.dataset.ready = "";
      raf = requestAnimationFrame(frame);
      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("scroll", solid);
        if (header) {
          delete header.dataset.solid;
          delete header.dataset.tint;
        }
        st.kill();
        io.disconnect();
        section.removeEventListener("pointermove", onMove);
        section.removeEventListener("pointerdown", onMove);
        section.removeEventListener("pointerleave", onLeave);
        if (!gl.isContextLost()) {
          gl.deleteProgram(prog);
          gl.deleteBuffer(buf);
        }
      };
    }
  }, []);

  return <canvas ref={canvasRef} aria-hidden="true" className={className} />;
}
