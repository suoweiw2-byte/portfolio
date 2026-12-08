"use client";

import { useEffect, useState } from "react";

const chapters = [
  { id: "context", label: "Context" },
  { id: "decisions", label: "Decisions" },
  { id: "experience", label: "Experience" },
  { id: "outcome", label: "Outcome" },
];

export function ChapterIndicator() {
  const [activeChapter, setActiveChapter] = useState("context");

  useEffect(() => {
    const sections = chapters
      .map((chapter) => document.getElementById(chapter.id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActiveChapter(visible[0].target.id);
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: 0 },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <nav className="srd-chapter-indicator" aria-label="Case study chapters">
      <span className="srd-chapter-kicker">On this page</span>
      {chapters.map((chapter, index) => (
        <a
          className={activeChapter === chapter.id ? "active" : undefined}
          href={`#${chapter.id}`}
          key={chapter.id}
          aria-current={activeChapter === chapter.id ? "location" : undefined}
        >
          <i>{String(index + 1).padStart(2, "0")}</i>
          {chapter.label}
        </a>
      ))}
    </nav>
  );
}
