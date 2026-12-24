"use client";

import { useEffect, useRef, useState } from "react";

type MovieConnection = { saveData?: boolean; effectiveType?: string };

export function HotelHeroFilm({ src, credit }: { src: string; credit: string }) {
  const player = useRef<HTMLVideoElement>(null);
  const pausedByGuest = useRef(false);
  const [ready, setReady] = useState(false);
  const [visible, setVisible] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = player.current;
    const hero = video?.closest(".hotel-hero");
    if (!video || !hero || !("IntersectionObserver" in window)) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: MovieConnection }).connection;
    const lowData = connection?.saveData || /^(slow-)?2g$/.test(connection?.effectiveType ?? "");
    if (lowData) return;

    let inView = false;
    let timer: number | undefined;

    function syncPlayback() {
      if (!video) return;
      window.clearTimeout(timer);

      if (reducedMotion.matches || document.hidden || !inView || pausedByGuest.current) {
        video.pause();
        return;
      }

      if (video.hasAttribute("src")) {
        void video.play().catch(() => {});
        return;
      }

      // Let the poster and the rest of the hero paint before requesting media.
      timer = window.setTimeout(() => {
        video.src = src;
        void video.play().catch(() => {});
      }, 650);
    }

    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0.16 });

    observer.observe(hero);
    document.addEventListener("visibilitychange", syncPlayback);
    reducedMotion.addEventListener("change", syncPlayback);

    return () => {
      window.clearTimeout(timer);
      observer.disconnect();
      document.removeEventListener("visibilitychange", syncPlayback);
      reducedMotion.removeEventListener("change", syncPlayback);
      video.pause();
    };
  }, [src]);

  function togglePlayback() {
    const video = player.current;
    if (!video) return;

    pausedByGuest.current = !video.paused;
    if (pausedByGuest.current) {
      video.pause();
    } else {
      void video.play().catch(() => {});
    }
  }

  return (
    <>
      <video
        ref={player}
        className="hotel-hero-film"
        data-visible={visible}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
        onLoadedData={() => setReady(true)}
        onPlaying={() => {
          setVisible(true);
          setPlaying(true);
        }}
        onPause={() => setPlaying(false)}
        onError={() => {
          setVisible(false);
          setReady(false);
          setPlaying(false);
        }}
      />
      <div className="hotel-film-controls">
        <span className="hotel-film-credit">{credit}</span>
        {ready && (
          <button
            className="hotel-film-toggle"
            type="button"
            aria-label={playing ? "Pause background video" : "Play background video"}
            onClick={togglePlayback}
          >
            <span className={playing ? "hotel-film-pause-icon" : "hotel-film-play-icon"} aria-hidden="true" />
          </button>
        )}
      </div>
    </>
  );
}
