import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { venuePhotography } from "../hotel-photography";
import { HotelMotion } from "../hotel-motion";
import { HotelFooter, HotelHeader } from "../hotel-shell";

export const metadata: Metadata = {
  title: "Stardom Rooftop Lounge",
  description: "Visit Stardom Rooftop Lounge at Dreams by DV8 in Surulere for skyline views, cocktails, music, and Saturday karaoke.",
};

const whatsapp = "https://wa.me/2349039894393";
const instagram = "https://www.instagram.com/stardom_rooftop_lounge/";
const directions =
  "https://www.google.com/maps/search/?api=1&query=Dreams+by+DV8+Hotel%2C+30+Adelabu+Street%2C+Surulere%2C+Lagos";

const openingHours = [
  { days: "Wednesday & Thursday", hours: "3:00 pm – 11:00 pm" },
  { days: "Friday to Sunday", hours: "12:00 pm – 11:00 pm" },
  { days: "Monday & Tuesday", hours: "Closed" },
];

export default function StardomPage() {
  return (
    <div className="hotel-home">
      <HotelHeader page="rooftop" />
      <HotelMotion>
        <section className="hotel-venue-hero" aria-labelledby="stardom-title">
          <div className="hotel-shell hotel-feature py-10 sm:py-14 lg:py-16">
            <div>
              <p className="hotel-eyebrow mb-5" data-motion-enter="0">Dreams by DV8 · Surulere, Lagos</p>
              <h1 id="stardom-title" data-motion-title className="hotel-display stardom-title">
                <span>Stardom</span> <em>Rooftop Lounge</em>
              </h1>
              <p data-motion-enter="2" className="mt-5 max-w-md text-base leading-relaxed text-[#f6eadd] sm:text-lg">
                Cocktails, music, and a view across Lagos.
              </p>
              <div data-motion-enter="3" className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={whatsapp} className="hotel-button">
                  Enquire on WhatsApp <span aria-hidden="true">&#8594;</span>
                </a>
                <a href="#visit-stardom" className="hotel-text-link hotel-text-link-light">
                  Hours &amp; karaoke <span aria-hidden="true">&#8595;</span>
                </a>
              </div>
            </div>
            <figure className="hotel-feature-image hotel-venue-hero-image">
              <Image
                src={venuePhotography.stardomTerrace.src} alt={venuePhotography.stardomTerrace.alt}
                fill preload sizes="(min-width: 1280px) 650px, (min-width: 768px) 51vw, 94vw"
                data-motion-image="venue" className="object-cover"
              />
            </figure>
          </div>
        </section>

        <section className="hotel-shell hotel-section hotel-feature" aria-labelledby="experience-title">
          <div data-motion-reveal="0">
            <p className="hotel-eyebrow mb-3">The rooftop experience</p>
            <h2 id="experience-title" className="hotel-display hotel-section-title">Surulere<br className="hidden lg:block" /> after dark</h2>
            <p className="mt-5 max-w-md leading-relaxed text-[#595750]">
              Head upstairs for open-air seating, cocktails, and small plates. Start with a drink as the sun sets and stay for the DJ sets as the city lights come on.
            </p>
          </div>
          <div className="hotel-venue-photos">
            <figure data-motion-feature data-motion-reveal="1" className="hotel-feature-image">
              <Image src={venuePhotography.stardomEvening.src} alt={venuePhotography.stardomEvening.alt} fill sizes="(min-width: 768px) 27vw, 45vw" className="object-cover" />
            </figure>
            <figure data-motion-feature data-motion-reveal="2" className="hotel-feature-image">
              <Image src={venuePhotography.stardomSeating.src} alt={venuePhotography.stardomSeating.alt} fill sizes="(min-width: 768px) 27vw, 45vw" className="object-cover" />
            </figure>
          </div>
        </section>

        <section id="visit-stardom" className="scroll-mt-6 border-y border-[#d9cdb8] bg-[#eee9dd]" aria-labelledby="visit-title">
          <div className="hotel-shell grid items-stretch gap-7 py-12 md:grid-cols-[1.15fr_0.85fr] md:gap-9 md:py-17">
            <div data-motion-reveal="0" className="hotel-panel min-w-0 border border-[#d9cdb8] bg-[#fffdf7] p-5 sm:p-8">
              <h2 id="visit-title" className="hotel-display text-4xl leading-none tracking-tight sm:text-5xl">Opening hours</h2>
              <dl className="mt-6 divide-y divide-[#e5dbca] border-y border-[#e5dbca]">
                {openingHours.map(({ days, hours }) => (
                  <div key={days} className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 py-3.5 text-sm sm:text-base">
                    <dt>{days}</dt>
                    <dd className="text-[#595750]">{hours}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <div data-motion-reveal="1" className="stardom-karaoke flex flex-col items-start justify-center px-5 py-8 sm:px-8">
              <p className="hotel-eyebrow mb-3">Every Saturday · 8:00–10:00 pm</p>
              <h2 className="hotel-display text-4xl leading-none tracking-tight sm:text-5xl">Karaoke night</h2>
              <p className="mt-4 max-w-xs text-sm leading-relaxed text-[#e9dccb] sm:text-base">
                Pick a song and take the mic under the open sky.
              </p>
              <a href={whatsapp} className="hotel-text-link hotel-text-link-light mt-3">
                Ask about karaoke <span aria-hidden="true">&#8594;</span>
              </a>
            </div>
          </div>
        </section>

        <section className="hotel-shell flex flex-wrap items-end justify-between gap-6 py-12 sm:py-16" aria-labelledby="location-title">
          <div data-motion-reveal="0">
            <h2 id="location-title" className="hotel-display text-4xl leading-none tracking-tight sm:text-5xl">Find Stardom</h2>
            <address className="mt-3 text-sm not-italic leading-relaxed text-[#595750]">
              Rooftop of Dreams by DV8 Hotel &amp; Suites<br />
              30 Adelabu Street, Surulere, Lagos
            </address>
          </div>
          <div data-motion-reveal="1" className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={directions} className="hotel-text-link">Get directions <span aria-hidden="true">&#8594;</span></a>
            <a href={instagram} className="hotel-text-link">Stardom on Instagram <span aria-hidden="true">&#8594;</span></a>
            <Link href="/book" prefetch={false} className="hotel-text-link">Book a hotel stay <span aria-hidden="true">&#8594;</span></Link>
          </div>
        </section>
      </HotelMotion>
      <HotelFooter />
    </div>
  );
}
