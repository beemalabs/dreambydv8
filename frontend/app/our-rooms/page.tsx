import type { Metadata } from "next";
import Image from "next/image";
import { RoomDepthGrid } from "../room-depth-grid";
import Link from "next/link";
import { ViewTransition } from "react";
import { HotelFooter, HotelHeader } from "../hotel-shell";
import { HotelMotion } from "../hotel-motion";
import { allRooms } from "../rooms";
import { roomPhotography } from "../hotel-photography";
import { RoomComparison, RoomFacts } from "../room-facts";
import { RoomBookingLink, StaySummary } from "../stay-navigation";

export const metadata: Metadata = {
  title: "Rooms & Suites",
  description: "Explore the rooms and suites at Dreams by DV8 in Surulere, Lagos.",
};

export default function RoomsPage() {
  return (
    <div className="hotel-home">
      <HotelHeader page="rooms" />
      <HotelMotion>
        <section aria-labelledby="rooms-title" className="border-b border-[#d9cdb8] bg-[#eee9dd]">
          <div className="hotel-shell grid items-center gap-9 py-12 md:grid-cols-2 md:gap-12 md:py-17 lg:gap-20">
            <div>
              <p data-motion-enter="0" className="hotel-eyebrow mb-4">Dreams by DV8 · Surulere, Lagos</p>
              <h1 id="rooms-title" data-motion-enter="1" className="hotel-display hotel-section-title">Rooms &amp; suites</h1>
              <p data-motion-enter="2" className="mt-5 max-w-sm text-base leading-relaxed text-[#595750]">
                Settle into a city-view room or choose a suite with space to unwind.
              </p>
              <a href="#catalogue" data-motion-enter="3" className="hotel-text-link mt-4">
                Explore the rooms <span aria-hidden="true">&#8595;</span>
              </a>
            </div>
            <figure className="hotel-feature-image">
              <Image src={roomPhotography["premium-suite"][0].src} alt={roomPhotography["premium-suite"][0].alt} fill preload
                sizes="(min-width: 768px) 46vw, 94vw" data-motion-image className="object-cover" />
              <figcaption className="hotel-image-note">Premium Suite</figcaption>
            </figure>
          </div>
        </section>

        <section id="catalogue" aria-labelledby="catalogue-heading" className="hotel-shell hotel-section">
          <div data-motion-reveal="0" className="mb-7 flex flex-wrap items-end justify-between gap-5">
            <h2 id="catalogue-heading" className="hotel-display text-4xl leading-none tracking-tight sm:text-6xl">
              All room types
            </h2>
            <Link href="/book" prefetch={false} className="hotel-text-link">
              Plan your stay <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
          <p className="mb-6 text-sm leading-relaxed text-[#595750]">
            Confirm bed options and occupancy when booking.
          </p>
          <StaySummary />
          <RoomComparison />
          <RoomDepthGrid className="grid gap-5 sm:grid-cols-2 lg:gap-7 xl:grid-cols-4">
            {allRooms.map((room, index) => (
              <article key={room.slug} id={`room-${room.slug}`} data-motion-reveal={index % 4} className="hotel-room flex flex-col">
                <ViewTransition name={`photo-${room.slug}`} share="room-photo" default="none">
                  <div data-room-depth-photo className="hotel-panel-cover relative aspect-[4/3] overflow-hidden bg-sand">
                    <Image src={room.photos[0].src} alt="" fill
                      sizes="(min-width: 1280px) 300px, (min-width: 640px) 44vw, 94vw" className="object-cover" />
                  </div>
                </ViewTransition>
                <div className="flex flex-1 flex-col px-5 py-6">
                  <h3 className="hotel-display text-2xl leading-tight tracking-tight lg:text-3xl">{room.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#595750]">{room.description}</p>
                  <RoomFacts room={room} />
                  <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1">
                    <Link href={"/our-rooms/" + room.slug} className="hotel-text-link" aria-label={"View " + room.name}>
                      View room <span aria-hidden="true">&#8594;</span>
                    </Link>
                    <RoomBookingLink room={room.slug} className="hotel-text-link" label={"Choose " + room.name}>
                      Choose room <span aria-hidden="true">&#8594;</span>
                    </RoomBookingLink>
                  </div>
                </div>
              </article>
            ))}
          </RoomDepthGrid>
        </section>

        <section aria-labelledby="booking-heading" className="border-t border-[#d9cdb8] bg-[#eee9dd]">
          <div data-motion-reveal="0" className="hotel-shell flex flex-wrap items-center justify-between gap-6 py-12 sm:py-16">
            <h2 id="booking-heading" className="hotel-display text-4xl leading-none tracking-tight sm:text-5xl">Plan your stay</h2>
            <Link href="/book" prefetch={false} className="hotel-button">
              Book Now <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </section>
      </HotelMotion>
      <HotelFooter />
    </div>
  );
}
