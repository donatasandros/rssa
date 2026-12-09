import { createServerFn } from "@tanstack/react-start"
import { asc, eq } from "drizzle-orm"
import * as z from "zod"

import { db } from "#/lib/db"
import { event, participant } from "#/lib/db/schema"
import { requireAdminSession } from "#/features/auth/guards"

export const getEventParticipants = createServerFn({ method: "GET" })
  .validator(z.object({ eventId: z.string() }))
  .handler(async ({ data }) => {
    await requireAdminSession()

    const eventRow = await db.query.event.findFirst({
      where: eq(event.id, data.eventId),
    })

    if (!eventRow) {
      return null
    }

    const participants = await db
      .select({
        id: participant.id,
        forename: participant.forename,
        surname: participant.surname,
        gun: participant.gun,
        optics: participant.optics,
        categories: participant.categories,
        createdAt: participant.createdAt,
      })
      .from(participant)
      .where(eq(participant.eventId, data.eventId))
      .orderBy(asc(participant.surname), asc(participant.forename))

    return {
      event: eventRow,
      participants,
    }
  })
