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

export const EVENT_CATEGORIES = [
  "PCP (25 m.)",
  "Recoil (25 m.)",
  "22 lr (mažas kalibras, 50 m.)",
] as const

export type EventCategory = (typeof EVENT_CATEGORIES)[number]

export const eventInputSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, "Pavadinimas turi būti bent 3 simbolių")
    .max(191, "Pavadinimas negali būti ilgesnis nei 191 simbolis"),
  date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/, "Pasirinkite datą"),
  categories: z
    .array(z.enum(EVENT_CATEGORIES))
    .min(1, "Pasirinkite bent vieną kategoriją"),
  content: z.string().trim().min(1, "Turinys negali būti tuščias"),
})

export const updateEventSchema = eventInputSchema.extend({
  id: z.string(),
})

export const deleteEventSchema = z.object({ id: z.string() })
