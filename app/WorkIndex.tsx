"use client";

import Image from "next/image";
import Link from "next/link";
import { useLayoutEffect, useState, type ReactNode } from "react";
import { dataStories } from "./data-stories";
import { projects } from "./projects";
import { FilmButton } from "./FilmButton";
import { films } from "./films";
import { NameMark } from "./PosterType";
import { Arrow } from "./CaseNav";
import { ClipsCover } from "./ClipsCover";
import { clipsLogo } from "./clipsinsight/preview";
import { WinsCover } from "./WinsCover";

const filters = [
  { id: "work", label: "All" },
  { id: "work-design", label: "Design" },
  { id: "work-content", label: "Film" },
  { id: "work-data", label: "Data" },
] as const;

type Filter = typeof filters[number]["id"];

const covers = {
  clips: clipsLogo,
  srd: "/srd/quad-spring.webp",
  car: "/crossover-car/coast.webp",
  portfolio: "/portfolio-website/about-cover.jpg",
};

const designs = projects.map(project => ({ category: "work-design", ...project } as const));
const videos = films.map(film => ({ category: "work-content", ...film } as const));
const stories = dataStories.map(story => ({ category: "work-data", ...story } as const));
const work = [designs[0], videos[0], designs[1], ...stories, designs[2], ...videos.slice(1), ...designs.slice(3)];

function Caption({ label, title, detail }: { label: string; title: string; detail?: string }) {
  return (
    <span className="harbor-caption">
      <span className="harbor-project-title">{title}</span>
      <span className="harbor-discipline">{label}</span>
      {detail && <span className="harbor-summary">{detail}</span>}
      <span className="harbor-open"><Arrow /></span>
    </span>
  );
}

function LayoutSwitch({ compact, change }: { compact: boolean; change: (compact: boolean) => void }) {
  return (
    <div className="harbor-layout" role="group" aria-label="Project layout">
      <button type="button" aria-label="Gallery view" title="Gallery view" aria-pressed={!compact} onClick={() => change(false)}>
        <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
          <rect x="1" y="1" width="7.5" height="7.5" rx="1" /><rect x="11.5" y="1" width="7.5" height="7.5" rx="1" />
          <rect x="1" y="11.5" width="7.5" height="7.5" rx="1" /><rect x="11.5" y="11.5" width="7.5" height="7.5" rx="1" />
        </svg>
      </button>
      <button type="button" aria-label="Index view" title="Index view" aria-pressed={compact} onClick={() => change(true)}>
        <svg viewBox="0 0 20 20" stroke="currentColor" strokeWidth="2" fill="none" aria-hidden="true">
          <path d="M1 3h3m2 0h13M1 10h3m2 0h13M1 17h3m2 0h13" />
        </svg>
      </button>
    </div>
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
        <a href="#top" aria-label="Back to home"><NameMark /></a>
        <a href="#work" aria-current={view === "work" ? "page" : undefined}>Work</a>
        <a href="#about" aria-current={view === "about" ? "page" : undefined}>About</a>
        <a href="/Suowei-Wu-Resume.pdf" target="_blank" rel="noreferrer">Resume <Arrow /></a>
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
  const [compact, setCompact] = useState(false);
  const visible = work.filter(item => active === "work" || item.category === active);

  return (
    <section className="harbor-work" id="work" aria-labelledby="harbor-work-title">
      <header>
        <h2 id="harbor-work-title">Selected <em>Work</em></h2>
        <div className="harbor-filters" role="group" aria-label="Filter selected work">
          {filters.map(({ id, label }) => (
            <button type="button" id={id === "work" ? undefined : id} key={id}
              aria-pressed={active === id} onClick={() => onFilter(id)}>
              {label}<sup>{id === "work" ? work.length : work.filter(item => item.category === id).length}</sup>
            </button>
          ))}
        </div>
        <LayoutSwitch compact={compact} change={setCompact} />
      </header>
      <div className="harbor-grid" data-layout={compact ? "index" : "gallery"} data-filter={active} aria-live="polite">
        {visible.map(item => {
          if (item.category === "work-content") {
            return (
              <article key={item.id} className="harbor-film">
                <FilmButton film={item}>
                  <span className="harbor-cover">
                    <Image src={item.cover ?? `https://i.ytimg.com/vi/${item.id}/maxresdefault.jpg`} alt="" fill unoptimized />
                    <span className="harbor-runtime"><svg viewBox="0 0 12 14" fill="currentColor" aria-hidden="true"><path d="M1 1L11 7 1 13Z" /></svg>{item.duration}</span>
                  </span>
                  <Caption label={item.genre} title={item.title} />
                </FilmButton>
              </article>
            );
          }
          if (item.kind === "clips" && !compact) {
            return (
              <article key={item.kind} className="harbor-clips">
                <Link href={item.href}>
                  <ClipsCover />
                  <span className="work-feature-foot">
                    <span>{item.discipline}<span className="work-year"> · {item.year}</span></span>
                    <span>View case study <Arrow /></span>
                  </span>
                </Link>
              </article>
            );
          }
          const card = <>
            <span className="harbor-cover">
              {item.kind === "nba-attendance"
                ? <WinsCover />
                : <Image src={covers[item.kind]} alt="" fill unoptimized />}
              {item.kind === "srd" && <Image className="harbor-srd-mark" src="/srd/srd-mark.png" width={1283} height={485} unoptimized alt="" />}
            </span>
            <Caption label={item.discipline} title={item.title} detail={item.kind === "portfolio"
              ? "I built the previous version of this site around a hand-drawn solar system, then simplified how visitors browse projects."
              : item.description} />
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
