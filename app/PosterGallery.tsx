"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, type CSSProperties } from "react";
import { dataStories } from "./data-stories";
import { FilmButton } from "./FilmButton";
import { films } from "./films";
import { projects } from "./projects";
import { PortraitExpressions } from "./PortraitExpressions";
import { clipsLogo } from "./clipsinsight/preview";

const [clips, srd, car, portfolio] = projects;
const [linden, cigarettes] = films;
const [nba] = dataStories;
const pieces = [
  { ...clips, image: clipsLogo },
  { ...linden, kind: "film", image: linden.cover ?? `https://i.ytimg.com/vi/${linden.id}/hqdefault.jpg` },
  { ...srd, image: "/work/srd-campus-v1.jpg" },
  { ...portfolio, image: "/work/seattle-bay.webp" },
  { ...nba, title: "NBA Attendance" },
  { ...cigarettes, kind: "film", image: `https://i.ytimg.com/vi/${cigarettes.id}/hqdefault.jpg` },
  { ...car, image: "/crossover-car/coast.webp" },
] as const;

// The orbit is tilted in two axes. A card crosses the portrait plane twice per turn.
function pose(index: number, phase: number, zoom = 0): CSSProperties {
  const angle = phase + (index - .44) * 2 * Math.PI / pieces.length;
  const depth = Math.cos(angle);
  const side = Math.sin(angle);
  const x = side * (1 + .055 * depth);
  // Let the near cards pass below the camera and the waving hand.
  const y = .52 + (.235 + .075 * zoom) * depth + .14 * side * (1 - Math.max(0, depth));
  const scale = (.76 + .24 * depth) * (1 - zoom * .25);
  const yaw = -side * (47 - 16 * depth - 24 * zoom);
  const twist = (4.2 + 6 * zoom) * Math.sin(2 * angle + .5);
  return {
    zIndex: Math.round(100 + 90 * depth),
    transform: `translate3d(calc(-50% + var(--radius) * ${x.toFixed(5)}), calc(-50% + ${(100 * y).toFixed(3)}cqh), 0) perspective(850px) rotateY(${yaw.toFixed(2)}deg) rotateZ(${twist.toFixed(2)}deg) scale(${scale.toFixed(4)})`,
  };
}

export function PosterGallery({ paused }: { paused: boolean }) {
  const stage = useRef<HTMLDivElement>(null);
  const phase = useRef(0);
  const stop = useRef(paused);
  useEffect(() => { stop.current = paused; }, [paused]);

  useEffect(() => {
    const root = stage.current!;
    const poster = root.closest<HTMLElement>(".poster")!;
    const person = root.querySelector<HTMLElement>(".poster-person")!;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const cards = Array.from(root.querySelectorAll<HTMLElement>(".poster-card"));
    const label = root.querySelector<HTMLElement>(".poster-label")!;
    let frame = 0;
    let last = 0;
    let hovered: HTMLElement | null = null;
    let pointer: number | null = null;
    let origin = 0;
    let originY = 0;
    let start = 0;
    let dragAxis: "orbit" | "zoom" | null = null;
    let zoom = 0;
    let target = 0;
    let startZoom = 0;

    const setZoom = (value: number) => {
      const next = Math.max(-.56, Math.min(1, value));
      if (target === next) return;
      const shrinking = next > target;
      target = next;
      hovered = null;
      label.hidden = true;
      root.dataset.face = shrinking ? "surprise" : target <= .08 ? "wink" : "grin";
    };
    const wheel = (event: WheelEvent) => {
      if (event.ctrlKey || event.metaKey || event.deltaY === 0 || poster.querySelector("dialog[open]")) return;
      event.preventDefault();
      const unit = event.deltaMode === 1 ? 24 : event.deltaMode === 2 ? 550 : 1;
      setZoom(target + (event.deltaY * unit) / 680);
    };
    const key = (event: KeyboardEvent) => {
      if (event.ctrlKey || event.metaKey || event.altKey || !root.getClientRects().length || poster.querySelector("dialog[open]")) return;
      switch (event.key) {
        case "ArrowDown": case "PageDown": setZoom(target + .2); break;
        case "ArrowUp": case "PageUp": setZoom(target - .2); break;
        case "Home": setZoom(0); delete root.dataset.face; break;
        default: return;
      }
      event.preventDefault();
    };

    const drawPortrait = () => {
      const movement = reduced.matches ? 0 : target - zoom;
      person.style.setProperty("--size", (1 - .52 * zoom).toFixed(4));
      person.style.setProperty("--lift", (Math.max(0, -zoom) * 23 - 4 * movement).toFixed(2) + "%");
      person.style.setProperty("--lean", (zoom * 4 + 5 * movement).toFixed(2) + "deg");
      root.style.setProperty("--spread", zoom.toFixed(4));
    };
    const draw = () => {
      const angle = phase.current + zoom * (reduced.matches ? 0 : 2.5);
      cards.forEach((card, index) => {
        const style = pose(index, angle, zoom);
        card.style.transform = style.transform!;
        card.style.zIndex = String(style.zIndex);
      });
    };
    const tick = (now: number) => {
      const elapsed = Math.min(now - last, 48);
      const moving = target !== zoom;
      if (moving) {
        zoom += (target - zoom) * (1 - Math.exp(-elapsed / 105));
        if (reduced.matches || Math.abs(target - zoom) < .0005) zoom = target;
        drawPortrait();
      }
      const spin = !stop.current && !hovered && pointer === null && !root.querySelector(":focus-visible, dialog[open]");
      if (spin) phase.current += elapsed * .000145;
      if (spin || moving) draw();
      last = now;
      frame = requestAnimationFrame(tick);
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) frame = requestAnimationFrame(tick);
    });
    observer.observe(root);

    const leave = () => {
      hovered = null;
      label.hidden = true;
    };
    const down = (event: PointerEvent) => {
      if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest("dialog")) return;
      pointer = event.pointerId;
      origin = event.clientX;
      originY = event.clientY;
      start = phase.current;
      startZoom = target;
      dragAxis = null;
    };
    const move = (event: PointerEvent) => {
      const box = root.getBoundingClientRect();
      const delta = event.clientX - origin;
      const vertical = originY - event.clientY;
      if (event.pointerId === pointer && (dragAxis || Math.max(Math.abs(delta), Math.abs(vertical)) > 6)) {
        if (!dragAxis) {
          root.setPointerCapture(event.pointerId);
          root.classList.add("is-dragging");
          dragAxis = Math.abs(vertical) > Math.abs(delta) ? "zoom" : "orbit";
          leave();
        }
        if (dragAxis === "zoom") {
          setZoom(startZoom + vertical / (box.height * .55));
          return;
        }
        phase.current = start + delta / Math.min(box.width * .34, box.height * .6);
        draw();
        return;
      }
      if (event.pointerType === "touch" || pointer !== null || (event.target as Element).closest("dialog")) return;
      const x = event.clientX - box.left;
      const y = event.clientY - box.top;
      const card = (event.target as Element).closest<HTMLElement>(".poster-card");
      if (!card) return leave();
      if (card !== hovered) {
        hovered = card;
        label.textContent = card.dataset.title!;
        label.hidden = false;
      }
      label.style.left = Math.min(x + 15, box.width - label.offsetWidth - 5) + "px";
      label.style.top = Math.min(y + 12, box.height - label.offsetHeight) + "px";
    };
    const up = (event: PointerEvent) => {
      if (pointer !== event.pointerId) return;
      pointer = null;
      root.classList.remove("is-dragging");
    };
    const preventDragClick = (event: MouseEvent) => {
      if (dragAxis && event.detail > 0) {
        event.preventDefault();
        event.stopPropagation();
      }
    };
    poster.addEventListener("wheel", wheel, { passive: false });
    window.addEventListener("keydown", key);
    root.addEventListener("pointerdown", down);
    root.addEventListener("pointermove", move);
    root.addEventListener("pointerleave", leave);
    root.addEventListener("click", preventDragClick, true);
    window.addEventListener("pointerup", up);
    window.addEventListener("pointercancel", up);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      poster.removeEventListener("wheel", wheel);
      window.removeEventListener("keydown", key);
      root.removeEventListener("pointerdown", down);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("pointerleave", leave);
      root.removeEventListener("click", preventDragClick, true);
      window.removeEventListener("pointerup", up);
      window.removeEventListener("pointercancel", up);
    };
  }, []);

  return (
    <div className="poster-stage" ref={stage} role="group" aria-label="Selected projects" onDragStart={event => event.preventDefault()}>
      <div className="poster-person" aria-hidden="true">
        <Image src="/about/suowei-chibi.webp" alt="" width={1024} height={1536} priority unoptimized draggable={false} />
        <PortraitExpressions />
      </div>
      {pieces.map((piece, i) => {
        const artwork = (
          <span className={`poster-print print-${piece.kind}`}>
            {piece.kind === "nba-attendance" ? (
              <svg viewBox="0 0 300 204" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="5">
                <g transform="translate(150 102) rotate(-28)">
                  <circle r="90" />
                  <path d="M-90 0H90M0-90V90M-67-60C-10-44-10 44-67 60M67-60C10-44 10 44 67 60" />
                </g>
                {[0,1,2,3,4,5,6].map(i => <path key={i} d={`M${9 + i * 7} ${195 - i * 11}V195M${291 - i * 7} ${9 + i * 11}V9`} />)}
              </svg>
            ) : (
              <Image src={piece.image} width={480} height={320} unoptimized loading="eager" draggable={false} alt=""
                style={piece.kind === "car" ? { objectPosition: "right center" } : undefined} />
            )}
            {piece.kind === "srd" && <span aria-hidden="true">W</span>}
            {piece.kind === "film" && !piece.href && <span aria-hidden="true">▶</span>}
          </span>
        );
        return (
          <div key={piece.title} className="poster-card" data-title={piece.title} style={pose(i, 0)}>
            {piece.kind === "film"
              ? <FilmButton film={piece}>{artwork}</FilmButton>
              : <Link href={piece.href ?? "#work-data"} aria-label={piece.title} draggable={false}>{artwork}</Link>}
          </div>
        );
      })}
      <span className="poster-label" aria-hidden="true" hidden />
    </div>
  );
}
