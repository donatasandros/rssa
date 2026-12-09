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

const hasRichTextContent = (html: string) =>
  html
    .replace(/<[^>]*>/g, "")
    .replace(/&nbsp;/g, " ")
    .trim().length > 0

export const postFormSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Pavadinimas turi būti bent 3 simbolių")
    .max(200, "Pavadinimas per ilgas"),
  categoryId: z.string().min(1, "Pasirinkite kategoriją"),
  content: z
    .string()
    .max(100_000, "Temos turinys per ilgas")
    .refine(hasRichTextContent, "Temos turinys negali būti tuščias"),
})

export const updatePostSchema = postFormSchema
  .omit({ categoryId: true })
  .extend({ postId: z.string() })
