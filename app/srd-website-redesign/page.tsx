import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow, CaseNav } from "../CaseNav";
import { CaseHeader, Intro, NextCase } from "../DesignCase";
import { Comparison, NavigationStudy, StudyStory } from "./DesignTour";
import { StudyExplorer } from "./SrdDemo";
import "./srd-reading.css";

export const metadata: Metadata = {
  title: "UW Survey Research Division Website Redesign — Suowei Wu",
  description: "How I helped UW’s Survey Research Division show prospective clients what it takes to run a study, with 11 project profiles and a guided inquiry form.",
};

const chapters = [
  ["context", "Overview"], ["problem", "Problem"], ["design-challenge", "Challenge"],
  ["decisions", "Services"], ["research", "Projects"], ["contact-design", "Inquiry"],
  ["iteration", "Iteration"], ["outcome", "Outcome"], ["reflection", "Reflection"],
] as const;

function LiveSite() {
  return (
    <a className="uw-live" href="https://depts.washington.edu/sdrg/survey-research-division/welcome-to-the-survey-research-division/"
      target="_blank" rel="noopener noreferrer">Visit live site <Arrow /></a>
  );
}

function Cover() {
  return (
    <>
      <CaseHeader />
      <section className="uw-cover dc-wide" aria-labelledby="uw-title">
        <Image src="/srd/quad-spring.webp" alt="" fill unoptimized priority className="uw-illustration" />
        <div className="uw-petals" aria-hidden="true">
          {[0,1,2,3,4,5,6].map(i => <i key={i} />)}
        </div>
        <Link href="/#work" className="dc-back"><Arrow direction="back" /> Selected work</Link>
        <div className="uw-lead">
          <p className="dc-kicker">
            <svg viewBox="0 0 40 40" width="23" height="23" fill="currentColor" aria-hidden="true">
              {[0, 72, 144, 216, 288].map(angle =>
                <path key={angle} transform={`rotate(${angle},20,20)`} d="M20 18C8 10 14 1 18 1L20 5L22 1C26 1 32 10 20 18Z" />)}
            </svg>
            Website redesign <span>/</span> 02 of 04
          </p>
          <h1 id="uw-title">UW Survey<br />Research Division</h1>
          <p className="uw-deck">I co-designed and built a page where researchers can explore 11 studies and ask UW for help with their own.</p>
          <div className="uw-actions">
            <LiveSite />
            <a href="#problem">The problem <span aria-hidden="true">↓</span></a>
          </div>
        </div>
      </section>
      <dl className="dc-meta dc-wrap" id="overview">
        <div><dt>My role</dt><dd>UX/UI Designer &amp;<br /> WordPress Developer</dd></div>
        <div><dt>Timeline</dt><dd>Spring–Summer 2026</dd></div>
        <div><dt>Team</dt><dd>Two designers, SRD staff<br /> and UW engineering</dd></div>
        <div><dt>Status</dt><dd><span className="uw-dot" />Live on WordPress</dd></div>
      </dl>
    </>
  );
}

function ResearchPath() {
  return (
    <ol className="uw-path" aria-label="Questions guiding the redesign">
      <li>
        <a href="#decisions">
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <rect x="9" y="8" width="26" height="32" rx="4" fill="#e8e0ff" />
            <rect x="16" y="4" width="12" height="8" rx="3" fill="#fff" />
            <path d="m15 20 2 2 4-5m-6 12 2 2 4-5m4-6h4m-4 9h4" />
          </svg>
          <span>Services <Arrow direction="next" /></span>
          Can you recruit families?
        </a>
      </li>
      <li>
        <a href="#research">
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <path d="M5 10h12l4 5h15v21H5z" fill="#ffecae" />
            <circle cx="28" cy="24" r="9" fill="#fff" />
            <path d="m35 31 6 7m-17-13 3 2 5-6" />
          </svg>
          <span>Projects <Arrow direction="next" /></span>
          Have you done this before?
        </a>
      </li>
      <li>
        <a href="#contact-design">
          <svg viewBox="0 0 44 44" aria-hidden="true">
            <rect x="4" y="11" width="36" height="24" rx="4" fill="#ffd8e3" />
            <path d="m5 13 17 13 17-13M6 34l12-11m20 11L26 23" />
          </svg>
          <span>Inquiry <Arrow direction="next" /></span>
          How do I get started?
        </a>
      </li>
    </ol>
  );
}

export default function SrdWebsiteRedesignPage() {
  return (
    <main className="dc-study uw-study" id="context">
      <Cover />
      <CaseNav project="UW Survey Research Division" chapters={chapters} />
      <article>
        <section className="dc-wrap dc-block" id="problem">
          <Intro number="01" label="The problem" title="Could UW interview the same families every year?">
            <p>For a researcher planning a long-term study, the answer could decide whether to contact UW’s Survey Research Division (SRD).</p>
            <p>The old site listed <strong>six current projects</strong>. None of the titles said how often interviews took place. A 25-year partnership with 426 families appeared as a single line.</p>
          </Intro>
          <StudyStory />

          <div className="uw-challenge" id="design-challenge">
            <Intro number="02" label="The design challenge" title="How do we show the work without burying the form?">
              <p>Another designer and I audited the site, reviewed similar research centers and spoke with SRD staff. We found that <strong>services, past work and contact details lived on three separate pages.</strong></p>
              <p>We brought them together around three questions. For clients ready to talk, we put “Start a Conversation” at the top so they could skip straight to the form.</p>
            </Intro>
            <ResearchPath />
          </div>
          <div id="srd-home"><Comparison name="home" /></div>
        </section>

        <section className="dc-wrap dc-block" id="decisions">
          <Intro number="03" label="Services" title="Start with the stage of the study.">
            <p>The old list mixed tasks like recruitment with methods like phone interviews. Someone who already had a study plan had to sift through both.</p>
            <p>We organized the work into <strong>four stages</strong>. A researcher can go straight to Step 03 for recruitment, then check the row below for phone interviews.</p>
          </Intro>
          <div id="srd-services"><Comparison name="services" /></div>
          <div className="uw-duo">
            <div id="about-srd">
              <Comparison name="about" />
              <h3>How experienced is SRD?</h3>
              <p>We pulled 25+ years of experience and five survey modes out of two dense paragraphs and placed them beside the team’s affiliations.</p>
            </div>
            <div id="why-srd">
              <Comparison name="why" />
              <h3>Who will do the work?</h3>
              <p>We replaced a general promise of quality with examples of how trained interviewers reach participants and work with clients.</p>
            </div>
          </div>
        </section>

        <section id="research" className="dc-wrap dc-block">
          <Intro number="04" label="Partners & projects" title="What can a familiar name tell you?">
            <p>The old page left visitors to match two lists of names. We grouped <strong>partners by institution type</strong> and linked them to related work. Try the UTHealth Houston card to see its two studies.</p>
            <p>For researchers looking for <strong>experience like theirs</strong>, we made the studies browsable on their own. The Intergenerational Project (TIP) shows how SRD interviewed children, parents and teachers online, by phone and in person.</p>
          </Intro>
          <StudyExplorer />
        </section>

        <section className="dc-wrap dc-block uw-inquiry" id="contact-design">
          <Intro number="05" label="Project inquiry" title="What if the plan is still taking shape?">
            <p>Phone and email left researchers guessing what to send. We kept both options and added a form with <strong>only three required fields</strong> for name, email and type of support.</p>
            <p>“Other / Not Sure Yet” lets someone ask for advice before they know which service to request. The brief and timeline can wait.</p>
          </Intro>
          <Comparison name="contact" />
        </section>

        <section id="iteration" className="uw-iteration">
          <div className="dc-wrap">
            <Intro number="06" label="Mobile iteration" title="One more row for larger type.">
              <p>When I built the page in WordPress, UW’s mobile menu overlapped our six section links. I moved the menu below them, but fitting three links per row left me with 11 px type.</p>
              <p>On phones up to 480 px wide, I switched to two columns. The extra row gave me room for <strong>14 px labels and taller tap targets.</strong></p>
            </Intro>
            <NavigationStudy />
          </div>
        </section>

        <section id="outcome" className="dc-wrap dc-block">
          <Intro number="07" label="Outcome" title="From services to inquiry on one page.">
            <p>I built our layouts in UW’s WordPress theme and worked with Jo, a UW engineer, to launch the page. Jo set up the project records and connected the form to SRD’s inbox.</p>
            <p>We haven’t measured how quickly researchers find a match or how many submit an inquiry.</p>
          </Intro>
          <div className="uw-delivery" id="delivery">
            <dl>
              <div><dt>Study profiles</dt><dd>11</dd></div>
              <div><dt>Partner cards</dt><dd>13</dd></div>
              <div><dt>Required fields</dt><dd>3 <span>of 7</span></dd></div>
            </dl>
            <LiveSite />
          </div>
        </section>

        <section id="reflection" className="dc-wrap dc-block uw-reflection">
          <Intro number="08" label="Reflection" title="I hid the best clue behind a click.">
            <p>To keep the list short, we tucked the details inside each project. Looking back at <a href="#experience">TIP</a>, I realized the title still gives a researcher little reason to open it.</p>
            <p>I’d test a one-line preview against the current list. I’d ask researchers to find a study that followed families over time, then compare <strong>which project they open first and how long it takes to find a match.</strong></p>
          </Intro>
          <figure className="uw-proposal">
            <figcaption>Proposed project preview</figcaption>
            <details>
              <summary>
                The Intergenerational Project (TIP)
                <span>Annual interviews with 426 families</span>
              </summary>
              <p>Over 25 years, SRD interviewed children, parents and teachers online, by phone and in person.</p>
            </details>
          </figure>
        </section>
      </article>
      <NextCase href="/crossover-car" image="/crossover-car/coast.webp" title="Crossover Car" number="03" />
    </main>
  );
}
