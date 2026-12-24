import { roomPhotography, type RoomPhotos } from "./hotel-photography";

export type Room = {
  slug: string;
  name: string;
  photos: RoomPhotos;
  description: string;
  size?: string;
  occupancy?: string;
  beds?: string;
  feature?: string;
};

export const featuredRooms = [
  {
    slug: "executive-corporate",
    name: "Executive Corporate",
    size: "27 m²",
    occupancy: "2 adults, 1 child",
    beds: "King or twin",
    photos: roomPhotography["executive-corporate"],
    description: "A room for business stays with a dedicated workstation.",
    feature: "Workstation",
  },
  {
    slug: "king-city-view-ii",
    name: "King City View II",
    size: "27 m²",
    occupancy: "2 adults, 1 child",
    beds: "King or twin",
    photos: roomPhotography["king-city-view-ii"],
    description: "A city-view room with a choice of king or twin beds.",
    feature: "City view",
  },
  {
    slug: "premium-suite",
    name: "Premium Suite",
    size: "42 m²",
    occupancy: "3 adults, 1 child",
    beds: "King or twin",
    photos: roomPhotography["premium-suite"],
    description: "A suite with a separate lounge for relaxing after a day in Lagos.",
    feature: "Separate lounge",
  },
] satisfies Room[];

const [executiveCorporate, kingCityViewII, premiumSuite] = featuredRooms;

export const allRooms: Room[] = [
  {
    slug: "dreams-room",
    name: "Dreams Room",
    photos: roomPhotography["dreams-room"],
    description: "A guest room for a short city break or an overnight stay in Surulere.",
  },
  {
    slug: "queen-city-view",
    name: "Queen City View",
    photos: roomPhotography["queen-city-view"],
    description: "A city-facing room with views across the surrounding Lagos neighbourhood.",
    feature: "City view",
  },
  {
    slug: "queen-city-view-ii",
    name: "Queen City View II",
    photos: roomPhotography["queen-city-view-ii"],
    description: "A second Queen City View option for guests who want to look out over the city.",
    feature: "City view",
  },
  {
    slug: "king-city-view",
    name: "King City View",
    photos: roomPhotography["king-city-view"],
    description: "A city-view room for a stay in the heart of Surulere.",
    feature: "City view",
  },
  kingCityViewII,
  executiveCorporate,
  premiumSuite,
  {
    slug: "premium-suite-ii",
    name: "Premium Suite II",
    photos: roomPhotography["premium-suite-ii"],
    description: "An additional suite option for a weekend in Lagos or a longer visit.",
  },
];

export const roomAmenities = ["Wi-Fi", "Smart TV", "Rainfall shower", "24-hour room service"];
