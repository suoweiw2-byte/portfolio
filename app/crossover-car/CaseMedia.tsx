"use client";

import { useRef } from "react";
import { useViewportPlayback } from "../useViewportPlayback";
import { carMedia, type CarAsset, type CarAssetKey } from "./media";

function MotionMedia({ media }: { media: CarAsset }) {
  const ref = useRef<HTMLVideoElement>(null);
  useViewportPlayback(ref);
  return <div className="car-video"><video ref={ref} src={media.src!} poster={media.poster} controls muted loop playsInline preload="metadata" aria-label={media.title} /></div>;
}

export function CaseMedia({ asset, caption }: { asset: CarAssetKey; caption?: string }) {
  const media: CarAsset = carMedia[asset];
  // A video without its approved poster is not ready for presentation.
  const ready = media.src && (!media.duration || media.poster);
  // Retain pending exports in the manifest without displaying empty media frames.
  if (!ready) return null;
  return <figure className={`car-media ${media.duration ? "car-media-motion" : "car-media-still"}`}>
    {media.duration ? <MotionMedia media={media} /> : <a href={media.src!} target="_blank" rel="noreferrer" aria-label={`Open ${media.title} at full size`}>
      {/* Original exports retain their dimensions; no product UI is reconstructed here. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={media.src!} alt={media.title} loading="lazy" />
    </a>}
    {caption ? <figcaption>{caption}</figcaption> : null}
  </figure>;
}
