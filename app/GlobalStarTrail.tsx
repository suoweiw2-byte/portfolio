"use client";

import { useEffect, useRef, useState } from "react";

type TrailStar = {
  id: number;
  x: number;
  y: number;
  size: number;
  color: string;
};

const colors = ["#315d46", "#e77a32", "#5a7eb6", "#192a42"];

export function GlobalStarTrail() {
  const [stars, setStars] = useState<TrailStar[]>([]);
  const nextId = useRef(0);
  const lastMove = useRef(0);

  useEffect(() => {
    const timers = new Set<number>();
    const onPointerMove = (event: PointerEvent) => {
      const now = performance.now();
      if (event.pointerType === "touch" || now - lastMove.current < 72) return;
      lastMove.current = now;

      const id = nextId.current++;
      const star: TrailStar = {
        id,
        x: event.clientX,
        y: event.clientY,
        size: 8 + (id % 3) * 2,
        color: colors[id % colors.length],
      };

      setStars((current) => [...current.slice(-17), star]);
      const timer = window.setTimeout(() => {
        setStars((current) => current.filter((item) => item.id !== id));
        timers.delete(timer);
      }, 680);
      timers.add(timer);
    };

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      timers.forEach((timer) => window.clearTimeout(timer));
    };
  }, []);

  return (
    <div className="global-star-trail" aria-hidden="true">
      {stars.map((star) => (
        <span
          className="global-pointer-star"
          key={star.id}
          style={{ left: star.x, top: star.y, color: star.color, fontSize: star.size }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}
