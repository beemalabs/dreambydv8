import type { Metadata } from "next";
import { HotelAmenityCards } from "../hotel-amenities";
import { HotelMotion } from "../hotel-motion";
import { HotelFooter, HotelHeader } from "../hotel-shell";

export const metadata: Metadata = {
  title: "Hotel amenities",
  description: "Explore the fitness centre, spa, room service, parking, and guest services at Dreams by DV8 in Surulere, Lagos.",
};

export default function AmenitiesPage() {
  return (
    <div className="hotel-home">
      <HotelHeader page="amenities" />
      <HotelMotion>
        <section className="hotel-amenities" aria-labelledby="amenities-title">
          <div className="hotel-shell hotel-section">
            <h1 id="amenities-title" data-motion-enter="0" className="hotel-display hotel-section-title">
              Hotel amenities
            </h1>
            <HotelAmenityCards />
          </div>
        </section>
      </HotelMotion>
      <HotelFooter />
    </div>
  );
}
