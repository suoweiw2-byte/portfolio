import Link from "next/link";
import type { ReactNode } from "react";
import { projectCount } from "./projects";
import "./project-impact.css";

type ProjectHeroProps = {
  title: string;
  number: string;
  facts: { label: string; value: string }[];
  image: { src: string; width: number; height: number; alt: string };
  captionLabel: string;
  caption: string;
  designHref: string;
  imageHref?: string;
  visual?: ReactNode;
  summary?: {
    headline: string;
    contribution: string;
    outcome: { label: string; value: string; detail: string; href: string; linkLabel: string };
  };
};

// All case studies share the ClipsInsight opening dimensions and responsive rules.
export function ProjectHero({ title, number, facts, image, captionLabel, caption, designHref, imageHref = designHref, visual, summary }: ProjectHeroProps) {
  const projectFacts = <dl className="car-project-facts">
    {facts.map(({ label, value }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
  </dl>;

  return (
    <header className={`car-hero project-hero-compact${summary ? " project-hero-with-impact" : ""}`} id="context">
      <div className="portfolio-case-breadcrumb"><Link href="/#work">← Selected work</Link><span>{number} / {projectCount}</span></div>
      <div className="car-hero-intro">
        {summary ? <div className="project-hero-story">
          <h1 className="project-hero-title">{title}</h1>
          <p className="project-hero-headline">{summary.headline}</p>
          <p className="project-hero-contribution">{summary.contribution}</p>
        </div> : <h1 className="project-hero-title">{title}</h1>}
        {summary ? <div className="project-hero-details">
          <div className="project-hero-outcome">
            <p className="project-hero-outcome-label">{summary.outcome.label}</p>
            <p className="project-hero-outcome-value">{summary.outcome.value}</p>
            <p className="project-hero-outcome-detail">{summary.outcome.detail}</p>
            <a href={summary.outcome.href}>{summary.outcome.linkLabel} <span aria-hidden="true">↓</span></a>
          </div>
          {projectFacts}
        </div> : projectFacts}
      </div>
      <figure className="car-hero-media">
        {visual ?? <a href={imageHref} aria-label={`Explore the ${title} design decisions`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Preserve the original project evidence. */}
          <img src={image.src} width={image.width} height={image.height} fetchPriority="high" alt={image.alt} />
        </a>}
        <figcaption>
          <span className="car-team-caption"><strong>{captionLabel}</strong><span>{caption}</span></span>
          <a href={designHref}>Explore the design ↓</a>
        </figcaption>
      </figure>
    </header>
  );
}
