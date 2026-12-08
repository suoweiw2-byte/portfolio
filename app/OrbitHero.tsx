"use client";

import Image from "next/image";
import { useRef } from "react";
import { workCategories } from "./work-categories";
import { CategoryArt } from "./CategoryArt";
import { SketchDecor } from "./SketchDecor";

export function OrbitHero() {
  const hero = useRef<HTMLElement>(null);
  return (
    <section className="orbit-hero orbit-hero-categories" id="top" ref={hero} aria-labelledby="orbit-hero-title"
      onPointerMove={event => {
        if (event.pointerType === "touch") return;
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty("--orbit-x", `${(event.clientX - bounds.left - bounds.width / 2) / bounds.width}`);
        event.currentTarget.style.setProperty("--orbit-y", `${(event.clientY - bounds.top - bounds.height / 2) / bounds.height}`);
      }}
      onPointerLeave={() => {
        hero.current?.style.setProperty("--orbit-x", "0");
        hero.current?.style.setProperty("--orbit-y", "0");
      }}>
      <div className="orbit-hero-art" aria-hidden="true">
        <svg viewBox="0 0 1200 760" preserveAspectRatio="none">
          <ellipse cx="600" cy="380" rx="560" ry="300" transform="rotate(-8 600 380)" />
          <ellipse cx="600" cy="380" rx="400" ry="340" transform="rotate(26 600 380)" />
          <ellipse cx="600" cy="380" rx="300" ry="170" transform="rotate(-3 600 380)" strokeDasharray="2 8" />
        </svg>
        <Image className="orbit-hero-planet" src="/planet-interactive-v2.png" alt="" width={300} height={300} priority unoptimized />
        <SketchDecor />
      </div>
      <div className="orbit-hero-core">
        <p className="orbit-hero-kicker">Suowei Wu · Design × Marketing · Seattle</p>
        <h1 id="orbit-hero-title"><b>From first glance</b> <span>to first click.</span></h1>
        <p className="orbit-hero-lead">I work where product meets marketing, turning creator data, brand stories, and complex information into experiences people notice, understand, and act on.</p>
        <div className="home-actions orbit-hero-actions">
          <a className="text-link" href="#work">Explore my work <span aria-hidden="true">↓</span></a>
          <a className="open-to-work" href="mailto:s01512549@gmail.com">Open to product design &amp; marketing roles</a>
        </div>
      </div>
      <ul className="orbit-projects orbit-categories" aria-label="Explore three work categories">
        {workCategories.map(category => (
          <li className={`orbit-card orbit-category orbit-category-${category.id}`} key={category.id}>
            <a href={`#work-${category.id}`}>
              <CategoryArt kind={category.id} />
              <span className="orbit-category-copy">
                <span className="orbit-card-meta">{category.number} / {category.short}</span>
                <strong>{category.title}</strong>
                <span className="orbit-category-note">{category.note}</span>
                <span className="orbit-category-link">Explore work <span aria-hidden="true">↗</span></span>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <p className="orbit-hero-note"><span>a little curiosity goes a long way</span><a href="#work">Three ways into my work <span aria-hidden="true">↓</span></a></p>
    </section>
  );
}
