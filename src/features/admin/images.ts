import { createServerFn } from "@tanstack/react-start"
import { desc, eq } from "drizzle-orm"
import * as z from "zod"
import { requireAdminSession } from "#/features/auth/guards"
import { db } from "#/lib/db"
import { image } from "#/lib/db/schema"
import {
  deleteStorageObject,
  getStorageKeyFromPublicUrl,
  isStorageConfigured,
} from "#/lib/storage"

export const getAdminImages = createServerFn({ method: "GET" }).handler(
  async () => {
    await requireAdminSession()

    return db
      .select({
        id: image.id,
        url: image.url,
        createdAt: image.createdAt,
      })
      .from(image)
      .orderBy(desc(image.createdAt))
  },
)

export type AdminImage = Awaited<ReturnType<typeof getAdminImages>>[number]

export const deleteImage = createServerFn({ method: "POST" })
  .validator(z.object({ id: z.string() }))
  .handler(async ({ data }) => {
    await requireAdminSession()

    const existing = await db.query.image.findFirst({
      where: eq(image.id, data.id),
    })

    if (!existing) {
      throw new Error("Nuotrauka nerasta")
    }

    if (isStorageConfigured()) {
      const key = getStorageKeyFromPublicUrl(existing.url)
      if (key) {
        await deleteStorageObject(key)
      }
    }

    await db.delete(image).where(eq(image.id, data.id))

    return { ok: true }
  })
