"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Arrow } from "../CaseNav";
import { CaseMedia } from "./CaseMedia";

const symbols = {
  people: <><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20v-1a6.5 6.5 0 0 1 13 0v1M16 5a3.5 3.5 0 0 1 0 6.5M18 14c2.4.8 3.5 2.7 3.5 5v1"/></>,
  road: <path d="M8 3 3 21M16 3l5 18M12 4v3m0 4v3m0 4v3"/>,
  wallet: <><path d="M20 8V6H5a2 2 0 0 1 0-4h11v4M3 4v14a2 2 0 0 0 2 2h15v-4"/><path d="M21 10h-5a3 3 0 0 0 0 6h5z"/></>,
  shield: <path d="M12 2 3.5 5v5c0 5 3 9 8.5 12 5.5-3 8.5-7 8.5-12V5zM8.5 11.5 11 14l4.5-5"/>,
  spark: <path d="M9.5 4Q10 13 18 13q-8 .5-8.5 9Q9 13.5 1 13q8-.5 8.5-9ZM19 1.5V8M15.75 4.75h6.5"/>,
  tick: <path d="m5 12 5 5 9-10"/>,
  warning: <><circle cx="12" cy="12" r="9"/><path d="M12 7v6m0 3v.5"/></>,
  down: <path d="m6 9 6 6 6-6"/>,
  seat: <><rect x="8.5" y="2" width="7" height="4" rx="1.8"/><path d="M6 11V9c0-1 .6-1.5 2-1.5h8c1.4 0 2 .5 2 1.5v2m-13 1-1 6h16l-1-6M6 18v3h12v-3" /></>,
};

function Icon({ name }: { name: keyof typeof symbols }) {
  return <svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.75" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{symbols[name]}</svg>;
}

function useArrival() {
  const target = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const element = target.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || (entry.intersectionRatio < .28 && entry.intersectionRect.height < innerHeight * .3)) return;
      setShown(true);
      observer.disconnect();
    }, { threshold: [0, .15, .28], rootMargin: "-58px 0px -40px" });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return { target, shown };
}

function ProductBar({ label }: { label: string }) {
  return (
    <div className="drv-bar">
      <span>
        <svg width="36" height="26" viewBox="0 0 40 28" fill="none" aria-hidden="true">
          <path d="M1 23 14 3h7L8 23zM14 23l9-14 4 6-5 8zM25 3h7l8 13h-7z" fill="currentColor"/>
        </svg>Crossover
      </span>
      <span>{label}</span>
    </div>
  );
}

function Vehicle({ kia }: { kia: boolean }) {
  return (
    <div className="drv-vehicle" data-kia={kia}>
      <Image src={kia ? "/crossover-car/telluride.webp" : "/crossover-car/rav4.webp"} alt={kia ? "Navy Kia Telluride, side view" : "Sage Toyota RAV4, side view"} width={1774} height={887} unoptimized />
    </div>
  );
}

function ProfileLine({ icon, label, children }: { icon: keyof typeof symbols; label: string; children: ReactNode }) {
  return (
    <div className="drv-line">
      <dt><Icon name={icon} />{label}</dt>
      <dd>{children}</dd>
    </div>
  );
}

const tripSizes = [5, 6, 7] as const;

function MatchOption({ kia, group }: { kia: boolean; group: number }) {
  const capacity = kia ? 7 : 5;
  const shortage = group - capacity;
  return (
    <div className="drv-pick">
      <div className="drv-pick-head">
        <div className="drv-small">{kia ? "2023" : "2021"} · {capacity} seats</div>
        <h3>{kia ? "Kia Telluride SX" : "Toyota RAV4 XLE"}</h3>
        <strong>{kia ? "$37,800" : "$24,500"}</strong>
      </div>
      <div className="drv-showroom">
        <i aria-hidden="true" /><Vehicle kia={kia} />
      </div>
      <div className="drv-reasons">
        <p><Icon name="tick" />Fits 4 daily</p>
        <p data-short={shortage > 0} aria-live="polite" aria-atomic="true">
          <span className="sr-only">{kia ? "Kia" : "Toyota"} · </span>
          <Icon name={shortage > 0 ? "warning" : "tick"} />
          {shortage > 0 ? `${shortage} seat${shortage === 1 ? "" : "s"} short on trips` : `Fits ${group} on trips`}
        </p>
        <p><Icon name="warning" />{kia ? "Inspection missing" : "Tires due soon"}</p>
      </div>
    </div>
  );
}

function Match({ group, update }: { group: number; update: (people:number) => void }) {
  const { target, shown } = useArrival();
  return (
    <div className="drv-demo drv-match" data-shown={shown}>
      <ProductBar label="AutoMatch" />
      <div className="drv-match-body">
        <div className="drv-brief">
          <div className="drv-small"><Icon name="spark" /> Your driving profile</div>
          <h3>How you’ll use it</h3>
          <dl>
            <ProfileLine icon="people" label="Daily · required">4 people</ProfileLine>
            <ProfileLine icon="seat" label="Trips · preferred">
              <label className="drv-select">
                <select value={group} aria-label="Preferred seats for occasional trips" onChange={e=>update(Number(e.target.value))}>
                  {tripSizes.map(n=><option key={n} value={n}>{n} people</option>)}
                </select><Icon name="down" />
              </label>
            </ProfileLine>
            <ProfileLine icon="wallet" label="Spending limit">$40,000</ProfileLine>
            <ProfileLine icon="shield" label="Main concern">Repair bills</ProfileLine>
          </dl>
        </div>
        <div className="drv-shortlist" ref={target}>
          <MatchOption kia group={group} />
          <MatchOption kia={false} group={group} />
          <div className="drv-match-actions">
            <a className="drv-next" href="#check">Kia report <Arrow direction="next" /></a>
            <a className="drv-next" href="#compare">Compare both <Arrow direction="next" /></a>
          </div>
        </div>
      </div>
    </div>
  );
}

function ReportDrawing() {
  return (
    <svg className="drv-elevation" viewBox="0 0 290 108" fill="none" stroke="currentColor" strokeWidth="1.65"
      strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
      <g stroke="#bac6c3" strokeWidth="1">
        <path d="M3 91h284M13 10v90m264-90v90M59 53v51m165-51v51" strokeDasharray="3 4" />
        <path d="M13 15h264M59 100h165" />
      </g>
      <path stroke="#dc652b" strokeWidth="2.6" d="m10 18 6-6m258 6 6-6M56 103l6-6m159 6 6-6" />
      <path className="drv-outline" pathLength="1" d="M38 77 17 74l-4-5 2-9 1-20 8-16-3-3q63-4 140-1 9 0 19 5l34 19 42 5 16 5 3 11-1 5 3 6-6 2h-26l-2-10q-4-15-19-15t-19 15l-2 10H80l-2-10q-4-15-19-15T40 68Z" />
      <path d="m22 41 7-14 43-1 7 16Zm62 1-6-16 45-.4 3 17Zm49 1-4-17 30 .4q9 0 16 4l23 14Z" fill="#f1f5f4" />
      <path strokeWidth="1.2" d="M38 17h49m9 0h50M80 44l-1 11 8 14h102l3-22m-64-3 2 24M89 49h9m40 0h9M19 46h8l-2 10h-6m248 2-16-2 9 4 8 1 1 7m-73-23-6-5 3-4 8 4-2 6M87 73h108" />
      {[59,224].map(x => (
        <g key={x} transform={`translate(${x} 74)`}>
          <circle r="17" /><circle r="11" strokeWidth="3" /><circle r="4" />
          <path d="M0-10v6m0 8v6M-10 0h6m8 0h6M-7-7l4 4m6 6 4 4M-7 7l4-4m6-6 4-4" strokeWidth="1" />
        </g>
      ))}
    </svg>
  );
}

function Check() {
  const { target, shown } = useArrival();
  return (
    <div className="drv-demo drv-check" ref={target} data-shown={shown}>
      <ProductBar label="AutoCheck" />
      <div className="drv-report">
        <div className="drv-report-head">
          <div>
            <div className="drv-small">2023 Kia Telluride SX · 38,000 mi</div>
            <h3>Inspection still needed</h3>
          </div>
          <ReportDrawing />
        </div>
        <div className="drv-columns">
          <div>
            <h4>Vehicle history</h4>
            <p>No issues reported across five checks.</p>
            <ul>{["Title", "Flood history", "Accident history", "Odometer", "Open recalls"].map((s, i)=>
              <li key={s} style={{animationDelay:(i * 115 + 100) + "ms"}}><Icon name="tick" />{s}</li>)}</ul>
          </div>
          <div>
            <h4>Asking price</h4>
            <p>The listing falls below the local range.</p>
            <dl className="drv-price">
              <div><dt>Listing</dt><dd>$37,800</dd></div>
              <div><dt>Local range</dt><dd>$38,500–$40,200</dd></div>
              <div><dt>Midpoint</dt><dd>$39,350</dd></div>
              <div><dt>Below midpoint</dt><dd>$1,550</dd></div>
            </dl>
          </div>
        </div>
        <div className="drv-caution">
          <Icon name="warning" />
          <div>
            <h4>Repair risk is still unknown.</h4>
            <p>Check the service history and arrange an independent inspection before you buy.</p>
          </div>
          <a href="#compare">Compare cars <Arrow direction="next" /></a>
        </div>
      </div>
    </div>
  );
}

function SeatMap({ capacity, people }: { capacity: number; people: number }) {
  const short = people > capacity;
  return (
    <div className="drv-seats" data-short={short}>
      <div aria-hidden="true">{Array.from({ length:Math.max(people, capacity) }, (_, i) => (
        <span data-missing={i >= capacity} data-taken={i < people} key={i}><Icon name="seat" /></span>
      ))}</div>
      <strong>{short ? `${people - capacity} seat${people - capacity > 1 ? "s" : ""} short` : `Fits all ${people}`}</strong>
    </div>
  );
}

type Trip = "daily" | "occasional" | "auto";

function Compare({ group, trip, onTrip }: { group: number; trip: Trip; onTrip: (value: Trip) => void }) {
  const { target, shown } = useArrival();
  const { target: seatsRef, shown: seatsVisible } = useArrival();
  const [previewTrips, setPreviewTrips] = useState(false);
  useEffect(() => {
    if (!seatsVisible || trip !== "auto") return;
    const delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 1850;
    const timer = window.setTimeout(() => setPreviewTrips(true), delay);
    return () => window.clearTimeout(timer);
  }, [seatsVisible, trip]);
  const weekend = trip === "auto" ? previewTrips : trip === "occasional";
  const people = weekend ? group : 4;
  return (
    <div className="drv-demo drv-compare" ref={target} data-shown={shown}>
      <ProductBar label="Comparison" />
      <div className="drv-cars">
        {[true,false].map(kia => (
          <div key={String(kia)}>
            <span className="drv-small">{kia ? "2023" : "2021"} · AutoMatch</span>
            <h3>{kia ? "Kia Telluride SX" : "Toyota RAV4 XLE"}</h3>
            <Vehicle kia={kia}/>
            <div className="drv-cost">{kia ? "$37,800" : "$24,500"}</div>
          </div>
        ))}
      </div>
      <div className="drv-occupancy">
        <div role="group" aria-label="Trip type">
          {[false,true].map(occasional =>
            <button key={String(occasional)} type="button" aria-pressed={weekend === occasional}
              onClick={() => onTrip(occasional ? "occasional" : "daily")}>
              {occasional ? `Trips · ${group}` : "Daily · 4"}
            </button>)}
        </div>
        <div ref={seatsRef} className="drv-seat-row" aria-live="polite">
          <SeatMap capacity={7} people={people} />
          <SeatMap capacity={5} people={people} />
        </div>
      </div>
      <table>
        <caption className="sr-only">Example listings for the 2023 Kia Telluride SX and 2021 Toyota RAV4 XLE</caption>
        <thead className="sr-only"><tr><th>Kia</th><th>Specification</th><th>Toyota</th></tr></thead>
        <tbody>{[
          ["7 seats", "Capacity", "5 seats"],
          ["21 mpg", "Combined fuel economy", "29 mpg"],
          ["196.9 in", "Length", "180.9 in"],
          ["87.0 ft³", "Cargo · rear rows folded", "69.8 ft³"],
          ["Inspection missing", "Condition", "Inspection unconfirmed"],
          ["Review service records", "Next check", "Tires · $700–900 est."],
        ].map(([a,label,b]) => <tr key={label}><td>{a}</td><th scope="row">{label}</th><td>{b}</td></tr>)}</tbody>
      </table>
    </div>
  );
}

const drafts = {
  match: {
    src: "flow-concerns.png", width: 1155, height: 534,
    alt: "The original AutoMatch prompt lists unexpected repair bills, fuel, monthly costs and space as concerns.",
    label: "AutoMatch", number: "05",
    heading: <>Four seats every day.<br/><em>Six on occasion.</em></>,
    before: "I asked what worried buyers, then showed only the Kia. The family could miss a Toyota that fits their daily routine for $13,300 less.",
    change: "I made extra seats optional and put both cars side by side. Buyers can change the trip size and see who fits.",
    caption: "Prototype question about ownership concerns",
  },
  check: {
    src: "autocheck-assessment-focused.png", width: 868, height: 927,
    alt: "The earlier report led with Promising candidate — inspection required, then explained price and seating.",
    label: "AutoCheck", number: "06",
    heading: <>Which words should <em>come first?</em></>,
    before: "I wrote “Promising candidate — inspection required.” A buyer worried about repair bills could stop reading after the first two words.",
    change: "I put the missing inspection first. Five clean record checks and a price $1,550 below the local midpoint still tell us little about future repairs.",
    caption: "Earlier report summary",
  },
  compare: {
    src: "comparison-your-fit.png", width: 1182, height: 772,
    alt: "The original table has separate rows for four required seats and six preferred seats.",
    label: "Comparison", number: "07",
    heading: <>When does the Toyota <em>fall short?</em></>,
    before: "My original table rated the Toyota “Good” and the Kia “Strong.” Buyers had to read two seating rows to see when that difference mattered.",
    change: "I replaced the ratings in this view with a seat map. Switch between a daily drive and a group trip to see who fits.",
    caption: "Original side-by-side table",
  },
} as const;

function PrototypeDetail({ feature }: { feature: keyof typeof drafts }) {
  const draft = drafts[feature];
  return (
    <figure className="drv-draft" data-feature={feature}>
      <div className="drv-archive">
        <a className="drv-excerpt" href={`/crossover-car/${draft.src}`} target="_blank" rel="noreferrer"
          aria-label={`Open original ${feature} screen at full size`}>
          <div>
            <Image alt={draft.alt} src={`/crossover-car/${draft.src}`} width={draft.width} height={draft.height} unoptimized />
          </div>
        </a>
        <p>{draft.caption}</p>
        {feature === "compare" && (
          <div className="drv-transcript">
            <table>
              <caption>Seating rows from the original table</caption>
              <thead><tr><th scope="col">Trip</th><th scope="col">Kia</th><th scope="col">Toyota</th></tr></thead>
              <tbody>
                <tr><th scope="row">Daily · 4</th><td>Meets requirement</td><td>Meets requirement</td></tr>
                <tr><th scope="row">Trips · 6</th><td>Accommodates 6 occupants</td><td>Does not meet preference</td></tr>
              </tbody>
            </table>
            <a href={`/crossover-car/${draft.src}`} target="_blank" rel="noreferrer">View original table <Arrow /></a>
          </div>
        )}
      </div>
      <figcaption>
        <p className="dc-kicker"><b>{draft.number}</b>{draft.label}</p>
        <h2>{draft.heading}</h2>
        <p>{draft.before}</p>
        <p className="drv-choice">{draft.change}</p>
      </figcaption>
    </figure>
  );
}

function Outcome({ group, update }: { group: number; update: (people: number) => void }) {
  return (
    <section id="outcome" className="dc-wrap drv-outcome">
      <div className="drv-result">
        <p className="dc-kicker"><b>08</b>Prototype outcome</p>
        <h2>What changed <em>for buyers?</em></h2>
        <ol className="drv-benefits">
          <li>
            <a href="#match">AutoMatch <Arrow direction="up" /></a>
            <div className="drv-glimpse drv-options">
              <div><Vehicle kia /><strong>$37,800</strong></div>
              <div><Vehicle kia={false} /><strong>$24,500</strong></div>
            </div>
            <div>
              <h3>One search, two cars</h3>
              <p>With extra seats optional, buyers can find the cheaper Toyota without redoing their search.</p>
            </div>
          </li>
          <li>
            <a href="#check">AutoCheck <Arrow direction="up" /></a>
            <div className="drv-glimpse drv-records">
              <strong><Icon name="warning" /> Inspection missing</strong>
              <div aria-hidden="true">{[1,2,3,4,5].map(n => <Icon key={n} name="tick" />)}</div>
              <span>5 clear history checks</span>
            </div>
            <div>
              <h3>Know what to ask</h3>
              <p>The alert prompts buyers to ask for the Kia’s inspection report before booking a visit.</p>
            </div>
          </li>
          <li>
            <a href="#compare">Comparison <Arrow direction="up" /></a>
            <div className="drv-glimpse drv-fit">
              <div role="group" aria-label="People on occasional trips">
                {tripSizes.map(n => (
                  <button type="button" key={n} aria-pressed={group === n} onClick={() => update(n)}>{n} people</button>
                ))}
              </div>
              <div aria-hidden="true">
                <span>Kia</span><SeatMap capacity={7} people={group} />
                <span>Toyota</span><SeatMap capacity={5} people={group} />
              </div>
            </div>
            <div>
              <h3>See who fits</h3>
              <p aria-live="polite" aria-atomic="true">{group === 5
                ? <>Both cars fit five. The Toyota costs <strong>$13,300 less</strong> before new tires.</>
                : <>Both fit four. The Toyota is {group === 6 ? "one seat short for six" : "two seats short for seven"}. Is the Kia worth <strong>$13,300 more?</strong></>}</p>
            </div>
          </li>
        </ol>
      </div>
      <p className="dc-caption">Sample listings from an academic prototype. The revised designs still need testing with buyers.</p>
    </section>
  );
}

export function DriveStory() {
  const [group, setGroup] = useState(6);
  const [trip, setTrip] = useState<Trip>("auto");
  function updateGroup(people: number) {
    setGroup(people);
    setTrip("occasional");
  }
  return (
    <>
      <section className="dc-block dc-wrap" id="match">
        <PrototypeDetail feature="match" />
        <p className="drv-demo-label">Revised design <span>Changing trip size also updates Comparison.</span></p>
        <Match group={group} update={updateGroup} />
        <p className="dc-caption">Sample listings with AI-generated vehicle illustrations.</p>
        <details id="match-walkthrough" className="drv-sources" onToggle={e=>{if (!e.currentTarget.open) e.currentTarget.querySelector("video")?.pause();}}>
          <summary>Watch the original AutoMatch walkthrough <span>18 sec</span></summary>
          <CaseMedia asset="match" caption="Early interactive prototype with the student commute scenario." />
        </details>
      </section>

      <section className="dc-block dc-wrap" id="check">
        <PrototypeDetail feature="check" />
        <p className="drv-demo-label">Revised design <span>Check the records and the price separately.</span></p>
        <Check />
      </section>

      <section className="dc-block dc-wrap" id="compare">
        <PrototypeDetail feature="compare" />
        <p className="drv-demo-label">Revised design <span>Daily driving and occasional trips.</span></p>
        <Compare group={group} trip={trip} onTrip={setTrip} />
        <p className="dc-caption">Illustrative prices and specifications. The count includes the driver. Seat count alone can’t confirm child-seat fit.</p>
      </section>
      <Outcome group={group} update={updateGroup} />
    </>
  );
}
