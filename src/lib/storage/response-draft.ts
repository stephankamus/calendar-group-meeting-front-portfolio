import type { StoredResponse } from "@/lib/types";

function getStorageKey(eventToken: string) {
  return `matchday-response:${eventToken}`;
}

export function loadStoredResponse(eventToken: string): StoredResponse | null {
  if (typeof window === "undefined") {
    return null;
  }

  const rawValue = window.localStorage.getItem(getStorageKey(eventToken));

  if (!rawValue) {
    return null;
  }

  try {
    const parsed = JSON.parse(rawValue) as Partial<StoredResponse>;

    if (
      typeof parsed.responseToken === "string" &&
      typeof parsed.attendeeName === "string" &&
      Array.isArray(parsed.selectedOptionIds)
    ) {
      return {
        responseToken: parsed.responseToken,
        attendeeName: parsed.attendeeName,
        selectedOptionIds: parsed.selectedOptionIds.filter((item): item is string => typeof item === "string"),
      };
    }
  } catch {
    window.localStorage.removeItem(getStorageKey(eventToken));
  }

  return null;
}

export function saveStoredResponse(eventToken: string, value: StoredResponse) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.setItem(getStorageKey(eventToken), JSON.stringify(value));
}

export function clearStoredResponse(eventToken: string) {
  if (typeof window === "undefined") {
    return;
  }

  window.localStorage.removeItem(getStorageKey(eventToken));
}