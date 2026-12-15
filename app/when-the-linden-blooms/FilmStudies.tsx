"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { lindenFilm } from "../films";

const base = lindenFilm.href;
const sidewalk = [
  { still: "06-childhood", title: "Childhood", time: "00:37.8", alt: "A small girl runs along the sidewalk at dusk." },
  { still: "07-spring", title: "Spring", time: "00:40.8", alt: "The schoolgirl runs past the white fence as the trees turn green." },
  { still: "08-autumn", title: "Autumn", time: "00:44.2", alt: "An older girl walks over fallen leaves in the same spot." },
  { still: "09-grown", title: "Adulthood", time: "00:47.5", alt: "The grown daughter approaches her father in the streetlight." },
];

export function Sequence({ scene }: { scene: "Growing-Up" | "Bloom" }) {
  const growing = scene === "Growing-Up";
  const title = growing ? "Growing up on the same sidewalk" : "Fireworks bloom in the bare branches";
  const poster = growing ? "07-spring" : "20-bloom";
  const ref = useRef<HTMLVideoElement>(null);
  const interrupted = useRef(false);
  const [playing, setPlaying] = useState(false);
  const [frame, setFrame] = useState<typeof sidewalk[number]>();

  useEffect(() => {
    const video = ref.current!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    let visible = false;
    const update = () => {
      if (!visible || document.hidden || reduced.matches || connection?.saveData || interrupted.current) {
        video.pause();
      } else {
        void video.play().catch(() => { /* The play control also works in low power mode. */ });
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= 0.15;
      update();
    }, { threshold: 0.15 });
    observer.observe(video);
    document.addEventListener("visibilitychange", update);
    reduced.addEventListener("change", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
      reduced.removeEventListener("change", update);
      video.pause();
    };
  }, []);

  function toggle() {
    const video = ref.current!;
    setFrame(undefined);
    interrupted.current = !video.paused;
    if (video.paused) void video.play().catch(() => setPlaying(false));
    else video.pause();
  }

  return (
    <div className="linden-sequence">
      <div className="linden-loop">
        <Image fill unoptimized loading="lazy" src={`${base}/Stills/${poster}.jpg`} alt="" />
        <video ref={ref} src={`${base}/${scene}-muted.mp4`} preload="none" muted loop playsInline aria-label={title}
          onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} />
        {frame && <Image fill unoptimized src={`${base}/Stills/${frame.still}.jpg`} alt={frame.alt} />}
        <button type="button" onClick={toggle} aria-label={`${playing ? "Pause" : "Play"} sequence: ${title}`}>
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" aria-hidden="true">
            <path d={playing ? "M3 1h3v14H3zm7 0h3v14h-3z" : "M3 1v14l11-7z"} />
          </svg>
        </button>
      </div>
      {growing && (
        <div className="linden-strip" role="group" aria-label="Inspect individual film stills">
          {sidewalk.map(shot => (
            <button type="button" key={shot.still} aria-pressed={frame === shot} onClick={() => {
              if (frame === shot) return toggle();
              interrupted.current = true;
              ref.current?.pause();
              setFrame(shot);
            }}>
              <Image src={`${base}/Stills/${shot.still}.jpg`} width={1920} height={1080} alt="" loading="lazy" unoptimized />
              <span>{shot.title} <small>{shot.time}</small></span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

const shots = [
  { study: "07-reply", still: "14-message", alt: "The reply on the father’s phone reads “Look outside, Dad.”" },
  { study: "08-through-window", still: "16-window", alt: "Over his shoulder, his daughter and granddaughter stand just outside the window." },
];

export function RevealComparison() {
  const [final, setFinal] = useState(false);
  return (
    <div className="linden-reveal">
      <div className="linden-bar">
        <p>I used AI to design the text exchange on his phone. The reply, “Look outside, Dad,” sets up a cut over his shoulder. We see the two faces at the window just as he does.</p>
        <div className="linden-options" role="group" aria-label="Compare the message and window shots">
          <button type="button" aria-pressed={!final} onClick={() => setFinal(false)}>Keyframes</button>
          <button type="button" aria-pressed={final} onClick={() => setFinal(true)}>Final film</button>
        </div>
      </div>
      <div className="linden-pair">
        {shots.map(({ study, still, alt }) => (
          <Image key={study} width={1920} height={1080} alt={alt} unoptimized loading="lazy"
            src={`${base}/${final ? `Stills/${still}` : `Process/${study}`}.jpg`} />
        ))}
      </div>
    </div>
  );
}
