"use client";

import { useEffect, useRef, useState, useId } from "react";

export function SrdDemo({ mode }: { mode: "partners" | "projects" }) {
  const frame = useRef<HTMLIFrameElement>(null);
  const [height, setHeight] = useState(560);
  const [version, setVersion] = useState(0);
  const captionId = useId();

  useEffect(() => {
    const receiveSize = (event: MessageEvent) => {
      if (event.origin !== window.location.origin || event.source !== frame.current?.contentWindow) return;
      if (mode === "partners" && event.data?.type === "srd-demo-next" && event.data.demo === "partners") {
        window.location.hash = "experience";
        return;
      }
      if (event.data?.type !== "srd-demo-size" || event.data.demo !== mode || !Number.isFinite(event.data.height)) return;
      setHeight(Math.min(620, Math.max(280, Math.ceil(event.data.height))));
    };
    window.addEventListener("message", receiveSize);
    return () => window.removeEventListener("message", receiveSize);
  }, [mode]);

  return (
    <figure className="srd-demo srd-card">
      <div className="srd-demo-toolbar">
        <span className="srd-demo-label"><span aria-hidden="true" />Interactive demo</span>
        <button type="button" onClick={() => setVersion(current => current + 1)} aria-label={`Reset ${mode} demo`}>Reset</button>
      </div>
      <iframe key={version} ref={frame} src={`/srd/demo/${mode}.html`} title={`Interactive SRD ${mode} demo`} aria-describedby={captionId} loading="lazy" style={{ height }} />
      <figcaption id={captionId}>
        {mode === "partners"
          ? "Explore the relationships behind SRD’s research."
          : "Open a project to explore its details. Select View all projects to reveal the full catalog."}
        <span className="srd-demo-scroll-hint">{mode === "partners" ? "Scroll for more partners." : "Scroll inside the demo to explore more."}</span>
      </figcaption>
    </figure>
  );
}
