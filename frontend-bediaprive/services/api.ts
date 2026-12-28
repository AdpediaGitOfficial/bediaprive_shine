import { Experience } from "@/types";
import { date } from "zod";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "";

function assertApiBaseUrl() {
  if (!API_BASE_URL) {
    throw new Error("NEXT_PUBLIC_API_BASE_URL is not set in environment variables");
  }
}

/**
 * Fetches experience data by slug from the API
 * @param slug - The slug of the experience (e.g., "bedia-prive")
 * @returns Promise<Experience> - The experience data
 * @throws Error if the API call fails or returns invalid data
 */
export async function getExperienceBySlug(slug: string = "bedia-prive"): Promise<Experience> {
  assertApiBaseUrl();

  try {
    const response = await fetch(`${API_BASE_URL}/workshop/bySlug/${slug}`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      next: { revalidate: 60 }, // Cache stays fresh for 1 minute
    });

    if (!response.ok) {
      if (response.status === 404) {
        const err: any = new Error("NotFound");
        err.status = 404;
        throw err;
      }
      throw new Error(`Failed to fetch experience: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    if (!data || typeof data !== "object") {
      throw new Error("Invalid response format from API");
    }

    const maybeResult = (data as any).result ?? data;
    return maybeResult as Experience;
  } catch (error) {
    console.error("Error fetching experience:", error);
    throw error;
  }
}

type AvailabilityPayload = {
  slotId?: string;
  workshopId?: string;
  bookingDate: string; // YYYY-MM-DD
  guests?: number;
};

export type SlotAvailability = {
  slotId: string;
  available: boolean;
  remainingCapacity?: number;
};

function toISODateOnly(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function normalizeSlotAvailability(raw: any): SlotAvailability[] | null {
  const root = raw?.result ?? raw?.data ?? raw;

  // Pattern 1: { availableSlots: ["slotId1", ...] }
  const availableSlots: unknown = root?.availableSlots ?? root?.availableSlotIds;
  if (Array.isArray(availableSlots) && availableSlots.every((x) => typeof x === "string")) {
    return (availableSlots as string[]).map((slotId) => ({ slotId, available: true }));
  }

  // Pattern 2: { slots: [{ id/_id/slotId, available/isAvailable, remainingCapacity/capacityRemaining }] }
  const slots: unknown = root?.slots ?? root?.defaultSlots ?? root?.availability ?? root;
  if (Array.isArray(slots)) {
    const parsed: SlotAvailability[] = [];
    for (const s of slots) {
      const slotId = s?.slotId ?? s?._id ?? s?.id;
      if (typeof slotId !== "string") continue;

      const available =
        typeof s?.available === "boolean"
          ? s.available
          : typeof s?.isAvailable === "boolean"
            ? s.isAvailable
            : typeof s?.isBooked === "boolean"
              ? !s.isBooked
              : true;

      const remainingCapacity =
        typeof s?.remainingCapacity === "number"
          ? s.remainingCapacity
          : typeof s?.capacityRemaining === "number"
            ? s.capacityRemaining
            : typeof s?.availableCapacity === "number"
              ? s.availableCapacity
              : undefined;

      parsed.push({ slotId, available, remainingCapacity });
    }
    return parsed.length ? parsed : null;
  }

  return null;
}

/**
 * Client-safe availability check (no Next.js `next:{revalidate}` usage).
 * Sends both `slug` and `workshopId` to maximize compatibility with backend implementations.
 */
export async function getWorkshopAvailability(params: {
  slotId?: string;
  workshopId?: string;
  bookingDate: Date;
  guests?: number;
}): Promise<{ date: string; slots: SlotAvailability[] | null; raw: any }> {
  assertApiBaseUrl();

  const payload: AvailabilityPayload = {
    slotId: params.slotId,
    workshopId: params.workshopId,
    bookingDate: toISODateOnly(params.bookingDate),
    guests: params.guests,
  };

  const res = await fetch(`${API_BASE_URL}/workshop/availability`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
    body: JSON.stringify(payload),
  });

  const raw = await res.json().catch(() => null);
  if (!res.ok) {
    throw new Error(
      `Availability failed: ${res.status} ${res.statusText}${raw ? ` - ${JSON.stringify(raw)}` : ""}`
    );
  }

  return { date: payload.bookingDate, slots: normalizeSlotAvailability(raw), raw };
}

// ---------------------------------------------------------------------------
// Booking
// ---------------------------------------------------------------------------

export type BookingItem = {
  optionId: string;
  people: number;
};

export type WorkshopBooking = {
  workshopId: string;
  bookingDate: string;
  slotId: string;
  items: BookingItem[];
};

export type BookingCustomer = {
  firstName: string;
  lastName: string;
  address: string;
  phone: string;
  email: string;
};

export type BookingPayload = {
  workshops: WorkshopBooking[];
  customer: BookingCustomer;
};

/** The booking was refused for a reason worth showing to the customer. */
export class BookingRefusedError extends Error {}

/**
 * Sends a booking request to the API.
 *
 * The payload shape mirrors the object described in the backend documentation
 * (see frontend user request example). Replace `API_BASE_URL` with your own
 * environment variable.
 */
export async function createWorkshopBooking(
  payload: BookingPayload
): Promise<any> {
  assertApiBaseUrl();
  const res = await fetch(`${API_BASE_URL}/workshop/booking`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    cache: "no-store",
    body: JSON.stringify(payload),
  });

  const raw = await res.json().catch(() => null);
  // 400 = refused for a reason the customer can act on (room taken, time passed)
  if (res.status === 400 && typeof raw?.message === "string") {
    throw new BookingRefusedError(raw.message);
  }
  if (!res.ok) {
    throw new Error(
      `Booking failed: ${res.status} ${res.statusText}${
        raw ? ` - ${JSON.stringify(raw)}` : ""
      }`
    );
  }
  return raw;
}

export type OpeningHour = {
days: string;
openTime: string;
closeTime: string;
};
export async function getOpeningHours(): Promise<OpeningHour[]> {
  if (!API_BASE_URL) {
    console.warn("NEXT_PUBLIC_API_BASE_URL is not defined.");
    return [];
  }

  try {
    const res = await fetch(`${API_BASE_URL}/opening-hours/all`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
      },
      next: { revalidate: 60 },
    });

    if (!res.ok) {
      console.warn(`Opening hours warning: ${res.status} ${res.statusText}`);
      return []; // Return empty fallback array to prevent build failure
    }

    const raw = await res.json().catch(() => null);
    return raw?.result?.openingHours ?? [];
  } catch (error) {
    console.error("Failed to fetch opening hours:", error);
    return []; // Return empty fallback array if network/fetch fails
  }
}