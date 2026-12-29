"use client";

import { useEffect, useRef, useState } from "react";

export function StudyExplorer() {
  return (
    <div className="uw-explorer" role="group" aria-label="Explore research experience">
      <div id="partners"><SrdDemo mode="partners" /></div>
      <div id="experience"><SrdDemo mode="projects" /></div>
    </div>
  );
}

export function SrdDemo({ mode }: { mode: "partners" | "projects" }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(mode === "partners" ? 640 : 780);

  useEffect(() => {
    const receiveSize = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      const data = event.data;
      if (data?.type !== "srd-demo-size" || data.demo !== mode || !Number.isFinite(data.height) || data.height <= 0) return;
      setHeight(Math.ceil(data.height) + 1);
    };
    window.addEventListener("message", receiveSize);
    frame.current?.contentWindow?.postMessage({ type: "srd-demo-measure" }, window.location.origin);
    return () => window.removeEventListener("message", receiveSize);
  }, [mode]);

  return (
    <iframe className="uw-demo" ref={frame} src={`/srd/demo/${mode}.html`}
      title={`Interactive SRD ${mode} demo`} loading="lazy" style={{ height }} />
  );
}
