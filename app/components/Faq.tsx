"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

export type FaqItem = {
  question: string;
  answer: ReactNode;
};

export default function Faq({ items }: { items: FaqItem[] }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const summaries = Array.from(
      section.querySelectorAll<HTMLElement>("summary"),
    );
    const observer = new ResizeObserver(() => {
      section.style.setProperty(
        "--card-h",
        `${Math.max(...summaries.map((summary) => summary.offsetHeight))}px`,
      );
    });
    summaries.forEach((summary) => observer.observe(summary));

    return () => observer.disconnect();
  }, []);

  return (
    <section className="faq" ref={sectionRef}>
      {items.map((item) => (
        <details key={item.question}>
          <summary>{item.question}</summary>
          <p>{item.answer}</p>
        </details>
      ))}
    </section>
  );
}
