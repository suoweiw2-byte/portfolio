import Link from "next/link";
import { ProjectCover } from "./ProjectCover";

export function CaseHero({ number, kind, title, category, summary, description }: {
  number: string;
  kind: "clips" | "srd" | "car";
  title: string;
  category: string;
  summary: string;
  description: string;
}) {
  return (
    <section className="portfolio-case-hero" id="context">
      <div className="portfolio-case-breadcrumb">
        <Link href="/#work">← Selected work</Link>
        <span>{number} / 03</span>
      </div>
      <div className="portfolio-case-intro">
        <div>
          <p className="portfolio-case-category">{category}</p>
          <h1>{title}</h1>
        </div>
        <div className="portfolio-case-summary">
          <p>{summary}</p>
          <p>{description}</p>
        </div>
      </div>
      <div className="portfolio-case-cover"><ProjectCover kind={kind} /></div>
    </section>
  );
}
