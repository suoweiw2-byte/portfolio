import Image from "next/image";
import "./project-covers.css";

const covers = {
  clips: { src: "/clipsinsight/ranked-view-clean-2x.png", width: 3236, height: 1548, label: "ClipsInsight · Video analytics" },
  srd: { src: "/work/srd-campus-v1.jpg", width: 2334, height: 1015, label: "Survey Research Division · UW" },
  car: { src: "/crossover-car/overview-automatch-v2.png", width: 1743, height: 902, label: "Crossover Car · AutoMatch" },
  portfolio: { src: "/portfolio-website/about-cover.jpg", width: 1410, height: 891, label: "Suowei Wu · Personal portfolio" },
} as const;

export function ProjectCover({ kind, minimal = false }: { kind: keyof typeof covers; minimal?: boolean }) {
  const cover = covers[kind];
  if (minimal) {
    return (
      <div className={`project-showcase showcase-${kind} showcase-minimal`} aria-hidden="true">
        <Image className="showcase-screenshot" src={cover.src} width={cover.width} height={cover.height} alt="" loading={kind === "clips" ? "eager" : "lazy"} unoptimized />
      </div>
    );
  }
  return (
    <div className={`project-showcase showcase-${kind}`} aria-hidden="true">
      <div className="showcase-window">
        <div className="showcase-window-bar">
          <span className="showcase-window-controls"><i /><i /><i /></span>
          <span>{cover.label}</span>
          <span className="showcase-window-corner">↗</span>
        </div>
        <Image className="showcase-screenshot" src={cover.src} width={cover.width} height={cover.height} alt="" loading={kind === "clips" ? "eager" : "lazy"} unoptimized />
      </div>
    </div>
  );
}
