import type { Metadata } from "next";
import Link from "next/link";
import { ProjectHero } from "../ProjectHero";
import { SiteFooter } from "../SiteFooter";
import { CarNavigation } from "./CarNavigation";
import { CaseMedia } from "./CaseMedia";
import { FeatureOverview } from "./FeatureOverview";
import { AutoMatchFlow } from "./AutoMatchFlow";
import { AutoCheckStory } from "./AutoCheckStory";
import { ComparisonStory } from "./ComparisonStory";
import "./crossover-story.css";
import "./crossover-curated.css";

export const metadata: Metadata = {
  title: "Crossover Car Case Study — Suowei Wu",
  description: "Leading the design of AutoMatch, AutoCheck, and Comparison to help first-time buyers translate everyday needs into used-car choices.",
};
function ChapterHeading({ label, title }: { label: string; title: string }) {
  return <header className="car-chapter-heading"><p className="car-eyebrow">{label}</p><h2>{title}</h2></header>;
}
export default function CrossoverCarPage() {
  return (
    <main className="page-shell cc-page-shell portfolio-case car-story car-curated">
      <div className="site">
        <CarNavigation />
        <article className="cc-case-study">
          <ProjectHero title="Crossover Car" number="03"
            summary={{
              headline: "AI car recommendations with reasons, risks, and trade-offs.",
              contribution: "In a team of four designers, I led AutoMatch, AutoCheck, and Comparison, connecting buyer needs, vehicle evidence, and side-by-side trade-offs.",
              outcome: { label: "Design contribution", value: "3 connected decision tools", detail: "Academic interactive prototype. Usability, assessment rules, and real-world outcomes remain unvalidated.", href: "#outcome", linkLabel: "Read the contribution & next steps" },
            }}
            facts={[{ label: "Role", value: "UX/UI Designer · AI Feature Lead" },{ label: "Timeline", value: "2026" },{ label: "Status", value: "Academic concept · Interactive prototype" }]}
            image={{ src: "/crossover-car/crossover-cover.png", width: 2880, height: 1594, alt: "Crossover Car landing page introducing AI-assisted car-buying decisions." }}
            captionLabel="Team" caption="Four designers. I led AutoMatch, AutoCheck, and Comparison."
            designHref="#match" imageHref="#match" />

          <section className="car-chapter car-overview" id="overview">
            <ChapterHeading label="Overview" title="From everyday needs to a used-car shortlist." />
            <p className="car-copy">Crossover Car is an academic team concept for helping first-time buyers clarify what they need, understand a vehicle, and weigh their options before a test drive. AutoCheck is its vehicle-evaluation tool, paired with Comparison to examine two-car trade-offs.</p>
            <dl className="car-brief">
              <div><dt>My role</dt><dd>I translated everyday needs into vehicle recommendations and made the reasons, risks, and trade-offs explicit across the three tools.</dd></div>
            </dl>
            <FeatureOverview />
          </section>

          <section className="car-chapter car-problem" id="gap">
            <ChapterHeading label="The problem" title="Knowing your routine is not the same as knowing cars." />
            <p className="car-copy car-scenario-intro">First-time buyers may know their budget and routine but struggle to judge price, mileage, and vehicle history. In a 2024 U.S. study, <a href="https://www.coxautoinc.com/insights/cox-automotives-car-buyer-journey-study-reveals-record-high-satisfaction-among-new-and-ev-buyers/" target="_blank" rel="noreferrer">64% of used-car buyers</a> were highly satisfied with their experience.</p>
            <div className="car-problem-points">
              <p>Broader U.S. car-shopping research provides context for the design:</p>
              <ul>
                <li><span className="car-problem-stat">53%</span><strong>Comparing unfamiliar options</strong><span>considered three or more brands when starting their search.</span><a className="car-problem-source" href="https://investors.cargurus.com/news-releases/news-release-details/cargurus-study-reveals-how-ai-and-omnichannel-shopping-are" target="_blank" rel="noreferrer">CarGurus, 2025 ↗</a></li>
                <li><span className="car-problem-stat">47%</span><strong>Turning needs into criteria</strong><span>had no preference for domestic versus foreign brands, provided the vehicle met their needs.</span><a className="car-problem-source" href="https://www.deloitte.com/content/dam/assets-shared/docs/industries/consumer/2025/2025-global-automotive-consumer-study-january.pdf#page=16" target="_blank" rel="noreferrer">Deloitte, 2025 ↗</a></li>
                <li><span className="car-problem-stat">98%</span><strong>Assessing hidden risks</strong><span>said a vehicle history report matters when considering a used car.</span><a className="car-problem-source" href="https://www.experian.com/blogs/insights/auto-data-driven-decisions-why-dealers-should-lead/" target="_blank" rel="noreferrer">Experian, 2025 ↗</a></li>
                <li><span className="car-problem-stat">86%</span><strong>Building confidence</strong><span>still chose to see the vehicle in person before buying.</span><a className="car-problem-source" href="https://investors.cargurus.com/news-releases/news-release-details/cargurus-study-reveals-how-ai-and-omnichannel-shopping-are" target="_blank" rel="noreferrer">CarGurus, 2025 ↗</a></li>
              </ul>
            </div>
            <div className="car-entry-section">
              <p className="car-copy">These findings frame the design problem; they are not a study of this concept’s users. My response connects <a href="#match">needs</a>, <a href="#check">vehicle evidence</a>, and <a href="#compare">trade-offs</a>, while leaving room for an in-person assessment.</p>
            </div>
          </section>

          <section className="car-chapter car-match" id="match">
            <ChapterHeading label="AutoMatch" title="Confirm the needs before recommending a car." />
            <p className="car-copy">AutoMatch starts with everyday routines rather than vehicle specifications. <mark>I made AutoMatch’s interpretation of the buyer’s needs reviewable and editable before recommendations, so buyers can correct what the system understood.</mark></p>
            <AutoMatchFlow />
            <details id="match-walkthrough" className="car-demo">
              <summary>Watch the AutoMatch walkthrough</summary>
              <CaseMedia asset="match" caption="Earlier interactive prototype · Uses a different example scenario from the screens above." />
            </details>
          </section>

          <section className="car-chapter car-product-chapter car-check-editorial" id="check">
            <ChapterHeading label="AutoCheck" title="Make uncertainty actionable." />
            <p className="car-copy"><mark>I separate vehicle evidence, deal value, and personal fit, while keeping missing inspections visible and linked to the next action.</mark></p>
            <AutoCheckStory />
            <p className="car-context-note">Illustrative data. Assessment rules remain unvalidated.</p>
          </section>

          <section className="car-chapter car-product-chapter car-compare-editorial" id="compare">
            <ChapterHeading label="Comparison" title="Compare against the buyer’s priorities." />
            <p className="car-copy"><mark>I separate requirements from preferences in an aligned comparison, keeping seating, cost, and unresolved checks visible.</mark></p>
            <ComparisonStory />
            <p className="car-context-note">Illustrative data. Costs and assessment rules remain unvalidated.</p>
          </section>

          <section className="car-chapter car-outcome" id="outcome">
            <ChapterHeading label="Outcome & reflection" title="Support the decision, not replace it." />
            <p className="car-copy">The concept connects needs, evidence, and trade-offs while keeping uncertainty visible. My design contribution was to make the reasons, risks, and trade-offs easier to inspect, with the final decision left to the buyer.</p>
            <p className="car-copy">Next, test whether first-time buyers can explain the trade-offs and recognize what remains unverified. The data and assessment rules also need validation, including whether the recommendation wording suggests too much certainty. Usability and real-world outcomes remain unverified.</p>
          </section>
          <section className="case-study-ending cc-case-ending"><div><p>Next Project</p><h2>Personal Portfolio</h2><Link href="/portfolio-website">View Next Case Study →</Link></div><Link href="/#work">Back to Selected Work</Link></section>
        </article>
        <SiteFooter />
      </div>
    </main>
  );
}
