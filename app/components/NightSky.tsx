"use client";

import { useEffect, useRef } from "react";
import { STARS } from "../lib/terrain";

export default function NightSky() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    let width = 0;
    let height = 0;

    const draw = (time: number) => {
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "#ffffff";
      for (const star of STARS) {
        const phase = (((time - star.delay) / star.duration) % 2 + 2) % 2;
        const opacity = phase < 1 ? phase : 2 - phase;
        ctx.globalAlpha =
          star.brightness *
          (1 - (0.85 * (1 - Math.cos(Math.PI * opacity))) / 2);
        ctx.beginPath();
        ctx.arc(
          (star.left / 100) * width,
          (star.top / 100) * height,
          star.size / 2,
          0,
          Math.PI * 2,
        );
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const resize = () => {
      const dpr = Math.min(devicePixelRatio, 2);
      width = innerWidth;
      height = Math.ceil(innerHeight * 0.55);
      canvas.style.height = `${height}px`;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      if (reducedMotion) draw(0);
    };

    resize();
    addEventListener("resize", resize);
    if (reducedMotion) return () => removeEventListener("resize", resize);

    let frame = 0;
    let last = 0;
    const tick = (time: number) => {
      if (time - last >= 66) {
        last = time;
        draw(time / 1000);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("resize", resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="sky" aria-hidden="true" />;
}
