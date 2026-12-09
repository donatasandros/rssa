import { auth } from "#/lib/auth"
import { getRequestHeaders } from "@tanstack/react-start/server"

export async function requireAdminSession() {
  const session = await auth.api.getSession({
    headers: getRequestHeaders(),
  })

  if (!session) {
    throw new Error("Unauthorized")
  }

  if (session.user.role !== "ADMIN") {
    throw new Error("Forbidden")
  }

  return session
}
