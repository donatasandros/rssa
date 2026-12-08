import { Navbar } from "#/features/forum/components/navbar"
import { getForumCategories } from "#/features/forum/server"
import { createFileRoute, Outlet } from "@tanstack/react-router"

export const Route = createFileRoute("/_forum")({
  loader: () => getForumCategories(),
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <div className="container mx-auto mt-8 px-8 md:mt-12">
        <Outlet />
      </div>
    </div>
  )
}
