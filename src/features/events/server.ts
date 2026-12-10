import { createServerFn } from "@tanstack/react-start"
import { asc, gte } from "drizzle-orm"
import { db } from "#/lib/db"
import { event } from "#/lib/db/schema/event"
import { daysUntilDate, getVilniusDateKey } from "#/lib/date"
import { htmlToPlainText } from "#/lib/sanitize"

export const getUpcomingEvents = createServerFn({ method: "GET" }).handler(
  async () => {
    const todayKey = getVilniusDateKey(new Date())
    const today = new Date(`${todayKey}T00:00:00.000Z`)

    const events = await db
      .select({
        id: event.id,
        title: event.title,
        content: event.content,
        slug: event.slug,
        date: event.date,
        categories: event.categories,
      })
      .from(event)
      .where(gte(event.date, today))
      .orderBy(asc(event.date))
      .limit(3)

    return events.map(({ content, ...item }) => ({
      ...item,
      excerpt: htmlToPlainText(content).slice(0, 240),
      daysUntil: daysUntilDate(item.date),
    }))
  },
)
