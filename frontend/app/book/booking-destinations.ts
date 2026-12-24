import type { StaySelection } from "../stay-selection";

const bookingFields = {
  checkIn: "BOOKING_ENGINE_CHECK_IN_PARAM",
  checkOut: "BOOKING_ENGINE_CHECK_OUT_PARAM",
  adults: "BOOKING_ENGINE_ADULTS_PARAM",
  children: "BOOKING_ENGINE_CHILDREN_PARAM",
} as const;

function getProviderRoomId(room: string) {
  const configuredIds = process.env.BOOKING_ENGINE_ROOM_IDS;
  if (!configuredIds) return;
  try {
    const ids = JSON.parse(configuredIds) as Record<string, unknown> | null;
    const id = ids?.[room];
    if (typeof id === "string" && id.trim()) return id.trim();
  } catch {
    // Leave room selection to the booking provider when the optional mapping is invalid.
  }
}

export function configuredCheckout(stay: StaySelection) {
  const configuredUrl = process.env.BOOKING_ENGINE_URL?.trim() ?? "";
  const url = URL.canParse(configuredUrl) ? new URL(configuredUrl) : null;
  if (!url || url.protocol !== "https:" || url.username || url.password) return null;

  for (const [field, envKey] of Object.entries(bookingFields)) {
    const parameter = process.env[envKey]?.trim();
    if (parameter) url.searchParams.set(parameter, stay[field as keyof typeof bookingFields]);
  }

  const roomParameter = process.env.BOOKING_ENGINE_ROOM_PARAM?.trim();
  const roomId = stay.room && roomParameter ? getProviderRoomId(stay.room) : undefined;
  if (roomParameter && roomId) url.searchParams.set(roomParameter, roomId);
  return { href: url.href, roomPreselected: Boolean(roomId) };
}

export function stayReviewHref(stay: StaySelection, step: "review" | "checkout") {
  return "/book?" + new URLSearchParams({ ...stay, step }).toString() + (step === "review" ? "#stay-details" : "");
}
