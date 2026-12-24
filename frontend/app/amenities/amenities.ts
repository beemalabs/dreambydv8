type HotelAmenity = {
  slug: string;
  title: string;
  category: "wellness" | "guest-service";
  description: string;
  details: {
    heading: string;
    description: string;
    contactLabel: string;
  };
  image?: {
    src: string;
    alt: string;
  };
};

export const hotelAmenities: readonly HotelAmenity[] = [
  {
    slug: "fitness-centre",
    category: "wellness",
    title: "Fitness centre",
    description: "Keep up your workout routine while you’re in Lagos.",
    image: {
      src: "/hotel/amenities/fitness-centre.webp",
      alt: "Illustration of a hotel fitness centre",
    },
    details: {
      heading: "Plan a workout",
      description: "Ask the front desk about fitness centre hours and the equipment available, especially if you have a specific routine in mind.",
      contactLabel: "Ask about fitness centre access",
    },
  },
  {
    slug: "spa",
    category: "wellness",
    title: "Spa",
    description: "Unwind with a massage. Ask the hotel about appointments.",
    image: {
      src: "/hotel/amenities/spa.webp",
      alt: "Illustration of a hotel spa treatment room",
    },
    details: {
      heading: "Arrange a treatment",
      description: "Contact the hotel to ask which treatments are available and arrange a time that fits your stay.",
      contactLabel: "Ask about spa appointments",
    },
  },
  {
    slug: "room-service",
    category: "guest-service",
    title: "Room service",
    description: "Order food and drinks to your room, day or night.",
    details: {
      heading: "Order to your room",
      description: "Ask the front desk for the current room service menu and how to place an order. Mention any dietary requirements when ordering.",
      contactLabel: "Ask about room service",
    },
  },
  {
    slug: "parking",
    category: "guest-service",
    title: "Parking",
    description: "Park at the hotel if you’re arriving by car.",
    details: {
      heading: "Arriving by car",
      description: "The hotel is at 30 Adelabu Street, Surulere, Lagos. Contact the front desk before arrival for parking directions and availability.",
      contactLabel: "Ask about parking",
    },
  },
  {
    slug: "front-desk",
    category: "guest-service",
    title: "Front desk",
    description: "Get help with check-in, local directions, or special requests.",
    details: {
      heading: "Get help with your stay",
      description: "Contact the front desk if your arrival plans change or you have a special request. During your stay, ask the team for local directions or help getting around Surulere.",
      contactLabel: "Call the front desk",
    },
  },
  {
    slug: "housekeeping",
    category: "guest-service",
    title: "Housekeeping",
    description: "Room cleaning and fresh linens during your stay.",
    details: {
      heading: "Make a housekeeping request",
      description: "Contact the front desk if you’d like fresh linens or want to ask about a convenient time for room cleaning.",
      contactLabel: "Contact the front desk",
    },
  },
  {
    slug: "vip-rooms",
    category: "guest-service",
    title: "VIP rooms",
    description: "Ask the front desk about VIP room options and availability.",
    details: {
      heading: "Discuss your room preferences",
      description: "Share your travel dates, the number of guests, and any room preferences so the hotel can tell you which options are available for your stay.",
      contactLabel: "Enquire about VIP rooms",
    },
  },
  {
    slug: "24-hour-power",
    category: "guest-service",
    title: "24-hour power",
    description: "Charge your devices and use your room’s amenities around the clock.",
    details: {
      heading: "Power during your stay",
      description: "If you’re bringing work equipment or a device with a specific plug or voltage requirement, check with the hotel before you travel.",
      contactLabel: "Ask the hotel about power",
    },
  },
];
