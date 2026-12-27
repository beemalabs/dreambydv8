import Image from "next/image";
import { RoomDepthGrid } from "./room-depth-grid";
import Link from "next/link";
import { HotelHeroFilm } from "./hotel-hero-film";
import { HotelMotion } from "./hotel-motion";
import { PhotoLightSweeps } from "./photo-light-sweeps";
import { BookingSearch } from "./booking-search";
import { MobileBookingBar } from "./mobile-booking-bar";
import { HotelAmenities } from "./hotel-amenities";
import { HotelLocation } from "./hotel-location";
import { HotelGuestReviews } from "./hotel-guest-reviews";
import { HotelFooter, HotelHeader } from "./hotel-shell";
import { featuredRooms } from "./rooms";
import { RoomFacts } from "./room-facts";
import { venuePhotography } from "./hotel-photography";

export default function HomePage() {
  return (
    <div className="hotel-home">
      <HotelHeader />

      <HotelMotion>
        <PhotoLightSweeps />
        <section className="hotel-hero hotel-home-hero" aria-labelledby="hero-title">
          <Image src={venuePhotography.stardomTerrace.src} alt="" fill preload sizes="100vw" data-motion-image className="hotel-hero-image object-cover" />
          <HotelHeroFilm src="/hotel/film/dreams-by-dv8.mp4" credit="Hotel photography" />
          <div className="hotel-hero-shade absolute inset-0" />
          <div className="hotel-shell relative w-full pt-12 pb-23 sm:pt-16 sm:pb-28">
            <p data-motion-enter="0" className="hotel-eyebrow mb-5">Boutique hotel · Surulere, Lagos</p>
            <h1 id="hero-title" data-motion-title className="hotel-display hotel-hero-title">
              <span>Stay above</span> <em>the city.</em>
            </h1>
            <p data-motion-enter="2" className="mt-6 max-w-sm leading-relaxed text-[#f7eee2] sm:text-lg">
              Quiet suites, Lagos dining, and evenings under the open sky.
            </p>
            <div data-motion-enter="3" className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href="/book" prefetch={false} className="hotel-button">
                Book Now <span aria-hidden="true">&#8594;</span>
              </Link>
              <a href="#suites" className="hotel-text-link hotel-text-link-light">
                Explore the suites <span aria-hidden="true">&#8595;</span>
              </a>
            </div>
          </div>
        </section>

        <div id="home-booking" className="hotel-shell hotel-booking-shell">
          <BookingSearch />
        </div>

        <section id="rooftop" className="hotel-shell hotel-section hotel-feature" aria-labelledby="rooftop-title">
          <div data-motion-reveal="0" className="hotel-feature-copy">
            <p className="hotel-eyebrow">Stardom Rooftop Lounge</p>
            <h2 id="rooftop-title" className="hotel-display hotel-section-title mt-3">Surulere<br className="hidden lg:block" /> after dark</h2>
            <p className="hotel-feature-description">Head upstairs for skyline views, cocktails, and music in the open air.</p>
            <Link href="/stardom-rooftop-lounge" className="hotel-text-link">
              Explore Stardom <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
          <figure data-motion-feature data-photo-light-sweep="rooftop" data-motion-reveal="1" className="hotel-feature-image">
            <Image src={venuePhotography.stardomEvening.src} alt={venuePhotography.stardomEvening.alt} fill
              sizes="(min-width: 768px) 49vw, 94vw" className="object-cover object-right" />
          </figure>
        </section>

        <section id="suites" className="hotel-section-tint" aria-labelledby="suites-title">
          <div id="rooms" className="hotel-shell hotel-section">
            <div data-motion-reveal="0" className="mb-9 flex flex-wrap items-end justify-between gap-4 sm:mb-13">
              <h2 id="suites-title" className="hotel-display hotel-section-title">Rooms &amp; suites</h2>
              <Link href="/our-rooms" className="hotel-text-link">
                View all rooms <span aria-hidden="true">&#8594;</span>
              </Link>
            </div>
            <RoomDepthGrid className="grid gap-5 md:grid-cols-3 lg:gap-7">
              {featuredRooms.map((room, index) => (
                <article key={room.slug} data-motion-reveal={index} className="hotel-room flex flex-col">
                  <div data-room-depth-photo className="hotel-panel-cover relative aspect-[4/3] overflow-hidden bg-sand">
                    <Image src={room.photos[0].src} alt={room.photos[0].alt} fill
                      sizes="(min-width: 1280px) 380px, (min-width: 768px) 30vw, 94vw" className="object-cover" />
                  </div>
                  <div className="flex flex-1 flex-col px-5 py-5">
                    <h3 className="hotel-display text-2xl leading-tight tracking-tight lg:text-3xl">{room.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#595750]">{room.description}</p>
                    <RoomFacts room={room} />
                    <Link href={"/our-rooms/" + room.slug} className="hotel-text-link mt-auto" aria-label={"View " + room.name}>
                      View room <span aria-hidden="true">&#8594;</span>
                    </Link>
                  </div>
                </article>
              ))}
            </RoomDepthGrid>
            <HotelGuestReviews />
          </div>
        </section>

        <section id="dining" className="hotel-shell hotel-section hotel-feature hotel-feature-dining" aria-labelledby="dining-title">
          <figure data-motion-feature data-photo-light-sweep="dining" data-motion-reveal="1" className="hotel-feature-image order-last md:order-first">
            <Image src={venuePhotography.diningRoom.src} alt={venuePhotography.diningRoom.alt} fill
              sizes="(min-width: 768px) 49vw, 94vw" className="object-cover" />
          </figure>
          <div data-motion-reveal="0" className="hotel-feature-copy">
            <h2 id="dining-title" className="hotel-display hotel-section-title">Dream Restaurant <span className="whitespace-nowrap">&amp; Bar</span></h2>
            <p className="hotel-feature-description">Settle in for Nigerian favourites, international dishes, and cocktails.</p>
            <Link href="/restaurant-bar" className="hotel-text-link">
              Explore dining <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </section>

        <HotelAmenities />
        <HotelLocation />
      </HotelMotion>

      <HotelFooter />
      <MobileBookingBar />
    </div>
  );
}
