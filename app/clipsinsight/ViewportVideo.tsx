"use client";

import { useRef } from "react";
import { useViewportPlayback } from "../useViewportPlayback";

type ViewportVideoProps = {
  src: string;
  title: string;
};

export function ViewportVideo({ src, title }: ViewportVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  useViewportPlayback(videoRef);

  return (
    <figure className="case-video-frame">
      <video
        ref={videoRef}
        aria-label={title}
        controls
        loop
        muted
        playsInline
        preload="metadata"
      >
        <source src={src} type="video/mp4" />
      </video>
    </figure>
  );
}
