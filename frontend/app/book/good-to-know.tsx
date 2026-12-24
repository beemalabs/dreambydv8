import Link from "next/link";
import { hotelPhoneHref, hotelPhoneLabel, hotelReservationEmail } from "../hotel-shell";

export function GoodToKnow() {
  return (
    <aside className="hotel-panel min-w-0 border border-[#d9cdb8] bg-[#f2ede2] p-5 sm:p-7" aria-labelledby="good-to-know-title">
      <h2 id="good-to-know-title" className="hotel-display text-3xl tracking-tight">Good to know</h2>
      <dl className="mt-4 grid grid-cols-2 gap-3 rounded-[var(--hotel-control-radius)] bg-[#fffdf7] p-4">
        <div>
          <dt className="text-sm font-semibold text-[#634c2b]">Check-in</dt>
          <dd className="mt-1 text-sm">From <time dateTime="14:00">2:00 PM</time></dd>
        </div>
        <div>
          <dt className="text-sm font-semibold text-[#634c2b]">Check-out</dt>
          <dd className="mt-1 text-sm">By <time dateTime="12:00">12:00 noon</time></dd>
        </div>
      </dl>
      <dl className="mt-2 divide-y divide-[#d9cdb8] text-sm">
        <div className="py-3.5">
          <dt className="font-semibold">Parking</dt>
          <dd className="mt-1 leading-relaxed text-[#595750]">
            On-site parking is available. Contact the front desk before arrival to confirm a space.
          </dd>
        </div>
        <div className="py-3.5">
          <dt className="font-semibold">Breakfast</dt>
          <dd className="mt-1 leading-relaxed text-[#595750]">
            Available daily from <time dateTime="07:30">7:30 AM</time> to <time dateTime="10:00">10:00 AM</time>.
            Check your selected rate for breakfast inclusions.
          </dd>
        </div>
        <div className="py-3.5">
          <dt className="font-semibold">Front desk</dt>
          <dd className="mt-1 leading-relaxed text-[#595750]">Available 24/7 for arrival questions and special requests.</dd>
          <dd className="mt-2 flex flex-wrap gap-x-4 gap-y-2 [overflow-wrap:anywhere]">
            <a className="text-[#61431e] underline underline-offset-4" href={hotelPhoneHref}>{hotelPhoneLabel}</a>
            <a className="text-[#61431e] underline underline-offset-4" href={"mailto:" + hotelReservationEmail}>
              {hotelReservationEmail}
            </a>
          </dd>
        </div>
      </dl>
      <Link href="/our-rooms" className="hotel-text-link mt-1">
        Browse room types <span aria-hidden="true">&#8594;</span>
      </Link>
    </aside>
  );
}
