"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type CSSProperties } from "react";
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

const original = {file: "engagement-analyzer-before.png", width:1763, height:916, alt:"Original results with engagement rate buried in the fourth row of every card."};
const overview = {file: "dataset-overview-crisp.png", width:4866, height:951, alt:"20 videos with a mean engagement rate of 9.51% and four above average."};
const ranked = {file: "performance-context-02-crisp.png", width:4851, height:1473, alt:"Ranked results with the leading video expanded to show the comparison against the batch."};
const grouped = {file: "performance-context-03-crisp.png", width:4746, height:4782, alt:"Top, middle and lower tiers of the same example collection."};
const single = {file: "performance-context-01-crisp.png", width:4614, height:2454, alt:"Single Analysis with the original video link, four primary signals and a detailed breakdown."};
type Shot = typeof original;

function Screen({shot}: {shot: Shot}) {
  return <Image src={`/clipsinsight/${shot.file}`} width={shot.width} height={shot.height} unoptimized alt={shot.alt} />;
}

export function CompareScreens() {
  const [split, setSplit] = useState(43);
  const [marked, setMarked] = useState(true);
  const dialog = useRef<HTMLDialogElement>(null);
  const compare = (large: boolean) => (
    <div className="ci-compare">
      <div className="ci-compare-tools">
        <button type="button" onClick={() => setSplit(100)} aria-pressed={split === 100}>Before</button>
        <button type="button" onClick={() => setSplit(50)} aria-pressed={split > 0 && split < 100}>Compare</button>
        <button type="button" onClick={() => setSplit(0)} aria-pressed={split === 0}>After</button>
      </div>
      <div className="ci-reveal" style={{"--split": `${split}%`} as CSSProperties}>
        <div className="ci-after">
          <Screen shot={overview} /><Screen shot={ranked} />
          {marked && <div className="ci-highlight ci-leader" aria-hidden="true" />}
        </div>
        <div className="ci-before">
          <Screen shot={original} />
          {marked && [26.6,46.2,65.7,85.3].flatMap((x, index) =>
            [41,81.9].map(y => <div key={x + "-" + y} aria-hidden="true"
              className="ci-highlight" data-leader={index === 2 && y > 80} style={{left:x+"%",top:y+"%"}} />))}
        </div>
        <div className="ci-rule" aria-hidden="true">
          <span><svg width="28" height="20" viewBox="0 0 28 20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 5l-5 5 5 5m10-10 5 5-5 5" /></svg></span>
        </div>
        <input type="range" min="0" max="100" value={split} aria-label="Reveal original interface"
          aria-valuetext={`${split}% before, ${100 - split}% after`} onChange={e => setSplit(Number(e.currentTarget.value))} />
      </div>
      <label className="ci-highlighter">
        <input type="checkbox" checked={marked} onChange={e => setMarked(e.target.checked)} />
        Highlight engagement rates
      </label>
      {!large && <button className="ci-expand" type="button" aria-label="Enlarge comparison" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}><Expand /></button>}
    </div>
  );
  return (
    <figure id="insights">
      {compare(false)}
      <figcaption className="dc-caption" aria-live="polite">{split === 100
        ? "Before · Eight visible cards. The highest visible rate, 26.76%, is on the seventh card."
        : split === 0 ? "After · The highest rate sits at the top. Creators can open any row to inspect the underlying numbers."
        : "Drag the divider to compare layouts. The screenshots show different batches of videos."}</figcaption>
      <dialog className="ci-dialog" ref={dialog} aria-label="Compare interface designs"
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="ci-dialog-bar"><span>Original and redesigned results</span>
          <button type="button" aria-label="Close comparison" onClick={() => dialog.current?.close()}>×</button>
        </div>
        {compare(true)}
      </dialog>
    </figure>
  );
}

// The crop is a viewport onto the original screenshot, in percentages of its width and height.
type Region = [left: number, top: number, width: number, height: number];
type TourStep = {id: string; label: string; body: string; shot: Shot; region: Region};
const steps: Record<Workflow, TourStep[]> = {
  bulk: [
    {id:"bulk-overview", label:"Start with the batch", shot:overview, region:[1.6,0,48.9,72],
      body:"The first two cards put the leading rate of 73.47% next to the 9.51% average. Four of the 20 videos beat that average."},
    {id:"bulk-grouped", label:"Group by performance", shot:grouped, region:[0,0,100,35.1],
      body:"I split the list into groups of seven, seven and six by rank. The fifth video sits in the top group even though its 7.94% rate falls below the average."},
    {id:"bulk-detail", label:"Inspect a result in place", shot:ranked, region:[49.8,10.5,47.7,57.5],
      body:"Expanding a row keeps its place in the list. “Group Average” refers to all 20 videos. I’d rename it “Batch average” to make that clearer."},
  ],
  single: [
    {id:"single-reading-order", label:"Lead with four signals", shot:single, region:[0,0,100,100],
      body:"I put views, engagement rate, views per follower and saves in one row. The original video link stays above them for a quick check."},
    {id:"single-benchmarks", label:"Explain the status", shot:single, region:[3,31,46.9,29.3],
      body:"Each card says High, Average or Low alongside the number. The label is relative to a provisional follower tier, from Nano to Mega."},
    {id:"single-detail", label:"Keep the detail nearby", shot:single, region:[3,59.5,68.3,37.5],
      body:"Likes, comments and shares are one step down the page. Creators can look up the raw counts without losing the summary."},
  ],
};

export function ScreenTour({mode}: {mode: Workflow}) {
  const items = steps[mode];
  const [selected, setSelected] = useState(0);
  useEffect(() => {
    function sync() {
      const index = items.findIndex(item => "#" + item.id === window.location.hash);
      if (index !== -1) setSelected(index);
    }
    sync();
    window.addEventListener("hashchange", sync);
    return () => window.removeEventListener("hashchange", sync);
  }, [items]);
  const step = items[selected];
  return (
    <div className={`ci-tour ci-tour-${mode}`}>
      <div className="ci-decisions">
        <h3>{mode === "bulk" ? "Inside the new results" : "How to read one video"}</h3>
        {items.map((item, i) => (
          <div key={item.id} id={item.id}>
            <button type="button" aria-expanded={selected === i} aria-controls={item.id + "-note"} onClick={() => setSelected(i)}>
              {item.label}<span aria-hidden="true">{selected === i ? "−" : "+"}</span>
            </button>
            <p id={item.id + "-note"} hidden={selected !== i}>{item.body}</p>
          </div>
        ))}
        <DemoButton variant={mode} />
      </div>
      <ZoomImage {...step.shot} title={step.label} region={step.region} />
    </div>
  );
}

export function ZoomImage({file,width,height,alt,title,region}: Shot & {title:string;region?:Region}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom, setZoom] = useState(false);
  const shot = {file,width,height,alt};
  const [x, y, w, h] = region ?? [0,0,100,100];
  return (
    <div className="ci-shot">
      <button type="button" className="ci-preview" aria-label={`Enlarge screenshot · ${title}`} aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}>
        <span className="ci-crop" key={title} style={{aspectRatio: (width * w) / (height * h)}}>
          <span style={{width: 10000 / w + "%", transform: `translate(-${x}%, -${y}%)`}}><Screen shot={shot} /></span>
        </span>
        <span className="ci-expand"><Expand /></span>
      </button>
      <dialog className="ci-dialog" ref={dialog} aria-label={title} onClose={() => setZoom(false)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="ci-dialog-bar"><span>{title}</span>
          <button type="button" aria-label="Close screenshot" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className="ci-pan">
          <button type="button" aria-label={zoom ? "Fit screenshot" : "Zoom in"} data-zoom={zoom} onClick={() => setZoom(!zoom)}>
            <Screen shot={shot} />
          </button>
        </div>
      </dialog>
    </div>
  );
}
