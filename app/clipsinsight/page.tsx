import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, CaseNav } from "../CaseNav";
import { CaseHeader, Intro, NextCase } from "../DesignCase";
import { CompareScreens, DemoButton, ScreenTour, ZoomImage } from "./CaseInteractions";
import { RankingDemo } from "./RankingDemo";
import "./story.css";

export const metadata: Metadata = {
  title: "ClipsInsight Case Study - Suowei Wu",
  description: "I redesigned a TikTok analytics tool so creators could find their highest-engagement video in five seconds.",
};

const chapters = [
  ["context", "Overview"], ["challenge", "The problem"], ["bulk-analysis", "Bulk analysis"],
  ["single-analysis", "Single analysis"], ["outcome", "Results"], ["comparable-content", "Next steps"],
] as const;

function Opening() {
  return (
    <>
      <CaseHeader />
      <section className="ci-cover dc-wide" aria-labelledby="ci-title">
        <div className="ci-art">
          <Image src="/work/clips-glass-v1.jpg" width={1536} height={1024} unoptimized priority alt="" />
          <svg className="ci-flash" viewBox="0 0 78 74" fill="none" aria-hidden="true">
            <path d="M12 7Q20 31 15 47M30 49Q45 24 59 16M40 63Q57 59 71 61" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
          </svg>
          <DemoButton variant="glass" />
        </div>
        <div className="ci-lead">
          <Link className="dc-back" href="/#work"><Arrow direction="back" /> Selected work</Link>
          <div>
            <p className="dc-kicker"><span className="ci-pulse" aria-hidden="true"><i/><i/><i/><i/><i/></span>Product design <span>/</span> 01 of 04</p>
            <h1 id="ci-title">ClipsInsight</h1>
            <p className="dc-deck">Helping TikTok creators find their most engaging video in <a href="#outcome">5 seconds<svg viewBox="0 0 158 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9Q61-2 155 6Q64 4 9 12Z" fill="currentColor" /></svg></a>.</p>
            <DemoButton variant="cover" />
          </div>
        </div>
      </section>
      <dl className="dc-meta dc-wrap" id="overview">
        <div><dt>My role</dt><dd>Product Design Intern</dd></div>
        <div><dt>Timeline</dt><dd>Nov 2025 – Mar 2026</dd></div>
        <div><dt>Scope</dt><dd>Research, UX/UI, frontend</dd></div>
        <div><dt>Tools</dt><dd>Figma, Claude Code</dd></div>
      </dl>
    </>
  );
}

export default function ClipsInsightPage() {
  return (
    <main className="dc-study" id="context">
      <Opening />
      <CaseNav project="ClipsInsight" chapters={chapters} />
      <article>
        <section className="dc-wrap dc-block" id="challenge">
          <Intro number="01" label="The problem" title="Which video came out on top?">
            <p>In interviews, TikTok beauty creators told me how hard it was to find their best video. Each card showed 12 fields. Engagement rate sat four rows down, in the same faint type as everything else.</p>
            <p>I redesigned and shipped the Engagement Analyzer, from the first user flows in Figma to the frontend. My first change was to give creators <strong>one list they could compare at a glance.</strong></p>
          </Intro>
          <CompareScreens />
        </section>

        <section className="dc-wrap dc-block" id="bulk-analysis">
          <Intro number="02" label="Bulk analysis" title="The right ranking depends on the question.">
            <p>For a batch of up to 100 links, I put the average, the leader and the performance split above the list. Creators could then rank individual videos or explore groups.</p>
            <p>Try switching the sort below. Engagement rate measures interactions relative to views. Views per follower shows how far a video reached relative to the account’s size.</p>
          </Intro>
          <div id="bulk-comparison">
            <RankingDemo />
            <p className="dc-caption">Interactive reconstruction using five videos from a 20-video example. The two measures reverse their order.</p>
          </div>
          <ScreenTour mode="bulk" />
        </section>

        <section className="dc-wrap dc-block" id="single-analysis">
          <Intro number="03" label="Single analysis" title="Is this a good result for my account?">
            <p>With one video, creators wanted a point of reference. I moved four signals to the top and paired each value with a label, so creators could read its status even without color.</p>
            <p>The team and I used provisional references for different follower counts. I kept the supporting numbers close enough for creators to check the interpretation.</p>
          </Intro>
          <ScreenTour mode="single" />
        </section>

        <section className="ci-impact" id="outcome" aria-labelledby="ci-result">
          <div className="dc-wrap">
            <p className="dc-kicker"><b>04</b>Task testing</p>
            <div className="ci-impact-grid">
              <div>
                <h2 id="ci-result">From a minute to five seconds.</h2>
                <p>In testing with approximately 20 people, the time to identify the highest-engagement video fell from one minute to five seconds. We measured how quickly people could find a video. We didn’t measure any change in engagement.</p>
              </div>
              <div className="ci-chart" aria-label="Time to find the highest-engagement video">
                {[60, 5].map(seconds => (
                  <div key={seconds}>
                    <div>{seconds === 60 ? "Original" : "Redesign"}<strong>{seconds} <span>sec</span></strong></div>
                    <div className="ci-ticks" aria-hidden="true">{Array.from({length:60}, (_, i) => <i key={i} data-filled={i < seconds} />)}</div>
                  </div>
                ))}
              </div>
            </div>
            <details>
              <summary>What I still need to validate</summary>
              <p>The batch average describes the videos someone selected. The outside references are a separate question. Bulk used a fixed 2–4% engagement range, while Single used 2025 beauty data by follower tier. Our team drew on Dash Social, Rival IQ and WebFX. I’d verify how those sources calculate engagement, align the two workflows and test whether creators understand the labels.</p>
            </details>
          </div>
        </section>

        <section className="dc-wrap dc-block ci-concept" id="comparable-content">
          <Intro number="05" label="Next iteration" title="What would you try in the next video?">
            <p>Creators asked for comparisons with similar videos. I prototyped a side-by-side view of two skincare posts. One opens with the product, the other with a reaction.</p>
            <p>The gap between 20.9% and 22.1% gives the creator an idea to test. Would showing the reaction first make a difference? The matching feature is still a concept.</p>
          </Intro>
          <ZoomImage file="comparable-high-performing-prototype.png" width={1537} height={752}
            title="Concept prototype" alt="Two skincare video openings compared by engagement, hook and content structure, with a suggestion to test a reaction first." />
        </section>
      </article>
      <NextCase href="/srd-website-redesign" image="/work/srd-campus-v1.jpg" title="UW Survey Research Division" number="02" />
    </main>
  );
}
