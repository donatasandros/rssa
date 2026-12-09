import { createFileRoute, redirect } from "@tanstack/react-router"
import { PostForm } from "#/features/forum/components/post-form"
import { getForumCategories } from "#/features/forum/server"
import { getSession } from "#/features/auth/server"
import { seoMeta } from "#/lib/seo"

export const Route = createFileRoute("/_forum/forumas/kurti-tema")({
  head: () =>
    seoMeta({
      title: "Kurti temą",
      description: "Sukurkite naują temą RSŠA forume.",
      noIndex: true,
    }),
  beforeLoad: async () => {
    const session = await getSession()

    if (!session) {
      throw redirect({ to: "/prisijungimas" })
    }
  },
  loader: () => getForumCategories(),
  component: RouteComponent,
})

function RouteComponent() {
  const categories = Route.useLoaderData()

  return (
    <div>
      <div className="mb-6 space-y-2 border-b pb-4 md:mb-8">
        <h1 className="mb-1 text-3xl font-semibold">Kurti temą</h1>
        <p className="text-muted-foreground">
          Pasirinkite kategoriją ir parašykite temos turinį.
        </p>
      </div>
      <PostForm mode="create" categories={categories} />
    </div>
  )
}
