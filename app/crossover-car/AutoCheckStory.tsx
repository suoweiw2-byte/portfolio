"use client";

import { useState } from "react";

const assessments = [
  {
    label: "Vehicle evidence",
    src: "autocheck-confidence-annotated.svg",
    height: 580,
    explanation: "Model-year data and VIN records provide context; an independent inspection is still needed to assess this car’s condition.",
    alt: "Annotated vehicle evidence table. Fine lines point to an unconfirmed reliability rating and the missing independent inspection, separating model-year data and VIN records from current condition.",
  },
  {
    label: "Deal value",
    src: "autocheck-value-annotated.svg",
    height: 612,
    explanation: "The listing sits below comparable prices; inspection, maintenance, and insurance still shape the cost assessment.",
    alt: "Annotated deal-value view. Fine lines identify the local price comparison and the ownership costs that still need an inspection or a personal insurance quote.",
  },
  {
    label: "Personal fit",
    src: "autocheck-fit-annotated.svg",
    height: 748,
    explanation: "The AutoMatch profile carries forward, with requirements, preferences, and unresolved repair risk kept distinct.",
    alt: "Annotated personal-fit view. Fine lines connect the assessment to the AutoMatch profile and identify the repair-risk priority that remains unassessed.",
  },
] as const;

function AnnotatedFigure({ src, height, alt }: { src: string; height: number; alt: string }) {
  return (
    <figure className="car-check-figure">
      <div className="car-check-figure-scroll" role="region" aria-label="Annotated AutoCheck interface — scroll horizontally on small screens" tabIndex={0}>
        <a href={`/crossover-car/${src}`} target="_blank" rel="noreferrer" aria-label="Open this AutoCheck detail at full size">
          {/* eslint-disable-next-line @next/next/no-img-element -- Font-independent vector UI with vector annotations. */}
          <img src={`/crossover-car/${src}`} width={964} height={height} alt={alt} loading="lazy" />
        </a>
      </div>
      <figcaption className="car-check-mobile-hint">Swipe to read. Tap to open the vector view.</figcaption>
    </figure>
  );
}

export function AutoCheckStory() {
  const [active, setActive] = useState(0);
  const assessment = assessments[active];
  return (
    <div className="car-evidence-compact">
      <AnnotatedFigure src="autocheck-focused-annotated.svg" height={502}
        alt="AutoCheck separates vehicle evidence, conditional deal value, and personal fit into three assessment cards. Fine lines connect these judgments and identify the missing-inspection warning beside the inspection-checklist action." />
      <details className="car-evidence-details">
        <summary>View supporting evidence</summary>
        <div className="car-evidence-details-body">
          <div className="car-evidence-switch car-check-switch" role="group" aria-label="Choose an AutoCheck assessment explanation">
            {assessments.map((item, index) => (
              <button key={item.label} type="button" aria-pressed={active === index} aria-controls="autocheck-assessment-detail" onClick={() => setActive(index)}>{item.label}</button>
            ))}
          </div>
          <div id="autocheck-assessment-detail" className="car-check-detail">
            <p className="car-check-explanation" aria-live="polite">{assessment.explanation}</p>
            <AnnotatedFigure src={assessment.src} height={assessment.height} alt={assessment.alt} />
          </div>
          <a className="car-check-full-view" href="/crossover-car/autocheck-full-page.svg" target="_blank" rel="noreferrer">View the complete AutoCheck assessment ↗</a>
        </div>
      </details>
    </div>
  );
}
