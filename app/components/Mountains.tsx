"use client";

import { useEffect, useRef } from "react";
import { MOUNTAINS, randomMountains } from "../lib/terrain";

// Back-to-front depth: closer layers follow the cursor and scroll further.
const DEPTH = [0.3, 0.5, 0.75, 1];

export default function Mountains() {
  const svgRef = useRef<SVGSVGElement>(null);

  useEffect(() => {
    const paths = svgRef.current?.querySelectorAll("path");
    if (!paths) return;
    randomMountains().forEach((mountain, i) => {
      paths[i]?.setAttribute("d", mountain.d);
    });
  }, []);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const layers = Array.from(svg.querySelectorAll<SVGGElement>("g"));
    const target = { x: 0, y: 0, scroll: scrollY / innerHeight };
    const current = { ...target };
    let frame = 0;

    const render = () => {
      const ease = 0.1;
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      current.scroll += (target.scroll - current.scroll) * ease;

      layers.forEach((layer, i) => {
        const depth = DEPTH[i] ?? 1;
        const x = -current.x * 26 * depth;
        const y = (-current.y * 8 + current.scroll * 18) * depth;
        layer.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)})`);
      });

      const settled =
        Math.abs(target.x - current.x) < 0.001 &&
        Math.abs(target.y - current.y) < 0.001 &&
        Math.abs(target.scroll - current.scroll) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(render);
    };

    const kick = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onPointerMove = (event: MouseEvent) => {
      target.x = event.clientX / innerWidth - 0.5;
      target.y = event.clientY / innerHeight - 0.5;
      kick();
    };

    const onScroll = () => {
      target.scroll = scrollY / innerHeight;
      kick();
    };

    addEventListener("mousemove", onPointerMove, { passive: true });
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("mousemove", onPointerMove);
      removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <svg
      ref={svgRef}
      className="mountains"
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {MOUNTAINS.map((mountain) => (
        <g key={mountain.fill}>
          <path d={mountain.d} fill={mountain.fill} />
        </g>
      ))}
    </svg>
  );
}
