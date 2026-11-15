// Intl formatters are relatively expensive to construct. Building them per
// render (once per table row) was measurable, so they are created once here.

const DATE_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
});

const PRICE_FORMATTER = new Intl.NumberFormat("en-MA", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const TIME_FORMATTER = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
});

export function formatDate(date: string | null) {
  if (!date) return "—";

  const parsedDate = new Date(`${date}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return DATE_FORMATTER.format(parsedDate);
}

export function formatPrice(price: number | null) {
  return PRICE_FORMATTER.format(price ?? 0);
}

export function formatDateMovement(date: string) {
  return DATE_FORMATTER.format(new Date(date));
}

export function formatTime(date: string) {
  return TIME_FORMATTER.format(new Date(date));
}
