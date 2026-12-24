"use client";

import { useEffect, useRef, type ReactNode } from "react";

export function RoomDepthGrid({ className, children }: { className: string; children: ReactNode }) {
  const container = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = container.current;
    if (!grid || !("WebGL2RenderingContext" in window) || !("IntersectionObserver" in window) ||
      !("ResizeObserver" in window)) return;

    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let dispose: (() => void) | undefined;
    let request = 0;
    let nearViewport = false;

    const syncScene = () => {
      const currentRequest = ++request;
      if (preference.matches) {
        dispose?.();
        dispose = undefined;
        return;
      }
      if (!nearViewport || dispose) return;

      void import("./room-depth-scene").then(({ mountRoomDepth }) => {
        if (currentRequest === request) dispose = mountRoomDepth(grid);
      }).catch(() => {
        // The regular image stays in place if the optional scene cannot load.
      });
    };

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      nearViewport = true;
      observer.disconnect();
      syncScene();
    }, { rootMargin: "160px" });
    observer.observe(grid);
    preference.addEventListener("change", syncScene);

    return () => {
      ++request;
      observer.disconnect();
      preference.removeEventListener("change", syncScene);
      dispose?.();
    };
  }, []);

  return <div className={className} ref={container}>{children}</div>;
}
