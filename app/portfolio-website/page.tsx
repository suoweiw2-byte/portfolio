import type { Metadata } from "next";
import Link from "next/link";
import { ProjectHero } from "../ProjectHero";
import { ProjectNavigation } from "../ProjectNavigation";
import { ProjectEvidence } from "../ProjectChapter";
import { SiteFooter } from "../SiteFooter";
import { PortfolioIterations } from "./PortfolioIterations";
import "../project-navigation.css";
import "../project-reading.css";
import "../crossover-car/crossover-story.css";
import "../project-unified.css";
import "./portfolio-reading.css";

export const metadata: Metadata = {
  title: "Personal Portfolio Website — Suowei Wu",
  description: "Building my portfolio from an interactive visual identity to concise case studies and a live website, through AI-assisted development and repeated critique.",
  alternates: { canonical: "/portfolio-website" },
};

const chapters = [
  { id: "context", label: "Introduction" },
  { id: "overview", label: "Overview" },
  { id: "problem", label: "Problem" },
  { id: "identity", label: "Interactive identity" },
  { id: "reading", label: "Case-study reading" },
  { id: "implementation", label: "Build & launch" },
  { id: "reflection", label: "Reflection" },
];

export default function PortfolioWebsitePage() {
  return (
    <main className="page-shell cc-page-shell portfolio-case project-reading-layout car-story portfolio-reading-page">
      <div className="site">
        <ProjectNavigation project="Personal Portfolio" chapters={chapters} />
        <article className="project-reading-article">
          <ProjectHero title="Personal Portfolio" number="04"
            facts={[
              { label: "Role", value: "Designer · AI-assisted development" },
              { label: "Timeline", value: "Jul–Oct 2026" },
              { label: "Status", value: "Live website · Ongoing iteration" },
            ]}
            image={{ src: "/portfolio-website/homepage-hero.jpg", width: 1425, height: 700, alt: "Suowei Wu's portfolio homepage combines a personal introduction, an Explore my work link, and an interactive hand-drawn solar system." }}
            captionLabel="Scope" caption="Visual identity · Content strategy · Interaction design · Website delivery"
            designHref="#identity" />

          <section className="project-section" id="overview" aria-labelledby="portfolio-overview-title">
            <header className="portfolio-section-intro">
              <p className="portfolio-kicker">Overview</p>
              <h2 id="portfolio-overview-title">A personal identity, with a clear path to the work.</h2>
              <p>I created my portfolio to introduce myself as a product and experience designer and explain the thinking behind my projects. I designed the site around two reading modes: a quick introduction on the homepage and a closer examination of each project.</p>
            </header>
            <dl className="portfolio-brief">
              <div><dt>Audience</dt><dd>Recruiters and design teams considering me for UX and product design opportunities.</dd></div>
              <div><dt>My contribution</dt><dd>I defined the direction, wrote and organized the case studies, selected materials, reviewed implementations, and took the site through publishing and custom-domain setup.</dd></div>
              <div><dt>AI collaboration</dt><dd>I used ChatGPT and Codex to help develop code, generate illustration assets, and inspect iterations. I retained responsibility for the content, design decisions, and acceptance of each version.</dd></div>
            </dl>
            <p className="portfolio-note"><a href="/">Explore the portfolio homepage →</a></p>
          </section>

          <section className="project-section" id="problem" aria-labelledby="portfolio-problem-title">
            <header className="portfolio-section-intro">
              <p className="portfolio-kicker">The problem</p>
              <h2 id="portfolio-problem-title">The work needed a clearer story.</h2>
              <p>As I added projects, my own reviews exposed long explanations, repeated images, and inconsistent case-study styling. The pages contained the work, but their hierarchy made the important points difficult to find. <mark>I needed each case to connect the problem, my contribution, and a design decision with the evidence that supports it.</mark></p>
            </header>
            <ol className="portfolio-goals">
              <li><span>Introduce me</span><p>Give the homepage a recognizable identity and a clear professional direction.</p></li>
              <li><span>Explain the work</span><p>Let readers find the key decisions, then inspect relevant screens and details.</p></li>
              <li><span>Make it usable</span><p>Provide direct navigation, readable media, responsive layouts, and a shareable address.</p></li>
            </ol>
            <p className="portfolio-note">These goals came from self-review, reference portfolios, and later mentor feedback.</p>
          </section>

          <section className="project-section" id="identity" aria-labelledby="portfolio-identity-title">
            <header className="portfolio-section-intro">
              <p className="portfolio-kicker">Decision 01 · Interactive identity</p>
              <h2 id="portfolio-identity-title">Let curiosity shape the first impression.</h2>
              <p>I developed a hand-drawn universe with warm neutrals, navy text, a golden planet, and small orbital details. The early illustration felt disconnected from the page, so I separated the planet, rocket, orbits, and labels into individually controlled elements. Early versions tested pointer trails and click-generated stars, including touch interaction. I refined the current experience to a lightweight desktop pointer trail and gentle planet motion, with direct navigation on every device.</p>
            </header>
            <div className="portfolio-identity-pair">
              <ProjectEvidence src="/hero-space.png" width={1731} height={909}
                alt="The original hand-drawn universe illustration, with a golden ringed planet, rocket, small orbiting planets, and paper-textured background."
                caption="Visual starting point · July 2026. The original illustration asset used in the homepage, rather than a screenshot of the complete website." />
              <ProjectEvidence src="/portfolio-website/about-desktop.jpg" width={1425} height={900}
                alt="The portfolio's About section brings together Suowei's portrait, job availability, experimental film, and switchable film, game, and travel interests."
                caption="The same universe extends into About: a personal photo, interests, and an experimental film make the introduction more specific." />
            </div>
            <p className="portfolio-copy">I kept familiar Work, About, Resume, and LinkedIn links alongside these expressive details. <mark>I replaced the long opening animation with brief, non-blocking motion so visitors could begin reading and navigating immediately.</mark></p>
          </section>

          <section className="project-section" id="reading" aria-labelledby="portfolio-reading-title">
            <header className="portfolio-section-intro">
              <p className="portfolio-kicker">Decision 02 · Case-study reading</p>
              <h2 id="portfolio-reading-title">Give every image a job in the story.</h2>
              <p>I tried several cover layouts before moving toward quiet rows and larger, real project images. Inside the cases, I replaced repeated process labels with chapters shaped by the work: Single and Bulk in ClipsInsight, client questions in SRD, and needs, evidence, and trade-offs in Crossover Car. <mark>I placed short design explanations next to the screens that demonstrate them, with additional detail available when readers want it.</mark></p>
            </header>
            <PortfolioIterations />
            <div className="portfolio-reading-detail">
              <div>
                <h3>Highlight a complete decision.</h3>
                <p>A mentor pointed out that isolated highlighted words did not communicate a complete idea. I revised the emphasis into full sentences that state a design decision, its reason, or the user value it addresses.</p>
                <p>In this earlier revision, the highlight explains the change and its reason: primary signals first, supporting data second. I later narrowed the selection to the central problems, specific design decisions, and supported outcomes, removing repeated summaries and routine feature descriptions.</p>
              </div>
              <ProjectEvidence src="/portfolio-website/sentence-highlights.jpg" width={649} height={629}
                alt="A real ClipsInsight Single Analysis excerpt highlights the decision to place four primary signals before Detailed Breakdown, with key signals first and supporting data second."
                caption="Published revision · October 12, 2026. The highlighted sentence communicates a complete contribution before the reader inspects its visual evidence." />
            </div>
          </section>

          <section className="project-section" id="implementation" aria-labelledby="portfolio-implementation-title">
            <header className="portfolio-section-intro">
              <p className="portfolio-kicker">Decision 03 · Build & launch</p>
              <h2 id="portfolio-implementation-title">Review the experience, then ship the version.</h2>
              <p>I chose AI-assisted coding so I could keep the interactive elements and case-study layouts adjustable in code. I built around Next.js routes and reusable React components, using written requirements, references, and corrections from the rendered pages. I used AI to help implement the website, while keeping visual direction, content decisions, and review with me.</p>
            </header>
            <ol className="portfolio-delivery">
              <li><span>01 · Define</span><h3>Specify the decision.</h3><p>Provide the intended behavior, relevant material, and constraints for each change.</p></li>
              <li><span>02 · Review</span><h3>Inspect it in context.</h3><p>Check local desktop and mobile previews, navigation, image clarity, interactions, and the production build.</p></li>
              <li><span>03 · Publish</span><h3>Release the reviewed version.</h3><p>Publish through Sites, connect my Porkbun domain, and verify the address and HTTPS.</p></li>
            </ol>
            <p className="portfolio-copy">Shared components keep the project openings and chapter navigation consistent. Early publishing attempts also showed that a successful build did not guarantee public access: the hosted address could still return a security block. I treated local checks and public access verification as separate steps.</p>
            <div className="portfolio-launch-note">
              <span>Custom domain · October 5, 2026</span>
              <p><a href="https://suoweiwu66.com" target="_blank" rel="noreferrer">suoweiwu66.com ↗</a></p>
              <p>I added “66” to my name as a personal nod to good luck. DNS verification and HTTPS made the address ready to share in applications and portfolio reviews.</p>
            </div>
          </section>

          <section className="project-section" id="reflection" aria-labelledby="portfolio-reflection-title">
            <header className="portfolio-section-intro">
              <p className="portfolio-kicker">Outcome & reflection</p>
              <h2 id="portfolio-reflection-title">A live website, and a process for improving it.</h2>
              <p>The result is an English-language portfolio with an interactive identity, responsive project pages, a downloadable résumé, and my own domain. Repeated critique taught me to judge a revision by the clarity of its content and evidence as well as its visual quality.</p>
            </header>
            <dl className="portfolio-reflection-list">
              <div><dt>What I corrected</dt><dd>A full-site audit surfaced inconsistent screenshot data, mismatched Before / After tasks, and outdated brand information. I revised the relevant comparisons and content, and improved video playback controls.</dd></div>
              <div><dt>What remains open</dt><dd>Some mainland China visitors encountered a Cloudflare security block. I reported the suspected false positive to support; restoration has not been confirmed.</dd></div>
              <div><dt>What I would test next</dt><dd>Ask readers to identify my role and explain one design decision, observe where they need more context, and test key pages on networks in both the U.S. and mainland China. Reader comprehension and hiring impact remain unmeasured.</dd></div>
            </dl>
            <details className="portfolio-history">
              <summary>View the project milestones</summary>
              <ol>
                <li><time>July 31</time><p>Chose AI-assisted coding; built the first site and developed the interactive universe.</p></li>
                <li><time>August 15–16</time><p>Established navigation and the first ClipsInsight case-study structure.</p></li>
                <li><time>September</time><p>Introduced Suowei Wu branding, added SRD and Crossover Car, and reworked the case-study structure.</p></li>
                <li><time>October 5</time><p>Connected the personal domain and verified HTTPS.</p></li>
                <li><time>October 7–12</time><p>Audited content consistency, refined media and reading emphasis, and applied mentor feedback.</p></li>
              </ol>
            </details>
          </section>

          <section className="case-study-ending">
            <div><p>Next Project</p><h2>ClipsInsight</h2><Link href="/clipsinsight">View Case Study →</Link></div>
            <Link href="/#work">Back to Selected Work</Link>
          </section>
        </article>
        <SiteFooter />
      </div>
    </main>
  );
}
