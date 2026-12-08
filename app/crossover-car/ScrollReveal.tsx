"use client";

import { useEffect } from "react";

/** Reveal content once; leave the document fully readable without JavaScript. */
export function ScrollReveal() {
  useEffect(() => {
    const root = document.querySelector(".cc-case-study");
    if (!root || !("IntersectionObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compact = window.matchMedia("(max-width: 767px)");
    const animations = new Map<Element, Animation>();
    const elements = Array.from(root.querySelectorAll<HTMLElement>([
      ".portfolio-case-breadcrumb",
      ".car-hero-intro > *",
      ".car-hero-media",
      ".car-chapter > .car-chapter-heading",
      ".car-chapter > .car-copy",
      ".car-chapter > .car-feedback",
      ".car-chapter > .car-problem-points",
      ".car-chapter > .car-entry-section",
      ".car-chapter > .car-support-layout",
      ".car-flow-heading",
      ".car-walkthrough > .car-media",
      ".car-chapter > .car-media",
      ".car-chapter > .car-feature-overview",
      ".car-chapter > .car-boundary-note",
      ".case-study-ending > *",
    ].join(",")));

    const observer = new IntersectionObserver((entries) => {
      const entering = entries.filter((entry) => entry.isIntersecting);
      entering.forEach((entry, order) => {
        observer.unobserve(entry.target);
        if (preference.matches) return;

        const element = entry.target as HTMLElement;
        const index = elements.indexOf(element);
        const media = element.matches("figure, .car-walkthrough");
        const bounds = element.getBoundingClientRect();
        const center = bounds.left + bounds.width / 2;
        // Columns converge toward the page center; full-width text alternates gently.
        const direction = Math.abs(center - window.innerWidth / 2) > 80
          ? (center < window.innerWidth / 2 ? -1 : 1)
          : (index % 2 === 0 ? -1 : 1);
        const x = media ? 0 : direction * (compact.matches ? 14 : 38);
        const y = compact.matches ? 22 : 36;
        const animation = element.animate([
          { opacity: 0, transform: `translate(${x}px, ${y}px)` },
          { opacity: 1, transform: "translate(0, 0)" },
        ], {
          duration: media ? 1000 : 850,
          delay: Math.min(order * 75, 225),
          easing: "cubic-bezier(0.16, 1, 0.3, 1)",
          fill: "backwards",
        });
        animations.set(element, animation);
        animation.onfinish = () => { animations.delete(element); };
      });
    }, { threshold: 0 });

    elements.forEach((element) => observer.observe(element));

    const cancelMotion = () => {
      if (!preference.matches) return;
      animations.forEach((animation) => animation.cancel());
      animations.clear();
    };
    const revealFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Node)) return;
      const focused = event.target;
      animations.forEach((animation, element) => {
        if (element.contains(focused)) {
          animation.cancel();
          animations.delete(element);
        }
      });
    };
    preference.addEventListener("change", cancelMotion);
    root.addEventListener("focusin", revealFocused as EventListener);
    return () => {
      observer.disconnect();
      animations.forEach((animation) => animation.cancel());
      preference.removeEventListener("change", cancelMotion);
      root.removeEventListener("focusin", revealFocused as EventListener);
    };
  }, []);

  return null;
}
