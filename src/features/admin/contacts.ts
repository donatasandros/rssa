import { createServerFn } from "@tanstack/react-start"
import { desc, eq } from "drizzle-orm"
import * as z from "zod"
import { db } from "#/lib/db"
import { contactMessage } from "#/lib/db/schema/contact"
import { requireAdminSession } from "#/features/auth/guards"

export const getAdminContacts = createServerFn({ method: "GET" }).handler(
  async () => {
    await requireAdminSession()

    return db
      .select()
      .from(contactMessage)
      .orderBy(desc(contactMessage.createdAt))
  },
)

export type AdminContact = Awaited<ReturnType<typeof getAdminContacts>>[number]

export const setContactRead = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.string(), read: z.boolean() }))
  .handler(async ({ data }) => {
    await requireAdminSession()

    const updated = await db
      .update(contactMessage)
      .set({ read: data.read })
      .where(eq(contactMessage.id, data.id))
      .returning({ id: contactMessage.id })

    if (!updated.length) {
      throw new Error("Kontaktas nerastas")
    }

    return { ok: true }
  })

export const deleteContact = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.string() }))
  .handler(async ({ data }) => {
    await requireAdminSession()

    const deleted = await db
      .delete(contactMessage)
      .where(eq(contactMessage.id, data.id))
      .returning({ id: contactMessage.id })

    if (!deleted.length) {
      throw new Error("Kontaktas nerastas")
    }

    return { ok: true }
  })
