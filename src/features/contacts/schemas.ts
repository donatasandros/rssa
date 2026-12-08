import * as z from "zod"

export const contactMessageSchema = z.object({
  forename: z.string().min(1, "Prašome įrašyti savo vardą."),
  surname: z.string().min(1, "Prašome įrašyti savo pavardę."),
  email: z
    .email({
      error: "Prašome įrašyti tinkamą el. paštą.",
    })
    .min(1, "Prašome įrašyti savo el. paštą."),
  message: z.string().min(1, "Prašome įrašyti norimą žinutę."),
})
