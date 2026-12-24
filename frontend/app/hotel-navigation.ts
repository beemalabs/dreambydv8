import { hotelAmenities } from "./amenities/amenities";
import { allRooms } from "./rooms";

export type HotelPage = "home" | "rooms" | "booking" | "rooftop" | "dining" | "amenities" | "amenity";

export type HotelNavLink = {
  label: string;
  href: string;
  current?: boolean;
  submenu?: {
    overviewLabel: string;
    items: { label: string; href: string }[];
  };
};

const suites = allRooms.map(({ name, slug }) => ({ label: name, href: "/our-rooms/" + slug }));
const amenities = hotelAmenities.map(({ title, slug }) => ({ label: title, href: "/amenities/" + slug }));

export function hotelNavigation(page: HotelPage): HotelNavLink[] {
  return [
    {
      label: "Suites", href: "/our-rooms", current: page === "rooms",
      submenu: { overviewLabel: "All suites", items: suites },
    },
    {
      label: "Rooftop",
      href: page === "home" ? "#rooftop" : "/stardom-rooftop-lounge",
      current: page === "rooftop",
    },
    {
      label: "Dining",
      href: page === "home" ? "#dining" : "/restaurant-bar",
      current: page === "dining",
    },
    {
      label: "Amenities", href: "/amenities", current: page === "amenities" || page === "amenity",
      submenu: { overviewLabel: "All amenities", items: amenities },
    },
  ];
}
