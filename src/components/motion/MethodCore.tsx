"use client";

/**
 * /ingenieria first screen: "Cómo trabajo con IA" as an object. A ceramic core
 * of three slabs with the brand's piedra angular on its cap; hovering (or
 * tapping) opens it into five plates, one per layer of the method, each with a
 * card. Adapted from the "Syntra" hero on 21st.dev (geometry, plates, orbits),
 * reworked for the Grana identity: grana in place of orange, the site's fonts
 * and tokens, Spanish/English copy, only tools Gabriel really uses, no invented
 * metrics, no navbar of its own.
 */

import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import type {
  CSSProperties,
  MouseEvent,
  PointerEvent as ReactPointerEvent,
  ReactElement,
  ReactNode,
  SVGProps,
} from "react";
import {
  LazyMotion,
  animate,
  domAnimation,
  m,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from "motion/react";
import type { MotionValue } from "motion/react";
import { Compass, Ear, MousePointer2, Rocket, ShieldCheck } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Lang } from "@/content/types";
import { useMotionPaused } from "@/lib/motionPause";

// ───── Colours (the Grana palette) ─────
const GRANA = "#C51B32";
const GRANA_LIGHT = "#E0566A";
const GRANA_PALE = "#F0A3AD";
const NAVY = "#182544";

// ───── Isometric geometry ─────
const ISO_X = 0.866;
const ISO_Y = 0.5;
const CX = 500;
const CY = 500;
const RING_FLATTEN = 0.57;
const RING_RX = [400, 530] as const;

type SlabType = { half: number; radius: number; top: number; depth: number };

const BASE: SlabType = { half: 168, radius: 40, top: 475, depth: 34 };
const SEAM_GAP = 9;
const MID: SlabType = {
  half: 151,
  radius: 36,
  top: BASE.top - SEAM_GAP - 28,
  depth: 28,
};
const CAP: SlabType = { half: 101, radius: 28, top: MID.top - 14, depth: 14 };

type Point = [number, number];

// Server and browser can disagree in the last float digit (hydration mismatch).
const round = (n: number) => Math.round(n * 100) / 100;

const project = (x: number, y: number, cx = CX, cy = CY): Point => [
  cx + (x - y) * ISO_X,
  cy + (x + y) * ISO_Y,
];

const footprint = (half: number, radius: number, steps = 14): Point[] => {
  const r = Math.min(radius, half);
  const c = half - r;
  const corners: [number, number, number][] = [
    [c, c, 0],
    [-c, c, 90],
    [-c, -c, 180],
    [c, -c, 270],
  ];
  const pts: Point[] = [];
  for (const [ox, oy, start] of corners) {
    for (let i = 0; i <= steps; i++) {
      const a = ((start + (90 * i) / steps) * Math.PI) / 180;
      pts.push([ox + r * Math.cos(a), oy + r * Math.sin(a)]);
    }
  }
  return pts;
};

const toPath = (pts: Point[]) =>
  `M${pts.map(([x, y]) => `${x.toFixed(2)} ${y.toFixed(2)}`).join("L")}Z`;

const topPath = (slab: SlabType, inset = 0, cx = CX, dy = 0) => {
  const half = slab.half - inset;
  const radius = Math.max(slab.radius - inset, 1);
  return toPath(
    footprint(half, radius).map(([x, y]) => project(x, y, cx, slab.top + dy)),
  );
};

const hull = (points: Point[]): Point[] => {
  const pts = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  const cross = (o: Point, a: Point, b: Point) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const build = (list: Point[]) => {
    const out: Point[] = [];
    for (const p of list) {
      while (
        out.length >= 2 &&
        cross(out[out.length - 2], out[out.length - 1], p) <= 0
      )
        out.pop();
      out.push(p);
    }
    out.pop();
    return out;
  };
  return [...build(pts), ...build([...pts].reverse())];
};

const bodyPath = (slab: SlabType, inset = 0) => {
  const half = slab.half - inset;
  const radius = Math.max(slab.radius - inset, 1);
  const outline = footprint(half, radius);
  const upper = outline.map(([x, y]) => project(x, y, CX, slab.top));
  const lower = outline.map(([x, y]) =>
    project(x, y, CX, slab.top + slab.depth),
  );
  return toPath(hull([...upper, ...lower]));
};

const facePoint = (
  slab: SlabType,
  side: "left" | "right",
  u: number,
  v: number,
): Point => {
  const { half, top, depth } = slab;
  if (side === "left") {
    const [x, y] = project(-half + 2 * half * u, half, CX, top);
    return [x, y + depth * v];
  }
  const [x, y] = project(half, half - 2 * half * u, CX, top);
  return [x, y + depth * v];
};

const FACE_MATRIX = {
  left: `${ISO_X} ${ISO_Y} 0 1`,
  right: `${ISO_X} ${-ISO_Y} 0 1`,
  top: `${ISO_X} ${ISO_Y} ${-ISO_X} ${ISO_Y}`,
};

const ringPoint = (rx: number, angleDeg: number): Point => {
  const a = (angleDeg * Math.PI) / 180;
  return [
    round(CX + rx * Math.cos(a)),
    round(CY + rx * RING_FLATTEN * Math.sin(a)),
  ];
};

const ringPath = (rx: number) => {
  const ry = rx * RING_FLATTEN;
  return `M${CX + rx} ${CY}A${rx} ${ry} 0 1 1 ${CX - rx} ${CY}A${rx} ${ry} 0 1 1 ${CX + rx} ${CY}Z`;
};

// ───── The brand mark, centred on 0,0 at about 54 units wide (the piedra angular) ─────
const MARK_STONE = "M128 57.28L165.44 94.72L128 132.16L90.56 94.72Z";
const MARK_WALLS = [
  "M80.16 105.12L117.6 142.56L61.44 198.72L24 161.28Z",
  "M175.84 105.12L138.4 142.56L194.56 198.72L232 161.28Z",
];
// rotate(-45) turns the plane so the roof reads upright once projected onto the isometric cap.
const MARK_FIT = "rotate(-45) scale(0.27) translate(-128 -128)";

const Mark = ({ stone, walls }: { stone: string; walls: string }) => (
  <g transform={MARK_FIT}>
    {MARK_WALLS.map((d) => (
      <path key={d} d={d} fill={walls} />
    ))}
    <path d={MARK_STONE} fill={stone} />
  </g>
);

// ───── Slab parts ─────
type FaceProps = {
  slab: SlabType;
  side: "left" | "right";
  u: number;
  v: number;
};

const FaceMark = ({
  slab,
  side,
  u,
  v,
  w,
  h,
  fill,
  glow,
}: FaceProps & { w: number; h: number; fill: string; glow?: boolean }) => {
  const [x, y] = facePoint(slab, side, u, v);
  return (
    <g
      transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) matrix(${FACE_MATRIX[side]} 0 0)`}
    >
      {glow && (
        <rect
          x={-w / 2 - 2}
          y={-h / 2 - 3}
          width={w + 4}
          height={h + 6}
          rx={h}
          fill={fill}
          filter="url(#mc-blur-sm)"
          opacity="0.75"
        />
      )}
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={fill} />
    </g>
  );
};

const PanelLine = ({
  slab,
  side,
  v,
  from = 0.14,
  to = 0.86,
}: {
  slab: SlabType;
  side: "left" | "right";
  v: number;
  from?: number;
  to?: number;
}) => {
  const [x1, y1] = facePoint(slab, side, from, v);
  const [x2, y2] = facePoint(slab, side, to, v);
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      stroke="#A7A298"
      strokeWidth="0.9"
      opacity="0.55"
    />
  );
};

const Fastener = ({ slab, x, y }: { slab: SlabType; x: number; y: number }) => {
  const [px, py] = project(x, y, CX, slab.top);
  return (
    <g
      transform={`translate(${px.toFixed(2)} ${py.toFixed(2)}) matrix(${FACE_MATRIX.top} 0 0)`}
    >
      <circle r="6.5" fill="url(#mc-hole)" stroke="#C9C5BB" strokeWidth="1" />
    </g>
  );
};

const SlabBody = ({ slab }: { slab: SlabType }) => (
  <g>
    <path d={bodyPath(slab)} fill="url(#mc-side)" />
    <path d={bodyPath(slab)} fill="url(#mc-side-shade)" />
    <path
      d={bodyPath(slab)}
      fill="none"
      stroke="#CFCBC1"
      strokeWidth="1"
      opacity="0.85"
    />
  </g>
);

const SlabTop = ({ slab, groove }: { slab: SlabType; groove?: number }) => (
  <g>
    <path
      d={topPath(slab)}
      fill="url(#mc-bevel)"
      stroke="#D9D6D0"
      strokeWidth="1"
    />
    <path
      d={topPath(slab, 4.5)}
      fill="url(#mc-top)"
      stroke="#fff"
      strokeWidth="1"
    />
    {groove !== undefined && (
      <path
        d={topPath(slab, groove)}
        fill="none"
        stroke="#DAD6CE"
        strokeWidth="1.2"
      />
    )}
  </g>
);

// The mark as a small solid standing on the cap: a stepped extrusion, darker where it meets the plate.
const STONE_SIDE = ["#6E0F1C", "#7E1121", "#8E1425", "#9E1629", "#AE182D"];
const WALL_SIDE = ["#0A1124", "#0E162C", "#111B33", "#141F3A", "#16223F"];
const MARK_SCALE = 1.42;

const CoreMark = ({ x, y }: { x: number; y: number }) => {
  const plane = (lift: number) =>
    `translate(${x} ${y - lift}) matrix(${FACE_MATRIX.top} 0 0) scale(${MARK_SCALE})`;
  const top = STONE_SIDE.length;
  return (
    <g>
      <g
        transform={`${plane(0)} translate(2.4 2.4)`}
        opacity="0.22"
        filter="url(#mc-blur-sm)"
      >
        <Mark stone="#6E6556" walls="#6E6556" />
      </g>
      {STONE_SIDE.map((stone, k) => (
        <g key={stone} transform={plane(k)}>
          <Mark stone={stone} walls={WALL_SIDE[k]} />
        </g>
      ))}
      <g transform={plane(top)}>
        <Mark stone="url(#mc-mark-stone)" walls="url(#mc-mark-walls)" />
      </g>
    </g>
  );
};

const CoreDefs = () => (
  <defs>
    <linearGradient id="mc-side" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor="#F3F1EB" />
      <stop offset="0.46" stopColor="#E9E6DF" />
      <stop offset="0.5" stopColor="#DAD6CD" />
      <stop offset="1" stopColor="#E3DFD7" />
    </linearGradient>
    <linearGradient id="mc-side-shade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.45" stopColor="#7C7566" stopOpacity="0" />
      <stop offset="1" stopColor="#7C7566" stopOpacity="0.16" />
    </linearGradient>
    <linearGradient id="mc-bevel" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="1" stopColor="#E6E2DA" />
    </linearGradient>
    <linearGradient id="mc-top" x1="0.1" y1="0" x2="0.9" y2="1">
      <stop offset="0" stopColor="#FFFFFF" />
      <stop offset="1" stopColor="#F2EFE9" />
    </linearGradient>
    <linearGradient id="mc-inlay" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#EFEBE4" />
      <stop offset="1" stopColor="#FFFFFF" />
    </linearGradient>
    <linearGradient id="mc-seam" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stopColor={GRANA_PALE} />
      <stop offset="0.5" stopColor={GRANA} />
      <stop offset="1" stopColor={GRANA_LIGHT} />
    </linearGradient>
    <linearGradient id="mc-slot" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#5F5A52" />
      <stop offset="1" stopColor="#8E897F" />
    </linearGradient>
    <linearGradient id="mc-mark-stone" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor={GRANA_LIGHT} />
      <stop offset="1" stopColor={GRANA} />
    </linearGradient>
    <linearGradient id="mc-mark-walls" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stopColor="#2A3A63" />
      <stop offset="1" stopColor={NAVY} />
    </linearGradient>
    <radialGradient id="mc-hole" cx="0.5" cy="0.4" r="0.7">
      <stop offset="0" stopColor="#D9D5CC" />
      <stop offset="1" stopColor="#F3F1EB" />
    </radialGradient>
    <filter id="mc-blur-sm" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="3.5" />
    </filter>
    <filter id="mc-blur-glow" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="9" />
    </filter>
    <filter id="mc-blur-spill" x="-40%" y="-40%" width="180%" height="180%">
      <feGaussianBlur stdDeviation="18" />
    </filter>
  </defs>
);

// ───── The core at rest ─────
const CoreObject = (props: SVGProps<SVGSVGElement>) => {
  const seam: SlabType = {
    half: MID.half - 2,
    radius: MID.radius - 2,
    top: MID.top + MID.depth - 1,
    depth: SEAM_GAP + 1,
  };
  const spillDy = BASE.top - MID.top;
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
      <CoreDefs />
      <SlabBody slab={BASE} />
      <SlabTop slab={BASE} groove={10} />
      <PanelLine slab={BASE} side="left" v={0.3} />
      <PanelLine slab={BASE} side="right" v={0.3} />
      <FaceMark
        slab={BASE}
        side="right"
        u={0.5}
        v={0.62}
        w={4.5}
        h={4.5}
        fill="url(#mc-slot)"
      />
      <FaceMark
        slab={BASE}
        side="right"
        u={0.58}
        v={0.62}
        w={4.5}
        h={4.5}
        fill="url(#mc-slot)"
      />
      <FaceMark
        slab={BASE}
        side="right"
        u={0.66}
        v={0.62}
        w={4.5}
        h={4.5}
        fill="url(#mc-slot)"
      />
      <FaceMark
        slab={BASE}
        side="left"
        u={0.32}
        v={0.62}
        w={4.5}
        h={4.5}
        fill="url(#mc-slot)"
      />
      <FaceMark
        slab={BASE}
        side="left"
        u={0.4}
        v={0.62}
        w={4.5}
        h={4.5}
        fill="url(#mc-slot)"
      />
      <g className="mc-seam-pulse">
        <path
          d={topPath(MID, 4, CX, spillDy)}
          fill={GRANA}
          opacity="0.2"
          filter="url(#mc-blur-spill)"
        />
        <path
          d={bodyPath(seam)}
          fill={GRANA}
          opacity="0.5"
          filter="url(#mc-blur-glow)"
        />
      </g>
      <path d={bodyPath(seam)} fill="url(#mc-seam)" />
      <SlabBody slab={MID} />
      <SlabTop slab={MID} groove={11} />
      <PanelLine slab={MID} side="left" v={0.78} />
      <PanelLine slab={MID} side="right" v={0.78} />
      <FaceMark
        slab={MID}
        side="left"
        u={0.62}
        v={0.42}
        w={34}
        h={7.5}
        fill="url(#mc-slot)"
      />
      <FaceMark
        slab={MID}
        side="left"
        u={0.34}
        v={0.42}
        w={5}
        h={5}
        fill="url(#mc-slot)"
      />
      <FaceMark
        slab={MID}
        side="left"
        u={0.42}
        v={0.42}
        w={5}
        h={5}
        fill="url(#mc-slot)"
      />
      <FaceMark
        slab={MID}
        side="right"
        u={0.44}
        v={0.42}
        w={5}
        h={5}
        fill="url(#mc-slot)"
      />
      <FaceMark
        slab={MID}
        side="right"
        u={0.52}
        v={0.42}
        w={5}
        h={5}
        fill="url(#mc-slot)"
      />
      <FaceMark
        slab={MID}
        side="right"
        u={0.68}
        v={0.42}
        w={22}
        h={4.5}
        fill="url(#mc-slot)"
      />
      <g className="mc-seam-pulse">
        <FaceMark
          slab={MID}
          side="left"
          u={0.2}
          v={0.42}
          w={7}
          h={2.6}
          fill={GRANA}
          glow
        />
      </g>
      <Fastener slab={MID} x={0} y={-MID.half + 28} />
      <Fastener slab={MID} x={-MID.half + 28} y={0} />
      <Fastener slab={MID} x={MID.half - 28} y={0} />
      <Fastener slab={MID} x={0} y={MID.half - 28} />
      <SlabBody slab={CAP} />
      <SlabTop slab={CAP} />
      <path
        d={topPath(CAP, 19)}
        fill="url(#mc-inlay)"
        stroke="#DDD9D1"
        strokeWidth="1.2"
      />
      <path
        d={topPath(CAP, 20.5)}
        fill="none"
        stroke="#fff"
        strokeWidth="1"
        opacity="0.9"
      />
      <CoreMark x={CX} y={CAP.top} />
    </svg>
  );
};

const CoreShadow = (props: SVGProps<SVGSVGElement>) => {
  const floor = { ...BASE, top: BASE.top + BASE.depth + 30 };
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
      <defs>
        <filter id="mc-blur-lg" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="26" />
        </filter>
        <filter id="mc-blur-md" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="9" />
        </filter>
      </defs>
      <path
        d={topPath(floor, -14)}
        fill="#8A8377"
        opacity="0.2"
        filter="url(#mc-blur-lg)"
      />
      <path
        d={topPath(floor, 6)}
        fill="#5D574D"
        opacity="0.22"
        filter="url(#mc-blur-md)"
      />
    </svg>
  );
};

// ───── Config ─────
const EASE = [0.22, 1, 0.36, 1] as const;

const MOTION = {
  floatDistance: 10,
  floatSeconds: 6.5,
  tiltDegrees: 3.5,
  ringParallax: 12,
  orbitSeconds: [70, 95],
  orbitOpenOpacity: 0.15,
};

const ARTBOARD = 1000;

type IconKey = "method" | "context" | "review" | "result";
type Stage = {
  title: string;
  items: string[];
  apps: string[];
  icon?: IconKey;
  side: "left" | "right";
  main?: boolean;
};

/** The method, bottom to top. Only tools Gabriel really uses; the AI layer is the main one, and he directs it. */
const STAGES: Record<Lang, Stage[]> = {
  es: [
    {
      title: "Cómo trabajo hoy",
      items: ["Identifico", "Decido", "Verifico"],
      apps: ["GitHub"],
      icon: "method",
      side: "right",
    },
    {
      title: "Tu contexto",
      items: ["Tu negocio", "Tu forma de trabajar", "Tus datos"],
      apps: [],
      icon: "context",
      side: "left",
    },
    {
      title: "IA como herramienta",
      items: ["Propone", "Implementa", "Acelera"],
      apps: ["Claude", "ChatGPT"],
      side: "right",
      main: true,
    },
    {
      title: "Revisión y seguridad",
      items: ["Snyk", "GitHub Advanced Security", "Pruebas"],
      apps: ["Snyk", "GitHub"],
      icon: "review",
      side: "left",
    },
    {
      title: "Resultado",
      items: ["Funciona", "Es seguro", "Te acompaño"],
      apps: [],
      icon: "result",
      side: "right",
    },
  ],
  en: [
    {
      title: "How I work today",
      items: ["I identify", "I decide", "I verify"],
      apps: ["GitHub"],
      icon: "method",
      side: "right",
    },
    {
      title: "Your context",
      items: ["Your business", "How you work", "Your data"],
      apps: [],
      icon: "context",
      side: "left",
    },
    {
      title: "AI as a tool",
      items: ["Proposes", "Implements", "Speeds up"],
      apps: ["Claude", "ChatGPT"],
      side: "right",
      main: true,
    },
    {
      title: "Review and security",
      items: ["Snyk", "GitHub Advanced Security", "Tests"],
      apps: ["Snyk", "GitHub"],
      icon: "review",
      side: "left",
    },
    {
      title: "Result",
      items: ["It works", "It's secure", "I stay with you"],
      apps: [],
      icon: "result",
      side: "right",
    },
  ],
};

const COPY = {
  es: {
    label: "Cómo trabajo con IA",
    mainTag: "La dirijo yo",
    hoverHint: "Pasa el mouse para ver cómo trabajo",
    tapHint: "Toca para ver cómo trabajo",
    open: "Mostrar las capas de cómo trabajo",
    worksWith: "Con",
  },
  en: {
    label: "How I work with AI",
    mainTag: "I direct it",
    hoverHint: "Hover to see how I work",
    tapHint: "Tap to see how I work",
    open: "Show the layers of how I work",
    worksWith: "With",
  },
} as const;

const EXPLODE = {
  spring: { stiffness: 105, damping: 25, mass: 1 },
  gap: 94,
  aiLift: 12,
  topPlateY: 230,
  stagger: 0.05,
  scales: [0.63, 0.62, 0.7, 1.07, 1.06],
};

const STAGE_CARDS = {
  left: { edge: -2, width: 31 },
  right: { edge: 0, width: 29 },
  restInset: 10,
  outward: 2,
  beadSeconds: 1.6,
};

// ───── Exploded layout ─────
const PLATE_SLABS: SlabType[] = [
  { ...BASE, top: BASE.top + 17, depth: 17 },
  { ...BASE, top: BASE.top, depth: 17 },
  MID,
  { ...CAP, top: CAP.top + 7, depth: 7 },
  { ...CAP, top: CAP.top, depth: 7 },
];
const AI_PLATE = 2;
const TARGET_TOPS = PLATE_SLABS.map(
  (_, i) =>
    EXPLODE.topPlateY +
    (PLATE_SLABS.length - 1 - i) * EXPLODE.gap -
    (i === AI_PLATE ? EXPLODE.aiLift : 0),
);
const TRAVEL = PLATE_SLABS.map((slab, i) => TARGET_TOPS[i] - slab.top);
const clamp = (v: number) => Math.min(1, Math.max(0, v));
const plateProgress = (i: number, p: number) => {
  const delay = Math.abs(i - AI_PLATE) * EXPLODE.stagger;
  return clamp((p - delay) / (1 - delay));
};
const plateY = (i: number, p: number) => TRAVEL[i] * plateProgress(i, p);
const plateScale = (i: number, p: number) =>
  1 + (EXPLODE.scales[i] - 1) * plateProgress(i, p);
const tipOffset = (i: number) => {
  const { half, radius } = PLATE_SLABS[i];
  return 0.866 * (2 * half - 0.586 * radius) * EXPLODE.scales[i];
};
const tipX = (i: number, side: "left" | "right") =>
  CX + (side === "right" ? 1 : -1) * tipOffset(i);
const cornerY = (i: number) => TARGET_TOPS[i] + PLATE_SLABS[i].depth / 2;

// ───── The core taken apart ─────
const SKIRT = [0, 4, 0, 10, 10];

const Plate = ({
  index,
  progress,
  children,
}: {
  index: number;
  progress: MotionValue<number>;
  children: ReactNode;
}) => {
  const y = useTransform(progress, (v) => plateY(index, v));
  const scale = useTransform(progress, (v) => plateScale(index, v));
  const apart = useTransform(progress, (v) => plateProgress(index, v));
  const shadow = useTransform(apart, (v) => v * 0.16);
  const slab = PLATE_SLABS[index];
  const skirt = SKIRT[index];
  return (
    <m.g style={{ y, scale }}>
      {index > 0 && (
        <m.path
          d={topPath(slab, -6, CX, slab.depth + 34)}
          fill="#6E6556"
          filter="url(#mc-blur-spill)"
          style={{ opacity: shadow }}
        />
      )}
      {skirt > 0 && (
        <m.g style={{ opacity: apart }}>
          <SlabBody
            slab={{ ...slab, top: slab.top + slab.depth - 1, depth: skirt + 1 }}
          />
        </m.g>
      )}
      {children}
    </m.g>
  );
};

const PlateNumber = ({
  slab,
  n,
  main = false,
}: {
  slab: SlabType;
  n: number;
  main?: boolean;
}) => {
  const k = slab.half * 0.56;
  const [x, y] = project(k, k, CX, slab.top);
  const plane = `matrix(${FACE_MATRIX.top} 0 0) rotate(-45)`;
  const text = {
    textAnchor: "middle" as const,
    dominantBaseline: "central" as const,
    fontSize: 25,
    fontWeight: 600,
    letterSpacing: 2.5,
  };
  return (
    <g transform={`translate(${x.toFixed(2)} ${y.toFixed(2)})`} aria-hidden>
      <text
        {...text}
        transform={`translate(0 0.9) ${plane}`}
        fill="#FFFFFF"
        opacity="0.95"
      >
        {String(n).padStart(2, "0")}
      </text>
      <text {...text} transform={plane} fill={main ? GRANA : "#CBC6BC"}>
        {String(n).padStart(2, "0")}
      </text>
    </g>
  );
};

const AiEmphasis = ({ progress }: { progress: MotionValue<number> }) => {
  const on = useTransform(progress, (v) => clamp((v - 0.5) / 0.4));
  const rim = useTransform(on, (v) => v * 0.9);
  const halo = useTransform(on, (v) => v * 0.55);
  const spill = useTransform(halo, (v) => v * 0.3);
  return (
    <g transform={`translate(${CX} ${MID.top}) matrix(${FACE_MATRIX.top} 0 0)`}>
      <m.circle
        r="86"
        fill={GRANA}
        filter="url(#mc-blur-spill)"
        style={{ opacity: spill }}
      />
      <m.circle
        r="56"
        fill="none"
        stroke={GRANA}
        strokeWidth="1.4"
        style={{ opacity: rim }}
      />
      <m.circle
        r="38"
        fill="none"
        stroke={GRANA}
        strokeWidth="1"
        strokeDasharray="3 6"
        style={{ opacity: halo }}
      />
      <m.circle r="9" fill={GRANA} style={{ opacity: rim }} />
    </g>
  );
};

const ExplodedCore = ({
  progress,
  ...props
}: SVGProps<SVGSVGElement> & { progress: MotionValue<number> }) => {
  const strongGlow = useTransform(
    progress,
    (v) => clamp((v - 0.4) / 0.5) * 0.5,
  );
  const seam = {
    half: MID.half - 2,
    radius: MID.radius - 2,
    top: MID.top + MID.depth - 1,
    depth: SEAM_GAP + 1,
  };
  const inlay = (slab: SlabType) => (
    <>
      <path
        d={topPath(slab, 19)}
        fill="url(#mc-inlay)"
        stroke="#DDD9D1"
        strokeWidth="1.2"
      />
      <path
        d={topPath(slab, 20.5)}
        fill="none"
        stroke="#fff"
        strokeWidth="1"
        opacity="0.9"
      />
    </>
  );
  return (
    <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
      <CoreDefs />
      <Plate index={0} progress={progress}>
        <SlabBody slab={PLATE_SLABS[0]} />
        <SlabTop slab={PLATE_SLABS[0]} groove={10} />
        <PlateNumber slab={PLATE_SLABS[0]} n={1} />
        <FaceMark
          slab={BASE}
          side="right"
          u={0.5}
          v={0.62}
          w={4.5}
          h={4.5}
          fill="url(#mc-slot)"
        />
        <FaceMark
          slab={BASE}
          side="right"
          u={0.58}
          v={0.62}
          w={4.5}
          h={4.5}
          fill="url(#mc-slot)"
        />
        <FaceMark
          slab={BASE}
          side="left"
          u={0.32}
          v={0.62}
          w={4.5}
          h={4.5}
          fill="url(#mc-slot)"
        />
      </Plate>
      <Plate index={1} progress={progress}>
        <SlabBody slab={PLATE_SLABS[1]} />
        <SlabTop slab={PLATE_SLABS[1]} groove={10} />
        <PlateNumber slab={PLATE_SLABS[1]} n={2} />
        <PanelLine slab={BASE} side="left" v={0.3} />
        <PanelLine slab={BASE} side="right" v={0.3} />
      </Plate>
      <Plate index={AI_PLATE} progress={progress}>
        <g className="mc-seam-pulse">
          <path
            d={topPath(MID, 4, CX, BASE.top - MID.top)}
            fill={GRANA}
            opacity="0.2"
            filter="url(#mc-blur-spill)"
          />
          <path
            d={bodyPath(seam)}
            fill={GRANA}
            opacity="0.5"
            filter="url(#mc-blur-glow)"
          />
        </g>
        <m.path
          d={bodyPath(seam)}
          fill={GRANA}
          filter="url(#mc-blur-glow)"
          style={{ opacity: strongGlow }}
        />
        <path d={bodyPath(seam)} fill="url(#mc-seam)" />
        <SlabBody slab={MID} />
        <SlabTop slab={MID} groove={11} />
        <PlateNumber slab={MID} n={3} main />
        <PanelLine slab={MID} side="left" v={0.78} />
        <PanelLine slab={MID} side="right" v={0.78} />
        <FaceMark
          slab={MID}
          side="left"
          u={0.62}
          v={0.42}
          w={34}
          h={7.5}
          fill="url(#mc-slot)"
        />
        <FaceMark
          slab={MID}
          side="right"
          u={0.68}
          v={0.42}
          w={22}
          h={4.5}
          fill="url(#mc-slot)"
        />
        <g className="mc-seam-pulse">
          <FaceMark
            slab={MID}
            side="left"
            u={0.2}
            v={0.42}
            w={7}
            h={2.6}
            fill={GRANA}
            glow
          />
        </g>
        <Fastener slab={MID} x={0} y={-MID.half + 28} />
        <Fastener slab={MID} x={-MID.half + 28} y={0} />
        <Fastener slab={MID} x={MID.half - 28} y={0} />
        <Fastener slab={MID} x={0} y={MID.half - 28} />
        <AiEmphasis progress={progress} />
      </Plate>
      <Plate index={3} progress={progress}>
        <SlabBody slab={PLATE_SLABS[3]} />
        <SlabTop slab={PLATE_SLABS[3]} />
        {inlay(PLATE_SLABS[3])}
        <PlateNumber slab={PLATE_SLABS[3]} n={4} />
      </Plate>
      <Plate index={4} progress={progress}>
        <SlabBody slab={PLATE_SLABS[4]} />
        <SlabTop slab={PLATE_SLABS[4]} />
        {inlay(CAP)}
        <CoreMark x={CX} y={CAP.top} />
      </Plate>
    </svg>
  );
};

// ───── Orbits and beads ─────
const Orbits = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 1000 1000" aria-hidden {...props}>
    <g fill="none" stroke="var(--color-border)" strokeWidth="1">
      <ellipse
        cx={CX}
        cy={CY}
        rx={RING_RX[0]}
        ry={RING_RX[0] * RING_FLATTEN}
        opacity="0.9"
      />
      <ellipse
        cx={CX}
        cy={CY}
        rx={RING_RX[1]}
        ry={RING_RX[1] * RING_FLATTEN}
        opacity="0.7"
      />
    </g>
  </svg>
);

type NodeType = { ring: 0 | 1; angle: number; size: number };
const BEADS: NodeType[] = [
  { ring: 0, angle: 20, size: 6.5 },
  { ring: 0, angle: 140, size: 5.5 },
  { ring: 0, angle: 260, size: 7 },
  { ring: 1, angle: 70, size: 6 },
  { ring: 1, angle: 190, size: 7 },
  { ring: 1, angle: 310, size: 5.5 },
];

/** Small grana stones riding the orbits (rhombi, like the logo's stone), drawn behind and in front of the core. */
const Beads = ({
  half,
  animate,
  paused = false,
  ...props
}: SVGProps<SVGSVGElement> & {
  half: "back" | "front";
  animate: boolean;
  paused?: boolean;
}) => {
  const ref = useRef<SVGSVGElement>(null);
  const clipId = `mc-clip-${half}`;
  useEffect(() => {
    const svg = ref.current;
    if (!svg) return;
    if (paused) svg.pauseAnimations();
    else svg.unpauseAnimations();
  }, [paused]);
  return (
    <svg ref={ref} viewBox="0 0 1000 1000" aria-hidden {...props}>
      <defs>
        <clipPath id={clipId}>
          {half === "back" ? (
            <rect x="-200" y="-200" width="1400" height={CY + 200} />
          ) : (
            <rect x="-200" y={CY} width="1400" height="700" />
          )}
        </clipPath>
      </defs>
      <g clipPath={`url(#${clipId})`}>
        {BEADS.map((node, i) => {
          const rx = RING_RX[node.ring];
          const [x, y] = ringPoint(rx, node.angle);
          const dur = MOTION.orbitSeconds[node.ring];
          const reverse = node.ring === 1;
          const start = node.angle / 360;
          const begin = -dur * (reverse ? 1 - start : start);
          const s = node.size;
          return (
            <g
              key={i}
              transform={
                animate
                  ? undefined
                  : `translate(${x.toFixed(1)} ${y.toFixed(1)})`
              }
            >
              <path
                d={`M0 ${-s}L${s} 0L0 ${s}L${-s} 0Z`}
                fill={i % 3 === 0 ? GRANA : NAVY}
                opacity="0.85"
              />
              {animate && (
                <animateMotion
                  dur={`${dur}s`}
                  begin={`${begin}s`}
                  repeatCount="indefinite"
                  path={ringPath(rx)}
                  {...(reverse && {
                    keyPoints: "1;0",
                    keyTimes: "0;1",
                    calcMode: "linear",
                  })}
                />
              )}
            </g>
          );
        })}
      </g>
    </svg>
  );
};

// ───── Tool marks (only what Gabriel uses) ─────
const GithubLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" aria-hidden {...props}>
    <path
      fill="currentColor"
      d="M12 .3a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2.2c-3.3.7-4-1.4-4-1.4-.6-1.4-1.4-1.8-1.4-1.8-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.8 1.3 3.5 1 .1-.8.4-1.3.7-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.7 1.7.3 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .3"
    />
  </svg>
);

const ClaudeLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 256 257" aria-hidden {...props}>
    <path
      fill="#d97757"
      d="m50.228 170.321l50.357-28.257l.843-2.463l-.843-1.361h-2.462l-8.426-.518l-28.775-.778l-24.952-1.037l-24.175-1.296l-6.092-1.297L0 125.796l.583-3.759l5.12-3.434l7.324.648l16.202 1.101l24.304 1.685l17.629 1.037l26.118 2.722h4.148l.583-1.685l-1.426-1.037l-1.101-1.037l-25.147-17.045l-27.22-18.017l-14.258-10.37l-7.713-5.25l-3.888-4.925l-1.685-10.758l7-7.713l9.397.649l2.398.648l9.527 7.323l20.35 15.75L94.817 91.9l3.889 3.24l1.555-1.102l.195-.777l-1.75-2.917l-14.453-26.118l-15.425-26.572l-6.87-11.018l-1.814-6.61c-.648-2.723-1.102-4.991-1.102-7.778l7.972-10.823L71.42 0l10.63 1.426l4.472 3.888l6.61 15.101l10.694 23.786l16.591 32.34l4.861 9.592l2.592 8.879l.973 2.722h1.685v-1.556l1.36-18.211l2.528-22.36l2.463-28.776l.843-8.1l4.018-9.722l7.971-5.25l6.222 2.981l5.12 7.324l-.713 4.73l-3.046 19.768l-5.962 30.98l-3.889 20.739h2.268l2.593-2.593l10.499-13.934l17.628-22.036l7.778-8.749l9.073-9.657l5.833-4.601h11.018l8.1 12.055l-3.628 12.443l-11.342 14.388l-9.398 12.184l-13.48 18.147l-8.426 14.518l.778 1.166l2.01-.194l30.46-6.481l16.462-2.982l19.637-3.37l8.88 4.148l.971 4.213l-3.5 8.62l-20.998 5.184l-24.628 4.926l-36.682 8.685l-.454.324l.519.648l16.526 1.555l7.065.389h17.304l32.21 2.398l8.426 5.574l5.055 6.805l-.843 5.184l-12.962 6.611l-17.498-4.148l-40.83-9.721l-14-3.5h-1.944v1.167l11.666 11.406l21.387 19.314l26.767 24.887l1.36 6.157l-3.434 4.86l-3.63-.518l-23.526-17.693l-9.073-7.972l-20.545-17.304h-1.36v1.814l4.73 6.935l25.017 37.59l1.296 11.536l-1.814 3.76l-6.481 2.268l-7.13-1.297l-14.647-20.544l-15.1-23.138l-12.185-20.739l-1.49.843l-7.194 77.448l-3.37 3.953l-7.778 2.981l-6.48-4.925l-3.436-7.972l3.435-15.749l4.148-20.544l3.37-16.333l3.046-20.285l1.815-6.74l-.13-.454l-1.49.194l-15.295 20.999l-23.267 31.433l-18.406 19.702l-4.407 1.75l-7.648-3.954l.713-7.064l4.277-6.286l25.47-32.405l15.36-20.092l9.917-11.6l-.065-1.686h-.583L44.07 198.125l-12.055 1.555l-5.185-4.86l.648-7.972l2.463-2.593l20.35-13.999z"
    />
  </svg>
);

const OpenaiLogo = (props: SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 256 260" aria-hidden {...props}>
    <path
      fill="currentColor"
      d="M239.184 106.203a64.72 64.72 0 0 0-5.576-53.103C219.452 28.459 191 15.784 163.213 21.74A65.586 65.586 0 0 0 52.096 45.22a64.72 64.72 0 0 0-43.23 31.36c-14.31 24.602-11.061 55.634 8.033 76.74a64.67 64.67 0 0 0 5.525 53.102c14.174 24.65 42.644 37.324 70.446 31.36a64.72 64.72 0 0 0 48.754 21.744c28.481.025 53.714-18.361 62.414-45.481a64.77 64.77 0 0 0 43.229-31.36c14.137-24.558 10.875-55.423-8.083-76.483m-97.56 136.338a48.4 48.4 0 0 1-31.105-11.255l1.535-.87l51.67-29.825a8.6 8.6 0 0 0 4.247-7.367v-72.85l21.845 12.636c.218.111.37.32.409.563v60.367c-.056 26.818-21.783 48.545-48.601 48.601M37.158 197.93a48.35 48.35 0 0 1-5.781-32.589l1.534.921l51.722 29.826a8.34 8.34 0 0 0 8.441 0l63.181-36.425v25.221a.87.87 0 0 1-.358.665l-52.335 30.184c-23.257 13.398-52.97 5.431-66.404-17.803M23.549 85.38a48.5 48.5 0 0 1 25.58-21.333v61.39a8.29 8.29 0 0 0 4.195 7.316l62.874 36.272l-21.845 12.636a.82.82 0 0 1-.767 0L41.353 151.53c-23.211-13.454-31.171-43.144-17.804-66.405zm179.466 41.695l-63.08-36.63L161.73 77.86a.82.82 0 0 1 .768 0l52.233 30.184a48.6 48.6 0 0 1-7.316 87.635v-61.391a8.54 8.54 0 0 0-4.4-7.213m21.742-32.69l-1.535-.922l-51.619-30.081a8.39 8.39 0 0 0-8.492 0L99.98 99.808V74.587a.72.72 0 0 1 .307-.665l52.233-30.133a48.652 48.652 0 0 1 72.236 50.391zM88.061 139.097l-21.845-12.585a.87.87 0 0 1-.41-.614V65.685a48.652 48.652 0 0 1 79.757-37.346l-1.535.87l-51.67 29.825a8.6 8.6 0 0 0-4.246 7.367zm11.868-25.58L128.067 97.3l28.188 16.218v32.434l-28.086 16.218l-28.188-16.218z"
    />
  </svg>
);

const TOOL_LOGOS: Record<
  string,
  (props: SVGProps<SVGSVGElement>) => ReactElement
> = {
  GitHub: GithubLogo,
  Claude: ClaudeLogo,
  ChatGPT: OpenaiLogo,
};

const STAGE_ICONS = {
  method: Compass,
  context: Ear,
  review: ShieldCheck,
  result: Rocket,
};

const AppLogos = ({
  stage,
  tiles,
  lang,
  className,
}: {
  stage: Stage;
  tiles: boolean;
  lang: Lang;
  className?: string;
}) => {
  if (stage.apps.length === 0) return null;
  return (
    <div
      className={cn(
        "mc-stage-apps flex shrink-0 items-center",
        tiles ? "gap-[0.45em]" : "gap-[0.35em]",
        className,
      )}
    >
      {stage.apps.map((app) => {
        const Logo = TOOL_LOGOS[app];
        // A tool without a bundled mark shows its name: never a drawn look-alike.
        const inner = Logo ? (
          <Logo
            className={
              tiles ? "size-[1.2em] text-text" : "size-[1.35em] text-text"
            }
          />
        ) : (
          <span className="text-[0.72em] font-bold tracking-[0.02em] text-text">
            {app}
          </span>
        );
        return tiles ? (
          <span
            key={app}
            className="grid h-[2.15em] min-w-[2.15em] place-items-center rounded-[0.6em] border border-border bg-bg px-[0.35em]"
          >
            {inner}
          </span>
        ) : (
          <span key={app} className="inline-flex items-center">
            {inner}
          </span>
        );
      })}
      <span className="sr-only">
        {COPY[lang].worksWith} {stage.apps.join(", ")}
      </span>
    </div>
  );
};

const StageCardBody = ({
  stage,
  index,
  lang,
}: {
  stage: Stage;
  index: number;
  lang: Lang;
}) => {
  const Icon = stage.icon ? STAGE_ICONS[stage.icon] : null;
  return (
    <div className="grid grid-cols-[1.35em_minmax(0,1fr)_auto] items-start gap-x-[0.5em]">
      <span className="col-start-1 row-start-1 flex h-[1.64em] items-center text-[0.8em] font-semibold tabular-nums text-muted">
        {String(index + 1).padStart(2, "0")}
      </span>
      <div
        className={cn(
          "col-start-2 row-start-1 flex flex-wrap items-baseline justify-between gap-x-[0.6em]",
          stage.main && "col-span-2",
        )}
      >
        <p className="font-display text-[1.05em] leading-[1.25] font-semibold tracking-[-0.015em] text-text md:whitespace-nowrap">
          {stage.title}
        </p>
        {stage.main && (
          <span className="shrink-0 text-[0.72em] font-bold tracking-[0.1em] text-accent uppercase">
            {COPY[lang].mainTag}
          </span>
        )}
      </div>
      {Icon && (
        <span className="col-start-1 row-start-2 mt-[0.4em] flex h-[1.276em] items-center">
          <Icon
            className="size-[1.2em] text-accent"
            strokeWidth={1.8}
            aria-hidden
          />
        </span>
      )}
      <div
        className={cn(
          "col-start-2 row-start-2 mt-[0.4em]",
          stage.main && "col-span-2",
        )}
      >
        <p className="text-[0.88em] leading-[1.45] text-muted">
          {stage.items.join(" · ")}
        </p>
        {stage.main && (
          <AppLogos
            stage={stage}
            tiles
            lang={lang}
            className="mt-[0.75em] justify-end"
          />
        )}
      </div>
      {!stage.main && (
        <AppLogos
          stage={stage}
          tiles={false}
          lang={lang}
          className="col-start-3 row-span-2 row-start-1 self-center"
        />
      )}
    </div>
  );
};

// ───── Cards beside the plates ─────
const pct = (n: number) => `${(n / ARTBOARD) * 100}%`;

const StageCard = ({
  stage,
  index,
  lang,
  progress,
  open,
  lit,
  onHover,
}: {
  stage: Stage;
  index: number;
  lang: Lang;
  progress: MotionValue<number>;
  open: boolean;
  lit: boolean;
  onHover: (index: number | null) => void;
}) => {
  const dir = stage.side === "left" ? -1 : 1;
  const opacity = useTransform(progress, [0.35, 0.9], [0, 1]);
  const x = useTransform(
    progress,
    [0, 1],
    [-dir * STAGE_CARDS.restInset, dir * STAGE_CARDS.outward],
  );
  const { edge, width } = STAGE_CARDS[stage.side];
  const left = stage.side === "left" ? edge : 100 - edge - width;
  return (
    <li
      style={{ top: pct(cornerY(index)), left: `${left}%`, width: `${width}%` }}
      className="absolute -translate-y-1/2"
    >
      <m.div
        style={{ opacity, x }}
        onPointerEnter={(e: ReactPointerEvent) => {
          if (e.pointerType === "mouse") onHover(index);
        }}
        onPointerLeave={() => onHover(null)}
        className={cn(
          "mc-stage-card px-[0.9em] py-[0.85em]",
          open && "pointer-events-auto",
          lit && "mc-stage-card-lit",
        )}
      >
        <StageCardBody stage={stage} index={index} lang={lang} />
      </m.div>
    </li>
  );
};

const StageCards = ({
  lang,
  progress,
  open,
  hovered,
  onHover,
}: {
  lang: Lang;
  progress: MotionValue<number>;
  open: boolean;
  hovered: number | null;
  onHover: (index: number | null) => void;
}) => (
  <ul
    aria-label={COPY[lang].label}
    aria-hidden={!open}
    className="pointer-events-none absolute inset-0 m-0 hidden list-none p-0 text-[clamp(11.5px,1.9cqw,15px)] md:block"
  >
    {STAGES[lang].map((stage, i) => (
      <StageCard
        key={stage.title}
        stage={stage}
        index={i}
        lang={lang}
        progress={progress}
        open={open}
        lit={hovered === i}
        onHover={onHover}
      />
    ))}
  </ul>
);

const lineEnds = (plate: number, card: number, side: "left" | "right") => {
  const dir = side === "right" ? 1 : -1;
  return { plateX: plate + dir * 7, nodeX: card - dir * 10 };
};

const Connector = ({
  plate,
  card,
  y,
  side,
  index,
  main,
  lit,
  active,
  progress,
  className,
}: {
  plate: number;
  card: number;
  y: number;
  side: "left" | "right";
  index: number;
  main: boolean;
  lit: boolean;
  active: boolean;
  progress: MotionValue<number>;
  className?: string;
}) => {
  const show = useTransform(progress, [0.55, 0.9], [0, 1]);
  const t = useMotionValue(0);
  const beadX = useTransform(t, (k) => {
    const ends = lineEnds(plate, card, side);
    return ends.nodeX + (ends.plateX - ends.nodeX) * k;
  });
  const beadOpacity = useTransform(
    [t, show],
    ([k, s]: number[]) => s * Math.sin(Math.PI * k),
  );
  const { plateX, nodeX } = lineEnds(plate, card, side);

  useEffect(() => {
    if (!active) return;
    const controls = animate(t, [0, 1], {
      duration: STAGE_CARDS.beadSeconds,
      ease: "easeInOut",
      repeat: Infinity,
      repeatDelay: 1.4,
      delay: 0.5 + index * 0.25,
    });
    return () => {
      controls.stop();
      t.set(0);
    };
  }, [active, index, t]);

  return (
    <m.svg
      aria-hidden
      viewBox={`0 0 ${ARTBOARD} ${ARTBOARD}`}
      style={{ opacity: show }}
      className={className}
    >
      <line
        x1={plateX}
        x2={nodeX}
        y1={y}
        y2={y}
        stroke="var(--color-border)"
        strokeWidth="1"
      />
      <m.line
        x1={plateX}
        x2={nodeX}
        y1={y}
        y2={y}
        stroke={GRANA}
        strokeWidth="1.2"
        initial={false}
        animate={{ opacity: lit ? 0.9 : 0 }}
        transition={{ duration: 0.25 }}
      />
      <circle cx={plateX} cy={y} r="2.6" fill="#A8A399" />
      <m.circle
        cx={nodeX}
        cy={y}
        r={main ? 10 : 8}
        fill={GRANA}
        initial={false}
        animate={{ opacity: lit || main ? 0.22 : 0.12 }}
        transition={{ duration: 0.25 }}
      />
      <path
        d={`M${nodeX} ${y - 4.5}L${nodeX + 4.5} ${y}L${nodeX} ${y + 4.5}L${nodeX - 4.5} ${y}Z`}
        fill={GRANA}
      />
      <m.circle
        cx={beadX}
        cy={y}
        r="2.6"
        fill={GRANA}
        style={{ opacity: beadOpacity }}
      />
    </m.svg>
  );
};

const Connectors = ({
  lang,
  progress,
  active,
  hovered,
}: {
  lang: Lang;
  progress: MotionValue<number>;
  active: boolean;
  hovered: number | null;
}) => (
  <div className="pointer-events-none absolute inset-0 hidden md:block">
    {STAGES[lang].map((stage, i) => {
      const { edge, width } = STAGE_CARDS[stage.side];
      const cardEdge =
        stage.side === "left" ? (edge + width) * 10 : (100 - edge - width) * 10;
      return (
        <Connector
          key={stage.title}
          plate={tipX(i, stage.side)}
          card={cardEdge}
          y={cornerY(i)}
          side={stage.side}
          index={i}
          main={!!stage.main}
          lit={hovered === i}
          active={active}
          progress={progress}
          className="pointer-events-none absolute inset-0 size-full overflow-visible"
        />
      );
    })}
  </div>
);

// On a phone the visual is too narrow for cards beside it, so the method sits below it.
const StageList = ({ lang, reduce }: { lang: Lang; reduce: boolean }) => (
  <m.ol
    initial={reduce ? false : { opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.9, delay: 0.5, ease: EASE }}
    aria-label={COPY[lang].label}
    className="m-0 grid list-none grid-cols-1 gap-2.5 p-0 text-[15px] sm:grid-cols-2 md:hidden"
  >
    {STAGES[lang].map((stage, i) => (
      <li key={stage.title} className="mc-stage-card px-[1.05em] py-[0.95em]">
        <StageCardBody stage={stage} index={i} lang={lang} />
      </li>
    ))}
  </m.ol>
);

// ───── The visual ─────
const RM = "(prefers-reduced-motion: reduce)";
const subscribeReduced = (cb: () => void) => {
  const mq = window.matchMedia(RM);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

const subscribeToVisibility = (onChange: () => void) => {
  document.addEventListener("visibilitychange", onChange);
  return () => document.removeEventListener("visibilitychange", onChange);
};

const ParallaxLayer = ({
  x,
  y,
  reach,
  children,
}: {
  x: MotionValue<number>;
  y: MotionValue<number>;
  reach: number;
  children: ReactNode;
}) => {
  const tx = useTransform(x, (v) => v * reach);
  const ty = useTransform(y, (v) => v * reach);
  return (
    <m.div
      style={{ x: tx, y: ty }}
      className="pointer-events-none absolute inset-0"
    >
      {children}
    </m.div>
  );
};

const Tilted = ({
  rotateX,
  rotateY,
  children,
}: {
  rotateX: MotionValue<number>;
  rotateY: MotionValue<number>;
  children: ReactNode;
}) => (
  <div className="pointer-events-none absolute inset-0 [perspective:1400px]">
    <m.div style={{ rotateX, rotateY }} className="absolute inset-0">
      <div className="mc-float absolute inset-0">{children}</div>
    </m.div>
  </div>
);

const floatVars = {
  "--mc-float": MOTION.floatDistance,
  "--mc-float-seconds": `${MOTION.floatSeconds}s`,
} as CSSProperties;

export function MethodCore({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<number | null>(null);
  const pointerType = useRef("mouse");
  const visualRef = useRef<HTMLDivElement>(null);
  const reduce = useSyncExternalStore(subscribeReduced, () => window.matchMedia(RM).matches, () => false);
  const paused = useMotionPaused();
  const onScreen = useInView(visualRef, { initial: true, margin: "40px" });
  const pageVisible = useSyncExternalStore(
    subscribeToVisibility,
    () => !document.hidden,
    () => true,
  );

  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const x = useSpring(px, { stiffness: 55, damping: 18, mass: 0.9 });
  const y = useSpring(py, { stiffness: 55, damping: 18, mass: 0.9 });
  const rotateY = useTransform(x, (v) => v * MOTION.tiltDegrees);

  const target = useMotionValue(0);
  const progress = useSpring(
    target,
    reduce ? { duration: 0.01 } : EXPLODE.spring,
  );
  const rotateX = useTransform(
    [y, progress],
    ([v, p]: number[]) => v * -MOTION.tiltDegrees + p * 4,
  );
  const restOpacity = useTransform(progress, [0, 0.04], [1, 0]);
  const explodedOpacity = useTransform(progress, [0, 0.03], [0, 1]);
  const shadowOpacity = useTransform(progress, [0, 1], [1, 0.55]);
  const orbitOpacity = useTransform(
    progress,
    [0, 0.6],
    [1, MOTION.orbitOpenOpacity],
  );
  const hintOpacity = useTransform(progress, [0, 0.25], [1, 0]);

  const beadsPaused = open || !onScreen || !pageVisible || paused;

  useEffect(() => {
    target.set(open ? 1 : 0);
  }, [open, target]);

  const handlePointerMove = (e: ReactPointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    px.set(((e.clientX - box.left) / box.width - 0.5) * 2);
    py.set(((e.clientY - box.top) / box.height - 0.5) * 2);
  };

  const handlePointerLeave = () => {
    px.set(0);
    py.set(0);
    setOpen(false);
  };

  const handleCardHover = (index: number | null) => {
    setHovered(index);
    if (index !== null && !reduce) setOpen(true);
  };

  // A mouse opens it by hovering the core. Touch and keyboard have no hover, so they toggle.
  const handleCoreClick = (e: MouseEvent<HTMLButtonElement>) => {
    if (e.detail === 0 || pointerType.current !== "mouse") setOpen((v) => !v);
  };

  const t = COPY[lang];

  return (
    <LazyMotion features={domAnimation}>
      <div style={floatVars} className="mc-root">
        <div
          ref={visualRef}
          onPointerMove={handlePointerMove}
          onPointerLeave={handlePointerLeave}
          className="mc-enter @container relative -my-[6%] -ml-[12.5%] aspect-square w-[125%] max-w-none md:mx-auto md:my-0 md:w-full md:max-w-[720px] lg:mx-0 lg:w-[108%] lg:max-w-none"
        >
          <div className="absolute inset-0">
            <div
              aria-hidden
              className="mc-halo pointer-events-none absolute inset-[8%]"
            />

            <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax}>
              <m.div
                style={{ opacity: orbitOpacity }}
                className="absolute inset-0"
              >
                <Orbits className="absolute inset-0 size-full overflow-visible" />
                <Beads
                  half="back"
                  animate={!reduce}
                  paused={beadsPaused}
                  className="absolute inset-0 size-full overflow-visible"
                />
              </m.div>
            </ParallaxLayer>

            <m.div
              style={{ opacity: shadowOpacity }}
              className="absolute inset-0"
            >
              <CoreShadow className="pointer-events-none absolute inset-0 size-full overflow-visible" />
            </m.div>

            <Tilted rotateX={rotateX} rotateY={rotateY}>
              <m.div
                style={{ opacity: restOpacity }}
                className="absolute inset-0"
              >
                <CoreObject className="absolute inset-0 size-full overflow-visible" />
              </m.div>
              <m.div
                style={{ opacity: explodedOpacity }}
                className="absolute inset-0"
              >
                <ExplodedCore
                  progress={progress}
                  className="absolute inset-0 size-full overflow-visible"
                />
              </m.div>
              <Connectors
                lang={lang}
                progress={progress}
                active={open && !reduce && !paused}
                hovered={hovered}
              />
            </Tilted>

            <ParallaxLayer x={x} y={y} reach={MOTION.ringParallax}>
              <m.div
                style={{ opacity: orbitOpacity }}
                className="absolute inset-0"
              >
                <Beads
                  half="front"
                  animate={!reduce}
                  paused={beadsPaused}
                  className="absolute inset-0 size-full overflow-visible"
                />
              </m.div>
            </ParallaxLayer>

            <Tilted rotateX={rotateX} rotateY={rotateY}>
              <StageCards
                lang={lang}
                progress={progress}
                open={open}
                hovered={hovered}
                onHover={handleCardHover}
              />
            </Tilted>
          </div>

          <m.p
            aria-hidden
            style={{ opacity: hintOpacity }}
            className="pointer-events-none absolute top-[84%] left-1/2 m-0 hidden -translate-x-1/2 items-center gap-1.5 rounded-full border border-border bg-bg px-3 py-1.5 text-sm font-semibold whitespace-nowrap text-text md:flex"
          >
            <MousePointer2 className="size-3.5 text-accent" strokeWidth={2} />
            <span className="[@media(hover:none)]:hidden">{t.hoverHint}</span>
            <span className="hidden [@media(hover:none)]:inline">
              {t.tapHint}
            </span>
          </m.p>

          <button
            type="button"
            aria-expanded={open}
            aria-label={t.open}
            onPointerDown={(e) => {
              pointerType.current = e.pointerType;
            }}
            onPointerEnter={(e) => {
              if (e.pointerType === "mouse" && !reduce) setOpen(true);
            }}
            onClick={handleCoreClick}
            onBlur={() => setOpen(false)}
            className="absolute top-[30%] left-[22%] hidden h-[44%] w-[56%] cursor-default rounded-[3rem] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent md:block"
          />
        </div>
        <StageList lang={lang} reduce={reduce} />
      </div>
    </LazyMotion>
  );
}
