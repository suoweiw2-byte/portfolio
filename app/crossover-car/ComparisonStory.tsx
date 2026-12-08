"use client";

import { useState } from "react";

const comparisons = [
  {
    label: "Fuel & space",
    src: "comparison-cost-space-annotated.svg",
    height: 592,
    explanation: "Fuel economy, vehicle length, and cargo configurations clarify the space trade-off.",
    alt: "Supporting specification rows compare combined fuel economy, vehicle length, and cargo space in aligned Kia and Toyota columns. Fine lines identify fuel economy and the cargo configurations needed to interpret the figures.",
  },
  {
    label: "Evidence & value",
    src: "comparison-evidence-annotated.svg",
    height: 660,
    explanation: "Positive records leave condition unverified. Price savings still depend on inspection and tire costs.",
    alt: "Annotated vehicle-confidence and deal-value assessments. History records leave mechanical condition unverified; value depends on inspection and the Toyota’s estimated tire expense.",
  },
] as const;

function ComparisonFigure({ src, height, alt }: { src: string; height: number; alt: string }) {
  return (
    <figure className="car-check-figure car-comparison-figure">
      <div className="car-check-figure-scroll" role="region" aria-label="Annotated Comparison interface — scroll horizontally on small screens" tabIndex={0}>
        <a href={`/crossover-car/${src}`} target="_blank" rel="noreferrer" aria-label="Open this Comparison detail at full size">
          {/* eslint-disable-next-line @next/next/no-img-element -- Original outlined SVG interface and vector annotations. */}
          <img src={`/crossover-car/${src}`} width={1064} height={height} alt={alt} loading="lazy" />
        </a>
      </div>
      <figcaption className="car-check-mobile-hint">Swipe to read. Tap to open the vector view.</figcaption>
    </figure>
  );
}

export function ComparisonStory() {
  const [active, setActive] = useState(0);
  const comparison = comparisons[active];

  return (
    <div className="car-evidence-compact">
      <ComparisonFigure src="comparison-focused-annotated.svg" height={576}
        alt="Aligned vehicle prices and seating criteria show that both cars meet the four-person everyday requirement, while only the Kia accommodates the preferred six occupants. Inspection gaps and the Toyota’s estimated tire expense remain visible beside the next actions." />
      <details className="car-evidence-details">
        <summary>View supporting evidence</summary>
        <div className="car-evidence-details-body">
          <div className="car-evidence-switch car-check-switch" role="group" aria-label="Choose a Comparison explanation">
            {comparisons.map((item, index) => (
              <button key={item.label} type="button" aria-pressed={active === index} aria-controls="comparison-detail" onClick={() => setActive(index)}>{item.label}</button>
            ))}
          </div>
          <div id="comparison-detail" className="car-check-detail">
            <p className="car-check-explanation" aria-live="polite">{comparison.explanation}</p>
            <ComparisonFigure src={comparison.src} height={comparison.height} alt={comparison.alt} />
          </div>
          <a className="car-check-full-view" href="/crossover-car/comparison-full-page.svg" target="_blank" rel="noreferrer">View the complete comparison ↗</a>
        </div>
      </details>
    </div>
  );
}
