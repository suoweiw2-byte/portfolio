import { OrbitHero } from "./OrbitHero";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { AboutUniverse } from "./AboutUniverse";
import { HomeMotion } from "./HomeMotion";
import { WorkIndex } from "./WorkIndex";
import "./home-typography.css";
import "./orbit-hero.css";
import "./work-categories.css";

export default function Home() {
  return (
    <main className="page-shell editorial-home">
      <HomeMotion />
      <div className="site">
        <SiteHeader />
        <OrbitHero />
        <WorkIndex />
        <AboutUniverse />
        <SiteFooter />
      </div>
    </main>
  );
}
