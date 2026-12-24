"use client";

import Link from "next/link";
import type { ReactNode } from "react";
import { allRooms } from "./rooms";
import { updateStayDraft, useStayDraft } from "./stay-draft";
import { defaultStay, formatStayDates, formatStayGuests, hotelToday, parseStayDate } from "./stay-selection";

export function RoomBookingLink({
  room, children, className, label, motion,
}: {
  room: string;
  children: ReactNode;
  className: string;
  label?: string;
  motion?: string;
}) {
  return (
    <Link
      href={"/book?room=" + room}
      prefetch={false}
      className={className}
      aria-label={label}
      data-motion-enter={motion}
      onNavigate={() => updateStayDraft({ room })}
    >
      {children}
    </Link>
  );
}

export function StaySummary() {
  const saved = useStayDraft();
  if (!saved) return null;

  const today = hotelToday();
  const arrival = parseStayDate(saved.checkIn);
  const departure = parseStayDate(saved.checkOut);
  const checkIn = arrival >= today ? arrival : "";
  const checkOut = departure > (checkIn || today) ? departure : "";
  const room = allRooms.find(({ slug }) => slug === saved.room);
  if (!checkIn && !checkOut && !saved.adults && !saved.children && !room) return null;

  const dates = checkIn && checkOut
    ? formatStayDates(checkIn, checkOut)
    : checkIn ? "Check in " + formatStayDates(checkIn, checkIn)
      : checkOut ? "Check out " + formatStayDates(checkOut, checkOut) : null;
  const party = formatStayGuests(saved.adults ?? defaultStay.adults, saved.children ?? defaultStay.children);

  return (
    <aside aria-label="Your stay" className="hotel-panel mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border border-[#d9cdb8] bg-[#fffdf7] px-4 py-3 sm:px-5">
      <div>
        <p className="text-sm font-semibold">Your stay</p>
        <p className="mt-1 text-sm leading-relaxed text-[#595750]">{[dates, party, room?.name].filter(Boolean).join(" · ")}</p>
      </div>
      <Link href="/book#stay-details" prefetch={false} className="hotel-text-link">
        Edit stay <span aria-hidden="true">&#8594;</span>
      </Link>
    </aside>
  );
}
