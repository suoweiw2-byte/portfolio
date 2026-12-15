"use client";

import { useLayoutEffect, useRef, useState } from "react";
import "./ranking-demo.css";

// The first five visible entries in performance-context-03, with original video IDs.
const videos = [
  { id: 1, handle: "mrbeast", er: 73.47, vf: 0.54 },
  { id: 20, handle: "jennierubyjane", er: 24.38, vf: 1.32 },
  { id: 2, handle: "hidden.treasure107", er: 17.12, vf: 31.25 },
  { id: 12, handle: "jia_usa79", er: 9.80, vf: 38.62 },
  { id: 5, handle: "newborn24h", er: 7.94, vf: 44.12 },
];

const metrics = [
  { key: "er", label: "Engagement rate", unit: "%" },
  { key: "vf", label: "Views / followers", unit: "×" },
] as const;

export function RankingDemo() {
  const [metric, setMetric] = useState<(typeof metrics)[number]>(metrics[0]);
  const list = useRef<HTMLOListElement>(null);
  const positions = useRef(new Map<Element, number>());
  const ranked = [...videos].sort((a, b) => b[metric.key] - a[metric.key]);

  function rankBy(next: typeof metric) {
    if (next === metric) return;
    for (const row of Array.from(list.current!.children)) {
      positions.current.set(row, row.getBoundingClientRect().top);
    }
    setMetric(next);
  }

  // Move the keyed rows from their last visible positions, even mid-transition.
  useLayoutEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    positions.current.forEach((top, row) => {
      row.getAnimations().forEach(animation => animation.cancel());
      const shift = top - row.getBoundingClientRect().top;
      if (shift && !reduceMotion) {
        row.animate([{ transform: `translateY(${shift}px)` }, { transform: "none" }],
          { duration: 440, easing: "cubic-bezier(.22, .8, .25, 1)" });
      }
    });
    positions.current.clear();
  }, [metric]);

  return (
    <div className="ci-rank-stage">
      <div className="ci-rank-panel">
        <div className="ci-rank-toolbar">
          <span className="ci-rank-label">
            <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
              <path d="M3 6h18M3 12h12M3 18h6" />
            </svg>
            Rank by
          </span>
          <div className="ci-rank-switch" role="group" aria-label="Rank videos by">
            {metrics.map(option => (
              <button type="button" key={option.key} aria-pressed={metric === option} onClick={() => rankBy(option)}>
                {option.label}
              </button>
            ))}
          </div>
        </div>
        <ol ref={list} className="ci-rank-list" aria-label={`Videos by ${metric.label.toLowerCase()}, highest first`}>
          {ranked.map((video, index) => (
            <li className="ci-rank-row" key={video.id}>
              <span className="ci-rank-place" aria-hidden="true">{index + 1}</span>
              <span className="ci-rank-account">@{video.handle}<small>Video #{video.id}</small></span>
              <span className="ci-rank-track" aria-hidden="true">
                <span style={{ transform: `scaleX(${video[metric.key] / ranked[0][metric.key]})` }} />
              </span>
              <span className="ci-rank-score">{video[metric.key].toFixed(2)}{metric.unit}</span>
            </li>
          ))}
        </ol>
      </div>
      <div className="ci-rank-note" role="status">
        {metric.key === "er"
          ? "Video #1 leads on engagement rate but ranks fifth by views per follower."
          : "Video #5 jumps from fifth to first when ranked by views per follower."}
      </div>
    </div>
  );
}
