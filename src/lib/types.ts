export type EventOption = {
  id: string;
  startDateTime: string;
  endDateTime: string;
};

export type EventDetails = {
  token: string;
  name: string;
  description?: string;
  options: EventOption[];
};

export type EventResult = {
  optionId: string;
  votes: number;
  voterNames: string[];
};

export type UserEventResponse = {
  exists: boolean;
  responseToken: string | null;
  selectedOptionIds: string[];
};

export type DateRangeOptionInput = {
  startDateTime: string;
  endDateTime: string;
};

export type CreateEventInput = {
  name: string;
  description?: string;
  options: DateRangeOptionInput[];
};

export type CreateEventResult = {
  eventToken: string;
};

export type CheckNameResult = {
  exists: boolean;
};

export type CreateResponseInput = {
  eventToken: string;
  name: string;
  selectedOptionIds: string[];
};

export type UpdateResponseInput = {
  selectedOptionIds: string[];
};

export type UpdateEventInput = {
  newOptions: DateRangeOptionInput[];
};

export type UpdateEventDescriptionInput = {
  description: string;
};

export type UpdateEventResult = {
  success: boolean;
};

export type CreateResponseResult = {
  responseToken: string;
};

export type StoredResponse = {
  responseToken: string;
  attendeeName: string;
  selectedOptionIds: string[];
};