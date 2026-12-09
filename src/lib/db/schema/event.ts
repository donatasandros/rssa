import { createId } from "@paralleldrive/cuid2"
import { relations } from "drizzle-orm"
import { index, pgTable, text, timestamp } from "drizzle-orm/pg-core"

export const event = pgTable(
  "event",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createId()),
    title: text("title").notNull(),
    slug: text("slug").notNull().unique(),
    content: text("content").notNull(),
    categories: text("categories").array().notNull(),
    date: timestamp("date", { withTimezone: true }).notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true })
      .notNull()
      .defaultNow()
      .$onUpdate(() => new Date()),
  },
  (table) => [index("event_date_idx").on(table.date)],
)

export const participant = pgTable(
  "participant",
  {
    id: text("id")
      .primaryKey()
      .$defaultFn(() => createId()),
    eventId: text("event_id").references(() => event.id, {
      onDelete: "cascade",
    }),
    forename: text("forename").notNull(),
    surname: text("surname").notNull(),
    gun: text("gun").notNull(),
    optics: text("optics").notNull(),
    categories: text("categories").array().notNull(),
    createdAt: timestamp("created_at", { withTimezone: true })
      .notNull()
      .defaultNow(),
  },
  (table) => [index("participant_event_id_idx").on(table.eventId)],
)

export const eventRelations = relations(event, ({ many }) => ({
  participants: many(participant),
}))

export const participantRelations = relations(participant, ({ one }) => ({
  event: one(event, {
    fields: [participant.eventId],
    references: [event.id],
  }),
}))
