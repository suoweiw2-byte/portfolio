"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

type Crop = [x: number, y: number, width: number, height: number];
type Shot = { file: string; alt: string; width: number; height: number; crop: Crop };

// The source PNGs are 1912 × 914. The last 15 columns are Chromium's scrollbar.
// Keep both those columns and the floating accessibility widget out of every view.
function original(name: string, crop: Crop, alt: string): Shot {
  return { file: `srd-original-${name}.png`, alt, width: 1912, height: 914, crop };
}
function current(crop: Crop, alt: string): Shot {
  return { file: "srd-redesigned-website.webp", alt, width: 1794, height: 4911, crop };
}

const screens = {
  home: {
    label: "Home",
    before: original("home", [10, 0, 1778, 850], "A general welcome and three paragraphs introduce the division."),
    after: current([0, 0, 1477, 706], "The landing page puts Start a Conversation above six links to sections of the site."),
  },
  services: {
    label: "Services",
    before: original("services", [502, 278, 1254, 600], "A nested list mixes research steps, collection methods and field support."),
    after: current([256, 1794, 1286, 615], "Design, setup, recruitment and data delivery in four columns above a strip of methods."),
  },
  about: {
    label: "About",
    before: original("about", [740, 490, 803, 384], "The original About Us page describes university affiliations and survey methods in two paragraphs."),
    after: current([259, 1150, 1276, 610], "Professional associations and a grid of four facts, including 25+ years of research and five survey modes."),
  },
  why: {
    label: "Why SRD",
    before: original("home", [740, 402, 840, 402], "The original Welcome describes the quality of the team’s research in paragraphs."),
    after: current([287, 2456, 1220, 583], "The new Why SRD section explains the field staff’s skills, working relationships and academic standards."),
  },
  contact: {
    label: "Contact",
    before: original("contact", [735, 497, 711, 340], "The old page lists a director’s email, phone number and a staff link."),
    after: current([208, 3980, 1378, 659], "A project inquiry form beside phone, email and mailing address on a photograph of the UW Quad."),
  },
};
const oldProjects = original("work", [747, 301, 767, 384], "A list of six project titles. The Intergenerational Project is the final entry.");

function Capture({ shot, onLoad }: { shot: Shot; onLoad?: () => void }) {
  const [x, y, width, height] = shot.crop;
  return (
    <span className="uw-capture" style={{ aspectRatio: width / height }}>
      <Image src={`/srd/${shot.file}`} alt={shot.alt} width={shot.width} height={shot.height} unoptimized
        loading={onLoad && shot.file.endsWith(".webp") ? "eager" : "lazy"} onLoad={onLoad}
        style={{ width: 100 * shot.width / width + "%", left: -100 * x / width + "%", top: -100 * y / height + "%" }} />
    </span>
  );
}

function useEntry<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [entered, setEntered] = useState(false);
  useEffect(() => {
    const element = ref.current!;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || (entry.intersectionRatio < .42 && entry.intersectionRect.height < innerHeight * .3)) return;
      setEntered(true);
      observer.disconnect();
    }, { rootMargin: "-55px 0px -30px", threshold: [0, .15, .3, .42] });
    observer.observe(element);
    return () => observer.disconnect();
  }, []);
  return { ref, entered };
}

function Enlarge() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M14 4h6v6m0-6-7 7M4 14v6h6m-6 0 7-7" />
    </svg>
  );
}

export function Comparison({ name }: { name: keyof typeof screens }) {
  const pair = screens[name];
  const { ref, entered } = useEntry<HTMLButtonElement>();
  const dialog = useRef<HTMLDialogElement>(null);
  const [ready, setReady] = useState(false);
  const [zoom, setZoom] = useState(false);
  function checkImages() {
    const images = ref.current?.querySelectorAll("img");
    if (images?.length && Array.from(images).every(image => image.complete && image.naturalWidth > 0)) setReady(true);
  }
  return (
    <figure className={`uw-comparison uw-${name}`} aria-label={`Compare ${pair.label}`}>
      <button className="uw-reveal" type="button" ref={ref} aria-haspopup="dialog"
        aria-label={`Enlarge ${pair.label} comparison`} data-playing={entered && ready}
        onClick={() => dialog.current?.showModal()}>
        <span className="uw-window">
          <span className="uw-chrome" aria-hidden="true">
            <span className="uw-lights"><i/><i/><i/></span>
            <span>{pair.label}<span className="uw-phase"><span>Before</span><span>After</span></span></span>
            <Enlarge />
          </span>
          <span className="uw-prints">
            <span className="uw-old"><Capture shot={pair.before} onLoad={checkImages} /></span>
            <span className="uw-new"><Capture shot={pair.after} onLoad={checkImages} /></span>
          </span>
        </span>
      </button>
      <dialog className="uw-dialog" ref={dialog} aria-label={pair.label + " comparison"} onClose={() => setZoom(false)}
        onClick={e => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
        <div className="uw-dialog-head">
          <span>{pair.label} · Before &amp; after</span>
          <button type="button" aria-label="Close comparison" onClick={() => dialog.current?.close()}>×</button>
        </div>
        <div className="uw-pan">
          <button type="button" data-zoom={zoom} onClick={() => setZoom(!zoom)} aria-label={zoom ? "Fit screenshots" : "Zoom in"}>
            <span>Before</span><Capture shot={pair.before} />
            <span>After</span><Capture shot={pair.after} />
          </button>
        </div>
      </dialog>
    </figure>
  );
}

export function StudyStory() {
  const { ref, entered } = useEntry<HTMLElement>();
  return (
    <figure id="original-work" className="uw-tip" ref={ref} data-entered={entered}>
      <div className="uw-list">
        <Capture shot={oldProjects} />
        <span className="uw-stroke" aria-hidden="true" />
      </div>
      <svg viewBox="0 0 140 74" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M4 57C54 51 71 7 48 8C18 8 40 94 131 21M104 20L132 20L125 49" />
      </svg>
      <figcaption>
        <p className="dc-kicker">The Intergenerational Project</p>
        <strong>426</strong>
        <p>families interviewed each year</p>
        <p>One line on the original project list.</p>
      </figcaption>
    </figure>
  );
}

const menu = ["About us", "Services", "Why SRD", "Our work", "Collaborators", "Contact"];

function MenuPreview({ version }: { version: 5 | 6 }) {
  return (
    <div className="uw-version">
      <p>V{version} <span>{version === 5 ? "11 px type · 44 px rows" : "14 px type · 50 px rows"}</span></p>
      <div className="uw-device" data-version={version}>
        <div className="uw-device-banner">
          <Image src="/srd/library.webp" alt="" unoptimized fill />
          <Image src="/srd/srd-mark.png" alt="SRD" unoptimized width={1283} height={485} />
        </div>
        <div className="uw-links">{menu.map(item => <span key={item}>{item}</span>)}</div>
        <span className="uw-menu">Menu <svg width="18" height="16" viewBox="0 0 18 16" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M0 2H18M0 8H18M0 14H18" /></svg></span>
      </div>
    </div>
  );
}

export function NavigationStudy() {
  const { ref, entered } = useEntry<HTMLElement>();
  return (
    <figure className="uw-layout" ref={ref} data-entered={entered}>
      <div>
        <MenuPreview version={5} />
        <MenuPreview version={6} />
      </div>
      <figcaption>Reconstructed from two WordPress versions at the same 375 px screen width.</figcaption>
    </figure>
  );
}
