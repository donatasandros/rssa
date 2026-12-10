import { betterAuth } from "better-auth"
import { drizzleAdapter } from "better-auth/adapters/drizzle"
import { tanstackStartCookies } from "better-auth/tanstack-start"
import { eq } from "drizzle-orm"
import { db } from "#/lib/db"
import { user as userTable } from "#/lib/db/schema/auth"
import { slugifyText } from "#/lib/slug"
import bcrypt from "bcrypt"

async function uniqueUserSlug(name: string) {
  const base = slugifyText(name) || "narys"
  let slug = base
  let suffix = 2

  while (
    await db.query.user.findFirst({
      where: eq(userTable.slug, slug),
      columns: { id: true },
    })
  ) {
    slug = `${base}-${suffix}`
    suffix += 1
  }

  return slug
}

export const auth = betterAuth({
  database: drizzleAdapter(db, {
    provider: "pg",
  }),
  emailAndPassword: {
    enabled: true,
    password: {
      hash: (password) => bcrypt.hash(password, 12),
      verify: ({ hash, password }) => bcrypt.compare(password, hash),
    },
  },
  user: {
    additionalFields: {
      role: {
        type: "string",
        required: false,
        defaultValue: "USER",
        input: false,
      },
      slug: {
        type: "string",
        required: false,
      },
    },
  },
  databaseHooks: {
    user: {
      create: {
        before: async (user) => ({
          data: {
            ...user,
            slug: await uniqueUserSlug(user.name),
          },
        }),
      },
    },
  },
  plugins: [tanstackStartCookies()],
})
