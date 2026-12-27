import Link from "next/link";
import { DesktopHotelNav } from "./desktop-hotel-nav";
import { MobileHotelNav } from "./mobile-hotel-nav";
import { hotelNavigation, type HotelPage } from "./hotel-navigation";
import { hotelAddress, hotelDirectionsHref } from "./hotel-location";

export const hotelPhoneHref = "tel:+2349041111120";
export const hotelPhoneLabel = "+234 904 111 1120";
export const hotelReservationEmail = "reservation@dreamsbydv8hotel.com";

function Wordmark() {
  return (
    <Link href="/" className="hotel-wordmark" aria-label="Dreams by DV8 Hotel and Suites home">
      <span>Dreams <i>by</i> DV8</span>
      <small>Hotel &amp; Suites</small>
    </Link>
  );
}

export function HotelHeader({ page = "home" }: { page?: HotelPage }) {
  const links = hotelNavigation(page);

  return (
    <>
      <a href="#main" className="hotel-skip">Skip to content</a>
      <header className="hotel-header">
        <div className="hotel-header-inner flex items-center justify-between gap-2 sm:gap-4">
          <Wordmark />
          <DesktopHotelNav links={links} />
          <Link href={page === "booking" ? "#stay-details" : "/book"} prefetch={false} className="hotel-button hotel-button-small ml-auto md:ml-0">Book Now</Link>
          <MobileHotelNav links={links} />
        </div>
      </header>
    </>
  );
}

export function HotelFooter() {
  return (
    <footer id="location" className="hotel-footer">
      <div className="hotel-shell flex flex-wrap items-start justify-between gap-7 py-13 sm:py-16">
        <div>
          <Wordmark />
          <address className="mt-4 text-sm not-italic text-[#e9dccb]">{hotelAddress}</address>
          <a href={hotelDirectionsHref} className="hotel-text-link hotel-text-link-light">
            Get directions <span aria-hidden="true">&#8594;</span>
          </a>
        </div>
        <div className="hotel-footer-contact grid gap-2 text-sm">
          <a href={hotelPhoneHref}>{hotelPhoneLabel}</a>
          <a href={"mailto:" + hotelReservationEmail}>{hotelReservationEmail}</a>
        </div>
        <Link href="/book" prefetch={false} className="hotel-button">Book Now <span aria-hidden="true">&#8594;</span></Link>
      </div>
    </footer>
  );
}
