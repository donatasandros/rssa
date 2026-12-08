import { db } from "#/lib/db"
import { category, post } from "#/lib/db/schema"
import { createServerFn } from "@tanstack/react-start"
import { desc, eq } from "drizzle-orm"
import * as z from "zod"

export const getForumCategories = createServerFn({ method: "GET" }).handler(
  async () => {
    return db.select().from(category).orderBy(desc(category.title))
  },
)

export const getForumPosts = createServerFn({ method: "GET" })
  .validator(z.object({ categorySlug: z.string().nullable() }))
  .handler(async ({ data }) => {
    let selectedCategory = null
    if (data.categorySlug) {
      selectedCategory = await db.query.category.findFirst({
        where: eq(category.slug, data.categorySlug),
      })

      if (!selectedCategory) {
        return null
      }
    }

    const posts = await db
      .select()
      .from(post)
      .where(
        selectedCategory ? eq(post.categoryId, selectedCategory.id) : undefined,
      )
      .orderBy(desc(post.createdAt))

    return {
      selectedCategory,
      posts,
    }
  })
