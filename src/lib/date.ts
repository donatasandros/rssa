import { format, formatDistanceToNow } from "date-fns"
import { lt } from "date-fns/locale"

const vilniusDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Europe/Vilnius",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
})

export function getVilniusDateKey(value: Date | string) {
  return vilniusDateFormatter.format(new Date(value))
}

export function daysUntilDate(value: Date | string) {
  const today = getVilniusDateKey(new Date())
  const target = getVilniusDateKey(value)

  return Math.round((Date.parse(target) - Date.parse(today)) / 86_400_000)
}

export function relativeDate(value: Date | string) {
  return formatDistanceToNow(new Date(value), {
    addSuffix: true,
    locale: lt,
  })
}

export function formatDate(value: Date | string) {
  return format(new Date(value), "PPP", { locale: lt })
}

export function formatEventDate(value: Date | string) {
  return formatDate(value)
}
