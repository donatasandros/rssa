import { auth } from "#/lib/auth"
import { db } from "#/lib/db"
import { bookmark, category, comment, post, user } from "#/lib/db/schema"
import { sanitizeRichText } from "#/lib/sanitize"
import { createServerFn } from "@tanstack/react-start"
import { getRequestHeaders } from "@tanstack/react-start/server"
import { and, asc, desc, eq } from "drizzle-orm"
import * as z from "zod"
import { createCommentSchema } from "./schemas"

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

    const session = await auth.api.getSession({ headers: getRequestHeaders() })

    const userId = session?.user.id
    const isAdmin = session?.user.role === "ADMIN"

    const bookmarkedIds = session
      ? new Set(
          (
            await db
              .select({ postId: bookmark.postId })
              .from(bookmark)
              .where(eq(bookmark.userId, session.user.id))
          ).map((row) => row.postId),
        )
      : new Set<string>()

    return {
      selectedCategory,
      canBookmark: Boolean(session),
      posts: posts.map((p) => ({
        ...p,
        isBookmarked: bookmarkedIds.has(p.id),
        canDelete: Boolean(userId) && (p.author.id === userId || isAdmin),
      })),
    }
  })

export const getForumPost = createServerFn({ method: "GET" })
  .validator(
    z.object({
      categorySlug: z.string(),
      postSlug: z.string(),
    }),
  )
  .handler(async ({ data }) => {
    const result = await db
      .select({
        id: post.id,
        title: post.title,
        slug: post.slug,
        content: post.content,
        createdAt: post.createdAt,
        updatedAt: post.updatedAt,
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
      .innerJoin(category, eq(post.categoryId, category.id))
      .innerJoin(user, eq(post.authorId, user.id))
      .where(
        and(eq(category.slug, data.categorySlug), eq(post.slug, data.postSlug)),
      )
      .limit(1)

    const existing = result.at(0)

    if (!existing) {
      return null
    }

    const session = await auth.api.getSession({ headers: getRequestHeaders() })
    const userId = session?.user.id
    const isAdmin = session?.user.role === "ADMIN"

    const bookmarked = userId
      ? await db.query.bookmark.findFirst({
          where: and(
            eq(bookmark.postId, existing.id),
            eq(bookmark.userId, userId),
          ),
        })
      : undefined

    return {
      ...existing,
      content: sanitizeRichText(existing.content),
      isBookmarked: Boolean(bookmarked),
      canBookmark: Boolean(session),
      canDelete: Boolean(userId) && (existing.author.id === userId || isAdmin),
    }
  })

export const getBookmarkedForumPosts = createServerFn({
  method: "GET",
}).handler(async () => {
  const session = await auth.api.getSession({ headers: getRequestHeaders() })

  if (!session) {
    return null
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
    .from(bookmark)
    .innerJoin(post, eq(bookmark.postId, post.id))
    .innerJoin(user, eq(post.authorId, user.id))
    .innerJoin(category, eq(post.categoryId, category.id))
    .where(eq(bookmark.userId, session.user.id))
    .orderBy(desc(post.createdAt))

  return {
    posts: posts.map((p) => ({
      ...p,
      isBookmarked: true,
      canDelete:
        p.author.id === session.user.id || session.user.role === "ADMIN",
    })),
  }
})

export const toggleBookmark = createServerFn({ method: "POST" })
  .validator(z.object({ postId: z.string() }))
  .handler(async ({ data }) => {
    const session = await auth.api.getSession({ headers: getRequestHeaders() })

    if (!session) {
      throw new Error("Unauthorized")
    }

    const existing = await db.query.bookmark.findFirst({
      where: and(
        eq(bookmark.postId, data.postId),
        eq(bookmark.userId, session.user.id),
      ),
    })

    if (existing) {
      await db.delete(bookmark).where(eq(bookmark.id, existing.id))

      return { bookmarked: false }
    }

    await db.insert(bookmark).values({
      postId: data.postId,
      userId: session.user.id,
    })

    return { bookmarked: true }
  })

export const deletePost = createServerFn({ method: "POST" })
  .validator(z.object({ postId: z.string() }))
  .handler(async ({ data }) => {
    const session = await auth.api.getSession({ headers: getRequestHeaders() })

    if (!session) {
      throw new Error("Unauthorized")
    }

    const existing = await db.query.post.findFirst({
      where: eq(post.id, data.postId),
    })

    if (!existing) {
      throw new Error("Tema nerasta")
    }

    const canDelete =
      existing.authorId === session.user.id || session.user.role === "ADMIN"

    if (!canDelete) {
      throw new Error("Neturite prieigos trinti šios temos")
    }

    await db.delete(post).where(eq(post.id, data.postId))

    return { ok: true }
  })

export const getPostComments = createServerFn({ method: "GET" })
  .validator(z.object({ postId: z.string() }))
  .handler(async ({ data }) => {
    const session = await auth.api.getSession({ headers: getRequestHeaders() })

    const userId = session?.user.id
    const isAdmin = session?.user.role === "ADMIN"

    const comments = await db
      .select({
        id: comment.id,
        content: comment.content,
        createdAt: comment.createdAt,
        author: {
          id: user.id,
          name: user.name,
          slug: user.slug,
          image: user.image,
        },
      })
      .from(comment)
      .innerJoin(user, eq(comment.authorId, user.id))
      .where(eq(comment.postId, data.postId))
      .orderBy(asc(comment.createdAt))

    return {
      canComment: Boolean(session),
      comments: comments.map((c) => ({
        ...c,
        canDelete: Boolean(userId) && (c.author.id === userId || isAdmin),
      })),
    }
  })

export const createComment = createServerFn({ method: "POST" })
  .validator(createCommentSchema)
  .handler(async ({ data }) => {
    const session = await auth.api.getSession({ headers: getRequestHeaders() })

    if (!session) {
      throw new Error("Unauthorized")
    }

    const existingPost = await db.query.post.findFirst({
      where: eq(post.id, data.postId),
    })

    if (!existingPost) {
      throw new Error("Tema nerasta")
    }

    await db.insert(comment).values({
      postId: data.postId,
      authorId: session.user.id,
      content: data.content,
    })

    return { ok: true }
  })

export const deleteComment = createServerFn({ method: "POST" })
  .validator(z.object({ commentId: z.string() }))
  .handler(async ({ data }) => {
    const session = await auth.api.getSession({ headers: getRequestHeaders() })

    if (!session) {
      throw new Error("Unauthorized")
    }

    const existing = await db.query.comment.findFirst({
      where: eq(comment.id, data.commentId),
    })

    if (!existing) {
      throw new Error("Komentaras nerastas")
    }

    const canDelete =
      existing.authorId === session.user.id || session.user.role === "ADMIN"

    if (!canDelete) {
      throw new Error("Neturite prieigos trinti šio komentaro")
    }

    await db.delete(comment).where(eq(comment.id, data.commentId))

    return { ok: true }
  })
