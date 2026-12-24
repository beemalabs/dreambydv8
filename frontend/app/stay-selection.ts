export type StaySelection = {
  checkIn: string;
  checkOut: string;
  adults: string;
  children: string;
  room: string;
};

export const defaultStay: StaySelection = { checkIn: "", checkOut: "", adults: "2", children: "0", room: "" };

const hotelDate = new Intl.DateTimeFormat("en-CA", { timeZone: "Africa/Lagos" });
const friendlyDate = new Intl.DateTimeFormat("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });

export function hotelToday() {
  return hotelDate.format(new Date());
}

export function parseStayDate(value: unknown) {
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return "";
  const date = new Date(value);
  return Number.isFinite(date.getTime()) && date.toISOString().slice(0, 10) === value ? value : "";
}

export function dayAfter(value: string) {
  if (!parseStayDate(value)) return undefined;
  const date = new Date(value);
  date.setUTCDate(date.getUTCDate() + 1);
  return parseStayDate(date.toISOString().slice(0, 10)) || undefined;
}

export function parseGuestCount(value: unknown, allowed: RegExp) {
  return typeof value === "string" && allowed.test(value) ? value : "";
}

export function formatStayDates(checkIn: string, checkOut: string) {
  return friendlyDate.formatRange(new Date(checkIn), new Date(checkOut));
}

export function formatStayGuests(adults: string, children: string) {
  const adultLabel = adults + (adults === "1" ? " adult" : " adults");
  if (children === "0") return adultLabel;
  return adultLabel + ", " + children + (children === "1" ? " child" : " children");
}
