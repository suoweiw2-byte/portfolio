"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import "./about-a.css";

const interests = [
  { name: "Films", color: "#e77a32", title: "Stories, frame by frame.", text: "Making videos. Experimenting with images, rhythm, and new ways to tell a story." },
  { name: "Games", color: "#7794b7", title: "A little room for play.", text: "Off the clock, you can find me exploring game worlds." },
  { name: "Travel", color: "#6f8c64", title: "Curiosity travels well.", text: "New places, a change of scenery, and another reason to explore." },
] as const;

export function AboutUniverse() {
  const [interest, setInterest] = useState(0);
  const [filmOpen, setFilmOpen] = useState(false);
  const [thumbnailFailed, setThumbnailFailed] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (filmOpen && !dialog.current?.open) dialog.current?.showModal();
    if (!filmOpen && dialog.current?.open) dialog.current.close();
  }, [filmOpen]);

  useEffect(() => {
    if (!filmOpen) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = previous; };
  }, [filmOpen]);

  return (
    <>
      <section className="about-a" id="about" aria-labelledby="about-title">
        <div className="about-a-label"><span>03 / A little about me</span><span>Welcome to my orbit <span aria-hidden="true">✦</span></span></div>
        <h2 className="about-a-big" id="about-title">
          I’m Suowei <span className="about-a-pill"><Image src="/about/max-wu-portrait.png" alt="Portrait of Suowei Wu" width={1254} height={1254} unoptimized /></span> — <span className="about-a-muted">curious by nature, allergic to hassle.</span> I turn everyday friction into products, pages <Image className="about-a-planet" src="/planet-interactive-v2.png" alt="" width={120} height={120} unoptimized /> and stories people <span className="u">actually get.</span>
        </h2>
        <div className="about-a-row">
          <div className="about-a-meta">
            <p>Product design × marketing, based in Seattle. Every idea starts with one question: “Could this be easier?”</p>
            <ul aria-label="What I work on"><li>UX &amp; UI</li><li>Brand &amp; content</li><li>Creator data</li><li>Video</li></ul>
          </div>
          <button className="about-a-card about-a-film" onClick={() => setFilmOpen(true)} aria-haspopup="dialog" aria-label="Play Cigarettes, Suowei’s experimental art film">
            <span className="about-a-poster">
              {!thumbnailFailed && <img src="https://i.ytimg.com/vi/A2pLLd2NE_s/maxresdefault.jpg" alt="" width={1280} height={720} loading="lazy" onError={() => setThumbnailFailed(true)} />}
              <span className="about-a-play" aria-hidden="true">▶</span><span className="about-a-dur">07:04</span>
            </span>
            <span className="about-a-k">Outside the design file</span>
            <strong className="about-a-title">Cigarettes <span aria-hidden="true">↗</span></strong>
            <small>My experimental art film · Live action + AI</small>
          </button>
          <div className="about-a-card about-a-interests">
            <span className="about-a-k">Also in my orbit</span>
            <div className="about-a-chips" role="group" aria-label="Explore Suowei’s interests">
              {interests.map((item, index) => (
                <button key={item.name} aria-pressed={interest === index} aria-controls="about-interest-description" onClick={() => setInterest(index)}>
                  <i style={{ backgroundColor: item.color }} aria-hidden="true" />{item.name}
                </button>
              ))}
            </div>
            <div className="about-a-desc" id="about-interest-description" aria-live="polite" aria-atomic="true"><strong className="about-a-title">{interests[interest].title}</strong><small>{interests[interest].text}</small></div>
          </div>
          <a className="about-a-card about-a-hire" href="mailto:s01512549@gmail.com">
            <span className="about-a-k"><i aria-hidden="true" /> Open to work</span>
            <strong>Ready for my next orbit.</strong>
            <small>Product design &amp; marketing · Full-time &amp; internships</small>
            <span className="about-a-btn">Say hello <span aria-hidden="true">↗</span></span>
          </a>
        </div>
      </section>
      <dialog className="about-film-dialog" ref={dialog} aria-labelledby="about-film-title" onClose={() => setFilmOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setFilmOpen(false); }}>
        <div className="about-film-dialog-header"><div><span>AN EXPERIMENTAL ART FILM BY SUOWEI WU</span><h3 id="about-film-title">Cigarettes</h3></div><button autoFocus aria-label="Close film" onClick={() => setFilmOpen(false)}>✕</button></div>
        {filmOpen && <iframe src="https://www.youtube-nocookie.com/embed/A2pLLd2NE_s?autoplay=1&rel=0" title="Cigarettes — experimental art film by Suowei Wu" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />}
        <p>Live-action photography meets AI imagery in an exploration of smoke and its environmental impact. <a href="https://youtu.be/A2pLLd2NE_s" target="_blank" rel="noreferrer">Watch on YouTube ↗</a></p>
      </dialog>
    </>
  );
}
