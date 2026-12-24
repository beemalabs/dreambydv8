"use client";

import Image from "next/image";
import { useId, useRef, useState, type ReactNode } from "react";
import type { RoomPhotos } from "./hotel-photography";

type GalleryProps = {
  roomName: string;
  photos: RoomPhotos;
  children: ReactNode;
};

const gallerySizes = "(min-width: 1280px) 730px, (min-width: 768px) 58vw, 94vw";

export function RoomPhotoGallery({ roomName, photos, children }: GalleryProps) {
  const galleryId = useId();
  const gallery = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  function syncActivePhoto() {
    const track = gallery.current;
    if (!track?.clientWidth) return;
    const nearest = Math.round(track.scrollLeft / track.clientWidth);
    setActive(Math.max(0, Math.min(photos.length - 1, nearest)));
  }

  function goToPhoto(index: number) {
    const track = gallery.current;
    if (!track || index < 0 || index >= photos.length) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollTo({ left: track.clientWidth * index, behavior: reduceMotion ? "auto" : "smooth" });
  }

  if (photos.length === 1) return <div className="min-w-0">{children}</div>;

  return (
    <section className="min-w-0" aria-label={roomName + " photo gallery"}>
      <div className="relative">
        <div
          id={galleryId}
          ref={gallery}
          className="grid auto-cols-[100%] grid-flow-col snap-x snap-mandatory overflow-x-auto overscroll-x-contain [scrollbar-width:none]"
          tabIndex={0}
          role="group"
          aria-label="Room photos"
          onScroll={syncActivePhoto}
          onKeyDown={(event) => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
            event.preventDefault();
            goToPhoto(active + (event.key === "ArrowLeft" ? -1 : 1));
          }}
        >
          <div className="min-w-0 snap-start">{children}</div>
          {photos.slice(1).map((photo) => (
            <figure key={photo.src} className="hotel-room-photo min-w-0 snap-start">
              <Image
                src={photo.src}
                alt={photo.alt}
                sizes={gallerySizes}
                fill
                className={photo.fit === "contain" ? "object-contain" : "object-cover"}
              />
            </figure>
          ))}
        </div>
        <span className="hotel-image-note" aria-hidden="true">{active + 1} / {photos.length}</span>
      </div>
      <div className="mt-3 flex flex-wrap gap-2" role="group" aria-label="Select a room view">
        {photos.map((photo, index) => (
          <button
            key={photo.src}
            type="button"
            className="hotel-room-thumbnail"
            aria-controls={galleryId}
            aria-label={"Show " + photo.label.toLowerCase()}
            aria-current={index === active ? "true" : undefined}
            onClick={() => goToPhoto(index)}
          >
            <Image src={photo.src} alt="" fill sizes="84px" className="object-cover" />
          </button>
        ))}
      </div>
    </section>
  );
}
