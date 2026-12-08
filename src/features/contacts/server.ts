import { createServerFn } from "@tanstack/react-start"
import { contactMessageSchema } from "./schemas"
import { db } from "#/lib/db/index.ts"
import { contactMessage } from "#/lib/db/schema/index.ts"

export const submitContactMessage = createServerFn({ method: "POST" })
  .validator(contactMessageSchema)
  .handler(async ({ data }) => {
    await db.insert(contactMessage).values({
      forename: data.forename,
      surname: data.surname,
      email: data.email,
      message: data.message,
    })

    return { ok: true as const }
  })
