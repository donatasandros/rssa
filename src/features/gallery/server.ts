import { db } from "#/lib/db"
import { image } from "#/lib/db/schema"
import { createServerFn } from "@tanstack/react-start"
import { desc } from "drizzle-orm"

export const getGalleryImages = createServerFn({ method: "GET" }).handler(
  async () => {
    return db
      .select({
        id: image.id,
        url: image.url,
      })
      .from(image)
      .orderBy(desc(image.createdAt))
  },
)
