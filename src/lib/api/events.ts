import { apiRequest } from "./client";
import type {
  CreateEventInput,
  CreateEventResult,
  CreateResponseInput,
  CreateResponseResult,
  EventDetails,
  EventOption,
  EventResult,
  UserEventResponse,
  UpdateEventDescriptionInput,
  UpdateEventInput,
  UpdateEventResult,
  UpdateResponseInput,
} from "@/lib/types";

function asRecord(value: unknown) {
  return typeof value === "object" && value !== null ? (value as Record<string, unknown>) : {};
}

function asString(value: unknown, fallback = "") {
  return typeof value === "string" ? value : fallback;
}

function asNumber(value: unknown, fallback = 0) {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function asStringArray(value: unknown) {
  return Array.isArray(value) ? value.filter((item): item is string => typeof item === "string") : [];
}

function normalizeOption(input: unknown): EventOption {
  const record = asRecord(input);
  const startDateTime = asString(
    record.startDateTime ?? record.startsAt ?? record.startAt ?? record.dateTime ?? record.date,
  );

  return {
    id: asString(record.id ?? record.optionId ?? record.token),
    startDateTime,
    endDateTime: asString(record.endDateTime ?? record.endsAt ?? record.endAt, startDateTime),
  };
}

export async function createEvent(input: CreateEventInput): Promise<CreateEventResult> {
  const data = await apiRequest<Record<string, unknown>>("/events", {
    method: "POST",
    body: JSON.stringify(input),
  });

  return {
    eventToken: asString(data.eventToken ?? data.token ?? data.id),
  };
}

export async function getEvent(eventToken: string): Promise<EventDetails> {
  const data = await apiRequest<Record<string, unknown>>(`/events/${eventToken}`);
  const optionsSource = data.options ?? data.dateOptions ?? [];
  const options = Array.isArray(optionsSource) ? optionsSource.map(normalizeOption) : [];

  return {
    token: asString(data.eventToken ?? data.token, eventToken),
    name: asString(data.name ?? data.eventName, "Evento"),
    description: asString(data.description ?? data.eventDescription),
    options,
  };
}

export async function getUserResponse(eventToken: string, name: string): Promise<UserEventResponse> {
  const data = await apiRequest<Record<string, unknown>>(`/events/${eventToken}/user-response`, {
    query: { name },
  });

  return {
    exists: Boolean(data.exists ?? false),
    responseToken:
      typeof data.responseToken === "string"
        ? data.responseToken
        : typeof data.token === "string"
          ? data.token
          : null,
    selectedOptionIds: asStringArray(
      data.selectedOptionIds ?? data.optionIds ?? data.selectedOptions ?? data.options,
    ),
  };
}

export async function createResponse(input: CreateResponseInput): Promise<CreateResponseResult> {
  const data = await apiRequest<Record<string, unknown>>("/responses", {
    method: "POST",
    body: JSON.stringify(input),
  });

  return {
    responseToken: asString(data.responseToken ?? data.token ?? data.id),
  };
}

export async function updateResponse(responseToken: string, input: UpdateResponseInput) {
  await apiRequest(`/responses/${responseToken}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });
}

export async function getEventResults(eventToken: string): Promise<EventResult[]> {
  const data = await apiRequest<Record<string, unknown> | unknown[]>(`/events/${eventToken}/results`);
  const source = Array.isArray(data)
    ? data
    : Array.isArray(data.results)
      ? data.results
      : Array.isArray(data.options)
        ? data.options
        : [];

  return source
    .map((item) => {
      const record = asRecord(item);

      return {
        optionId: asString(record.optionId ?? record.id ?? record.token),
        votes: asNumber(record.votes ?? record.count ?? record.total),
        voterNames: asStringArray(
          record.voterNames ?? record.names ?? record.attendeeNames ?? record.participants,
        ),
      };
    })
    .sort((first, second) => second.votes - first.votes);
}

export async function deleteEventOption(eventToken: string, optionId: string) {
  await apiRequest(`/events/${eventToken}/options/${optionId}`, {
    method: "DELETE",
  });
}

export async function updateEvent(
  eventToken: string,
  input: UpdateEventInput,
): Promise<UpdateEventResult> {
  const data = await apiRequest<Record<string, unknown> | undefined>(`/events/${eventToken}`, {
    method: "PUT",
    body: JSON.stringify(input),
  });

  return {
    success: Boolean(data?.success ?? true),
  };
}

export async function updateEventDescription(
  eventToken: string,
  input: UpdateEventDescriptionInput,
): Promise<UpdateEventResult> {
  const data = await apiRequest<Record<string, unknown> | undefined>(
    `/events/${eventToken}/description`,
    {
      method: "PUT",
      body: JSON.stringify(input),
    },
  );

  return {
    success: Boolean(data?.success ?? true),
  };
}