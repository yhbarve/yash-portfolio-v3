"use client";

import { useEffect, useState } from "react";

export default function RotatingText({ items }: { items: string[] }) {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState<"in" | "out">("in");

  useEffect(() => {
    if (items.length <= 1) {
      return;
    }

    const id = window.setInterval(() => {
      setPhase("out");
    }, 10_000);

    return () => window.clearInterval(id);
  }, [items]);

  useEffect(() => {
    if (phase !== "out") {
      return;
    }

    const id = window.setTimeout(() => {
      setIndex((current) => (current + 1) % items.length);
      setPhase("in");
    }, 320);

    return () => window.clearTimeout(id);
  }, [phase, items.length]);

  if (items.length === 0) {
    return null;
  }

  return (
    <div className="date overflow-hidden">
      <span
        key={`${index}-${phase}`}
        className={
          phase === "out" ? "inline-block animate-status-out" : "inline-block animate-status-in"
        }
      >
        {items[index]}
      </span>
    </div>
  );
}
