export function formatPresentationDate(date: unknown) {
  return new Intl.DateTimeFormat("en-US", {
    day: "2-digit", month: "short", year: "numeric", timeZone: "UTC",
  }).format(new Date(String(date)))
}
