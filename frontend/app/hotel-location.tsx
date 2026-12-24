export const hotelAddress = "30 Adelabu Street, Surulere, Lagos, Nigeria";

const destination = "Dreams by Dv8 Hotel, " + hotelAddress;
const placeId = "ChIJpSuGeSKNOxARUg-mRI-Y_wY";

export const hotelDirectionsHref = "https://www.google.com/maps/dir/?" + new URLSearchParams({
  api: "1",
  destination,
  destination_place_id: placeId,
}).toString();

const mapEmbedHref = "https://www.google.com/maps?" + new URLSearchParams({
  q: destination,
  output: "embed",
}).toString();

export function HotelLocation() {
  return (
    <section id="find-us" className="hotel-shell hotel-section hotel-feature hotel-location scroll-mt-6" aria-labelledby="find-us-title">
      <div data-motion-reveal="0">
        <h2 id="find-us-title" className="hotel-display hotel-section-title">Find us in Surulere</h2>
        <address className="mt-5 max-w-sm text-base not-italic leading-relaxed text-[#595750] sm:text-lg">
          {hotelAddress}
        </address>
        <a href={hotelDirectionsHref} className="hotel-button mt-6">
          Get directions <span aria-hidden="true">&#8594;</span>
        </a>
      </div>
      <iframe
        className="hotel-panel block h-90 w-full border border-[#d9cdb8] bg-sand sm:h-110"
        title="Google Maps location of Dreams by DV8 Hotel"
        src={mapEmbedHref}
        loading="lazy"
        referrerPolicy="strict-origin-when-cross-origin"
        allowFullScreen
      />
    </section>
  );
}
