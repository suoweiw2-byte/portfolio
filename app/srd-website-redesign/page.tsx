import type { Metadata } from "next";
import Link from "next/link";
import { ProjectHero } from "../ProjectHero";
import { SiteFooter } from "../SiteFooter";
import { ProjectNavigation } from "../ProjectNavigation";
import { SrdVisual } from "./SrdVisual";
import { SrdDemo } from "./SrdDemo";
import "../project-navigation.css";
import "../project-reading.css";
import "../crossover-car/crossover-story.css";
import "../project-unified.css";
import "./srd-reading.css";

export const metadata: Metadata = {
  title: "UW Survey Research Division Website Redesign — Suowei Wu",
  description: "A complete SRD website redesign integrating institutional background, services, research experience, and project inquiries into a client journey.",
};

const questions = [
  { title: "What does SRD offer?", body: "Services were available, but long descriptions and lists made them hard to scan." },
  { title: "Has SRD done similar work?", body: "Project titles and acronyms lacked the population, method, and partner context needed to judge relevance." },
  { title: "Why choose SRD?", body: "Organizational background and collaborator names were available, but their roles in establishing credibility needed a clearer hierarchy." },
  { title: "How do I get started?", body: "Contact details already existed. The redesign connects them to the service story and adds a guided project inquiry." },
];

const stages = [
  { title: "Understand services", body: "Start with SRD’s identity, capabilities, and services." },
  { title: "Evaluate fit", body: "Use partners to establish credibility and projects to assess relevant experience." },
  { title: "Reach out", body: "Provide a next step to contact SRD or request a quote." },
];

const changes = [
  ["Background spread across page descriptions", "Institutional context and capabilities grouped in About"],
  ["Services presented as a long inventory", "Support organized across four project stages"],
  ["Project titles and collaborators in one list", "Institutional credibility and research experience given distinct roles"],
  ["Direct contact details", "A guided project inquiry alongside direct contact"],
];

export default function SrdWebsiteRedesignPage() {
  return (
    <main className="page-shell cc-page-shell portfolio-case project-reading-layout car-story srd-reading-page">
      <div className="site">
        <ProjectNavigation project="UW Survey Research Division" chapters={[
          { id: "context", label: "Introduction" }, { id: "overview", label: "Overview" }, { id: "delivery", label: "Delivered changes" },
          { id: "problem", label: "Problem" }, { id: "decisions", label: "Structure" },
          { id: "about-srd", label: "Capabilities" },
          { id: "partners", label: "Partners" }, { id: "experience", label: "Projects" },
          { id: "contact-design", label: "Contact" },
          { id: "outcome", label: "Reflection" },
        ]} />
        <article className="project-reading-article">
          <ProjectHero title="UW Survey Research Division" number="02"
            summary={{
              headline: "A clear path from research services to project inquiries.",
              contribution: "I co-designed the client journey with another designer and SRD stakeholders, implemented the agreed WordPress changes, and coordinated publishing with UW engineering.",
              outcome: { label: "Delivered", value: "Live WordPress redesign", detail: "Existing services, institutional credibility, research experience, and contact information brought into one client journey.", href: "#delivery", linkLabel: "See what changed" },
            }}
            facts={[{ label: "Role", value: "UX/UI Designer & WordPress Developer" }, { label: "Timeline", value: "Spring–Summer 2026" }, { label: "Status", value: "Live · WordPress website" }]}
            image={{ src: "/srd/srd-homepage-hero.png", width: 2334, height: 1015, alt: "SRD homepage with UW cherry blossoms, the Survey Research Division identity, and a Start a Conversation call to action." }}
            captionLabel="Team" caption="2 Designers + SRD Stakeholders"
            designHref="#decisions" />

          <section className="project-section" id="overview" aria-labelledby="srd-overview-title">
            <header className="srd-section-intro">
              <p className="srd-kicker">Overview</p>
              <h2 id="srd-overview-title">Make research services easier to evaluate.</h2>
              <p>SRD supports academic researchers, government agencies, hospitals, foundations, and nonprofits. We redesigned the complete website, integrating its existing content across About, Services, Why Us, Partners & Projects, and Contact into one client journey.</p>
            </header>
            <dl className="srd-brief">
              <div><dt>Scope</dt><dd>Full-site content integration, information architecture, interaction and UI design, and WordPress implementation.</dd></div>
              <div><dt>Design</dt><dd>Another designer, SRD stakeholders, and I discussed the content structure, layouts, and interactions. We developed the design decisions together.</dd></div>
              <div><dt>My contribution</dt><dd>I modified WordPress files locally to implement the agreed changes and coordinated the version upload with UW engineering.</dd></div>
            </dl>
          </section>

          <section className="project-section" id="delivery" aria-labelledby="srd-delivery-title">
            <header className="srd-section-intro">
              <p className="srd-kicker">Delivered changes</p>
              <h2 id="srd-delivery-title">From scattered information to a connected inquiry journey.</h2>
              <p>The redesigned website is live. These are the structural changes we delivered; their effect on client task completion and inquiry conversion has not been measured.</p>
            </header>
            <div className="srd-change-table srd-card">
              <table>
                <thead><tr><th scope="col">Before</th><th scope="col">After</th></tr></thead>
                <tbody>{changes.map(([before, after]) => <tr key={before}><td>{before}</td><td>{after}</td></tr>)}</tbody>
              </table>
            </div>
            <p className="srd-method-note"><a href="https://depts.washington.edu/sdrg/survey-research-division/welcome-to-the-survey-research-division/" target="_blank" rel="noreferrer">Visit the live UW / SRD website ↗</a></p>
          </section>

          <section className="project-section" id="problem" aria-labelledby="srd-problem-title">
            <header className="srd-section-intro">
              <p className="srd-kicker">The problem</p>
              <h2 id="srd-problem-title">The content was there. The client journey needed structure.</h2>
              <p>Organizational background, services, projects, collaborators, and contact details already existed across the original site. The redesign focused on integrating and structuring the existing content so clients could understand the offering, evaluate fit, and take the next step.</p>
            </header>
            <SrdVisual label="Previous website screenshots" scrollable panels={[
              { label: "Our Work", src: "/srd/srd-original-work.png", width: 1912, height: 914,
                alt: "The previous Our Work page lists current projects followed by collaborators, without structured research details.",
                caption: "Original Our Work page: project titles and collaborator names appear as consecutive lists." },
              { label: "Services", src: "/srd/srd-original-services.png", width: 1912, height: 914,
                alt: "The previous Services page presents research capabilities in a dense list.",
                caption: "Original Services page: capabilities and survey methods are presented in a long, nested list." },
              { label: "About Us", src: "/srd/srd-original-about.png", width: 1912, height: 914,
                alt: "Original About Us page describing SRD's university affiliation and data collection system.",
                caption: "Original About Us page: institutional background and capabilities are communicated through paragraphs." },
              { label: "Contact Us", src: "/srd/srd-original-contact.png", width: 1912, height: 914,
                alt: "Original Contact Us page with a quote invitation, director contact details, and a staff link.",
                caption: "Original Contact Us page: direct contact and quote information were already available." },
            ]} />
            <div className="srd-question-grid">
              {questions.map(question => <article className="srd-card" key={question.title}><h3>{question.title}</h3><p>{question.body}</p></article>)}
            </div>
            <p className="srd-method-note">We framed the redesign through stakeholder conversations, a content audit, reference-site review, and WordPress constraint review.</p>
          </section>

          <section className="project-section" id="decisions" aria-labelledby="srd-structure-title">
            <header className="srd-section-intro">
              <p className="srd-kicker">Information architecture</p>
              <h2 id="srd-structure-title">Organize content around client decisions.</h2>
              <p><mark>We retained the site's content and organized it around understanding services, evaluating fit, and reaching out.</mark> About establishes context; Services explains support; Why Us, Partners, and Projects build the case for working together; Contact provides the next step.</p>
            </header>
            <ol className="srd-journey">
              {stages.map(stage => <li className="srd-card" key={stage.title}><h3>{stage.title}</h3><p>{stage.body}</p></li>)}
            </ol>
          </section>

          <section className="project-section" id="about-srd" aria-labelledby="srd-capabilities-title">
            <header className="srd-section-intro">
              <p className="srd-kicker">About · Services · Why SRD</p>
              <h2 id="srd-capabilities-title">Make SRD's capabilities clear.</h2>
              <p>Together, About, Services, and Why Us answer who SRD is, how it supports research, and why clients can trust the team. We translated existing content into capability cards, four project stages, and clear reasons to work together.</p>
            </header>
            <SrdVisual label="Redesigned capabilities sections" scrollable panels={[
              { label: "About", src: "/srd/srd-redesigned-website.png", width: 1794, height: 4911,
                alt: "Redesigned About section with UW affiliation, four capability cards, and research organization logos.",
                caption: "University affiliation and capability cards make SRD's identity and expertise easy to scan.",
                focus: { x: .16, y: .235, width: .68, height: .113 } },
              { label: "Services", src: "/srd/srd-redesigned-website.png", width: 1794, height: 4911,
                alt: "Redesigned Services section showing four research stages and the supported data collection methods.",
                caption: "Four project stages organize support from study design to data delivery, with survey methods visible below.",
                focus: { x: .16, y: .362, width: .68, height: .126 } },
              { label: "Why SRD", src: "/srd/srd-redesigned-website.png", width: 1794, height: 4911,
                alt: "Four Why Us cards covering research experience, interviewer expertise, partnership, and academic standards, followed by a Get in Touch prompt.",
                caption: "Experience, partnership, and academic standards become four reasons to choose SRD, followed by Get in Touch.",
                focus: { x: .16, y: .507, width: .68, height: .112 } },
            ]} />
          </section>

          <section className="project-section" id="partners" aria-labelledby="srd-partners-title">
            <header className="srd-section-intro">
              <p className="srd-kicker">Partners</p>
              <h2 id="srd-partners-title">Make institutional relationships easy to recognize.</h2>
              <p>We separated institutional credibility from relevant research experience. Partners are grouped by institution type, with names and logos that clients can scan.</p>
            </header>
            <SrdDemo mode="partners" />
          </section>

          <section className="project-section" id="experience" aria-labelledby="srd-projects-title">
            <header className="srd-section-intro">
              <p className="srd-kicker">Projects</p>
              <h2 id="srd-projects-title">Scan titles. Open the details that matter.</h2>
              <p>The project list uses progressive disclosure to support a quick scan before deeper reading. <mark>Structured project details give clients the scale, method, population, and partner context needed to compare past work with their own needs.</mark></p>
            </header>
            <SrdDemo mode="projects" />
            <p className="srd-method-note">The first seven projects provide a manageable starting point. View all projects preserves access to the complete catalog.</p>
          </section>

          <section className="project-section" id="contact-design" aria-labelledby="srd-contact-title">
            <header className="srd-section-intro">
              <p className="srd-kicker">Contact</p>
              <h2 id="srd-contact-title">Help clients describe the project they have in mind.</h2>
              <p>We brought the existing direct contact information into a dedicated inquiry section. <mark>We added a guided inquiry for support needs, project details, and timeline alongside direct email and phone contact.</mark> The form gives clients prompts for introducing their research.</p>
            </header>
            <SrdVisual label="Redesigned Contact section" scrollable panels={[{
              label: "Project inquiry", src: "/srd/srd-redesigned-website.png", width: 1794, height: 4911,
              alt: "Redesigned contact section pairing direct contact information with a form for project support needs, description, and timeline.",
              caption: "A guided project inquiry sits alongside direct contact information.",
              focus: { x: .16, y: .813, width: .68, height: .135 },
            }]} />
          </section>

          <section className="project-section" id="outcome" aria-labelledby="srd-outcome-title">
            <header className="srd-section-intro">
              <p className="srd-kicker">Implementation & reflection</p>
              <h2 id="srd-outcome-title">From shared design decisions to a live website.</h2>
              <p>The team integrated the original content across the complete website, from institutional context and services to credibility, research experience, and inquiries. <mark>I implemented the agreed changes by modifying WordPress files locally, then worked with Jo, a UW engineer, to publish the redesigned pages.</mark></p>
            </header>
            <div className="srd-reflection">
              <p><a href="https://depts.washington.edu/sdrg/survey-research-division/welcome-to-the-survey-research-division/" target="_blank" rel="noreferrer">Visit the live UW / SRD website</a></p>
              <p>The project changed how I think about redesigns: each piece of content needs a clear role in what clients understand, trust, or do.</p>
              <p>Next, I would test how quickly prospective clients can identify a relevant service or project and move toward contact.</p>
            </div>
          </section>

          <section className="case-study-ending">
            <div><p>Next Project</p><h2>Crossover Car</h2><Link href="/crossover-car">View Case Study →</Link></div>
            <Link href="/#work">Back to Selected Work</Link>
          </section>
        </article>
        <SiteFooter />
      </div>
    </main>
  );
}
