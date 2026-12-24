"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { BookingDateField } from "./booking-date-field";
import { updateStayDraft, useStayDraft } from "./stay-draft";
import { dayAfter, defaultStay, hotelToday, type StaySelection } from "./stay-selection";

type ReservationForm = {
  earliestDate: string;
  roomOptions: { value: string; label: string }[];
  values: Partial<StaySelection>;
};

export function BookingSearch({ reservation }: { reservation?: ReservationForm }) {
  const submitting = useRef(false);
  const [pending, setPending] = useState(false);
  const [edits, setEdits] = useState<Partial<StaySelection>>({});
  const saved = useStayDraft();
  const prefill = reservation?.values;
  const earliestDate = reservation?.earliestDate ?? (saved ? hotelToday() : undefined);
  const savedArrival = saved?.checkIn && (!earliestDate || saved.checkIn >= earliestDate) ? saved.checkIn : "";
  const checkIn = edits.checkIn ?? prefill?.checkIn ?? savedArrival;
  const departureMinimum = dayAfter(earliestDate && earliestDate > checkIn ? earliestDate : checkIn);
  const savedDeparture = saved?.checkOut && (!departureMinimum || saved.checkOut >= departureMinimum) ? saved.checkOut : "";
  const stay: StaySelection = {
    ...defaultStay, ...saved, ...prefill, ...edits,
    checkIn,
    checkOut: edits.checkOut ?? prefill?.checkOut ?? savedDeparture,
  };

  useEffect(() => {
    if (prefill) updateStayDraft(prefill);
  }, [prefill]);

  useEffect(() => {
    function resetOnRestore(event: PageTransitionEvent) {
      if (!event.persisted) return;
      submitting.current = false;
      setPending(false);
      setEdits({});
    }

    window.addEventListener("pageshow", resetOnRestore);
    return () => window.removeEventListener("pageshow", resetOnRestore);
  }, []);

  function editStay(update: Partial<StaySelection>) {
    setEdits((previous) => ({ ...previous, ...update }));
    updateStayDraft(update);
  }

  function changeArrival(checkIn: string) {
    const changes: Partial<StaySelection> = { checkIn };
    if (checkIn && stay.checkOut && stay.checkOut <= checkIn) changes.checkOut = "";
    editStay(changes);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    if (event.defaultPrevented) return;
    if (submitting.current) {
      event.preventDefault();
      return;
    }
    submitting.current = true;
    updateStayDraft(stay);
    setPending(true);
  }

  return (
    <form
      action="/book#stay-details"
      method="get"
      onSubmit={handleSubmit}
      className={reservation ? "hotel-booking hotel-booking-reservation" : "hotel-booking"}
      aria-label="Search for a stay"
    >
      <input type="hidden" name="step" value="review" />
      <BookingDateField
        id={reservation ? "booking-check-in" : undefined}
        name="checkIn"
        label="Check in"
        value={stay.checkIn}
        min={earliestDate}
        onValueChange={changeArrival}
      />
      <BookingDateField
        name="checkOut"
        label="Check out"
        value={stay.checkOut}
        min={departureMinimum}
        onValueChange={(checkOut) => editStay({ checkOut })}
      />
      <label>
        <span>Adults</span>
        <select id={reservation ? "booking-adults" : undefined} name="adults" value={stay.adults} onChange={(event) => editStay({ adults: event.target.value })}>
          <option value="1">1 adult</option>
          <option value="2">2 adults</option>
          <option value="3">3 adults</option>
          <option value="4">4 adults</option>
        </select>
      </label>
      <label>
        <span>Children</span>
        <select name="children" value={stay.children} onChange={(event) => editStay({ children: event.target.value })}>
          <option value="0">No children</option>
          <option value="1">1 child</option>
          <option value="2">2 children</option>
          <option value="3">3 children</option>
        </select>
      </label>
      {reservation ? (
        <label className="hotel-booking-room">
          <span>Room preference</span>
          <select id="booking-room" name="room" value={stay.room} onChange={(event) => editStay({ room: event.target.value })}>
            <option value="">Any room</option>
            {reservation.roomOptions.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </label>
      ) : <input type="hidden" name="room" value={stay.room} />}
      <button
        className="hotel-button hotel-booking-submit"
        type="submit"
        aria-disabled={pending || undefined}
        aria-label="Review stay"
      >
        <span className="hotel-booking-idle">
          Review stay <span aria-hidden="true">&#8594;</span>
        </span>
        {pending && (
          <span className="hotel-booking-pending">
            <span className="hotel-booking-spinner" /> Preparing&hellip;
          </span>
        )}
      </button>
      <p role="status" className="sr-only">{pending ? "Preparing your stay" : ""}</p>
    </form>
  );
}
