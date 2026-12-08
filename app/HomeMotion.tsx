"use client";

import { useEffect } from "react";

/** Keep the first viewport immediate; gently settle later sections as they enter. */
export function HomeMotion() {
  useEffect(() => {
    const root = document.querySelector(".editorial-home");
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!root || preference.matches || !("IntersectionObserver" in window)) return;

    const animations = new Map<Element, Animation>();
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        if (preference.matches || entry.target.contains(document.activeElement)) continue;

        const animation = entry.target.animate([
          { opacity: .92, transform: "translate3d(0, 10px, 0)" },
          { opacity: 1, transform: "none" },
        ], { duration: 420, easing: "cubic-bezier(.22, 1, .36, 1)" });
        animations.set(entry.target, animation);
        animation.onfinish = () => { animations.delete(entry.target); };
      }
    }, { threshold: .08, rootMargin: "0px 0px -24px 0px" });

    root.querySelectorAll(".work-index-heading, .work-entry, .about-universe").forEach((element) => {
      // Already visible content never waits for hydration or an animation.
      if (element.getBoundingClientRect().top >= window.innerHeight) observer.observe(element);
    });

    const cancelMotion = () => {
      if (!preference.matches) return;
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
    const revealFocused = (event: Event) => {
      if (!(event.target instanceof Node)) return;
      const focused = event.target;
      animations.forEach((animation, element) => {
        if (!element.contains(focused)) return;
        animation.cancel();
        animations.delete(element);
      });
    };
    preference.addEventListener("change", cancelMotion);
    root.addEventListener("focusin", revealFocused);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", cancelMotion);
      root.removeEventListener("focusin", revealFocused);
    };
  }, []);

  return null;
}
