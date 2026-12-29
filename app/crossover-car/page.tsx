import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, CaseNav } from "../CaseNav";
import { CaseHeader, Intro, NextCase } from "../DesignCase";
import { DriveStory } from "./DriveStory";
import { CaseProcess } from "./CaseProcess";
import "./drive.css";
import "./process.css";

export const metadata: Metadata = {
  title: "Crossover Car Case Study — Suowei Wu",
  description: "I led the design of three AI tools for first-time used-car buyers. A $13,300 price gap and a missing inspection shaped how I presented two options.",
};

const chapters = [
  ["gap", "Problem"], ["research", "Research"], ["synthesis", "Challenge"], ["iterations", "Iteration"],
  ["match", "AutoMatch"], ["check", "AutoCheck"], ["compare", "Comparison"],
  ["outcome", "Outcome"], ["reflection", "Reflection"],
] as const;

function Opening() {
  return (
    <>
      <CaseHeader />
      <section className="drv-cover dc-wide" aria-labelledby="drv-title">
        <Image src="/crossover-car/coast.webp" alt="A dark blue SUV on the Pacific coast at sunset." fill priority unoptimized />
        <Link href="/#work" className="dc-back"><Arrow direction="back" /> Selected work</Link>
        <div>
          <p className="dc-kicker"><i aria-hidden="true" />AI interaction design <span>/</span> 03 of 04</p>
          <h1 id="drv-title">Crossover <em>Car</em></h1>
          <p className="drv-deck">I led the design of three AI tools to help first-time buyers decide which used cars to test-drive.</p>
          <a className="drv-cta" href="#gap">Read the case study <Arrow direction="next" /></a>
        </div>
      </section>
      <dl className="dc-meta dc-wrap" id="overview">
        <div><dt>My role</dt><dd>UX/UI Designer · AI Feature Lead</dd></div>
        <div><dt>Team</dt><dd>Four designers</dd></div>
        <div><dt>Year</dt><dd>2026</dd></div>
        <div><dt>Status</dt><dd>Academic prototype · Figma</dd></div>
      </dl>
    </>
  );
}

export default function CrossoverCarPage() {
  return (
    <main className="dc-study drive" id="context">
      <Opening />
      <CaseNav project="Crossover Car" chapters={chapters} />
      <article>
        <CaseProcess />
        <DriveStory />
        <section id="reflection" className="drv-outro dc-wrap dc-block">
          <Intro number="09" label="Reflection" title="My layout picked a winner.">
            <p>I called six seats optional, then gave the Kia the whole screen. That could make a third row look essential. I changed <a href="#match">AutoMatch to show both cars</a> so the family could weigh the $13,300 difference themselves.</p>
            <p><strong>What I’d test next</strong></p>
            <p>I’d compare the two layouts with first-time buyers. Can they explain when the extra seats matter and spot the missing inspection without a hint?</p>
          </Intro>
          <figure className="drv-first-match">
            <a href="/crossover-car/flow-recommendation.png" target="_blank" rel="noreferrer">
              <Image src="/crossover-car/flow-recommendation.png" alt="Open the original recommendation showing only the $37,800 Kia Telluride." width={801} height={628} unoptimized />
            </a>
            <figcaption>Earlier AutoMatch <a href="#match">See the revision <Arrow direction="up" /></a></figcaption>
          </figure>
          <details className="drv-sources">
            <summary>Original design files <span>Earlier prototype</span></summary>
            <div className="drv-originals">
              {[
                ["flow-summary.png","Buyer profile"], ["flow-recommendation.png","Recommendation"],
                ["autocheck-full-page.svg","AutoCheck report"], ["comparison-full-page.svg","Full comparison"],
              ].map(([file, label]) =>
                <a key={file} href={`/crossover-car/${file}`} target="_blank" rel="noreferrer">{label} <Arrow /></a>)}
            </div>
          </details>
        </section>
      </article>
      <NextCase href="/portfolio-website" image="/portfolio-website/about-cover.jpg" title="Personal Portfolio" number="04" />
    </main>
  );
}
