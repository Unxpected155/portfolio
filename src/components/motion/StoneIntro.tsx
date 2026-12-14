"use client";

/**
 * StoneIntro: the first-visit intro of the home page.
 *
 * Adapted from the "Prism Comet Preloader" (21st.dev) to the Grana identity:
 * curtains of grana and night-blue light hang from a cream flare, curl into a
 * ring, a flame and a comet whose head is the "piedra estelar" (the logo's
 * stone stretched into a four-point star). At 100% the star flies to the
 * centre, gathers back into the stone (a rhombus), the logo's two walls
 * appear with a grana glow behind it, and the camera goes through the stone
 * onto the page.
 *
 * Shown once per browser, only on the home page, never with reduced motion,
 * the global pause on, or a deep link (decided by `introInitScript` before
 * paint). Click, tap, Enter or "Saltar" skips it.
 */

import * as React from "react";
import type { Lang } from "@/content/types";
import { INTRO_KEY } from "@/lib/motionInit";

type Phase = "load" | "ignite" | "reveal" | "lift" | "done";

const PALETTE = {
  background: "#060a17",
  blue: "#2b3f8f",
  violet: "#7a1426",
  magenta: "#c51b32",
  cyan: "#faf6f1",
  gold: "#f0a3ad",
};

const COPY = {
  es: {
    word: "Gabriel Porras",
    caption: "Software a la medida",
    loading: "Cargando el sitio de Gabriel Porras",
    loaded: "Listo. Presiona Enter para entrar.",
    click: "Haz clic para entrar",
    tap: "Toca para entrar",
    skip: "Saltar intro",
  },
  en: {
    word: "Gabriel Porras",
    caption: "Custom software",
    loading: "Loading Gabriel Porras's site",
    loaded: "Ready. Press Enter to come in.",
    click: "Click to come in",
    tap: "Tap to come in",
    skip: "Skip intro",
  },
} as const;

const DURATION_MS = 2200; // the load: half of what it was; the name reveal after it keeps its timing
const IGNITE_MS = 1700;
const HOLD_MS = 2800;
const LIFT_MS = 1500;

// Logo geometry (256 × 256 viewBox): the stone and the two walls.
const STONE_CY = 94.72;
const STONE_HALF = 37.44;
const WALLS = [
  "M80.16 105.12L117.6 142.56L61.44 198.72L24 161.28Z",
  "M175.84 105.12L138.4 142.56L194.56 198.72L232 161.28Z",
];

// #region timeline (pure helpers, adapted from the original component)
const TAU = Math.PI * 2;
// Where the stone settles: centre (shader units, y up) and radius (centre to vertex).
const HERO_Y = 0.12;
const HERO_R = 0.085;
const HEAD_R = 0.05;

const clamp01 = (x: number) => (x <= 0 ? 0 : x >= 1 ? 1 : x);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const sm = (t: number) => t * t * (3 - 2 * t);

const KNOTS = [
  [0, 0],
  [0.16, 0.22],
  [0.27, 0.26],
  [0.55, 0.62],
  [0.66, 0.66],
  [0.84, 0.9],
  [1, 1],
];

function simulated(t: number) {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  for (let i = 0; i < KNOTS.length - 1; i++) {
    const [t0, p0] = KNOTS[i];
    const [t1, p1] = KNOTS[i + 1];
    if (t <= t1) return p0 + (p1 - p0) * sm((t - t0) / (t1 - t0));
  }
  return 1;
}

function easeInOut(t: number) {
  const x = clamp01(t);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2;
}

function morph(p: number) {
  const x = clamp01(p) * 4;
  const k = Math.min(3, Math.floor(x));
  return k + sm(clamp01((x - k - 0.3) / 0.7));
}

function view(aspect: number) {
  const zoom = Math.max(1, 0.92 / Math.max(aspect, 0.1));
  return { zoom, w: aspect * zoom, h: zoom };
}

function head(aspect: number) {
  const v = view(aspect);
  const x = -Math.min(v.w * 0.3, 0.52);
  const y = -v.h * 0.2;
  const tail = lerp(1.05, 0.5, clamp01((aspect - 0.5) / 1));
  const room = Math.min((v.w / 2 - x) / Math.cos(tail), (v.h / 2 - y) / Math.sin(tail));
  return { x, y, tail, room };
}

function rig(m: number, aspect: number) {
  const { zoom, w, h } = view(aspect);
  const s1 = sm(clamp01(m));
  const s2 = sm(clamp01(m - 1));
  const s3 = sm(clamp01(m - 2));
  const s4 = sm(clamp01(m - 3));

  let phi = Math.max(0.02, s1 * TAU);
  const rho0 = ((1 - s1) * w) / phi;
  let ax = 0;
  let ay = (h / 2) * (1 - s1) + rho0;
  let beta = -Math.PI / 2;
  let kv = lerp(1 / h, 2.6, s1);

  beta += s2 * Math.PI;
  phi = lerp(phi, 0.85, s2);
  ay = lerp(ay, -0.3, s2);
  kv = lerp(kv, 1.45, s2);

  const hd = head(aspect);
  beta = lerp(beta, hd.tail, s3);
  phi = lerp(phi, 0.55, s3);
  ax = lerp(ax, hd.x, s3);
  ay = lerp(ay, hd.y, s3);
  kv = lerp(kv, Math.max(0.75, 0.8 / (hd.room * 0.92)), s3);

  const closed = sm(clamp01((phi / TAU - 0.9) / 0.1));
  return {
    zoom,
    ax,
    ay,
    beta,
    phi,
    rho0,
    kv,
    vf: lerp(1, 0.32, s3),
    narrow: lerp(lerp(1, 0.55, s2), 0.3, s3),
    wave: s3,
    bulge: s2 * (1 - s3),
    edge: clamp01(s1 * 4) * (1 - closed),
    closed,
    star: s4,
    lines: s4,
  };
}

// The ignition: the star swoops to the centre, turns a full turn (ending square
// to the axes, like the logo's stone) and gathers from a star into the stone.
function ignite(i: number, aspect: number) {
  const hd = head(aspect);
  const x = clamp01(i);
  const e = easeInOut(x);
  const cx = hd.x * 0.15 + 0.22;
  const cy = hd.y - 0.1;
  const k = 1 - e;
  return {
    x: k * k * hd.x + 2 * k * e * cx,
    y: k * k * hd.y + 2 * k * e * cy + e * e * HERO_Y,
    r: lerp(HEAD_R, HERO_R, sm(clamp01((x - 0.08) / 0.8))),
    rot: lerp(0, TAU, e),
    mode: sm(clamp01((x - 0.3) / 0.55)),
    comet: 1 - sm(clamp01((x - 0.05) / 0.5)),
    retract: sm(clamp01(x / 0.5)),
    lines: 1 - sm(clamp01((x - 0.4) / 0.4)),
    bloom: Math.exp(-Math.pow((x - 0.32) / 0.08, 2)),
  };
}

function hex(s: string) {
  const m = /^#?([0-9a-f]{6})$/i.exec(s.trim());
  if (!m) return [0, 0, 0];
  return [0, 2, 4].map((o) => parseInt(m[1].slice(o, o + 2), 16) / 255);
}
// #endregion

const VERT = `
attribute vec2 aPos;
void main() { gl_Position = vec4(aPos, 0.0, 1.0); }
`;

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
uniform float uVf;
uniform float uNarrow;
uniform float uWave;
uniform float uBulge;
uniform float uEdge;
uniform float uClosed;
uniform float uComet;
uniform float uLines;
uniform float uLineDir;
uniform vec2 uStarC;
uniform float uStarR;
uniform float uStarAmt;
uniform float uStarMode;
uniform float uStarRot;
uniform float uSwirl;
uniform vec2 uTilt;
uniform float uHoleOpen;
uniform float uBloom;
uniform vec3 uPtr;
uniform vec3 uBg;
uniform vec3 uBlue;
uniform vec3 uViolet;
uniform vec3 uMagenta;
uniform vec3 uCyan;
uniform vec3 uGold;
uniform float uExposure;
uniform float uGrain;

#define PI 3.14159265
#define TAU 6.28318531

float hash(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float pnoise(vec2 p, float per) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 w = f * f * (3.0 - 2.0 * f);
  float x0 = mod(i.x, per);
  float x1 = mod(i.x + 1.0, per);
  float a = hash(vec2(x0, i.y));
  float b = hash(vec2(x1, i.y));
  float c = hash(vec2(x0, i.y + 1.0));
  float d = hash(vec2(x1, i.y + 1.0));
  return mix(mix(a, b, w.x), mix(c, d, w.x), w.y);
}

float fbm(vec2 p, float per) {
  float s = 0.0;
  float amp = 0.5;
  for (int i = 0; i < 4; i++) {
    s += amp * pnoise(p, per);
    p = p * 2.0 + vec2(0.0, 17.3);
    per *= 2.0;
    amp *= 0.5;
  }
  return s / 0.9375;
}

mat2 rot(float a) {
  float c = cos(a);
  float s = sin(a);
  return mat2(c, s, -s, c);
}

// Curtains of grana and night-blue light hanging from a cream flare.
vec3 sheet(float u, float v, float t) {
  float X = u * 20.0;
  float vy = v * uVf;
  float w = fbm(vec2(X * 0.5, vy * 1.3 - t * 0.12), 10.0);
  float wave = sin(v * 9.0 - t * 2.2) * uWave * 0.9;
  float n = fbm(vec2(X + (w - 0.5) * 5.0 + wave, vy * 1.6 - t * 0.22), 20.0);
  float ridge = 1.0 - abs(n * 2.0 - 1.0);
  float ribbons = pow(ridge, mix(5.0, 2.6, uWave));
  float blob = pnoise(vec2(X * 0.25, v * 2.2 - t * 0.18), 5.0);
  float len = 0.5 + 0.42 * pnoise(vec2(X * 0.5, 3.7 + t * 0.03), 10.0);
  float body = smoothstep(len + 0.08, len - 0.42, v) * smoothstep(-0.02, 0.07, v);
  float I = ribbons * body * (0.3 + 1.25 * blob);

  float hue = pnoise(vec2(X * 0.5, v * 0.7 + t * 0.04 + 9.0), 10.0);
  vec3 c = mix(uBlue, uViolet, smoothstep(0.22, 0.58, hue));
  c = mix(c, uMagenta, smoothstep(0.6, 0.9, hue) * 0.85);
  vec3 col = c * I * 1.7;
  float fringe = smoothstep(0.42, 0.62, I) * smoothstep(1.0, 0.68, I);
  col += mix(uGold, uCyan, smoothstep(0.3, 0.7, hue)) * fringe * 0.45;
  col += vec3(1.0, 0.96, 0.93) * smoothstep(0.72, 1.25, I) * 1.2;

  float across = mix(1.0 - 0.7 * smoothstep(0.0, 0.5, abs(u - 0.5)), 1.0, uClosed);
  float flare = exp(-abs(v) * 6.5) * 0.6 + exp(-abs(v) * 30.0) * 1.3;
  col += uCyan * 0.8 * flare * across;

  vec2 g = vec2(u * 64.0, v * 20.0 - t * 0.7);
  vec2 id = floor(g);
  id.x = mod(id.x, 64.0);
  float h = hash(id + 11.0);
  vec2 off = vec2(hash(id + 3.7), hash(id + 9.1)) - 0.5;
  float spark = step(0.93, h) * smoothstep(0.17, 0.0, length(fract(g) - 0.5 - off * 0.6));
  spark *= (0.55 + 0.45 * sin(t * 6.0 + h * 40.0)) * smoothstep(0.05, 0.2, v) * smoothstep(1.15, 0.6, v);
  col += mix(uGold, vec3(1.0), 0.35) * spark * 1.5;
  return col;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 a = p * uZoom;
  float t = uTime;

  // the pointer drags the light in a small eddy
  vec2 pd = a - uPtr.xy;
  float pr = dot(pd, pd);
  vec2 aw = uPtr.xy + rot(uPtr.z * 1.5 * exp(-pr * 14.0)) * pd * (1.0 - uPtr.z * 0.22 * exp(-pr * 24.0));

  vec3 col = uBg + uBlue * 0.06 * smoothstep(1.2, 0.0, length(p));
  float alpha = 1.0;

  if (uComet > 0.001) {
    vec2 d = aw - uApex;
    float rho = length(d);
    float ang = mod(atan(d.y, d.x) - uBeta + PI, TAU) - PI;
    float v = (rho - uRho0) * uKv;
    float u = ang / uPhi * (1.0 - uBulge * 0.45 * sin(clamp(v, 0.0, 1.0) * PI)) + 0.5;
    float mask = mix(1.0, smoothstep(0.0, 0.07, u) * smoothstep(1.0, 0.93, u), uEdge);
    col += sheet(0.5 + (u - 0.5) * uNarrow, v, t) * mask * uComet;
    col += uMagenta * exp(-pr * 70.0) * uPtr.z * 0.12;
  }

  if (uLines > 0.001) {
    vec2 dir = vec2(cos(uLineDir), sin(uLineDir));
    float along = dot(a, dir);
    float across = dot(a, vec2(-dir.y, dir.x)) * 38.0;
    float h = hash(vec2(floor(across), 3.1));
    float lane = fract(across) - 0.5;
    float seg = fract(along * 0.45 - t * (0.5 + h * 1.3) + h * 9.0);
    float line = step(0.8, h) * exp(-lane * lane * 40.0) * smoothstep(0.0, 0.08, seg) * smoothstep(0.42, 0.1, seg);
    col += mix(uBlue, uMagenta, hash(vec2(h, 1.0))) * line * uLines * 0.85;
  }

  if (uStarAmt > 0.001) {
    vec2 q = a - uStarC;
    float den = max(0.2, 1.0 + dot(q, uTilt));
    q /= den;
    float rr = length(q);
    float R = max(uStarR, 0.0001);
    q = rot(uStarRot + uSwirl * min(rr / R, 3.0)) * q;
    // a four-point star (e < 1) that gathers into the stone, a rhombus (e = 1)
    float e = mix(0.46, 1.0, uStarMode);
    vec2 qa = abs(q) / R + 0.00001;
    float S = pow(pow(qa.x, e) + pow(qa.y, e), 1.0 / e);
    float ang = atan(q.y, q.x);

    // the piedra estelar riding the comet: a cream core in a grana star and halo
    vec3 spark = mix(uMagenta * 2.4, vec3(2.6, 2.5, 2.45), smoothstep(0.62, 0.22, S)) * smoothstep(1.0, 0.82, S);
    spark += uMagenta * (0.7 / (1.0 + S * S * 0.5));
    spark += uMagenta * exp(-rr / R * 0.8) * 0.5;
    col += spark * uStarAmt * (1.0 - uStarMode);

    if (uStarMode > 0.001) {
      // the stone as a portal: white-hot inside, grana and cream bands to the rim
      float aa = 2.5 * uZoom * den / (uRes.y * R);
      float inside = 1.0 - smoothstep(1.0 - aa, 1.0 + aa, S);
      float sf = S + 0.04 * sin(ang * 2.0 + t * 0.6) + 0.03 * sin(rr / R * 9.0 - t);
      vec3 ic = vec3(2.6, 2.5, 2.45);
      ic = mix(ic, mix(vec3(1.6), uMagenta * 2.0, 0.7), smoothstep(0.36, 0.62, sf));
      ic = mix(ic, uMagenta * 1.6, smoothstep(0.62, 0.82, sf));
      ic = mix(ic, uViolet * 1.8, smoothstep(0.82, 0.95, sf));
      ic += uCyan * smoothstep(0.93, 1.0, S) * 1.2;

      float o = max(S - 1.0, 0.0);
      float fold = 0.5 + 0.5 * sin(ang * 2.0 + 0.7);
      vec3 mem = mix(uBg, uBlue, 0.1) * 1.3;
      mem += uBlue * (0.08 + 0.12 * fold) * exp(-o * 0.55);
      mem += uMagenta * 0.55 * exp(-o * 3.2) + uCyan * 0.5 * exp(-o * 26.0);
      float rays = pow(0.5 + 0.5 * sin(ang * 4.0 + sin(ang * 2.0 + t * 0.2) * 1.2 + t * 0.05), 7.0);
      mem += mix(uMagenta, uCyan, 0.35) * rays * exp(-rr / R * 0.55) * 0.55;
      mem += uMagenta * exp(-o * 1.4) * 0.35;

      vec3 portal = mix(max(mem, vec3(0.0)), ic, inside);
      col = mix(col, portal, uStarMode);
      float hole = inside * (1.0 - smoothstep(0.5, 0.88, S));
      alpha = 1.0 - uHoleOpen * hole * uStarMode;
    }
  }

  float bd = length(a - uStarC);
  col += mix(vec3(1.0, 0.95, 0.94), uMagenta, 0.35) * uBloom * (exp(-bd * 18.0) * 3.0 + exp(-bd * 5.5) * 1.1 + 0.03);

  col = 1.0 - exp(-col * uExposure);
  col *= 1.0 - 0.5 * smoothstep(0.35, 1.25, length(p * vec2(0.9, 1.0)));
  col += (hash(gl_FragCoord.xy + fract(t * 7.0) * 311.0) - 0.5) * uGrain;
  gl_FragColor = vec4(clamp(col, 0.0, 1.0) * alpha, alpha);
}
`;

const UNIFORMS = [
  "uRes", "uZoom", "uTime", "uApex", "uBeta", "uPhi", "uRho0", "uKv", "uVf", "uNarrow", "uWave", "uBulge",
  "uEdge", "uClosed", "uComet", "uLines", "uLineDir", "uStarC", "uStarR", "uStarAmt", "uStarMode", "uStarRot",
  "uSwirl", "uTilt", "uHoleOpen", "uBloom", "uPtr", "uBg", "uBlue", "uViolet", "uMagenta", "uCyan", "uGold",
  "uExposure", "uGrain",
] as const;

function link(gl: WebGLRenderingContext) {
  const program = gl.createProgram();
  if (!program) return null;
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const shader = gl.createShader(type);
    if (!shader) return null;
    gl.shaderSource(shader, source);
    gl.compileShader(shader);
    if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
      gl.deleteShader(shader);
      return null;
    }
    gl.attachShader(program, shader);
    gl.deleteShader(shader);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  return program;
}

function IntroGate({ lang, onDone }: { lang: Lang; onDone: () => void }) {
  const t = COPY[lang];
  const [phase, setPhase] = React.useState<Phase>("load");
  const [pct, setPct] = React.useState(0);
  const [failed, setFailed] = React.useState(false);
  const [box, setBox] = React.useState({ w: 1280, h: 800 });

  const rootRef = React.useRef<HTMLDivElement>(null);
  const canvasRef = React.useRef<HTMLCanvasElement>(null);
  const pointerRef = React.useRef<{ x: number; y: number } | null>(null);
  const rushRef = React.useRef(false);
  const shownRef = React.useRef(0);
  const phaseRef = React.useRef<Phase>("load");
  const phaseAtRef = React.useRef(0);
  const onDoneRef = React.useRef(onDone);
  React.useEffect(() => {
    onDoneRef.current = onDone;
  }, [onDone]);

  React.useEffect(() => {
    phaseRef.current = phase;
    phaseAtRef.current = performance.now();
  }, [phase]);

  React.useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const measure = () => {
      const r = root.getBoundingClientRect();
      if (r.width > 0 && r.height > 0) setBox({ w: Math.round(r.width), h: Math.round(r.height) });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(root);
    root.focus({ preventScroll: true });
    return () => ro.disconnect();
  }, []);

  // load: drive the stack from a simulated load that surges and stalls
  React.useEffect(() => {
    if (phase !== "load") return;
    const root = rootRef.current;
    let raf = 0;
    let shown = 0;
    let last = performance.now();
    const start = last;
    let lastPct = -1;
    const paint = (p: number) => {
      shownRef.current = p;
      root?.style.setProperty("--si-p", p.toFixed(4));
      const next = Math.round(p * 100);
      if (next !== lastPct) {
        lastPct = next;
        setPct(next);
      }
    };
    const tick = (now: number) => {
      const dt = Math.min(64, now - last);
      last = now;
      const target = rushRef.current ? 1 : simulated((now - start) / DURATION_MS);
      const rate = rushRef.current ? 0.08 : 1;
      shown += (target - shown) * Math.min(1, rate * (dt / 16.7));
      if (target - shown < 0.002) shown = target;
      paint(shown);
      if (shown >= 1) {
        setPhase("ignite");
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    paint(0);
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [phase]);

  // the light: one shader, one loop
  React.useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    let gl: WebGLRenderingContext | null = null;
    try {
      gl = canvas.getContext("webgl", {
        alpha: true,
        premultipliedAlpha: true,
        antialias: false,
        depth: false,
        stencil: false,
        powerPreference: "high-performance",
      }) as WebGLRenderingContext | null;
    } catch {
      gl = null;
    }
    const program = gl ? link(gl) : null;
    if (!gl || !program) {
      setFailed(true);
      return;
    }
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    const aPos = gl.getAttribLocation(program, "aPos");
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);
    gl.useProgram(program);
    const U = {} as Record<(typeof UNIFORMS)[number], WebGLUniformLocation | null>;
    for (const name of UNIFORMS) U[name] = gl.getUniformLocation(program, name);

    const C = {
      bg: hex(PALETTE.background),
      blue: hex(PALETTE.blue),
      violet: hex(PALETTE.violet),
      magenta: hex(PALETTE.magenta),
      cyan: hex(PALETTE.cyan),
      gold: hex(PALETTE.gold),
    };

    let raf = 0;
    let last = performance.now();
    let clock = 0;
    let mShown = 0;
    let igShown = 0;
    const ptr = { x: 0, y: 0, on: 0, nx: 0, ny: 0 };
    const quality = 0.6;

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.064, (now - last) / 1000);
      last = now;
      if (!gl || document.hidden) return;
      clock += dt;
      const time = clock % 600;

      const dpr = Math.min(2, window.devicePixelRatio || 1);
      const cw = Math.max(1, Math.round(canvas.clientWidth * dpr * quality));
      const ch = Math.max(1, Math.round(canvas.clientHeight * dpr * quality));
      if (canvas.width !== cw || canvas.height !== ch) {
        canvas.width = cw;
        canvas.height = ch;
      }
      const aspect = cw / ch;

      const ph = phaseRef.current;
      const since = now - phaseAtRef.current;
      const k = (r: number) => 1 - Math.exp(-dt * r);

      const mTarget = ph === "load" ? morph(shownRef.current) : 4;
      mShown += (mTarget - mShown) * k(6);
      if (ph === "load") igShown = 0;
      else if (ph === "ignite") igShown = Math.max(igShown, clamp01(since / IGNITE_MS));
      else igShown += (1 - igShown) * k(5);
      const lift = ph === "lift" ? clamp01(since / LIFT_MS) : 0;
      const r = rig(mShown, aspect);
      const ig = ignite(igShown, aspect);
      const loading = ph === "load";

      const target = pointerRef.current;
      ptr.on += ((target ? 1 : 0) - ptr.on) * k(4);
      ptr.nx += ((target ? target.x : 0) - ptr.nx) * k(target ? 7 : 1.5);
      ptr.ny += ((target ? target.y : 0) - ptr.ny) * k(target ? 7 : 1.5);
      ptr.x = ptr.nx * (aspect * r.zoom) * 0.5;
      ptr.y = -ptr.ny * r.zoom * 0.5;

      const mode = loading ? 0 : ig.mode;
      const zoomIn = Math.exp(sm(lift) * 5.4);
      const starX = loading ? r.ax : ig.x;
      const starY = loading ? r.ay : ig.y;
      const starR = (loading ? HEAD_R : ig.r) * zoomIn;
      const fade = 1 - lift;

      gl.viewport(0, 0, cw, ch);
      gl.uniform2f(U.uRes, cw, ch);
      gl.uniform1f(U.uZoom, r.zoom);
      gl.uniform1f(U.uTime, time);
      gl.uniform2f(U.uApex, starX, starY);
      gl.uniform1f(U.uBeta, r.beta);
      gl.uniform1f(U.uPhi, r.phi);
      gl.uniform1f(U.uRho0, r.rho0);
      gl.uniform1f(U.uKv, r.kv * (1 + (loading ? 0 : ig.retract) * 5));
      gl.uniform1f(U.uVf, r.vf);
      gl.uniform1f(U.uNarrow, r.narrow);
      gl.uniform1f(U.uWave, r.wave);
      gl.uniform1f(U.uBulge, r.bulge);
      gl.uniform1f(U.uEdge, r.edge);
      gl.uniform1f(U.uClosed, r.closed);
      gl.uniform1f(U.uComet, loading ? 1 : ig.comet);
      gl.uniform1f(U.uLines, (loading ? r.lines : ig.lines) * fade);
      gl.uniform1f(U.uLineDir, head(aspect).tail);
      gl.uniform2f(U.uStarC, starX, starY);
      gl.uniform1f(U.uStarR, starR);
      gl.uniform1f(U.uStarAmt, loading ? r.star : 1);
      gl.uniform1f(U.uStarMode, mode);
      gl.uniform1f(U.uStarRot, loading ? 0 : ig.rot);
      // the twist settles to zero so the stone lines up with the logo's walls
      gl.uniform1f(U.uSwirl, mode * (1 - mode) * 2.0);
      gl.uniform2f(U.uTilt, -ptr.nx * 0.18 * ptr.on * mode * fade, ptr.ny * 0.14 * ptr.on * mode * fade);
      gl.uniform1f(U.uHoleOpen, sm(clamp01(lift / 0.4)));
      gl.uniform1f(U.uBloom, loading ? 0 : ig.bloom * (1 - lift));
      gl.uniform3f(U.uPtr, ptr.x, ptr.y, ptr.on * (loading ? 1 : 1 - mode));
      gl.uniform3fv(U.uBg, C.bg);
      gl.uniform3fv(U.uBlue, C.blue);
      gl.uniform3fv(U.uViolet, C.violet);
      gl.uniform3fv(U.uMagenta, C.magenta);
      gl.uniform3fv(U.uCyan, C.cyan);
      gl.uniform3fv(U.uGold, C.gold);
      gl.uniform1f(U.uExposure, 1.25);
      gl.uniform1f(U.uGrain, 0.035);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
    };
    raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      if (gl && !gl.isContextLost()) {
        gl.deleteProgram(program);
        gl.deleteBuffer(buffer);
      }
    };
  }, []);

  // holds between phases
  React.useEffect(() => {
    let id: ReturnType<typeof setTimeout> | undefined;
    if (phase === "ignite") id = setTimeout(() => setPhase("reveal"), IGNITE_MS);
    if (phase === "reveal") id = setTimeout(() => setPhase("lift"), HOLD_MS);
    if (phase === "lift")
      id = setTimeout(() => {
        setPhase("done");
        onDoneRef.current();
      }, failed ? 500 : LIFT_MS);
    return () => clearTimeout(id);
  }, [phase, failed]);

  const activate = () => {
    if (phase === "load") rushRef.current = true;
    else if (phase === "ignite") setPhase("reveal");
    else if (phase === "reveal") setPhase("lift");
  };
  const skip = () => {
    setPhase("done");
    onDoneRef.current();
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    pointerRef.current = {
      x: ((e.clientX - r.left) / r.width) * 2 - 1,
      y: ((e.clientY - r.top) / r.height) * 2 - 1,
    };
  };

  // the stone in CSS pixels, so the logo's walls sit exactly around it
  const zoom = view(box.w / Math.max(1, box.h)).zoom;
  const stoneR = (HERO_R / zoom) * box.h;
  const stoneX = box.w / 2;
  const stoneY = box.h / 2 - (HERO_Y / zoom) * box.h;
  const scale = stoneR / STONE_HALF;
  const logoTop = stoneY - STONE_CY * scale;
  const titleTop = stoneY + (198.72 - STONE_CY) * scale + stoneR * 0.9;
  const loading = phase === "load";

  return (
    <div
      ref={rootRef}
      className="si-root"
      data-phase={phase}
      data-gl={!failed}
      data-lenis-prevent
      role="progressbar"
      aria-label={t.loading}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-valuenow={pct}
      aria-valuetext={loading ? pct + "%" : t.loaded}
      tabIndex={0}
      onClick={activate}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          activate();
        }
        if (e.key === "Escape") skip();
      }}
      onPointerMove={onPointerMove}
      onPointerDown={onPointerMove}
      onPointerLeave={() => (pointerRef.current = null)}
      style={{ "--si-p": 0 } as React.CSSProperties}
    >
      {failed ? (
        <div className="si-fallback" aria-hidden="true" />
      ) : (
        <canvas ref={canvasRef} className="si-canvas" aria-hidden="true" />
      )}

      <div className="si-logo-glow" aria-hidden="true" style={{ left: stoneX, top: stoneY, width: stoneR * 9, height: stoneR * 9 }} />
      <svg
        className="si-logo"
        aria-hidden="true"
        viewBox="0 0 256 256"
        style={{ left: stoneX - 128 * scale, top: logoTop, width: 256 * scale, height: 256 * scale }}
      >
        {WALLS.map((d, i) => (
          <path key={d} d={d} className="si-wall" style={{ transitionDelay: `${0.1 + i * 0.12}s` }} />
        ))}
        {failed ? <path d="M128 57.28L165.44 94.72L128 132.16L90.56 94.72Z" fill="#c51b32" /> : null}
      </svg>

      <div className="si-title" style={{ top: titleTop }} aria-hidden="true">
        <p className="si-word">
          {Array.from(t.word).map((ch, i) => (
            <span key={i} className="si-letter" style={{ transitionDelay: `${0.1 + i * 0.035}s` }}>
              {ch === " " ? " " : ch}
            </span>
          ))}
        </p>
        <p className="si-caption">{t.caption}</p>
        <p className="si-hint">
          <span className="si-hint-mouse">{t.click}</span>
          <span className="si-hint-touch">{t.tap}</span>
        </p>
      </div>

      <div className="si-bar si-bar-top" aria-hidden="true" />
      <div className="si-bar si-bar-bot" aria-hidden="true" />

      <div className="si-hud" aria-hidden="true">
        <p className="si-count">
          {String(pct).padStart(3, "0")}
          <small>%</small>
        </p>
        <div className="si-segs">
          {[0, 1, 2, 3].map((k) => (
            <i key={k} className="si-seg" style={{ "--k": k } as React.CSSProperties} />
          ))}
        </div>
      </div>

      <button
        type="button"
        className="si-skip"
        onClick={(e) => {
          e.stopPropagation();
          skip();
        }}
      >
        {t.skip}
      </button>
    </div>
  );
}

/**
 * Renders a plain night-blue cover from the server (shown only when the head
 * script marked this visit for the intro), then swaps in the live intro.
 */
export function StoneIntro({ lang }: { lang: Lang }) {
  const [state, setState] = React.useState<"pending" | "on" | "off">("pending");

  React.useEffect(() => {
    const html = document.documentElement;
    const on = html.dataset.intro === "1";
    // eslint-disable-next-line react-hooks/set-state-in-effect -- decided by the head script, readable only after mount
    setState(on ? "on" : "off");
    if (!on) return;
    try {
      localStorage.setItem(INTRO_KEY, "1");
    } catch {}
    window.scrollTo(0, 0);
    html.style.overflow = "hidden";
    return () => {
      html.style.overflow = "";
    };
  }, []);

  const done = React.useCallback(() => {
    const html = document.documentElement;
    delete html.dataset.intro;
    html.style.overflow = "";
    setState("off");
  }, []);

  if (state === "off") return null;
  if (state === "pending") return <div className="si-cover" aria-hidden="true" />;
  return <IntroGate lang={lang} onDone={done} />;
}
