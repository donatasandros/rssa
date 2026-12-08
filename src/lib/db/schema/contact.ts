import { boolean, index, pgTable, text, timestamp } from "drizzle-orm/pg-core"
import { createId } from "@paralleldrive/cuid2"

export const contactMessage = pgTable(
  "contact_message",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createId()),
    forename: text("forename").notNull(),
    surname: text("surname").notNull(),
    email: text("email").notNull(),
    message: text("message").notNull(),
    read: boolean("read").notNull().default(false),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("contact_message_created_at_idx").on(table.createdAt)],
)
