import { auth } from "#/lib/auth"
import { db } from "#/lib/db"
import { category, comment, post, user } from "#/lib/db/schema"
import { env } from "#/lib/env"
import { createServerFn } from "@tanstack/react-start"
import { getRequestHeaders } from "@tanstack/react-start/server"
import { and, count, desc, eq, ne, sql } from "drizzle-orm"
import * as z from "zod"
import { profileAvatarSchema, profileNameSchema } from "./schemas"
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

    const session = await auth.api.getSession({ headers: getRequestHeaders() })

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
      isOwnProfile: session?.user.id === profile.id,
    }
  })

export const updateProfile = createServerFn({ method: "POST" })
  .validator(profileNameSchema)
  .handler(async ({ data }) => {
    const session = await auth.api.getSession({ headers: getRequestHeaders() })

    if (!session) {
      throw new Error("Unauthorized")
    }

    const existingName = await db.query.user.findFirst({
      where: and(
        ne(user.id, session.user.id),
        sql`lower(${user.name}) = lower(${data.name})`,
      ),
      columns: { id: true },
    })

    if (existingName) {
      throw new Error("Toks slapyvardis jau užimtas")
    }

    await db
      .update(user)
      .set({ name: data.name })
      .where(eq(user.id, session.user.id))

    return { ok: true }
  })

export const updateProfileAvatar = createServerFn({ method: "POST" })
  .validator(profileAvatarSchema)
  .handler(async ({ data }) => {
    const session = await auth.api.getSession({ headers: getRequestHeaders() })

    if (!session) {
      throw new Error("Unauthorized")
    }

    const publicUrl = env.S3_PUBLIC_URL.replace(/\/+$/, "")

    if (data.image && publicUrl && !data.image.startsWith(`${publicUrl}/`)) {
      throw new Error("Neteisinga nuotraukos nuoroda")
    }

    await db
      .update(user)
      .set({ image: data.image })
      .where(eq(user.id, session.user.id))

    return { ok: true }
  })
