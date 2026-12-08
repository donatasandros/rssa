import { Footer } from "#/features/marketing/components/footer"
import { Navbar } from "#/features/marketing/components/navbar"
import { createFileRoute, Outlet } from "@tanstack/react-router"

export const Route = createFileRoute("/_site")({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div>
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  )
}
