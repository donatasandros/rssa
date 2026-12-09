import type { category, post, user } from "#/lib/db/schema"

export type ProfileUser = Pick<
  typeof user.$inferSelect,
  "id" | "name" | "slug" | "image" | "role" | "createdAt"
>

export type ProfilePost = Pick<
  typeof post.$inferSelect,
  "id" | "title" | "slug" | "createdAt"
> & {
  category: Pick<typeof category.$inferSelect, "id" | "title" | "slug">
}

export type UserProfile = {
  user: ProfileUser
  posts: ProfilePost[]
  postCount: number
  commentCount: number
  isOwnProfile: boolean
}
