"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from "react";
import { useViewportPlayback } from "../useViewportPlayback";

function Expand() {
  return <svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none"
    stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5" />
  </svg>;
}

type Workflow = "bulk" | "single";
type DemoVariant = Workflow | "cover" | "glass";

export function DemoButton({variant}: {variant: DemoVariant}) {
  const ref = useRef<HTMLDialogElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const single = variant === "single";
  const title = (single ? "Single" : "Bulk") + " Analysis walkthrough";
  const [failed, setFailed] = useState(false);
  useViewportPlayback(video);
  function play() {
    ref.current?.showModal();
    const player = video.current!;
    setFailed(false);
    player.currentTime = 0;
    void player.play().catch(() => { if (player.error) setFailed(true); });
  }
  return (
    <>
      <button className={`ci-play ci-play-${variant}`} type="button" onClick={play} aria-haspopup="dialog"
        aria-label={variant === "glass" ? "Play the ClipsInsight demo" : undefined}>
        {variant !== "glass" && <>
          <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
            <path d="M3 2.8C3 1.3 4.3.6 5.6 1.4L14 6.6C15.2 7.3 15.2 8.7 14 9.4L5.6 14.6C4.3 15.4 3 14.7 3 13.2Z" />
          </svg>
          {variant === "cover" ? "Watch demo" : "Watch walkthrough"}<span>{single ? "0:06" : "0:26"}</span>
        </>}
      </button>
      <dialog className="ci-dialog ci-cinema" ref={ref} aria-label={title}
        onClick={e => { if (e.target === e.currentTarget) ref.current?.close(); }}
        onClose={() => video.current?.pause()}>
        <div className="ci-dialog-bar"><span>{title}</span>
          <button type="button" aria-label="Close video" onClick={() => ref.current?.close()}>×</button>
        </div>
        <video ref={video} src={`/clipsinsight/${single ? "single" : "bulk"}-analysis-walkthrough.mp4`}
          aria-label={title} controls muted playsInline preload="none" width="1764" height="1080" />
        {failed && <p>Unable to play the recording. <a href={`/clipsinsight/${single ? "single" : "bulk"}-analysis-walkthrough.mp4`}>Open the video file</a></p>}
      </dialog>
    </>
  );
}

const original = {file:"engagement-analyzer-before.png", width:1763, height:916, alt:"Eight result cards, each with an engagement rate in the fourth row."};
const ordered = {file:"ranked-view-clean-2x.png", width:3236, height:1548, alt:"Ranked view with engagement rates aligned down the right, highest first."};
const overview = {file:"dataset-overview-crisp.png", width:4866, height:951, alt:"20 videos with a mean engagement rate of 9.51% and four above average."};
const expanded = {file:"bulk-performance-context-crop-crisp.png", width:4614, height:840, alt:"Video #1 with 73.47% engagement beside the batch average and the industry reference."};
const grouped = {file:"performance-context-03-crisp.png", width:4746, height:4782, alt:"Top, middle and lower tiers of the same 20-video collection."};
const single = {file:"performance-context-01-crisp.png", width:4614, height:2454, alt:"Single Analysis with the original video link, four primary signals and a detailed breakdown."};
const concept = {file:"comparable-high-performing-prototype.png", width:1537, height:752, alt:"Concept comparison of two skincare posts with different opening shots and a suggested experiment."};
const bulkFlow = {file:"bulk-analysis-current.png", width:1794, height:2337, alt:"A file of TikTok links leads to a batch summary and videos ranked within each tier."};
const singleFlow = {file:"single-analysis-current.png", width:1794, height:1306, alt:"A single TikTok link leads to a report with an engagement rate marked High."};
type Shot = typeof original;
type Region = [left: number, top: number, width: number, height: number];

function Screen({shot}: {shot: Shot}) {
  return <Image src={`/clipsinsight/${shot.file}`} width={shot.width} height={shot.height} unoptimized alt={shot.alt} />;
}

// Compose detail views from the original captures. Enlarging always opens the full source.
function Crop({shot, region = [0, 0, 100, 100]}: {shot: Shot; region?: Region}) {
  const [x, y, w, h] = region;
  return (
    <span className="ci-crop" style={{aspectRatio: (shot.width * w) / (shot.height * h)}}>
      <span style={{width: 10000 / w + "%", transform: `translate(-${x}%, -${y}%)`}}><Screen shot={shot} /></span>
    </span>
  );
}

function Inspect({shot, title, flow, children}: {shot: Shot; title: string; flow?: Shot; children?: ReactNode}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  return (
    <>
      <button type="button" className="ci-preview" aria-label={`Enlarge screenshot · ${title}`} aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        {children ?? <Crop shot={shot} />}
        <span className="ci-expand"><Expand /></span>
      </button>
      <dialog className="ci-dialog" ref={dialog} aria-label={title} onClose={() => setZoom(false)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="ci-dialog-bar"><span>{title}</span>
          <button type="button" aria-label="Close screenshot" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className="ci-pan">
          {flow && <a className="ci-flow-link" href={`/clipsinsight/${flow.file}`} target="_blank" rel="noopener noreferrer">
            Full workflow with a different sample <span aria-hidden="true">↗</span>
          </a>}
          <button type="button" aria-label={zoom ? "Fit screenshot" : "Zoom in"} data-zoom={zoom} onClick={() => setZoom(!zoom)}>
            <Screen shot={shot} />
          </button>
        </div>
      </dialog>
    </>
  );
}

export function InView({className, children}: {className: string; children: ReactNode}) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = ref.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        target.dataset.entered = "true";
        observer.disconnect();
      }
    }, { rootMargin: "0px 0px -48px 0px" });
    observer.observe(target);
    return () => observer.disconnect();
  }, []);
  return <div className={className} ref={ref}>{children}</div>;
}

const reviewSteps = [
  { label: "Original", note: "All 12 fields have the same visual weight." },
  { label: "My audit", note: "I highlighted all eight rates. The highest, 26.76%, is on card seven." },
  { label: "Redesign", note: "I aligned the rates in one column and put the highest first." },
];

export function CompareScreens() {
  const [split, setSplit] = useState(100);
  const [annotated, setAnnotated] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);
  const step = split === 0 ? 2 : split < 100 ? -1 : annotated ? 1 : 0;

  function showStep(index: number) {
    setAnnotated(index !== 0);
    setSplit(index === 2 ? 0 : 100);
  }

  const comparison = () => (
    <div className="ci-compare" style={{"--split": `${split}%`} as CSSProperties}>
      <div className="ci-review">
        <div role="group" aria-label="Explore the redesign">
          {reviewSteps.map(({label}, index) => (
            <button key={label} type="button" aria-pressed={index === step} onClick={() => showStep(index)}>{label}</button>
          ))}
        </div>
        <p role="status">{reviewSteps[step]?.note ?? "Drag the divider to compare the card grid with the ranked list."}</p>
      </div>
      <div className="ci-reveal">
        <div className="ci-after">
          <Image src={`/clipsinsight/${ordered.file}`} width={ordered.width} height={ordered.height} alt={ordered.alt}
            unoptimized />
          <span className="ci-highlight ci-leader" aria-hidden="true" />
        </div>
        <div className="ci-before">
          <Image src={`/clipsinsight/${original.file}`} width={original.width} height={original.height} alt={original.alt}
            unoptimized />
          {annotated && [26.6,46.2,65.7,85.3].flatMap((x, i) =>
            [41,81.9].map((y,j) => <span key={x + "-" + y} aria-hidden="true"
              className="ci-highlight" data-leader={i === 2 && j === 1}
              style={{left:x+"%",top:y+"%",animationDelay:(i+4*j)*98+"ms"}} />))}
        </div>
        <div className="ci-rule" aria-hidden="true">
          <span><svg width="28" height="20" viewBox="0 0 28 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l-5 5 5 5m10-10 5 5-5 5" /></svg></span>
        </div>
        <input type="range" min="0" max="100" value={split} aria-label="Reveal original interface"
          aria-valuetext={`${split}% before, ${100 - split}% after`}
          onChange={e => { setAnnotated(true); setSplit(Number(e.currentTarget.value)); }} />
      </div>
    </div>
  );
  return (
    <figure id="insights">
      {comparison()}
      <figcaption className="dc-caption">
        <span>Drag to compare layouts from different batches.</span>
        <button type="button" aria-label="Enlarge comparison" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Expand /></button>
      </figcaption>
      <dialog className="ci-dialog" ref={dialog} aria-label="Compare interface designs"
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="ci-dialog-bar"><span>Original and redesigned results</span>
          <button type="button" aria-label="Close comparison" onClick={() => dialog.current?.close()}>×</button>
        </div>
        {comparison()}
        <div className="ci-compare-details">
          <strong>Before · A rate buried in each card</strong>
          <div className="ci-card-detail">
            <Crop shot={original} region={[56.2, 59, 39.6, 40.5]} />
            <span className="ci-highlight" data-leader="true" aria-hidden="true" />
            <span className="ci-highlight" aria-hidden="true" />
          </div>
          <strong>After · Highest rate first</strong>
          <div className="ci-list-detail">
            <Crop shot={ordered} region={[2.7, 5.8, 17.6, 37.9]} />
            <Crop shot={ordered} region={[78.6, 5.8, 18.7, 37.9]} />
          </div>
          <p className="dc-caption">Details from two different video batches.</p>
        </div>
      </dialog>
    </figure>
  );
}

export function EntryPoints() {
  return (
    <section className="ci-direction" id="design-challenge" aria-labelledby="ci-tasks">
      <header className="dc-intro">
        <div>
          <p className="dc-kicker">The design challenge</p>
          <h3 id="ci-tasks">How could I make up to 100 posts easy to compare without hiding the details?</h3>
        </div>
        <div className="dc-copy">
          <p>Bolder numbers would still leave creators scanning every card. <strong>I ranked the posts by engagement rate</strong> and kept likes, comments and shares one click away in each row.</p>
          <p>A single post has no peers to rank against. For that workflow, I used accounts of a similar size as the reference.</p>
        </div>
      </header>
      <InView className="ci-paths">
        <div>
          <h4><a href="#bulk-analysis">Which post should I study first? <span aria-hidden="true">↓</span></a></h4>
          <p>Bulk analysis · Rank within a batch</p>
          <Inspect shot={grouped} flow={bulkFlow} title="Bulk analysis · Ranked posts by tier">
            <span className="ci-path-list">
              <Crop shot={grouped} region={[4.3, 5.3, 16.45, 9.6]} />
              <Crop shot={grouped} region={[81.2, 5.3, 9, 9.6]} />
            </span>
          </Inspect>
        </div>
        <div>
          <h4><a href="#single-analysis">Is my result any good? <span aria-hidden="true">↓</span></a></h4>
          <p>Single analysis · Compare with similar accounts</p>
          <Inspect shot={single} flow={singleFlow} title="Single analysis · Performance labels">
            <Crop shot={single} region={[27.35, 38.65, 22.25, 18.75]} />
          </Inspect>
        </div>
      </InView>
    </section>
  );
}

export function BatchEvidence() {
  return (
    <figure id="bulk-overview">
      <InView className="ci-stack">
        <div className="ci-stack-summary">
          <Inspect shot={overview} title="The four overview cards and insight banner">
            <Crop shot={overview} />
            <span className="ci-tiles" aria-hidden="true">
              {[3, 27, 51, 75].map(left => <Crop key={left} shot={overview} region={[left, 31, 20, 34]} />)}
            </span>
          </Inspect>
        </div>
        <div className="ci-stack-row" id="bulk-detail">
          <Inspect shot={expanded} title="Expanded video and comparison details" />
        </div>
        <div className="ci-stack-caption">
          <div><strong>9.51%</strong><span>Batch average</span></div>
          <i>vs</i>
          <div><strong>73.47%</strong><span>Leading video</span></div>
        </div>
      </InView>
      <figcaption className="dc-caption">In this 20-post batch, seven made the top tier. Only four beat the average.</figcaption>
    </figure>
  );
}

export function GroupedEvidence() {
  return (
    <InView className="ci-groups">
      <Inspect shot={grouped} title="Performance tiers in the full batch">
        {[2.52, 35, 67.35].map(top => (
          <span className="ci-tier" key={top}>
            <Crop shot={grouped} region={[1, top, 12.25, 7.15]} />
            <i aria-hidden="true" />
            <Crop shot={grouped} region={[82, top + 2.5, 8.5, 4.6]} />
          </span>
        ))}
      </Inspect>
      <p className="dc-caption">First post in each tier.</p>
      <figure className="ci-critique">
        <div className="ci-example">
          <h4>Video #13 <strong>2.40%</strong></h4>
          <div className="ci-measure">
            <span>Batch rank</span><b>15th of 20</b>
            <div className="ci-places" aria-hidden="true">
              {Array.from({length:20}, (_, i) => <i key={i} data-current={i === 14} />)}
            </div>
          </div>
          <div className="ci-measure">
            <span>Provisional range</span><b>2–4%</b>
            <div className="ci-band" aria-hidden="true"><i /></div>
          </div>
        </div>
        <figcaption>The post landed in the bottom six even though its rate fell inside our reference range.</figcaption>
      </figure>
    </InView>
  );
}

export function SingleEvidence() {
  return (
    <InView className="ci-single">
      <div className="ci-single-stage">
        <Inspect shot={single} title="Single analysis result">
          <Crop shot={single} />
          <span className="ci-lift" aria-hidden="true">
            <Crop shot={single} region={[4,37.3,91,18.8]} />
          </span>
        </Inspect>
      </div>
      <div className="ci-reading" id="single-reading-order">
        <h3>Reading order</h3>
        <ol>
          <li><strong>Source link</strong><p>Replay the original post.</p></li>
          <li id="single-benchmarks"><strong>Four primary metrics</strong><p>Text labels keep the ratings readable without color.</p></li>
          <li id="single-detail"><strong>Supporting counts</strong><p>Check likes, comments and shares below.</p></li>
        </ol>
      </div>
    </InView>
  );
}

export function ConceptEvidence() {
  return (
    <InView className="ci-prototype">
      <Inspect shot={concept} title="Concept prototype">
        <Crop shot={concept} region={[.9,39.7,98.2,59]} />
      </Inspect>
      <div className="ci-experiment">
        <div><span aria-hidden="true" className="ci-thumb"><Crop shot={concept} region={[1.8,46.3,8.2,14]} /></span><span>Product first</span><strong>20.9%</strong></div>
        <div><span aria-hidden="true" className="ci-thumb"><Crop shot={concept} region={[51.9,46.3,8.2,14]} /></span><span>Reaction first</span><strong>22.1%</strong></div>
        <p><strong>Proposed test</strong>Keep the product and demo the same. Change only the opening shot and compare engagement.</p>
      </div>
    </InView>
  );
}
