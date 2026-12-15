"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useState, type ReactNode } from "react";
import { dataStories } from "./data-stories";
import { projects } from "./projects";
import { FilmButton } from "./FilmButton";
import { films } from "./films";

const filters = [
  { id: "work", label: "All" },
  { id: "work-design", label: "Design" },
  { id: "work-content", label: "Film" },
  { id: "work-data", label: "Data" },
] as const;

type Filter = typeof filters[number]["id"];

const covers = {
  clips: "/work/clips-glass-v1.jpg",
  srd: "/work/srd-campus-v1.jpg",
  car: "/work/crossover-studio-v1.jpg",
  portfolio: "/portfolio-website/about-cover.jpg",
  "nba-attendance": "/nba-attendance-cover.png",
};

const designs = projects.map(project => ({ category: "work-design", ...project } as const));
const videos = films.map(film => ({ category: "work-content", ...film } as const));
const stories = dataStories.map(story => ({ category: "work-data", ...story } as const));
const work = [designs[0], videos[0], designs[1], ...stories, designs[2], ...videos.slice(1), ...designs.slice(3)];

function Caption({ label, title }: { label: string; title: string }) {
  return (
    <span className="harbor-caption">
      <span>{label}</span>
      <span className="harbor-project-title">{title}</span>
    </span>
  );
}

export function PortfolioSections({ children }: { children: ReactNode }) {
  // Client-side links back from a case study can update the URL without setting :target.
  const [section, setSection] = useState<Filter | "about" | undefined>();
  useLayoutEffect(() => {
    function readSection() {
      const selected = filters.find(filter => window.location.hash === "#" + filter.id);
      setSection(window.location.hash === "#about" ? "about" : selected?.id);
    }
    readSection();
    // The router can commit the new URL just after mounting this component.
    const frame = requestAnimationFrame(readSection);
    window.addEventListener("hashchange", readSection);
    window.addEventListener("popstate", readSection);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("hashchange", readSection);
      window.removeEventListener("popstate", readSection);
    };
  }, []);
  const view = section && (section === "about" ? "about" : "work");
  return (
    <div className="harbor-width" data-view={view}>
      <nav className="harbor-pages" aria-label="Portfolio sections">
        <a href="#top">← Back to home</a>
        <a href="#work">Work</a>
        <a href="#about">About</a>
      </nav>
      <WorkIndex active={section && section !== "about" ? section : "work"} onFilter={id => {
        setSection(id);
        window.history.replaceState(window.history.state, "", "#" + id);
      }} />
      {children}
    </div>
  );
}

function WorkIndex({ active, onFilter }: { active: Filter; onFilter: (id: Filter) => void }) {
  const visible = work.filter(item => active === "work" || item.category === active);

  return (
    <section className="harbor-work" id="work" aria-labelledby="harbor-work-title">
      <header>
        <h2 id="harbor-work-title">Selected Work</h2>
        <div className="harbor-filters" role="group" aria-label="Filter selected work">
          {filters.map(({ id, label }) => (
            <button type="button" id={id === "work" ? undefined : id} key={id}
              aria-pressed={active === id} onClick={() => onFilter(id)}>
              {label}<sup>{id === "work" ? work.length : work.filter(item => item.category === id).length}</sup>
            </button>
          ))}
        </div>
      </header>
      <div className="harbor-grid" aria-live="polite">
        {visible.map(item => {
          if (item.category === "work-content") {
            return (
              <article key={item.id}>
                <FilmButton film={item}>
                  <span className="harbor-cover">
                    <Image src={item.cover ?? `https://i.ytimg.com/vi/${item.id}/maxresdefault.jpg`} alt="" fill unoptimized />
                    {!item.href && <span className="harbor-play" aria-hidden="true">▶</span>}
                    <span className="harbor-runtime">{item.duration}</span>
                  </span>
                  <Caption label={item.genre} title={item.title} />
                </FilmButton>
              </article>
            );
          }
          const card = <>
            <span className="harbor-cover">
              <Image src={covers[item.kind]} alt="" fill unoptimized />
            </span>
            <span className="harbor-details">
              <Caption label={item.discipline} title={item.title} />
              <span className="harbor-summary">
                {item.kind === "portfolio"
                  ? "How I built the previous version of this site, from a hand-drawn solar system to a simpler way to browse case studies."
                  : item.description}
              </span>
            </span>
          </>;
          return (
            <article key={item.kind} className={`harbor-${item.kind}`}>
              {item.href ? <Link href={item.href}>{card}</Link> : card}
            </article>
          );
        })}
      </div>
    </section>
  );
}
