"use client";

import { useEffect } from "react";

export function LandingEffects() {
  useEffect(() => {
    const landing = document.getElementById("top");
    if (!landing) return;

    const cards = Array.from(
      landing.querySelectorAll<HTMLElement>(".spotlight-card"),
    );
    function moveSpotlight(event: PointerEvent) {
      const card = event.currentTarget as HTMLElement;
      const bounds = card.getBoundingClientRect();
      card.style.setProperty("--mouse-x", event.clientX - bounds.left + "px");
      card.style.setProperty("--mouse-y", event.clientY - bounds.top + "px");
    }
    cards.forEach((card) =>
      card.addEventListener("pointermove", moveSpotlight),
    );

    const sections = landing.querySelectorAll<HTMLElement>(".reveal");
    const observer =
      "IntersectionObserver" in window
        ? new IntersectionObserver(
            (entries, currentObserver) => {
              for (const entry of entries) {
                if (entry.isIntersecting) {
                  entry.target.classList.add("is-visible");
                  currentObserver.unobserve(entry.target);
                }
              }
            },
            { threshold: 0.08 },
          )
        : null;

    if (
      observer &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      sections.forEach((section) => {
        if (section.getBoundingClientRect().top < window.innerHeight) return;
        section.classList.add("reveal-pending");
        observer.observe(section);
      });
    }

    return () => {
      observer?.disconnect();
      cards.forEach((card) =>
        card.removeEventListener("pointermove", moveSpotlight),
      );
      sections.forEach((section) =>
        section.classList.remove("reveal-pending", "is-visible"),
      );
    };
  }, []);

  return null;
}
