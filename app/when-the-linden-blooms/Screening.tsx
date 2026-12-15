"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { lindenFilm as film } from "../films";
import { useViewportPlayback } from "../useViewportPlayback";

export function Screening() {
  const player = useRef<HTMLVideoElement>(null);
  const screening = useRef<HTMLElement>(null);
  const [language, setLanguage] = useState("en");
  const [failed, setFailed] = useState(false);
  useViewportPlayback(player);

  // Keep the page selector in sync with the native fullscreen subtitle menu.
  useEffect(() => {
    const tracks = player.current!.textTracks;
    const sync = () => setLanguage(Array.from(tracks).find(track => track.mode === "showing")?.language ?? "");
    sync();
    tracks.addEventListener("change", sync);
    return () => tracks.removeEventListener("change", sync);
  }, []);

  function selectLanguage(code: string) {
    for (const track of Array.from(player.current!.textTracks)) {
      track.mode = track.language === code ? "showing" : "disabled";
    }
    setLanguage(code);
  }

  function watchFilm() {
    const movie = player.current!;
    screening.current?.scrollIntoView({ behavior: "instant", block: "center" });
    movie.focus({ preventScroll: true });
    // Keep play() in the tap handler for iOS. Native controls remain available.
    void movie.play().catch(() => { if (movie.error) setFailed(true); });
  }

  return (
    <>
      <section className="linden-hero" aria-labelledby="linden-title">
        <div className="linden-cover">
          <Image src={film.cover} alt="A father steps out of a warmly lit house to meet his daughter and granddaughter beneath the fireworks."
            fill unoptimized priority />
        </div>
        <div className="linden-width linden-intro">
          <div className="linden-eyebrow">AI-Assisted Brand Film <span>/</span> Spec Commercial</div>
          <h1 id="linden-title">When the<br /> Linden <em>Blooms</em></h1>
          <p>A film by <span>Suowei Wu</span> <i aria-hidden="true" /> 2026</p>
          <button className="linden-watch" type="button" onClick={watchFilm} aria-controls="film">
            <span className="linden-play">
              <svg width="20" height="22" viewBox="0 0 20 22" fill="currentColor" aria-hidden="true">
                <path d="M4 2.8c0-1 1.1-1.6 2-1l12 8.1c.8.5.8 1.7 0 2.2L6 20.2c-.9.6-2 0-2-1z" />
              </svg>
            </span>
            Watch film <span className="linden-runtime">0{film.duration}</span>
          </button>
        </div>
        <a className="linden-down" href="#idea">
          Behind the film
          <svg width="16" height="22" viewBox="0 0 16 22" stroke="currentColor" strokeWidth="1.3" fill="none" aria-hidden="true">
            <path d="M8 1v19m-7-7 7 7 7-7" />
          </svg>
        </a>
      </section>

      <section className="linden-screen linden-width" id="film" aria-labelledby="film-title" ref={screening}>
        <div className="linden-bar">
          <h2 id="film-title">The Film</h2>
          <label>Subtitles
            <select value={language} onChange={event => selectLanguage(event.currentTarget.value)}>
              <option value="en">English</option>
              <option value="zh" lang="zh">中文</option>
              <option value="">Off</option>
            </select>
          </label>
        </div>
        <video ref={player} controls playsInline preload="none" aria-label={film.title}
          poster={`${film.href}/Stills/01-sleeve.jpg`} src={`${film.href}/When-the-Linden-Blooms-720p.mp4`}
          onError={() => setFailed(true)}>
          <track kind="subtitles" label="English" srcLang="en" src={`${film.href}/When-the-Linden-Blooms.en.vtt`} default />
          <track kind="subtitles" label="中文" srcLang="zh" src={`${film.href}/When-the-Linden-Blooms.zh.vtt`} />
        </video>
        {failed && <p role="alert">Having trouble playing the film?{" "}
          <a href={`https://www.youtube.com/watch?v=${film.id}`} target="_blank" rel="noopener noreferrer">Watch on YouTube ↗</a>
        </p>}
      </section>
    </>
  );
}
