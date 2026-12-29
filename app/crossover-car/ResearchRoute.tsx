"use client";

import { useEffect, useRef, type ReactNode } from "react";

// The notes stay in normal reading order. Only the illustration stack follows
// the scroll position, so keyboard navigation and chapter links work as usual.
export function ResearchRoute({ children }: { children: ReactNode }) {
  const route = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = route.current!;
    const notes = Array.from(list.querySelectorAll<HTMLElement>(".drv-finding"));
    const print = list.querySelector<HTMLElement>(".drv-mat")!;
    const small = window.matchMedia("(max-width: 760px)");
    const stack = window.matchMedia("(min-height: 580px) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let previous = -1;

    function update() {
      frame = 0;
      if (!stack.matches) {
        if (previous >= 0) {
          delete list.dataset.stack;
          for (const note of notes) delete note.parentElement!.dataset.position;
          previous = -1;
        }
        return;
      }
      if (previous < 0) list.dataset.stack = "initial";
      // On phones the top of the reading area is below the pinned print.
      const focus = (innerHeight + 62 + (small.matches ? print.offsetHeight : 0)) / 2;
      const active = notes.findIndex(note => note.getBoundingClientRect().bottom > focus);
      const current = active < 0 ? notes.length - 1 : active;
      if (previous === current) return;
      if (previous >= 0) list.dataset.stack = current < previous ? "back" : "forward";
      previous = current;
      notes.forEach((note, index) => {
        const step = note.parentElement!;
        const position = index === current ? "current" : index < current ? "past" : "next";
        if (step.dataset.position !== position) step.dataset.position = position;
      });
    }

    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    update();
    const resize = new ResizeObserver(schedule);
    resize.observe(list);
    stack.addEventListener("change", schedule);
    window.addEventListener("resize", schedule);
    window.addEventListener("scroll", schedule, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      stack.removeEventListener("change", schedule);
      window.removeEventListener("resize", schedule);
      window.removeEventListener("scroll", schedule);
    };
  }, []);

  return <ol className="drv-route" ref={route} role="list">{children}</ol>;
}
