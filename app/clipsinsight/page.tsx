import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, CaseNav } from "../CaseNav";
import { CaseHeader, Intro, NextCase } from "../DesignCase";
import { CompareScreens, DemoButton, EntryPoints, BatchEvidence, GroupedEvidence, SingleEvidence, ConceptEvidence, InView } from "./CaseInteractions";
import { RankingDemo } from "./RankingDemo";
import { clipsLogo, originalSeconds, redesignedSeconds } from "./preview";
import "./story.css";

export const metadata: Metadata = {
  title: "ClipsInsight Case Study - Suowei Wu",
  description: "I redesigned ClipsInsight’s Engagement Analyzer. In usability testing with about 20 creators, the average time to find the TikTok post with the highest engagement rate fell from 60 seconds to 5.",
};

const chapters = [
  ["context", "Overview"], ["challenge", "Problem"], ["design-challenge", "Design challenge"],
  ["bulk-analysis", "Bulk analysis"], ["single-analysis", "Single analysis"],
  ["outcome", "Impact"], ["comparable-content", "Next iteration"], ["reflection", "Reflection"],
] as const;

const reduction = Math.round(100 * (originalSeconds - redesignedSeconds) / originalSeconds);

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
            <p className="dc-kicker"><Image className="ci-brand" src={clipsLogo} width={407} height={409} alt="" unoptimized />Product design <span>/</span> 01 of 04</p>
            <h1 id="ci-title">ClipsInsight</h1>
            <p className="dc-deck">TikTok creators had to check posts one by one to find the highest engagement rate.</p>
            <a className="ci-timing" href="#outcome" aria-label="View impact. Average search time fell from 60 seconds to 5 seconds in testing with about 20 creators.">
              <span className="ci-times">{originalSeconds}s<Arrow direction="next" /><strong>{redesignedSeconds}s<svg viewBox="0 0 158 12" preserveAspectRatio="none" aria-hidden="true"><path d="M3 9Q61-2 155 6Q64 4 9 12Z" fill="currentColor" /></svg></strong></span>
              <span>Average search time<small>Test with ~20 creators</small></span>
            </a>
            <div className="ci-actions">
              <DemoButton variant="cover" />
              <a href="#challenge">The problem <span aria-hidden="true">↓</span></a>
            </div>
          </div>
        </div>
      </section>
      <dl className="dc-meta dc-wrap" id="overview">
        <div><dt>My role</dt><dd>Product Design Intern</dd></div>
        <div><dt>Timeline</dt><dd>Nov 2025 – Mar 2026</dd></div>
        <div><dt>Scope</dt><dd>UX/UI, frontend &amp; launch</dd></div>
        <div><dt>Tools</dt><dd>Figma, Claude Code</dd></div>
        <div className="ci-role"><dt>My contribution</dt><dd>I led UX and built both analysis workflows. My team and I set the initial benchmarks, and I partnered with an engineer to launch the site.</dd></div>
      </dl>
    </>
  );
}

export default function ClipsInsightPage() {
  return (
    <main className="dc-study ci-study" id="context">
      <Opening />
      <CaseNav project="ClipsInsight" chapters={chapters} />
      <article>
        <section className="dc-wrap dc-block" id="challenge">
          <Intro number="01" label="The problem" title="Creators had to compare posts from memory.">
            <p>The beauty creators I interviewed wanted to learn from their strongest posts before filming their next TikTok. Just finding the post with the highest engagement rate took <strong>a minute on average in testing.</strong></p>
            <p>In the original Engagement Analyzer, I counted <strong>8 cards with 12 fields each.</strong> Creators had to find the rate in row four and remember the highest one as they scanned.</p>
          </Intro>
          <CompareScreens />
          <EntryPoints />
        </section>

        <section className="dc-wrap dc-block" id="bulk-analysis">
          <Intro number="02" label="Bulk analysis" title="How far ahead was the top post?">
            <p>Feedback from beauty creators led me to revisit the layout. One oversized card drew attention away from the other metrics. Across <strong>six design iterations</strong>, I replaced it with a two-column grid and increased contrast.</p>
            <p>Putting the leader beside the average made the gap visible.</p>
            <DemoButton variant="bulk" />
          </Intro>
          <figure className="ci-layout-study">
            <div aria-hidden="true">
              <span className="ci-layout-early"><i /><i /><i /><i /></span>
              <Arrow direction="next" />
              <span><i /><i /><i /><i /></span>
            </div>
            <figcaption>Reconstructed layouts <span>Four metrics share equal space. On wide screens they fit in one row.</span></figcaption>
          </figure>
          <BatchEvidence />
          <div className="ci-pair" id="bulk-comparison">
            <div>
              <h3>Which metric matters?</h3>
              <p>I kept views per follower beside engagement rate. Switch metrics to see why the same post can rank first or last.</p>
              <div>
                <RankingDemo />
                <p className="dc-caption">Five-post demo · The shipped list ranks by engagement rate.</p>
              </div>
            </div>
            <div id="bulk-grouped">
              <h3>When does a label mislead?</h3>
              <p>I grouped posts by rank to reveal patterns. Video #13 exposed a problem with my labels.</p>
              <GroupedEvidence />
            </div>
          </div>
        </section>

        <section className="dc-wrap dc-block" id="single-analysis">
          <Intro number="03" label="Single analysis" title="Is 18.21% good for an account this size?">
            <p>One post has no batch average. I compared its four primary metrics with provisional benchmarks for accounts of a similar size.</p>
            <p><strong>I kept the raw counts on screen</strong> so creators could check the labels for themselves.</p>
            <DemoButton variant="single" />
          </Intro>
          <SingleEvidence />
        </section>

        <section className="ci-impact" id="outcome" aria-labelledby="ci-result">
          <div className="dc-wrap">
            <p className="dc-kicker"><b>04</b>Impact · Usability testing</p>
            <div className="ci-impact-grid">
              <div>
                <h2 id="ci-result"><span>≈{reduction}%</span> less time to find the top post.</h2>
                <p>We asked approximately 20 creators to find the video with the highest engagement rate. With the ranked list, they found it <strong>{originalSeconds - redesignedSeconds} seconds sooner on average.</strong></p>
              </div>
              <InView className="ci-chart">
                <p>Average time to identify the highest engagement rate</p>
                {[originalSeconds, redesignedSeconds].map(seconds => (
                  <div key={seconds}>
                    <div>{seconds === originalSeconds ? "Original card grid" : "Redesigned ranked list"}<strong>{seconds} <span>sec</span></strong></div>
                    <div className="ci-ticks" aria-hidden="true">{Array.from({length:originalSeconds}, (_, i) => <i key={i} data-filled={i < seconds} style={{animationDelay: i * 13 + "ms"}} />)}</div>
                  </div>
                ))}
              </InView>
            </div>
            <details>
              <summary>What the test left open</summary>
              <p>We measured search time only. Changes in engagement and revenue remain unknown.</p>
              <p>Bulk used a fixed 2–4% reference. Single used 2025 TikTok beauty data by follower tier from Dash Social, Rival IQ and WebFX. I’d check how each source defines engagement before aligning the two workflows.</p>
            </details>
          </div>
        </section>

        <section className="dc-wrap dc-block" id="comparable-content">
          <Intro number="05" label="Follow-up · Concept only" title="What should I try in my next video?">
            <p>After seeing the redesign, creators asked for examples they could learn from. <strong>I prototyped a side-by-side comparison</strong> with one post matched by topic and audience size.</p>
            <p>These skincare posts differ by 1.2 percentage points. Could the opening shot explain the gap?</p>
          </Intro>
          <ConceptEvidence />
        </section>

        <section className="dc-wrap dc-block ci-reflection" id="reflection" aria-labelledby="ci-reflection-title">
          <div className="dc-intro">
            <div>
              <p className="dc-kicker"><b>06</b>Reflection</p>
              <h2 id="ci-reflection-title">I made a ranking sound like a verdict.</h2>
              <figure className="ci-wording">
                <figcaption>Proposed label change</figcaption>
                <div><s>Underperforming</s><Arrow direction="next" /><strong>Lower third</strong></div>
              </figure>
            </div>
            <div className="dc-copy">
              <p>I called <a href="#bulk-grouped">video #13</a> “Underperforming” because it ranked 15th out of 20. Yet its 2.40% engagement rate was within our reference range. <strong>I’d label where it ranked and let creators judge how it performed.</strong></p>
              <p>Our five-second result measured speed. Next time, I’d show creators each version of the label and ask what it means to them. Would they change their next video based on it? Why?</p>
            </div>
          </div>
        </section>
      </article>
      <NextCase href="/srd-website-redesign" image="/work/srd-campus-v1.jpg" title="UW Survey Research Division" number="02" />
    </main>
  );
}
