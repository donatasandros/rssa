import { db } from "#/lib/db"
import { category, post, user } from "#/lib/db/schema"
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
      .select({
        id: post.id,
        title: post.title,
        slug: post.slug,
        createdAt: post.createdAt,
        author: {
          id: user.id,
          name: user.name,
          slug: user.slug,
          image: user.image,
        },
        category: {
          id: category.id,
          title: category.title,
          slug: category.slug,
        },
      })
      .from(post)
      .innerJoin(user, eq(post.authorId, user.id))
      .innerJoin(category, eq(post.categoryId, category.id))
      .where(
        selectedCategory ? eq(post.categoryId, selectedCategory.id) : undefined,
      )
      .orderBy(desc(post.createdAt))

    return {
      selectedCategory,
      posts,
    }
  })
