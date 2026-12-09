import { createFileRoute, notFound, redirect } from "@tanstack/react-router"
import { PostForm } from "#/features/forum/components/post-form"
import { getForumCategories, getPostForEdit } from "#/features/forum/server"
import { getSession } from "#/features/auth/server"
import { seoMeta } from "#/lib/seo"

export const Route = createFileRoute("/_forum/forumas/redaguoti-tema/$postId")({
  head: () =>
    seoMeta({
      title: "Redaguoti temą",
      description: "Redaguokite RSŠA forumo temą.",
      noIndex: true,
    }),
  beforeLoad: async () => {
    const session = await getSession()
    if (!session) {
      throw redirect({ to: "/prisijungimas" })
    }
  },
  loader: async ({ params }) => {
    const [categories, post] = await Promise.all([
      getForumCategories(),
      getPostForEdit({ data: { postId: params.postId } }),
    ])

    if (!post) {
      throw notFound()
    }

    return { categories, post }
  },
  component: EditPostPage,
})

function EditPostPage() {
  const { categories, post } = Route.useLoaderData()

  return (
    <div>
      <div className="mb-6 space-y-2 border-b pb-4 md:mb-8">
        <h1 className="mb-1 text-3xl font-semibold">Redaguoti temą</h1>
        <p className="text-muted-foreground">
          Pakeiskite pavadinimą arba turinį. Nuorodos ar kategorijos pakeisti
          negalima.
        </p>
      </div>
      <PostForm mode="edit" categories={categories} post={post} />
    </div>
  )
}
