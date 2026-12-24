"use client";

import { useEffect, useRef } from "react";

export function HeroLights() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const surface = canvas.current;
    const hero = surface?.closest<HTMLElement>(".hotel-hero");
    if (!surface || !hero || !("WebGL2RenderingContext" in window) ||
      !("IntersectionObserver" in window) || !("ResizeObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposeScene: (() => void) | undefined;
    let request = 0;

    const syncPreference = () => {
      const currentRequest = ++request;
      if (preference.matches) {
        disposeScene?.();
        disposeScene = undefined;
        return;
      }
      if (disposeScene) return;

      void import("./hero-light-scene")
        .then(({ mountHeroLights }) => {
          if (currentRequest === request) disposeScene = mountHeroLights(surface, hero);
        })
        .catch(() => {
          // The rooftop image remains visible if the optional scene cannot load.
        });
    };

    syncPreference();
    preference.addEventListener("change", syncPreference);

    return () => {
      ++request;
      preference.removeEventListener("change", syncPreference);
      disposeScene?.();
    };
  }, []);

  return <canvas ref={canvas} className="hotel-hero-lights" aria-hidden="true" />;
}
