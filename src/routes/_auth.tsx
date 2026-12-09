import { getSession } from "#/features/auth/server"
import { seoMeta } from "#/lib/seo"
import { createFileRoute, Outlet, redirect } from "@tanstack/react-router"

export const Route = createFileRoute("/_auth")({
  head: () => seoMeta({ noIndex: true }),
  beforeLoad: async () => {
    const session = await getSession()

    if (session) {
      throw redirect({ to: "/forumas" })
    }
  },
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className="flex w-full flex-col">
      <section className="py-12 sm:py-16 md:py-32">
        <div className="container mx-auto px-8">
          <div className="mx-auto max-w-sm">
            <Outlet />
          </div>
        </div>
      </section>
    </div>
  )
}
