"use client";

import { useId, useState } from "react";

export type VisualPanel = {
  label: string;
  file: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  notes: string[];
  focus?: { x: number; y: number; width: number; height: number };
};

export function CaseVisual({ panels, scrollable = false }: { panels: VisualPanel[]; scrollable?: boolean }) {
  const [active, setActive] = useState(0);
  const id = useId();
  const panel = panels[active];
  const focus = panel.focus;

  return (
    <figure className="clips-visual">
      {panels.length > 1 && (
        <div className="clips-visual-switch" role="group" aria-label="Choose the interface view">
          {panels.map((item, index) => (
            <button key={item.label} type="button" aria-pressed={active === index} aria-controls={id} onClick={() => setActive(index)}>{item.label}</button>
          ))}
        </div>
      )}
      <div className="clips-visual-stage" id={id}>
        <div className={scrollable ? "clips-visual-scroll" : undefined} tabIndex={scrollable ? 0 : undefined} role={scrollable ? "region" : undefined} aria-label={scrollable ? `${panel.label} interface screenshot — scroll to see more rows` : undefined}>
          <a className={focus ? "clips-visual-focus" : "clips-visual-image"} href={`/clipsinsight/${panel.file}`} target="_blank" rel="noreferrer" aria-label={`Open ${panel.label} interface at full size`}
            style={focus ? { aspectRatio: `${panel.width * focus.width} / ${panel.height * focus.height}` } : undefined}>
            {/* eslint-disable-next-line @next/next/no-img-element -- Original project UI, optionally focused on the relevant evidence. */}
            <img src={`/clipsinsight/${panel.file}`} width={panel.width} height={panel.height} alt={panel.alt} loading="lazy"
              style={focus ? { width: `${100 / focus.width}%`, left: `${-focus.x / focus.width * 100}%`, top: `${-focus.y / focus.height * 100}%` } : undefined} />
          </a>
        </div>
      </div>
      <figcaption aria-live="polite">
        <p className="clips-visual-caption">{panel.caption}</p>
        <ul className="clips-visual-notes">{panel.notes.map(note => <li key={note}>{note}</li>)}</ul>
      </figcaption>
    </figure>
  );
}
