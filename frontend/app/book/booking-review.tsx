import Link from "next/link";
import { hotelDirectionsHref } from "../hotel-location";
import { hotelPhoneHref, hotelReservationEmail } from "../hotel-shell";
import { formatStayDates, formatStayGuests, parseStayDate, type StaySelection } from "../stay-selection";
import { stayReviewHref } from "./booking-destinations";

const dayInMilliseconds = 86_400_000;

function dateOneWeekLater(value: string) {
  const date = new Date(value);
  date.setUTCDate(date.getUTCDate() + 7);
  return parseStayDate(date.toISOString().slice(0, 10));
}

function reservationEmailHref(stay: StaySelection, roomName?: string) {
  const message = [
    "Hello Dreams by DV8,",
    "",
    "Please confirm availability and the total price for the following stay.",
    "",
    "Check-in " + stay.checkIn,
    "Check-out " + stay.checkOut,
    "Guests " + formatStayGuests(stay.adults, stay.children),
    "Room preference " + (roomName ?? "Any room"),
    "",
    "Thank you.",
  ].join("\r\n");

  return "mailto:" + hotelReservationEmail
    + "?subject=" + encodeURIComponent("Reservation enquiry")
    + "&body=" + encodeURIComponent(message);
}

export function BookingReview({
  stay, roomName, bookingHref, roomPreselected,
}: {
  stay: StaySelection;
  roomName?: string;
  bookingHref?: string;
  roomPreselected: boolean;
}) {
  const nights = (Date.parse(stay.checkOut) - Date.parse(stay.checkIn)) / dayInMilliseconds;
  const duration = nights + (nights === 1 ? " night" : " nights");
  const laterCheckIn = dateOneWeekLater(stay.checkIn);
  const laterCheckOut = dateOneWeekLater(stay.checkOut);
  const laterStay = laterCheckIn && laterCheckOut
    ? stayReviewHref({ ...stay, checkIn: laterCheckIn, checkOut: laterCheckOut }, "review")
    : null;

  const details = [
    { label: "Dates", value: formatStayDates(stay.checkIn, stay.checkOut) + " · " + duration, edit: "#booking-check-in" },
    { label: "Guests", value: formatStayGuests(stay.adults, stay.children), edit: "#booking-adults" },
    { label: "Room preference", value: roomName ?? "Any room", edit: "#booking-room" },
  ];

  return (
    <aside className="hotel-panel order-first min-w-0 border border-[#d9cdb8] bg-[#f2ede2] p-5 sm:p-7 md:order-none" aria-labelledby="reservation-aside">
      <h2 id="reservation-aside" className="hotel-display text-3xl tracking-tight">Your selected stay</h2>
      <dl className="mt-4 divide-y divide-[#d9cdb8] border-y border-[#d9cdb8] text-sm">
        {details.map(({ label, value, edit }) => (
          <div key={label} className="grid grid-cols-[minmax(0,1fr)_auto] gap-x-3 gap-y-1 py-3">
            <dt className="col-start-1 font-semibold text-[#634c2b]">{label}</dt>
            <dd className="col-start-1 row-start-2 leading-relaxed">{value}</dd>
            <dd className="col-start-2 row-span-2 row-start-1 self-center">
              <a href={edit} className="text-[#61431e] underline underline-offset-4">
                Edit<span className="sr-only"> {label.toLowerCase()}</span>
              </a>
            </dd>
          </div>
        ))}
      </dl>
      {bookingHref ? (
        <>
          <h3 className="mt-4 text-sm font-semibold">Price and booking terms</h3>
          <p className="mt-1 text-sm leading-relaxed text-[#595750]">
            Review live availability, the total price, and breakfast and cancellation terms at checkout.
            {roomName && !roomPreselected && " Select your preferred room there if it’s available."}
          </p>
          <a href={bookingHref} className="hotel-button mt-4 w-full">
            Continue to checkout <span aria-hidden="true">&#8594;</span>
          </a>
        </>
      ) : (
        <>
          <h3 className="mt-4 text-sm font-semibold">Request a reservation</h3>
          <p className="mt-1 text-sm leading-relaxed text-[#595750]">
            The hotel team can confirm availability and the total price for your stay.
          </p>
          <a href={reservationEmailHref(stay, roomName)} className="hotel-button mt-4 w-full">
            Email stay details <span aria-hidden="true">&#8594;</span>
          </a>
          <a href={hotelPhoneHref} className="hotel-text-link mt-2">Call the front desk</a>
        </>
      )}
      <section className="mt-5 border-t border-[#d9cdb8] pt-4" aria-labelledby="booking-alternatives">
        <h3 id="booking-alternatives" className="text-sm font-semibold">If your first choice is unavailable</h3>
        <div className="mt-1 flex flex-wrap gap-x-4">
          <Link href="/our-rooms#catalogue" className="hotel-text-link">Compare other rooms</Link>
          {laterStay && <Link href={laterStay} prefetch={false} className="hotel-text-link">Try one week later</Link>}
        </div>
      </section>
      <div className="mt-4 border-t border-[#d9cdb8] pt-4 text-sm leading-relaxed text-[#595750]">
        {bookingHref && <p>Keep the booking reference from your confirmation.</p>}
        <a href={hotelDirectionsHref} className="hotel-text-link">Get directions to the hotel</a>
      </div>
    </aside>
  );
}
