import { ForumListing } from "#/features/forum/components/forum-listing"
import { getForumPosts } from "#/features/forum/server"
import { seoMeta } from "#/lib/seo"
import { createFileRoute, notFound } from "@tanstack/react-router"

export const Route = createFileRoute("/_forum/forumas/$categorySlug/")({
  loader: async ({ params }) => {
    const data = await getForumPosts({
      data: { categorySlug: params.categorySlug },
    })
    if (!data) throw notFound()
    return data
  },
  head: ({ loaderData }) =>
    seoMeta({
      title: loaderData?.selectedCategory?.title ?? "Forumas",
      description:
        loaderData?.selectedCategory?.description ?? "RSŠA forumo kategorija.",
    }),
  component: RouteComponent,
})

function RouteComponent() {
  const { posts, selectedCategory, canBookmark } = Route.useLoaderData()

  return (
    <ForumListing
      posts={posts}
      selectedCategory={selectedCategory}
      canBookmark={canBookmark}
    />
  )
}
