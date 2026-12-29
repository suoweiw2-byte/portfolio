"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

export function Arrow({ direction = "external" }: { direction?: "external" | "back" | "next" | "up" }) {
  return <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path transform={`rotate(${{external:-45,back:180,next:0,up:-90}[direction]} 12 12)`} d="M3 12h18m-7-7 7 7-7 7" />
  </svg>;
}

export function CaseNav({ project, chapters }: {
  project: string; chapters: readonly (readonly [string, string])[];
}) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const nav = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const sections = chapters.map(([id]) => document.getElementById(id)!);
    const header = nav.current!;
    const update = () => {
      const top = window.scrollY;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      const current = sections.reduce((a, s, i) => s.getBoundingClientRect().top <= 125 ? i : a, 0);
      // A short closing section may never reach the top of a tall viewport.
      setActive(total > 0 && top >= total - 1 ? chapters.length - 1 : current);
      const visible = document.getElementById("overview")!.getBoundingClientRect().bottom < 86;
      header.hidden = !visible;
      if (!visible) setOpen(false);
      header.style.setProperty("--read", String(top / Math.max(1, total)));
    };
    update();
    window.addEventListener("scroll", update, { passive:true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [chapters]);
  return (
    <nav className="dc-nav" aria-label={`${project} chapters`} ref={nav} hidden
      onKeyDown={e => { if (e.key === "Escape") { setOpen(false); toggle.current?.focus(); } }}
      onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
      <div className="dc-wide">
        <Link href="/#work"><Arrow direction="back" /> Work</Link>
        <button ref={toggle} type="button" aria-expanded={open} aria-controls="dc-sections" onClick={() => setOpen(!open)}>
          {chapters[active][1]} <span aria-hidden="true">{open ? "−" : "+"}</span>
        </button>
        <div id="dc-sections" data-open={open}>
          {chapters.map(([id, label], i) =>
            <a key={id} href={`#${id}`} aria-current={active === i ? "location" : undefined}
              onClick={() => setOpen(false)}>{label}</a>)}
        </div>
        <a href="#context" aria-label="Back to top" onClick={() => setOpen(false)}><Arrow direction="up" /></a>
      </div>
    </nav>
  );
}
