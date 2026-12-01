const formatter = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "2-digit",
  timeZone: "UTC",
})

export function formatDate(value: unknown): string {
  if (!value) return ""
  const date = value instanceof Date ? value : new Date(String(value))
  if (Number.isNaN(date.getTime())) return String(value)

  const parts = formatter.formatToParts(date)
  return ["year", "month", "day"]
    .map(type => parts.find(part => part.type === type)?.value ?? "")
    .join(" ")
}
