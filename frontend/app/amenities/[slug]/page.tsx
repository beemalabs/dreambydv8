import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { HotelMotion } from "../../hotel-motion";
import { HotelFooter, HotelHeader, hotelPhoneHref } from "../../hotel-shell";
import { hotelAmenities } from "../amenities";

type AmenityPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return hotelAmenities.map(({ slug }) => ({ slug }));
}

async function getAmenity(params: AmenityPageProps["params"]) {
  const { slug } = await params;
  const amenity = hotelAmenities.find((entry) => entry.slug === slug);
  if (!amenity) notFound();
  return amenity;
}

export async function generateMetadata({ params }: AmenityPageProps): Promise<Metadata> {
  const { title, description } = await getAmenity(params);
  return { title, description };
}

export default async function AmenityPage({ params }: AmenityPageProps) {
  const { title, description, details, image } = await getAmenity(params);
  const contact = (
    <section aria-labelledby="amenity-details" className="hotel-panel border border-[#d9cdb8] bg-[#fffdf7] p-5 sm:p-8">
      <h2 id="amenity-details" className="hotel-display text-3xl tracking-tight sm:text-4xl">{details.heading}</h2>
      <p className="mt-4 max-w-lg leading-relaxed text-[#595750]">{details.description}</p>
      <a href={hotelPhoneHref} className="hotel-text-link mt-3">
        {details.contactLabel} <span aria-hidden="true">&#8594;</span>
      </a>
    </section>
  );

  return (
    <div className="hotel-home">
      <HotelHeader page="amenity" />
      <HotelMotion>
        <section className="border-b border-[#d9cdb8] bg-[#eee9dd]" aria-labelledby="amenity-title">
          <div className="hotel-shell hotel-feature py-10 md:py-16">
            <div>
              <Link href="/amenities" data-motion-enter="0" className="hotel-text-link mb-6">
                <span aria-hidden="true">&#8592;</span> All amenities
              </Link>
              <h1 id="amenity-title" data-motion-enter="1" className="hotel-display hotel-section-title">{title}</h1>
              <p data-motion-enter="2" className="mt-5 max-w-md leading-relaxed text-[#595750] sm:text-lg">{description}</p>
            </div>
            {image ? (
              <figure data-motion-enter="1" className="hotel-feature-image">
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  preload
                  sizes="(min-width: 1280px) 650px, (min-width: 768px) 53vw, 94vw"
                  className="object-cover"
                />
                <figcaption className="hotel-image-note">Illustrative image</figcaption>
              </figure>
            ) : contact}
          </div>
        </section>
        {image && (
          <div className="hotel-shell py-10 sm:py-14">
            <div className="max-w-2xl" data-motion-reveal="0">{contact}</div>
          </div>
        )}
      </HotelMotion>
      <HotelFooter />
    </div>
  );
}
