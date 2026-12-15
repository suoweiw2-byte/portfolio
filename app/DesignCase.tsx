import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { NameMark } from "./PosterType";
import { SiteFooter } from "./SiteFooter";
import { Arrow } from "./CaseNav";
import "./design-case.css";

export function CaseHeader() {
  return (
    <header className="dc-head dc-wide">
      <Link href="/" aria-label="Suowei Wu home"><NameMark /></Link>
      <nav aria-label="Main navigation">
        <Link href="/#work" aria-current="true">Work</Link>
        <Link href="/#about">About</Link>
        <a href="/Suowei-Wu-Resume.pdf" target="_blank" rel="noopener noreferrer">Resume <Arrow /></a>
        <a href="https://www.linkedin.com/in/suowei-wu-02771b342" target="_blank" rel="noopener noreferrer">LinkedIn <Arrow /></a>
      </nav>
    </header>
  );
}

export function Intro({ number, label, title, children }: {
  number: string; label: string; title: string; children: ReactNode;
}) {
  return (
    <header className="dc-intro">
      <div>
        <p className="dc-kicker"><b>{number}</b>{label}</p>
        <h2>{title}</h2>
      </div>
      <div className="dc-copy">{children}</div>
    </header>
  );
}

export function NextCase({ href, image, title, number }: {
  href: string; image: string; title: string; number: string;
}) {
  return (
    <>
      <Link className="dc-next dc-wide" href={href}>
        <Image src={image} fill unoptimized alt="" />
        <div><p className="dc-kicker">Next project <span>/</span> {number} of 04</p>
          <h2>{title}</h2></div>
        <Arrow direction="next" />
      </Link>
      <div className="dc-wrap"><SiteFooter /></div>
    </>
  );
}
