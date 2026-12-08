import * as z from "zod"

export const loginSchema = z.object({
  email: z
    .email({
      error: "Prašome įrašyti tinkamą el. paštą.",
    })
    .min(1, "Prašome įrašyti savo el. paštą."),
  password: z.string().min(1, "Prašome įrašyti savo slaptažodį."),
})
