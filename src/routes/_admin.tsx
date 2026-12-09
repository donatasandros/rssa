import { Navbar } from "#/features/admin/components/navbar"
import { getSession } from "#/features/auth/server"
import {
  createFileRoute,
  notFound,
  Outlet,
  redirect,
} from "@tanstack/react-router"

export const Route = createFileRoute("/_admin")({
  beforeLoad: async () => {
    const session = await getSession()

    if (!session) {
      throw redirect({ to: "/prisijungimas" })
    }

    if (session.user.role !== "ADMIN") {
      throw notFound()
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="bg-muted/20 flex min-h-screen flex-col">
      <Navbar />
      <main className="container mx-auto px-4 py-8 md:px-8 md:py-12">
        <Outlet />
      </main>
    </div>
  )
}
