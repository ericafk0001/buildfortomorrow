"use client";

import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";

export type Track = {
  title: string;
  tagline: string;
  body: string;
};

export default function Tracks({ tracks }: { tracks: Track[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const deckRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const deck = deckRef.current;
    if (!section || !deck) return;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const cards = Array.from(deck.querySelectorAll<HTMLElement>(".track-card"));
    if (!cards.length) return;
    const count = cards.length;
    let frame = 0;

    const update = () => {
      frame = 0;
      const travel = section.offsetHeight - innerHeight;
      const single = count === 1 || travel <= 0;
      const progress =
        travel > 0
          ? Math.min(1, Math.max(0, -section.getBoundingClientRect().top / travel))
          : 0;

      const revealed = cards.map((_, index) => {
        // Start each card one segment early so the first is already in place on pin.
        const start = (index - 1) / count;
        const local = Math.min(1, Math.max(0, (progress - start) * count));
        return single ? 1 : 1 - (1 - local) ** 3;
      });

      cards.forEach((card, index) => {
        const eased = revealed[index];
        // Dim the current card as the next one slides over it.
        const next = revealed[index + 1] ?? 0;
        card.style.transform = `translate3d(0, ${(1 - eased) * 96}px, 0)`;
        card.style.opacity = String(
          single ? 1 : eased * (1 - 0.6 * next),
        );
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    addEventListener("scroll", onScroll, { passive: true });
    addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", onScroll);
      removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="tracks"
      style={
        {
          "--track-travel": `${Math.max(0, tracks.length - 1) * 40}vh`,
        } as CSSProperties
      }
      aria-labelledby="tracks-title"
    >
      <div className="tracks-pin">
        <h2 className="section-title" id="tracks-title">
          Tracks
        </h2>
        <div className="tracks-deck" ref={deckRef}>
          {tracks.map((track, index) => (
            <article
              className="track-card"
              key={track.title}
              style={{ zIndex: index + 1 }}
            >
              <h3 className="track-tab">{track.title}</h3>
              <div className="track-body">
                <p className="track-tagline">{track.tagline}</p>
                <p>{track.body}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
