"use client";

import { useState } from "react";

type EvidenceView = {
  label: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  crop?: { x: number; y: number; width: number; height: number };
};

/** Frame original product screenshots without altering the underlying UI. */
export function CarEvidence({ views }: { views: EvidenceView[] }) {
  const [active, setActive] = useState(0);
  const view = views[active];
  return (
    <figure className="car-evidence">
      <div className="car-evidence-switch" role="group" aria-label={`Choose the ${views[0].label} view`}>
        {views.map((item, index) => (
          <button key={item.label} type="button" aria-pressed={active === index} onClick={() => setActive(index)}>{item.label}</button>
        ))}
      </div>
      <div className="car-evidence-stage">
        <div className="car-evidence-scroll" role="region" aria-label={`${view.label} screenshot — scroll horizontally on small screens`} tabIndex={0}>
          <a className={`car-evidence-image${view.crop ? " car-evidence-crop" : ""}`} href={`/crossover-car/${view.src}`} target="_blank" rel="noreferrer" aria-label={`Open ${view.label} at full size`}
            style={view.crop ? { aspectRatio: `${view.crop.width} / ${view.crop.height}` } : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Original UI evidence, cropped only for presentation. */}
            <img key={`${view.src}-${view.label}`} src={`/crossover-car/${view.src}`} width={view.width} height={view.height} loading="lazy" alt={view.alt}
              style={view.crop ? { width: `${view.width / view.crop.width * 100}%`, left: `${-view.crop.x / view.crop.width * 100}%`, top: `${-view.crop.y / view.crop.height * 100}%` } : undefined} />
          </a>
        </div>
      </div>
      <figcaption aria-live="polite">{view.caption}<span className="car-mobile-hint">Swipe across the UI to read details. Tap to open the full image.</span></figcaption>
    </figure>
  );
}
