import { createServerFn } from "@tanstack/react-start"
import { count, desc, eq } from "drizzle-orm"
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
      .orderBy(desc(event.date))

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
      registrationOpen: vilniusDateKey(new Date()) <= vilniusDateKey(row.date),
    }
  })

function vilniusDateKey(value: Date | string) {
  return new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/Vilnius",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date(value))
}

const registrationSchema = z.object({
  eventId: z.string(),
  forename: z
    .string()
    .trim()
    .min(2, "Įveskite vardą")
    .max(100, "Vardas per ilgas"),
  surname: z
    .string()
    .trim()
    .min(2, "Įveskite pavardę")
    .max(100, "Pavardė per ilga"),
  gun: z.string().trim().min(1, "Įveskite ginklą").max(191, "Per ilgas"),
  optics: z.string().trim().min(1, "Įveskite optiką").max(191, "Per ilga"),
  category: z.string().min(1, "Pasirinkite kategoriją"),
})

export const registerForEvent = createServerFn({ method: "POST" })
  .validator(registrationSchema)
  .handler(async ({ data }) => {
    const eventRow = await db.query.event.findFirst({
      where: eq(event.id, data.eventId),
    })

    if (!eventRow) {
      throw new Error("Varžybos nerastos")
    }

    if (vilniusDateKey(new Date()) > vilniusDateKey(eventRow.date)) {
      throw new Error("Registracija į šias varžybas jau uždaryta")
    }

    if (!eventRow.categories.includes(data.category)) {
      throw new Error("Pasirinkta kategorija negalima")
    }

    await db.insert(participant).values({
      eventId: eventRow.id,
      forename: data.forename,
      surname: data.surname,
      gun: data.gun,
      optics: data.optics,
      categories: [data.category],
    })

    return { ok: true }
  })
