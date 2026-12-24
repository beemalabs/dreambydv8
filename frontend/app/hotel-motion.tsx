"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

export function HotelMotion({ children }: { children: ReactNode }) {
  const main = useRef<HTMLElement>(null);
  const pathname = usePathname();

  useEffect(() => {
    if (!main.current || !("IntersectionObserver" in window)) return;

    const blocks = Array.from(main.current.querySelectorAll<HTMLElement>("[data-motion-reveal]"));
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let observer: IntersectionObserver | undefined;

    function clearReveals() {
      observer?.disconnect();
      for (const block of blocks) block.removeAttribute("data-motion-state");
    }

    function setUpReveals() {
      clearReveals();
      if (preference.matches) return;

      // Keep elements that have already painted in the viewport visible.
      const belowFold = blocks.filter((block) => block.getBoundingClientRect().top >= window.innerHeight + 16);
      observer = new IntersectionObserver((entries, currentObserver) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-motion-state", "entered");
          currentObserver.unobserve(entry.target);
        }
      }, { rootMargin: "0px 0px 12px 0px" });

      for (const block of belowFold) {
        block.setAttribute("data-motion-state", "pending");
        observer.observe(block);
      }
    }

    setUpReveals();
    preference.addEventListener("change", setUpReveals);

    return () => {
      preference.removeEventListener("change", setUpReveals);
      clearReveals();
    };
  }, [pathname]);

  return <main id="main" ref={main}>{children}</main>;
}
