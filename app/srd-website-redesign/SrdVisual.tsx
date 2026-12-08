"use client";

import { useId, useRef, useState } from "react";

type Panel = {
  label: string;
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  focus?: { x: number; y: number; width: number; height: number };
};

export function SrdVisual({ panels, label, scrollable = false, compact = false }: {
  panels: Panel[];
  label: string;
  scrollable?: boolean;
  compact?: boolean;
}) {
  const [active, setActive] = useState(0);
  const id = useId();
  const viewport = useRef<HTMLDivElement>(null);
  const panel = panels[active];
  const focus = panel.focus;
  const screenshot = (
    /* eslint-disable-next-line @next/next/no-img-element -- Show supplied UI evidence without recreating it. */
    <img key={panel.label} src={panel.src} width={panel.width} height={panel.height}
      alt={panel.alt} loading="lazy"
      style={focus ? { width: `${100 / focus.width}%`, left: `${-focus.x / focus.width * 100}%`, top: `${-focus.y / focus.height * 100}%` } : undefined} />
  );

  return (
    <figure className={`srd-visual${compact ? " srd-visual-compact" : ""}`}>
      {panels.length > 1 && <div className="srd-visual-switch" role="group" aria-label={label}>
        {panels.map((item, index) => <button key={item.label} type="button"
          aria-pressed={active === index} aria-controls={id} onClick={() => {
            setActive(index);
            viewport.current?.scrollTo({ top: 0, left: 0 });
          }}>{item.label}</button>)}
      </div>}
      <div className="srd-visual-stage srd-card" id={id}>
        <div ref={viewport} className={`srd-visual-viewport${scrollable ? " srd-visual-scroll" : ""}`}
          tabIndex={scrollable ? 0 : undefined} role={scrollable ? "region" : undefined}
          aria-label={scrollable ? `${panel.label} screenshot — scroll to inspect details` : undefined}>
          {focus ? (
            <div className="srd-visual-screen srd-visual-focus"
              style={{ aspectRatio: `${panel.width * focus.width} / ${panel.height * focus.height}` }}>
              {screenshot}
            </div>
          ) : (
            <a className="srd-visual-screen" href={panel.src} target="_blank" rel="noreferrer"
              aria-label={`Open ${panel.label} screenshot at full size`}>{screenshot}</a>
          )}
        </div>
      </div>
      <figcaption aria-live="polite">
        {scrollable && <span className="srd-visual-hint">Scroll to inspect the screenshot ↔</span>}
        {panel.caption}
      </figcaption>
    </figure>
  );
}
