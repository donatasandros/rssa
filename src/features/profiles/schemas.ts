import * as z from "zod"

export const profileNameSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "Slapyvardis turi būti bent 2 simbolių")
    .max(100, "Slapyvardis negali būti ilgesnis nei 100 simbolių"),
})

export const profileAvatarSchema = z.object({
  image: z.url().nullable(),
})
