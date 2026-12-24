"use client";

import { useSyncExternalStore } from "react";
import { allRooms } from "./rooms";
import { parseGuestCount, parseStayDate, type StaySelection } from "./stay-selection";

const storageKey = "dreams-by-dv8:stay";
const subscribers = new Set<() => void>();
let draft: Partial<StaySelection> = {};
let hydrated = false;

function getDraft() {
  if (hydrated) return draft;
  hydrated = true;

  try {
    const saved: unknown = JSON.parse(window.sessionStorage.getItem(storageKey) ?? "null");
    if (!saved || typeof saved !== "object") {
      draft = {};
    } else {
      const values = saved as Partial<StaySelection>;
      const checkIn = parseStayDate(values.checkIn);
      const checkOut = parseStayDate(values.checkOut);
      const adults = parseGuestCount(values.adults, /^[1-4]$/);
      const children = parseGuestCount(values.children, /^[0-3]$/);
      const room = allRooms.find(({ slug }) => slug === values.room)?.slug;
      draft = {
        ...(checkIn && { checkIn }),
        ...(checkOut && { checkOut }),
        ...(adults && { adults }),
        ...(children && { children }),
        ...(room && { room }),
      };
    }
  } catch {
    // The draft can still follow client-side navigation when storage is unavailable.
  }

  return draft;
}

function reloadOnRestore(event: PageTransitionEvent) {
  if (!event.persisted) return;
  hydrated = false;
  getDraft();
  for (const notify of subscribers) notify();
}

function subscribe(notify: () => void) {
  if (subscribers.size === 0) window.addEventListener("pageshow", reloadOnRestore);
  subscribers.add(notify);
  return () => {
    subscribers.delete(notify);
    if (subscribers.size === 0) window.removeEventListener("pageshow", reloadOnRestore);
  };
}

export function useStayDraft() {
  return useSyncExternalStore(subscribe, getDraft, () => null);
}

export function updateStayDraft(update: Partial<StaySelection>) {
  const current = getDraft();
  const keys = Object.keys(update) as (keyof StaySelection)[];
  if (keys.every((key) => current[key] === update[key])) return;

  draft = { ...current, ...update };
  try {
    window.sessionStorage.setItem(storageKey, JSON.stringify(draft));
  } catch {
    // Keep the in-memory copy for the current page session.
  }
  for (const notify of subscribers) notify();
}
