"use client";

import { useEffect, useRef, useState } from "react";
import { NameMark, PosterType, SignatureMark, Skyline } from "./PosterType";
import { PosterGallery } from "./PosterGallery";

export function PosterHero() {
  const menu = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);
  const [paused, setPaused] = useState(false);
  const [dark, setDark] = useState(false);
  const [sound, setSound] = useState(false);
  const audio = useRef<AudioContext | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPaused(reduced.matches);
    update();
    reduced.addEventListener("change", update);
    return () => {
      reduced.removeEventListener("change", update);
      void audio.current?.close();
    };
  }, []);

  function tick(enabled: boolean) {
    if (!enabled || !window.AudioContext) return;
    const context = audio.current ??= new AudioContext();
    const note = context.createOscillator();
    const volume = context.createGain();
    note.connect(volume).connect(context.destination);
    const now = context.currentTime;
    note.frequency.setValueAtTime(760, now);
    note.frequency.exponentialRampToValueAtTime(320, now + .07);
    volume.gain.setValueAtTime(.035, now);
    volume.gain.exponentialRampToValueAtTime(.0001, now + .09);
    note.start();
    note.stop(now + .1);
  }

  return (
    <section className="poster" data-dark={dark} aria-labelledby="poster-title"
      onClickCapture={event => {
        if ((event.target as Element).closest("a, button:not(.sound-switch)")) tick(sound);
      }}>
      <header className="poster-top">
        <a href="#top" className="poster-name" aria-label="Suowei Wu"><NameMark /></a>
        <a href="#work" className="poster-signature" aria-label="Browse all projects"><SignatureMark /></a>
        <button type="button" className="poster-menu-button" aria-expanded={open} aria-controls="poster-menu"
          onClick={() => { menu.current?.showModal(); setOpen(true); }}>
          Menu <span aria-hidden="true" />
        </button>
      </header>
      <dialog className="poster-menu" ref={menu} id="poster-menu" aria-label="Portfolio menu"
        onClose={() => setOpen(false)}
        onClick={event => {
          if (event.target === event.currentTarget || (event.target as Element).closest("a")) menu.current?.close();
        }}>
        <div>
          <button type="button" className="poster-close" onClick={() => menu.current?.close()} aria-label="Close menu">
            <span>Suowei Wu</span> Close <span aria-hidden="true">×</span>
          </button>
          <nav aria-label="Main navigation">
            <a href="#work">All work</a>
            <a href="#work-design">Case studies</a>
            <a href="#work-content">Films</a>
            <a href="#work-data">Data stories</a>
            <a href="#about">About</a>
            <a href="mailto:s01512549@gmail.com">Get in touch</a>
          </nav>
          <div className="poster-social">
            <a href="/Suowei-Wu-Resume.pdf" target="_blank" rel="noopener noreferrer">Resume <span>↗</span></a>
            <a href="https://www.linkedin.com/in/suowei-wu-02771b342" target="_blank" rel="noopener noreferrer">LinkedIn <span>↗</span></a>
          </div>
          <div className="poster-settings">
            <button type="button" aria-pressed={dark} aria-label="Dark mode" title="Dark mode" onClick={() => setDark(!dark)}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                {dark ? <path d="M20 16A9 9 0 0 1 8 4a9 9 0 1 0 12 12Z" /> : <><circle cx="12" cy="12" r="5" /><path stroke="currentColor" strokeWidth="2" d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2" /></>}
              </svg>
            </button>
            <button className="sound-switch" type="button" aria-pressed={sound} aria-label="Sound effects" title="Sound effects"
              onClick={() => { tick(!sound); setSound(!sound); }}>
              <svg viewBox="0 0 24 24" width="23" height="23" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 9h4l5-5v16l-5-5H3Z" />
                <path d={sound ? "M15 8q4 4 0 8M18 5q7 7 0 14" : "m16 9 6 6m0-6-6 6"} />
              </svg>
            </button>
            <button type="button" aria-label={paused ? "Play carousel" : "Pause carousel"}
              title={paused ? "Play carousel" : "Pause carousel"} onClick={() => setPaused(!paused)}>
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d={paused ? "M6 3L21 12 6 21Z" : "M6 4H10V20H6ZM14 4H18V20H14Z"} />
              </svg>
            </button>
          </div>
        </div>
      </dialog>

      <div className="poster-canvas">
        <h1 id="poster-title"><span className="sr-only">Suowei Wu</span><PosterType /></h1>
        <PosterGallery paused={paused || open} />
      </div>

      <footer className="poster-bottom">
        <a href="#work" className="poster-index">
          <span className="poster-bold">Selected Work <span aria-hidden="true">↗</span></span>
          <span className="poster-detail">Product design · Film · Data</span>
        </a>
        <div className="poster-location">
          <Skyline />
          <div>
            <span className="poster-bold">Seattle, WA</span>
            <span className="poster-detail">47°36′ N · 122°20′ W</span>
          </div>
        </div>
      </footer>
    </section>
  );
}
