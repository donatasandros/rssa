import type { category, post } from "#/lib/db/schema"

export type Post = typeof post.$inferSelect

export type Category = typeof category.$inferSelect
