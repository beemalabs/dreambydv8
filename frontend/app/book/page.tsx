import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { BookingSearch } from "../booking-search";
import { HotelFooter, HotelHeader } from "../hotel-shell";
import { HotelMotion } from "../hotel-motion";
import { allRooms } from "../rooms";
import { venuePhotography } from "../hotel-photography";
import { GoodToKnow } from "./good-to-know";
import { BookingReview } from "./booking-review";
import { configuredCheckout, stayReviewHref } from "./booking-destinations";
import { defaultStay, hotelToday, parseGuestCount, parseStayDate, type StaySelection } from "../stay-selection";

export const metadata: Metadata = {
  title: "Book Your Stay",
  description: "Choose your dates and room at Dreams by DV8 Hotel & Suites in Surulere, Lagos.",
};
export const dynamic = "force-dynamic";

const roomOptions = allRooms.map(({ slug, name }) => ({ value: slug, label: name }));

type Query = Record<string, string | string[] | undefined>;

export default async function BookingPage({ searchParams }: { searchParams: Promise<Query> }) {
  const query = await searchParams;
  const today = hotelToday();
  const hasSearch = [query.checkIn, query.checkOut, query.adults, query.children].some((value) => value !== undefined);
  const checkIn = parseStayDate(query.checkIn);
  const checkOut = parseStayDate(query.checkOut);
  const adults = parseGuestCount(query.adults, /^[1-4]$/);
  const children = parseGuestCount(query.children, /^[0-3]$/);
  const room = allRooms.find(({ slug }) => slug === query.room);
  const roomIsValid = query.room === undefined || query.room === "" || Boolean(room);
  const validDates = checkIn >= today && checkOut > checkIn;

  let error = "";
  if (hasSearch) {
    if (!validDates) error = "Choose a check-in date from today onward and a later check-out date.";
    else if (!adults || !children) error = "Choose the number of adults and children for your stay.";
    else if (!roomIsValid) error = "Choose a room type from the list or select Any room.";
  }
  const validSearch = hasSearch && !error;

  const stay = validSearch ? { checkIn, checkOut, adults, children, room: room?.slug ?? "" } : null;
  const checkout = stay ? configuredCheckout(stay) : null;
  if (checkout && (query.step === undefined || query.step === "checkout")) redirect(checkout.href);

  const prefill: Partial<StaySelection> = {
    ...(query.checkIn !== undefined && { checkIn }),
    ...(query.checkOut !== undefined && { checkOut }),
    ...(query.adults !== undefined && { adults: adults || defaultStay.adults }),
    ...(query.children !== undefined && { children: children || defaultStay.children }),
    ...(query.room !== undefined && { room: room?.slug ?? "" }),
  };

  return (
    <div className="hotel-home">
      <HotelHeader page="booking" />
      <HotelMotion>
        <section className="hotel-reservation-hero" aria-labelledby="booking-title">
          <Image
            src={venuePhotography.stardomTerrace.src} alt="" fill preload sizes="100vw"
            className="object-cover object-[center_51%]"
          />
          <div className="hotel-reservation-shade absolute inset-0" />
          <div className="hotel-shell relative py-13 sm:py-17">
            <p className="hotel-eyebrow mb-4 text-[#f0d39d]" data-motion-enter="0">Dreams by DV8 · Surulere, Lagos</p>
            <h1 id="booking-title" className="hotel-display hotel-section-title" data-motion-enter="1">Book your stay</h1>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-[#f6eadd] sm:text-base" data-motion-enter="2">
              Choose your dates, party size, and preferred room.
            </p>
          </div>
        </section>

        <div id="stay-details" className="hotel-shell grid scroll-mt-8 items-start gap-7 py-10 md:grid-cols-[1.18fr_0.82fr] md:gap-9 md:py-15">
          <section className="hotel-panel min-w-0 border border-[#d9cdb8] bg-[#fffdf7] p-5 sm:p-8" aria-labelledby="stay-heading">
            <h2 id="stay-heading" className="hotel-display text-4xl tracking-tight">Stay details</h2>
            {error && (
              <p role="alert" className="mt-4 border-l-2 border-[#a14c36] bg-[#f8e9df] px-4 py-3 text-sm text-[#732d20]">
                {error}
              </p>
            )}
            <BookingSearch
              key={JSON.stringify(prefill)}
              reservation={{
                earliestDate: today,
                roomOptions,
                values: prefill,
              }}
            />
            <p className="mt-4 text-sm leading-relaxed text-[#595750]">
              Review your dates and guest count before continuing.
            </p>
          </section>

          <div className="contents md:grid md:gap-5">
            {stay && (
              <BookingReview
                stay={stay}
                roomName={room?.name}
                bookingHref={checkout ? stayReviewHref(stay, "checkout") : undefined}
                roomPreselected={checkout?.roomPreselected ?? false}
              />
            )}
            <GoodToKnow />
            {room && (
              <figure className="hotel-panel relative aspect-[2.15/1] overflow-hidden bg-sand">
                <Image src={room.photos[0].src} alt={room.photos[0].alt} fill
                  sizes="(min-width: 768px) 43vw, 92vw" className="object-cover object-[center_60%]" />
                <figcaption className="hotel-image-note">{room.name}</figcaption>
              </figure>
            )}
          </div>
        </div>
      </HotelMotion>
      <HotelFooter />
    </div>
  );
}
