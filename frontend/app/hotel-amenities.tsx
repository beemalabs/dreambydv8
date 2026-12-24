import Image from "next/image";
import Link from "next/link";
import { hotelAmenities } from "./amenities/amenities";

const wellness = hotelAmenities.filter(({ category }) => category === "wellness");
const guestServices = hotelAmenities.filter(({ category }) => category === "guest-service");

export function HotelAmenityCards() {
  return (
    <>
      <ul className="hotel-amenity-features" aria-label="Wellness facilities">
        {wellness.map(({ slug, title, description, image }, index) => (
          <li key={slug} data-motion-reveal={index} className="hotel-amenity-feature">
            <Link href={"/amenities/" + slug} className="hotel-amenity-feature-link">
              {image && (
                <Image
                  src={image.src}
                  alt=""
                  fill
                  sizes="(min-width: 1280px) 625px, (min-width: 768px) 45vw, 94vw"
                  className="object-cover"
                />
              )}
              <div className="hotel-amenity-shade absolute inset-0" />
              <div className="hotel-amenity-feature-copy">
                <h3 className="hotel-display">{title} <span aria-hidden="true">&#8594;</span></h3>
                <p>{description}</p>
              </div>
              <span className="hotel-image-note">Illustrative image</span>
            </Link>
          </li>
        ))}
      </ul>
      <ul className="hotel-amenity-services" aria-label="Guest services">
        {guestServices.map(({ slug, title, description }, index) => (
          <li key={slug} data-motion-reveal={index % 3} className="hotel-amenity-service">
            <Link href={"/amenities/" + slug}>
              <h3 className="hotel-display">{title} <span aria-hidden="true">&#8594;</span></h3>
              <p>{description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}

export function HotelAmenities() {
  return (
    <section id="amenities" className="hotel-amenities" aria-labelledby="amenities-title">
      <div className="hotel-shell hotel-section">
        <div data-motion-reveal="0" className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2 id="amenities-title" className="hotel-display hotel-section-title">Hotel amenities</h2>
          <Link href="/amenities" className="hotel-text-link">
            View all amenities <span aria-hidden="true">&#8594;</span>
          </Link>
        </div>
        <HotelAmenityCards />
      </div>
    </section>
  );
}
