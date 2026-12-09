import type { user, category, post } from "#/lib/db/schema"

export type Post = typeof post.$inferSelect

export type PostWithAuthorAndCategory = Pick<
  typeof post.$inferSelect,
  "id" | "title" | "slug" | "createdAt"
> & {
  isBookmarked: boolean
  canDelete: boolean
  author: Pick<typeof user.$inferSelect, "id" | "name" | "image" | "slug">
  category: Pick<typeof category.$inferSelect, "id" | "title" | "slug">
}

export type Category = typeof category.$inferSelect
