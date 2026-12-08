"use client";

import { useEffect, useState } from "react";

type Chapter = { id: string; label: string };

export function CaseNavigation({ project, chapters }: { project: string; chapters: Chapter[] }) {
  const [active, setActive] = useState(chapters[0]?.id);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        let current = chapters[0]?.id;
        for (const chapter of chapters) {
          const section = document.getElementById(chapter.id);
          if (section && section.getBoundingClientRect().top <= 195) current = chapter.id;
        }
        setActive(current);
      });
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => { window.removeEventListener("scroll", update); cancelAnimationFrame(frame); };
  }, [chapters]);

  return (
    <nav className="case-navigation" aria-label={`${project} chapters`}>
      <a className="case-navigation-project" href="#context">{project}</a>
      <div>{chapters.map((chapter, index) => (
        <a href={`#${chapter.id}`} key={chapter.id} aria-current={active === chapter.id ? "location" : undefined}>
          <span>{String(index + 1).padStart(2, "0")}</span>{chapter.label}
        </a>
      ))}</div>
    </nav>
  );
}
