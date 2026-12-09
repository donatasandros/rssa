import { formatDistanceToNow } from "date-fns"
import { lt } from "date-fns/locale"

export function relativeDate(value: Date | string) {
  return formatDistanceToNow(new Date(value), {
    addSuffix: true,
    locale: lt,
  })
}
