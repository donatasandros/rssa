import * as z from "zod"

export const commentSchema = z.object({
  content: z
    .string()
    .min(1, "Komentaras negali būti tuščias")
    .max(5000, "Komentaras negali būti ilgesnis nei 5000 simbolių"),
})

export const createCommentSchema = commentSchema.extend({
  postId: z.string(),
})
