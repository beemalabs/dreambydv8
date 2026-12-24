import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { venuePhotography } from "../hotel-photography";
import { HotelMotion } from "../hotel-motion";
import { HotelFooter, HotelHeader } from "../hotel-shell";

export const metadata: Metadata = {
  title: "Dream Restaurant & Bar",
  description: "Explore Nigerian favourites, international dishes, cocktails, and group dining at Dreams by DV8 in Surulere, Lagos.",
};

const diningPhone = "tel:+2349041111120";
const menuPath = "hotel/restaurant/menu.pdf";
const sampleMenuPath = "hotel/restaurant/sample-menu.pdf";
const menuEnquiry = "mailto:reservation@dreamsbydv8hotel.com?subject=Dream%20Restaurant%20menu%20enquiry";
const directions =
  "https://www.google.com/maps/search/?api=1&query=Dreams+by+DV8+Hotel%2C+30+Adelabu+Street%2C+Surulere%2C+Lagos";

export default function DiningPage() {
  const publicFolder = join(process.cwd(), "public");
  const hasMenu = existsSync(join(publicFolder, menuPath));
  const hasSample = !hasMenu && existsSync(join(publicFolder, sampleMenuPath));
  const menuFile = hasMenu ? menuPath : hasSample ? sampleMenuPath : null;
  const menuLabel = hasMenu ? "Download menu" : hasSample ? "Download sample menu (PDF)" : "Request the current menu";

  return (
    <div className="hotel-home">
      <HotelHeader page="dining" />
      <HotelMotion>
        <section className="hotel-venue-hero hotel-dining-hero" aria-labelledby="dining-title">
          <div className="hotel-shell hotel-feature py-10 sm:py-14 lg:py-16">
            <div>
              <p className="hotel-eyebrow mb-5" data-motion-enter="0">Dreams by DV8 · Surulere, Lagos</p>
              <h1 id="dining-title" data-motion-title className="hotel-display hotel-dining-title">
                <span>Dream Restaurant</span> <em>&amp; Bar</em>
              </h1>
              <p data-motion-enter="2" className="mt-5 max-w-md text-base leading-relaxed text-[#f6eadd] sm:text-lg">
                Nigerian favourites, international dishes, and cocktails in Surulere.
              </p>
              <div data-motion-enter="3" className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a href={diningPhone} className="hotel-button">
                  Call for a table <span aria-hidden="true">&#8594;</span>
                </a>
                <a href="#dining-experience" className="hotel-text-link hotel-text-link-light">
                  Explore the restaurant <span aria-hidden="true">&#8595;</span>
                </a>
              </div>
            </div>
            <figure className="hotel-feature-image hotel-venue-hero-image">
              <Image
                src={venuePhotography.diningRoom.src} alt={venuePhotography.diningRoom.alt}
                fill preload sizes="(min-width: 1280px) 650px, (min-width: 768px) 51vw, 94vw"
                data-motion-image="venue" className="object-cover"
              />
            </figure>
          </div>
        </section>

        <section id="dining-experience" className="hotel-shell hotel-section hotel-feature hotel-feature-dining scroll-mt-6" aria-labelledby="kitchen-title">
          <div className="hotel-venue-photos order-last md:order-first">
            <figure data-motion-feature data-motion-reveal="1" className="hotel-feature-image">
              <Image src={venuePhotography.diningCocktails.src} alt={venuePhotography.diningCocktails.alt} fill sizes="(min-width: 768px) 27vw, 45vw" className="object-cover" />
            </figure>
            <figure data-motion-feature data-motion-reveal="2" className="hotel-feature-image">
              <Image src={venuePhotography.diningEvening.src} alt={venuePhotography.diningEvening.alt} fill sizes="(min-width: 768px) 27vw, 45vw" className="object-cover" />
            </figure>
          </div>
          <div data-motion-reveal="0">
            <h2 id="kitchen-title" className="hotel-display hotel-section-title">At the table</h2>
            <p className="mt-5 max-w-md leading-relaxed text-[#595750]">
              Come in for brunch, dinner, or a drink at the bar. The kitchen brings Nigerian cooking and international favourites to the same table.
            </p>
            <a
              href={menuFile ? `/${menuFile}` : menuEnquiry}
              download={menuFile ? (hasMenu ? "dream-restaurant-menu.pdf" : "dream-restaurant-sample-menu.pdf") : undefined}
              className="hotel-text-link mt-3"
            >
              {menuLabel} <span aria-hidden="true">&#8594;</span>
            </a>
          </div>
        </section>

        <section className="hotel-dining-spaces" aria-labelledby="spaces-title">
          <div className="hotel-shell hotel-section">
            <h2 id="spaces-title" data-motion-reveal="0" className="hotel-display text-4xl leading-none tracking-tight sm:text-6xl">
              Two floors for dining
            </h2>
            <div className="mt-7 grid gap-5 md:grid-cols-2 md:gap-6">
              <article data-motion-reveal="0" className="hotel-dining-space">
                <h3 className="hotel-display text-3xl tracking-tight sm:text-4xl">Ground-floor dining</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#595750] sm:text-base">
                  A lively setting for brunch, dinner with friends, or cocktails at the bar.
                </p>
              </article>
              <article data-motion-reveal="1" className="hotel-dining-space">
                <h3 className="hotel-display text-3xl tracking-tight sm:text-4xl">Upstairs gatherings</h3>
                <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#595750] sm:text-base">
                  A quieter space for small celebrations, private dinners, and group enquiries.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="hotel-shell grid gap-7 py-12 sm:py-16 md:grid-cols-[1fr_auto] md:items-end" aria-labelledby="dining-visit-title">
          <div data-motion-reveal="0">
            <h2 id="dining-visit-title" className="hotel-display text-4xl leading-none tracking-tight sm:text-5xl">Plan your visit</h2>
            <address className="mt-4 text-sm not-italic leading-relaxed text-[#595750]">
              Inside Dreams by DV8 Hotel &amp; Suites<br />
              30 Adelabu Street, Surulere, Lagos
            </address>
            <a href={diningPhone} className="hotel-text-link mt-2">+234 904 111 1120</a>
          </div>
          <div data-motion-reveal="1" className="flex flex-wrap gap-x-6 gap-y-2">
            <a href={directions} className="hotel-text-link">
              Get directions <span aria-hidden="true">&#8594;</span>
            </a>
            <Link href="/stardom-rooftop-lounge" className="hotel-text-link">
              Explore Stardom Rooftop <span aria-hidden="true">&#8594;</span>
            </Link>
          </div>
        </section>
      </HotelMotion>
      <HotelFooter />
    </div>
  );
}
