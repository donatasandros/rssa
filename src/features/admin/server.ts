import { createServerFn } from "@tanstack/react-start"
import { count, desc, eq, sql } from "drizzle-orm"
import { db } from "#/lib/db"
import { user } from "#/lib/db/schema/auth"
import { contactMessage } from "#/lib/db/schema/contact"
import { category, comment, post } from "#/lib/db/schema/forum"
import { image } from "#/lib/db/schema/image"
import { requireAdminSession } from "#/features/auth/guards"

export const getAdminDashboard = createServerFn({ method: "GET" }).handler(
  async () => {
    await requireAdminSession()

    const [
      userRows,
      postRows,
      categoryRows,
      commentRows,
      imageRows,
      contactRows,
    ] = await Promise.all([
      db.select({ value: count() }).from(user),
      db.select({ value: count() }).from(post),
      db.select({ value: count() }).from(category),
      db.select({ value: count() }).from(comment),
      db.select({ value: count() }).from(image),
      db
        .select({
          total: count(),
          unread: sql<number>`count(*) filter (where ${contactMessage.read} = false)`,
        })
        .from(contactMessage),
    ])

    const [recentContacts, recentPosts] = await Promise.all([
      db
        .select({
          id: contactMessage.id,
          forename: contactMessage.forename,
          surname: contactMessage.surname,
          email: contactMessage.email,
          message: contactMessage.message,
          read: contactMessage.read,
          createdAt: contactMessage.createdAt,
        })
        .from(contactMessage)
        .orderBy(desc(contactMessage.createdAt))
        .limit(5),

      db
        .select({
          id: post.id,
          title: post.title,
          slug: post.slug,
          createdAt: post.createdAt,
          categorySlug: category.slug,
          categoryTitle: category.title,
          authorName: user.name,
        })
        .from(post)
        .innerJoin(user, eq(post.authorId, user.id))
        .innerJoin(category, eq(post.categoryId, category.id))
        .orderBy(desc(post.createdAt))
        .limit(5),
    ])

    return {
      stats: {
        users: Number(userRows[0]?.value ?? 0),
        posts: Number(postRows[0]?.value ?? 0),
        categories: Number(categoryRows[0]?.value ?? 0),
        comments: Number(commentRows[0]?.value ?? 0),
        images: Number(imageRows[0]?.value ?? 0),
        contacts: Number(contactRows[0]?.total ?? 0),
        unreadContacts: Number(contactRows[0]?.unread ?? 0),
      },
      recentContacts,
      recentPosts,
    }
  },
)
