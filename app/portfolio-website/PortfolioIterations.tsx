"use client";

import { useState } from "react";

const iterations = [
  {
    label: "Three-column experiment", src: "/portfolio-website/work-three-columns.jpg", width: 1265, height: 712,
    alt: "An earlier local Selected Work layout places three project covers side by side, combining interface crops and decorative compositions.",
    caption: "Local experiment · October 4, 2026. Three equal columns gave the projects consistent space, but the covers mixed several visual treatments.",
  },
  {
    label: "Simplified project rows", src: "/portfolio-website/work-quiet-rows.jpg", width: 1265, height: 1050,
    alt: "A subsequent local layout places each project title and short description beside a larger, real interface crop in a quiet row layout.",
    caption: "Local revision · October 5, 2026. A row for each project, quieter backgrounds, and real screenshots brought the work into focus. The current homepage further refines the image scale and alternates the rows.",
  },
] as const;

export function PortfolioIterations() {
  const [active, setActive] = useState(0);
  const iteration = iterations[active];

  return (
    <figure className="portfolio-iterations portfolio-evidence-card">
      <div className="portfolio-iteration-switch" role="group" aria-label="Explore Selected Work layout iterations">
        {iterations.map((item, index) => (
          <button key={item.src} type="button" aria-pressed={active === index} aria-controls="portfolio-iteration-image" onClick={() => setActive(index)}>{item.label}</button>
        ))}
      </div>
      <div className="portfolio-iteration-stage" id="portfolio-iteration-image">
        <a href={iteration.src} target="_blank" rel="noreferrer" aria-label={`Open full-size image: ${iteration.label}`}>
          {/* eslint-disable-next-line @next/next/no-img-element -- Show the actual saved layout without synthesizing evidence. */}
          <img src={iteration.src} width={iteration.width} height={iteration.height} alt={iteration.alt} loading="lazy" />
        </a>
      </div>
      <figcaption aria-live="polite">{iteration.caption}</figcaption>
    </figure>
  );
}
