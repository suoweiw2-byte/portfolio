import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { CaseVisual } from "./CaseVisual";
import { ClipsHeroComparison } from "./ClipsHeroComparison";
import { ProjectHero } from "../ProjectHero";
import { SiteFooter } from "../SiteFooter";
import { ProjectNavigation } from "../ProjectNavigation";
import { ViewportVideo } from "./ViewportVideo";
import "./clips-reading.css";
import "../project-navigation.css";
import "../project-reading.css";
import "../crossover-car/crossover-story.css";
import "../project-unified.css";
import "./clips-curated.css";

export const metadata: Metadata = {
  title: "ClipsInsight Case Study - Suowei Wu",
  description: "Redesigning video analytics around the decisions creators need to make.",
};


function DecisionHeading({ title, children }: {
  title: string; children: ReactNode;
}) {
  return (
    <header className="clips-decision-heading">
      <h3>{title}</h3>
      <p>{children}</p>
    </header>
  );
}

export default function ClipsInsightPage() {
  return (
    <main className="page-shell cc-page-shell portfolio-case clips-case project-reading-layout car-story">
      <div className="site">
        <ProjectNavigation project="ClipsInsight" chapters={[
          { id: "context", label: "Introduction" }, { id: "overview", label: "Overview" }, { id: "challenge", label: "Problem" },
          { id: "single-analysis", label: "Single Analysis" }, { id: "bulk-analysis", label: "Bulk Analysis" },
          { id: "outcome", label: "Outcome & reflection" },
        ]} />
        <article className="project-reading-article">
          <ProjectHero title="ClipsInsight" number="01"
            summary={{
              headline: "From video metrics to faster comparisons.",
              contribution: "I independently designed and launched the TikTok analytics website, from information architecture and user flows to frontend implementation and deployment.",
              outcome: { label: "Task testing", value: "1 min → 5 sec", detail: "Time to identify the highest-engagement video in testing with approximately 20 users.", href: "#outcome", linkLabel: "Read the outcome & limits" },
            }}
            facts={[{ label: "Role", value: "Product Design Intern" },{ label: "Timeline", value: "Nov 2025–Mar 2026" },{ label: "Status", value: "Website launched · Benchmarks unvalidated" }]}
            image={{ src: "/clipsinsight/performance-context-02-crisp.png", width: 4851, height: 1473, alt: "ClipsInsight Bulk Analysis: ranked multi-video results with an expanded comparison." }}
            visual={<ClipsHeroComparison />}
            captionLabel="Scope" caption="User feedback · UX/UI design · AI-assisted website delivery"
            designHref="#bulk-analysis" />

          <section className="project-section clips-narrative-section clips-overview" id="overview" aria-labelledby="clips-overview-title">
            <header className="clips-section-intro">
              <p className="clips-kicker">Overview</p>
              <div><h2 id="clips-overview-title">From video metrics to informed comparisons.</h2>
                <p>Within ClipsInsight, my focus was the Engagement Analyzer for TikTok creators. The redesign adds reference points and comparison tools for two tasks: understanding one video and investigating a collection.</p></div>
            </header>
            <dl className="clips-brief">
              <div><dt>My role</dt><dd>I independently designed and launched ClipsInsight’s TikTok analytics website, owning information architecture, user flows, Figma design, Claude Code-assisted frontend implementation, and deployment.</dd></div>
              <div><dt>Single</dt><dd>Four primary signals, with high, average, or low labels based on provisional follower-tier references.</dd></div>
              <div><dt>Bulk</dt><dd>My additions included four overview cards, Ranked and Grouped views, and V/F comparisons. I also designed expandable metrics and analysis.</dd></div>
              <div><dt>Collaboration</dt><dd>Benchmark references were defined with the team. Design and implementation tools: Figma and Claude Code in VS Code.</dd></div>
            </dl>
          </section>

          <section className="project-section clips-narrative-section" id="challenge" aria-labelledby="clips-problem-title">
            <header className="clips-section-intro">
              <p className="clips-kicker">The problem</p>
              <div><h2 id="clips-problem-title">The numbers were visible. Their meaning took work.</h2>
                <p>My research included interviews, user feedback, data analysis, and a review of the early interface. The analyzer exposed views, ER, V/F, and other metrics with similar visual weight. I focused the redesign on two questions: interpreting one result and comparing a collection.</p></div>
            </header>
            <p className="clips-context-note">I gathered feedback from TikTok beauty creators across the initial and refined interfaces. <mark>Feedback highlighted unclear hierarchy, low contrast, and difficulty identifying the highest-engagement video.</mark> I refined the reading order and metric presentation; follow-up requests for comparisons informed the concept proposal shown below.</p>
            <div className="clips-observations" id="insights">
              <p><span>Single Analysis</span><strong>How did this video perform?</strong>Identify the key signals and understand whether the values are high, average, or low for the relevant reference.</p>
              <p><span>Bulk Analysis</span><strong>Which videos deserve a closer look?</strong>Understand the batch, compare results, and inspect a video within the collection’s context.</p>
            </div>
            <CaseVisual panels={[{
              label: "Early interface", file: "engagement-analyzer-before.png", width: 1763, height: 916,
              alt: "Early multi-video analyzer showing repeated cards and metrics with similar visual weight.",
              caption: "Early multi-video results, before the comparison workflow developed.",
              notes: ["Many metrics presented together", "Repeated cards required individual inspection"],
            }]} />
          </section>

          <section className="project-section clips-narrative-section" id="single-analysis" aria-labelledby="clips-single-title">
            <header className="clips-section-intro">
              <p className="clips-kicker">Single Analysis</p>
              <div><h2 id="clips-single-title">Give creators a clear place to start.</h2>
                <p>Four signals anchor the redesigned result: Views, Engagement Rate, V/F, and Saves. <mark>I arranged the four primary signals between the source link and Detailed Breakdown, creating a reading order of key signals first, supporting data second.</mark></p></div>
            </header>
            <div id="single-reading-order">
              <CaseVisual panels={[{
                label: "Single Analysis", file: "performance-context-01-crisp.png", width: 4614, height: 2454,
                alt: "Single Analysis with its source link, primary metric cards, and detailed breakdown.",
                caption: "The redesigned Single result establishes a reading order without hiding the supporting data.",
                notes: ["Source link returns to the original video", "Four signals lead the page", "Other metrics stay in Detailed Breakdown"],
              }]} />
            </div>
            <section className="clips-decision-sample" id="single-benchmarks">
              <DecisionHeading title="Give the numbers a reference point.">I introduced HIGH / AVERAGE / LOW labels alongside each value, with color and a progress bar reinforcing the status. The provisional references follow the creator’s follower tier, from Nano to Mega. These labels demonstrate the comparison design; they are not validated performance judgments.</DecisionHeading>
              <CaseVisual panels={[{
                label: "Performance labels", file: "performance-context-01-crisp.png", width: 4614, height: 2454,
                alt: "Focused view of Views and Engagement Rate cards with HIGH badges, values, and green progress bars.",
                caption: "A closer look at how the primary cards combine the value and its reference-based status.",
                notes: ["Value and status appear together", "Color and text reinforce the interpretation"],
                focus: { x: .045, y: .405, width: .465, height: .17 },
              }]} />
              <p className="clips-context-note">The team and I compiled static 2025 TikTok beauty references attributed to DashSocial, RivalIQ, and WebFX for Views, ER, V/F, and Saves. Source methodology and threshold derivation remain to be validated.</p>
            </section>
            <details className="clips-demo"><summary>Watch the Single walkthrough</summary>
              <ViewportVideo src="/clipsinsight/single-analysis-walkthrough.mp4" title="Single Analysis walkthrough recording" />
            </details>
          </section>

          <section className="project-section clips-narrative-section" id="bulk-analysis" aria-labelledby="clips-bulk-title">
            <header className="clips-section-intro">
              <p className="clips-kicker">Bulk Analysis</p>
              <div><h2 id="clips-bulk-title">Understand the batch before opening a video.</h2>
                <p>The four-card batch overview I introduced covers Average Engagement, Best Performing Video, Videos Above Average, and Performance Split. An Insight Banner adds context about the leading result. The overview cards and Insight Banner give creators a starting point before the video list.</p></div>
            </header>
            <div id="bulk-overview">
              <CaseVisual panels={[{
                label: "Dataset overview", file: "dataset-overview-crisp.png", width: 4866, height: 951,
                alt: "Four Bulk overview cards with an Insight Banner below summarizing the highest ER result and batch context.",
                caption: "Four summary cards and a metric-based banner orient the creator to the collection.",
                notes: ["Batch mean ER", "Highest-ER video", "Count above the mean", "Roughly three ER-ranked tiers"],
              }]} />
            </div>
            <section className="clips-decision-sample" id="bulk-comparison">
              <DecisionHeading title="Rank to find a standout. Group to inspect a set."><mark>I added Ranked and Grouped views so creators can switch between finding the highest-ER video and exploring performance tiers or creator groups.</mark> Ranked orders videos by ER. Grouped breaks the collection into performance tiers or creator groups, letting creators change how they explore the same dataset.</DecisionHeading>
              <CaseVisual scrollable panels={[
                { label: "Ranked view", file: "performance-context-02-crisp.png", width: 4851, height: 1473,
                  alt: "Ranked video rows ordered by engagement rate, with video identities and V/F values.",
                  caption: "The same 20-video example: MrBeast ranks first at 73.47% ER, against the 9.51% batch mean.",
                  notes: ["ER-ranked results", "Video number, handle, and source link", "ER and V/F visible in each row"] },
                { label: "Grouped view", file: "performance-context-03-crisp.png", width: 4746, height: 4782,
                  alt: "Grouped video list with Top, Mid, and Underperforming tiers and Show more controls.",
                  caption: "The same collection, grouped by relative ER rank. The legacy “Underperforming” label means the lower third of this batch, not below an industry benchmark.",
                  notes: ["Top 7 · Middle 7 · Lower 6", "Collapse and Show more", "Sort and filter the same collection"] },
              ]} />
            </section>
            <section className="clips-decision-sample" id="bulk-detail">
              <DecisionHeading title="Inspect one result with two reference points.">Opening a video row reveals Performance Metrics and Performance Analysis. <mark>My design places each video’s underlying numbers beside the batch average and a provisional external reference.</mark> Here, “Group Average” refers to the whole batch, not a subgroup. Supporting detail stays attached to the video, with its original source link available.</DecisionHeading>
              <CaseVisual panels={[
                { label: "Comparison detail", file: "bulk-performance-context-crop-crisp.png", width: 4614, height: 840,
                  alt: "Focused Performance Analysis panel with vs. Group Average and vs. Industry Benchmark comparisons.",
                  caption: "73.47% ER is about 673% above the 9.51% batch mean. The external 2–4% reference remains provisional.",
                  notes: ["Batch mean, not subgroup mean", "External reference requires validation"],
                  focus: { x: .505, y: .20, width: .49, height: .73 } },
                { label: "Expanded row", file: "bulk-performance-context-crop-crisp.png", width: 4614, height: 840,
                  alt: "Expanded video row displaying metrics on the left and Performance Analysis on the right.",
                  caption: "The complete expanded result keeps the underlying metrics beside their interpretation.",
                  notes: ["Metrics and analysis in one row", "Detail remains attached to its video"] },
              ]} />
              <p className="clips-context-note">The screenshots preserve the original interface wording. Batch rank and the external reference measure different things. Bulk’s fixed ER reference also differs from Single’s follower-tier beauty references; both methods need validation before performance labels can be treated as reliable guidance.</p>
            </section>
            <details className="clips-demo"><summary>Watch the Bulk walkthrough</summary>
              <ViewportVideo src="/clipsinsight/bulk-analysis-walkthrough.mp4" title="Bulk Analysis walkthrough recording" />
            </details>
            <section className="clips-decision-sample" id="comparable-content" aria-labelledby="clips-experiment-title">
              <header className="clips-decision-heading">
                <h3 id="clips-experiment-title">Next exploration: turn a comparison into an experiment.</h3>
                <p>The next exploration connects analysis to a content experiment. My concept prototype pairs the creator’s video with a high-performing reference matched by niche, topic, and creator scale. Comparing Performance, Hook, and Content Structure turns an observable difference into one concrete idea to test next.</p>
              </header>
              <CaseVisual panels={[{
                label: "Concept prototype", file: "comparable-high-performing-prototype.png", width: 1537, height: 752,
                alt: "Concept comparing the creator’s video and a high-performing reference, including a suggested experiment.",
                caption: "Concept prototype · Proposed next iteration.",
                notes: ["One reference at a time", "Observable differences become an experiment"],
              }]} />
              <p className="clips-context-note">Matching and recommendation logic remain to be implemented and validated.</p>
            </section>
          </section>

          <section className="project-section clips-narrative-section" id="outcome" aria-labelledby="clips-outcome-title">
            <header className="clips-section-intro">
              <p className="clips-kicker">Outcome & reflection</p>
              <div><h2 id="clips-outcome-title">From 1 minute to 5 seconds to identify the highest-engagement video.</h2>
                <p>The early interface required individual inspection of repeated video cards. I introduced a batch overview, engagement-rate rankings, filters, and expandable detail to bring comparison ahead of individual inspection. <mark>Testing with approximately 20 users showed time to identify the highest-engagement video decreasing from 1 minute to 5 seconds.</mark></p></div>
            </header>
            <p className="project-copy">I took the website from Figma design through Claude Code-assisted frontend implementation and deployment. The delivered Single and Bulk workflows support up to 100 video links. The reference-video comparison remains a proposed next iteration.</p>
            <p className="clips-context-note">The timing result concerns locating a video, rather than improving its engagement or a creator’s business results. Benchmark sources and thresholds still require validation. Next, align Single and Bulk rules and test whether creators can explain the comparisons and identify a useful action.</p>
          </section>
          <section className="case-study-ending">
            <div><p>Next Project</p><h2>UW Survey Research Division</h2><Link href="/srd-website-redesign">View Next Case Study →</Link></div>
            <Link href="/#work">Back to Selected Work</Link>
          </section>
        </article>
        <SiteFooter />
      </div>
    </main>
  );
}
