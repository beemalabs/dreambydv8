import Link from "next/link";
import { allRooms, type Room } from "./rooms";

const factFields = [
  { key: "occupancy", label: "Guests" },
  { key: "beds", label: "Beds" },
  { key: "size", label: "Size" },
  { key: "feature", label: "Highlight" },
] as const;

export function RoomFacts({ room }: { room: Room }) {
  return (
    <dl className="my-4 divide-y divide-[#e5dbca] border-y border-[#e5dbca] text-sm">
      {factFields.map(({ key, label }) => (
        <div key={key} className="grid grid-cols-[4.2rem_minmax(0,1fr)] gap-2 py-2">
          <dt className="text-[#595750]">{label}</dt>
          <dd className={room[key] ? "font-medium" : "text-[#595750]"}>{room[key] ?? "Ask the hotel"}</dd>
        </div>
      ))}
    </dl>
  );
}

export function RoomComparison() {
  return (
    <details className="hotel-panel mb-7 border border-[#d9cdb8] bg-[#fffdf7]">
      <summary className="hotel-compare-summary">
        Compare room types <span aria-hidden="true" />
      </summary>
      <div className="overflow-x-auto px-4 pb-4 sm:px-5" tabIndex={0} role="region" aria-label="Scrollable room comparison">
        <table className="w-full min-w-[35rem] border-collapse text-left text-sm">
          <caption className="sr-only">Compare Dreams by DV8 room types</caption>
          <thead>
            <tr className="border-b border-[#d9cdb8] text-[#595750]">
              <th scope="col" className="py-2 pr-4">Room</th>
              {factFields.map(({ key, label }) => <th key={key} scope="col" className="px-3 py-2">{label}</th>)}
            </tr>
          </thead>
          <tbody>
            {allRooms.map((room) => (
              <tr key={room.slug} className="border-b border-[#e5dbca] last:border-0">
                <th scope="row" className="py-2.5 pr-4 font-medium">
                  <Link href={"/our-rooms/" + room.slug} className="text-[#61431e] underline underline-offset-4">
                    {room.name}
                  </Link>
                </th>
                {factFields.map(({ key }) => <td key={key} className="px-3 py-2.5">{room[key] ?? "Ask the hotel"}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
