"use client";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent, ReactNode } from "react";

export default function Gallery({ slides }: { slides: ReactNode[] }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const drag = useRef<{
    startX: number;
    startLeft: number;
    intended: number;
  } | null>(null);
  const [dragging, setDragging] = useState(false);

  // Pause any playing embed once its slide is mostly scrolled out of view.
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const frames = Array.from(root.querySelectorAll("iframe"));
    if (!frames.length) return;
    const pause = JSON.stringify({
      event: "command",
      func: "pauseVideo",
      args: [],
    });
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.intersectionRatio < 0.5) {
            (entry.target as HTMLIFrameElement).contentWindow?.postMessage(
              pause,
              "*",
            );
          }
        }
      },
      { threshold: 0.5 },
    );
    frames.forEach((frame) => observer.observe(frame));
    return () => observer.disconnect();
  }, []);

  const page = (direction: number) => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    if (direction > 0 && track.scrollLeft >= max - 2) {
      track.scrollTo({ left: 0 });
    } else if (direction < 0 && track.scrollLeft <= 2) {
      track.scrollTo({ left: max });
    } else {
      track.scrollBy({
        left: direction * track.clientWidth,
        behavior: "smooth",
      });
    }
  };

  // Mouse-only drag; touch and trackpads already scroll natively.
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    event.preventDefault();
    drag.current = {
      startX: event.clientX,
      startLeft: track.scrollLeft,
      intended: track.scrollLeft,
    };
    track.setPointerCapture(event.pointerId);
    setDragging(true);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    if (!drag.current || !track) return;
    drag.current.intended =
      drag.current.startLeft - (event.clientX - drag.current.startX);
    track.scrollLeft = drag.current.intended;
  };

  const endDrag = (event: PointerEvent<HTMLDivElement>) => {
    const track = trackRef.current;
    const current = drag.current;
    if (!current || !track) return;
    drag.current = null;
    setDragging(false);
    if (track.hasPointerCapture(event.pointerId)) {
      track.releasePointerCapture(event.pointerId);
    }
    // Wrap to the opposite end when the drag pulled past an edge.
    const max = track.scrollWidth - track.clientWidth;
    if (current.intended < 0) track.scrollTo({ left: max });
    else if (current.intended > max) track.scrollTo({ left: 0 });
  };

  return (
    <div
      className="gallery"
      ref={rootRef}
      role="group"
      aria-roledescription="carousel"
      aria-label="Past hackathon media"
    >
      <div
        className={`gallery-track${dragging ? " dragging" : ""}`}
        ref={trackRef}
        data-lenis-prevent-horizontal
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onDragStart={(event) => event.preventDefault()}
      >
        {slides.map((slide, index) => (
          <div className="gallery-slide" key={index}>
            {slide}
          </div>
        ))}
      </div>

      <button
        type="button"
        className="gallery-nav prev"
        onClick={() => page(-1)}
        aria-label="Previous media"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M15 5l-7 7 7 7" />
        </svg>
      </button>
      <button
        type="button"
        className="gallery-nav next"
        onClick={() => page(1)}
        aria-label="Next media"
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 5l7 7-7 7" />
        </svg>
      </button>
    </div>
  );
}
