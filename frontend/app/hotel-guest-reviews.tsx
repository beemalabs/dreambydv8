const reviewSource = "https://www.expedia.com/Lagos-Hotels-DREAMS-BY-DV8.h99868669.Hotel-Information#reviews";

const reviews = [
  { quote: "The room had everything I needed, very clean, and extremely comfortable.", guest: "Meghan", date: "2026-01", month: "January 2026" },
  { quote: "The rooftop lounge was a good touch.", guest: "Oluwatobi", date: "2025-12", month: "December 2025" },
];

export function HotelGuestReviews() {
  return (
    <section aria-labelledby="guest-reviews-title" className="mt-12 border-t border-[#d9cdb8] pt-8 sm:mt-16 sm:pt-10">
      <div data-motion-reveal="0" className="mb-5 flex flex-wrap items-end justify-between gap-x-6 gap-y-2">
        <h2 id="guest-reviews-title" className="hotel-display text-4xl tracking-tight sm:text-5xl">What guests say</h2>
        <a href={reviewSource} className="hotel-text-link">
          Read verified reviews on Expedia <span aria-hidden="true">&#8594;</span>
        </a>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {reviews.map(({ quote, guest, date, month }, index) => (
          <figure key={guest} data-motion-reveal={index} className="hotel-panel flex flex-col justify-between gap-4 border border-[#d9cdb8] bg-[#fffdf7] p-5 sm:p-7">
            <blockquote className="hotel-display text-xl leading-relaxed sm:text-2xl">
              <p>&ldquo;{quote}&rdquo;</p>
            </blockquote>
            <figcaption className="text-sm text-[#595750]">
              <span className="font-semibold text-ink">{guest}</span> <span aria-hidden="true">·</span> <time dateTime={date}>{month}</time>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
