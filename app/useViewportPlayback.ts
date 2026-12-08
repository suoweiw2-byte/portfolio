"use client";

import { useEffect, type RefObject } from "react";

export function useViewportPlayback(ref: RefObject<HTMLVideoElement | null>) {
  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    const sync = () => {
      if (document.visibilityState !== "visible") video.pause();
    };
    const observer = new IntersectionObserver(([entry]) => {
      // A reader may press Play while only part of a tall recording is visible.
      // Pause only after it leaves the viewport, and respect native fullscreen.
      if (!entry.isIntersecting && !document.fullscreenElement &&
          !(video as HTMLVideoElement & { webkitDisplayingFullscreen?: boolean }).webkitDisplayingFullscreen) {
        video.pause();
      }
    }, { threshold: 0 });
    observer.observe(video);
    document.addEventListener("visibilitychange", sync);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", sync);
      video.pause();
    };
  }, [ref]);
}
