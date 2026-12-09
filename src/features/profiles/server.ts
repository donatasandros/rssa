import { db } from "#/lib/db"
import { category, comment, post, user } from "#/lib/db/schema"
import { createServerFn } from "@tanstack/react-start"
import { count, desc, eq } from "drizzle-orm"
import * as z from "zod"
import type { UserProfile } from "./types"

export const getUserProfile = createServerFn({ method: "GET" })
  .validator(z.object({ slug: z.string() }))
  .handler(async ({ data }): Promise<UserProfile | null> => {
    const profile = await db.query.user.findFirst({
      where: eq(user.slug, data.slug),
      columns: {
        id: true,
        name: true,
        slug: true,
        image: true,
        role: true,
        createdAt: true,
      },
    })

    if (!profile) {
      return null
    }

    const [posts, postCountRows, commentCountRows] = await Promise.all([
      db
        .select({
          id: post.id,
          title: post.title,
          slug: post.slug,
          createdAt: post.createdAt,
          category: {
            id: category.id,
            title: category.title,
            slug: category.slug,
          },
        })
        .from(post)
        .innerJoin(category, eq(post.categoryId, category.id))
        .where(eq(post.authorId, profile.id))
        .orderBy(desc(post.createdAt)),
      db
        .select({ count: count() })
        .from(post)
        .where(eq(post.authorId, profile.id)),
      db
        .select({ count: count() })
        .from(comment)
        .where(eq(comment.authorId, profile.id)),
    ])

    return {
      user: profile,
      posts,
      postCount: Number(postCountRows[0].count),
      commentCount: Number(commentCountRows[0].count),
    }
  })
