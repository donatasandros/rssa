import * as z from "zod"

export const loginSchema = z.object({
  email: z
    .email({
      error: "Prašome įrašyti tinkamą el. paštą.",
    })
    .min(1, "Prašome įrašyti savo el. paštą."),
  password: z.string().min(1, "Prašome įrašyti savo slaptažodį."),
})

export const registerSchema = z
  .object({
    name: z.string().min(1, "Prašome įrašyti savo slapyvardį."),
    email: z
      .email({
        error: "Prašome įrašyti tinkamą el. paštą.",
      })
      .min(1, "Prašome įrašyti savo el. paštą."),
    password: z.string().min(1, "Prašome įrašyti norimą slaptažodį."),
    confirmPassword: z.string().min(1, "Prašome patvirtinti slaptažodį."),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Slaptažodžiai nesutampa.",
    path: ["confirmPassword"],
  })
