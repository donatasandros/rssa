import { format, formatDistanceToNow } from "date-fns"
import { lt } from "date-fns/locale"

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
