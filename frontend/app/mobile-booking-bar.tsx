"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

export function MobileBookingBar() {
  const [pastForm, setPastForm] = useState(false);

  useEffect(() => {
    const form = document.querySelector("#home-booking form");
    if (!form) return;

    const mobile = window.matchMedia("(width < 48rem)");
    let frame: number | null = null;

    const scheduleCheck = () => {
      if (frame !== null) return;
      frame = window.requestAnimationFrame(() => {
        frame = null;
        setPastForm(mobile.matches && form.getBoundingClientRect().bottom <= 0);
      });
    };

    const observer = "ResizeObserver" in window ? new ResizeObserver(scheduleCheck) : null;
    observer?.observe(form);
    const main = form.closest("main");
    if (main) observer?.observe(main);

    window.addEventListener("scroll", scheduleCheck, { passive: true });
    window.addEventListener("resize", scheduleCheck);
    window.addEventListener("pageshow", scheduleCheck);
    mobile.addEventListener("change", scheduleCheck);
    scheduleCheck();

    return () => {
      observer?.disconnect();
      window.removeEventListener("scroll", scheduleCheck);
      window.removeEventListener("resize", scheduleCheck);
      window.removeEventListener("pageshow", scheduleCheck);
      mobile.removeEventListener("change", scheduleCheck);
      if (frame !== null) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <div className="hotel-mobile-booking-bar" data-past-form={pastForm}>
      <div className="hotel-shell">
        <Link href="/book#stay-details" prefetch={false} className="hotel-button">
          Book Now <span aria-hidden="true">&#8594;</span>
        </Link>
      </div>
    </div>
  );
}
