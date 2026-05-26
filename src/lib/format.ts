const weekdayFormatter = new Intl.DateTimeFormat("pt-BR", { weekday: "long" });
const dateFormatter = new Intl.DateTimeFormat("pt-BR", {
  day: "2-digit",
  month: "long",
});
const timeFormatter = new Intl.DateTimeFormat("pt-BR", {
  hour: "2-digit",
  minute: "2-digit",
});

function parseDate(value: string) {
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? new Date() : parsed;
}

export function formatDateOption(startDateTime: string, endDateTime?: string) {
  const startDate = parseDate(startDateTime);
  const endDate = endDateTime ? parseDate(endDateTime) : null;

  return {
    weekday: weekdayFormatter.format(startDate),
    dateLabel: dateFormatter.format(startDate),
    timeLabel: endDate
      ? `${timeFormatter.format(startDate)} - ${timeFormatter.format(endDate)}`
      : timeFormatter.format(startDate),
  };
}

export function toIsoFromLocalInput(value: string) {
  return new Date(value).toISOString();
}

export function toLocalInputValue(date: Date) {
  const local = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 16);
}

export function getWhatsAppShareUrl(eventUrl: string) {
  const text = `Vamos escolher a melhor data! Acesse: ${eventUrl}`;
  return `https://wa.me/?text=${encodeURIComponent(text)}`;
}