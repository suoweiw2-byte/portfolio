"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { SiteHeader } from "./SiteHeader";

type Chapter = { id: string; label: string };

export function ProjectNavigation({ project, chapters }: { project: string; chapters: Chapter[] }) {
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const menu = useRef<HTMLElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let previous = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      if (y < 60 || header.current?.contains(document.activeElement)) setHidden(false);
      else if (Math.abs(y - previous) > 8) setHidden(y > previous);
      if (Math.abs(y - previous) > 8) previous = y;
      let index = 0;
      const threshold = Math.min(220, window.innerHeight * 0.3);
      chapters.forEach((chapter, i) => {
        if ((document.getElementById(chapter.id)?.getBoundingClientRect().top ?? Infinity) <= threshold) index = i;
      });
      setActive(index);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [chapters]);

  useEffect(() => {
    if (!open) return;
    const outside = (event: PointerEvent) => {
      if (!menu.current?.contains(event.target as Node)) setOpen(false);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key === "Escape") { setOpen(false); trigger.current?.focus(); }
    };
    document.addEventListener("pointerdown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, [open]);

  return <>
    <div ref={header} className="project-top-navigation" data-hidden={hidden} onFocus={() => setHidden(false)}>
      <SiteHeader active="work" />
    </div>
    <nav ref={menu} className="project-position" data-reading={active > 0} aria-label={`${project} chapters`}>
      <Link className="project-position-back" href="/#work">← Back</Link>
      <button ref={trigger} type="button" aria-expanded={open} aria-controls="project-chapter-menu" onClick={() => setOpen(!open)}>
        <span>{chapters[active].label}</span><span aria-hidden="true">{open ? "−" : "⌃"}</span>
      </button>
      <div id="project-chapter-menu" data-open={open}>
        {chapters.slice(1).map((chapter, index) => <a key={chapter.id} href={`#${chapter.id}`} aria-current={active === index + 1 ? "location" : undefined} onClick={() => { setOpen(false); if (window.innerWidth < 1280) trigger.current?.focus(); }}>
          {chapter.label}
        </a>)}
      </div>
    </nav>
  </>;
}

