"use client";

import { useEffect } from "react";

export function LandingReveal() {
  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (reducedMotion.matches || !("IntersectionObserver" in window)) return;

    const sections = document.querySelectorAll<HTMLElement>(
      '[data-editorial-page="home"] .landing-stack > section'
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.scrollReveal = "visible";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -48px 0px" }
    );

    sections.forEach((section) => {
      section.dataset.scrollReveal = "pending";
      observer.observe(section);
    });

    function revealAll() {
      observer.disconnect();
      sections.forEach((section) => delete section.dataset.scrollReveal);
    }

    reducedMotion.addEventListener("change", revealAll);
    return () => {
      reducedMotion.removeEventListener("change", revealAll);
      revealAll();
    };
  }, []);

  return null;
}
