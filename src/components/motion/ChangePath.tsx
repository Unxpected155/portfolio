"use client";

import { useRef, type CSSProperties } from "react";
import { Check } from "lucide-react";
import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

type Stage = { verb: string; caption: string; items: string[]; gate?: string };

/** Simple Icons (CC0) in /public/icons/tools; dark marks recoloured to cream. */
const ICONS: [string, string][] = [
  ["TypeScript", "typescript"],
  ["JavaScript", "javascript"],
  ["Node.js", "nodedotjs"],
  ["Java", "openjdk"],
  ["Spring Boot", "springboot"],
  ["React", "react"],
  ["Next.js", "nextdotjs"],
  ["PostgreSQL", "postgresql"],
  ["MySQL", "mysql"],
  ["MongoDB", "mongodb"],
  ["Firebase", "firebase"],
  ["GraphQL", "graphql"],
  ["OpenAPI", "openapiinitiative"],
  ["Snyk", "snyk"],
  ["SonarQube", "sonarqubeserver"],
  ["GitHub Advanced Security", "github"],
  ["Spring Security", "spring"],
  ["JWT", "jsonwebtokens"],
  ["Git ", "git"],
  ["Docker", "docker"],
  ["Kubernetes", "kubernetes"],
];
const iconFor = (label: string) =>
  ICONS.find(([name]) => label === name || (name.length > 4 && label.startsWith(name)) || label.startsWith(`${name} (`))?.[1];

/**
 * "El camino de un cambio": the tools, ordered by where a change uses them.
 *
 * One variable, --p (0..1), drives everything and follows the scroll: a grana
 * line fills the path, the brand's stone rides its tip, and each stage lights
 * as the stone reaches it. At the security stage the stone holds for a beat
 * while the gate checks it, then carries on to production.
 *
 * Desktop: the path runs left to right, one column per stage. Phones: top to
 * bottom on the left edge. Without JS or with reduced motion the path rests
 * fully lit (--p defaults to 1 in CSS).
 */
export function ChangePath({ stages }: { stages: Stage[] }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const nodes = Array.from(el.querySelectorAll<HTMLElement>(".cp-node"));
        const items = Array.from(el.querySelectorAll<HTMLElement>(".cp-stage"));
        const gateAt = Math.max(0, items.findIndex((li) => li.dataset.gate !== undefined));
        const last = nodes.length - 1;

        // The path's length is the distance between the first and last stone;
        // fracs[i] is where stone i sits along it (stages differ in height on phones).
        let fracs = nodes.map((_, i) => i / last);
        const measure = () => {
          const pos = nodes.map((n) => {
            const r = n.getBoundingClientRect();
            return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
          });
          const horizontal = Math.abs(pos[last].x - pos[0].x) > Math.abs(pos[last].y - pos[0].y);
          const along = pos.map((q) => (horizontal ? q.x - pos[0].x : q.y - pos[0].y));
          const len = Math.max(1, along[last]);
          fracs = along.map((d) => d / len);
          el.style.setProperty("--cp-len", `${len}px`);
        };
        measure();
        ScrollTrigger.addEventListener("refreshInit", measure);

        el.dataset.live = "";
        // t runs in stage units (0 = first stone, last = final stone).
        const state = { t: 0 };
        const apply = () => {
          const i = Math.min(last - 1, Math.floor(state.t));
          const p = fracs[i] + (fracs[i + 1] - fracs[i]) * (state.t - i);
          el.style.setProperty("--p", p.toFixed(4));
          items.forEach((li, k) => {
            if (state.t >= k - 0.001) li.dataset.lit = "";
            else delete li.dataset.lit;
          });
        };
        apply();

        const phone = window.matchMedia("(max-width: 1023px)").matches;
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: el,
            start: "top 70%",
            end: phone ? "bottom 80%" : "center 45%",
            scrub: 0.6,
            onRefresh: apply,
          },
        });
        // Write → store → connect → reach the gate, hold while it checks, then ship.
        tl.to(state, { t: gateAt, duration: gateAt, onUpdate: apply })
          .to(state, { t: gateAt, duration: 0.8, onUpdate: apply })
          .to(state, { t: last, duration: last - gateAt, onUpdate: apply });

        return () => {
          ScrollTrigger.removeEventListener("refreshInit", measure);
          delete el.dataset.live;
          el.style.removeProperty("--p");
          el.style.removeProperty("--cp-len");
          items.forEach((li) => delete li.dataset.lit);
        };
      });

      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className="change-path" style={{ "--cp-cols": stages.length } as CSSProperties}>
      <div aria-hidden="true" className="cp-track">
        <span className="cp-fill" />
      </div>
      <div aria-hidden="true" className="cp-rider">
        <span className="cp-stone" />
      </div>
      <ol className="cp-list">
        {stages.map((s, i) => (
          <li
            key={s.verb}
            className="cp-stage"
            data-gate={s.gate ? "" : undefined}
          >
            <span aria-hidden="true" className="cp-node" />
            <p className="cp-index">{String(i + 1).padStart(2, "0")}</p>
            <h3 className="cp-verb">{s.verb}</h3>
            <p className="cp-caption">{s.caption}</p>
            <ul className="cp-items">
              {s.items.map((item, k) => (
                <li key={item} style={{ "--k": k } as CSSProperties}>
                  {iconFor(item) ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={`/icons/tools/${iconFor(item)}.svg`}
                      alt=""
                      width={14}
                      height={14}
                      loading="lazy"
                      className="cp-icon"
                    />
                  ) : null}
                  {item}
                </li>
              ))}
            </ul>
            {s.gate ? (
              <p className="cp-gate">
                <Check aria-hidden="true" className="size-3.5" strokeWidth={3} />
                {s.gate}
              </p>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
