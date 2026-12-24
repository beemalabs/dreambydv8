export type RoomPhoto = {
  src: string;
  alt: string;
  label: string;
  fit?: "contain";
};

export type RoomPhotos = readonly [RoomPhoto, ...RoomPhoto[]];

export const roomPhotography = {
  "dreams-room": [
    { src: "/hotel/photography/dreams-room/view-2.webp", label: "Room overview", alt: "Dreams Room bed and purple accent lighting" },
    { src: "/hotel/photography/dreams-room/view-1.webp", label: "Bed and window", alt: "Dreams Room bed beside a shaded window" },
  ],
  "queen-city-view": [
    { src: "/hotel/photography/queen-city-view/view-2.webp", label: "Bed and view", alt: "Queen City View bed beside windows looking out over the city" },
    { src: "/hotel/photography/queen-city-view/view-1.webp", label: "Desk and windows", alt: "Queen City View desk beside the bed and balcony windows" },
    { src: "/hotel/photography/queen-city-view/view-3.webp", label: "Bed detail", alt: "Queen City View bed viewed from the foot of the bed" },
  ],
  "queen-city-view-ii": [
    { src: "/hotel/photography/queen-city-view-ii/view-1.webp", label: "Room overview", alt: "Queen City View II bed and desk beside the balcony windows" },
  ],
  "king-city-view": [
    { src: "/hotel/photography/king-city-view/view-3.webp", label: "Seating and bed", alt: "King City View seating area and bed with warm lighting" },
    { src: "/hotel/photography/king-city-view/view-2.webp", label: "Headboard and bedside lamps", alt: "King City View bed centered between two bedside lamps" },
    { src: "/hotel/photography/king-city-view/view-4.webp", label: "Room overview", alt: "King City View room with bed and chairs near the window" },
    { src: "/hotel/photography/king-city-view/view-1.webp", label: "Bedside lighting", alt: "King City View bed and green under-bed lighting", fit: "contain" },
  ],
  "king-city-view-ii": [
    { src: "/hotel/photography/king-city-view-ii/view-2.webp", label: "Bed and windows", alt: "King City View II room with a bed and seating beside the window" },
    { src: "/hotel/photography/king-city-view-ii/view-1.webp", label: "Headboard detail", alt: "King City View II bed with pink accent lighting" },
  ],
  "executive-corporate": [
    { src: "/hotel/photography/executive-corporate/view-1.webp", label: "Room overview", alt: "Executive Corporate room with blue accent lighting around the bed" },
  ],
  "premium-suite": [
    { src: "/hotel/photography/premium-suite/view-1.webp", label: "Bedroom and lounge", alt: "Premium Suite bedroom beside the entrance to its lounge" },
    { src: "/hotel/photography/premium-suite/view-2.webp", label: "Suite lounge", alt: "Premium Suite lounge with seating and a wall-mounted television" },
  ],
  "premium-suite-ii": [
    { src: "/hotel/photography/premium-suite-ii/view-2.webp", label: "Living area", alt: "Premium Suite II living area with a sofa and desk by the window" },
    { src: "/hotel/photography/premium-suite-ii/view-1.webp", label: "Bedroom", alt: "Premium Suite II bedroom with violet accent lighting" },
  ],
} satisfies Record<string, RoomPhotos>;

export const venuePhotography = {
  stardomTerrace: { src: "/hotel/photography/venues/stardom-terrace.webp", alt: "Open-air seating and city views at Stardom Rooftop Lounge" },
  stardomEvening: { src: "/hotel/photography/venues/stardom-evening.webp", alt: "Stardom Rooftop Lounge lit with blue and green lights in the evening" },
  stardomSeating: { src: "/hotel/photography/venues/stardom-seating.webp", alt: "White lounge seating under the rooftop canopy at Stardom" },
  diningRoom: { src: "/hotel/photography/venues/dining-room.webp", alt: "Dining table beside the stairs at Dream Restaurant & Bar" },
  diningCocktails: { src: "/hotel/photography/venues/dining-cocktails.webp", alt: "A cocktail served at a table at Dream Restaurant & Bar" },
  diningEvening: { src: "/hotel/photography/venues/dining-evening.webp", alt: "Dining tables and plants under evening lighting at Dream Restaurant & Bar" },
};
