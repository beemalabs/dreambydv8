import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { notFound } from "next/navigation";
import { HotelFooter, HotelHeader } from "../../hotel-shell";
import { HotelMotion } from "../../hotel-motion";
import { RoomPhotoGallery } from "../../room-photo-gallery";
import { allRooms, roomAmenities } from "../../rooms";
import { RoomFacts } from "../../room-facts";
import { RoomBookingLink, StaySummary } from "../../stay-navigation";

type RoomPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return allRooms.map(({ slug }) => ({ slug }));
}

async function getRoom(params: RoomPageProps["params"]) {
  const { slug } = await params;
  const room = allRooms.find((entry) => entry.slug === slug);
  if (!room) notFound();
  return room;
}

export async function generateMetadata({ params }: RoomPageProps): Promise<Metadata> {
  const room = await getRoom(params);
  return { title: room.name, description: room.description };
}

export default async function RoomPage({ params }: RoomPageProps) {
  const room = await getRoom(params);

  return (
    <div className="hotel-home">
      <HotelHeader page="rooms" />
      <HotelMotion>
        <section aria-labelledby="room-name" className="border-b border-[#d9cdb8] bg-[#eee9dd]">
          <div className="hotel-shell grid items-center gap-8 py-10 md:grid-cols-[0.75fr_1.25fr] md:gap-12 md:py-16">
            <div>
              <Link href={`/our-rooms#room-${room.slug}`} data-motion-enter="0" className="hotel-text-link mb-6">
                <span aria-hidden="true">&#8592;</span> All rooms
              </Link>
              <h1 id="room-name" data-motion-enter="1" className="hotel-display hotel-section-title">{room.name}</h1>
              <p data-motion-enter="2" className="mt-5 max-w-md text-base leading-relaxed text-[#595750] sm:text-lg">
                {room.description}
              </p>
              <RoomBookingLink room={room.slug} motion="3" className="hotel-button mt-6">
                Choose this room <span aria-hidden="true">&#8594;</span>
              </RoomBookingLink>
            </div>
            <RoomPhotoGallery roomName={room.name} photos={room.photos}>
              <ViewTransition name={`photo-${room.slug}`} share="room-photo" default="none">
                <figure className="hotel-room-photo">
                  <Image src={room.photos[0].src} alt={room.photos[0].alt} fill preload
                    sizes="(min-width: 1280px) 730px, (min-width: 768px) 58vw, 94vw" className="object-cover" />
                </figure>
              </ViewTransition>
            </RoomPhotoGallery>
          </div>
        </section>

        <section className="hotel-shell hotel-section grid gap-8 md:grid-cols-[1.1fr_0.9fr] md:gap-14" aria-labelledby="details-heading">
          <div data-motion-reveal="0">
            <h2 id="details-heading" className="hotel-display text-4xl tracking-tight">Room details</h2>
            <RoomFacts room={room} />
            <StaySummary />
            <p className="mt-5 text-sm leading-relaxed text-[#595750]">
              Confirm room size, bedding, and guest capacity when booking.
            </p>
          </div>
          <div data-motion-reveal="1" className="hotel-panel border border-[#d9cdb8] bg-[#fdfaf2] px-5 py-6 sm:px-7">
            <h2 className="hotel-display text-3xl tracking-tight">Room amenities</h2>
            <ul className="mt-3 divide-y divide-[#e5dbca] text-sm">
              {roomAmenities.map((amenity) => <li key={amenity} className="py-2.5">{amenity}</li>)}
            </ul>
          </div>
        </section>
      </HotelMotion>
      <HotelFooter />
    </div>
  );
}
