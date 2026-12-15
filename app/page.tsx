import Image from "next/image";
import { SiteFooter } from "./SiteFooter";
import { PortfolioSections } from "./WorkIndex";
import { FilmButton } from "./FilmButton";
import { films } from "./films";
import { PosterHero } from "./PosterHero";
import "./harbor.css";
import "./poster.css";

export default function Home() {
  return (
    <main className="harbor" id="top">
      <PosterHero />
      <PortfolioSections>
        <section id="about" className="harbor-about" aria-labelledby="harbor-about-title">
          <Image src="/about/max-wu-portrait.png" width={1254} height={1254} unoptimized alt="Suowei Wu" />
          <div>
            <h2 id="harbor-about-title">Hi, I’m Suowei.</h2>
            <p>I work across product design and marketing in Seattle. I’ve helped creators find their best videos, redesigned a university research site, and turned a family story into a brand film.</p>
            <div>Outside design, I explore new places, play games, and make films like <FilmButton film={films[1]} />.</div>
            <a className="harbor-contact" href="mailto:s01512549@gmail.com">Open to work · Say hello <span aria-hidden="true">↗</span></a>
          </div>
        </section>
        <SiteFooter />
      </PortfolioSections>
    </main>
  );
}
