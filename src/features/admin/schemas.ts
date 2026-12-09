import * as z from "zod"

export const categoryInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(2, "Pavadinimas turi būti bent 2 simbolių")
    .max(80, "Pavadinimas negali būti ilgesnis nei 80 simbolių"),
  description: z
    .string()
    .trim()
    .min(1, "Kategorijos aprašymas negali būti tuščias")
    .max(300, "Aprašymas negali būti ilgesnis nei 300 simbolių"),
})

export const updateCategorySchema = categoryInputSchema.extend({
  id: z.string(),
})

export const deleteCategorySchema = z.object({
  id: z.string(),
})
