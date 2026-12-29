import { Arrow } from "../CaseNav";
import Image from "next/image";
import { BuyerPortrait } from "./BuyerPortrait";
import { JourneyArt } from "./JourneyArt";
import { ResearchRoute } from "./ResearchRoute";

const study = {
  capitalOne: "https://www.capitalone.com/about/newsroom/2025-car-buying-outlook-report/",
  cox: "https://www.coxautoinc.com/insights/cox-automotives-car-buyer-journey-study-reveals-record-high-satisfaction-among-new-and-ev-buyers/",
  carGurus: "https://investors.cargurus.com/news-releases/news-release-details/cargurus-study-reveals-how-ai-and-omnichannel-shopping-are",
  deloitte: "https://www.deloitte.com/content/dam/assets-shared/docs/industries/consumer/2025/2025-global-automotive-consumer-study-january.pdf#page=16",
  experian: "https://www.experian.com/blogs/insights/auto-data-driven-decisions-why-dealers-should-lead/",
};

const buyers = [
  ["student", "International student", "Michigan", "A short stay and a tight budget. How much will the car cost to own?"],
  ["commuter", "New commuter", "Los Angeles", "Two hours on the road each day. Which cars are worth a closer look?"],
  ["parent", "Parent", "Seattle", "Four seats most days, six on some trips. Is a third row worth paying for?"],
] as const;

function Chapter({ number, children }: { number: string; children: string }) {
  return <p className="dc-kicker"><b>{number}</b>{children}</p>;
}

const problems = [
  {
    figure: "34%", source: "Capital One", url: study.capitalOne,
    finding: "of Gen Z car buyers felt overwhelmed during the buying process.",
    decision: "When classmates struggled with our filters, I made extra seats optional. That kept the Toyota on the list.",
    tool: "AutoMatch", href: "#match",
  },
  {
    figure: "61%", source: "Experian", url: study.experian,
    finding: "of prospective buyers and lessees said frequent repairs could sway a used-car purchase.",
    decision: "Five clean record checks can’t rule out costly repairs. I put the missing inspection first so buyers know what to ask for.",
    tool: "AutoCheck", href: "#check",
  },
  {
    figure: "44%", source: "CarGurus", url: study.carGurus,
    finding: "of surveyed car buyers and sellers were interested in using AI to compare vehicles.",
    decision: "I replaced “Good” and “Strong” with a seat map. The Toyota fits four but falls one seat short on trips with six.",
    tool: "Comparison", href: "#compare",
  },
] as const;

function Problem() {
  return (
    <section className="dc-wrap drv-briefing" id="gap">
      <header>
        <Chapter number="01">The problem</Chapter>
        <h2>Would you pay <em>$13,300 more?</em></h2>
        <p>In our sample search, a family needs <strong>four seats daily and six on occasion.</strong> A six-seat filter hides a $24,500 Toyota. The $37,800 Kia fits everyone, but its inspection report is missing.</p>
      </header>
      <figure className="drv-comic">
        <div className="drv-scenes">
          <div><JourneyArt scene="search" /></div>
          <div><JourneyArt scene="test" /></div>
          <svg className="drv-turn" viewBox="0 0 103 76" aria-hidden="true">
            <path d="M8 47Q35 6 54 27C67 46 30 49 46 28Q67 9 93 36M86 16L94 37 73 38" />
          </svg>
        </div>
        <figcaption>
          <span><i>A</i> What do I need?</span>
          <span><i>B</i> What should I check?</span>
        </figcaption>
      </figure>
      <div className="drv-evidence">
        <p className="drv-eyebrow">2025 U.S. surveys · My design decisions</p>
        <ul>
          {problems.map(({ figure, source, url, finding, decision, tool, href }) => (
            <li key={tool}>
              <div>
                <p><strong>{figure}</strong> {finding}</p>
                <Citation href={url}>{source}</Citation>
              </div>
              <p>{decision}</p>
              <a href={href}>{tool} <Arrow direction="next" /></a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Citation({ href, children }: { href: string; children: string }) {
  return <a href={href} target="_blank" rel="noreferrer">{children} <Arrow /></a>;
}

const stops = [
  {
    scene: "shortlist", caption: "Making a shortlist", figure: "53%",
    alt: "A row of different crossovers in a sunlit parking lot.",
    finding: "of shoppers considered at least three brands at the start.",
    source: <Citation href={study.carGurus}>CarGurus</Citation>,
    context: <>In a separate survey, 47% were open to domestic or foreign brands if the car met their needs. <Citation href={study.deloitte}>Deloitte</Citation></>,
    decision: "I asked about daily trips and budget first so buyers could start without picking a brand.",
  },
  {
    scene: "records", caption: "Checking the history", figure: "98%",
    alt: "A vehicle record and car key on a mechanic’s workbench.",
    finding: "of respondents valued a vehicle history report when considering a used car.",
    source: <Citation href={study.experian}>Experian</Citation>,
    decision: "I linked each recommendation to a report so buyers could check the records themselves.",
  },
  {
    scene: "visit", caption: "Seeing it in person", figure: "86%",
    alt: "A driver trying out a car on a winding coastal road.",
    finding: "of shoppers still chose to see the car in person before buying.",
    source: <Citation href={study.carGurus}>CarGurus</Citation>,
    decision: "I made the missing inspection the first thing a buyer sees before a visit.",
  },
];

function Research() {
  return (
    <section id="research">
      <div className="drv-fieldwork dc-wrap">
        <header>
          <Chapter number="02">Market research</Chapter>
          <h2>How buyers <em>narrow the field.</em></h2>
        </header>
        <ResearchRoute>
          {stops.map(({ scene, caption, alt, figure, finding, source, context, decision }, index) => (
            <li key={scene}>
              <div className="drv-frame">
                <div className="drv-mat">
                  <figure className="drv-print">
                    <Image src={`/crossover-car/${scene}.webp`} width={1536} height={1024} unoptimized alt={alt} />
                    <figcaption><span>Fig. 0{index + 1}</span>{caption}</figcaption>
                  </figure>
                </div>
              </div>
              <div className="drv-finding">
                <div>
                  <p className="drv-stat"><strong>{figure}</strong> {finding}</p>
                  <div className="drv-citation">{source}</div>
                  {context && <p className="drv-context">{context}</p>}
                  <p className="drv-response">
                    <svg width="26" height="24" viewBox="0 0 26 24" fill="none" aria-hidden="true">
                      <path d="M2 2v7a6 6 0 0 0 6 6h15m-6-6 6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>{decision}
                  </p>
                </div>
              </div>
            </li>
          ))}
        </ResearchRoute>
        <p className="drv-study-note">These U.S. surveys covered a broad range of buyers. In a separate <Citation href={study.cox}>Cox Automotive study</Citation>, 64% of used-car buyers were highly satisfied with the purchase process.</p>
      </div>
      <div className="drv-personas dc-wrap">
        <p className="drv-eyebrow">Working personas</p>
        <h3>Who’s behind the wheel?</h3>
        <ol>
          {buyers.map(([kind, role, location, concern], index) => (
            <li key={kind}>
              <div className="drv-pass"><span>Driver 0{index+1}</span><span>{location}</span></div>
              <div className="drv-face"><BuyerPortrait kind={kind} /></div>
              <div><h4>{role}</h4><p>{concern}</p></div>
            </li>
          ))}
        </ol>
        <p>We chose the family scenario because it put two priorities in conflict. Treating every trip as a six-person trip could rule out the most affordable option.</p>
      </div>
    </section>
  );
}

const criteria = [
  ["Financials", "Can I afford it?", "The Toyota costs less up front. Its tires are due for replacement."],
  ["History & trust", "What’s still unknown?", "The Kia’s records look clean. Its mechanical condition is unverified."],
  ["Core specs", "Will it fit my routine?", "Both cars seat four. Only the Kia can carry six."],
] as const;

function Synthesis() {
  return (
    <section className="dc-wrap drv-synthesis" id="synthesis">
      <div>
        <Chapter number="03">The design challenge</Chapter>
        <h2>How much should the <em>AI decide?</em></h2>
        <p>We started with a marketplace full of filters. I wanted the AI to explain why a car made the shortlist and what could still rule it out. I used our team’s three questions to structure the report and comparison.</p>
        <div className="drv-car-study">
          <svg viewBox="0 0 480 240" fill="none" aria-hidden="true">
            <circle cx="233" cy="119" r="118" fill="#fee8cb" />
            <circle cx="233" cy="119" r="108" stroke="#e09d5e" strokeDasharray="2 5" />
            <path d="M18 201H466M48 214H174M234 214H390" stroke="#88a5a0" />
            <path d="m58 77-19-2m28-12L54 50m27 7-3-20M419 42v39m-20-20h39M448 27v17m-9-9h18" stroke="#de7537" strokeWidth="3.5" strokeLinecap="round" />
          </svg>
          <Image alt="" width={1774} height={887} src="/crossover-car/rav4.webp" unoptimized />
        </div>
      </div>
      <svg className="drv-branches" viewBox="0 0 800 76" preserveAspectRatio="none" fill="none" aria-hidden="true">
        <path pathLength="1" d="M400 0Q400 33 350 33H40Q1 33 1 66V76" />
        <path pathLength="1" d="M400 0V76" />
        <path pathLength="1" d="M400 0Q400 33 450 33H760Q799 33 799 66V76" />
      </svg>
      <ol>{criteria.map(([name, question, response]) =>
        <li key={name}>
          <div className="drv-eyebrow">{name}</div>
          <h3>{question}</h3>
          <p>{response}</p>
        </li>
      )}</ol>
      <div className="drv-routes">
        <h3>Two ways in</h3>
        <p>Starting from scratch? <a href="#match">AutoMatch</a> builds a shortlist.</p>
        <p>Already saved a car? Skip to <a href="#check">AutoCheck</a> or <a href="#compare">Comparison</a>.</p>
      </div>
    </section>
  );
}

function PaperFilters({ revised }: { revised?: boolean }) {
  return (
    <div className="drv-sketch">
      <div className="drv-eyebrow">{revised ? "Revised sketch" : "First sketch"}</div>
      <div className="drv-sheet" aria-hidden="true">
        <div><i /><i /><i /><span>{revised ? "Search near me" : "All listings"}</span></div>
        <div>
          <div className="drv-filter">
            <strong>Filters</strong>
            {["Budget", "Use", "Vehicle type", ...(revised ? [] : ["Color", "Trim", "Features"])].map(item =>
              <span key={item}>{item}</span>)}
          </div>
          <div className="drv-sketch-list">{[0,1].map(i=>
            <div key={i}>
              <svg viewBox="0 0 114 50" fill="none" stroke="currentColor" strokeWidth="2.3" strokeLinejoin="round">
                <path d="M5 38V26l6-6 19-3L47 5l40 1 15 11 6 3 2 18H5Z" fill={i ? "#e4e9e1" : "#e0ece9"}/>
                <path d="m38 18 11-9 14 .3V18Zm30 0V9l16 1 11 8Z" fill="#fff"/>
                <circle cx="26" cy="38" r="8" fill="currentColor"/><circle cx="88" cy="38" r="8" fill="currentColor"/>
              </svg>
              <div><b /><b /><b /></div>
            </div>)}
            {revised && <span>Details · Color, trim, features</span>}
          </div>
        </div>
      </div>
      <p>{revised ? "We kept budget, use and vehicle type up front. Color, trim and features moved to the listing." : "Color and trim had the same visual weight as the buyer’s budget."}</p>
    </div>
  );
}

function Iterations() {
  return (
    <section className="drv-iteration" id="iterations">
      <div className="drv-paper dc-wide">
        <div>
          <Chapter number="04">Testing & iteration</Chapter>
          <h2>Which choices <span>can wait?</span></h2>
          <p><strong>Paper prototype.</strong> Classmates found the sidebar overwhelming. We kept the choices that shape a shortlist and asked for location at signup to surface nearby cars.</p>
        </div>
        <figure className="drv-sketchbook">
          <div><PaperFilters /><Arrow direction="next" /><PaperFilters revised /></div>
          <figcaption>Sketches redrawn from classroom feedback.</figcaption>
        </figure>
      </div>
      <div className="drv-debrief dc-wrap">
        <div>
          <p className="drv-eyebrow">Web prototype</p>
          <blockquote>
            <p>“From this page, what do you think the AI is doing for you?”</p>
            <cite>Our think-aloud interview prompt</cite>
          </blockquote>
          <p>We asked people to check a car by link or VIN. They questioned paying for another report when CarMax already offered one. That pushed me to show what the records meant for <strong>this buyer’s concerns.</strong></p>
        </div>
        <dl>
          <div><dt>Copying links interrupted the search.</dt><dd>I put a <a href="#check">report link</a> on each match. Buyers still need to import outside listings.</dd></div>
          <div><dt>The score was hard to interpret.</dt><dd>I separated vehicle records, price and personal fit so a good price couldn’t hide a missing inspection.</dd></div>
          <div><dt>People wondered if the AI was selling cars.</dt><dd>We brought the tools into one assistant. I gave buyers a <a href="#compare">side-by-side comparison</a> so they could question its pick.</dd></div>
        </dl>
      </div>
    </section>
  );
}

export function CaseProcess() {
  return <><Problem /><Research /><Synthesis /><Iterations /></>;
}
