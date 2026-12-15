"use client";

import { useEffect, useRef } from "react";
import { foothillsPath, randomFoothillsPath } from "../lib/terrain";

export default function Foothills() {
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const pathFor = randomFoothillsPath();
    let frame = 0;

    const update = () => {
      frame = 0;
      const top = path.getBoundingClientRect().top;
      const progress =
        0.85 * Math.min(1, Math.max(0, 1 - top / innerHeight));
      path.setAttribute("d", pathFor(progress));
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <svg
      className="foothills"
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <path ref={pathRef} d={foothillsPath(0)} />
    </svg>
  );
}
