"use client";

import dynamic from "next/dynamic";
import { LayoutDashboard, Server, ShieldCheck, GitBranch } from "lucide-react";
import type { Dictionary } from "@/content/types";
import type { DustPillar } from "@/components/motion/DustPillars3D";

// Client-only: WebGL + GSAP ScrollTrigger. A min-height placeholder keeps the
// page from jumping before the scene mounts.
const DustPillars3D = dynamic(
  () => import("@/components/motion/DustPillars3D").then((m) => m.DustPillars3D),
  {
    ssr: false,
    loading: () => <div className="min-h-[60svh]" aria-hidden />,
  },
);

const ICONS = [LayoutDashboard, Server, ShieldCheck, GitBranch] as const;

/**
 * "Cómo trabajo" — the four engineering pillars rendered as a scroll-driven 3D
 * point cloud that re-forms into each discipline's icon. Copy is dictionary
 * driven; icons are paired here by index.
 */
export function Approach({ dict }: { dict: Dictionary }) {
  const pillars: DustPillar[] = dict.pillars.items.map((item, i) => ({
    ...item,
    Icon: ICONS[Math.min(i, ICONS.length - 1)],
  }));

  return (
    <section id="approach" className="relative">
      <DustPillars3D
        pillars={pillars}
        eyebrow={dict.pillars.label}
        heading={dict.pillars.heading}
      />
    </section>
  );
}
