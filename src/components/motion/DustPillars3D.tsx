"use client";

import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ComponentType,
  type RefObject,
} from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { PerformanceMonitor } from "@react-three/drei";
import * as THREE from "three";
import { gsap, ScrollTrigger } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

/**
 * DustPillars3D — ONE persistent GPU point cloud that re-forms successively into
 * each pillar icon as you scroll. The same ~12k points disperse and gather from
 * icon to icon (LayoutDashboard → Server → ShieldCheck → GitBranch). Scroll is
 * read from a ScrollTrigger scrub (synced to Lenis) and fed to a shader that
 * morphs `aFrom → aTo` with a mid-transition dispersion burst. Blue → white
 * additive glow. Degrades to formed static icons for reduced-motion / no-WebGL2.
 */

export type DustPillar = {
  key: string;
  title: string;
  body: string;
  points: string[];
  Icon: ComponentType<{ size?: number; strokeWidth?: number; "aria-hidden"?: boolean }>;
};

const ACCENT = "#3b82f6";
const COLOR_A = new THREE.Color("#2f6bff"); // electric blue (settled)
const COLOR_B = new THREE.Color("#eaf1ff"); // near-white (dispersed / hot)

function useIsMobile() {
  const [mobile, setMobile] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(max-width: 768px)");
    const on = () => setMobile(q.matches);
    on();
    q.addEventListener("change", on);
    return () => q.removeEventListener("change", on);
  }, []);
  return mobile;
}

function supportsWebGL2() {
  try {
    const c = document.createElement("canvas");
    return !!c.getContext("webgl2");
  } catch {
    return false;
  }
}

/**
 * Rasterize a lucide SVG string and sample `count` points from its stroke, as
 * world-space positions on a thin Z slab. All icons share the same point count,
 * so point i can morph continuously from one icon to the next.
 */
function sampleSvg(
  svg: string,
  count: number,
  size = 240,
  strokeWidth = 2,
  worldSize = 3.4,
): Promise<Float32Array> {
  return new Promise((resolve) => {
    // Replace (not add) stroke so the SVG stays valid XML — a duplicate
    // `stroke` attribute makes the image fail to load when parsed strictly.
    const s = svg
      .replace(/stroke="currentColor"/g, 'stroke="#000"')
      .replace(/stroke-width="[^"]*"/g, `stroke-width="${strokeWidth}"`);
    const url = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(s);
    const img = new Image();
    img.onload = () => {
      const cv = document.createElement("canvas");
      cv.width = cv.height = size;
      const ctx = cv.getContext("2d", { willReadFrequently: true });
      if (!ctx) return resolve(new Float32Array(count * 3));
      ctx.clearRect(0, 0, size, size);
      ctx.drawImage(img, 0, 0, size, size);
      const data = ctx.getImageData(0, 0, size, size).data;
      const pts: number[] = [];
      for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
          if (data[(y * size + x) * 4 + 3] > 40) pts.push(x, y);
        }
      }
      const n = pts.length / 2;
      const out = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        let px: number, py: number;
        if (n > 0) {
          const j = (Math.random() * n) | 0;
          px = pts[j * 2];
          py = pts[j * 2 + 1];
        } else {
          px = size / 2;
          py = size / 2;
        }
        out[i * 3] = ((px + Math.random()) / size - 0.5) * worldSize;
        out[i * 3 + 1] = -((py + Math.random()) / size - 0.5) * worldSize;
        out[i * 3 + 2] = (Math.random() - 0.5) * 0.22;
      }
      resolve(out);
    };
    img.onerror = () => resolve(new Float32Array(count * 3));
    img.src = url;
  });
}

const VERT = /* glsl */ `
  uniform float uBlend;
  uniform float uDisp;
  uniform float uSize;
  uniform float uPR;
  uniform float uTime;
  attribute vec3 aFrom;
  attribute vec3 aTo;
  attribute vec3 aRand;
  attribute float aSeed;
  varying float vHot;
  void main() {
    vec3 p = mix(aFrom, aTo, uBlend);
    float amp = uDisp * (0.5 + 1.1 * aSeed);
    // Compress horizontal spread so the burst stays columnar and never drifts
    // into the copy column; keep full vertical / depth travel.
    p += vec3(aRand.x * 0.6, aRand.y, aRand.z) * amp;
    // gentle idle breathing so the settled cloud never looks frozen
    p += 0.015 * sin(uTime * 0.7 + aSeed * 6.2831) * aRand;
    vHot = clamp(uDisp * 1.6, 0.0, 1.0);
    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;
    // base pixel size (in CSS px) with perspective attenuation; 5.0 ≈ nominal
    // camera distance, uPR lifts it into framebuffer pixels.
    gl_PointSize = uSize * uPR * (5.0 / -mv.z);
  }
`;

const FRAG = /* glsl */ `
  precision mediump float;
  uniform vec3 uColorA;
  uniform vec3 uColorB;
  varying float vHot;
  void main() {
    vec2 c = gl_PointCoord - 0.5;
    float r = dot(c, c);
    if (r > 0.25) discard;
    float a = smoothstep(0.25, 0.0, r);
    vec3 col = mix(uColorA, uColorB, vHot);
    gl_FragColor = vec4(col, a);
  }
`;

type Progress = { value: number };

function Cloud({
  targets,
  count,
  isMobile,
  progress,
  scrimRef,
}: {
  targets: Float32Array[];
  count: number;
  isMobile: boolean;
  progress: Progress;
  scrimRef: RefObject<HTMLDivElement | null>;
}) {
  const pointsRef = useRef<THREE.Points>(null);
  const matRef = useRef<THREE.ShaderMaterial>(null);
  const lastSeg = useRef(-1);
  const { gl, pointer } = useThree();

  const geometry = useMemo(() => {
    const g = new THREE.BufferGeometry();
    const from = new Float32Array(targets[0]);
    const to = new Float32Array(targets[Math.min(1, targets.length - 1)]);
    const rand = new Float32Array(count * 3);
    const seed = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      // random direction, length biased outward for the explosion look
      let x = Math.random() * 2 - 1;
      let y = Math.random() * 2 - 1;
      let z = Math.random() * 2 - 1;
      const l = Math.hypot(x, y, z) || 1;
      const mag = 0.35 + Math.random() * 0.9;
      x = (x / l) * mag;
      y = (y / l) * mag;
      z = (z / l) * mag * 0.6;
      rand[i * 3] = x;
      rand[i * 3 + 1] = y;
      rand[i * 3 + 2] = z;
      seed[i] = Math.random();
    }
    g.setAttribute("position", new THREE.BufferAttribute(new Float32Array(from), 3));
    g.setAttribute("aFrom", new THREE.BufferAttribute(from, 3));
    g.setAttribute("aTo", new THREE.BufferAttribute(to, 3));
    g.setAttribute("aRand", new THREE.BufferAttribute(rand, 3));
    g.setAttribute("aSeed", new THREE.BufferAttribute(seed, 1));
    return g;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targets, count]);

  const uniforms = useMemo(
    () => ({
      uBlend: { value: 0 },
      uDisp: { value: 0 },
      uSize: { value: isMobile ? 2.4 : 3.0 },
      uPR: { value: 1 },
      uTime: { value: 0 },
      uColorA: { value: COLOR_A.clone() },
      uColorB: { value: COLOR_B.clone() },
    }),
    [isMobile],
  );

  useEffect(() => {
    uniforms.uPR.value = Math.min(gl.getPixelRatio(), 2);
  }, [gl, uniforms]);

  useEffect(() => () => geometry.dispose(), [geometry]);

  const DISP = isMobile ? 1.0 : 1.35;
  const HOLD = 0.3;
  const SPIN_TURNS = 1; // full Y revolutions per pillar-to-pillar scroll

  useFrame((_, delta) => {
    const mat = matRef.current;
    const pts = pointsRef.current;
    if (!mat || !pts) return;
    const SEG = Math.max(1, targets.length - 1);
    const t = THREE.MathUtils.clamp(progress.value, 0, 1) * SEG;
    let seg = Math.floor(t);
    if (seg > SEG - 1) seg = SEG - 1;
    if (seg < 0) seg = 0;
    const local = t - seg;

    let blend: number;
    let bell = 0;
    if (local < HOLD) {
      blend = 0;
    } else if (local > 1 - HOLD) {
      blend = 1;
    } else {
      const u = (local - HOLD) / (1 - 2 * HOLD);
      blend = u * u * (3 - 2 * u);
      bell = Math.sin(Math.PI * u);
    }

    if (seg !== lastSeg.current) {
      const from = geometry.getAttribute("aFrom") as THREE.BufferAttribute;
      const to = geometry.getAttribute("aTo") as THREE.BufferAttribute;
      (from.array as Float32Array).set(targets[seg]);
      (to.array as Float32Array).set(targets[seg + 1]);
      from.needsUpdate = true;
      to.needsUpdate = true;
      lastSeg.current = seg;
    }

    mat.uniforms.uBlend.value = blend;
    mat.uniforms.uDisp.value = bell * DISP;
    mat.uniforms.uTime.value += delta;

    // Reactive scrim: strengthen the copy's backing exactly when the dust
    // bursts (and spreads toward the text), fade it back once settled.
    if (scrimRef.current) {
      scrimRef.current.style.opacity = (0.55 + bell * 0.45).toFixed(3);
    }

    // Scroll-driven rotation tied to the MORPH progress (seg + eased blend), not
    // raw scroll: the icon holds dead-front and still while it's being read, and
    // turns exactly one full revolution during the dust transition to the next
    // pillar. Smoothed for a little inertia. Subtle pointer parallax on X.
    const targetRotY = (seg + blend) * Math.PI * 2 * SPIN_TURNS;
    pts.rotation.y += (targetRotY - pts.rotation.y) * Math.min(1, delta * 5);
    const targetRotX = isMobile ? 0 : pointer.y * 0.12;
    pts.rotation.x += (targetRotX - pts.rotation.x) * 0.05;
  });

  return (
    <points ref={pointsRef} geometry={geometry} frustumCulled={false}>
      <shaderMaterial
        ref={matRef}
        uniforms={uniforms}
        vertexShader={VERT}
        fragmentShader={FRAG}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

function FallbackPillars({ pillars }: { pillars: DustPillar[] }) {
  // Reduced-motion / no-WebGL2: formed icons, crossfaded as you scroll.
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    const els = refs.current.filter(Boolean) as HTMLDivElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            const i = Number((e.target as HTMLElement).dataset.index);
            if (!Number.isNaN(i)) setActive(i);
          }
        }
      },
      { rootMargin: "-50% 0px -50% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const Active = pillars[active].Icon;
  return (
    <section className="relative">
      <div className="pointer-events-none sticky top-0 flex h-[100svh] items-center justify-center overflow-hidden">
        <Active aria-hidden size={180} strokeWidth={1.1} />
      </div>
      <div className="relative z-10 -mt-[100svh]">
        {pillars.map((p, i) => (
          <div
            key={p.key}
            data-index={i}
            ref={(el) => {
              refs.current[i] = el;
            }}
            className="flex h-[100svh] items-end pb-24 md:items-center md:pb-0"
          >
            <div className="mx-auto w-full max-w-5xl px-6 md:px-10">
              <PillarCopy p={p} index={i} total={pillars.length} dimmed={i !== active} />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function PillarCopy({
  p,
  index,
  total,
  dimmed,
}: {
  p: DustPillar;
  index: number;
  total: number;
  dimmed?: boolean;
}) {
  return (
    <div
      className={`max-w-md transition-opacity duration-500 ${dimmed ? "opacity-40" : "opacity-100"}`}
    >
      <div className="mb-5 flex items-center gap-4">
        <span className="font-mono text-sm tabular-nums" style={{ color: ACCENT }}>
          {String(index + 1).padStart(2, "0")}
          <span className="text-neutral-600"> / {String(total).padStart(2, "0")}</span>
        </span>
        <span
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border"
          style={{ borderColor: `${ACCENT}55`, backgroundColor: `${ACCENT}14`, color: ACCENT }}
        >
          <p.Icon size={20} strokeWidth={1.75} aria-hidden />
        </span>
      </div>
      <h3 className="mb-3 text-3xl font-semibold tracking-tight text-text sm:text-4xl">
        {p.title}
      </h3>
      <p className="mb-6 text-muted">{p.body}</p>
      <ul className="space-y-2">
        {p.points.map((pt) => (
          <li key={pt} className="flex items-center gap-3 text-sm text-muted">
            <span
              aria-hidden
              className="h-1.5 w-1.5 flex-none rounded-full"
              style={{ backgroundColor: ACCENT }}
            />
            {pt}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function DustPillars3D({
  pillars,
  eyebrow,
  heading,
}: {
  pillars: DustPillar[];
  eyebrow?: string;
  heading?: string;
}) {
  const isMobile = useIsMobile();
  const reduced = useReducedMotion();
  const [webgl2, setWebgl2] = useState<boolean | null>(null);
  const [targets, setTargets] = useState<Float32Array[] | null>(null);
  const [active, setActive] = useState(0);
  const [inView, setInView] = useState(true);
  const [dprMax, setDprMax] = useState(2);

  const sectionRef = useRef<HTMLDivElement>(null);
  const iconHolderRef = useRef<HTMLDivElement>(null);
  const scrimRef = useRef<HTMLDivElement>(null);
  const progress = useRef<Progress>({ value: 0 });

  const count = isMobile ? 6000 : 12000;

  useEffect(() => setWebgl2(supportsWebGL2()), []);

  // Build point targets from the real lucide SVGs once mounted.
  useEffect(() => {
    if (reduced || webgl2 === false) return;
    const holder = iconHolderRef.current;
    if (!holder) return;
    const svgs = Array.from(holder.querySelectorAll("svg")).map((n) => n.outerHTML);
    if (!svgs.length) return;
    let cancelled = false;
    Promise.all(svgs.map((s) => sampleSvg(s, count))).then((res) => {
      if (!cancelled) setTargets(res);
    });
    return () => {
      cancelled = true;
    };
  }, [count, reduced, webgl2]);

  // Scroll progress → morph driver + active-pillar text.
  useEffect(() => {
    if (reduced || webgl2 === false) return;
    const el = sectionRef.current;
    if (!el) return;
    const SEG = Math.max(1, pillars.length - 1);
    const st = ScrollTrigger.create({
      trigger: el,
      start: "top top",
      end: "bottom bottom",
      scrub: true,
      onUpdate: (self) => {
        progress.current.value = self.progress;
        const idx = Math.round(self.progress * SEG);
        setActive((prev) => (prev === idx ? prev : idx));
      },
    });
    return () => st.kill();
  }, [pillars.length, reduced, webgl2]);

  // Pause the render loop while the section is off-screen (saves GPU/battery).
  useEffect(() => {
    if (reduced || webgl2 === false) return;
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => setInView(e.isIntersecting),
      { rootMargin: "15% 0px 15% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced, webgl2]);

  const header = (eyebrow || heading) && (
    <div className="mx-auto mb-4 w-full max-w-5xl px-6 md:px-10">
      {eyebrow && (
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-faint">{eyebrow}</p>
      )}
      {heading && (
        <h2 className="mt-3 max-w-xl font-display text-3xl font-semibold tracking-tight text-text sm:text-4xl">
          {heading}
        </h2>
      )}
    </div>
  );

  // Hidden source icons — their real SVG markup seeds the point cloud.
  const iconSource = (
    <div ref={iconHolderRef} aria-hidden className="absolute h-0 w-0 overflow-hidden opacity-0">
      {pillars.map((p, i) => (
        <p.Icon key={i} size={24} strokeWidth={2} />
      ))}
    </div>
  );

  if (reduced || webgl2 === false) {
    return (
      <div className="relative py-16">
        {iconSource}
        {header}
        <FallbackPillars pillars={pillars} />
      </div>
    );
  }

  const Active = pillars[active]?.Icon;

  return (
    <div className="relative py-16">
      {iconSource}
      {header}
      <section ref={sectionRef} style={{ height: `${pillars.length * 92}vh` }} className="relative">
        {/* Pinned stage: the cloud sits behind, the copy reads in front. */}
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div className="absolute inset-x-0 top-[6%] h-[48%] md:inset-y-0 md:right-0 md:left-[42%] md:h-full">
            {targets ? (
              <Canvas
                frameloop={inView ? "always" : "never"}
                dpr={[1, Math.min(dprMax, isMobile ? 1.5 : 2)]}
                camera={{ position: [0, 0, 5], fov: 50 }}
                gl={{ antialias: false, alpha: true, powerPreference: "high-performance" }}
                style={{ pointerEvents: "none" }}
              >
                <PerformanceMonitor
                  onDecline={() => setDprMax(1)}
                  flipflops={3}
                  onFallback={() => setDprMax(1)}
                />
                <Cloud
                  targets={targets}
                  count={count}
                  isMobile={isMobile}
                  progress={progress.current}
                  scrimRef={scrimRef}
                />
              </Canvas>
            ) : null}
          </div>

          {/* Scrims keep the copy legible over the glow. The horizontal one is
              reactive: Cloud raises its opacity during the dispersion burst. */}
          <div
            ref={scrimRef}
            style={{ opacity: 0.6 }}
            className="absolute inset-0 bg-gradient-to-r from-bg via-bg/40 to-transparent md:to-bg/0"
          />
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-bg via-bg/70 to-transparent md:hidden" />

          {/* Active pillar copy, crossfaded in place. */}
          <div className="absolute inset-0 flex items-end pb-24 md:items-center md:pb-0">
            <div className="mx-auto w-full max-w-5xl px-6 md:px-10">
              <div key={active} className="dust-copy-in max-w-md">
                {pillars[active] && (
                  <PillarCopy p={pillars[active]} index={active} total={pillars.length} />
                )}
              </div>
            </div>
          </div>

          {/* Progress rail */}
          <div className="pointer-events-none absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-3 md:flex">
            {pillars.map((p, i) => (
              <span
                key={p.key}
                aria-hidden
                className="h-2.5 w-2.5 rounded-full border transition-all"
                style={
                  i === active
                    ? { backgroundColor: ACCENT, borderColor: ACCENT, transform: "scale(1.25)" }
                    : { backgroundColor: "transparent", borderColor: "#404040" }
                }
              />
            ))}
          </div>

          {Active && (
            <span className="sr-only" role="status">
              {pillars[active].title}
            </span>
          )}
        </div>
      </section>

      <style jsx global>{`
        @keyframes dustCopyIn {
          from {
            opacity: 0;
            transform: translateY(14px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .dust-copy-in {
          animation: dustCopyIn 0.55s cubic-bezier(0.22, 1, 0.36, 1);
        }
        @media (prefers-reduced-motion: reduce) {
          .dust-copy-in {
            animation: none;
          }
        }
      `}</style>
    </div>
  );
}

export default DustPillars3D;
