import Image from "next/image";
import "./project-art.css";

type Layer = { src: string; width: number; height: number };

// Each cover zooms into the interface moments that tell the project's story, set on its own color.
const art: Record<string, { note: string; layers: Layer[] }> = {
  clips: { note: "Single + bulk analysis", layers: [
    { src: "/covers/clips-metrics.jpg", width: 1400, height: 251 },
    { src: "/covers/clips-ranked.jpg", width: 1400, height: 190 },
  ] },
  srd: { note: "Live homepage · UW", layers: [{ src: "/covers/srd-hero.jpg", width: 1353, height: 863 }] },
  car: { note: "AutoMatch · AI conversation", layers: [{ src: "/covers/car-chat.jpg", width: 1098, height: 388 }] },
  portfolio: { note: "About · my orbit", layers: [{ src: "/covers/portfolio-about.jpg", width: 649, height: 268 }] },
};

export function ProjectArt({ kind, size = "large" }: { kind: "clips" | "srd" | "car" | "portfolio"; size?: "small" | "large" }) {
  const item = art[kind];
  return (
    <span className={`project-art project-art-${kind} project-art-${size}`} aria-hidden="true">
      <span className="project-art-note">{item.note}</span>
      {item.layers.map((layer, index) => (
        <span className={`project-art-frame project-art-layer-${index + 1}`} key={layer.src}>
          <Image src={layer.src} alt="" width={layer.width} height={layer.height} unoptimized />
        </span>
      ))}
    </span>
  );
}
