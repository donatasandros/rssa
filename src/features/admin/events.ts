import { createServerFn } from "@tanstack/react-start"
import { asc, count, eq } from "drizzle-orm"
import * as z from "zod"
import { db } from "#/lib/db"
import { event, participant } from "#/lib/db/schema/event"
import { sanitizeRichText } from "#/lib/sanitize"
import { slugifyText } from "#/lib/slug"
import { requireAdminSession } from "#/features/auth/guards"
import {
  deleteEventSchema,
  eventInputSchema,
  updateEventSchema,
} from "./schemas"
import type { EventCategory } from "./schemas"

async function uniqueEventSlug(title: string) {
  const base = slugifyText(title)
  let slug = base
  let suffix = 2

  while (await db.query.event.findFirst({ where: eq(event.slug, slug) })) {
    slug = `${base}-${suffix}`
    suffix += 1
  }

  return slug
}

export const getAdminEvents = createServerFn({ method: "GET" }).handler(
  async () => {
    await requireAdminSession()

    const rows = await db
      .select({
        id: event.id,
        title: event.title,
        slug: event.slug,
        date: event.date,
        categories: event.categories,
        createdAt: event.createdAt,
        updatedAt: event.updatedAt,
        participantCount: count(participant.id),
      })
      .from(event)
      .leftJoin(participant, eq(participant.eventId, event.id))
      .groupBy(event.id)
      .orderBy(asc(event.date))

    return rows.map((row) => ({
      ...row,
      participantCount: Number(row.participantCount),
    }))
  },
)

export type AdminEvent = Awaited<ReturnType<typeof getAdminEvents>>[number]

export const createEvent = createServerFn({ method: "POST" })
  .validator(eventInputSchema)
  .handler(async ({ data }) => {
    await requireAdminSession()

    const slug = await uniqueEventSlug(data.title)

    const [created] = await db
      .insert(event)
      .values({
        title: data.title,
        slug,
        content: sanitizeRichText(data.content),
        categories: data.categories,
        date: new Date(`${data.date}T00:00:00.000Z`),
      })
      .returning()

    return created
  })

export const getEventForEdit = createServerFn({ method: "GET" })
  .validator(z.object({ id: z.string() }))
  .handler(async ({ data }) => {
    await requireAdminSession()

    const existing = await db.query.event.findFirst({
      where: eq(event.id, data.id),
    })

    if (!existing) {
      return null
    }

    return {
      id: existing.id,
      title: existing.title,
      date: existing.date.toISOString().slice(0, 10),
      categories: existing.categories as EventCategory[],
      content: existing.content,
    }
  })

export const updateEvent = createServerFn({ method: "POST" })
  .validator(updateEventSchema)
  .handler(async ({ data }) => {
    await requireAdminSession()

    const existing = await db.query.event.findFirst({
      where: eq(event.id, data.id),
    })

    if (!existing) {
      throw new Error("Varžybos nerastos")
    }

    const [updated] = await db
      .update(event)
      .set({
        title: data.title,
        content: sanitizeRichText(data.content),
        categories: data.categories,
        date: new Date(`${data.date}T00:00:00.000Z`),
        updatedAt: new Date(),
      })
      .where(eq(event.id, data.id))
      .returning()

    return updated
  })

export const deleteEvent = createServerFn({ method: "POST" })
  .validator(deleteEventSchema)
  .handler(async ({ data }) => {
    await requireAdminSession()

    const existing = await db.query.event.findFirst({
      where: eq(event.id, data.id),
    })

    if (!existing) {
      throw new Error("Varžybos nerastos")
    }

    await db.delete(event).where(eq(event.id, data.id))

    return { ok: true }
  })

export const getEventBySlug = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string() }))
  .handler(async ({ data }) => {
    const row = (
      await db
        .select({
          id: event.id,
          title: event.title,
          slug: event.slug,
          content: event.content,
          categories: event.categories,
          date: event.date,
          createdAt: event.createdAt,
          updatedAt: event.updatedAt,
          participantCount: count(participant.id),
        })
        .from(event)
        .leftJoin(participant, eq(participant.eventId, event.id))
        .where(eq(event.slug, data.slug))
        .groupBy(event.id)
        .limit(1)
    ).at(0)

    if (!row) {
      return null
    }

    return {
      ...row,
      content: sanitizeRichText(row.content),
      participantCount: Number(row.participantCount),
    }
  })
