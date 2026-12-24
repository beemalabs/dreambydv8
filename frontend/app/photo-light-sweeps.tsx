"use client";

import { useEffect } from "react";

export function PhotoLightSweeps() {
  useEffect(() => {
    if (!("IntersectionObserver" in window) || !("ResizeObserver" in window) ||
      !("WebGL2RenderingContext" in window)) return;

    const photos = Array.from(document.querySelectorAll<HTMLElement>("#main [data-photo-light-sweep]"));
    if (!photos.length) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let nearby = false;
    let revision = 0;

    function syncMotion() {
      const request = ++revision;
      if (preference.matches) {
        dispose?.();
        dispose = undefined;
        return;
      }
      if (!nearby || dispose) return;

      void import("./photo-light-sweep-scene").then(({ mountPhotoLightSweeps }) => {
        if (request === revision) dispose = mountPhotoLightSweeps(photos);
      }).catch(() => {
        // The original photos stay visible when the optional effect cannot load.
      });
    }

    const nearbyObserver = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      nearby = true;
      nearbyObserver.disconnect();
      syncMotion();
    }, { rootMargin: "180px" });

    for (const photo of photos) nearbyObserver.observe(photo);
    preference.addEventListener("change", syncMotion);

    return () => {
      ++revision;
      nearbyObserver.disconnect();
      preference.removeEventListener("change", syncMotion);
      dispose?.();
    };
  }, []);

  return null;
}
