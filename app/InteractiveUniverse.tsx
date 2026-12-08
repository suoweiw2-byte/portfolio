"use client";

import Image from "next/image";

const staticStars = [
  [9, 18, "star-orange"], [18, 72, "star-blue"], [27, 11, "star-navy"],
  [39, 83, "star-orange"], [51, 8, "star-blue"], [63, 78, "star-navy"],
  [73, 13, "star-orange"], [86, 67, "star-blue"], [94, 25, "star-navy"],
] as const;

export function InteractiveUniverse() {
  return (
    <div className="universe" aria-label="Interactive hand-drawn solar system with orbit labels.">
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />

      {staticStars.map(([left, top, color], index) => (
        <span
          className={`coded-star ${color}`}
          key={`${left}-${top}`}
          style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${index * -0.4}s` }}
        >
          ✦
        </span>
      ))}

      <div className="main-planet">
        <Image src="/planet-interactive-v2.png" alt="Golden hand-drawn ringed planet" fill priority unoptimized style={{ objectFit: "contain" }} />
      </div>

      <span className="mini-planet mini-green" />
      <span className="mini-planet mini-blue" />
      <span className="mini-planet mini-purple" />
      <span className="mini-planet mini-coral" />

      <div className="rocket-layer">
        <Image src="/rocket-interactive.png" alt="Hand-drawn rocket" fill unoptimized />
      </div>

      <span className="note note-one">Product Thinking</span>
      <span className="note note-two">UX Research</span>
      <span className="note note-three">AI Experience</span>
    </div>
  );
}
