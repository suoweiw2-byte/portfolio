import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { lindenFilm as film } from "../films";
import { RevealComparison, Sequence } from "./FilmStudies";
import { Screening } from "./Screening";
import "./linden.css";

const title = `${film.title} — Suowei Wu`;
const { description, cover, href } = film;

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, images: [cover] },
  twitter: { card: "summary_large_image", title, description, images: [cover] },
};

const characters = [
  { name: "Father", image: "01-father", alt: "Front, three-quarter and full-length studies of the father in a grey cardigan." },
  { name: "Daughter", image: "02-daughter", alt: "The grown daughter in her burgundy coat and grey scarf." },
  { name: "Granddaughter", image: "03-granddaughter", alt: "The granddaughter in a white coat, knit scarf and boots." },
];

export default function Linden() {
  return (
    <main className="linden" id="top">
      <SiteHeader active="work" />
      <Screening />

      <section className="linden-width linden-chapter" id="idea" aria-labelledby="idea-title">
        <div className="linden-heading">
          <h2 id="idea-title">The Idea</h2>
          <p>Linden Digital Marketing’s tagline, “Results Rooted in Connection,” reminded me of a promise a parent might make on an ordinary school morning. I wrote it twice. A father says it at the bus stop. Decades later, his daughter says it back on New Year’s Eve.</p>
        </div>
        <div className="linden-pair">
          <figure>
            <Image width={1920} height={1080} src={`${href}/Stills/03-promise.jpg`} alt="The father kneels to meet his little girl’s eyes at the bus stop." loading="lazy" unoptimized />
            <figcaption><time dateTime="PT16S">00:16</time>“I’ll be right here, waiting for you.”</figcaption>
          </figure>
          <figure>
            <Image width={1920} height={1080} src={`${href}/Stills/16-window.jpg`} alt="Decades later, she stands outside her father’s window holding her own daughter’s hand." loading="lazy" unoptimized />
            <figcaption><time dateTime="PT89S">01:29</time>“My turn to wait for you.”</figcaption>
          </figure>
        </div>
      </section>

      <section className="linden-width linden-chapter" aria-labelledby="passage-title">
        <div className="linden-heading">
          <h2 id="passage-title">The Passage of Time</h2>
          <p>I wanted decades to pass on one stretch of sidewalk. As the tree trunk crosses the frame, day turns to night. I held the camera still and let the seasons change around her, dissolving the running child into the woman she becomes.</p>
        </div>
        <Sequence scene="Growing-Up" />
      </section>

      <section className="linden-width linden-chapter" aria-labelledby="visual-title">
        <div className="linden-heading">
          <h2 id="visual-title">Visual Development</h2>
          <p>I used AI to develop character references for three generations. The burgundy coat and the little white jacket keep mother and daughter recognizable as we move from the window to the far side of the street.</p>
        </div>
        <div className="linden-characters" role="group" aria-label="Character design references">
          {characters.map(({ name, image, alt }) => (
            <figure key={name}>
              <Image width={1536} height={1024} src={`${href}/Process/${image}.jpg`} alt={alt} loading="lazy" unoptimized />
              <figcaption>{name}</figcaption>
            </figure>
          ))}
        </div>
        <RevealComparison />
      </section>

      <section className="linden-chapter linden-bloom" aria-labelledby="bloom-title">
        <div className="linden-width linden-heading">
          <Image src={`${href}/Stills/02-branches.jpg`} width={1920} height={1080} alt="The girl’s view up into the empty winter branches." unoptimized loading="lazy" />
          <div>
            <h2 id="bloom-title">The Tree Blooms</h2>
            <p>At the bus stop, the girl looks up and sees a tree without a single flower. For the last shot, I returned to her angle and lined up the fireworks with the bare branches. The night she comes home, the linden finally blooms.</p>
          </div>
        </div>
        <Sequence scene="Bloom" />
      </section>

      <section className="linden-width linden-chapter linden-credits" aria-labelledby="credits-title">
        <h2 id="credits-title">Credits</h2>
        <div>
          <h3>Suowei Wu</h3>
          <p>{film.genre}</p>
          <p>Concept &amp; story, storyboarding, AI-assisted visual development, editing &amp; end card design.</p>
          <p>Personal spec commercial <span>·</span> 2026 <span>·</span> {film.duration}<br />Inspired by Linden Digital Marketing</p>
        </div>
      </section>
      <div className="linden-width">
        <nav className="linden-return" aria-label="Project navigation">
          <Link href="/#work">← All work</Link>
          <a href="#top">Back to top ↑</a>
        </nav>
        <SiteFooter />
      </div>
    </main>
  );
}
